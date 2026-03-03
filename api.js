// API 封装

const API = {
    // 创建图片生成任务
    async createImageTask(prompt, apiKey) {
        const url = `${CONFIG.API_BASE_URL}${CONFIG.ENDPOINTS.CREATE_TASK}`;
        const key = apiKey || CONFIG.API_KEY;

        const requestBody = {
            model: CONFIG.MODEL,
            input: {
                prompt: prompt,
                output_format: CONFIG.IMAGE_CONFIG.output_format,
                image_size: CONFIG.IMAGE_CONFIG.image_size
            }
        };

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${key}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(requestBody)
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`API 请求失败: ${response.status} - ${errorText}`);
            }

            const data = await response.json();

            if (data.code !== 200) {
                throw new Error(`API 返回错误: ${data.msg}`);
            }

            return {
                success: true,
                taskId: data.data.taskId
            };
        } catch (error) {
            console.error('创建任务失败:', error);
            return {
                success: false,
                error: error.message
            };
        }
    },

    // 查询任务状态
    async queryTaskStatus(taskId, apiKey) {
        const url = `${CONFIG.API_BASE_URL}${CONFIG.ENDPOINTS.QUERY_TASK}?taskId=${taskId}`;
        const key = apiKey || CONFIG.API_KEY;

        try {
            const response = await fetch(url, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${key}`
                }
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`查询任务失败: ${response.status} - ${errorText}`);
            }

            const data = await response.json();

            if (data.code !== 200) {
                throw new Error(`查询返回错误: ${data.msg}`);
            }

            const result = {
                success: true,
                state: data.data.state,
                taskId: data.data.taskId
            };

            // 如果任务成功，解析结果
            if (data.data.state === 'success' && data.data.resultJson) {
                try {
                    const resultJson = JSON.parse(data.data.resultJson);
                    result.imageUrl = resultJson.resultUrls ? resultJson.resultUrls[0] : null;
                } catch (e) {
                    console.error('解析结果失败:', e);
                }
            }

            // 如果任务失败，返回错误信息
            if (data.data.state === 'fail') {
                result.failCode = data.data.failCode;
                result.failMsg = data.data.failMsg;
            }

            return result;
        } catch (error) {
            console.error('查询任务状态失败:', error);
            return {
                success: false,
                error: error.message
            };
        }
    },

    // 轮询等待任务完成
    async waitForTaskCompletion(taskId, apiKey, onProgress) {
        let attempts = 0;

        return new Promise((resolve, reject) => {
            const poll = async () => {
                attempts++;

                if (attempts > CONFIG.MAX_POLLING_ATTEMPTS) {
                    reject(new Error('轮询超时，请稍后重试'));
                    return;
                }

                const result = await API.queryTaskStatus(taskId, apiKey);

                if (!result.success) {
                    reject(new Error(result.error));
                    return;
                }

                if (onProgress) {
                    onProgress(result.state, attempts);
                }

                if (result.state === 'success') {
                    resolve(result);
                } else if (result.state === 'fail') {
                    reject(new Error(`任务失败: ${result.failMsg || '未知错误'}`));
                } else {
                    // 继续轮询
                    setTimeout(poll, CONFIG.POLLING_INTERVAL);
                }
            };

            poll();
        });
    },

    // 完整的生成流程
    async generateImage(prompt, apiKey, onProgress) {
        try {
            // 步骤1: 创建任务
            if (onProgress) onProgress('creating', '正在创建生成任务...');

            const createResult = await API.createImageTask(prompt, apiKey);

            if (!createResult.success) {
                throw new Error(createResult.error);
            }

            // 步骤2: 等待任务完成
            if (onProgress) onProgress('waiting', '正在生成图片，请稍候...');

            const finalResult = await API.waitForTaskCompletion(
                createResult.taskId,
                apiKey,
                (state, attempts) => {
                    if (onProgress) {
                        onProgress('polling', `正在生成中... (${attempts}/${CONFIG.MAX_POLLING_ATTEMPTS})`);
                    }
                }
            );

            return {
                success: true,
                imageUrl: finalResult.imageUrl,
                taskId: createResult.taskId
            };
        } catch (error) {
            return {
                success: false,
                error: error.message
            };
        }
    }
};

// 导出
if (typeof module !== 'undefined' && module.exports) {
    module.exports = API;
}

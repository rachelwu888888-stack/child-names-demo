// 配置文件
const CONFIG = {
    // API 配置
    API_KEY: '', // 在这里填入你的 API Key
    API_BASE_URL: 'https://api.kie.ai/api/v1',

    // 模型配置
    MODEL: 'google/nano-banana',

    // 图片生成配置
    IMAGE_CONFIG: {
        output_format: 'png',
        image_size: '3:4' // 竖版 A4 比例
    },

    // 轮询配置
    POLLING_INTERVAL: 3000, // 3秒
    MAX_POLLING_ATTEMPTS: 60, // 最多轮询60次（3分钟）

    // API 端点
    ENDPOINTS: {
        CREATE_TASK: '/jobs/createTask',
        QUERY_TASK: '/jobs/recordInfo'
    }
};

// 导出配置（兼容模块和全局使用）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}

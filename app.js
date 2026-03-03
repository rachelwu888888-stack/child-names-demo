// 主应用逻辑

document.addEventListener('DOMContentLoaded', function() {
    // DOM 元素
    const apiKeyInput = document.getElementById('api-key-input');
    const toggleApiKeyBtn = document.getElementById('toggle-api-key');
    const themeSelect = document.getElementById('theme-select');
    const titleSelect = document.getElementById('title-select');
    const titleCustom = document.getElementById('title-custom');
    const vocabCoreDisplay = document.getElementById('vocab-core-display');
    const vocabItemsDisplay = document.getElementById('vocab-items-display');
    const vocabEnvironmentDisplay = document.getElementById('vocab-environment-display');
    const generateBtn = document.getElementById('generate-btn');
    const btnText = generateBtn.querySelector('.btn-text');
    const btnLoading = generateBtn.querySelector('.btn-loading');
    const statusSection = document.getElementById('status-section');
    const statusText = document.getElementById('status-text');
    const resultSection = document.getElementById('result-section');
    const resultImage = document.getElementById('result-image');
    const downloadLink = document.getElementById('download-link');
    const regenerateBtn = document.getElementById('regenerate-btn');
    const errorSection = document.getElementById('error-section');
    const errorText = document.getElementById('error-text');

    // 标签编辑相关元素
    const labelEditorSection = document.getElementById('label-editor-section');
    const labelCanvas = document.getElementById('label-canvas');
    const labelList = document.getElementById('label-list');
    const applyLabelsBtn = document.getElementById('apply-labels-btn');
    const finalDownloadBtn = document.getElementById('final-download-btn');

    // 当前选中的词汇
    let currentVocab = null;
    // 生成的图片URL
    let generatedImageUrl = null;
    // 标签数据
    let labels = [];
    // 当前拖拽的标签
    let draggedLabel = null;
    // Canvas 上下文
    let ctx = null;

    // 初始化主题选择
    function initThemeSelect() {
        const themes = getAvailableThemes();
        themes.forEach(theme => {
            const option = document.createElement('option');
            option.value = theme;
            option.textContent = theme;
            themeSelect.appendChild(option);
        });
    }

    // 当选择主题时，更新标题选项和词汇预览
    themeSelect.addEventListener('change', function() {
        const selectedTheme = this.value;
        if (selectedTheme) {
            updateTitleOptions(selectedTheme);
            updateVocabularyDisplay(selectedTheme);
        } else {
            titleSelect.innerHTML = '<option value="">-- 请先选择主题 --</option>';
            clearVocabularyDisplay();
        }
    });

    // 更新标题选项
    function updateTitleOptions(theme) {
        const titles = getTitlesByTheme(theme);
        titleSelect.innerHTML = '<option value="">-- 请选择标题 --</option>';
        titles.forEach(title => {
            const option = document.createElement('option');
            option.value = title;
            option.textContent = title;
            titleSelect.appendChild(option);
        });
        if (titles.length > 0) {
            titleSelect.value = titles[0];
        }
    }

    // 更新词汇预览
    function updateVocabularyDisplay(theme) {
        currentVocab = getVocabularyByTheme(theme);
        if (currentVocab) {
            const formatted = formatVocabularyForDisplay(currentVocab);
            vocabCoreDisplay.innerHTML = formatted.core;
            vocabItemsDisplay.innerHTML = formatted.items;
            vocabEnvironmentDisplay.innerHTML = formatted.environment;
        }
    }

    // 清空词汇预览
    function clearVocabularyDisplay() {
        currentVocab = null;
        vocabCoreDisplay.innerHTML = '';
        vocabItemsDisplay.innerHTML = '';
        vocabEnvironmentDisplay.innerHTML = '';
    }

    // 生成提示词（不含文字，只生成场景）
    function generatePrompt(theme, title, vocab) {
        const coreList = vocab ? vocab.core.map(v => v.split(' ').slice(1).join(' ')).join(', ') : '';
        const itemsList = vocab ? vocab.items.map(v => v.split(' ').slice(1).join(' ')).join(', ') : '';
        const envList = vocab ? vocab.environment.map(v => v.split(' ').slice(1).join(' ')).join(', ') : '';

        // 提示词：生成不含文字的场景图片
        return `Create a children's educational poster illustration for a "${theme}" scene.

IMPORTANT: Do NOT include any text, labels, or words in the image. Only draw the visual scene.

LAYOUT (Vertical A4, 3:4 ratio):

1. TOP AREA (20% of image):
- Leave EMPTY space for title
- Light pastel background color
- Cute decorative border/frame

2. MAIN SCENE (70% of image):
- A cute cartoon ${theme} scene
- Bright, warm, cheerful colors
- Children's picture book style
- Clear, distinct objects with good separation

OBJECTS TO DRAW (draw them clearly, leave space around each for labels):

Core elements: ${coreList}

Common items: ${itemsList}

Environment: ${envList}

3. STYLE:
- Kawaii/cute cartoon style
- High saturation, warm tones
- Vector illustration look
- Clean lines, simple shapes
- No text, no labels, no writing

4. TECHNICAL:
- 8k resolution quality
- Professional illustration
- Child-friendly aesthetic`;
    }

    // 显示状态
    function showStatus(text) {
        statusSection.style.display = 'block';
        statusText.textContent = text;
    }

    // 隐藏状态
    function hideStatus() {
        statusSection.style.display = 'none';
    }

    // 显示错误
    function showError(text) {
        errorSection.style.display = 'block';
        errorText.textContent = text;
    }

    // 隐藏错误
    function hideError() {
        errorSection.style.display = 'none';
    }

    // 显示结果
    function showResult(imageUrl) {
        generatedImageUrl = imageUrl;
        resultSection.style.display = 'block';
        resultImage.src = imageUrl;
        downloadLink.href = imageUrl;
    }

    // 隐藏结果
    function hideResult() {
        resultSection.style.display = 'none';
        resultImage.src = '';
        downloadLink.href = '';
        generatedImageUrl = null;
    }

    // 设置按钮加载状态
    function setLoading(isLoading) {
        generateBtn.disabled = isLoading;
        btnText.style.display = isLoading ? 'none' : 'inline';
        btnLoading.style.display = isLoading ? 'flex' : 'none';
    }

    // 验证输入
    function validateInput() {
        const theme = themeSelect.value;
        const title = getTitle();
        const apiKey = apiKeyInput.value.trim();

        if (!theme) {
            showError('请选择主题');
            return false;
        }

        if (!title) {
            showError('请选择或输入标题');
            return false;
        }

        if (!apiKey) {
            showError('请输入 API Key');
            return false;
        }

        return true;
    }

    // 获取标题（优先自定义，其次选择）
    function getTitle() {
        const customTitle = titleCustom.value.trim();
        const selectedTitle = titleSelect.value;
        return customTitle || selectedTitle;
    }

    // 当选择标题时，清空自定义输入
    titleSelect.addEventListener('change', function() {
        if (this.value) {
            titleCustom.value = '';
        }
    });

    // 当输入自定义标题时，清空选择
    titleCustom.addEventListener('input', function() {
        if (this.value.trim()) {
            titleSelect.value = '';
        }
    });

    // 主生成函数
    async function handleGenerate() {
        hideError();
        hideResult();
        hideLabelEditor();

        if (!validateInput()) {
            return;
        }

        const theme = themeSelect.value;
        const title = getTitle();
        const apiKey = getApiKey();

        const prompt = generatePrompt(theme, title, currentVocab);

        setLoading(true);
        showStatus('正在生成场景图片...');

        try {
            const result = await API.generateImage(prompt, apiKey, (status, message) => {
                showStatus(message);
            });

            if (result.success) {
                hideStatus();
                showResult(result.imageUrl);
                // 显示标签编辑器
                showLabelEditor(result.imageUrl, title);
            } else {
                hideStatus();
                showError(result.error || '生成失败，请重试');
            }
        } catch (error) {
            hideStatus();
            showError(error.message || '发生未知错误');
        } finally {
            setLoading(false);
        }
    }

    // 显示标签编辑器
    function showLabelEditor(imageUrl, title) {
        labelEditorSection.style.display = 'block';

        // 初始化标签数据
        initLabels(title);

        // 加载图片到 Canvas
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = function() {
            // 设置 Canvas 尺寸
            labelCanvas.width = img.width;
            labelCanvas.height = img.height;

            ctx = labelCanvas.getContext('2d');

            // 绘制原图
            ctx.drawImage(img, 0, 0);

            // 绘制标签
            drawAllLabels();
        };
        img.src = imageUrl;

        // 更新标签列表
        updateLabelList();
    }

    // 隐藏标签编辑器
    function hideLabelEditor() {
        labelEditorSection.style.display = 'none';
        labels = [];
    }

    // 初始化标签
    function initLabels(title) {
        labels = [];

        // 添加标题标签
        labels.push({
            id: 'title',
            pinyin: '',
            hanzi: title,
            x: labelCanvas ? labelCanvas.width / 2 : 400,
            y: 50,
            isTitle: true
        });

        // 添加词汇标签
        if (currentVocab) {
            const allVocabs = [
                ...currentVocab.core,
                ...currentVocab.items,
                ...currentVocab.environment
            ];

            // 计算初始位置（网格布局）
            const cols = 3;
            const startX = 50;
            const startY = 150;
            const gapX = 250;
            const gapY = 80;

            allVocabs.forEach((vocab, index) => {
                const parts = vocab.split(' ');
                const pinyin = parts[0];
                const hanzi = parts.slice(1).join(' ');

                const col = index % cols;
                const row = Math.floor(index / cols);

                labels.push({
                    id: `vocab-${index}`,
                    pinyin: pinyin,
                    hanzi: hanzi,
                    x: startX + col * gapX,
                    y: startY + row * gapY,
                    isTitle: false
                });
            });
        }
    }

    // 绘制所有标签
    function drawAllLabels() {
        if (!ctx || !generatedImageUrl) return;

        // 重新加载并绘制原图
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = function() {
            ctx.clearRect(0, 0, labelCanvas.width, labelCanvas.height);
            ctx.drawImage(img, 0, 0);

            // 绘制每个标签
            labels.forEach(label => {
                drawLabel(label);
            });
        };
        img.src = generatedImageUrl;
    }

    // 绘制单个标签
    function drawLabel(label) {
        if (!ctx) return;

        const padding = 8;
        const lineHeight = label.isTitle ? 40 : 20;
        const fontSize = label.isTitle ? 32 : 14;

        ctx.font = `${fontSize}px "Microsoft YaHei", "SimHei", sans-serif`;

        // 测量文字宽度
        const pinyinWidth = label.pinyin ? ctx.measureText(label.pinyin).width : 0;
        const hanziWidth = ctx.measureText(label.hanzi).width;
        const maxWidth = Math.max(pinyinWidth, hanziWidth);
        const totalWidth = maxWidth + padding * 2;
        const totalHeight = (label.pinyin ? 2 : 1) * lineHeight + padding * 2;

        // 绘制背景
        ctx.fillStyle = label.isTitle ? 'rgba(255, 200, 100, 0.9)' : 'rgba(255, 255, 255, 0.9)';
        ctx.strokeStyle = label.isTitle ? '#FF6B6B' : '#667eea';
        ctx.lineWidth = 2;

        // 圆角矩形
        const radius = 8;
        const x = label.x - totalWidth / 2;
        const y = label.y - totalHeight / 2;

        ctx.beginPath();
        ctx.moveTo(x + radius, y);
        ctx.lineTo(x + totalWidth - radius, y);
        ctx.quadraticCurveTo(x + totalWidth, y, x + totalWidth, y + radius);
        ctx.lineTo(x + totalWidth, y + totalHeight - radius);
        ctx.quadraticCurveTo(x + totalWidth, y + totalHeight, x + totalWidth - radius, y + totalHeight);
        ctx.lineTo(x + radius, y + totalHeight);
        ctx.quadraticCurveTo(x, y + totalHeight, x, y + totalHeight - radius);
        ctx.lineTo(x, y + radius);
        ctx.quadraticCurveTo(x, y, x + radius, y);
        ctx.closePath();

        ctx.fill();
        ctx.stroke();

        // 绘制文字
        ctx.fillStyle = '#333';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        let textY = label.y;
        if (label.pinyin) {
            ctx.font = `${fontSize - 2}px "Microsoft YaHei", sans-serif`;
            ctx.fillText(label.pinyin, label.x, textY - lineHeight / 4);
            ctx.font = `${fontSize}px "Microsoft YaHei", "SimHei", sans-serif`;
            ctx.fillText(label.hanzi, label.x, textY + lineHeight / 4);
        } else {
            ctx.font = `bold ${fontSize + 8}px "Microsoft YaHei", sans-serif`;
            ctx.fillText(label.hanzi, label.x, textY);
        }
    }

    // 更新标签列表
    function updateLabelList() {
        labelList.innerHTML = '';

        labels.forEach((label, index) => {
            const item = document.createElement('div');
            item.className = 'label-item';
            item.innerHTML = `
                <span class="label-text">${label.pinyin ? `${label.pinyin} / ${label.hanzi}` : label.hanzi}</span>
                <button class="label-move-btn" data-index="${index}">移动</button>
            `;
            labelList.appendChild(item);
        });
    }

    // Canvas 鼠标事件
    labelCanvas.addEventListener('mousedown', function(e) {
        const rect = labelCanvas.getBoundingClientRect();
        const scaleX = labelCanvas.width / rect.width;
        const scaleY = labelCanvas.height / rect.height;
        const x = (e.clientX - rect.left) * scaleX;
        const y = (e.clientY - rect.top) * scaleY;

        // 检查是否点击了某个标签
        for (let i = labels.length - 1; i >= 0; i--) {
            const label = labels[i];
            const dx = Math.abs(x - label.x);
            const dy = Math.abs(y - label.y);

            if (dx < 60 && dy < 30) {
                draggedLabel = label;
                return;
            }
        }
    });

    labelCanvas.addEventListener('mousemove', function(e) {
        if (!draggedLabel) return;

        const rect = labelCanvas.getBoundingClientRect();
        const scaleX = labelCanvas.width / rect.width;
        const scaleY = labelCanvas.height / rect.height;
        draggedLabel.x = (e.clientX - rect.left) * scaleX;
        draggedLabel.y = (e.clientY - rect.top) * scaleY;

        drawAllLabels();
    });

    labelCanvas.addEventListener('mouseup', function() {
        draggedLabel = null;
    });

    labelCanvas.addEventListener('mouseleave', function() {
        draggedLabel = null;
    });

    // 应用标签并下载
    applyLabelsBtn.addEventListener('click', function() {
        drawAllLabels();
        finalDownloadBtn.style.display = 'inline-flex';
    });

    // 下载最终图片
    finalDownloadBtn.addEventListener('click', function() {
        const link = document.createElement('a');
        link.download = `识字小报_${getTitle()}.png`;
        link.href = labelCanvas.toDataURL('image/png');
        link.click();
    });

    // 事件绑定
    generateBtn.addEventListener('click', handleGenerate);
    regenerateBtn.addEventListener('click', handleGenerate);

    // 初始化
    initThemeSelect();

    // API Key 显示/隐藏切换
    toggleApiKeyBtn.addEventListener('click', function() {
        if (apiKeyInput.type === 'password') {
            apiKeyInput.type = 'text';
            toggleApiKeyBtn.textContent = '🙈';
        } else {
            apiKeyInput.type = 'password';
            toggleApiKeyBtn.textContent = '👁️';
        }
    });

    // 获取当前 API Key
    function getApiKey() {
        return apiKeyInput.value.trim();
    }
});

// 预设词汇库
// 每个主题包含：titles(可选标题), core(核心角色与设施), items(常见物品), environment(环境与装饰)

const VOCABULARY_DB = {
    "超市": {
        titles: ["走进超市", "快乐超市", "超市购物记", "逛超市"],
        core: [
            "shōu yín yuán 收银员",
            "huò jià 货架",
            "gòu wù chē 购物车",
            "gù kè 顾客",
            "shōu yín tái 收银台"
        ],
        items: [
            "píng guǒ 苹果",
            "niú nǎi 牛奶",
            "miàn bāo 面包",
            "xiāng jiāo 香蕉",
            "xǐ fā jǐng 洗发精",
            "líng shí 零食",
            "yǐn liào 饮料",
            "shū cài 蔬菜"
        ],
        environment: [
            "chū kǒu 出口",
            "rù kǒu 入口",
            "dēng 灯",
            "zhǐ shì pái 指示牌"
        ]
    },

    "医院": {
        titles: ["走进医院", "健康小卫士", "看病记", "医院探秘"],
        core: [
            "yī shēng 医生",
            "hù shì 护士",
            "bìng rén 病人",
            "zhěn shì 诊室",
            "guà hào chù 挂号处"
        ],
        items: [
            "tīng zhěn qì 听诊器",
            "yào 药",
            "zhēn tǒng 针筒",
            "tǐ wēn jì 体温计",
            "chuáng 床",
            "kǒu zhào 口罩",
            "bāng dài 绷带",
            "yào pǐn 药瓶"
        ],
        environment: [
            "hóng shí zì 红十字",
            "jí zhěn 急诊",
            "zǒu láng 走廊",
            "diàn tī 电梯"
        ]
    },

    "公园": {
        titles: ["美丽的公园", "公园游玩", "快乐公园", "周末公园"],
        core: [
            "yóu rén 游人",
            "hái zi 孩子",
            "lǎo rén 老人",
            "cháng yǐ 长椅",
            "pēn quán 喷泉"
        ],
        items: [
            "huā 花",
            "shù 树",
            "cǎo píng 草坪",
            "qiū qiān 秋千",
            "huá tī 滑梯",
            "fēng zheng 风筝",
            "pí qiú 皮球",
            "gǒu 狗"
        ],
        environment: [
            "xiǎo lù 小路",
            "tíng zi 亭子",
            "hú 湖",
            "niǎo 鸟"
        ]
    },

    "学校": {
        titles: ["我爱学校", "快乐校园", "上学啦", "美丽的校园"],
        core: [
            "lǎo shī 老师",
            "xué sheng 学生",
            "jiào shì 教室",
            "cāo chǎng 操场",
            "tú shū guǎn 图书馆"
        ],
        items: [
            "hēi bǎn 黑板",
            "kè běn 课本",
            "qiān bǐ 铅笔",
            "xiàng pí 橡皮",
            "shū bāo 书包",
            "kè zhuō 课桌",
            "yǐ zi 椅子",
            "fěn bǐ 粉笔"
        ],
        environment: [
            "guó qí 国旗",
            "zǒu láng 走廊",
            "mén 门",
            "chuāng hu 窗户"
        ]
    },

    "动物园": {
        titles: ["动物园一日游", "快乐的动物园", "动物朋友", "探秘动物园"],
        core: [
            "lǎo hǔ 老虎",
            "shī zi 狮子",
            "dà xiàng 大象",
            "hóu zi 猴子",
            "xióng māo 熊猫"
        ],
        items: [
            "cháng jǐng lù 长颈鹿",
            "bān mǎ 斑马",
            "tù zi 兔子",
            "kǒng què 孔雀",
            "hé mǎ 河马",
            "è yú 鳄鱼",
            "shé 蛇",
            "wū guī 乌龟"
        ],
        environment: [
            "lóng zi 笼子",
            "shān dòng 山洞",
            "shuǐ chí 水池",
            "shù lín 树林"
        ]
    },

    "水果店": {
        titles: ["水果店", "美味水果", "水果王国", "新鲜水果"],
        core: [
            "diàn zhǔ 店主",
            "gù kè 顾客",
            "diàn pù 店铺",
            "chēng 称",
            "shōu yín jī 收银机"
        ],
        items: [
            "píng guǒ 苹果",
            "xiāng jiāo 香蕉",
            "jú zi 橘子",
            "pú táo 葡萄",
            "xī guā 西瓜",
            "cǎo méi 草莓",
            "lí 梨",
            "táo zi 桃子"
        ],
        environment: [
            "jià zi 架子",
            "lán zi 篮子",
            "jià gé pái 价格牌",
            "mén 门"
        ]
    },

    "菜市场": {
        titles: ["热闹的菜市场", "买菜记", "菜市场", "新鲜蔬菜"],
        core: [
            "tān zhǔ 摊主",
            "mǎi jiā 买家",
            "tān wèi 摊位",
            "diàn zǐ chèng 电子秤",
            "èr wéi mǎ 二维码"
        ],
        items: [
            "bái cài 白菜",
            "luó bo 萝卜",
            "xī hóng shì 西红柿",
            "huáng guā 黄瓜",
            "tǔ dòu 土豆",
            "qīng jiāo 青椒",
            "jī dàn 鸡蛋",
            "yú 鱼"
        ],
        environment: [
            "zǒu dào 走道",
            "dēng guāng 灯光",
            "zhē péng 遮棚",
            "dì bǎn 地板"
        ]
    },

    "图书馆": {
        titles: ["图书馆", "书香世界", "我爱阅读", "知识的海洋"],
        core: [
            "tú shū guǎn lǐ yuán 图书管理员",
            "dú zhě 读者",
            "shū jià 书架",
            "yuè lǎn shì 阅览室",
            "jiè shū chù 借书处"
        ],
        items: [
            "shū 书",
            "zá zhì 杂志",
            "bào zhǐ 报纸",
            "diàn nǎo 电脑",
            "zhuō zi 桌子",
            "yǐ zi 椅子",
            "shū bāo 书包",
            "bǐ 笔"
        ],
        environment: [
            "ān jìng 安静",
            "dēng 灯",
            "chuāng hu 窗户",
            "mén 门"
        ]
    },

    "餐厅": {
        titles: ["美味餐厅", "快乐用餐", "餐厅体验", "美食天地"],
        core: [
            "fú wù yuán 服务员",
            "chú shī 厨师",
            "gù kè 顾客",
            "chú fáng 厨房",
            "shōu yín tái 收银台"
        ],
        items: [
            "wǎn 碗",
            "kuài zi 筷子",
            "sháo zi 勺子",
            "pán zi 盘子",
            "bēi zi 杯子",
            "cài 菜",
            "mǐ fàn 米饭",
            "miàn tiáo 面条"
        ],
        environment: [
            "zhuō zi 桌子",
            "yǐ zi 椅子",
            "cài dān 菜单",
            "dēng 灯"
        ]
    },

    "海滩": {
        titles: ["快乐海滩", "海边游玩", "沙滩乐园", "夏日海滩"],
        core: [
            "yóu kè 游客",
            "hái zi 孩子",
            "jiù shēng yuán 救生员",
            "tài yáng 太阳",
            "hǎi 海"
        ],
        items: [
            "shā tān 沙滩",
            "bīng qí lín 冰淇淋",
            "yǒng quān 泳圈",
            "zhē yáng sǎn 遮阳伞",
            "bèi ké 贝壳",
            "xiè 蟹",
            "yú 鱼",
            "shuǐ 水"
        ],
        environment: [
            "lán tiān 蓝天",
            "bái yún 白云",
            "hǎi ōu 海鸥",
            "làng 浪"
        ]
    },

    "消防站": {
        titles: ["消防站", "消防员叔叔", "安全小卫士", "勇敢的消防员"],
        core: [
            "xiāo fáng yuán 消防员",
            "xiāo fáng chē 消防车",
            "xiāo fáng zhàn 消防站",
            "jǐng líng 警铃",
            "shuǐ qiāng 水枪"
        ],
        items: [
            "miàn zhào 面罩",
            "fáng hù fú 防护服",
            "ān quán mào 安全帽",
            "tǐ zi 梯子",
            "shuǐ guǎn 水管",
            "miè huǒ qì 灭火器",
            "duì jiǎng 对讲机",
            "shǒu tào 手套"
        ],
        environment: [
            "hóng dēng 红灯",
            "chē kù 车库",
            "huǒ 火",
            "yān 烟"
        ]
    },

    "农场": {
        titles: ["快乐农场", "农场一日游", "动物农场", "田园生活"],
        core: [
            "nóng chǎng zhǔ 农场主",
            "nóng mín 农民",
            "nóng chǎng 农场",
            "tuō lā jī 拖拉机",
            "gǔ cāng 谷仓"
        ],
        items: [
            "jī 鸡",
            "zhū 猪",
            "niú 牛",
            "yáng 羊",
            "mǎ 马",
            "yā zi 鸭子",
            "jī dàn 鸡蛋",
            "niú nǎi 牛奶"
        ],
        environment: [
            "tián tián 田田",
            "cǎo 草",
            "lí ba 篱笆",
            "fáng zi 房子"
        ]
    },

    "邮局": {
        titles: ["邮局", "信件旅行", "小小邮递员", "寄信记"],
        core: [
            "yóu dì yuán 邮递员",
            "yóu jú 邮局",
            "yóu tǒng 邮筒",
            "guì tái 柜台",
            "yóu piào 邮票"
        ],
        items: [
            "xìn 信",
            "bāo guǒ 包裹",
            "míng xìn piàn 明信片",
            "kuài dì 快递",
            "hé zi 盒子",
            "dān zi 单子",
            "bǐ 笔",
            "zhǐ 纸"
        ],
        environment: [
            "dì zhǐ 地址",
            "lǜ sè 绿色",
            "mén 门",
            "chuāng hu 窗户"
        ]
    },

    "公交车站": {
        titles: ["公交车站", "出行小助手", "坐公交", "文明乘车"],
        core: [
            "sī jī 司机",
            "chéng kè 乘客",
            "gōng jiāo chē 公交车",
            "chē zhàn 车站",
            "zhàn pái 站牌"
        ],
        items: [
            "zuò wèi 座位",
            "fú shǒu 扶手",
            "chē chuāng 车窗",
            "tóu bì xiāng 投币箱",
            "kǎ 卡",
            "bāo 包",
            "shū bāo 书包",
            "yǔ sǎn 雨伞"
        ],
        environment: [
            "mǎ lù 马路",
            "hóng lǜ dēng 红绿灯",
            "rén xíng dào 人行道",
            "shù 树"
        ]
    },

    "甜品店": {
        titles: ["甜蜜甜品店", "美味甜品", "甜品世界", "快乐甜品屋"],
        core: [
            "diàn zhǔ 店主",
            "gù kè 顾客",
            "diàn pù 店铺",
            "bō lí guì 玻璃柜",
            "shōu yín tái 收银台"
        ],
        items: [
            "dàn gāo 蛋糕",
            "bīng qí lín 冰淇淋",
            "bǐng gān 饼干",
            "táng 糖",
            "qiǎo kè lì 巧克力",
            "miàn bāo 面包",
            "guǒ zhī 果汁",
            "bēi zi 杯子"
        ],
        environment: [
            "tái zi 台子",
            "yǐ zi 椅子",
            "dēng 灯",
            "chuāng hu 窗户"
        ]
    }
};

// 获取所有可用主题
function getAvailableThemes() {
    return Object.keys(VOCABULARY_DB);
}

// 根据主题获取词汇
function getVocabularyByTheme(theme) {
    return VOCABULARY_DB[theme] || null;
}

// 根据主题获取可选标题
function getTitlesByTheme(theme) {
    const vocab = VOCABULARY_DB[theme];
    return vocab ? vocab.titles : [];
}

// 格式化词汇为显示格式（带标签样式）
function formatVocabularyForDisplay(vocab) {
    if (!vocab) return {
        core: '',
        items: '',
        environment: ''
    };

    return {
        core: vocab.core.map(v => `<span class="vocab-tag">${v}</span>`).join(''),
        items: vocab.items.map(v => `<span class="vocab-tag">${v}</span>`).join(''),
        environment: vocab.environment.map(v => `<span class="vocab-tag">${v}</span>`).join('')
    };
}

// 格式化词汇为提示词格式
function formatVocabularyForPrompt(vocab) {
    if (!vocab) return {
        core: '',
        items: '',
        environment: ''
    };

    return {
        core: vocab.core.join(', '),
        items: vocab.items.join(', '),
        environment: vocab.environment.join(', ')
    };
}

// 导出
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { VOCABULARY_DB, getAvailableThemes, getVocabularyByTheme, getTitlesByTheme, formatVocabularyForDisplay, formatVocabularyForPrompt };
}

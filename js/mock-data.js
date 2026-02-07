// 模拟数据文件 - 校园LBS技能服务平台
const MockData = {
    // 用户数据
    users: [
        {
            id: '2023001',
            name: '张小明',
            role: 'both', // both, provider, seeker
            credit: 85,
            location: { lat: 36.6683, lng: 117.1201 },
            skills: [],
            avatar: '👨‍🎓',
            phone: '138****1234',
            major: '计算机科学',
            grade: '大三'
        },
        {
            id: '2023002',
            name: '李同学',
            role: 'provider',
            credit: 92,
            location: { lat: 36.6680, lng: 117.1205 },
            skills: [1, 3],
            avatar: '👩‍🎓',
            phone: '139****5678',
            major: '英语',
            grade: '大二'
        },
        {
            id: '2023003',
            name: '王老师',
            role: 'provider',
            credit: 98,
            location: { lat: 36.6678, lng: 117.1198 },
            skills: [2, 4, 5],
            avatar: '👨‍🏫',
            phone: '137****9012',
            major: '数学',
            grade: '研究生'
        },
        {
            id: '2023004',
            name: '赵同学',
            role: 'seeker',
            credit: 78,
            location: { lat: 36.6685, lng: 117.1208 },
            skills: [],
            avatar: '👨‍💻',
            phone: '136****3456',
            major: '软件工程',
            grade: '大四'
        }
    ],

    // 技能数据
    skills: [
        {
            id: 1,
            title: '代取快递',
            category: '生活服务',
            subcategory: '快递代领',
            description: '帮您领取快递、包裹，安全快速送达宿舍',
            price: 15,
            unit: '单',
            provider: '李同学',
            providerId: '2023002',
            location: { lat: 36.6680, lng: 117.1205 },
            status: 'available', // available, busy, offline
            rating: 4.8,
            reviewCount: 23,
            tags: ['快递', '代领', '快速', '安全'],
            images: ['📦', '🚚'],
            createTime: '2024-01-15T10:30:00Z',
            updateTime: '2024-01-20T14:20:00Z'
        },
        {
            id: 2,
            title: '英语四六级辅导',
            category: '学业辅导',
            subcategory: '英语培训',
            description: '专业英语辅导，针对四六级考试专项突破',
            price: 25,
            unit: '小时',
            provider: '王老师',
            providerId: '2023003',
            location: { lat: 36.6678, lng: 117.1198 },
            status: 'available',
            rating: 4.9,
            reviewCount: 45,
            tags: ['英语', '四六级', '辅导', '专业'],
            images: ['📚', '🎓'],
            createTime: '2024-01-10T09:00:00Z',
            updateTime: '2024-01-18T16:45:00Z'
        },
        {
            id: 3,
            title: '电脑维修',
            category: '技术服务',
            subcategory: '电脑维修',
            description: '笔记本电脑硬件维修、软件问题解决',
            price: 30,
            unit: '次',
            provider: '李同学',
            providerId: '2023002',
            location: { lat: 36.6680, lng: 117.1205 },
            status: 'busy',
            rating: 4.7,
            reviewCount: 18,
            tags: ['电脑', '维修', '硬件', '软件'],
            images: ['💻', '🔧'],
            createTime: '2024-01-12T11:15:00Z',
            updateTime: '2024-01-19T13:30:00Z'
        },
        {
            id: 4,
            title: '数学作业辅导',
            category: '学业辅导',
            subcategory: '数学辅导',
            description: '高中数学、大学数学各科目辅导，解题思路讲解',
            price: 20,
            unit: '小时',
            provider: '王老师',
            providerId: '2023003',
            location: { lat: 36.6678, lng: 117.1198 },
            status: 'available',
            rating: 4.9,
            reviewCount: 67,
            tags: ['数学', '辅导', '作业', '解题'],
            images: ['📐', '🔢'],
            createTime: '2024-01-08T08:30:00Z',
            updateTime: '2024-01-17T15:20:00Z'
        },
        {
            id: 5,
            title: '乐器维修',
            category: '技能服务',
            subcategory: '乐器维修',
            description: '吉他、尤克里里等乐器维修调音服务',
            price: 35,
            unit: '件',
            provider: '王老师',
            providerId: '2023003',
            location: { lat: 36.6678, lng: 117.1198 },
            status: 'available',
            rating: 4.6,
            reviewCount: 12,
            tags: ['乐器', '维修', '调音', '吉他'],
            images: ['🎸', '🎵'],
            createTime: '2024-01-14T12:00:00Z',
            updateTime: '2024-01-16T10:45:00Z'
        }
    ],

    // 订单数据
    orders: [
        {
            id: 'ORD20240120001',
            skillId: 1,
            skillTitle: '代取快递',
            buyerId: '2023001',
            buyerName: '张小明',
            sellerId: '2023002',
            sellerName: '李同学',
            price: 15,
            status: 'completed', // pending, confirmed, in_progress, completed, cancelled, disputed
            createTime: '2024-01-20T09:30:00Z',
            confirmTime: '2024-01-20T09:35:00Z',
            completeTime: '2024-01-20T11:15:00Z',
            location: { lat: 36.6683, lng: 117.1201 },
            description: '帮我取快递，单号：SF123456789',
            rating: 5,
            review: '服务很到位，速度很快！',
            paymentStatus: 'paid'
        },
        {
            id: 'ORD20240120002',
            skillId: 2,
            skillTitle: '英语四六级辅导',
            buyerId: '2023004',
            buyerName: '赵同学',
            sellerId: '2023003',
            sellerName: '王老师',
            price: 50, // 2小时
            status: 'in_progress',
            createTime: '2024-01-20T14:00:00Z',
            confirmTime: '2024-01-20T14:10:00Z',
            location: { lat: 36.6685, lng: 117.1208 },
            description: '四级考试辅导，重点突破阅读和翻译',
            paymentStatus: 'paid'
        },
        {
            id: 'ORD20240120003',
            skillId: 4,
            skillTitle: '数学作业辅导',
            buyerId: '2023001',
            buyerName: '张小明',
            sellerId: '2023003',
            sellerName: '王老师',
            price: 40, // 2小时
            status: 'pending',
            createTime: '2024-01-20T16:30:00Z',
            location: { lat: 36.6683, lng: 117.1201 },
            description: '高等数学作业辅导，线性代数部分',
            paymentStatus: 'pending'
        }
    ],

    // 聊天消息数据
    messages: [
        {
            id: 'MSG001',
            orderId: 'ORD20240120002',
            senderId: '2023004',
            senderName: '赵同学',
            receiverId: '2023003',
            receiverName: '王老师',
            content: '老师，您好！我想预约明天下午的英语辅导，可以吗？',
            type: 'text',
            timestamp: '2024-01-20T13:45:00Z',
            isRead: true
        },
        {
            id: 'MSG002',
            orderId: 'ORD20240120002',
            senderId: '2023003',
            senderName: '王老师',
            receiverId: '2023004',
            receiverName: '赵同学',
            content: '可以的，明天下午2点到4点，我在图书馆三楼自习室等你。记得带上你的四级真题和错题本。',
            type: 'text',
            timestamp: '2024-01-20T13:50:00Z',
            isRead: true
        },
        {
            id: 'MSG003',
            orderId: 'ORD20240120002',
            senderId: '2023004',
            senderName: '赵同学',
            receiverId: '2023003',
            receiverName: '王老师',
            content: '好的，谢谢老师！我会准时到的。',
            type: 'text',
            timestamp: '2024-01-20T13:52:00Z',
            isRead: false
        }
    ],

    // 系统配置
    config: {
        campus: {
            name: '山东财经大学东方学院',
            center: { lat: 36.6680, lng: 117.1200 },
            bounds: {
                north: 36.6700,
                south: 36.6660,
                east: 117.1220,
                west: 117.1180
            }
        },
        categories: [
            '学业辅导',
            '生活服务',
            '技术服务',
            '技能服务',
            '其他'
        ],
        orderTimeout: 30, // 分钟，订单自动取消时间
        maxDistance: 500, // 米，最大服务距离
        platformFee: 0.05 // 平台抽成比例
    },

    // 统计数据
    stats: {
        totalUsers: 245,
        totalSkills: 89,
        totalOrders: 156,
        totalRevenue: 12450,
        activeUsers: 67,
        todayOrders: 12
    }
};

// 初始化数据到localStorage
function initMockData() {
    if (!StorageUtil.get('campusLBS_init')) {
        StorageUtil.set('campusLBS_users', MockData.users);
        StorageUtil.set('campusLBS_skills', MockData.skills);
        StorageUtil.set('campusLBS_orders', MockData.orders);
        StorageUtil.set('campusLBS_messages', MockData.messages);
        StorageUtil.set('campusLBS_config', MockData.config);
        StorageUtil.set('campusLBS_stats', MockData.stats);
        StorageUtil.set('campusLBS_init', 'true');
        console.log('Mock data initialized');
    }
}

// 获取模拟数据
function getMockData(type) {
    const data = StorageUtil.get(`campusLBS_${type}`);
    if (data !== null) return data;
    // 如果没有数据，返回默认值
    return type === 'config' ? MockData.config : [];
}

// 更新模拟数据
function updateMockData(type, data) {
    StorageUtil.set(`campusLBS_${type}`, data);
}

// 页面加载时初始化数据
document.addEventListener('DOMContentLoaded', initMockData);

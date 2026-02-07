# 🎓 校园LBS技能服务平台

## 📖 项目简介

本项目是一个基于HTML/CSS/JavaScript的校园LBS（Location-Based Services）技能服务平台毕业设计演示系统。系统聚焦校园场景下的技能服务交易，集成了位置服务、技能发布、订单交易、即时通讯等核心功能。

## ✨ 核心特色

### 🗺️ LBS位置服务创新
- **校园电子围栏**：基于山东财经大学东方学院坐标，实现地理围栏检测
- **附近技能检索**：500米范围内智能推荐，结合距离计算和位置匹配
- **Haversine距离算法**：精确计算球面距离，确保服务可行性

### 🔐 完整的用户体系
- **双角色权限管理**：支持服务提供者和需求者双重身份
- **JWT模拟认证**：前端实现token管理的安全机制
- **学号实名认证**：校园场景下的身份验证

### 💰 交易闭环设计
- **状态机驱动**：订单状态流转（待确认→已确认→进行中→已完成）
- **资金托管机制**：模拟平台担保，确保交易安全
- **超时自动处理**：30分钟未确认自动取消订单

### 💬 即时通讯系统
- **WebSocket模拟**：实时消息传递和状态同步
- **敏感词过滤**：内置关键词检测，维护平台秩序
- **双向评价体系**：交易完成后互评，建立信任机制

### 📊 后台管理系统
- **数据可视化看板**：用户、订单、技能等关键指标展示
- **内容审核机制**：技能发布前的审核流程
- **用户画像分析**：基于行为数据的用户分群

## 🏗️ 技术架构

```
campus-lbs-platform/
├── index.html              # 主导航页面
├── css/
│   └── style.css           # 全局样式
├── js/
│   ├── utils.js            # 工具函数（localStorage操作等）
│   └── mock-data.js        # 模拟数据
├── modules/
│   ├── 01-auth.html        # 用户认证与权限管理
│   ├── 02-lbs.html         # LBS位置服务与地理围栏
│   ├── 03-skills.html      # 技能发布与展示
│   ├── 04-orders.html      # 订单交易与资金托管
│   ├── 05-chat.html        # 即时通讯与信用评价
│   └── 06-admin.html       # 后台管理与数据分析
└── README.md               # 项目说明文档
```

### 技术栈
- **前端框架**：纯HTML5 + CSS3 + ES6+
- **数据存储**：localStorage模拟数据库
- **UI设计**：响应式设计，适配桌面和移动端
- **交互体验**：CSS3动画和过渡效果

## 🚀 快速开始

### 环境要求
- 现代浏览器（Chrome 80+、Firefox 75+、Safari 13+）
- 无需安装任何服务器或数据库
- 支持HTTPS（推荐用于生产环境）

### 安装步骤
1. **克隆项目**
   ```bash
   git clone https://github.com/your-username/campus-lbs-platform.git
   cd campus-lbs-platform
   ```

2. **启动项目**
   - 双击 `index.html` 文件直接在浏览器中打开
   - 或使用本地服务器启动：
     ```bash
     # 使用Python
     python -m http.server 8000

     # 使用Node.js
     npx http-server

     # 访问 http://localhost:8000
     ```

3. **初始化数据**
   - 首次访问时系统会自动初始化模拟数据
   - 数据存储在浏览器localStorage中

## 📱 功能模块

### 1. 用户认证与权限管理
- ✅ 学号实名注册和登录
- ✅ 双角色权限控制（提供者/需求者）
- ✅ JWT token模拟管理
- ✅ 安全退出和会话管理

### 2. LBS位置服务与地理围栏
- ✅ 校园电子围栏检测算法
- ✅ 实时位置获取和显示
- ✅ 附近技能智能检索（500米内）
- ✅ 地图可视化界面
- ✅ 位置模拟测试功能

### 3. 技能发布与展示
- ✅ 结构化技能发布表单
- ✅ 多维度技能分类
- ✅ 智能搜索和过滤
- ✅ 技能状态管理
- ✅ 价格和单位设置

### 4. 订单交易与资金托管
- ✅ 订单创建和状态流转
- ✅ 资金托管机制
- ✅ 超时自动处理
- ✅ 交易记录查询
- ✅ 订单评价系统

### 5. 即时通讯与信用评价
- ✅ 实时聊天界面
- ✅ 消息历史记录
- ✅ 敏感词过滤
- ✅ 双向信用评价
- ✅ 评价统计展示

### 6. 后台管理与数据分析
- ✅ 用户数据管理
- ✅ 技能内容审核
- ✅ 订单状态监控
- ✅ 数据统计看板
- ✅ 系统参数配置

## 🎯 核心算法

### 地理围栏检测
```javascript
function isInCampus(lat, lng) {
    // 山东财经大学东方学院边界坐标
    const campusBounds = {
        north: 36.6700, south: 36.6660,
        east: 117.1220, west: 117.1180
    };
    return lat <= campusBounds.north && lat >= campusBounds.south &&
           lng <= campusBounds.east && lng >= campusBounds.west;
}
```

### Haversine距离计算
```javascript
function calculateDistance(lat1, lng1, lat2, lng2) {
    const R = 6371; // 地球半径 km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c * 1000; // 返回米
}
```

### 信用评分算法
```javascript
function calculateCreditScore(user) {
    // 基于完成订单数、评价分数、投诉记录等计算
    const baseScore = 80;
    const orderBonus = user.completedOrders * 2;
    const ratingBonus = (user.averageRating - 3) * 10;
    const penalty = user.complaints * 5;

    return Math.max(0, Math.min(100, baseScore + orderBonus + ratingBonus - penalty));
}
```

## 📊 数据结构

### 用户数据模型
```javascript
{
    id: "2023001",
    name: "张小明",
    role: "both", // both | provider | seeker
    credit: 85,
    location: { lat: 36.6683, lng: 117.1201 },
    skills: [],
    avatar: "👨‍🎓"
}
```

### 技能数据模型
```javascript
{
    id: 1,
    title: "代取快递",
    category: "生活服务",
    price: 15,
    provider: "李同学",
    location: { lat: 36.6680, lng: 117.1205 },
    status: "available", // available | busy | offline
    rating: 4.8,
    tags: ["快递", "代领", "快速"]
}
```

### 订单数据模型
```javascript
{
    id: "ORD20240120001",
    skillId: 1,
    buyerId: "2023001",
    sellerId: "2023002",
    price: 15,
    status: "completed", // pending | confirmed | in_progress | completed | cancelled
    createTime: "2024-01-20T09:30:00Z",
    paymentStatus: "paid"
}
```

## 🔧 开发指南

### 项目结构说明
- `index.html`：主入口和模块导航
- `css/style.css`：全局样式和组件样式
- `js/utils.js`：工具函数和LBS算法
- `js/mock-data.js`：模拟数据和初始化逻辑
- `modules/`：各功能模块的独立页面

### 开发规范
- 使用ES6+语法特性
- 遵循驼峰命名法
- 注释重要函数和算法
- 保持代码模块化

### 扩展建议
- 集成真实地图API（高德/百度地图）
- 添加WebSocket实时通讯
- 接入后端API服务
- 实现数据持久化存储

## 📈 性能优化

### 前端优化策略
- **资源压缩**：CSS和JS文件压缩
- **图片优化**：使用WebP格式和懒加载
- **缓存策略**：localStorage数据缓存
- **代码分割**：按模块加载JavaScript

### 用户体验优化
- **响应式设计**：适配各种屏幕尺寸
- **加载状态**：异步操作的loading提示
- **错误处理**：友好的错误提示信息
- **无障碍访问**：键盘导航和屏幕阅读器支持

## 🐛 已知问题

1. **数据持久性**：localStorage在无痕模式下会丢失
2. **并发处理**：前端无法处理真正的并发请求
3. **实时同步**：WebSocket功能为模拟实现
4. **地图精度**：使用简化坐标映射算法

## 🚀 部署说明

### 静态部署
```bash
# 上传所有文件到Web服务器
# 确保支持HTTPS访问
```

### Docker部署（可选）
```dockerfile
FROM nginx:alpine
COPY . /usr/share/nginx/html
EXPOSE 80
```

## 🤝 贡献指南

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

## 📄 许可证

本项目仅用于毕业设计演示，遵循 MIT 许可证。

## 👨‍🎓 作者信息

- **开发者**: [您的姓名]
- **学校**: 山东财经大学
- **专业**: [您的专业]
- **学号**: [您的学号]
- **指导老师**: [导师姓名]

## 🙏 致谢

感谢山东财经大学东方学院提供宝贵的校园数据和场景支持，感谢所有参与测试和反馈的同学。

---

**⭐ 如果这个项目对你有帮助，请给它一个星标！**

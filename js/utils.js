// localStorage工具类
const StorageUtil = {
    // 保存数据
    set(key, value) {
        if (typeof value === 'object') {
            localStorage.setItem(key, JSON.stringify(value));
        } else {
            localStorage.setItem(key, value);
        }
    },
    
    // 获取数据
    get(key, defaultValue = null) {
        const item = localStorage.getItem(key);
        if (item === null) return defaultValue;
        try {
            return JSON.parse(item);
        } catch (e) {
            return item;
        }
    },
    
    // 删除数据
    remove(key) {
        localStorage.removeItem(key);
    },
    
    // 清空所有数据（保留初始化标记）
    clearAll() {
        const initFlag = localStorage.getItem('campusLBS_init');
        localStorage.clear();
        if (initFlag) localStorage.setItem('campusLBS_init', initFlag);
    }
};

// 模拟LBS距离计算（Haversine公式简化版）
function calculateDistance(lat1, lng1, lat2, lng2) {
    const R = 6371; // 地球半径 km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = 
        Math.sin(dLat/2) * Math.sin(dLat/2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
        Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
    const distance = R * c * 1000; // 转换为米
    return Math.round(distance);
}

// 校园地理围栏检测（山东财经大学东方学院模拟坐标）
function isInCampus(lat, lng) {
    // 校园边界（简化为矩形围栏）
    const campusBounds = {
        north: 36.6700,
        south: 36.6660,
        east: 117.1220,
        west: 117.1180
    };
    
    return lat <= campusBounds.north && 
           lat >= campusBounds.south && 
           lng <= campusBounds.east && 
           lng >= campusBounds.west;
}

// 生成随机校园内坐标（用于模拟）
function getRandomCampusLocation() {
    return {
        lat: (36.6660 + Math.random() * 0.0040).toFixed(4),
        lng: (117.1180 + Math.random() * 0.0040).toFixed(4)
    };
}

// 格式化时间
function formatTime(date) {
    return new Date(date).toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// 模拟敏感词过滤
function filterSensitiveWords(text) {
    const sensitiveWords = ['代考', '作弊', '联系方式', '微信', 'QQ', '跳单'];
    let filtered = text;
    sensitiveWords.forEach(word => {
        const regex = new RegExp(word, 'g');
        filtered = filtered.replace(regex, '*'.repeat(word.length));
    });
    return filtered;
}
// 数据可视化页面脚本

// 数据面板管理
const dashboardStats = {
    // 计算总销售额
    calculateTotalRevenue() {
        return dataset5.monthlyData.revenue.reduce((sum, val) => sum + val, 0);
    },
    
    // 计算总订单量
    calculateTotalOrders() {
        return dataset5.monthlyData.orders.reduce((sum, val) => sum + val, 0);
    },
    
    // 计算总用户数
    calculateTotalUsers() {
        return dataset5.regionData.users.reduce((sum, val) => sum + val, 0);
    },
    
    // 计算平均客单价
    calculateAvgOrderValue() {
        const totalRevenue = this.calculateTotalRevenue();
        const totalOrders = this.calculateTotalOrders();
        return (totalRevenue * 10000 / totalOrders).toFixed(0); // 转换为元
    },
    
    // 更新数据显示
    updateDisplay() {
        const totalRevenue = this.calculateTotalRevenue();
        const totalOrders = this.calculateTotalOrders();
        const totalUsers = this.calculateTotalUsers();
        const avgOrderValue = this.calculateAvgOrderValue();
        
        // 更新DOM元素
        this.animateNumber('total-revenue', totalRevenue, '万');
        this.animateNumber('total-orders', totalOrders);
        this.animateNumber('active-users', totalUsers);
        this.animateNumber('avg-order-value', avgOrderValue, '元');
    },
    
    // 数字动画效果
    animateNumber(elementId, targetValue, suffix = '') {
        const element = document.getElementById(elementId);
        if (!element) return;
        
        const startValue = 0;
        const duration = 2000; // 2秒动画
        const startTime = performance.now();
        
        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // 缓动函数
            const easeOutQuad = (t) => t * (2 - t);
            const currentValue = startValue + (targetValue - startValue) * easeOutQuad(progress);
            
            // 格式化数字
            let formattedValue;
            if (suffix === '万' || suffix === '元') {
                formattedValue = currentValue.toLocaleString('zh-CN', {
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 0
                });
            } else {
                formattedValue = Math.floor(currentValue).toLocaleString('zh-CN');
            }
            
            element.textContent = formattedValue + suffix;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        
        requestAnimationFrame(animate);
    },
    
    // 初始化数据面板
    init() {
        // 延迟更新以确保DOM已加载
        setTimeout(() => {
            this.updateDisplay();
        }, 500);
        
        // 添加窗口大小改变时的重新计算
        window.addEventListener('resize', () => {
            setTimeout(() => {
                this.updateDisplay();
            }, 100);
        });
    }
};

// 第五章数据集 - 模拟电商数据
const dataset5 = {
    // 练习5-1：探索电商平台2018-2020年订单量与销售额的变化
    platformData: {
        labels: ['2018年', '2019年', '2020年'],
        orders: [12000, 15000, 18000],
        revenue: [1200, 1500, 1800]
    },
    
    // 练习5-2：探索不同商品品类的销售额和利润率
    categoryData: {
        labels: ['电子产品', '服装', '食品', '家居', '图书', '运动'],
        revenue: [450, 280, 320, 380, 150, 220],
        profitRate: [15, 25, 20, 18, 30, 22]
    },
    
    // 练习5-3：分析不同地区的销售额和用户数量
    regionData: {
        labels: ['华东', '华南', '华北', '华中', '西南', '西北', '东北'],
        revenue: [2800, 2200, 2500, 1800, 1200, 800, 1500],
        users: [45000, 38000, 42000, 28000, 18000, 12000, 25000]
    },
    
    // 练习5-4：分析月度销售趋势
    monthlyData: {
        labels: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
        revenue: [450, 380, 520, 480, 560, 620, 580, 650, 720, 850, 920, 1100],
        orders: [4200, 3500, 4800, 4400, 5200, 5800, 5400, 6000, 6800, 7800, 8500, 10000]
    }
};

// 图表实例存储
let charts = {};

// DOM加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing charts...');
    initializeEventListeners();
    
    // 延迟初始化图表以确保DOM完全渲染
    setTimeout(() => {
        initializeCharts();
        dashboardStats.init(); // 初始化数据面板
        showChart('platform'); // 默认显示第一个图表
        console.log('Charts initialized:', Object.keys(charts));
    }, 300);
});

// 初始化事件监听器
function initializeEventListeners() {
    // 图表类型切换按钮
    const chartButtons = document.querySelectorAll('.chart-type-btn');
    chartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const chartType = this.getAttribute('data-chart');
            
            // 更新按钮状态
            chartButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // 显示对应的图表
            showChart(chartType);
        });
    });
    
    // 平台数据集选择器
    const platformDataset = document.getElementById('platform-dataset');
    if (platformDataset) {
        platformDataset.addEventListener('change', function() {
            updatePlatformChart(this.value);
        });
    }
}

// 初始化所有图表
function initializeCharts() {
    console.log('Initializing charts...');
    
    // 初始化平台发展趋势图
    charts.platform = initializePlatformChart();
    console.log('Platform chart initialized:', charts.platform ? 'success' : 'failed');
    
    // 初始化商品品类分析图
    charts.category = initializeCategoryChart();
    console.log('Category chart initialized:', charts.category ? 'success' : 'failed');
    
    // 初始化地区分布图
    charts.region = initializeRegionChart();
    console.log('Region chart initialized:', charts.region ? 'success' : 'failed');
    
    // 初始化月度趋势图
    charts.monthly = initializeMonthlyChart();
    console.log('Monthly chart initialized:', charts.monthly ? 'success' : 'failed');
}

// 显示指定图表
function showChart(chartType) {
    // 隐藏所有图表容器
    const containers = document.querySelectorAll('.chart-container');
    containers.forEach(container => {
        container.classList.remove('active');
    });
    
    // 显示选中的图表容器
    const selectedContainer = document.getElementById(chartType + '-chart');
    if (selectedContainer) {
        selectedContainer.classList.add('active');
        
        // 重新渲染图表以确保正确显示
        if (charts[chartType]) {
            console.log('Resizing chart:', chartType);
            setTimeout(() => {
                charts[chartType].resize();
            }, 100);
        } else {
            console.warn('Chart not found:', chartType);
        }
        
        // 根据当前图表类型更新数据面板的重点指标
        updateDashboardForChart(chartType);
    }
}

// 根据图表类型更新数据面板高亮
function updateDashboardForChart(chartType) {
    const statCards = document.querySelectorAll('.stat-card');
    
    // 移除所有高亮
    statCards.forEach(card => {
        card.classList.remove('highlighted');
    });
    
    // 根据图表类型高亮相应的指标
    let highlightIndex = -1;
    switch (chartType) {
        case 'platform':
            highlightIndex = 0; // 总销售额
            break;
        case 'category':
            highlightIndex = 3; // 平均客单价
            break;
        case 'region':
            highlightIndex = 2; // 活跃用户
            break;
        case 'monthly':
            highlightIndex = 1; // 总订单量
            break;
    }
    
    if (highlightIndex >= 0 && statCards[highlightIndex]) {
        statCards[highlightIndex].classList.add('highlighted');
    }
}

// 初始化平台发展趋势图表
function initializePlatformChart() {
    console.log('Initializing platform chart...');
    
    const ctx = document.getElementById('platform-canvas');
    if (!ctx) {
        console.error('Platform canvas container not found');
        return null;
    }
    
    console.log('Container found:', ctx);
    console.log('Container dimensions:', ctx.offsetWidth, 'x', ctx.offsetHeight);
    
    // 检查ECharts是否可用
    if (typeof echarts === 'undefined') {
        console.error('ECharts library not loaded');
        return null;
    }
    
    const chart = echarts.init(ctx);
    console.log('ECharts instance created:', chart);
    
    const option = {
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'cross',
                crossStyle: {
                    color: '#999'
                }
            }
        },
        legend: {
            data: ['订单量', '销售额'],
            top: 10
        },
        xAxis: {
            type: 'category',
            data: dataset5.platformData.labels,
            axisPointer: {
                type: 'shadow'
            }
        },
        yAxis: [
            {
                type: 'value',
                name: '订单量',
                min: 0,
                max: 25000,
                interval: 5000,
                axisLabel: {
                    formatter: '{value}'
                }
            },
            {
                type: 'value',
                name: '销售额',
                min: 0,
                max: 2500,
                interval: 500,
                axisLabel: {
                    formatter: '{value}万'
                }
            }
        ],
        series: [
            {
                name: '订单量',
                type: 'bar',
                data: dataset5.platformData.orders,
                itemStyle: {
                    color: 'rgba(102, 126, 234, 0.8)'
                }
            },
            {
                name: '销售额',
                type: 'line',
                yAxisIndex: 1,
                data: dataset5.platformData.revenue,
                itemStyle: {
                    color: 'rgba(245, 87, 108, 0.8)'
                },
                lineStyle: {
                    width: 3
                }
            }
        ]
    };
    
    chart.setOption(option);
    
    // 确保图表正确渲染
    setTimeout(() => {
        chart.resize();
    }, 100);
    
    return chart;
}

// 更新平台图表
function updatePlatformChart(datasetType) {
    if (!charts.platform) return;
    
    let data;
    switch (datasetType) {
        case 'orders':
            data = dataset5.platformData.orders;
            break;
        case 'revenue':
            data = dataset5.platformData.revenue;
            break;
        default:
            data = dataset5.platformData.orders;
    }
    
    const option = {
        series: [{
            data: datasetType === 'orders' ? data : null
        }, {
            data: datasetType === 'revenue' ? data : null
        }]
    };
    
    charts.platform.setOption(option);
    
    // 更新数据面板以反映数据变化
    if (datasetType === 'revenue') {
        dashboardStats.animateNumber('total-revenue', dataset5.platformData.revenue.reduce((a,b) => a+b, 0), '万');
    } else if (datasetType === 'orders') {
        dashboardStats.animateNumber('total-orders', dataset5.platformData.orders.reduce((a,b) => a+b, 0));
    }
}

// 初始化商品品类分析图表
function initializeCategoryChart() {
    const ctx = document.getElementById('category-canvas');
    if (!ctx) {
        console.error('Category canvas container not found');
        return null;
    }
    
    const chart = echarts.init(ctx);
    
    const option = {
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'cross'
            }
        },
        legend: {
            data: ['销售额', '利润率'],
            top: 10
        },
        xAxis: {
            type: 'category',
            data: dataset5.categoryData.labels,
            axisLabel: {
                rotate: 30
            }
        },
        yAxis: [
            {
                type: 'value',
                name: '销售额',
                position: 'left',
                axisLabel: {
                    formatter: '{value}万'
                }
            },
            {
                type: 'value',
                name: '利润率',
                position: 'right',
                axisLabel: {
                    formatter: '{value}%'
                }
            }
        ],
        series: [
            {
                name: '销售额',
                type: 'bar',
                data: dataset5.categoryData.revenue,
                itemStyle: {
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                        { offset: 0, color: '#667eea' },
                        { offset: 1, color: '#764ba2' }
                    ])
                }
            },
            {
                name: '利润率',
                type: 'line',
                yAxisIndex: 1,
                data: dataset5.categoryData.profitRate,
                itemStyle: {
                    color: '#f5576c'
                },
                lineStyle: {
                    width: 3
                },
                symbol: 'circle',
                symbolSize: 8
            }
        ]
    };
    
    chart.setOption(option);
    
    // 确保图表正确渲染
    setTimeout(() => {
        chart.resize();
    }, 100);
    
    return chart;
}

// 初始化地区分布图表
function initializeRegionChart() {
    const ctx = document.getElementById('region-canvas');
    if (!ctx) {
        console.error('Region canvas container not found');
        return null;
    }
    
    const chart = echarts.init(ctx);
    
    const option = {
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            }
        },
        legend: {
            data: ['销售额', '用户数量'],
            top: 10
        },
        xAxis: {
            type: 'value'
        },
        yAxis: {
            type: 'category',
            data: dataset5.regionData.labels
        },
        series: [
            {
                name: '销售额',
                type: 'bar',
                data: dataset5.regionData.revenue,
                itemStyle: {
                    color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                        { offset: 0, color: '#36d1dc' },
                        { offset: 1, color: '#5b86e5' }
                    ])
                }
            },
            {
                name: '用户数量',
                type: 'bar',
                data: dataset5.regionData.users,
                itemStyle: {
                    color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                        { offset: 0, color: '#f093fb' },
                        { offset: 1, color: '#f5576c' }
                    ])
                }
            }
        ]
    };
    
    chart.setOption(option);
    
    // 确保图表正确渲染
    setTimeout(() => {
        chart.resize();
    }, 100);
    
    return chart;
}

// 初始化月度趋势图表
function initializeMonthlyChart() {
    const ctx = document.getElementById('monthly-canvas');
    if (!ctx) {
        console.error('Monthly canvas container not found');
        return null;
    }
    
    const chart = echarts.init(ctx);
    
    const option = {
        tooltip: {
            trigger: 'axis'
        },
        legend: {
            data: ['销售额', '订单量'],
            top: 10
        },
        xAxis: {
            type: 'category',
            data: dataset5.monthlyData.labels,
            boundaryGap: false
        },
        yAxis: [
            {
                type: 'value',
                name: '销售额',
                position: 'left',
                axisLabel: {
                    formatter: '{value}万'
                }
            },
            {
                type: 'value',
                name: '订单量',
                position: 'right',
                axisLabel: {
                    formatter: '{value}'
                }
            }
        ],
        series: [
            {
                name: '销售额',
                type: 'line',
                data: dataset5.monthlyData.revenue,
                smooth: true,
                itemStyle: {
                    color: '#667eea'
                },
                lineStyle: {
                    width: 3
                },
                areaStyle: {
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                        { offset: 0, color: 'rgba(102, 126, 234, 0.3)' },
                        { offset: 1, color: 'rgba(102, 126, 234, 0.1)' }
                    ])
                }
            },
            {
                name: '订单量',
                type: 'line',
                yAxisIndex: 1,
                data: dataset5.monthlyData.orders,
                smooth: true,
                itemStyle: {
                    color: '#f5576c'
                },
                lineStyle: {
                    width: 3
                },
                areaStyle: {
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                        { offset: 0, color: 'rgba(245, 87, 108, 0.3)' },
                        { offset: 1, color: 'rgba(245, 87, 108, 0.1)' }
                    ])
                }
            }
        ]
    };
    
    chart.setOption(option);
    
    // 确保图表正确渲染
    setTimeout(() => {
        chart.resize();
    }, 100);
    
    return chart;
}

// 窗口大小改变时重新调整图表大小
window.addEventListener('resize', function() {
    Object.values(charts).forEach(chart => {
        if (chart) {
            chart.resize();
        }
    });
});

// 工具函数：生成随机颜色
function generateColors(count) {
    const colors = [
        '#667eea', '#764ba2', '#f093fb', '#f5576c', 
        '#36d1dc', '#5b86e5', '#fa709a', '#fee140',
        '#30cfd0', '#330867', '#ff6b6b', '#4ecdc4'
    ];
    
    const result = [];
    for (let i = 0; i < count; i++) {
        result.push(colors[i % colors.length]);
    }
    return result;
}

// 工具函数：格式化数字
function formatNumber(num) {
    if (num >= 10000) {
        return (num / 10000).toFixed(1) + '万';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'k';
    }
    return num.toString();
}

// 工具函数：添加动画效果
function addChartAnimation(chart, duration = 1000) {
    const option = chart.getOption();
    option.animation = true;
    option.animationDuration = duration;
    option.animationEasing = 'elasticOut';
    chart.setOption(option);
}

// 导出函数供外部使用
window.DataVisualization = {
    charts,
    dataset5,
    dashboardStats,
    showChart,
    updatePlatformChart
};
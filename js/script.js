// 实时时间显示
function updateDateTime() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    const dateTimeString = `🕐 ${year}年${month}月${day}日${hours}:${minutes}:${seconds}`;
    document.getElementById('datetime').textContent = dateTimeString;
}

// 每秒更新时间
setInterval(updateDateTime, 1000);
updateDateTime();


// 事件紧急程度图表 - 使用ECharts
function createUrgencyChart() {
    try {
        console.log('Creating urgencyChart...');
        const chartDom = document.getElementById('urgencyChart');
        if (!chartDom) {
            console.error('urgencyChart element not found');
            return;
        }
        console.log('urgencyChart element found:', chartDom);
        const myChart = echarts.init(chartDom);
        console.log('ECharts instance created for urgencyChart');

    const option = {
        backgroundColor: 'transparent',
        // 优化的动画配置
        animation: true,
        animationDuration: 2000,
        animationEasing: 'elasticOut',
        animationDelay: function (idx) {
            return idx * 300;
        },
        title: [
            {
                text: '总数',
                left: '39%',
                top: '38%',
                textAlign: 'center',
                textStyle: {
                    color: '#00ffff',
                    fontSize: 16,
                    fontWeight: 'normal'
                }
            },
            {
                text: '1,247',
                left: '39%',
                top: '48%',
                textAlign: 'center',
                textStyle: {
                    color: '#ffffff',
                    fontSize: 20,
                    fontWeight: 'bold'
                }
            }
        ],
        legend: {
            orient: 'vertical',
            right: '2%',
            top: 'center',
            textStyle: {
                color: '#ffffff',
                fontSize: 14
            },
            itemWidth: 12,
            itemHeight: 12,
            itemGap: 20
        },
        series: [
            // 外层底色圆环
            {
                type: 'pie',
                radius: ['40%', '80%'],
                center: ['40%', '50%'],
                silent: true,
                label: {
                    show: false
                },
                labelLine: {
                    show: false
                },
                data: [{
                    value: 100,
                    itemStyle: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    }
                }]
            },
            // 主要数据圆环
            {
                type: 'pie',
                radius: ['45%', '75%'],
                center: ['40%', '50%'],
                avoidLabelOverlap: false,
                label: {
                    show: true,
                    position: 'outside',
                    formatter: '{b}\n{c}%',
                    textStyle: {
                        color: '#ffffff',
                        fontSize: 14,
                        fontWeight: 'bold'
                    }
                },
                labelLine: {
                    show: true,
                    length: 15,
                    length2: 10,
                    lineStyle: {
                        color: '#ffffff',
                        width: 1
                    }
                },
                data: [
                    {
                        value: 32,
                        name: '普通',
                        itemStyle: {
                            color: '#ffd54f'
                        }
                    },
                    {
                        value: 36,
                        name: '紧急',
                        itemStyle: {
                            color: '#7e57c2'
                        }
                    },
                    {
                        value: 32,
                        name: '非常紧急',
                        itemStyle: {
                            color: '#26c6da'
                        }
                    }
                ]
            }
        ]
    };

        myChart.setOption(option);
        console.log('urgencyChart option set successfully');

        // 将图表实例和配置保存到全局管理器
        window.chartManager = window.chartManager || {};
        window.chartManager.urgencyChart = {
            instance: myChart,
            option: option,
            emptyOption: {
                series: [
                    {
                        data: [{value: 100, itemStyle: {color: 'rgba(255, 255, 255, 0.1)'}}]
                    },
                    {
                        data: [
                            {value: 0, name: '普通'},
                            {value: 0, name: '紧急'},
                            {value: 0, name: '非常紧急'}
                        ]
                    }
                ]
            }
        };

        // 响应式调整
        window.addEventListener('resize', function() {
            myChart.resize();
        });

        console.log('urgencyChart created successfully');
    } catch (error) {
        console.error('Error creating urgencyChart:', error);
    }
}

// 事件上报情况图表 - 使用ECharts
function createReportingChart() {
    try {
        console.log('Creating reportingChart...');
        const chartDom = document.getElementById('reportingChart');
        if (!chartDom) {
            console.error('reportingChart element not found');
            return;
        }
        console.log('reportingChart element found:', chartDom);
        const myChart = echarts.init(chartDom);
        const option = {
            backgroundColor: 'transparent',
            // 优化的动画配置
            animation: true,
            animationDuration: 8000, // 总动画时长8秒
            animationEasing: 'elasticOut',
            animationDelay: 0, // 全局不延迟，让每个柱子控制自己的延迟
            tooltip: {
                trigger: 'axis',
                axisPointer: {
                    type: 'shadow'
                },
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                borderColor: '#00d4ff',
                borderWidth: 1,
                textStyle: {
                    color: '#fff'
                }
            },
            legend: {
                data: ['已上报', '未上报'], // 只显示实际数据系列，不包括背景
                textStyle: {
                    color: '#ffffff',
                    fontSize: 14
                },
                top: '5%',
                right: '5%'
            },
            grid: {
                left: '3%',
                right: '4%',
                bottom: '3%',
                containLabel: true
            },
            xAxis: {
                type: 'category',
                data: ['事件1', '事件2', '事件3', '事件4', '事件5'],
                axisLine: {
                    lineStyle: {
                        color: 'rgba(255, 255, 255, 0.2)'
                    }
                },
                axisTick: {
                    show: false
                },
                axisLabel: {
                    color: '#ffffff',
                    fontSize: 12
                }
            },
            yAxis: {
                type: 'value',
                max: 100,
                axisLine: {
                    show: false
                },
                axisTick: {
                    show: false
                },
                axisLabel: {
                    color: '#ffffff',
                    fontSize: 12
                },
                splitLine: {
                    lineStyle: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    }
                }
            },
            series: [
                {
                    name: '已上报',
                    type: 'bar',
                    data: [85, 50, 70, 95, 80],
                    // 优化的柱子动画配置
                    animation: true,
                    animationDuration: 1500, // 每个柱子动画1.5秒
                    animationEasing: 'bounceOut',
                    animationDelay: function (idx) {
                        return idx * 1200; // 每个蓝色柱子间隔1.2秒开始
                    },
                    itemStyle: {
                        color: {
                            type: 'linear',
                            x: 0,
                            y: 0,
                            x2: 0,
                            y2: 1,
                            colorStops: [{
                                offset: 0, color: 'rgba(55, 137, 255, 1)' // 顶部颜色
                            }, {
                                offset: 1, color: 'rgba(55, 137, 255, 0.2)' // 底部颜色
                            }]
                        },
                        borderRadius: [4, 4, 0, 0]
                    },
                    backgroundStyle: {
                          color: 'rgba(7,65,124,0.8)'
                    },
                    showBackground: true,
                    barWidth: '20%',
                    label: {
                        show: true,
                        position: 'top',
                        color: '#00ffff',
                        fontSize: 11,
                        fontWeight: 'bold',
                        textShadow: '0 0 4px rgba(0, 255, 255, 0.8)',
                        formatter: '{c}',
                        // 数字动画
                        animation: true,
                        animationDuration: 600,
                        animationEasing: 'bounceOut',
                        animationDelay: function (idx) {
                            return idx * 2500 + 2000; // 蓝色柱子完成后数字出现
                        }
                    }
                },
                {
                    name: '未上报',
                    type: 'bar',
                    data: [50, 65, 35, 45, 35],
                    itemStyle: {
                        color: {
                            type: 'linear',
                            x: 0,
                            y: 0,
                            x2: 0,
                            y2: 1,
                            colorStops: [{
                                offset: 0, color: 'rgba(250, 216, 112, 1)' // 顶部颜色
                            }, {
                                offset: 1, color: 'rgba(250, 216, 112, 0.2)' // 底部颜色
                            }]
                        },
                        borderRadius: [4, 4, 0, 0]
                    },
                    backgroundStyle: {
                        color: 'rgba(7,65,124,0.8)'
                    },
                    showBackground: true,
                    barWidth: '20%',
                    label: {
                        show: true,
                        position: 'top',
                        color: '#ffd54f',
                        fontSize: 11,
                        fontWeight: 'bold',
                        textShadow: '0 0 4px rgba(255, 213, 79, 0.8)',
                        formatter: '{c}',
                        // 数字动画
                        animation: true,
                        animationDuration: 600,
                        animationEasing: 'bounceOut',
                        animationDelay: function (idx) {
                            return idx * 400 + 1000; // 黄色柱子数字稍晚出现
                        }
                    }
                }
            ]
        };

        myChart.setOption(option);
        console.log('reportingChart option set successfully');

        // 将图表实例和配置保存到全局管理器
        window.chartManager.reportingChart = {
            instance: myChart,
            option: option,
            emptyOption: {
                series: [
                    {data: [0, 0, 0, 0, 0]},
                    {data: [0, 0, 0, 0, 0]}
                ]
            }
        };

        // 响应式处理
        window.addEventListener('resize', function() {
            myChart.resize();
        });

    console.log('reportingChart created successfully');
    } catch (error) {
        console.error('Error creating reportingChart:', error);
    }
}

// 评价情况图表
function createEvaluationChart() {
    try {
        console.log('Creating evaluationChart...');
        const chartDom = document.getElementById('evaluationChart');
        if (!chartDom) {
            console.error('evaluationChart element not found');
            return;
        }
        console.log('evaluationChart element found:', chartDom);
        const myChart = echarts.init(chartDom);
        console.log('ECharts instance created for evaluationChart');

    const option = {
        backgroundColor: 'transparent',
        // 动画配置
        animation: true,
        animationDuration: 25000, // 总动画时长25秒
        animationEasing: 'cubicOut',
        animationDelay: 0, // 全局不延迟，让每个系列控制自己的延迟
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            },
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            borderColor: 'rgba(255, 255, 255, 0.2)',
            borderWidth: 1,
            textStyle: {
                color: '#ffffff',
                fontSize: 12
            },
            formatter: function(params) {
                let result = params[0].name + '<br/>';
                const colors = {
                    '满意': '#0bb988',
                    '基本满意': '#fad870',
                    '不满意': '#ff6b81'
                };
                params.forEach(function(item) {
                    const color = colors[item.seriesName] || item.color;
                    result += '<span style="display:inline-block;margin-right:5px;border-radius:50%;width:6px;height:6px;background-color:' + color + ';"></span>';
                    result += item.seriesName + ': ' + item.value + '<br/>';
                });
                return result;
            }
        },
        legend: {
            data: ['满意', '基本满意', '不满意'],
            top: '5%',
            textStyle: {
                color: '#ffffff',
                fontSize: 14
            },
            itemWidth: 8,
            itemHeight: 8,
            itemGap: 15
        },
        grid: {
            left: '3%',
            right: '3%',
            bottom: '0%',
            top: '25%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            data: ['地区01', '地区02', '地区03', '地区04', '地区05'],
            axisLine: {
                show: false
            },
            axisTick: {
                show: false
            },
            axisLabel: {
                color: '#ffffff',
                fontSize: 13
            }
        },
        yAxis: {
            type: 'value',
            max: 100,
            splitLine: {
                lineStyle: {
                    color: 'rgba(255, 255, 255, 0.1)',
                    width: 1
                }
            },
            axisLabel: {
                color: '#ffffff',
                fontSize: 10
            },
            axisLine: {
                show: false
            },
            axisTick: {
                show: false
            }
        },
        series: [
            {
                name: '满意',
                type: 'bar',
                data: [85, 65, 45, 90, 55],
                // 柱子动画配置
                animation: true,
                animationDuration: 3000, // 每个柱子动画3秒
                animationEasing: 'cubicOut',
                animationDelay: function (idx) {
                    return idx * 4000; // 每个地区间隔4秒开始
                },
                itemStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [{
                            offset: 0, color: 'rgba(11, 185, 136, 1)' // 顶部亮绿色，90%不透明度
                        }, {
                            offset: 1, color: 'rgba(11, 185, 136, 0.2)' // 底部深绿色，20%不透明度
                        }]
                    }
                },
                backgroundStyle: {
                    color: 'rgba(0,50,100,0.4)'
                },
                showBackground: true,
                barWidth: '20%',
                barGap: '10%',
                barCategoryGap: '40%'
            },
            {
                name: '基本满意',
                type: 'bar',
                data: [70, 50, 35, 75, 40],
                // 柱子动画配置
                animation: true,
                animationDuration: 3000, // 每个柱子动画3秒
                animationEasing: 'cubicOut',
                animationDelay: function (idx) {
                    return idx * 4000 + 1000; // 比绿色柱子晚1秒开始
                },
                itemStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [{
                            offset: 0, color: 'rgba(250, 216, 112, 1)' // 顶部亮黄色，90%不透明度
                        }, {
                            offset: 1, color: 'rgba(250, 216, 112, 0.2)' // 底部深黄色，20%不透明度
                        }]
                    }
                },
                backgroundStyle: {
                    color: 'rgba(0,50,100,0.4)'
                },
                showBackground: true,
                barWidth: '20%'
            },
            {
                name: '不满意',
                type: 'bar',
                data: [25, 15, 50, 20, 45],
                // 柱子动画配置
                animation: true,
                animationDuration: 3000, // 每个柱子动画3秒
                animationEasing: 'cubicOut',
                animationDelay: function (idx) {
                    return idx * 4000 + 2000; // 比绿色柱子晚2秒开始
                },
                itemStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [{
                            offset: 0, color: 'rgba(253, 98, 146, 1)' // 顶部亮粉色，90%不透明度
                        }, {
                            offset: 1, color: 'rgba(253, 98, 146, 0.2)' // 底部深粉色，20%不透明度
                        }]
                    }
                },
                backgroundStyle: {
                    color: 'rgba(0,50,100,0.4)'
                },
                showBackground: true,
                barWidth: '20%'
            }
        ]
    };

        myChart.setOption(option);
        console.log('evaluationChart option set successfully');

        // 将图表实例和配置保存到全局管理器
        window.chartManager.evaluationChart = {
            instance: myChart,
            option: option,
            emptyOption: {
                series: [
                    {data: [0, 0, 0, 0, 0]},
                    {data: [0, 0, 0, 0, 0]},
                    {data: [0, 0, 0, 0, 0]}
                ]
            }
        };

        // 响应式处理
        window.addEventListener('resize', function() {
            myChart.resize();
        });

        console.log('evaluationChart created successfully');
    } catch (error) {
        console.error('Error creating evaluationChart:', error);
    }
}


// 最近七日上报趋势图表
function createTrendChart() {
    try {
        console.log('Creating trendChart...');
        const chartDom = document.getElementById('trendChart');
        if (!chartDom) {
            console.error('trendChart element not found');
            return;
        }
        const myChart = echarts.init(chartDom);

    const option = {
        backgroundColor: 'transparent',
        // 动画配置
        animation: true,
        animationDuration: 3800,
        animationEasing: 'cubicOut',
        animationDelay: function (idx) {
            return idx * 200;
        },
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'cross',
                label: {
                    backgroundColor: '#6a7985'
                }
            },
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            borderColor: 'rgba(255, 255, 255, 0.2)',
            borderWidth: 1,
            textStyle: {
                color: '#ffffff',
                fontSize: 12
            },
            formatter: function(params) {
                let result = params[0].name + '<br/>';
                const colors = {
                    '事件': '#fad870',
                    '日志': '#0bb988'
                };
                params.forEach(function(item) {
                    const color = colors[item.seriesName] || item.color;
                    result += '<span style="display:inline-block;margin-right:5px;border-radius:50%;width:6px;height:6px;background-color:' + color + ';"></span>';
                    result += item.seriesName + ': ' + item.value + '<br/>';
                });
                return result;
            }
        },
        legend: {
            data: ['事件', '日志'],
            top: '5%',
            right: '5%',
            textStyle: {
                color: '#ffffff',
                fontSize: 14
            },
            itemWidth: 20,
            itemHeight: 6,
            itemGap: 15
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            top: '20%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            boundaryGap: false,
            data: ['星期一', '星期二', '星期三', '星期四', '星期五', '星期六', '星期日'],
            axisLine: {
                lineStyle: {
                    color: 'rgba(255, 255, 255, 0.3)'
                }
            },
            axisTick: {
                show: false
            },
            axisLabel: {
                color: '#ffffff',
                fontSize: 12
            }
        },
        yAxis: {
            type: 'value',
            name: '(个数)',
            nameTextStyle: {
                color: '#ffffff',
                fontSize: 12
            },
            max: 100,
            splitLine: {
                lineStyle: {
                    color: 'rgba(255, 255, 255, 0.1)',
                    width: 1
                }
            },
            axisLabel: {
                color: '#ffffff',
                fontSize: 10
            },
            axisLine: {
                show: false
            },
            axisTick: {
                show: false
            }
        },
        series: [
            {
                name: '事件',
                type: 'line',
                smooth: true,
                data: [40, 25, 35, 44, 30, 45, 55],
                lineStyle: {
                    color: '#fad870',
                    width: 3
                },
                itemStyle: {
                    color: '#fad870',
                    borderColor: '#fad870',
                    borderWidth: 2
                },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [{
                            offset: 0, color: 'rgba(250, 216, 112, 0.3)'
                        }, {
                            offset: 1, color: 'rgba(250, 216, 112, 0.05)'
                        }]
                    }
                },
                symbol: 'circle',
                symbolSize: 6
            },
            {
                name: '日志',
                type: 'line',
                smooth: true,
                data: [20, 35, 25, 15, 40, 65, 85],
                lineStyle: {
                    color: '#0bb988',
                    width: 3
                },
                itemStyle: {
                    color: '#0bb988',
                    borderColor: '#0bb988',
                    borderWidth: 2
                },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [{
                            offset: 0, color: 'rgba(11, 185, 136, 0.3)'
                        }, {
                            offset: 1, color: 'rgba(11, 185, 136, 0.05)'
                        }]
                    }
                },
                symbol: 'circle',
                symbolSize: 6
            }
        ]
    };

        myChart.setOption(option);
        console.log('trendChart created successfully');

        // 将图表实例和配置保存到全局管理器
        window.chartManager.trendChart = {
            instance: myChart,
            option: option,
            emptyOption: {
                series: [
                    {data: [0, 0, 0, 0, 0, 0, 0]},
                    {data: [0, 0, 0, 0, 0, 0, 0]}
                ]
            }
        };

        // 响应式处理
        window.addEventListener('resize', function() {
            myChart.resize();
        });
    } catch (error) {
        console.error('Error creating trendChart:', error);
    }
}

// 事件得分图表
function createScoreChart() {
    try {
        console.log('Creating scoreChart...');
        const chartDom = document.getElementById('scoreChart');
        if (!chartDom) {
            console.error('scoreChart element not found');
            return;
        }
        const myChart = echarts.init(chartDom);

    const option = {
        backgroundColor: 'transparent',
        // 动画配置
        animation: true,
        animationDuration: 18000, // 总动画时长18秒（5个柱子 × 3.5秒 + 缓冲）
        animationEasing: 'cubicOut',
        animationDelay: 0, // 全局不延迟，让柱子控制自己的延迟
        animationDurationUpdate: 1500,
        animationEasingUpdate: 'cubicInOut',
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            },
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            borderColor: 'rgba(255, 255, 255, 0.2)',
            borderWidth: 1,
            textStyle: {
                color: '#ffffff',
                fontSize: 12
            },
            formatter: function(params) {
                return params[0].name + '<br/>' +
                       '得分: ' + params[0].value + '分';
            }
        },
        grid: {
            left: '2%',
            right: '2%',
            bottom: '5%',
            top: '25%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            data: ['事件1', '事件2', '事件3', '事件4', '事件5'],
            axisLine: {
                show: false
            },
            axisTick: {
                show: false
            },
            axisLabel: {
                color: '#ffffff',
                fontSize: 12
            }
        },
        yAxis: {
            type: 'value',
            name: '(分数)',
            nameTextStyle: {
                color: '#ffffff',
                fontSize: 12
            },
            max: 100,
            splitLine: {
                lineStyle: {
                    color: 'rgba(255, 255, 255, 0.1)',
                    width: 1
                }
            },
            axisLabel: {
                color: '#ffffff',
                fontSize: 10
            },
            axisLine: {
                show: false
            },
            axisTick: {
                show: false
            }
        },
        series: [
            {
                name: '得分',
                type: 'bar',
                data: [86, 64, 52, 61, 28],
                // 柱状图动画配置
                animation: true,
                animationDuration: 2500, // 每个柱子动画2.5秒
                animationEasing: 'cubicOut',
                animationDelay: function (idx) {
                    return idx * 3500; // 每个柱子间隔3.5秒开始
                },
                itemStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [{
                            offset: 0, color: 'rgba(55, 137, 255, 1)' // 顶部亮蓝色
                        }, {
                            offset: 1, color: 'rgba(55, 137, 255, 0.2)' // 底部深蓝色
                        }]
                    },
                    // 添加阴影效果
                    shadowColor: 'rgba(55, 137, 255, 0.4)',
                    shadowBlur: 10,
                    shadowOffsetY: 5
                },
                backgroundStyle: {
                    color: 'rgba(7,62,119,0.5)'
                },
                showBackground: true,
                barWidth: '40%',
                label: {
                    show: true,
                    position: 'top',
                    color: '#00ffff',
                    fontSize: 12,
                    fontWeight: 'bold',
                    fontFamily: 'Arial, sans-serif',
                    textShadow: '0 0 6px rgba(0, 255, 255, 0.8)',
                    formatter: '{c}', // 显示数值
                    // 标签动画
                    animation: true,
                    animationDuration: 800, // 数字出现动画时长
                    animationEasing: 'elasticOut',
                    animationDelay: function (idx) {
                        return idx * 3500 + 2500; // 标签在柱子动画完成后出现
                    }
                },
                // 添加强调效果
                emphasis: {
                    itemStyle: {
                        color: {
                            type: 'linear',
                            x: 0,
                            y: 0,
                            x2: 0,
                            y2: 1,
                            colorStops: [{
                                offset: 0, color: 'rgba(55, 137, 255, 1)'
                            }, {
                                offset: 1, color: 'rgba(55, 137, 255, 0.4)'
                            }]
                        },
                        shadowColor: 'rgba(55, 137, 255, 0.8)',
                        shadowBlur: 20,
                        shadowOffsetY: 8
                    }
                }
            }
        ]
    };

    myChart.setOption(option);

        // 将图表实例和配置保存到全局管理器
        window.chartManager.scoreChart = {
            instance: myChart,
            option: option,
            emptyOption: {
                series: [{
                    data: [0, 0, 0, 0, 0]
                }]
            }
        };

        // 响应式处理
        window.addEventListener('resize', function() {
            myChart.resize();
        });
        console.log('scoreChart created successfully');
    } catch (error) {
        console.error('Error creating scoreChart:', error);
    }
}




// 日志类型统计图表
function createLogAreaChart() {
    try {
        console.log('Creating logAreaChart...');
        const chartDom = document.getElementById('logAreaChart');
        if (!chartDom) {
            console.error('logAreaChart element not found');
            return;
        }
        const myChart = echarts.init(chartDom);

    const option = {
        backgroundColor: 'transparent',
        // 动画配置
        animation: true,
        animationDuration: 3600,
        animationEasing: 'cubicOut',
        animationDelay: function (idx) {
            return idx * 600;
        },
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            },
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            borderColor: 'rgba(255, 255, 255, 0.2)',
            borderWidth: 1,
            textStyle: {
                color: '#ffffff',
                fontSize: 12
            },
            formatter: function(params) {
                return params[0].name + '<br/>' +
                       '数量: ' + params[0].value + '个';
            }
        },
        grid: {
            left: '3%',
            right: '3%',
            bottom: '5%',
            top: '25%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            data: ['重点巡查', '特殊人群', '为民服务'],
            axisLine: {
                show: false
            },
            axisTick: {
                show: false
            },
            axisLabel: {
                color: '#ffffff',
                fontSize: 12
            }
        },
        yAxis: {
            type: 'value',
            name: '(分数)',
            nameTextStyle: {
                color: '#ffffff',
                fontSize: 12
            },
            max: 100,
            splitLine: {
                lineStyle: {
                    color: 'rgba(255, 255, 255, 0.1)',
                    width: 1
                }
            },
            axisLabel: {
                color: '#ffffff',
                fontSize: 10
            },
            axisLine: {
                show: false
            },
            axisTick: {
                show: false
            }
        },
        series: [
            {
                name: '数量',
                type: 'custom',
                // 添加动画配置
                animation: true,
                animationDuration: 3600,
                animationEasing: 'cubicOut',
                animationDelay: function (idx) {
                    return idx * 600;
                },
                data: [
                    {name: '重点巡查', value: [0, 100]},
                    {name: '特殊人群', value: [1, 55]},
                    {name: '为民服务', value: [2, 80]}
                ],
                renderItem: function (params, api) {
                    const categoryIndex = api.value(0);
                    const value = api.value(1);
                    const start = api.coord([categoryIndex, 0]);
                    const end = api.coord([categoryIndex, value]);
                    const height = start[1] - end[1];
                    const width = api.size([1, 0])[0] * 0.5; // 底部宽度

                    return {
                        type: 'polygon',
                        shape: {
                            points: [
                                [start[0] - width/2, start[1]], // 底部左
                                [start[0] + width/2, start[1]], // 底部右
                                [start[0], end[1]] // 顶部中心点
                            ]
                        },
                        style: {
                            fill: {
                                type: 'linear',
                                x: 0,
                                y: 0,
                                x2: 0,
                                y2: 1,
                                colorStops: [{
                                    offset: 0, color: 'rgba(0, 255, 255, 1)' // 顶部亮青色
                                }, {
                                    offset: 1, color: 'rgba(0, 255, 255, 0.3)' // 底部深青色
                                }]
                            },
                            shadowColor: 'rgba(0, 255, 255, 0.4)',
                            shadowBlur: 10,
                            shadowOffsetY: 5
                        }
                    };
                }
            }
        ]
    };

        // 初始动画效果
        const originalData = [
            {name: '重点巡查', value: [0, 100]},
            {name: '特殊人群', value: [1, 55]},
            {name: '为民服务', value: [2, 80]}
        ];

        // 先设置空数据
        const initialOption = {
            ...option,
            series: [{
                ...option.series[0],
                data: [
                    {name: '重点巡查', value: [0, 0]},
                    {name: '特殊人群', value: [1, 0]},
                    {name: '为民服务', value: [2, 0]}
                ]
            }]
        };
        myChart.setOption(initialOption);

        // 延迟后开始动画
        setTimeout(() => {
            let step = 0;
            const steps = 20;
            const interval = setInterval(() => {
                step++;
                const progress = step / steps;
                const easedProgress = 1 - Math.pow(1 - progress, 3);

                const animatedData = originalData.map(item => ({
                    name: item.name,
                    value: [item.value[0], item.value[1] * easedProgress]
                }));

                myChart.setOption({
                    series: [{
                        data: animatedData
                    }]
                }, false);

                if (step >= steps) {
                    clearInterval(interval);
                }
            }, 50);
        }, 200);

        console.log('logAreaChart created successfully');

        // 将图表实例和配置保存到全局管理器
        window.chartManager.logAreaChart = {
            instance: myChart,
            option: option,
            // 日志图表的特殊动画函数
            playAnimation: function() {
                const originalData = [
                    {name: '重点巡查', value: [0, 100]},
                    {name: '特殊人群', value: [1, 55]},
                    {name: '为民服务', value: [2, 80]}
                ];

                // 先重置所有三角形为0
                this.instance.setOption({
                    series: [{
                        data: [
                            {name: '重点巡查', value: [0, 0]},
                            {name: '特殊人群', value: [1, 0]},
                            {name: '为民服务', value: [2, 0]}
                        ]
                    }]
                }, false);

                // 为每个三角形创建带延迟的动画
                originalData.forEach((item, index) => {
                    setTimeout(() => {
                        let step = 0;
                        const steps = 20;
                        const interval = setInterval(() => {
                            step++;
                            const progress = step / steps;
                            const easedProgress = 1 - Math.pow(1 - progress, 3);

                            // 获取当前所有数据
                            const currentOption = this.instance.getOption();
                            const currentData = [...currentOption.series[0].data];

                            // 更新当前项的数据
                            currentData[index] = {
                                name: item.name,
                                value: [item.value[0], item.value[1] * easedProgress]
                            };

                            this.instance.setOption({
                                series: [{
                                    data: currentData
                                }]
                            }, false);

                            if (step >= steps) {
                                clearInterval(interval);
                            }
                        }, 50);
                    }, index * 400); // 每个三角形延迟400ms
                });
            }
        };

        // 响应式处理
        window.addEventListener('resize', function() {
            myChart.resize();
        });
    } catch (error) {
        console.error('Error creating logAreaChart:', error);
    }
}

// 日志得分图表
function createLogScoreChart() {
    try {
        console.log('Creating logScoreChart...');
        const chartDom = document.getElementById('logScoreChart');
        if (!chartDom) {
            console.error('logScoreChart element not found');
            return;
        }
        const myChart = echarts.init(chartDom);

    const option = {
        backgroundColor: 'transparent',
        // 动画配置
        animation: true,
        animationDuration: 3800,
        animationEasing: 'cubicOut',
        animationDelay: function (idx) {
            return idx * 500;
        },
        title: [
            {
                text: '总数',
                left: '34%',
                top: '50%',
                textAlign: 'center',
                textStyle: {
                    color: '#00ffff',
                    fontSize: 14,
                    fontWeight: 'normal'
                }
            },
            {
                text: '450',
                left: '34%',
                top: '60%',
                textAlign: 'center',
                textStyle: {
                    color: '#ffffff',
                    fontSize: 18,
                    fontWeight: 'bold'
                }
            }
        ],
        tooltip: {
            trigger: 'item',
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            borderColor: 'rgba(255, 255, 255, 0.2)',
            borderWidth: 1,
            textStyle: {
                color: '#ffffff',
                fontSize: 12
            },
            formatter: '{a} <br/>{b}: {c}分 ({d}%)'
        },
        legend: {
            orient: 'vertical',
            right: '5%',
            top: 'center',
            textStyle: {
                color: '#ffffff',
                fontSize: 12
            },
            itemWidth: 30,
            itemHeight: 12,
            itemGap: 10,
            data: ['小标题01', '小标题02', '小标题03', '小标题04', '小标题05']
        },
        series: [
            // 外层底色圆环
            {
                type: 'pie',
                radius: ['40%', '80%'],
                center: ['35%', '60%'],
                silent: true,
                label: {
                    show: false
                },
                labelLine: {
                    show: false
                },
                data: [{
                    value: 100,
                    itemStyle: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    }
                }]
            },
            // 背景半透明圆环
            {
                type: 'pie',
                radius: ['40%', '70%'],
                center: ['35%', '60%'],
                silent: true,
                label: {
                    show: false
                },
                data: [{
                    value: 1,
                    itemStyle: {
                        color: 'rgba(7,62,119,0.4)' // 半透明深蓝色背景
                    }
                }]
            },

            {
                name: '日志得分',
                type: 'pie',
                radius: ['40%', '70%'],
                center: ['35%', '60%'],
                avoidLabelOverlap: false,
                label: {
                    show: true,
                    position: 'outside',
                    color: '#ffffff',
                    fontSize: 14,
                    fontWeight: 'bold',
                    formatter: '{c}分'
                },
                emphasis: {
                    label: {
                        show: true,
                        fontSize: 16,
                        fontWeight: 'bold'
                    }
                },
                labelLine: {
                    show: true,
                    lineStyle: {
                        color: '#ffffff'
                    }
                },
                data: [
                    {
                        value: 124,
                        name: '小标题01',
                        itemStyle: {
                            color: {
                                type: 'linear',
                                x: 0,
                                y: 0,
                                x2: 1,
                                y2: 1,
                                colorStops: [{
                                    offset: 0, color: '#c084fc' // 浅紫色
                                }, {
                                    offset: 1, color: '#7c3aed' // 深紫色
                                }]
                            }
                        }
                    },
                    {
                        value: 136,
                        name: '小标题02',
                        itemStyle: {
                            color: {
                                type: 'linear',
                                x: 0,
                                y: 0,
                                x2: 1,
                                y2: 1,
                                colorStops: [{
                                    offset: 0, color: '#fb7185' // 浅粉色
                                }, {
                                    offset: 1, color: '#e11d48' // 深粉色
                                }]
                            }
                        }
                    },
                    {
                        value: 78,
                        name: '小标题03',
                        itemStyle: {
                            color: {
                                type: 'linear',
                                x: 0,
                                y: 0,
                                x2: 1,
                                y2: 1,
                                colorStops: [{
                                    offset: 0, color: '#fbbf24' // 浅黄色
                                }, {
                                    offset: 1, color: '#f59e0b' // 深黄色
                                }]
                            }
                        }
                    },
                    {
                        value: 40,
                        name: '小标题04',
                        itemStyle: {
                            color: {
                                type: 'linear',
                                x: 0,
                                y: 0,
                                x2: 1,
                                y2: 1,
                                colorStops: [{
                                    offset: 0, color: '#60a5fa' // 浅蓝色
                                }, {
                                    offset: 1, color: '#2563eb' // 深蓝色
                                }]
                            }
                        }
                    },
                    {
                        value: 72,
                        name: '小标题05',
                        itemStyle: {
                            color: {
                                type: 'linear',
                                x: 0,
                                y: 0,
                                x2: 1,
                                y2: 1,
                                colorStops: [{
                                    offset: 0, color: '#34d399' // 浅绿色
                                }, {
                                    offset: 1, color: '#059669' // 深绿色
                                }]
                            }
                        }
                    }
                ]
            }
        ]
    };

    myChart.setOption(option);

        // 将图表实例和配置保存到全局管理器
        window.chartManager.logChart = {
            instance: myChart,
            option: option,
            emptyOption: {
                series: [{
                    data: [
                        {value: 0, name: '小标题01'},
                        {value: 0, name: '小标题02'},
                        {value: 0, name: '小标题03'},
                        {value: 0, name: '小标题04'},
                        {value: 0, name: '小标题05'}
                    ]
                }]
            }
        };

        // 响应式处理
        window.addEventListener('resize', function() {
            myChart.resize();
        });
        console.log('logScoreChart created successfully');
    } catch (error) {
        console.error('Error creating logScoreChart:', error);
    }
}

// 事件总数区域的简单粒子效果
class TotalEventsParticles {
    constructor() {
        this.canvas = document.getElementById('totalEventsParticles');
        if (!this.canvas) return;

        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.particleCount = 15;

        this.init();
        this.createParticles();
        this.animate();
    }

    init() {
        const rect = this.canvas.parentElement.getBoundingClientRect();
        this.canvas.width = 169;
        this.canvas.height = 141;
    }

    createParticles() {
        this.particles = [];
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                size: Math.random() * 1.5 + 0.5,
                opacity: Math.random() * 0.4 + 0.2,
                life: Math.random() * 100 + 50
            });
        }
    }

    updateParticles() {
        this.particles.forEach((particle, index) => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.life--;

            // 边界检测
            if (particle.x < 0 || particle.x > this.canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > this.canvas.height) particle.vy *= -1;

            // 保持在画布内
            particle.x = Math.max(0, Math.min(this.canvas.width, particle.x));
            particle.y = Math.max(0, Math.min(this.canvas.height, particle.y));

            // 重生粒子
            if (particle.life <= 0) {
                particle.x = Math.random() * this.canvas.width;
                particle.y = Math.random() * this.canvas.height;
                particle.life = Math.random() * 100 + 50;
                particle.opacity = Math.random() * 0.4 + 0.2;
            }
        });
    }

    drawParticles() {
        this.particles.forEach(particle => {
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(134, 216, 245, ${particle.opacity})`;
            this.ctx.fill();

            // 添加发光效果
            this.ctx.shadowColor = 'rgba(134, 216, 245, 0.8)';
            this.ctx.shadowBlur = 3;
        });
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.shadowColor = 'transparent';
        this.ctx.shadowBlur = 0;

        this.updateParticles();
        this.drawParticles();

        requestAnimationFrame(() => this.animate());
    }
}

// 数字递增动画函数
function animateNumber(element, targetValue, duration = 2000) {
    const startValue = 0;
    const startTime = performance.now();

    function updateNumber(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // 使用缓动函数让动画更自然
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const currentValue = Math.floor(startValue + (targetValue - startValue) * easeOutQuart);

        element.textContent = currentValue;

        if (progress < 1) {
            requestAnimationFrame(updateNumber);
        } else {
            element.textContent = targetValue;
        }
    }

    requestAnimationFrame(updateNumber);
}

// 为所有数字元素添加递增动画
function initNumberAnimations() {
    // 获取所有数字元素（现在查找 .number 类）
    const numberElements = document.querySelectorAll('.data-value .number');
    const totalNumber = document.querySelector('.total-number');

    // 存储原始数值
    const originalValues = [];
    numberElements.forEach(element => {
        originalValues.push(parseInt(element.textContent));
    });
    const totalOriginalValue = totalNumber ? parseInt(totalNumber.textContent) : 0;

    // 执行一次动画的函数
    function runAnimationCycle() {
        // 为每个数字元素添加动画
        numberElements.forEach((element, index) => {
            const targetValue = originalValues[index];

            if (!isNaN(targetValue)) {
                // 延迟动画，创建交错效果
                setTimeout(() => {
                    animateNumber(element, targetValue, 2500 + index * 150);
                }, index * 250);
            }
        });

        // 为事件总数添加动画
        if (totalNumber) {
            setTimeout(() => {
                animateNumber(totalNumber, totalOriginalValue, 3500);
            }, 800);
        }
    }

    // 立即执行第一次动画
    runAnimationCycle();


}

// 动态时间显示函数
function updateDateTime() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    const dateTimeString = `${year}年${month}月${day}日${hours}:${minutes}:${seconds}`;

    const datetimeElement = document.getElementById('datetime');
    if (datetimeElement) {
        // 保留图标，只更新时间文本
        const img = datetimeElement.querySelector('img');
        if (img) {
            datetimeElement.innerHTML = img.outerHTML + dateTimeString;
        } else {
            datetimeElement.textContent = dateTimeString;
        }
    }
}

// 页面加载完成后初始化所有图表和动画
document.addEventListener('DOMContentLoaded', function() {
    // 添加页面加载动画
    document.body.style.opacity = '0';
    document.body.style.transform = 'scale(0.98)';
    document.body.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';

    // 页面淡入动画
    setTimeout(() => {
        document.body.style.opacity = '1';
        document.body.style.transform = 'scale(1)';
    }, 100);

    // 初始化动态时间
    updateDateTime();
    // 每秒更新时间
    setInterval(updateDateTime, 1000);

    setTimeout(() => {
        createUrgencyChart();
        createEvaluationChart();
        createReportingChart();
        createTrendChart();
        createScoreChart();
        createLogAreaChart();
        createLogScoreChart();

        // 初始化数字动画
        initNumberAnimations();

        // 添加数字计数动画
        animateNumbers();

        // 初始化事件总数区域的粒子效果
        new TotalEventsParticles();

        // 隐藏加载指示器
        setTimeout(() => {
            const loadingOverlay = document.getElementById('loadingOverlay');
            if (loadingOverlay) {
                loadingOverlay.classList.add('hidden');
                setTimeout(() => {
                    loadingOverlay.style.display = 'none';
                }, 500);
            }
        }, 1500);

        // 添加窗口大小变化监听器
        window.addEventListener('resize', resizeCharts);
        // 添加全屏变化监听器
        document.addEventListener('fullscreenchange', resizeCharts);
        document.addEventListener('webkitfullscreenchange', resizeCharts);
        document.addEventListener('mozfullscreenchange', resizeCharts);
        document.addEventListener('MSFullscreenChange', resizeCharts);

        // 启动统一的动画循环（15秒一次）
        setTimeout(() => {
            console.log('启动统一动画循环...');
            setInterval(playAllAnimations, 15000);
        }, 2000); // 等待所有图表初始化完成后再开始循环

    }, 100);
});

// 数字计数动画函数
function animateNumbers() {
    const numberElements = document.querySelectorAll('.data-value .number, .total-number');

    numberElements.forEach((element, index) => {
        const finalValue = parseInt(element.textContent);
        if (isNaN(finalValue)) return;

        const duration = 2000; // 2秒动画
        const startTime = Date.now() + (index * 100); // 交错开始

        function updateNumber() {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // 使用缓动函数
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const currentValue = Math.floor(finalValue * easeOutQuart);

            element.textContent = currentValue;

            if (progress < 1) {
                requestAnimationFrame(updateNumber);
            } else {
                element.textContent = finalValue;
            }
        }

        // 延迟开始动画
        setTimeout(() => {
            element.textContent = '0';
            updateNumber();
        }, index * 100 + 800); // 等待页面动画完成后开始
    });
}

// 统一动画管理器
function playAllAnimations() {
    console.log('开始播放所有图表动画...');

    // 遍历所有图表并播放动画
    Object.keys(window.chartManager || {}).forEach(chartKey => {
        const chart = window.chartManager[chartKey];

        if (chart.playAnimation) {
            // 特殊动画函数（如日志图表）
            chart.playAnimation();
        } else if (chart.emptyOption && chart.option) {
            // 标准动画（清空 -> 恢复）
            chart.instance.setOption(chart.emptyOption, false);
            setTimeout(() => {
                chart.instance.setOption(chart.option, false);
            }, 100);
        }
    });
}

// 图表大小调整函数
function resizeCharts() {
    setTimeout(() => {
        // 获取所有ECharts实例并重新调整大小
        const chartElements = document.querySelectorAll('[id$="Chart"]');
        chartElements.forEach(element => {
            const chart = echarts.getInstanceByDom(element);
            if (chart) {
                chart.resize();
            }
        });
    }, 100);
}

// 数据更新动画
function animateDataUpdate(element) {
    element.style.animation = 'pulse 0.3s ease-in-out';
    setTimeout(() => {
        element.style.animation = '';
    }, 300);
}

// 模拟数据更新


// 全屏模式检测和自适应
function handleFullscreenChange() {
    console.log('Fullscreen change detected');

    // 延迟执行以确保DOM更新完成
    setTimeout(() => {
        resizeCharts();
        adjustStatsGridForFullscreen();
        console.log('Charts resized and stats grid adjusted after fullscreen change');
    }, 200);
}

// 调整stats-grid以适应全屏模式
function adjustStatsGridForFullscreen() {
    const statsGrid = document.querySelector('.stats-grid');
    const widget = document.querySelector('.widget');
    const leftColumn = document.querySelector('.left-column');

    if (!statsGrid || !widget || !leftColumn) return;

    const isFullscreen = document.fullscreenElement ||
                        document.webkitFullscreenElement ||
                        document.mozFullScreenElement ||
                        document.msFullscreenElement;

    if (isFullscreen) {
        console.log('Adjusting stats-grid for fullscreen mode');

        // 强制刷新布局
        setTimeout(() => {
            // 计算可用高度
            const leftColumnHeight = leftColumn.clientHeight;
            const widgetTitle = widget.querySelector('.widget-title');
            const titleHeight = widgetTitle ? widgetTitle.offsetHeight + 20 : 60;
            const availableHeight = leftColumnHeight - titleHeight - 40;

            // 设置stats-grid高度和布局
            statsGrid.style.height = `${availableHeight}px`;
            statsGrid.style.gridTemplateRows = 'repeat(3, 1fr)';
            statsGrid.style.gridTemplateColumns = 'repeat(3, 1fr)';
            statsGrid.style.alignContent = 'stretch';
            statsGrid.style.alignItems = 'stretch';
            statsGrid.style.gap = '0';
            statsGrid.style.padding = '10px 0';

            // 设置每个stat-item的高度
            const statItems = statsGrid.querySelectorAll('.stat-item');
            const itemHeight = Math.floor((availableHeight - 20) / 3) - 16;

            statItems.forEach(item => {
                item.style.height = `${itemHeight}px`;
                item.style.margin = '8px';
                item.style.display = 'flex';
                item.style.alignItems = 'center';
                item.style.justifyContent = 'flex-start';
                item.style.border = '1px solid rgba(134, 216, 245, 0.3)';
                item.style.borderRadius = '8px';
                item.style.background = 'rgba(7, 62, 119, 0.4)';
                item.style.padding = '15px';
            });

            console.log(`Stats grid height set to: ${availableHeight}px, item height: ${itemHeight}px`);
        }, 100);

    } else {
        // 退出全屏时恢复默认样式
        statsGrid.style.height = '';
        statsGrid.style.gridTemplateRows = '';
        statsGrid.style.gridTemplateColumns = '';
        statsGrid.style.alignContent = '';
        statsGrid.style.alignItems = '';
        statsGrid.style.gap = '';
        statsGrid.style.padding = '';

        // 恢复stat-item样式
        const statItems = statsGrid.querySelectorAll('.stat-item');
        statItems.forEach(item => {
            item.style.height = '';
            item.style.margin = '';
            item.style.display = '';
            item.style.alignItems = '';
            item.style.justifyContent = '';
            item.style.border = '';
            item.style.borderRadius = '';
            item.style.background = '';
            item.style.padding = '';
        });

        console.log('Stats grid restored to normal mode');
    }
}

// 窗口大小改变时的处理
function handleResize() {
    // 延迟执行以确保DOM更新完成
    setTimeout(() => {
        resizeCharts();
        adjustStatsGridForFullscreen();
    }, 100);
}



// 监听窗口大小变化
window.addEventListener('resize', handleResize);

// 监听F11按键
document.addEventListener('keydown', function(event) {
    if (event.key === 'F11') {
        // F11被按下，延迟检查全屏状态
        setTimeout(handleFullscreenChange, 100);
    }
});

// 强制全屏布局函数
function forceFullscreenLayout() {
    const body = document.body;
    const html = document.documentElement;
    const dashboard = document.querySelector('.dashboard');

    console.log('Before layout - Body height:', body.style.height, 'Dashboard height:', dashboard ? dashboard.style.height : 'N/A');
    console.log('Window size:', window.innerWidth, 'x', window.innerHeight);
    console.log('Screen size:', screen.width, 'x', screen.height);

    // 强制设置body和html高度，保留底部20px间距
    body.style.height = 'calc(100vh - 20px)';
    body.style.minHeight = 'calc(100vh - 20px)';
    body.style.maxHeight = 'calc(100vh - 20px)';
    body.style.overflow = 'hidden';
    body.style.margin = '0';
    body.style.padding = '0 0 20px 0';

    html.style.height = 'calc(100vh - 20px)';
    html.style.minHeight = 'calc(100vh - 20px)';
    html.style.maxHeight = 'calc(100vh - 20px)';
    html.style.overflow = 'hidden';
    html.style.paddingBottom = '20px';

    // 强制设置dashboard高度，保留底部20px间距
    if (dashboard) {
        dashboard.style.height = 'calc(100vh - 20px)';
        dashboard.style.minHeight = 'calc(100vh - 20px)';
        dashboard.style.maxHeight = 'calc(100vh - 20px)';
        dashboard.style.width = '100vw';
        dashboard.style.overflow = 'hidden';

        // 强制设置三列高度
        const columns = dashboard.querySelectorAll('.left-column, .center-column, .right-column');
        columns.forEach(column => {
            column.style.height = 'calc(100vh - 120px)';
            column.style.maxHeight = 'calc(100vh - 120px)';
        });
    }

    console.log('After layout - Body height:', body.style.height, 'Dashboard height:', dashboard ? dashboard.style.height : 'N/A');
    console.log('Forced fullscreen layout applied with 20px bottom margin');
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    // 强制应用全屏布局
    forceFullscreenLayout();

    // 初始化时检查是否已经是全屏状态
    handleFullscreenChange();

    // 确保所有图表正确显示
    setTimeout(() => {
        resizeCharts();
        adjustStatsGridForFullscreen();
    }, 500);
});

// 窗口加载完成后再次强制布局
window.addEventListener('load', function() {
    setTimeout(() => {
        forceFullscreenLayout();
        resizeCharts();
        adjustStatsGridForFullscreen();
    }, 100);
});


















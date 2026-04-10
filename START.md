# 项目快速启动指南

## 第一步：准备环境变量

1. 复制 `.env.example` 为 `.env`
2. 填入您的 DeepSeek API Key（必需，用于AI分析）

## 第二步：启动Docker服务

```bash
docker-compose up -d
```

等待2-3分钟，让所有服务启动完成。

## 第三步：初始化示例数据

```bash
docker exec -it erp-fastapi python scripts/init_sample_data.py
```

## 第四步：访问服务

| 服务 | 地址 |
|------|------|
| 前端看板 | http://localhost:3000 |
| 后端API | http://localhost:8000 |
| API文档 | http://localhost:8000/docs |
| n8n工作流 | http://localhost:5678 |
| Changedetection.io | http://localhost:5000 |

## 需要您提供的信息

1. **DeepSeek API Key** - 用于AI分析和PRD生成
   - 获取地址：https://platform.deepseek.com/

2. **要监控的竞品URL**（可选）
   - 易仓更新日志URL
   - 店小秘更新日志URL
   - 其他竞品URL

3. **要抓取的亚马逊ASIN**（可选）
   - 竞品ASIN列表

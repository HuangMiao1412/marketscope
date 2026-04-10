# 跨境电商SaaS ERP/WMS产品需求调研工作流操作指南

## 核心功能实现情况

### ✅ 已实现的核心功能

1. **情报采集层**
   - ✅ Changedetection.io 部署（监控竞品更新）
   - ✅ Scrapy 爬虫（抓取亚马逊评论）
   - ✅ 数据存储（MongoDB + MySQL）

2. **智能分析层**
   - ✅ DeepSeek API 集成
   - ✅ 情感分析和痛点提取
   - ✅ n8n 工作流配置

3. **知识沉淀层**
   - ✅ MySQL 表结构（竞品功能、痛点、需求池）
   - ✅ MongoDB 存储（评论、快照）
   - ✅ Elasticsearch 集成

4. **输出协作层**
   - ✅ Vue3 + Element Plus 前端看板
   - ✅ PRD 自动生成（Markdown + Mermaid）
   - ✅ API 接口文档

### 📋 必需的人工操作步骤

1. **环境配置**
   - 配置 DeepSeek API Key
   - 启动 Docker 服务
   - 初始化示例数据

2. **监控配置**
   - 在 Changedetection.io 中添加监控 URL
   - 设置监控频率

3. **工作流配置**
   - 在 n8n 中导入工作流
   - 配置 API 凭证
   - 设置定时触发器

4. **数据采集**
   - 运行亚马逊评论爬虫
   - 查看抓取结果

5. **分析与输出**
   - 运行 AI 分析脚本
   - 生成 PRD 文档
   - 查看前端看板数据

## 详细操作教程

### 第一步：环境配置

#### 1.1 配置环境变量

1. 打开 `d:\秋招简历\EPR` 目录
2. 复制 `env.example` 文件为 `.env`
3. 编辑 `.env` 文件，填入你的 DeepSeek API Key：

```env
# DeepSeek API配置
DEEPSEEK_API_KEY=your_deepseek_api_key_here
DEEPSEEK_BASE_URL=https://api.deepseek.com
```

**获取 DeepSeek API Key：**
- 访问 https://platform.deepseek.com/
- 注册/登录账号
- 创建 API Key
- 复制到 `.env` 文件中

#### 1.2 启动 Docker 服务

1. 确保 Docker Desktop 已启动
2. 打开 PowerShell 终端
3. 运行以下命令：

```powershell
# 进入项目目录
cd "d:\秋招简历\EPR"

# 启动所有服务
docker-compose up -d
```

**等待服务启动：**
- 服务启动需要 2-3 分钟
- 可以通过 `docker ps` 查看服务状态

#### 1.3 初始化示例数据

1. 服务启动完成后，运行：

```powershell
# 初始化示例数据
docker exec -it erp-fastapi python scripts/init_sample_data.py
```

**预期输出：**
```
开始初始化示例数据...
已插入 4 条亚马逊评论
已插入示例竞品功能和用户痛点数据
示例数据初始化完成！
```

### 第二步：监控配置（Changedetection.io）

#### 2.1 访问 Changedetection.io

1. 打开浏览器，访问：http://localhost:5000
2. 你应该看到 Changedetection.io 界面

#### 2.2 添加监控 URL

1. 点击 "Add"
2. 输入要监控的 URL：

| 监控目标 | URL |
|---------|-----|
| Wimoor ERP GitHub Release | https://github.com/wimoor/wimoor/releases |
| 易仓更新日志 | https://www.eccang.com/news |
| 店小秘更新日志 | https://www.dianxiaomi.com/news |

3. 设置检查频率：建议每 24 小时
4. 点击 "Save"

### 第三步：工作流配置（n8n）

#### 3.1 访问 n8n

1. 打开浏览器，访问：http://localhost:5678
2. 你应该看到 n8n 界面

#### 3.2 导入工作流

1. 点击 "Import workflow"
2. 选择文件：`d:\秋招简历\EPR\n8n-workflows\pain-point-analysis.json`
3. 点击 "Import"

#### 3.3 配置 API 凭证

1. 点击 "Credentials"
2. 点击 "Add Credentials"
3. 选择 "DeepSeek API"
4. 填入你的 DeepSeek API Key
5. 保存凭证

#### 3.4 配置定时触发器

1. 打开导入的工作流
2. 点击 "每周一定时触发" 节点
3. 确认 cron 表达式为 `0 0 * * 1`（每周一执行）
4. 保存工作流

### 第四步：数据采集

#### 4.1 运行亚马逊评论爬虫

1. 打开 PowerShell 终端
2. 运行以下命令：

```powershell
# 进入后端容器
docker exec -it erp-fastapi bash

# 运行爬虫
cd scrapy_spider
python run_spider.py B08N5KWB9H B07PXGQC1Q
```

**预期输出：**
- 爬虫开始运行
- 显示抓取的评论数量
- 数据自动存储到 MongoDB

#### 4.2 查看抓取结果

1. 访问前端看板：http://localhost:3000
2. 点击 "亚马逊评论" 菜单
3. 你应该看到抓取的评论数据

### 第五步：分析与输出

#### 5.1 运行 AI 分析脚本

1. 打开 PowerShell 终端
2. 运行以下命令：

```powershell
# 进入后端容器
docker exec -it erp-fastapi bash

# 运行 AI 分析
cd ai_analyzer
python analyzer.py
```

**预期输出：**
```
Analyzing reviews...
Generating PRD...
```

#### 5.2 生成 PRD 文档

1. 分析完成后，PRD 文档会生成在：`backend/ai_analyzer/prd_draft.md`
2. 你可以通过以下命令查看：

```powershell
docker exec -it erp-fastapi cat ai_analyzer/prd_draft.md
```

#### 5.3 查看前端看板数据

1. 访问前端看板：http://localhost:3000
2. 点击 "数据看板" 查看统计信息
3. 点击 "竞品动态" 查看竞品功能
4. 点击 "用户痛点" 查看分析结果

### 第六步：验证工作流运行状态

#### 6.1 检查服务状态

1. 运行以下命令：

```powershell
# 查看所有服务状态
docker ps
```

**预期状态：**
- 所有服务状态应为 "Up"

#### 6.2 测试 API 接口

1. 打开浏览器，访问：http://localhost:8000/health
2. 你应该看到健康检查结果：

```json
{
  "status": "healthy",
  "mysql": "ok",
  "mongodb": "ok",
  "elasticsearch": "ok"
}
```

#### 6.3 查看 API 文档

1. 打开浏览器，访问：http://localhost:8000/docs
2. 你可以在这里测试所有 API 接口

## 常见问题与解决方案

### 问题 1：Docker 服务启动失败

**解决方案：**
- 检查端口是否被占用（3306, 27017, 9200, 5000, 5678, 8000, 3000）
- 查看日志：`docker-compose logs`
- 重新启动：`docker-compose up -d`

### 问题 2：DeepSeek API 调用失败

**解决方案：**
- 检查 API Key 是否正确
- 检查网络连接
- 查看 API 调用次数限制

### 问题 3：爬虫抓取失败

**解决方案：**
- 检查网络连接
- 检查 Amazon 网站是否有反爬虫措施
- 调整爬虫延迟设置

### 问题 4：前端页面无法访问

**解决方案：**
- 检查前端服务状态：`docker ps | grep erp-frontend`
- 检查后端服务是否正常：http://localhost:8000/health
- 清除浏览器缓存

## 自动化工作流说明

### 定时任务

1. **每周评论分析**：n8n 工作流每周一自动运行
2. **网页变更监控**：Changedetection.io 每 24 小时检查一次
3. **数据同步**：所有服务启动时自动同步

### 数据流向

1. **采集** → **存储** → **分析** → **输出**
2. 亚马逊评论 → MongoDB → AI 分析 → MySQL 痛点表
3. 竞品更新 → Changedetection.io → n8n → MySQL 功能表
4. 分析结果 → 前端看板 + PRD 文档

## 后续维护

1. **定期检查**：每周查看一次系统运行状态
2. **数据备份**：定期备份 MySQL 和 MongoDB 数据
3. **API Key 管理**：监控 API 调用次数，及时更新
4. **监控调整**：根据需要调整 Changedetection.io 监控频率

---

**文档版本：** v1.0  
**生成日期：** 2024-04-01  
**适用环境：** Windows + Docker Desktop

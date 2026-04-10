# MarketScope - AI竞品与行业调研网站

MarketScope是一个全栈Web应用，用户输入任意产品或行业名称，系统通过AI联网搜索自动生成：竞品矩阵、市场份额图表、SWOT分析，支持一键下载Word报告，并实现数据溯源（每条信息可查看来源链接）。

## 核心功能

- **智能搜索分析**：使用Tavily Search API获取行业信息，通过Google Gemini AI生成结构化分析报告
- **竞品矩阵**：以表格形式展示竞品名称、描述、市场份额、优势、劣势及数据来源
- **市场份额图表**：使用Chart.js绘制饼图/环形图，直观展示各竞品市场份额
- **SWOT分析**：四个独立卡片展示优势、劣势、机会、威胁，每条信息均附来源链接
- **一键下载Word报告**：将调研结果导出为.doc文件，包含所有文本、表格和链接
- **数据溯源**：每条分析信息均可查看来源链接，确保信息可靠性

## 技术栈

- **框架**：Next.js (React) - App Router
- **样式**：TailwindCSS（响应式，支持深色/浅色模式）
- **图表库**：Chart.js + react-chartjs-2
- **Word导出**：html-docx-js
- **AI/搜索API**：Tavily Search API、阿里云百炼API
- **其他**：axios、dotenv

## 环境配置

### 1. 获取API密钥

#### Tavily Search API
1. 访问 [Tavily AI](https://tavily.com)
2. 注册账号并获取免费API密钥（每月1000次调用）
3. 复制API密钥备用

#### Google Gemini API
1. 访问 [Google AI Studio](https://makersuite.google.com)
2. 登录Google账号
3. 创建API密钥并复制备用

### 2. 配置环境变量

1. 在项目根目录创建 `.env.local` 文件
2. 填入以下内容（替换为您的实际API密钥）：

```env
# API Keys
TAVILY_API_KEY=your_tavily_api_key_here
GEMINI_API_KEY=your_gemini_api_key_here
```

## 本地运行

1. 安装依赖：
   ```bash
   npm install
   ```

2. 启动开发服务器：
   ```bash
   npm run dev
   ```

3. 打开浏览器访问：
   ```
   http://localhost:3000
   ```

## 部署上线详细步骤

### 方法 1：使用 Vercel 网页端上传部署（推荐）

#### 1. 准备工作
1. 确保项目文件完整，包括 `package.json`、`src` 目录等
2. 准备好以下API密钥：
   - TAVILY_API_KEY（Tavily Search API）
   - ALIYUN_BAILIAN_API_KEY（阿里云百炼API）
   - ALIYUN_BAILIAN_MODEL_ID（阿里云百炼模型ID）

#### 2. 部署步骤
1. **访问 Vercel 官网**：打开浏览器，访问 [https://vercel.com](https://vercel.com)
2. **登录 Vercel 账号**：使用 GitHub、GitLab 或电子邮件登录
3. **创建新项目**：
   - 点击右上角的 "Add New Project" 按钮
   - 在 "Create a New Project" 页面，向下滚动找到 "Upload" 选项
   - 点击 "Upload" 按钮
4. **上传项目文件**：
   - 点击 "Choose Files" 按钮
   - 选择项目目录中的所有文件（或压缩包）
   - 等待上传完成
5. **配置项目**：
   - **Project Name**：输入项目名称（例如：marketscope）
   - **Framework Preset**：选择 "Next.js"
   - **Root Directory**：保持默认（`.`）
6. **设置环境变量**：
   - 向下滚动到 "Environment Variables" 部分
   - 点击 "Add" 按钮，添加以下环境变量：
     | 变量名 | 值 |
     |-------|-----|
     | TAVILY_API_KEY | 您的 Tavily API 密钥 |
     | ALIYUN_BAILIAN_API_KEY | 您的阿里云百炼 API 密钥 |
     | ALIYUN_BAILIAN_MODEL_ID | 您的阿里云百炼模型 ID |
7. **部署项目**：
   - 点击 "Deploy" 按钮开始部署
   - 等待部署完成（通常需要1-3分钟）
8. **获取部署 URL**：
   - 部署成功后，Vercel 会提供一个可访问的 URL（例如：https://marketscope.vercel.app）

### 方法 2：使用 Vercel CLI 部署

#### 1. 安装 Vercel CLI
```bash
npm install -g vercel
```

#### 2. 登录 Vercel
```bash
vercel login
```
- 按照提示登录您的 Vercel 账号

#### 3. 部署项目
```bash
# 在项目目录中执行
vercel
```
- 按照提示配置部署选项
- 输入您的 API 密钥作为环境变量

### 4. 验证部署

1. **访问部署后的网站**：
   - 打开 Vercel 提供的 URL
   - 确认网站能够正常加载

2. **测试功能**：
   - **测试调研功能**：
     - 在文本框中输入详细的产品或行业描述
     - 选择目标市场
     - 点击 "生成报告" 按钮
     - 等待 5-10 秒，查看生成的分析报告
     - 确认竞品矩阵、市场份额图表和 SWOT 分析能够正常显示
   
   - **测试下载功能**：
     - 点击 "下载Word报告" 按钮
     - 确认能够成功下载 Word 文档
     - 打开下载的文档，确认内容完整
   
   - **测试数据溯源**：
     - 点击报告中的来源链接
     - 确认能够跳转到原始信息源

### 5. 后续管理

#### 5.1 代码更新
如果需要更新代码，只需：
1. 在本地修改代码
2. 重新上传文件到 Vercel 或使用 Vercel CLI 重新部署

#### 5.2 环境变量管理
如果需要修改环境变量：
1. 在 Vercel 控制台进入项目
2. 点击 "Settings" -> "Environment Variables"
3. 修改或添加环境变量
4. 点击 "Deploy" 按钮重新部署

#### 5.3 监控与日志
- 在 Vercel 控制台查看项目的部署历史和日志
- 监控 API 调用情况，确保不超过免费额度

## 项目结构

```
project/
├── .env.local # 存放 API 密钥
├── next.config.js
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── src/
│   ├── pages/
│   │   ├── index.js # 主页面
│   │   └── api/
│   │       └── research.js # 后端API路由
│   ├── components/
│   │   ├── CompetitorMatrix.js # 竞品矩阵组件
│   │   ├── MarketShareChart.js # 市场份额图表组件
│   │   ├── SWOTAnalysis.js # SWOT分析组件
│   │   └── WordDownloader.js # Word报告下载组件
│   ├── utils/
│   │   ├── geminiClient.js # 阿里云百炼API封装
│   │   └── tavilyClient.js # Tavily API封装
│   └── styles/
│       └── globals.css # 全局样式
└── README.md # 项目文档
```

## 注意事项

- 本项目使用的API均有免费额度，无需付费
- 调研过程可能需要5-10秒，请耐心等待
- 市场份额数据为AI分析结果，可能存在一定误差
- 所有数据来源均已在报告中标注，可点击链接查看原文
- 如遇到API调用限制，请检查您的API密钥配额

## 常见问题

### 1. API密钥配置错误
- 检查 `.env.local` 文件中的API密钥是否正确
- 确保API密钥没有过期或被禁用

### 2. 搜索无结果
- 尝试使用更具体的关键词
- 检查网络连接是否正常

### 3. 部署到Vercel后无法正常工作
- 检查Vercel环境变量是否正确设置
- 查看Vercel日志了解具体错误信息

## 贡献

欢迎提交Issue和Pull Request，帮助改进MarketScope！

## 许可证

MIT License
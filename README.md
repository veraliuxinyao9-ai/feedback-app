# 用户反馈收集工具

基于 Next.js + Tailwind CSS + Supabase 的简单反馈系统。

## 功能

- 用户填写姓名、邮箱、反馈内容
- 提交后保存到 Supabase 数据库
- 管理员查看所有反馈列表

## 本地运行

1. 安装 Node.js 20+（建议使用 LTS）
2. 安装依赖：
   - `npm install`
3. 启动开发服务：
   - `npm run dev`
4. 打开：
   - `http://localhost:3000` 用户提交页
   - `http://localhost:3000/admin` 管理员列表页

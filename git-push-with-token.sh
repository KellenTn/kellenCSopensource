#!/bin/bash

# KellenCSopensource GitHub推送脚本（使用Personal Access Token）
echo "🚀 使用Personal Access Token推送到GitHub..."

# 使用环境变量中的token
if [ -z "$GITHUB_PERSONAL_ACCESS_TOKEN" ]; then
    echo "❌ 错误: GITHUB_PERSONAL_ACCESS_TOKEN 环境变量未设置"
    exit 1
fi

# 配置Git用户信息
git config user.name "KellenTn"
git config user.email "kellen@kellencsopensource.org"

# 清除可能的锁定文件
rm -f .git/config.lock .git/index.lock

# 设置远程仓库URL（包含token）
git remote remove origin 2>/dev/null || true
git remote add origin https://${GITHUB_PERSONAL_ACCESS_TOKEN}@github.com/KellenTn/kellenCSopensource.git

# 推送到GitHub
echo "⬆️ 推送代码到GitHub..."
git push -u origin main

echo "✅ 推送完成！"
echo "🌐 查看您的仓库: https://github.com/KellenTn/kellenCSopensource"
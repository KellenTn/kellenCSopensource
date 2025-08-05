#!/bin/bash

# KellenCSopensource GitHub发布脚本
echo "🚀 开始发布 KellenCSopensource 到 GitHub..."

# 配置Git用户信息
git config user.name "KellenTn"
git config user.email "kellen@kellencsopensource.org"

# 检查是否已经是Git仓库
if [ ! -d ".git" ]; then
    echo "📁 初始化Git仓库..."
    git init
fi

# 添加所有文件
echo "📋 添加文件到Git..."
git add .

# 创建提交
echo "💾 创建提交..."
git commit -m "🎉 Initial open-source release: KellenCSopensource

- 200+ courses from top universities (MIT, Stanford, UC Berkeley, CMU, Harvard)  
- ScienceFair.io-style professional dashboard interface
- YouTube playlist-style course viewing experience
- Complete open-source documentation and GitHub workflows
- MIT licensed free educational platform"

# 设置主分支
echo "🌿 设置主分支..."
git branch -M main

# 检查远程仓库
if ! git remote get-url origin > /dev/null 2>&1; then
    echo "🔗 添加GitHub远程仓库..."
    git remote add origin https://github.com/KellenTn/kellenCSopensource.git
fi

# 使用Personal Access Token推送
echo "⬆️ 推送到GitHub..."
git push -u origin main

echo "✅ KellenCSopensource 已成功发布到 GitHub!"
echo "🌐 仓库地址: https://github.com/KellenTn/kellenCSopensource"
#!/bin/bash

echo "🚀 重新推送KellenCSopensource到GitHub..."

# 清理可能的锁定文件
rm -f .git/config.lock .git/index.lock

# 重新配置远程仓库（清理旧配置）
git remote remove origin 2>/dev/null || true
git remote add origin https://$GITHUB_PERSONAL_ACCESS_TOKEN@github.com/KellenTn/kellenCSopensource.git

# 强制推送到GitHub
echo "⬆️ 强制推送所有文件到GitHub..."
git push --force-with-lease origin main

if [ $? -eq 0 ]; then
    echo "✅ 推送成功！"
    echo "🌐 查看您的仓库: https://github.com/KellenTn/kellenCSopensource"
else
    echo "❌ 推送失败，尝试标准推送..."
    git push -u origin main
fi
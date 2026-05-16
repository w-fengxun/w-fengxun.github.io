// 简单的交互示例
const btn = document.getElementById('testBtn');
const title = document.getElementById('title');
let clickCount = 0;

btn.addEventListener('click', function() {
    clickCount++;
    title.textContent = `点了 ${clickCount} 次`;
    
    if (clickCount >= 5) {
        title.textContent = '🎉 测试成功! 🎉';
        btn.textContent = '已完成测试';
        btn.disabled = true;
    }
});

console.log('页面已加载，测试通过');
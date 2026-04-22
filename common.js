// 页面加载完成后初始化交互
window.onload = function() {
    // 1. 登录/注册按钮点击逻辑
    const loginBtn = document.querySelector('.login');
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <h3 id="modal-title">功能暂未开放</h3>
            <p id="modal-desc">该功能正在开发中，敬请期待！</p>
            <button class="modal-close">关闭</button>
        </div>
    `;
    document.body.appendChild(modal);

    // 登录按钮点击
    loginBtn.addEventListener('click', function() {
        document.querySelector('#modal-title').textContent = '登录/注册';
        document.querySelector('#modal-desc').textContent = '登录/注册功能暂未开放，后续将支持手机号/校园账号登录！';
        modal.style.display = 'flex';
    });

    // 搜索框点击/回车逻辑
    const searchBox = document.querySelector('.search');
    if (searchBox) {
        // 点击搜索框激活输入
        searchBox.addEventListener('click', function() {
            this.contentEditable = true; // 允许输入
            this.focus();
            this.style.color = '#333';
            if (this.textContent === '搜索 高数/英语/考研等资料') {
                this.textContent = '';
            }
        });
        // 回车触发搜索提示
        searchBox.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                const keyword = this.textContent.trim();
                document.querySelector('#modal-title').textContent = '搜索结果';
                if (keyword === '' || keyword === '搜索 高数/英语/考研等资料') {
                    document.querySelector('#modal-desc').textContent = '请输入搜索关键词！';
                } else {
                    document.querySelector('#modal-desc').textContent = `“${keyword}”相关资源正在检索中，功能暂未开放！`;
                }
                modal.style.display = 'flex';
                this.contentEditable = false; // 关闭输入
            }
        });
        // 失去焦点恢复默认提示
        searchBox.addEventListener('blur', function() {
            if (this.textContent.trim() === '') {
                this.textContent = '搜索 高数/英语/考研等资料';
                this.style.color = '#999';
            }
        });
    }

    // 关闭弹窗
    document.querySelector('.modal-close').addEventListener('click', function() {
        modal.style.display = 'none';
    });

    // 点击弹窗外层关闭
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // 2. Logo点击返回首页
    const logo = document.querySelector('.logo');
    logo.addEventListener('click', function() {
        window.location.href = 'index.html';
    });
};
const Logger = {
    key: 'J6319_LOGS_V3',
    uid: localStorage.getItem('J6319_UID') || ('J6319-' + Math.random().toString(36).substr(2, 6).toUpperCase()),
    
    init() {
        localStorage.setItem('J6319_UID', this.uid);
        const uidEl = document.getElementById('uid-display');
        if(uidEl) uidEl.innerText = this.uid;
        
        this.log('PAGE_VIEW', `Visited ${window.location.pathname}`);
        
        // 全局点击监听
        document.addEventListener('click', (e) => {
            const target = e.target.closest('a, button, .nav-item') || e.target;
            this.log('CLICK', `Clicked ${target.tagName} ${target.innerText?.substring(0,10) || ''}`);
        });

        // 自动添加一个“导出日志”按钮到页面右下角
        this.createExportButton();
    },

    log(type, detail) {
        const logs = JSON.parse(localStorage.getItem(this.key) || '[]');
        logs.unshift({
            time: new Date().toLocaleTimeString(),
            type: type,
            detail: detail,
            uid: this.uid
        });
        if (logs.length > 200) logs.pop(); 
        localStorage.setItem(this.key, JSON.stringify(logs));
    },

    get() {
        return JSON.parse(localStorage.getItem(this.key) || '[]');
    },

    clear() {
        localStorage.removeItem(this.key);
        location.reload();
    },

    // 新增：导出为真实文件的功能
    createExportButton() {
        // 防止重复创建
        if(document.getElementById('export-log-btn')) return;

        const btn = document.createElement('button');
        btn.id = 'export-log-btn';
        btn.innerText = '💾 导出日志文件';
        btn.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            padding: 10px 20px;
            background: var(--primary);
            color: #000;
            border: none;
            border-radius: 5px;
            font-weight: bold;
            z-index: 10000;
            cursor: pointer;
            box-shadow: 0 0 10px rgba(0, 242, 255, 0.5);
        `;
        
        btn.onclick = () => {
            const logs = this.get();
            const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(logs, null, 2));
            const downloadAnchorNode = document.createElement('a');
            downloadAnchorNode.setAttribute("href", dataStr);
            downloadAnchorNode.setAttribute("download", "James_6319_Logs.json");
            document.body.appendChild(downloadAnchorNode);
            downloadAnchorNode.click();
            downloadAnchorNode.remove();
        };

        document.body.appendChild(btn);
    }
};

Logger.init();


// --- 1. 自定义光标逻辑 ---
const cursor = document.getElementById('cursor');
if (cursor) {
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    document.addEventListener('mouseover', (e) => {
        if (e.target.closest('a, button, .nav-item, .info-card')) {
            cursor.classList.add('hovered');
        } else {
            cursor.classList.remove('hovered');
        }
    });

    document.addEventListener('click', (e) => {
        const ripple = document.createElement('div');
        ripple.className = 'click-ripple';
        ripple.style.left = e.clientX + 'px';
        ripple.style.top = e.clientY + 'px';
        document.body.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });
}

// --- 2. 温和防调试 (Soft Protection) ---

// A. 禁用右键
document.addEventListener('contextmenu', e => e.preventDefault());

// B. 拦截快捷键
document.onkeydown = (e) => {
    if (e.keyCode === 123) return false; // F12
    if (e.ctrlKey && e.shiftKey && [73, 74, 67].includes(e.keyCode)) return false; // Ctrl+Shift+I/J/C
    if (e.ctrlKey && e.keyCode === 85) return false; // Ctrl+U
};

// C. 控制台警告
console.log("%c STOP! ", "color: red; font-size: 30px; font-weight: bold;");
console.log("%c This is a secure zone for James_6319. ", "color: #00f2ff; font-size: 14px;");

// D. 静默检测 DevTools
let devtoolsOpen = false;
setInterval(() => {
    const threshold = 160;
    const isOpen = (window.outerWidth - window.innerWidth > threshold) || 
                   (window.outerHeight - window.innerHeight > threshold);
    
    if (isOpen && !devtoolsOpen) {
        devtoolsOpen = true;
        Logger.log('SECURITY', 'Developer Tools Opened');
        console.warn("%c [Security Alert] DevTools detected. Activity Logged. ", "background: #ff0055; color: white; padding: 5px;");
    } else if (!isOpen) {
        devtoolsOpen = false;
    }
}, 2000);

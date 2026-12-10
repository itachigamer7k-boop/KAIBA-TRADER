/* ============================================
   TOAST NOTIFICATION SYSTEM
   ============================================ */

class ToastManager {
    constructor() {
        this.container = null;
        this.createContainer();
    }

    createContainer() {
        if (!this.container) {
            this.container = document.createElement('div');
            this.container.id = 'toast-container';
            this.container.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 10000;
                display: flex;
                flex-direction: column;
                gap: 12px;
                pointer-events: none;
            `;
            document.body.appendChild(this.container);
        }
    }

    show(message, type = 'info', duration = 3000) {
        const toast = document.createElement('div');
        const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
        const icon = icons[type] || icons.info;
        
        toast.innerHTML = `
            <div class="toast-content">
                <span class="toast-icon">${icon}</span>
                <span class="toast-message">${message}</span>
                <button class="toast-close">&times;</button>
            </div>
            <div class="toast-progress"></div>
        `;
        
        const colors = {
            success: { bg: 'rgba(34, 197, 94, 0.95)', border: 'rgba(74, 222, 128, 0.5)', progress: '#4ade80' },
            error: { bg: 'rgba(239, 68, 68, 0.95)', border: 'rgba(248, 113, 113, 0.5)', progress: '#f87171' },
            warning: { bg: 'rgba(245, 158, 11, 0.95)', border: 'rgba(251, 191, 36, 0.5)', progress: '#fbbf24' },
            info: { bg: 'rgba(59, 130, 246, 0.95)', border: 'rgba(96, 165, 250, 0.5)', progress: '#60a5fa' }
        };
        
        const color = colors[type] || colors.info;
        
        toast.style.cssText = `
            background: ${color.bg};
            backdrop-filter: blur(10px);
            border-radius: 12px;
            padding: 0;
            min-width: 280px;
            max-width: 400px;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
            border: 1px solid ${color.border};
            pointer-events: auto;
            animation: slideInRight 0.3s ease;
            overflow: hidden;
        `;
        
        const content = toast.querySelector('.toast-content');
        const closeBtn = toast.querySelector('.toast-close');
        const progress = toast.querySelector('.toast-progress');
        
        content.style.cssText = `
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 14px 18px;
            color: white;
            font-family: 'Inter', sans-serif;
            font-size: 0.9rem;
            font-weight: 500;
        `;
        
        closeBtn.style.cssText = `
            background: none;
            border: none;
            color: white;
            font-size: 1.3rem;
            cursor: pointer;
            padding: 0 4px;
            opacity: 0.7;
            transition: opacity 0.2s;
        `;
        
        progress.style.cssText = `
            height: 3px;
            background: ${color.progress};
            width: 100%;
            animation: shrink ${duration}ms linear forwards;
            transform-origin: left;
        `;
        
        closeBtn.onclick = () => this.removeToast(toast);
        
        const timeout = setTimeout(() => this.removeToast(toast), duration);
        
        toast.onmouseenter = () => {
            clearTimeout(timeout);
            progress.style.animationPlayState = 'paused';
        };
        
        toast.onmouseleave = () => {
            const newTimeout = setTimeout(() => this.removeToast(toast), duration);
            toast.dataset.timeout = newTimeout;
            progress.style.animationPlayState = 'running';
        };
        
        toast.dataset.timeout = timeout;
        this.container.appendChild(toast);
        
        return toast;
    }
    
    question(message, onConfirm, onCancel = null) {
        const toast = document.createElement('div');
        toast.style.cssText = `
            background: rgba(30, 41, 59, 0.98);
            backdrop-filter: blur(10px);
            border-radius: 20px;
            padding: 0;
            min-width: 320px;
            max-width: 450px;
            box-shadow: 0 20px 35px rgba(0, 0, 0, 0.4);
            border: 1px solid rgba(245, 158, 11, 0.5);
            pointer-events: auto;
            animation: slideInRight 0.3s ease;
            overflow: hidden;
        `;
        
        toast.innerHTML = `
            <div style="padding: 20px;">
                <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 16px;">
                    <span style="font-size: 28px;">⚠️</span>
                    <h3 style="color: white; font-size: 1.1rem; margin: 0; font-weight: 600;">Confirmar ação</h3>
                </div>
                <p style="color: #cbd5e6; margin-bottom: 24px; line-height: 1.5;">${message}</p>
                <div style="display: flex; gap: 12px; justify-content: flex-end;">
                    <button class="toast-cancel-btn" style="
                        background: rgba(100, 116, 139, 0.3);
                        border: none;
                        padding: 8px 20px;
                        border-radius: 40px;
                        color: #94a3b8;
                        cursor: pointer;
                        font-weight: 500;
                        font-family: 'Inter', sans-serif;
                        transition: all 0.2s;
                    ">Cancelar</button>
                    <button class="toast-confirm-btn" style="
                        background: linear-gradient(95deg, #dc2626, #ef4444);
                        border: none;
                        padding: 8px 20px;
                        border-radius: 40px;
                        color: white;
                        cursor: pointer;
                        font-weight: 600;
                        font-family: 'Inter', sans-serif;
                        transition: all 0.2s;
                    ">Confirmar</button>
                </div>
            </div>
            <div style="height: 3px; background: linear-gradient(90deg, #ef4444, #dc2626); width: 100%; animation: shrink 10000ms linear forwards;"></div>
        `;
        
        const confirmBtn = toast.querySelector('.toast-confirm-btn');
        const cancelBtn = toast.querySelector('.toast-cancel-btn');
        
        confirmBtn.onclick = () => {
            this.removeToast(toast);
            if (onConfirm) onConfirm();
        };
        
        cancelBtn.onclick = () => {
            this.removeToast(toast);
            if (onCancel) onCancel();
        };
        
        confirmBtn.onmouseenter = () => confirmBtn.style.transform = 'scale(1.02)';
        confirmBtn.onmouseleave = () => confirmBtn.style.transform = 'scale(1)';
        cancelBtn.onmouseenter = () => cancelBtn.style.background = 'rgba(100, 116, 139, 0.5)';
        cancelBtn.onmouseleave = () => cancelBtn.style.background = 'rgba(100, 116, 139, 0.3)';
        
        this.container.appendChild(toast);
        
        const timeout = setTimeout(() => this.removeToast(toast), 10000);
        toast.dataset.timeout = timeout;
        
        return toast;
    }
    
    removeToast(toast) {
        toast.style.animation = 'fadeOutRight 0.3s ease forwards';
        setTimeout(() => {
            if (toast.parentNode) toast.remove();
        }, 300);
    }
    
    success(message, duration = 3000) { return this.show(message, 'success', duration); }
    error(message, duration = 4000) { return this.show(message, 'error', duration); }
    warning(message, duration = 3500) { return this.show(message, 'warning', duration); }
    info(message, duration = 3000) { return this.show(message, 'info', duration); }
}

const toast = new ToastManager();

const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes fadeOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
    }
    @keyframes shrink {
        from { transform: scaleX(1); }
        to { transform: scaleX(0); }
    }
`;
document.head.appendChild(style);
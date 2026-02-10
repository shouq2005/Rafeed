document.addEventListener('DOMContentLoaded', function() {
    initializeSidebar();
    initializeNotifications();
    initializeSearch();
    initializeThemeToggle();
});

function initializeSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    const sidebarOverlay = document.querySelector('.sidebar-overlay');
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', () => {
            sidebar.classList.toggle('active');
            sidebarOverlay?.classList.toggle('active');
        });
    }
    if (sidebarOverlay) {
        sidebarOverlay.addEventListener('click', () => {
            sidebar.classList.remove('active');
            sidebarOverlay.classList.remove('active');
        });
    }
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            sidebar?.classList.remove('active');
            sidebarOverlay?.classList.remove('active');
        }
    });
}
function initializeNotifications() {
    const notificationBtn = document.querySelector('.notification-btn');
    if (notificationBtn) {
        notificationBtn.addEventListener('click', () => {
            showNotificationsPanel();
        });
    }
}
function showNotificationsPanel() {
    console.log('عرض الإشعارات');
}
function initializeSearch() {
    const searchInput = document.querySelector('.search-box input');
    if (searchInput) {
        searchInput.addEventListener('input', debounce(function(e) {
            performSearch(e.target.value);
        }, 300));
    }
}

function initializeThemeToggle() {
    const themeToggle = document.querySelector('.theme-toggle');
    console.log('🎨 تهيئة الوضع الليلي...');
    console.log('زر الوضع الليلي:', themeToggle);
    
    // Load saved theme
    const savedTheme = localStorage.getItem('theme');
    console.log('الوضع المحفوظ:', savedTheme);
    
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        updateThemeIcon(themeToggle, true);
        console.log('✅ تم تطبيق الوضع الليلي المحفوظ');
    }
    
    // Theme toggle button click
    if (themeToggle) {
        console.log('✅ تم العثور على زر الوضع الليلي');
        themeToggle.addEventListener('click', () => {
            console.log('🖱️ تم النقر على زر الوضع الليلي');
            const isDark = document.body.classList.toggle('dark-mode');
            console.log('الوضع الحالي:', isDark ? 'ليلي' : 'نهاري');
            
            // Save theme preference
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            
            // Update icon
            updateThemeIcon(themeToggle, isDark);
            
            // Show toast notification
            showToast(isDark ? 'تم تفعيل الوضع الليلي' : 'تم تفعيل الوضع النهاري', 'success');
        });
    } else {
        console.error('❌ لم يتم العثور على زر الوضع الليلي (.theme-toggle)');
    }
}

function updateThemeIcon(button, isDark) {
    if (!button) return;
    
    const icon = button.querySelector('i');
    if (icon) {
        icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
    }
}

function performSearch(query) {
    if (query.length < 2) return;
    console.log('البحث عن:', query);
}
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}
function formatDate(date) {
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return new Date(date).toLocaleDateString('ar-SA', options);
}
function formatNumber(num) {
    return new Intl.NumberFormat('ar-SA').format(num);
}
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <i class="fas fa-${getToastIcon(type)}"></i>
        <span>${message}</span>
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 100);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}
function getToastIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'times-circle',
        warning: 'exclamation-triangle',
        info: 'info-circle'
    };
    return icons[type] || 'info-circle';
}
function showConfirm(title, message, onConfirm) {
    const modal = document.createElement('div');
    modal.className = 'confirm-modal';
    modal.innerHTML = `
        <div class="confirm-content">
            <h3>${title}</h3>
            <p>${message}</p>
            <div class="confirm-actions">
                <button class="btn btn-secondary" onclick="this.closest('.confirm-modal').remove()">إلغاء</button>
                <button class="btn btn-primary confirm-btn">تأكيد</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('active'), 100);
    modal.querySelector('.confirm-btn').addEventListener('click', () => {
        onConfirm();
        modal.remove();
    });
}
async function fetchAPI(endpoint, options = {}) {
    try {
        const response = await fetch(endpoint, {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        });
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('خطأ في الاتصال:', error);
        showToast('حدث خطأ في الاتصال بالخادم', 'error');
        throw error;
    }
}
window.RafeedUtils = {
    debounce,
    formatDate,
    formatNumber,
    showToast,
    showConfirm,
    fetchAPI
};

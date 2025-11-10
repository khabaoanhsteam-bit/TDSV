// ===== HỆ THỐNG ĐA NGÔN NGỮ HOÀN CHỈNH CHO TẤT CẢ TRANG =====

// 1. TRANSLATIONS DICTIONARY - ĐẦY ĐỦ TẤT CẢ TRANG
const translations = {
    vi: {
        // ===== HEADER - Tất cả trang =====
        'header.tagline': 'Nơi mua bán - trao đổi cho sinh viên IUH',
        'header.home': 'Trang chủ',
        'header.books': 'Sách',
        'header.clothes': 'Quần áo',
        'header.others': 'Đồ Dùng Khác',
        'header.search': 'Tìm Kiếm',
        'header.setting': 'Cài đặt',
        
        // ===== THIẾT LẬP PAGE (thiet-lap.html) =====
        'settings.title': 'Thiết lập',
        'settings.account': 'Tài khoản',
        'settings.account.security': 'Tài khoản và bảo mật',
        'settings.address': 'Địa chỉ trao đổi',
        'settings.support': 'Hỗ trợ',
        'settings.help.center': 'Trung tâm hỗ trợ',
        'settings.community': 'Tiêu chuẩn cộng đồng',
        'settings.logout': 'Chuyển tài khoản / Đăng xuất',
        
        // ===== TÀI KHOẢN PAGE (tai-khoan.html) =====
        'account.title': 'Tài khoản và bảo mật',
        'account.username': 'Tên người dùng',
        'account.phone': 'Số điện thoại',
        'account.email': 'Email',
        'account.student.id': 'Mã sinh viên',
        'account.security': 'Bảo mật',
        'account.change.password': 'Đổi mật khẩu',
        'account.device.management': 'Quản lý thiết bị đăng nhập',
        
        // ===== MẬT KHẨU PAGE (mat-khau.html) =====
        'password.title': 'Đổi mật khẩu',
        'password.current': 'Mật khẩu hiện tại',
        'password.new': 'Mật khẩu mới',
        'password.confirm': 'Xác nhận mật khẩu',
        'password.submit': 'Đổi mật khẩu',
        
        // ===== THÔNG TIN PAGE (thong-tin.html) =====
        'profile.title': 'Thông tin cá nhân',
        'profile.setting': 'Cài đặt',
        'profile.personal': 'Hồ sơ cá nhân',
        'profile.account': 'Tài khoản',
        'profile.store': 'Cửa hàng',
        'profile.orders': 'Đơn mua',
        'profile.logout': 'Đăng xuất',
        'profile.username': 'Tên đăng nhập',
        'profile.phone': 'Số điện thoại',
        'profile.gender': 'Giới tính',
        'profile.address': 'Địa điểm giao dịch',
        'profile.birthday': 'Ngày sinh',
        'profile.email': 'Email',
        
        // ===== GIỎ HÀNG PAGE (gio-hang.html) =====
        'cart.title': 'Giỏ hàng',
        'cart.price': 'đơn giá',
        'cart.quantity': 'số lượng',
        'cart.total': 'số tiền',
        'cart.action': 'thao tác',
        'cart.confirm': 'xác nhận',
        'cart.description': 'mô tả',
        'cart.menu': 'Menu',
        
        // ===== ĐƠN HÀNG PAGE (don-hang.html) =====
        'order.title': 'Đơn hàng',
        'order.all': 'tất cả',
        'order.pending': 'chờ xác nhận',
        'order.shipping': 'sắp giao dịch',
        'order.completed': 'hoàn thành & đánh giá',
        'order.confirm.transaction': 'xác nhận giao dịch',
        'order.delete': 'xóa',
        'order.description': 'mô tả',
        
        // ===== THANH TOÁN PAGE (thanh-toan.html) =====
        'payment.title': 'Thanh toán',
        'payment.address': 'địa chỉ',
        'payment.product': 'sản phẩm',
        'payment.seller': 'người bán',
        'payment.price': 'đơn giá',
        'payment.quantity': 'số lượng',
        'payment.total': 'thành tiền',
        'payment.confirm': 'xác nhận giao dịch',
        
        // ===== THÔNG BÁO PAGE (thong-bao.html) =====
        'notification.title': 'Thông báo',
        'notification.empty': 'Chưa có thông báo nào',
        
        // ===== FOOTER - Tất cả trang =====
        'footer.support': 'Hỗ trợ',
        'footer.terms': 'Điều khoản sử dụng',
        'footer.privacy': 'Chính sách bảo mật',
        'footer.cookies': 'Cookies',
        'footer.connect': 'Kết nối với chúng tôi',
        'footer.subscribe': '📬 Đăng ký nhận thông báo',
        'footer.email.placeholder': 'Email của bạn',
        'footer.copyright': '© 2025 TDSV',
        'footer.developed': 'Được phát triển bởi team',
        
        // ===== MESSAGES & NOTIFICATIONS =====
        'msg.logout.confirm': 'Bạn có muốn đăng xuất không?',
        'msg.logout.success': 'Đã đăng xuất thành công!',
        'msg.email.invalid': 'Vui lòng nhập email hợp lệ!',
        'msg.subscribe.success': 'Đăng ký nhận thông báo thành công!',
        'msg.feature.developing': 'Chức năng đang được phát triển!',
        'msg.search.placeholder': 'Tìm kiếm sản phẩm...',
        'msg.update.success': 'Cập nhật thành công!',
        'msg.update.failed': 'Cập nhật thất bại!',
        'msg.delete.confirm': 'Bạn có chắc muốn xóa?',
        'msg.loading': 'Đang tải...',
        
        // ===== BUTTONS & ACTIONS =====
        'btn.save': 'Lưu',
        'btn.cancel': 'Hủy',
        'btn.delete': 'Xóa',
        'btn.edit': 'Sửa',
        'btn.confirm': 'Xác nhận',
        'btn.back': 'Quay lại',
        'btn.submit': 'Gửi',
        'btn.close': 'Đóng',
        'btn.menu': 'Menu',
    },
    
    en: {
        // ===== HEADER - All pages =====
        'header.tagline': 'Buy & Exchange platform for IUH students',
        'header.home': 'Home',
        'header.books': 'Books',
        'header.clothes': 'Clothes',
        'header.others': 'Others',
        'header.search': 'Search',
        'header.setting': 'Settings',
        
        // ===== SETTINGS PAGE (thiet-lap.html) =====
        'settings.title': 'Settings',
        'settings.account': 'Account',
        'settings.account.security': 'Account & Security',
        'settings.address': 'Exchange Address',
        'settings.support': 'Support',
        'settings.help.center': 'Help Center',
        'settings.community': 'Community Standards',
        'settings.logout': 'Switch Account / Logout',
        
        // ===== ACCOUNT PAGE (tai-khoan.html) =====
        'account.title': 'Account & Security',
        'account.username': 'Username',
        'account.phone': 'Phone Number',
        'account.email': 'Email',
        'account.student.id': 'Student ID',
        'account.security': 'Security',
        'account.change.password': 'Change Password',
        'account.device.management': 'Login Device Management',
        
        // ===== PASSWORD PAGE (mat-khau.html) =====
        'password.title': 'Change Password',
        'password.current': 'Current Password',
        'password.new': 'New Password',
        'password.confirm': 'Confirm Password',
        'password.submit': 'Change Password',
        
        // ===== PROFILE PAGE (thong-tin.html) =====
        'profile.title': 'Profile Information',
        'profile.setting': 'Settings',
        'profile.personal': 'Personal Profile',
        'profile.account': 'Account',
        'profile.store': 'Store',
        'profile.orders': 'My Orders',
        'profile.logout': 'Logout',
        'profile.username': 'Username',
        'profile.phone': 'Phone Number',
        'profile.gender': 'Gender',
        'profile.address': 'Transaction Address',
        'profile.birthday': 'Birthday',
        'profile.email': 'Email',
        
        // ===== CART PAGE (gio-hang.html) =====
        'cart.title': 'Shopping Cart',
        'cart.price': 'price',
        'cart.quantity': 'quantity',
        'cart.total': 'total',
        'cart.action': 'action',
        'cart.confirm': 'confirm',
        'cart.description': 'description',
        'cart.menu': 'Menu',
        
        // ===== ORDER PAGE (don-hang.html) =====
        'order.title': 'Orders',
        'order.all': 'all',
        'order.pending': 'pending',
        'order.shipping': 'shipping',
        'order.completed': 'completed & review',
        'order.confirm.transaction': 'confirm transaction',
        'order.delete': 'delete',
        'order.description': 'description',
        
        // ===== PAYMENT PAGE (thanh-toan.html) =====
        'payment.title': 'Payment',
        'payment.address': 'address',
        'payment.product': 'product',
        'payment.seller': 'seller',
        'payment.price': 'price',
        'payment.quantity': 'quantity',
        'payment.total': 'total',
        'payment.confirm': 'confirm transaction',
        
        // ===== NOTIFICATION PAGE (thong-bao.html) =====
        'notification.title': 'Notifications',
        'notification.empty': 'No notifications yet',
        
        // ===== FOOTER - All pages =====
        'footer.support': 'Support',
        'footer.terms': 'Terms of Use',
        'footer.privacy': 'Privacy Policy',
        'footer.cookies': 'Cookies',
        'footer.connect': 'Connect with us',
        'footer.subscribe': '📬 Subscribe to notifications',
        'footer.email.placeholder': 'Your email',
        'footer.copyright': '© 2025 TDSV',
        'footer.developed': 'Developed by team',
        
        // ===== MESSAGES & NOTIFICATIONS =====
        'msg.logout.confirm': 'Do you want to logout?',
        'msg.logout.success': 'Logged out successfully!',
        'msg.email.invalid': 'Please enter a valid email!',
        'msg.subscribe.success': 'Subscribed successfully!',
        'msg.feature.developing': 'Feature is under development!',
        'msg.search.placeholder': 'Search products...',
        'msg.update.success': 'Updated successfully!',
        'msg.update.failed': 'Update failed!',
        'msg.delete.confirm': 'Are you sure you want to delete?',
        'msg.loading': 'Loading...',
        
        // ===== BUTTONS & ACTIONS =====
        'btn.save': 'Save',
        'btn.cancel': 'Cancel',
        'btn.delete': 'Delete',
        'btn.edit': 'Edit',
        'btn.confirm': 'Confirm',
        'btn.back': 'Back',
        'btn.submit': 'Submit',
        'btn.close': 'Close',
        'btn.menu': 'Menu',
    }
};

// 2. LANGUAGE MANAGER CLASS - CẢI TIẾN
class LanguageManager {
    constructor() {
        this.currentLang = this.getStoredLanguage() || this.detectBrowserLanguage();
        this.init();
    }
    
    init() {
        this.createLanguageSwitcher();
        this.applyLanguage(this.currentLang);
        this.attachEventListeners();
    }
    
    createLanguageSwitcher() {
        const langSwitcher = document.createElement('div');
        langSwitcher.className = 'language-switcher';
        langSwitcher.innerHTML = `
            <button class="lang-btn ${this.currentLang === 'vi' ? 'active' : ''}" data-lang="vi" title="Tiếng Việt">
                <img src="https://flagcdn.com/w20/vn.png" alt="VI" width="20">
                <span>VI</span>
            </button>
            <button class="lang-btn ${this.currentLang === 'en' ? 'active' : ''}" data-lang="en" title="English">
                <img src="https://flagcdn.com/w20/gb.png" alt="EN" width="20">
                <span>EN</span>
            </button>
        `;
        
        const style = document.createElement('style');
        style.textContent = `
            .language-switcher {
                position: fixed;
                top: 140px;
                right: 20px;
                display: flex;
                gap: 10px;
                z-index: 9999;
                background: rgba(255, 255, 255, 0.95);
                padding: 10px;
                border-radius: 25px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                backdrop-filter: blur(10px);
            }
            
            .lang-btn {
                display: flex;
                align-items: center;
                gap: 5px;
                padding: 8px 15px;
                border: 2px solid #7335b6;
                background: white;
                border-radius: 20px;
                cursor: pointer;
                font-family: 'Kanit', sans-serif;
                font-weight: 600;
                font-size: 14px;
                color: #7335b6;
                transition: all 0.3s ease;
            }
            
            .lang-btn:hover {
                background: #f0e6f6;
                transform: translateY(-2px);
                box-shadow: 0 4px 8px rgba(115, 53, 182, 0.2);
            }
            
            .lang-btn.active {
                background: linear-gradient(135deg, #7335b6 0%, #9c27b0 100%);
                color: white;
                box-shadow: 0 4px 12px rgba(115, 53, 182, 0.4);
            }
            
            .lang-btn img {
                border-radius: 3px;
                box-shadow: 0 1px 3px rgba(0,0,0,0.1);
            }
            
            @media (max-width: 768px) {
                .language-switcher {
                    top: 130px;
                    right: 10px;
                    padding: 5px;
                }
                
                .lang-btn {
                    padding: 6px 10px;
                    font-size: 12px;
                }
                
                .lang-btn span {
                    display: none;
                }
            }
        `;
        
        document.head.appendChild(style);
        document.body.appendChild(langSwitcher);
    }
    
    attachEventListeners() {
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const lang = btn.getAttribute('data-lang');
                this.switchLanguage(lang);
            });
        });
    }
    
    switchLanguage(lang) {
        if (lang === this.currentLang) return;
        
        this.currentLang = lang;
        this.saveLanguage(lang);
        this.applyLanguage(lang);
        
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
        });
        
        this.showNotification(
            lang === 'vi' ? 'Đã chuyển sang Tiếng Việt' : 'Switched to English',
            'success'
        );
        
        // Update HTML lang attribute
        document.documentElement.lang = lang;
    }
    
    applyLanguage(lang) {
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = translations[lang][key];
            
            if (translation) {
                if (element.hasAttribute('placeholder')) {
                    element.setAttribute('placeholder', translation);
                } else if (element.tagName === 'INPUT' && element.type === 'text') {
                    element.value = translation;
                } else {
                    const childElements = Array.from(element.children);
                    const textNode = document.createTextNode(translation);
                    element.innerHTML = '';
                    element.appendChild(textNode);
                    childElements.forEach(child => element.appendChild(child));
                }
            }
        });
        
        // Update document title
        const titleKey = document.documentElement.getAttribute('data-title-key');
        if (titleKey && translations[lang][titleKey]) {
            document.title = translations[lang][titleKey];
        }
    }
    
    saveLanguage(lang) {
        localStorage.setItem('preferredLanguage', lang);
    }
    
    getStoredLanguage() {
        return localStorage.getItem('preferredLanguage');
    }
    
    detectBrowserLanguage() {
        const browserLang = navigator.language || navigator.userLanguage;
        return browserLang.startsWith('vi') ? 'vi' : 'en';
    }
    
    t(key) {
        return translations[this.currentLang][key] || key;
    }
    
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `i18n-notification i18n-notification-${type}`;
        notification.textContent = message;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            padding: 15px 25px;
            background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
            color: white;
            border-radius: 5px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
            z-index: 10000;
            animation: slideDown 0.3s ease-out;
            font-family: inherit !important;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideUp 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    }
}

// 3. AUTO-INITIALIZE
document.addEventListener('DOMContentLoaded', function() {
    window.languageManager = new LanguageManager();
});

// 4. ANIMATIONS
const animationStyle = document.createElement('style');
animationStyle.textContent = `
    @keyframes slideDown {
        from { transform: translateX(-50%) translateY(-100%); opacity: 0; }
        to { transform: translateX(-50%) translateY(0); opacity: 1; }
    }
    @keyframes slideUp {
        from { transform: translateX(-50%) translateY(0); opacity: 1; }
        to { transform: translateX(-50%) translateY(-100%); opacity: 0; }
    }
`;
document.head.appendChild(animationStyle);

// 5. GLOBAL EXPORT
window.translations = translations;
window.t = (key) => window.languageManager ? window.languageManager.t(key) : key;
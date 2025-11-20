document.addEventListener('DOMContentLoaded', () => {
    // --- Chức năng Menu ---
    const menuBtn = document.querySelector('.menu-btn');
    let menuContent = document.getElementById('menu-content');

    if (!menuContent) {
        menuContent = document.createElement('div');
        menuContent.id = 'menu-content';
        menuContent.style.position = 'absolute';
        menuContent.style.top = (menuBtn.offsetTop + menuBtn.offsetHeight + 5) + 'px';
        menuContent.style.left = menuBtn.offsetLeft + 'px';
        menuContent.style.backgroundColor = '#ECCEEE';
        menuContent.style.padding = '10px';
        menuContent.style.borderRadius = '10px';
        menuContent.style.boxShadow = '0 2px 8px rgba(0,0,0,0.2)';
        menuContent.style.display = 'none';
        menuContent.style.zIndex = '1000';

        menuContent.innerHTML = `
            <ul style="list-style:none; margin:0; padding:0;">
                <li><a href="#" style="color:#000000; text-decoration:none; display:block; padding:5px;">Sản Phẩm Hot</a></li>
                <li><a href="#" style="color:#000000; text-decoration:none; display:block; padding:5px;">Người Bán Uy Tín</a></li>
                <li><a href="#" style="color:#000000; text-decoration:none; display:block; padding:5px;">Đăng Bán</a></li>
            </ul>
        `;
        document.body.appendChild(menuContent);
    }

    function toggleMenu() {
        menuContent.style.display = (menuContent.style.display === 'none') ? 'block' : 'none';
    }

    menuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleMenu();
    });

    document.addEventListener('click', (e) => {
        if (menuContent.style.display === 'block' && !menuContent.contains(e.target) && e.target !== menuBtn) {
            menuContent.style.display = 'none';
        }
    });

    // --- Chức năng Setting ---
    const settingBtn = document.querySelector('.setting-button');
    let settingContent = document.getElementById('setting-content');

    if (!settingContent) {
        settingContent = document.createElement('div');
        settingContent.id = 'setting-content';
        settingContent.style.position = 'absolute';
        settingContent.style.top = (settingBtn.offsetTop + settingBtn.offsetHeight + 5) + 'px';
        settingContent.style.left = settingBtn.offsetLeft + 'px';
        settingContent.style.backgroundColor = '#ECCEEE';
        settingContent.style.padding = '10px';
        settingContent.style.borderRadius = '10px';
        settingContent.style.boxShadow = '0 2px 8px rgba(0,0,0,0.2)';
        settingContent.style.display = 'none';
        settingContent.style.zIndex = '1000';

        settingContent.innerHTML = `
            <ul style="list-style:none; margin:0; padding:0;">
                <li><a href="#" style="color:#000000; text-decoration:none; display:block; padding:5px;">Tài khoản</a></li>
                <li><a href="http://127.0.0.1:5500/trang-cua-hang.html" style="color:#000000; text-decoration:none; display:block; padding:5px;">Cửa hàng</a></li>
                <li><a href="#" style="color:#000000; text-decoration:none; display:block; padding:5px;">Đơn mua</a></li>
                <li><a href="#" style="color:#000000; text-decoration:none; display:block; padding:5px;">Đăng Xuất</a></li>
            </ul>
        `;
        document.body.appendChild(settingContent);
    }

    function toggleSetting() {
        settingContent.style.display = (settingContent.style.display === 'none') ? 'block' : 'none';
    }

    settingBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleSetting();
    });
});
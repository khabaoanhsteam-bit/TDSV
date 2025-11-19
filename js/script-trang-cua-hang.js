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
                <li><a href="#" style="color:#000000; text-decoration:none; display:block; padding:5px;">Cửa hàng</a></li>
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

    document.addEventListener('click', (e) => {
        if (settingContent.style.display === 'block' && !settingContent.contains(e.target) && e.target !== settingBtn) {
            settingContent.style.display = 'none';
        }
    });

    // --- Chức năng Main (Tìm kiếm, Tình trạng, Hủy, Click ảnh) ---
    // Nút "Tình trạng" click: hiển thị alert trạng thái
    document.querySelectorAll('.transaction-list .status-btn').forEach(btn => {
        btn.style.cursor = 'pointer';
        btn.addEventListener('click', () => {
            alert('Trạng thái giao dịch: Đang xử lý (ví dụ)');
        });
    });

    // Nút "Hủy" click: hỏi xác nhận và ẩn giao dịch
    document.querySelectorAll('.transaction-list .cancel-btn').forEach(btn => {
        btn.style.cursor = 'pointer';
        btn.addEventListener('click', () => {
            if (confirm('Bạn có chắc chắn muốn hủy giao dịch này?')) {
                const transactionItem = btn.closest('.transaction-item');
                if (transactionItem) {
                    transactionItem.style.display = 'none';
                    alert('Giao dịch đã bị hủy');
                }
            }
        });
    });

    // Click vào hình ảnh placeholder chuyển hướng đến thư mục ảnh
    document.querySelectorAll('.transaction-list .image-placeholder').forEach(imgBox => {
        imgBox.style.cursor = 'pointer';
        imgBox.addEventListener('click', () => {
            window.location.href = '/user/images';
        });
    });

    // Chức năng tìm kiếm mô tả trong giao dịch khi nhấn nút tìm kiếm
    const searchBtn = document.querySelector('.search-section button');
    const searchInput = document.querySelector('.search-section input[type="text"]');
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', () => {
            const keyword = searchInput.value.trim().toLowerCase();
            const allTransactions = document.querySelectorAll('.transaction-list .transaction-item');
            allTransactions.forEach(item => {
                const description = item.querySelector('.description').textContent.toLowerCase();
                if (description.includes(keyword)) {
                    item.style.display = 'flex';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    }

    // --- Chức năng Dropdown Sidebar (Quản lí giao dịch & sản phẩm) ---
    const dropdownLabels = document.querySelectorAll('.sidebar-box .dropdown-label');

    dropdownLabels.forEach(label => {
        label.addEventListener('click', (e) => {
            e.stopPropagation();
            const dropdownContent = label.nextElementSibling;
            if (!dropdownContent) return;

            if (dropdownContent.classList.contains('hidden')) {
                // Ẩn dropdown khác
                document.querySelectorAll('.dropdown-content').forEach(dc => dc.classList.add('hidden'));
                dropdownContent.classList.remove('hidden');
            } else {
                dropdownContent.classList.add('hidden');
            }
        });
    });

    // Đóng dropdown khi click ra ngoài
    document.addEventListener('click', (e) => {
        if (![...dropdownLabels].some(label => label.contains(e.target))) {
            document.querySelectorAll('.dropdown-content').forEach(dc => dc.classList.add('hidden'));
        }
    });
});
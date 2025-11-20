
document.addEventListener('click', (e) => {
        if (settingContent.style.display === 'block' && !settingContent.contains(e.target) && e.target !== settingBtn) {
            settingContent.style.display = 'none';
        }
    });

    document.querySelectorAll('.transaction-list .status-btn').forEach(btn => {
        btn.style.cursor = 'pointer';
        btn.addEventListener('click', () => {
            alert('Trạng thái giao dịch: Đang xử lý');
        });
    });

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

    document.querySelectorAll('.transaction-list .image-placeholder').forEach(imgBox => {
        imgBox.style.cursor = 'pointer';
        imgBox.addEventListener('click', () => {
            window.location.href = '/user/images';
        });
    });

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
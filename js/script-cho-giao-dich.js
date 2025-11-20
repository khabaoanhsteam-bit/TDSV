document.addEventListener('DOMContentLoaded', () => {
// tinh trạng
    document.querySelectorAll('.status-btn').forEach(button => {
        button.addEventListener('click', () => {
            const orderItem = button.closest('.order-item');
            alert('Trạng thái đơn hàng:\n- Đã xác nhận\n- Đang giao hàng\n- Vui lòng chờ!');

        });
    });
// huỷ
    document.querySelectorAll('.cancel-btn').forEach(button => {
        button.addEventListener('click', () => {
            const orderItem = button.closest('.order-item');
            const confirmCancel = confirm('Bạn có chắc chắn muốn hủy đơn hàng này không?');
            if (confirmCancel) {
                orderItem.remove();
                alert('Đơn hàng đã được hủy.');
            }
        });
    });
});

document.addEventListener('DOMContentLoaded', () => {
  const ordersInfo = [
    {
      location: 'Ngã tư Nguyễn Văn Linh - Tô Hiến Thành, Q.10, TP.HCM',
      time: '09:30 - 10:30, ngày 25/05/2025',
      price: '150,000 VND',
      reason: 'Người bán hủy vì hết hàng.'
    },
    {
      location: 'Cổng chính trường Đại học IUH',
      time: '14:00 - 15:00, ngày 26/05/2025',
      price: '200,000 VND',
      reason: 'Khách hàng thay đổi ý định.'
    },
    {
      location: 'Khuôn viên KTX khu B, Đại học IUH',
      time: '08:00 - 09:00, ngày 10/11/2025',
      price: '120,000 VND',
      reason: 'Lỗi hệ thống, đơn hủy tự động.'
    }
  ];

  const orderItems = document.querySelectorAll('.order-item');

  orderItems.forEach((orderItem, index) => {
    const locationElem = orderItem.querySelector('p[data-type="location"]');
    const timeElem = orderItem.querySelector('p[data-type="time"]');
    const priceElem = orderItem.querySelector('p[data-type="price"]');
    const reasonBtn = orderItem.querySelector('button.reason-button');

    if (locationElem) {
      locationElem.addEventListener('click', () => {
        const query = encodeURIComponent(ordersInfo[index].location);
        window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
      });
    }

    if (timeElem) {
      timeElem.addEventListener('click', () => {
        alert('Thời gian giao dịch: ' + ordersInfo[index].time);
      });
    }

    if (priceElem) {
      priceElem.addEventListener('click', () => {
        alert('Đơn giá của đơn hàng: ' + ordersInfo[index].price);
      });
    }

    if (reasonBtn) {
      reasonBtn.addEventListener('click', () => {
        alert('Lý do hủy đơn: ' + ordersInfo[index].reason);
      });
    }
  });
});

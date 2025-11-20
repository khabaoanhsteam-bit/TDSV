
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
    const reasonBtn = orderItem.querySelector('button.status[data-type="success"]');

    if (locationElem) {
      locationElem.style.cursor = 'pointer';  // Thêm con trỏ pointer để báo hiệu
      locationElem.addEventListener('click', () => {
        const query = encodeURIComponent(ordersInfo[index].location);
        window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
      });
    }

    if (timeElem) {
      timeElem.style.cursor = 'pointer';
      timeElem.addEventListener('click', () => {
        alert('Thời gian giao dịch: ' + ordersInfo[index].time);
      });
    }

    if (priceElem) {
      priceElem.style.cursor = 'pointer';
      priceElem.addEventListener('click', () => {
        alert('Đơn giá của đơn hàng: ' + ordersInfo[index].price);
      });
    }

    if (reasonBtn) {
      reasonBtn.style.cursor = 'pointer';
      reasonBtn.addEventListener('click', () => {
        alert('Đơn hàng đã giao thành công! Cảm ơn bạn đã sử dụng dịch vụ.');
      });
    }
  });
});
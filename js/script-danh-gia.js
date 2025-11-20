
document.addEventListener('DOMContentLoaded', () => {
  const orderItems = document.querySelectorAll('.order-item');

  orderItems.forEach(orderItem => {
    const ratingBtn = orderItem.querySelector('.status'); // nút Đánh giá
    const starContainer = orderItem.querySelector('.star-rating');

    // Tạo 5 icon sao trong starContainer
    for (let i = 1; i <= 5; i++) {
      const star = document.createElement('i');
      star.classList.add('fa-solid', 'fa-star');
      star.dataset.value = i; 
      starContainer.appendChild(star);
    }

    let selectedRating = 0;

    ratingBtn.style.cursor = 'pointer';

    ratingBtn.addEventListener('click', () => {
      if (starContainer.style.display === 'none' || starContainer.style.display === '') {
        starContainer.style.display = 'block';
      } else {
        starContainer.style.display = 'none';
      }
    });

    const stars = starContainer.querySelectorAll('i');

    stars.forEach(star => {
      star.addEventListener('mouseover', () => {
        const val = parseInt(star.dataset.value);
        stars.forEach(s => {
          s.classList.toggle('hover', parseInt(s.dataset.value) <= val);
        });
      });

      star.addEventListener('mouseout', () => {
        stars.forEach(s => s.classList.remove('hover'));
      });

      star.addEventListener('click', () => {
        selectedRating = parseInt(star.dataset.value);
        stars.forEach(s => {
          s.classList.toggle('selected', parseInt(s.dataset.value) <= selectedRating);
        });
        alert(`Bạn đã đánh giá ${selectedRating} sao. Cảm ơn bạn!`);
        starContainer.style.display = 'none';
      });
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

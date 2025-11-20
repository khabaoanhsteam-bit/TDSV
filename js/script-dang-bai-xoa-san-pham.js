document.addEventListener('DOMContentLoaded', () => {
  // Các nút thay đổi
  document.querySelector('.btn-change-image').addEventListener('click', () => {
    alert('Chức năng thay đổi ảnh sản phẩm. Bạn có thể tích hợp upload file.');
  });

  document.querySelector('.btn-change-price').addEventListener('click', () => {
    let newPrice = prompt('Nhập giá tiền mới:', document.getElementById('price-value').textContent);
    if (newPrice !== null && newPrice.trim() !== '') {
      document.getElementById('price-value').textContent = newPrice;
    }
  });

  document.querySelector('.btn-change-quantity').addEventListener('click', () => {
    let newQuantity = prompt('Nhập số lượng mới:', document.getElementById('quantity-value').textContent);
    if (newQuantity !== null && !isNaN(newQuantity) && Number(newQuantity) >= 0) {
      document.getElementById('quantity-value').textContent = newQuantity;
    } else if(newQuantity !== null) {
      alert('Số lượng không hợp lệ!');
    }
  });

  document.querySelector('.btn-change-location').addEventListener('click', () => {
    let newLocation = prompt('Nhập địa điểm giao dịch mới:', document.getElementById('location-value').textContent);
    if (newLocation !== null && newLocation.trim() !== '') {
      document.getElementById('location-value').textContent = newLocation;
    }
  });

  document.querySelector('.btn-change-description').addEventListener('click', () => {
    let newDesc = prompt('Nhập mô tả mới:', document.getElementById('description-box').textContent);
    if (newDesc !== null && newDesc.trim() !== '') {
      document.getElementById('description-box').textContent = newDesc;
    }
  });

document.getElementById('delete-product').addEventListener('click', () => {
    if (confirm('Bạn có chắc chắn muốn xóa sản phẩm này không?')) {
      alert('Sản phẩm đã được xóa.');
      // Ẩn phần card sản phẩm, không ẩn main để footer không bị ảnh hưởng
      document.querySelector('.product-detail-card').style.display = 'none';
    }
});

  // Nút đăng bài
  document.getElementById('post-button').addEventListener('click', () => {
    alert('Sản phẩm đã được đăng bài thành công!');
  });
});

const card = document.querySelector('.product-detail-card');

document.getElementById('delete-product').addEventListener('click', () => {
  if (confirm('Bạn có chắc chắn muốn xóa sản phẩm này không?')) {
    alert('Sản phẩm đã được xóa.');
    const placeholder = document.createElement('div');
    placeholder.style.height = card.offsetHeight + 'px';
    card.parentNode.replaceChild(placeholder, card);
  }
});
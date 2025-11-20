
document.addEventListener('DOMContentLoaded', () => {
  const productItems = document.querySelectorAll('.product-item');
  const addBtn = document.querySelector('.add-btn');

  productItems.forEach((item, index) => {
    if (item.classList.contains('last-item')) return;

    item.style.cursor = 'pointer';
    item.addEventListener('click', () => {
      alert(`Bạn đã chọn xem sản phẩm thứ ${index + 1}`);
    });

    item.addEventListener('mouseenter', () => {
      item.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
      item.style.transform = 'scale(1.05)';
      item.style.transition = '0.3s ease';
    });
    item.addEventListener('mouseleave', () => {
      item.style.boxShadow = 'none';
      item.style.transform = 'scale(1)';
    });
  });
  if (addBtn) {
    addBtn.addEventListener('click', () => {
      const productGrid = document.querySelector('.product-grid');
      const newProduct = document.createElement('div');
      newProduct.classList.add('product-item');
      newProduct.innerHTML = `<span class="placeholder-icon"><i class="far fa-image"></i></span>`;
      newProduct.style.cursor = 'pointer';

      newProduct.addEventListener('mouseenter', () => {
        newProduct.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
        newProduct.style.transform = 'scale(1.05)';
        newProduct.style.transition = '0.3s ease';
      });
      newProduct.addEventListener('mouseleave', () => {
        newProduct.style.boxShadow = 'none';
        newProduct.style.transform = 'scale(1)';
      });

      newProduct.addEventListener('click', () => {
        alert('Bạn đã chọn xem sản phẩm mới thêm');
      });
      const lastItem = document.querySelector('.product-item.last-item');
      productGrid.insertBefore(newProduct, lastItem);
    });
  }
});

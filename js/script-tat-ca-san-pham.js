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
      newProduct.innerHTML = `
          <span class="placeholder-icon">                           
          <svg width="80" height="80" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" style="border-radius:8px; background:#000000;">
             <rect width="64" height="64" fill="#000000" rx="8"/>
             <circle cx="20" cy="22" r="6" fill="#333333"/>
             <path d="M8 54L22 38L34 50L56 26L56 54H8Z" fill="#666666"/>
          </svg>
          </span>
      `;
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
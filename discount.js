document.addEventListener("DOMContentLoaded", function() {
  document.getElementById('discount-row').addEventListener('click', function(e){
    if (e.target.classList.contains('discount')) {
      e.preventDefault();
      document.getElementById('product').innerHTML = e.target.dataset['product'];
      document.getElementById('discount-title').innerHTML = e.target.dataset['title'];
      document.getElementById('discount-code').innerHTML = e.target.dataset['code'];
      bootstrap.Toast.getOrCreateInstance(document.getElementById('liveToast'), {autohide: false}).show();
    }
    });
  
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      const toastElement = document.getElementById('liveToast');
      const toast = bootstrap.Toast.getInstance(toastElement);
      if (toast) {
        toast.hide();
      }
    }
  });
});
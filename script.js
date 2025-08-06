// Open modal with fade-in
function openModal(type) {
  const modal = document.getElementById(type + 'Modal');
  if (modal) {
    modal.classList.add('show');
    modal.style.display = 'flex';
  }
}

// Close modal with fade-out
function closeModal(type) {
  const modal = document.getElementById(type + 'Modal');
  if (modal) {
    modal.classList.remove('show');
    setTimeout(() => {
      modal.style.display = 'none';
    }, 300); // Match with CSS animation time
  }
}

// Close modals on outside click
window.onclick = function (e) {
  ['loginModal', 'registerModal'].forEach(id => {
    const modal = document.getElementById(id);
    if (modal && e.target === modal) {
      closeModal(id.replace('Modal', ''));
    }
  });
};

// Alert functionality
document.addEventListener('DOMContentLoaded', () => {
  const submitBtn = document.getElementById('submitBtn');
  const loginBtn = document.getElementById('loginBtn');
  const registerBtn = document.getElementById('registerBtn');

  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      alert('Form Submitted Successfully!');
    });
  }

  if (loginBtn) {
    loginBtn.addEventListener('click', () => {
      alert('Login Successful!');
    });
  }

  if (registerBtn) {
    registerBtn.addEventListener('click', () => {
      alert('Registered Successfully!');
    });
  }
});

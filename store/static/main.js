document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('.slide');
  let currentSlide = 0;
  if (slides.length) {
    const changeSlide = (dir) => {
      slides[currentSlide].classList.remove('active');
 currentSlide = (currentSlide + dir + slides.length) % slides.length;
      slides[currentSlide].classList.add('active');
    };
  document.querySelector('.prev-arrow')?.addEventListener('click', () => changeSlide(-1));
    document.querySelector('.next-arrow')?.addEventListener('click', () => changeSlide(1));
  }
  const unitPrice = 50;
  let qty = 1;
  const qtyInput = document.getElementById('qtyInput');
const addToCartBtn = document.getElementById('addToCartBtn');
  const sizeBtns = document.querySelectorAll('.size-btn');
  sizeBtns.forEach(btn => btn.addEventListener('click', () => {
  sizeBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }));

  const updatePrice = () => {
    if (qtyInput && addToCartBtn) {
    qtyInput.value = qty;
      addToCartBtn.textContent = `Add to Cart - $${unitPrice * qty}`;
    }
  };
  updatePrice();
  document.getElementById('qtyMinus')?.addEventListener('click', () => {
    if (qty > 1) {
     qty--;
  updatePrice();
    }
  });
  document.getElementById('qtyPlus')?.addEventListener('click', () => {
   qty++;
    updatePrice();
  });
  const getFavorites = () => JSON.parse(localStorage.getItem('studioMinimalFavorites') || '[]');
  const favoritesGrid = document.getElementById('favoritesGrid');
  const renderFavorites = () => {
   if (!favoritesGrid) return;
    const favs = getFavorites();
    if (!favs.length) {
      favoritesGrid.innerHTML = '<p style="grid-column: 1/-1; color:#666;">Список избранного пуст.</p>';
      return;
    }
    favoritesGrid.innerHTML = favs.map((item, idx) => `
      <div class="card">
        <a href="${item.url}" class="product-link">
      <div class="img-box square">
            <img src="${item.image}" alt="${item.title}">
       </div>
       </a>
        <div class="fav-card-bottom">
        <div>
        <p class="card-name">${item.title}</p>
     <p class="fav-card-price">${item.price}$</p>
          </div>
       <button type="button" class="fav-heart-btn" data-index="${idx}" title="Удалить из избранного">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2">
             <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
       </button>
   </div>
      </div>
    `).join('');

    favoritesGrid.querySelectorAll('.fav-heart-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const current = getFavorites();
    current.splice(+e.currentTarget.dataset.index, 1);
     localStorage.setItem('studioMinimalFavorites', JSON.stringify(current));
       renderFavorites();
      });
    });
  };
  renderFavorites();
  const favBtnOnProduct = document.querySelector('.product-actions-top .icon-btn[title="В избранное"]');
  if (favBtnOnProduct) {
    const syncHeartState = () => {
      const inFavs = getFavorites().some(item => item.title === 'Кольцо Minimal');
      favBtnOnProduct.classList.toggle('active', inFavs);
    };
    syncHeartState();
    favBtnOnProduct.addEventListener('click', () => {
      let favs = getFavorites();
      const exists = favs.some(f => f.title === 'Кольцо Minimal');
      if (exists) {
      favs = favs.filter(f => f.title !== 'Кольцо Minimal');
       favBtnOnProduct.classList.remove('active');
      } else {
   favs.push({ id: 'fav-' + Date.now(), title: 'Кольцо Minimal', price: unitPrice, image: '/static/2.jpg', url: 'accessories.html' });
        favBtnOnProduct.classList.add('active');
      }
      localStorage.setItem('studioMinimalFavorites', JSON.stringify(favs));
    });
  }
  const productsGrid = document.getElementById('productsGrid');
  if (productsGrid) {
   const checkboxes = Array.from(document.querySelectorAll('.category-checkbox'));
    const sortSelect = document.getElementById('sortSelect');
  const productCount = document.getElementById('productCount');
    const initialCards = Array.from(productsGrid.querySelectorAll('.card'));
    const filterAndSort = () => {
      const selected = checkboxes.filter(cb => cb.checked).map(cb => cb.value);
  const visible = initialCards.filter(c => !selected.length || selected.includes(c.dataset.category));
    initialCards.forEach(c => c.classList.toggle('hidden', !visible.includes(c)));
      const sort = sortSelect?.value || 'popular';
    if (sort === 'low-high') visible.sort((a, b) => +a.dataset.price - +b.dataset.price);
     else if (sort === 'high-low') visible.sort((a, b) => +b.dataset.price - +a.dataset.price);
      visible.forEach(c => productsGrid.appendChild(c));
      if (productCount) productCount.textContent = `Showing ${visible.length} Products`;
    };

    checkboxes.forEach(cb => cb.addEventListener('change', filterAndSort));
    sortSelect?.addEventListener('change', filterAndSort);
    document.getElementById('clearFilters')?.addEventListener('click', (e) => {
      e.preventDefault();
   checkboxes.forEach(cb => cb.checked = false);
      if (sortSelect) sortSelect.value = 'popular';
      filterAndSort();
    });
  }
  const getUsers = () => JSON.parse(localStorage.getItem('studioMinimalUsers') || '[]');
  const getCurrentUser = () => JSON.parse(localStorage.getItem('studioMinimalUser') || sessionStorage.getItem('studioMinimalUser') || 'null');
  const setCurrentUser = (user, remember) => {
   localStorage.removeItem('studioMinimalUser');
    sessionStorage.removeItem('studioMinimalUser');
    if (user) (remember ? localStorage : sessionStorage).setItem('studioMinimalUser', JSON.stringify(user));
  };

  const currentUser = getCurrentUser();
  document.querySelectorAll('.login-btn').forEach(btn => {
    if (currentUser) {
      btn.textContent = `${currentUser.name} (Выйти)`;
      btn.href = '#';
     btn.addEventListener('click', (e) => {
       e.preventDefault();
     setCurrentUser(null);
        window.location.href = 'auth.html';
    });
    }
  });

  const tabLogin = document.getElementById('tabLogin');
 const tabRegister = document.getElementById('tabRegister');
  const loginForm = document.getElementById('loginForm');
 const registerForm = document.getElementById('registerForm');
 const authTitle = document.getElementById('authTitle');
  const authMsg = document.getElementById('authMsg');

  const switchAuthTab = (mode) => {
    const isLogin = mode === 'login';
    tabLogin?.classList.toggle('active', isLogin);
  tabRegister?.classList.toggle('active', !isLogin);
  loginForm?.classList.toggle('active', isLogin);
    registerForm?.classList.toggle('active', !isLogin);
    if (authTitle) authTitle.textContent = isLogin ? 'Вход' : 'Регистрация';
  if (authMsg) {
     authMsg.textContent = '';
      authMsg.className = 'auth-error';
    }
  };
  tabLogin?.addEventListener('click', () => switchAuthTab('login'));
  tabRegister?.addEventListener('click', () => switchAuthTab('register'));

  registerForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim().toLowerCase();
    const password = document.getElementById('regPassword').value;
   const confirm = document.getElementById('regConfirm').value;
    if (password !== confirm) {
    authMsg.textContent = 'Пароли не совпадают';
      return;
    }
    const users = getUsers();
    if (users.some(u => u.email === email)) {
      authMsg.textContent = 'Этот Email уже зарегистрирован';
      return;
    }
    users.push({ name, email, password });
   localStorage.setItem('studioMinimalUsers', JSON.stringify(users));
   setCurrentUser({ name, email }, true);
    authMsg.className = 'auth-error ok';
   authMsg.textContent = 'Регистрация успешна!';
    setTimeout(() => window.location.href = 'index.html', 600);
  });

  loginForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;
   const remember = document.getElementById('rememberMe')?.checked;
    const user = getUsers().find(u => u.email === email && u.password === password);
    if (!user) {
      authMsg.textContent = 'Неверный Email или пароль';
      return;
    }
    setCurrentUser({ name: user.name, email: user.email }, remember);
    window.location.href = 'index.html';
  });
});
    // 商品数据
    const products = [
        // 个人闲置转卖物品 (10件)
        { id: 1, name: "九成新大学物理教材", price: 25, category: "personal", shipping: "运费: ¥5.00", description: "大学物理教材，保存完好，无笔记", image: "https://images.unsplash.com/photo-1589998059171-988d887df646?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80" },
        { id: 2, name: "便携式蓝牙音箱", price: 80, category: "personal", shipping: "运费: ¥8.00", description: "JBL便携蓝牙音箱，音质优秀，使用一年", image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80" },
        { id: 3, name: "二手笔记本电脑", price: 2200, category: "personal", shipping: "运费: ¥30.00", description: "戴尔笔记本，i5处理器，8GB内存，256GB固态硬盘", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80" },
        { id: 4, name: "健身器材套装", price: 120, category: "personal", shipping: "运费: ¥15.00", description: "宿舍用健身器材，包括哑铃和拉力带", image: "https://images.unsplash.com/photo-1536922246289-88c42f957773?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80" },
        { id: 5, name: "美术画板套装", price: 45, category: "personal", shipping: "运费: ¥10.00", description: "美术专业学生用画板，包含多种画笔", image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80" },
        { id: 6, name: "冬季保暖外套", price: 150, category: "personal", shipping: "运费: ¥12.00", description: "冬季羽绒服，保暖性能好，95成新", image: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80" },
        { id: 7, name: "英语四级词汇书", price: 15, category: "personal", shipping: "运费: ¥5.00", description: "全新英语四级词汇书，未使用", image: "https://images.unsplash.com/photo-1544716278-e513176f20b5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80" },
        { id: 8, name: "宿舍用小台灯", price: 20, category: "personal", shipping: "运费: ¥6.00", description: "LED护眼台灯，三档调光，使用半年", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80" },
        { id: 9, name: "二手自行车", price: 280, category: "personal", shipping: "运费: ¥25.00", description: "校园用自行车，车况良好，带车锁", image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80" },
        { id: 10, name: "游戏手柄", price: 60, category: "personal", shipping: "运费: ¥8.00", description: "Xbox风格游戏手柄，兼容PC和手机", image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80" },
        
        // 校内商店商品 (10件)
        { id: 11, name: "校园文创T恤", price: 45, category: "campus", shipping: "运费: 免运费", description: "学校官方文创T恤，多种尺寸可选", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80" },
        { id: 12, name: "学校纪念笔记本", price: 12, category: "campus", shipping: "运费: 免运费", description: "学校官方纪念笔记本，封面印有校徽", image: "https://images.unsplash.com/photo-1568667256549-094345857637?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80" },
        { id: 13, name: "校内咖啡厅咖啡券", price: 30, category: "campus", shipping: "运费: 免运费", description: "校内咖啡厅5杯咖啡兑换券", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80" },
        { id: 14, name: "学校食堂餐券", price: 50, category: "campus", shipping: "运费: 免运费", description: "学校食堂通用餐券，价值50元", image: "https://images.unsplash.com/photo-1554679665-f5537f187268?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80" },
        { id: 15, name: "学校图书馆帆布袋", price: 25, category: "campus", shipping: "运费: 免运费", description: "学校图书馆限定帆布袋，环保材料", image: "" },
        { id: 16, name: "校内打印店打印卡", price: 20, category: "campus", shipping: "运费: 免运费", description: "校内打印店充值卡，可打印200张", image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80" },
        { id: 17, name: "学校体育馆健身卡", price: 180, category: "campus", shipping: "运费: 免运费", description: "学校体育馆月卡，包含所有健身设施", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80" },
        { id: 18, name: "校园文具套装", price: 35, category: "campus", shipping: "运费: 免运费", description: "包含笔、本子、文件夹等学习用品", image: "https://images.unsplash.com/photo-1583484963886-cfe2bff2945f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80" },
        { id: 19, name: "校医院常备药箱", price: 40, category: "campus", shipping: "运费: 免运费", description: "校医院推荐常备药箱，包含常用药品", image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80" },
        { id: 20, name: "学校周边明信片", price: 8, category: "campus", shipping: "运费: 免运费", description: "一套10张学校风景明信片", image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80" },
        
        // 校外电商商品 (10件)
        { id: 21, name: "智能手机", price: 2999, category: "external", shipping: "运费: ¥15.00", description: "最新款智能手机，128GB存储", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80" },
        { id: 22, name: "无线蓝牙耳机", price: 399, category: "external", shipping: "运费: ¥8.00", description: "降噪蓝牙耳机，续航30小时", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80" },
        { id: 23, name: "智能手表", price: 899, category: "external", shipping: "运费: ¥10.00", description: "运动健康监测智能手表", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80" },
        { id: 24, name: "笔记本电脑背包", price: 129, category: "external", shipping: "运费: ¥10.00", description: "防水笔记本电脑背包，多功能隔层", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80" },
        { id: 25, name: "便携充电宝", price: 89, category: "external", shipping: "运费: ¥6.00", description: "20000mAh大容量快充充电宝", image: "https://images.unsplash.com/photo-1594736797933-d0d4bb78654b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80" },
        { id: 26, name: "电动牙刷", price: 199, category: "external", shipping: "运费: ¥8.00", description: "声波电动牙刷，带3个刷头", image: "https://images.unsplash.com/photo-1559599101-f09722fb4948?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80" },
        { id: 27, name: "桌面加湿器", price: 69, category: "external", shipping: "运费: ¥8.00", description: "USB桌面加湿器，静音设计", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80" },
        { id: 28, name: "机械键盘", price: 289, category: "external", shipping: "运费: ¥10.00", description: "RGB背光机械键盘，青轴", image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80" },
        { id: 29, name: "运动相机", price: 1599, category: "external", shipping: "运费: ¥15.00", description: "4K运动相机，防水防震", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80" },
        { id: 30, name: "平板电脑", price: 2499, category: "external", shipping: "运费: ¥15.00", description: "10寸平板电脑，64GB存储", image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80" }
    ];

    // 默认用户信息
    const defaultUser = {
        username: "邢填希",
        password: "5123210102005"
    };

    // 全局状态
    let currentUser = null;
    let cart = [];
    let currentFilter = "all";

    // DOM元素
    const productsContainer = document.getElementById('productsContainer');
    const cartSidebar = document.getElementById('cartSidebar');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const cartCount = document.getElementById('cartCount');
    const cartBtn = document.getElementById('cartBtn');
    const closeCart = document.getElementById('closeCart');
    const loginBtn = document.getElementById('loginBtn');
    const loginText = document.getElementById('loginText');
    const loginModal = document.getElementById('loginModal');
    const closeModal = document.getElementById('closeModal');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const switchToRegister = document.getElementById('switchToRegister');
    const switchToLogin = document.getElementById('switchToLogin');
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const feedbackForm = document.getElementById('feedbackForm');
    const totalProducts = document.getElementById('totalProducts');
    const navLinks = document.querySelectorAll('.nav-links a');

    // 初始化
    document.addEventListener('DOMContentLoaded', function() {
        displayProducts(products);
        updateCartCount();
        setupEventListeners();
        loadCartFromStorage();
        updateLoginStatus();
        
        // 设置默认分类导航
        document.querySelector('.nav-links a.active').click();
    });

    // 设置事件监听器
    function setupEventListeners() {
        // 购物车相关
        cartBtn.addEventListener('click', () => cartSidebar.classList.add('active'));
        closeCart.addEventListener('click', () => cartSidebar.classList.remove('active'));
        
        // 登录相关
        loginBtn.addEventListener('click', () => loginModal.classList.add('active'));
        closeModal.addEventListener('click', () => loginModal.classList.remove('active'));
        
        // 切换登录/注册表单
        switchToRegister.addEventListener('click', () => {
            loginForm.style.display = 'none';
            registerForm.style.display = 'block';
            document.getElementById('modalTitle').textContent = '用户注册';
        });
        
        switchToLogin.addEventListener('click', () => {
            registerForm.style.display = 'none';
            loginForm.style.display = 'block';
            document.getElementById('modalTitle').textContent = '用户登录';
        });
        
        // 表单提交
        loginForm.addEventListener('submit', handleLogin);
        registerForm.addEventListener('submit', handleRegister);
        feedbackForm.addEventListener('submit', handleFeedbackSubmit);
        
        // 搜索功能
        searchBtn.addEventListener('click', handleSearch);
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleSearch();
        });
        
        // 结算按钮
        checkoutBtn.addEventListener('click', handleCheckout);
        
        // 导航点击
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                // 更新活动状态
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
                
                // 获取分类
                const category = this.getAttribute('href').substring(1);
                currentFilter = category;
                
                // 过滤商品
                if (category === 'all') {
                    displayProducts(products);
                } else if (category === 'personal' || category === 'campus' || category === 'external' || category === 'feedback') {
                    const filteredProducts = products.filter(p => p.category === category);
                    displayProducts(filteredProducts);
                }
            });
        });
    }

    // 显示商品
    function displayProducts(productsToShow) {
        productsContainer.innerHTML = '';
        totalProducts.textContent = productsToShow.length;
        
        productsToShow.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="product-info">
                    <span class="product-category">${getCategoryName(product.category)}</span>
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="product-footer">
                        <div>
                            <div class="product-price">¥${product.price.toFixed(2)}</div>
                            <div class="product-shipping">${product.shipping}</div>
                        </div>
                        <button class="add-to-cart" data-id="${product.id}">
                            <i class="fas fa-cart-plus"></i> 加入购物车
                        </button>
                    </div>
                </div>
            `;
            
            productsContainer.appendChild(productCard);
        });
        
        // 为所有"加入购物车"按钮添加事件监听器
        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', function() {
                const productId = parseInt(this.getAttribute('data-id'));
                addToCart(productId);
            });
        });
    }

    // 获取分类名称
    function getCategoryName(category) {
        switch(category) {
            case 'personal': return '个人闲置';
            case 'campus': return '校内商品';
            case 'external': return '校外电商';
            default: return '其他';
        }
    }

    // 添加到购物车
    function addToCart(productId) {
        if (!currentUser) {
            showMessage('请先登录再添加商品到购物车', 'error');
            loginModal.classList.add('active');
            return;
        }
        
        const product = products.find(p => p.id === productId);
        if (!product) return;
        
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                ...product,
                quantity: 1
            });
        }
        
        updateCartDisplay();
        updateCartCount();
        saveCartToStorage();
        showMessage(`"${product.name}" 已添加到购物车`, 'success');
    }

    // 更新购物车显示
    function updateCartDisplay() {
        cartItems.innerHTML = '';
        
        if (cart.length === 0) {
            cartItems.innerHTML = '<p style="text-align: center; color: #888; padding: 40px 0;">购物车是空的</p>';
            cartTotal.textContent = '¥0.00';
            checkoutBtn.classList.add('disabled');
            return;
        }
        
        let total = 0;
        
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">¥${item.price.toFixed(2)} × ${item.quantity}</div>
                    <div class="cart-item-actions">
                        <div class="quantity-control">
                            <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                            <span class="quantity">${item.quantity}</span>
                            <button class="quantity-btn increase" data-id="${item.id}">+</button>
                        </div>
                        <button class="remove-item" data-id="${item.id}">删除</button>
                    </div>
                </div>
            `;
            
            cartItems.appendChild(cartItem);
        });
        
        // 更新总计
        cartTotal.textContent = `¥${total.toFixed(2)}`;
        
        // 更新结算按钮状态
        if (cart.length > 0) {
            checkoutBtn.classList.remove('disabled');
        }
        
        // 添加数量控制按钮事件
        document.querySelectorAll('.quantity-btn.increase').forEach(btn => {
            btn.addEventListener('click', function() {
                const productId = parseInt(this.getAttribute('data-id'));
                changeQuantity(productId, 1);
            });
        });
        
        document.querySelectorAll('.quantity-btn.decrease').forEach(btn => {
            btn.addEventListener('click', function() {
                const productId = parseInt(this.getAttribute('data-id'));
                changeQuantity(productId, -1);
            });
        });
        
        // 添加删除按钮事件
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', function() {
                const productId = parseInt(this.getAttribute('data-id'));
                removeFromCart(productId);
            });
        });
    }

    // 更改商品数量
    function changeQuantity(productId, delta) {
        const item = cart.find(item => item.id === productId);
        if (!item) return;
        
        item.quantity += delta;
        
        if (item.quantity <= 0) {
            cart = cart.filter(item => item.id !== productId);
        }
        
        updateCartDisplay();
        updateCartCount();
        saveCartToStorage();
    }

    // 从购物车移除商品
    function removeFromCart(productId) {
        cart = cart.filter(item => item.id !== productId);
        updateCartDisplay();
        updateCartCount();
        saveCartToStorage();
        showMessage('商品已从购物车移除', 'success');
    }

    // 更新购物车数量显示
    function updateCartCount() {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }

    // 处理登录
    function handleLogin(e) {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        
        // 检查是否是默认用户
        if (username === defaultUser.username && password === defaultUser.password) {
            currentUser = { username, password };
            updateLoginStatus();
            loginModal.classList.remove('active');
            showMessage(`欢迎回来，${username}！`, 'success');
            loginForm.reset();
        } else {
            showMessage('用户名或密码错误', 'error');
        }
    }

    // 处理注册
    function handleRegister(e) {
        e.preventDefault();
        const username = document.getElementById('regUsername').value;
        const password = document.getElementById('regPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        
        if (password !== confirmPassword) {
            showMessage('两次输入的密码不一致', 'error');
            return;
        }
        
        if (username === defaultUser.username) {
            showMessage('该用户名已存在，请选择其他用户名', 'error');
            return;
        }
        
        // 简单模拟注册成功
        currentUser = { username, password };
        updateLoginStatus();
        loginModal.classList.remove('active');
        showMessage(`注册成功，欢迎 ${username}！`, 'success');
        registerForm.reset();
        
        // 切换回登录表单
        registerForm.style.display = 'none';
        loginForm.style.display = 'block';
        document.getElementById('modalTitle').textContent = '用户登录';
    }

    // 更新登录状态显示
    function updateLoginStatus() {
        if (currentUser) {
            loginText.textContent = currentUser.username;
            loginBtn.innerHTML = `<i class="fas fa-user"></i><span>${currentUser.username}</span>`;
        } else {
            loginText.textContent = '登录/注册';
            loginBtn.innerHTML = `<i class="fas fa-user"></i><span>登录/注册</span>`;
        }
    }

    // 处理搜索
    function handleSearch() {
        const query = searchInput.value.trim().toLowerCase();
        
        if (!query) {
            // 如果没有搜索词，显示当前分类的商品
            if (currentFilter === 'all') {
                displayProducts(products);
            } else {
                const filteredProducts = products.filter(p => p.category === currentFilter);
                displayProducts(filteredProducts);
            }
            return;
        }
        
        // 根据搜索词过滤商品
        const filteredProducts = products.filter(product => 
            product.name.toLowerCase().includes(query) || 
            product.description.toLowerCase().includes(query) ||
            getCategoryName(product.category).toLowerCase().includes(query)
        );
        
        if (filteredProducts.length === 0) {
            productsContainer.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 40px 20px;">
                    <i class="fas fa-search" style="font-size: 3rem; color: #ccc; margin-bottom: 20px;"></i>
                    <h3>未找到相关商品</h3>
                    <p>没有找到与"${query}"相关的商品，请尝试其他关键词。</p>
                </div>
            `;
            totalProducts.textContent = '0';
        } else {
            displayProducts(filteredProducts);
        }
    }

    // 处理结算
    function handleCheckout() {
        if (cart.length === 0) return;
        
        if (!currentUser) {
            showMessage('请先登录再结算', 'error');
            loginModal.classList.add('active');
            return;
        }
        
        // 计算总价
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        // 模拟结算过程
        showMessage(`结算成功！总金额：¥${total.toFixed(2)}，订单已提交。`, 'success');
        
        // 清空购物车
        cart = [];
        updateCartDisplay();
        updateCartCount();
        saveCartToStorage();
        
        // 关闭购物车侧边栏
        setTimeout(() => {
            cartSidebar.classList.remove('active');
        }, 1500);
    }

    // 处理反馈提交
    function handleFeedbackSubmit(e) {
        e.preventDefault();
        const email = document.getElementById('feedbackEmail').value;
        const message = document.getElementById('feedbackMessage').value;
        
        // 简单模拟提交反馈
        console.log('反馈提交:', { email, message });
        showMessage('感谢您的反馈，我们会认真考虑您的建议！', 'success');
        feedbackForm.reset();
    }

    // 显示消息提示
    function showMessage(text, type) {
        const messageContainer = document.getElementById('messageContainer');
        const message = document.createElement('div');
        message.className = `message ${type}`;
        message.textContent = text;
        
        messageContainer.appendChild(message);
        
        // 3秒后自动移除
        setTimeout(() => {
            message.remove();
        }, 3000);
    }

    // 保存购物车到本地存储
    function saveCartToStorage() {
        if (currentUser) {
            localStorage.setItem(`cart_${currentUser.username}`, JSON.stringify(cart));
        }
    }

    // 从本地存储加载购物车
    function loadCartFromStorage() {
        if (currentUser) {
            const savedCart = localStorage.getItem(`cart_${currentUser.username}`);
            if (savedCart) {
                cart = JSON.parse(savedCart);
                updateCartDisplay();
                updateCartCount();
            }
        }
    }
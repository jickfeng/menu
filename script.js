// 奶茶菜单数据
const menuData = {
    classic: [
        {
            id: 1,
            name: "经典珍珠奶茶",
            description: "香浓奶茶配Q弹珍珠，经典口味，回味无穷",
            price: 15.00,
            image: "images/classic-milk-tea.svg",
            category: "classic"
        },
        {
            id: 2,
            name: "红豆奶茶",
            description: "香甜红豆与醇厚奶茶的完美结合",
            price: 16.00,
            image: "images/red-bean-milk-tea.svg",
            category: "classic"
        },
        {
            id: 3,
            name: "椰果奶茶",
            description: "清爽椰果搭配香浓奶茶，口感丰富",
            price: 17.00,
            image: "images/coconut-milk-tea.svg",
            category: "classic"
        },
        {
            id: 4,
            name: "布丁奶茶",
            description: "嫩滑布丁与奶茶的甜蜜邂逅",
            price: 18.00,
            image: "images/pudding-milk-tea.svg",
            category: "classic"
        }
    ],
    fruit: [
        {
            id: 5,
            name: "草莓果茶",
            description: "新鲜草莓制作，酸甜可口，果香浓郁",
            price: 20.00,
            image: "images/strawberry-tea.svg",
            category: "fruit"
        },
        {
            id: 6,
            name: "芒果果茶",
            description: "热带芒果的香甜，夏日必备",
            price: 22.00,
            image: "images/mango-tea.svg",
            category: "fruit"
        },
        {
            id: 7,
            name: "柠檬蜂蜜茶",
            description: "清新柠檬配天然蜂蜜，健康美味",
            price: 18.00,
            image: "images/lemon-honey-tea.svg",
            category: "fruit"
        },
        {
            id: 8,
            name: "葡萄果茶",
            description: "新鲜葡萄制作，果味浓郁，口感丰富",
            price: 21.00,
            image: "images/grape-tea.svg",
            category: "fruit"
        }
    ],
    special: [
        {
            id: 9,
            name: "抹茶拿铁",
            description: "日式抹茶与牛奶的完美融合，清香怡人",
            price: 25.00,
            image: "images/matcha-latte.svg",
            category: "special"
        },
        {
            id: 10,
            name: "焦糖玛奇朵",
            description: "浓郁焦糖香，层次丰富的口感体验",
            price: 28.00,
            image: "images/caramel-macchiato.svg",
            category: "special"
        },
        {
            id: 11,
            name: "芝士奶盖茶",
            description: "香浓芝士奶盖，茶香与奶香的完美平衡",
            price: 26.00,
            image: "images/cheese-tea.svg",
            category: "special"
        },
        {
            id: 12,
            name: "黑糖珍珠奶茶",
            description: "手工黑糖制作，珍珠Q弹，甜而不腻",
            price: 24.00,
            image: "images/brown-sugar-milk-tea.svg",
            category: "special"
        }
    ]
};

// 全局变量
let cart = [];
let currentCategory = 'all';

// DOM元素
const menuGrid = document.getElementById('menuGrid');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const orderModal = document.getElementById('orderModal');
const orderSummary = document.getElementById('orderSummary');
const toast = document.getElementById('toast');

// 初始化应用
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    renderMenu();
    setupEventListeners();
    updateCartDisplay();
}

// 设置事件监听器
function setupEventListeners() {
    // 分类按钮
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.dataset.category;
            filterMenuByCategory(category);
            
            // 更新按钮状态
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // 结算按钮
    checkoutBtn.addEventListener('click', function() {
        if (cart.length > 0) {
            showOrderModal();
        }
    });

    // 模态框关闭
    document.addEventListener('click', function(e) {
        if (e.target === orderModal) {
            closeOrderModal();
        }
    });
}

// 渲染菜单
function renderMenu() {
    const allItems = [...menuData.classic, ...menuData.fruit, ...menuData.special];
    const filteredItems = currentCategory === 'all' ? allItems : allItems.filter(item => item.category === currentCategory);
    
    menuGrid.innerHTML = '';
    
    filteredItems.forEach(item => {
        const menuItem = createMenuItem(item);
        menuGrid.appendChild(menuItem);
    });
}

// 创建菜单项元素
function createMenuItem(item) {
    const menuItem = document.createElement('div');
    menuItem.className = 'menu-item';
    menuItem.innerHTML = `
        <div class="menu-item-image">
            <img src="${item.image}" alt="${item.name}" style="max-width: 100%; max-height: 100%; object-fit: contain;">
        </div>
        <h3 class="menu-item-name">${item.name}</h3>
        <p class="menu-item-description">${item.description}</p>
        <div class="menu-item-price">¥${item.price.toFixed(2)}</div>
        <div class="menu-item-controls">
            <div class="quantity-controls">
                <button class="quantity-btn" onclick="changeQuantity(${item.id}, -1)">
                    <i class="fas fa-minus"></i>
                </button>
                <span class="quantity-display" id="qty-${item.id}">0</span>
                <button class="quantity-btn" onclick="changeQuantity(${item.id}, 1)">
                    <i class="fas fa-plus"></i>
                </button>
            </div>
            <button class="add-to-cart" onclick="addToCart(${item.id})">
                <i class="fas fa-cart-plus"></i>
                加入购物车
            </button>
        </div>
    `;
    
    return menuItem;
}

// 按分类筛选菜单
function filterMenuByCategory(category) {
    currentCategory = category;
    renderMenu();
}

// 改变数量
function changeQuantity(itemId, change) {
    const quantityDisplay = document.getElementById(`qty-${itemId}`);
    let currentQty = parseInt(quantityDisplay.textContent) || 0;
    let newQty = Math.max(0, currentQty + change);
    
    quantityDisplay.textContent = newQty;
    
    // 更新购物车中的数量
    const cartItem = cart.find(item => item.id === itemId);
    if (cartItem) {
        cartItem.quantity = newQty;
        if (newQty === 0) {
            removeFromCart(itemId);
        } else {
            updateCartDisplay();
        }
    }
}

// 添加到购物车
function addToCart(itemId) {
    const quantityDisplay = document.getElementById(`qty-${itemId}`);
    const quantity = parseInt(quantityDisplay.textContent) || 0;
    
    if (quantity === 0) {
        showToast('请先选择数量！');
        return;
    }
    
    const allItems = [...menuData.classic, ...menuData.fruit, ...menuData.special];
    const item = allItems.find(i => i.id === itemId);
    
    if (item) {
        const existingItem = cart.find(cartItem => cartItem.id === itemId);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({
                ...item,
                quantity: quantity
            });
        }
        
        quantityDisplay.textContent = '0';
        updateCartDisplay();
        showToast(`${item.name} 已添加到购物车！`);
    }
}

// 从购物车移除
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCartDisplay();
}

// 更新购物车显示
function updateCartDisplay() {
    // 更新购物车数量
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // 更新购物车总价
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = totalPrice.toFixed(2);
    
    // 更新结算按钮状态
    checkoutBtn.disabled = cart.length === 0;
    
    // 更新购物车内容
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>购物车是空的</p>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">¥${item.price.toFixed(2)} × ${item.quantity}</div>
                </div>
                <div class="cart-item-controls">
                    <span class="cart-item-quantity">${item.quantity}</span>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }
}

// 显示订单确认模态框
function showOrderModal() {
    // 生成订单摘要
    const orderItems = cart.map(item => `
        <div class="order-item">
            <span>${item.name} × ${item.quantity}</span>
            <span>¥${(item.price * item.quantity).toFixed(2)}</span>
        </div>
    `).join('');
    
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    orderSummary.innerHTML = `
        <h4>订单详情</h4>
        ${orderItems}
        <div class="order-total">
            总计: ¥${totalPrice.toFixed(2)}
        </div>
    `;
    
    orderModal.classList.add('show');
    orderModal.style.display = 'flex';
}

// 关闭订单确认模态框
function closeOrderModal() {
    orderModal.classList.remove('show');
    setTimeout(() => {
        orderModal.style.display = 'none';
    }, 300);
}

// 提交订单
function submitOrder() {
    const customerName = document.getElementById('customerName').value.trim();
    const customerPhone = document.getElementById('customerPhone').value.trim();
    const customerAddress = document.getElementById('customerAddress').value.trim();
    
    // 验证表单
    if (!customerName) {
        showToast('请输入您的姓名！');
        return;
    }
    
    if (!customerPhone) {
        showToast('请输入您的电话！');
        return;
    }
    
    if (!customerAddress) {
        showToast('请输入配送地址！');
        return;
    }
    
    // 验证电话号码格式
    const phoneRegex = /^1[3-9]\d{9}$/;
    if (!phoneRegex.test(customerPhone)) {
        showToast('请输入正确的手机号码！');
        return;
    }
    
    // 模拟订单提交
    const orderData = {
        customer: {
            name: customerName,
            phone: customerPhone,
            address: customerAddress
        },
        items: cart.map(item => ({
            name: item.name,
            price: item.price,
            quantity: item.quantity
        })),
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        orderTime: new Date().toLocaleString('zh-CN')
    };
    
    // 显示成功消息
    showToast('订单提交成功！我们会尽快为您制作。');
    
    // 清空购物车
    cart = [];
    updateCartDisplay();
    
    // 重置表单
    document.getElementById('customerName').value = '';
    document.getElementById('customerPhone').value = '';
    document.getElementById('customerAddress').value = '';
    
    // 关闭模态框
    closeOrderModal();
    
    // 打印订单信息到控制台（实际应用中会发送到服务器）
    console.log('订单信息:', orderData);
}

// 显示提示消息
function showToast(message) {
    const toastMessage = document.getElementById('toastMessage');
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// 滚动到菜单区域
function scrollToMenu() {
    document.getElementById('menu').scrollIntoView({
        behavior: 'smooth'
    });
}

// 键盘事件处理
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeOrderModal();
    }
});

// 页面加载完成后的初始化
window.addEventListener('load', function() {
    // 添加页面加载动画
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

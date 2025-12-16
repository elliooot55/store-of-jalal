// Translations
const translations = {
	en: {
		brand: "Store of Jalal",
		nav_home: "Home",
		nav_featured: "Featured",
		nav_shop: "Shop",
		nav_about: "About",
		nav_contact: "Contact",

		hero_overline: "Premium Collection",
		hero_title: "Natural, Fresh & Handmade",
		hero_desc: "Discover our selection of honey, olive oil and artisan cheese — crafted with care and delivered fresh to your door.",
		btn_shop: "Shop Products",
		btn_contact: "Contact Us",

		sec_categories: "Featured Categories",
		cat_honey: "Honey",
		sub_honey: "Premium Selection",
		cat_oil: "Olive Oil",
		sub_oil: "Extra Virgin",
		cat_cheese: "Cheese",
		sub_cheese: "Artisan Selection",
		cat_jam: "Strawberry Jam",
		sub_jam: "Homemade flavor",
		cat_butter: "Creamy Butter",
		sub_butter: "Rich & smooth",
		cat_tea: "Herbal Tea",
		sub_tea: "Relaxing blend",
		btn_add: "Add to cart",

		sec_top_sales: "Top Sales",
		btn_scroll: "Scroll",
		sec_prod_overview: "Product Overview",

		cart_title: "Your Cart",
		cart_total_label: "Total:",
		btn_checkout: "Checkout via WhatsApp",

		search_title: "Search Store",
		search_ph: "Search for honey, oil, cheese...",
		search_no_results: "No results found.",
		search_added: "Added!",

		footer_text: "Contact merchant via WhatsApp to complete payment.",

		cat_all: "All",
		label_sold: "Sold:",

		msg_cart_empty: "Your cart is empty.",
		msg_prompt_name: "Your name (for order):",
		msg_prompt_addr: "Delivery address or details:",
		order_header: "Order from Store of Jalal:",
		order_customer: "Customer:",
		order_address: "Address:",
		order_footer: "Please confirm payment method and arrange payment."
	},
	ar: {
		brand: "متجر جلال",
		nav_home: "الرئيسية",
		nav_featured: "متميز",
		nav_shop: "المتجر",
		nav_about: "من نحن",
		nav_contact: "اتصل بنا",

		hero_overline: "تشكيلة فاخرة",
		hero_title: "طبيعي، طازج ومصنوع يدوياً",
		hero_desc: "اكتشف تشكيلتنا من العسل، زيت الزيتون والجبن البلدي — صُنعت بعناية وتصلك طازجة.",
		btn_shop: "تصفح المنتجات",
		btn_contact: "تواصل معنا",

		sec_categories: "أصناف متميزة",
		cat_honey: "عسل",
		sub_honey: "اختيار فاخر",
		cat_oil: "زيت زيتون",
		sub_oil: "بكر ممتاز",
		cat_cheese: "جبن",
		sub_cheese: "تشكيلة بلدية",
		cat_jam: "مربى الفراولة",
		sub_jam: "نكهة منزلية",
		cat_butter: "زبدة",
		sub_butter: "غنية وناعمة",
		cat_tea: "شاي أعشاب",
		sub_tea: "مزيج مريح",
		btn_add: "أضف للسلة",

		sec_top_sales: "الأكثر مبيعاً",
		btn_scroll: "تصفح",
		sec_prod_overview: "نظرة عامة",

		cart_title: "سلة المشتريات",
		cart_total_label: "المجموع:",
		btn_checkout: "إتمام الطلب عبر واتساب",

		search_title: "البحث في المتجر",
		search_ph: "ابحث عن عسل، زيت، جبن...",
		search_no_results: "لا توجد نتائج.",
		search_added: "تمت الإضافة!",

		footer_text: "تواصل مع التاجر عبر واتساب لإتمام الدفع.",

		cat_all: "الكل",
		label_sold: "مباع:",

		msg_cart_empty: "سلتك فارغة.",
		msg_prompt_name: "اسمك (للطلب):",
		msg_prompt_addr: "عنوان التوصيل أو تفاصيل:",
		order_header: "طلب من متجر جلال:",
		order_customer: "الزبون:",
		order_address: "العنوان:",
		order_footer: "يرجى تأكيد طريقة الدفع وترتيب الاستلام."
	}
};

let currentLang = localStorage.getItem('store_lang') || 'en';

let currentCategory = 'All';
let searchTerm = '';

// Products Data with Arabic fields
const products = [
	{ id: 'honey', name: 'Honey', name_ar: 'عسل', price: 12.5, desc: 'Pure natural honey', desc_ar: 'عسل طبيعي صافي', category: 'Honey', category_ar: 'عسل', img: 'images/honey.svg', sales: 120 },
	{ id: 'oil', name: 'Olive Oil', name_ar: 'زيت زيتون', price: 8.99, desc: 'Extra virgin olive oil', desc_ar: 'زيت زيتون بكر ممتاز', category: 'Oil', category_ar: 'زيت', img: 'images/oil.svg', sales: 95 },
	{ id: 'cheese', name: 'Cheese', name_ar: 'جبن', price: 6.75, desc: 'Aged cheese', desc_ar: 'جبن معتق', category: 'Cheese', category_ar: 'جبن', img: 'images/cheese.svg', sales: 75 },
	{ id: 'jam', name: 'Strawberry Jam', name_ar: 'مربى فراولة', price: 4.5, desc: 'Sweet strawberry jam', desc_ar: 'مربى فراولة حلو', category: 'Jam', category_ar: 'مربى', img: 'images/jam.svg', sales: 40 },
	{ id: 'butter', name: 'Creamy Butter', name_ar: 'زبدة', price: 3.99, desc: 'Rich creamy butter', desc_ar: 'زبدة غنية وكريمية', category: 'Butter', category_ar: 'زبدة', img: 'images/butter.svg', sales: 30 },
	{ id: 'herbaltea', name: 'Herbal Tea', name_ar: 'شاي أعشاب', price: 5.25, desc: 'Relaxing herbal tea', desc_ar: 'شاي أعشاب مريح للأعصاب', category: 'Tea', category_ar: 'شاي', img: 'images/tea.svg', sales: 22 }
];

const merchantNumber = '1234567890';
// Load cart from localStorage or initialize empty
let cart = JSON.parse(localStorage.getItem('cart')) || {};

// Format money
function formatMoney(n) { 
	return new Intl.NumberFormat(currentLang, { 
		style: 'currency', 
		currency: 'USD' 
	}).format(n); 
}

function t(key) {
	return translations[currentLang][key] || key;
}

function getProductData(p) {
	return {
		...p,
		name: currentLang === 'ar' && p.name_ar ? p.name_ar : p.name,
		desc: currentLang === 'ar' && p.desc_ar ? p.desc_ar : p.desc,
		category: currentLang === 'ar' && p.category_ar ? p.category_ar : p.category
	};
}

function setLanguage(lang) {
	currentLang = lang;
	localStorage.setItem('store_lang', lang);

	// HTML Attributes
	document.documentElement.lang = lang;
	document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

	// Update Static Text
	document.querySelectorAll('[data-i18n]').forEach(el => {
		const key = el.dataset.i18n;
		if (translations[lang][key]) {
			// Special handling if content has child elements that need preservation?
			// For "Total: <strong...", the key "cart_total_label" is applied to the SPAN, so textContent is fine.
			el.textContent = translations[lang][key];
		}
	});

	// Special handling for placeholder
	const searchInput = document.getElementById('searchInput');
	if (searchInput) searchInput.placeholder = t('search_ph');

	// Keep language select in sync (if present)
	const languageSelect = document.getElementById('languageSelect');
	if (languageSelect) languageSelect.value = lang;

	// Toggle Button Text (without removing SVG)
	const toggleBtn = document.getElementById('langToggle');
	if (toggleBtn) {
		let labelEl = toggleBtn.querySelector('.lang-toggle-label');
		if (!labelEl) {
			labelEl = document.createElement('span');
			labelEl.className = 'lang-toggle-label';
			toggleBtn.appendChild(labelEl);
		}
		labelEl.textContent = lang === 'ar' ? 'English' : 'العربية';
	}

	// Re-render dynamic content
	renderTopSales();
	renderCategories();
	renderProducts();
	renderCart();
}

function initLanguage() {
	const languageSelect = document.getElementById('languageSelect');
	const toggleBtn = document.getElementById('langToggle');
	
	// Set initial language
	setLanguage(currentLang);
	
	// Set the selected option based on current language
	if (languageSelect) {
		languageSelect.value = currentLang;
		
		// Add event listener for language change
		languageSelect.addEventListener('change', (e) => {
			const newLang = e.target.value;
			setLanguage(newLang);
		});
	}

	if (toggleBtn) {
		toggleBtn.addEventListener('click', (e) => {
			e.preventDefault();
			setLanguage(currentLang === 'ar' ? 'en' : 'ar');
		});
	}
}

// Top sales scroll button for mobile
const scrollBtn = document.getElementById('scrollTopSales');
const topSalesList = document.getElementById('topSalesList');
if (scrollBtn && topSalesList) {
	scrollBtn.addEventListener('click', () => {
		// Detect direction based on document dir
		const direction = document.documentElement.dir === 'rtl' ? -1 : 1;
		topSalesList.scrollBy({ left: 220 * direction, behavior: 'smooth' });
	});
	function updateScrollBtn() {
		if (window.innerWidth <= 700) scrollBtn.style.display = 'block';
		else scrollBtn.style.display = 'none';
	}
	window.addEventListener('resize', updateScrollBtn);
	updateScrollBtn();
}


function renderTopSales() {
	const container = document.getElementById('topSalesList');
	if (!container) return;
	container.innerHTML = '';
	const top = [...products].sort((a, b) => b.sales - a.sales).slice(0, 3);
	top.forEach(rawP => {
		const p = getProductData(rawP);
		const el = document.createElement('div');
		el.className = 'top-sales-item';
		el.innerHTML = `
			<img src="${p.img}" alt="${p.name}" />
			<div class="info">
				<strong>${p.name}</strong>
				<div class="small">${t('label_sold')} ${p.sales}</div>
			</div>
			<button class="btn" data-id="${p.id}">${t('btn_add')}</button>
		`;
		container.appendChild(el);
	});

	container.querySelectorAll('button.btn').forEach(b => {
		b.addEventListener('click', () => addToCart(b.dataset.id));
	});
}

function renderCategories() {
	const nav = document.getElementById('categories');
	if (!nav) return;
	// Unique categories (raw)
	const rawCats = ['All', ...new Set(products.map(p => p.category))];

	nav.innerHTML = '';
	rawCats.forEach(rawCat => {
		// If rawCat is 'All', translate it. If it's a category from product, use translated version
		let displayCat = rawCat;
		if (rawCat === 'All') {
			displayCat = t('cat_all');
		} else {
			// Find a product with this raw category to get the translated category name
			const sample = products.find(p => p.category === rawCat);
			if (sample) displayCat = getProductData(sample).category;
		}

		const btn = document.createElement('button');
		btn.className = 'category-btn' + (rawCat === currentCategory ? ' active' : '');
		btn.textContent = displayCat;
		btn.addEventListener('click', () => {
			currentCategory = rawCat; // key matches raw data
			searchTerm = '';
			document.getElementById('searchInput').value = '';
			renderCategories();
			renderProducts();
		});
		nav.appendChild(btn);
	});
}

function renderProducts() {
	const container = document.getElementById('products');
	if (!container) return;
	container.innerHTML = '';

	let filteredRaw = products;

	if (currentCategory !== 'All') {
		filteredRaw = filteredRaw.filter(p => p.category === currentCategory);
	}

	let displayList = filteredRaw.map(getProductData);

	// Filter by Search Term (on displayed text)
	if (searchTerm.trim() !== '') {
		const term = searchTerm.toLowerCase();
		displayList = displayList.filter(p =>
			p.name.toLowerCase().includes(term) ||
			p.desc.toLowerCase().includes(term)
		);
	}

	if (displayList.length === 0) {
		container.innerHTML = `<p class="text-muted" style="grid-column: 1/-1; text-align: center;">${t('search_no_results')}</p>`;
		return;
	}

	displayList.forEach(p => {
		const el = document.createElement('article');
		el.className = 'product';
		el.innerHTML = `
			<img src="${p.img}" alt="${p.name}" />
			<h3>${p.name}</h3>
			<p class="desc">${p.desc}</p>
			<div class="meta">
				<div class="price">${formatMoney(p.price)}</div>
				<div class="controls">
					<input type="number" min="1" value="1" id="qty-${p.id}" class="qty" />
					<button class="btn" data-id="${p.id}">${t('btn_add')}</button>
				</div>
			</div>
		`;
		container.appendChild(el);
	});

	// wire up add buttons
	container.querySelectorAll('button.btn').forEach(b => {
		b.addEventListener('click', () => addToCart(b.dataset.id));
	});
}

function renderSearchResults(term) {
	const container = document.getElementById('searchResults');
	if (!container) return;
	container.innerHTML = '';

	if (!term.trim()) return;

	const lowerTerm = term.toLowerCase();
	// Search in translated content
	const matches = products.map(getProductData).filter(p =>
		p.name.toLowerCase().includes(lowerTerm) ||
		p.desc.toLowerCase().includes(lowerTerm)
	);

	if (matches.length === 0) {
		container.innerHTML = `<p style="grid-column: 1/-1;">${t('search_no_results')}</p>`;
		return;
	}

	matches.forEach(p => {
		const el = document.createElement('div');
		el.className = 'search-result-item';
		el.innerHTML = `
			<img src="${p.img}" alt="${p.name}">
			<h4>${p.name}</h4>
			<div class="price">${formatMoney(p.price)}</div>
			<button class="small-btn" data-id="${p.id}">${t('btn_add')}</button>
		`;
		container.appendChild(el);

		el.addEventListener('click', (e) => {
			if (e.target.tagName !== 'BUTTON') {
				document.getElementById('closeSearch').click();
				currentCategory = 'All';
				renderCategories();
				renderProducts();
				setTimeout(() => {
					// scroll to product logic (simplified)
					const prodHeaders = Array.from(document.querySelectorAll('.product h3'));
					const match = prodHeaders.find(h => h.textContent === p.name);
					if (match) match.closest('.product').scrollIntoView({ behavior: 'smooth', block: 'center' });
				}, 100);
			}
		});
	});

	container.querySelectorAll('button').forEach(b => {
		b.addEventListener('click', (e) => {
			e.stopPropagation();
			addToCart(b.dataset.id);
			b.textContent = t('search_added');
			setTimeout(() => b.textContent = t('btn_add'), 1000);
		});
	});
}

function initSearch() {
	const overlay = document.getElementById('searchOverlay');
	const input = document.getElementById('searchInput');
	const closeBtn = document.getElementById('closeSearch');
	const searchTrigger = document.querySelector('.search-btn');
	const resultsContainer = document.getElementById('searchResults');

	if (!overlay || !input || !searchTrigger) return;

	function openSearch() {
		overlay.classList.add('open');
		setTimeout(() => input.focus(), 100);
	}

	function closeSearch() {
		overlay.classList.remove('open');
		input.value = '';
		if (resultsContainer) resultsContainer.innerHTML = '';
		searchTerm = '';
		renderProducts();
	}

	searchTrigger.addEventListener('click', (e) => {
		e.preventDefault();
		openSearch();
	});
	closeBtn.addEventListener('click', closeSearch);
	window.addEventListener('keydown', (e) => {
		if (e.key === 'Escape' && overlay.classList.contains('open')) closeSearch();
	});
	input.addEventListener('input', (e) => {
		const val = e.target.value;
		renderSearchResults(val);
		searchTerm = val;
		if (searchTerm && currentCategory !== 'All') {
			currentCategory = 'All';
			renderCategories();
		}
		renderProducts();
	});
}

function addToCart(id) {
	try {
		const qtyInput = document.getElementById('qty-' + id);
		const qty = Math.max(1, parseInt(qtyInput ? qtyInput.value : '1') || 1);
		
		// Ensure product exists
		const product = products.find(p => p.id === id);
		if (!product) {
			console.error('Product not found:', id);
			return false;
		}
		
		// Update cart
		cart[id] = (cart[id] || 0) + qty;
		
		// Save to localStorage
		localStorage.setItem('cart', JSON.stringify(cart));
		
		renderCart();
		return true;
	} catch (error) {
		console.error('Error adding to cart:', error);
		return false;
	}
}

function renderCart() {
	const cartItems = document.getElementById('cartItems');
	cartItems.innerHTML = '';
	
	// Show empty cart message if no items
	if (Object.keys(cart).length === 0) {
		cartItems.innerHTML = `<div class="empty-cart">${t('msg_cart_empty')}</div>`;
		document.getElementById('cartTotal').textContent = formatMoney(0);
		document.getElementById('cartCount').textContent = '0';
		return;
	}

	let total = 0;
	let count = 0;
	Object.keys(cart).forEach(id => {
		const rawP = products.find(p => p.id === id);
		if (!rawP) return;
		const p = getProductData(rawP);

		const qty = cart[id];
		const lineTotal = qty * p.price;
		total += lineTotal;
		count += qty;

		const item = document.createElement('div');
		item.className = 'cart-item';
		item.innerHTML = `
			<div class="left">
				<strong>${p.name}</strong>
				<div class="small">${formatMoney(p.price)} x ${qty} = ${formatMoney(lineTotal)}</div>
			</div>
			<div class="right">
				<button class="small-btn" data-id="${id}" data-op="dec">-</button>
				<button class="small-btn" data-id="${id}" data-op="inc">+</button>
				<button class="small-btn danger" data-id="${id}" data-op="rm">×</button> 
			</div>
		`;
		cartItems.appendChild(item);
	});

	document.getElementById('cartTotal').textContent = formatMoney(total);
	document.getElementById('cartCount').textContent = count;

	// Wire up buttons
	document.querySelectorAll('.small-btn').forEach(btn => {
		btn.addEventListener('click', () => {
			const id = btn.dataset.id;
			const op = btn.dataset.op;
			try {
				if (op === 'inc') cart[id] = (cart[id] || 0) + 1;
				if (op === 'dec') {
					cart[id] = (cart[id] || 0) - 1;
					if (cart[id] <= 0) delete cart[id];
				}
				if (op === 'rm') delete cart[id];
				
				// Save to localStorage
				localStorage.setItem('cart', JSON.stringify(cart));
				
				renderCart();
			} catch (error) {
				console.error('Error updating cart:', error);
			}
		});
	});
}

function checkout() {
	if (Object.keys(cart).length === 0) {
		alert(t('msg_cart_empty'));
		return;
	}

	const name = window.prompt(t('msg_prompt_name'), '') || '';
	const address = window.prompt(t('msg_prompt_addr'), '') || '';

	let message = `${t('order_header')}\n`;
	let total = 0;
	Object.keys(cart).forEach(id => {
		const rawP = products.find(x => x.id === id);
		const p = getProductData(rawP);
		const qty = cart[id];
		const line = `${p.name} x ${qty} = ${formatMoney(qty * p.price)}`;
		message += `- ${line}\n`;
		total += qty * p.price;
	});
	message += `${t('cart_total_label')} ${formatMoney(total)}\n`;
	if (name) message += `${t('order_customer')} ${name}\n`;
	if (address) message += `${t('order_address')} ${address}\n`;
	message += t('order_footer');

	const url = `https://wa.me/${merchantNumber}?text=${encodeURIComponent(message)}`;
	window.open(url, '_blank');
}

document.addEventListener('DOMContentLoaded', () => {
	// Set initial language from localStorage or default to 'en'
	const savedLang = localStorage.getItem('store_lang') || 'en';
	currentLang = savedLang;
	document.documentElement.lang = currentLang;
	document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

	// Initialize language functionality
	initLanguage();
	
	// Render content
	renderTopSales();
	renderCategories();
	renderProducts();
	renderCart();
	initSearch();

	const cartEl = document.getElementById('cart');
	const cartOverlay = document.getElementById('cartOverlay');
	const cartToggle = document.getElementById('cartToggle');
	const checkoutBtn = document.getElementById('checkoutBtn');

	if (cartEl && cartOverlay && cartToggle) {
		function openCart() {
			cartEl.classList.add('open');
			cartOverlay.classList.add('open');
		}
		function closeCart() {
			cartEl.classList.remove('open');
			cartOverlay.classList.remove('open');
		}

		cartToggle.addEventListener('click', openCart);
		cartOverlay.addEventListener('click', closeCart);
		document.addEventListener('keydown', (e) => {
			if (e.key === 'Escape') closeCart();
		});
	}

	if (checkoutBtn) checkoutBtn.addEventListener('click', checkout);

	const io = new IntersectionObserver((entries) => {
		entries.forEach(ent => {
			if (ent.isIntersecting) ent.target.classList.add('in-view');
		});
	}, { threshold: 0.12 });

	document.querySelectorAll('.product, .top-sales-item, .hero, .about, .contact').forEach(el => {
		el.classList.add('reveal');
		io.observe(el);
	});

	const mobileMenuBtn = document.getElementById('mobileMenuBtn');
	const topNav = document.getElementById('topNav');
	if (mobileMenuBtn && topNav) {
		mobileMenuBtn.addEventListener('click', () => {
			topNav.classList.toggle('open');
			mobileMenuBtn.textContent = topNav.classList.contains('open') ? '✕' : '☰';
		});
		topNav.querySelectorAll('a').forEach(link => {
			link.addEventListener('click', () => {
				topNav.classList.remove('open');
				mobileMenuBtn.textContent = '☰';
			});
		});
	}

	const sections = document.querySelectorAll('section[id]');
	const navLinks = document.querySelectorAll('.top-nav a[href^="#"], .top-nav a[href^="index.html#"]');
	const scrollObserver = new IntersectionObserver((entries) => {
		entries.forEach(entry => {
			if (entry.isIntersecting) {
				const id = entry.target.getAttribute('id');
				navLinks.forEach(link => {
					if (link.getAttribute('href').endsWith('#' + id)) {
						link.classList.add('active');
					} else {
						link.classList.remove('active');
					}
				});
			}
		});
	}, { threshold: 0.3, rootMargin: "-80px 0px -50% 0px" });
	sections.forEach(section => scrollObserver.observe(section));
});

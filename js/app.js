/* =========================================================
   Configuración
   ========================================================= */
// Cambia el número por tu WhatsApp con código de país y solo dígitos.
// Ejemplo México: 525512345678
const WHATSAPP_NUMBER = '2212997659';
const INSTAGRAM_URL = 'https://www.instagram.com/juti_exclusive/';

// Contraseña inicial del panel. En un sitio estático solo funciona como acceso visual.
const ADMIN_PASSWORD = 'jutiadmin';

const STORAGE_KEYS = {
  products: 'juti_catalog_products_v1',
  categories: 'juti_catalog_categories_v1',
};

const INITIAL_CATEGORIES = [
  'Tazas Espejo',
  'Tazas Mágicas',
  'Tazas con Cuchara',
  'Tazas Asa Corazón',
  'Tazas Básicas',
  'Tazas Silicón',
  'Playeras',
];

const INITIAL_PRODUCTS = [
  {
    id: 'juti-01',
    name: 'Taza Espejo (Plata y Dorada)',
    price: 85,
    category: 'Tazas Espejo',
    description: 'Taza de cerámica acabado tipo espejo de 11 oz de un solo color.',
    colors: ['Dorado', 'Plata'],
  },
  {
    id: 'juti-02',
    name: 'Taza Mágica con Asa de Corazón',
    price: 80,
    category: 'Tazas Mágicas',
    description: 'Taza de cerámica mágica con asa de corazón de 11 oz.',
    colors: ['Negro', 'Rojo', 'Marino'],
  },
  {
    id: 'juti-03',
    name: 'Taza Asa Corazón Interior Color',
    price: 80,
    category: 'Tazas Asa Corazón',
    description: 'Taza de cerámica con interior y asa en forma de corazón de color, 11 oz.',
    colors: ['Rojo', 'Azul Cielo', 'Rosa', 'Negro', 'Verde Limón'],
  },
  {
    id: 'juti-04',
    name: 'Taza Blanca Asa de Corazón 11 oz',
    price: 55,
    category: 'Tazas Asa Corazón',
    description: 'Taza blanca normal de 11 oz con asa en forma de corazón.',
    colors: ['Blanco'],
  },
  {
    id: 'juti-05',
    name: 'Taza Recta con Cuchara',
    price: 100,
    category: 'Tazas con Cuchara',
    description: 'Taza de cerámica con asa e interior de color con cuchara recta de 11 oz.',
    colors: ['Rojo', 'Amarillo', 'Rosa', 'Verde Limón', 'Negro'],
  },
  {
    id: 'juti-06',
    name: 'Taza Cuchara Semi Cónica',
    price: 95,
    category: 'Tazas con Cuchara',
    description: 'Taza de cerámica semi cónica de 11 oz con cuchara, asa e interior de color para sublimar.',
    colors: [
      'Rojo', 'Naranja', 'Rosa', 'Verde Limón', 'Verde Bandera',
      'Azul Cielo', 'Azul Cobalto', 'Negro', 'Café', 'Amarillo',
    ],
  },
  {
    id: 'juti-07',
    name: 'Taza Espejo Metálica',
    price: 90,
    category: 'Tazas Espejo',
    description: 'Taza acabado espejo metálico de 11 oz.',
    colors: ['Oro Rosado', 'Azul', 'Rosa'],
  },
  {
    id: 'juti-08',
    name: 'Taza Silicón',
    price: 105,
    category: 'Tazas Silicón',
    description: 'Taza de cerámica blanca asa de corazón con tapa y base de silicón.',
    colors: ['Turquesa', 'Rosa', 'Negro', 'Rojo'],
  },
  {
    id: 'juti-09',
    name: 'Taza Blanca 11 oz',
    price: 50,
    category: 'Tazas Básicas',
    description: 'Taza blanca normal de 11 oz para sublimación personalizada.',
    colors: ['Blanco'],
  },
  {
    id: 'juti-10',
    name: 'Taza Espejo Combinada',
    price: 85,
    category: 'Tazas Espejo',
    description: 'Taza de cerámica acabado tipo espejo de 11 oz combinada (degradado).',
    colors: ['Plata/Rosa', 'Plata/Oro', 'Plata/Verde', 'Plata/Rojo'],
  },
];

const COLOR_MAP = {
  Dorado: '#d4a42d',
  Oro: '#d5a51e',
  Plata: '#b9becb',
  Negro: '#25232b',
  Rojo: '#df3c4c',
  Marino: '#243a69',
  'Azul Cielo': '#82c8ef',
  Azul: '#4285cc',
  'Azul Cobalto': '#2850a3',
  Rosa: '#eb87b8',
  'Oro Rosado': '#ce8b85',
  'Verde Limón': '#a9c936',
  'Verde Bandera': '#159447',
  Naranja: '#ef8c32',
  Café: '#77513b',
  Amarillo: '#efc737',
  Blanco: '#f9f9fb',
  Turquesa: '#38bdb4',
};

/* =========================================================
   Estado de la aplicación
   ========================================================= */
let products = loadProducts();
let categories = loadCategories();
let activeCategory = 'Todos';
let searchQuery = '';
let selectedProduct = null;
let toastTimer;
let editingColorImages = {};
let selectedPhotoIndex = 0;

const $ = (selector) => document.querySelector(selector);

/* =========================================================
   Utilidades y persistencia
   ========================================================= */
function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);
}

function loadProducts() {
  try {
    const savedProducts = JSON.parse(localStorage.getItem(STORAGE_KEYS.products));
    return Array.isArray(savedProducts) ? savedProducts : structuredClone(INITIAL_PRODUCTS);
  } catch {
    return structuredClone(INITIAL_PRODUCTS);
  }
}

function loadCategories() {
  try {
    const savedCategories = JSON.parse(localStorage.getItem(STORAGE_KEYS.categories));
    return Array.isArray(savedCategories)
      ? [...new Set([...INITIAL_CATEGORIES, ...savedCategories])]
      : [...INITIAL_CATEGORIES];
  } catch {
    return [...INITIAL_CATEGORIES];
  }
}

function saveCatalog() {
  try {
    localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
    localStorage.setItem(STORAGE_KEYS.categories, JSON.stringify(categories));
    return true;
  } catch {
    showToast('No hay espacio suficiente. Usa imágenes más ligeras o URLs.');
    return false;
  }
}

function formatPrice(value) {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
  }).format(Number(value) || 0);
}

function normalizeText(value) {
  return String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function getSwatchColor(color) {
  const primaryColor = String(color).split('/')[0].trim();
  const matchingColor = Object.keys(COLOR_MAP)
    .find((key) => normalizeText(key) === normalizeText(color)
      || normalizeText(key) === normalizeText(primaryColor));

  if (matchingColor) return COLOR_MAP[matchingColor];
  if (normalizeText(color).includes('rosa')) return '#e879b9';
  if (normalizeText(color).includes('verde')) return '#52a66a';
  if (normalizeText(color).includes('azul')) return '#4b83d1';
  return '#c084fc';
}

/* =========================================================
   Catálogo público
   ========================================================= */
function renderFilters() {
  const filterCategories = ['Todos', ...categories];
  $('#filters').innerHTML = filterCategories.map((category) => `
    <button class="chip ${category === activeCategory ? 'active' : ''}"
      data-category="${escapeHtml(category)}">
      ${escapeHtml(category)}
    </button>
  `).join('');

  $('#filters').querySelectorAll('[data-category]').forEach((button) => {
    button.addEventListener('click', () => {
      activeCategory = button.dataset.category;
      renderFilters();
      renderProducts();
    });
  });
}

function renderProductArt(product, selectedColor = null) {
  const images = getProductImages(product, selectedColor);
  const image = images[0];

  if (image) {
    return `<img src="${escapeHtml(image)}" alt="${escapeHtml(product.name)}${selectedColor ? ` en color ${escapeHtml(selectedColor)}` : ''}" loading="lazy">`;
  }

  const productName = normalizeText(product.name);
  let tone = '';

  if (productName.includes('espejo') || productName.includes('dorada')) tone = 'gold';
  else if (productName.includes('magica')) tone = 'dark';
  else if (productName.includes('silicon')) tone = 'pink';
  else if (productName.includes('cuchara')) tone = 'blue';

  const colorClass = selectedColor ? ' colorized' : '';
  const colorStyle = selectedColor ? ` style="--cup-color:${getSwatchColor(selectedColor)}"` : '';
  return `<span class="cup ${tone}${colorClass}"${colorStyle} aria-hidden="true"></span>`;
}

function normalizeColorImages(images) {
  if (Array.isArray(images)) return images.filter(Boolean);
  return images ? [images] : [];
}

function getProductImages(product, color = null) {
  if (color) {
    const colorImages = normalizeColorImages(product.colorImages?.[color]);
    if (colorImages.length) return colorImages;
  }

  if (product.image) return [product.image];
  return Object.values(product.colorImages || {}).flatMap(normalizeColorImages);
}

function renderProductDetailArt(product, color, photoIndex = 0) {
  const images = getProductImages(product, color);
  if (images.length === 0) {
    return `<div class="detail-photo-stage">${renderProductArt(product, color)}</div>`;
  }

  const currentIndex = Math.min(photoIndex, images.length - 1);
  return `
    <div class="detail-photo-stage">
      <img src="${escapeHtml(images[currentIndex])}"
        alt="${escapeHtml(product.name)} en color ${escapeHtml(color)}"
        data-detail-photo>
      ${images.length > 1 ? `
        <button class="photo-nav photo-nav-prev" type="button" data-photo-step="-1" aria-label="Foto anterior">‹</button>
        <button class="photo-nav photo-nav-next" type="button" data-photo-step="1" aria-label="Foto siguiente">›</button>
        <span class="photo-count">${currentIndex + 1} / ${images.length}</span>
      ` : ''}
    </div>
    ${images.length > 1 ? `
      <div class="detail-photo-thumbs" aria-label="Fotos del color ${escapeHtml(color)}">
        ${images.map((image, index) => `
          <button class="photo-thumb ${index === currentIndex ? 'active' : ''}"
            type="button" data-photo-index="${index}" aria-label="Ver foto ${index + 1}">
            <img src="${escapeHtml(image)}" alt="">
          </button>
        `).join('')}
      </div>
    ` : ''}
  `;
}

function getVisibleProducts() {
  return products.filter((product) => {
    const matchesCategory = activeCategory === 'Todos' || product.category === activeCategory;
    const searchableText = `${product.name} ${product.description} ${product.category}`.toLowerCase();
    const matchesSearch = searchableText.includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });
}

function renderProducts() {
  const visibleProducts = getVisibleProducts();
  const productCount = visibleProducts.length;
  $('#resultCount').textContent = `${productCount} ${productCount === 1 ? 'producto' : 'productos'}`;

  if (productCount === 0) {
    const isEmptyPlayeras = activeCategory === 'Playeras'
      && !searchQuery
      && !products.some((product) => product.category === 'Playeras');
    $('#productGrid').innerHTML = `
      <div class="empty">
        <strong>${isEmptyPlayeras ? 'Playeras y sudaderas JUTI' : 'No encontramos productos'}</strong>
        ${isEmptyPlayeras
          ? `Diseños originales desde Puebla. Consulta los modelos disponibles en Instagram.<br><a class="empty-link" href="${INSTAGRAM_URL}" target="_blank" rel="noopener">Ver ropa en Instagram ↗</a>`
          : 'Prueba con otra búsqueda o categoría.'}
      </div>
    `;
    return;
  }

  $('#productGrid').innerHTML = visibleProducts.map((product) => `
    <article class="card" tabindex="0" data-product-id="${escapeHtml(product.id)}">
      <div class="product-art">
        ${renderProductArt(product)}
        <span class="art-label">${escapeHtml(product.category)}</span>
      </div>
      <div class="card-body">
        <div class="category">JUTI · ${escapeHtml(product.category)}</div>
        <h3>${escapeHtml(product.name)}</h3>
        <div class="desc">${escapeHtml(product.description)}</div>
        <div class="card-bottom">
          <div class="price"><small>$</small>${Number(product.price).toFixed(2)}</div>
          <div class="swatches" aria-label="${escapeHtml((product.colors || []).join(', '))}">
            ${(product.colors || []).slice(0, 4).map((color) => `
            <i class="swatch" title="${escapeHtml(color)}"
                data-swatch-color="${escapeHtml(color)}"></i>
            `).join('')}
            ${(product.colors || []).length > 4
              ? `<span class="more-swatch">+${product.colors.length - 4}</span>`
              : ''}
          </div>
        </div>
      </div>
    </article>
  `).join('');

  $('#productGrid').querySelectorAll('[data-swatch-color]').forEach((swatch) => {
    swatch.style.backgroundColor = getSwatchColor(swatch.dataset.swatchColor);
  });

  $('#productGrid').querySelectorAll('[data-product-id]').forEach((card) => {
    card.addEventListener('click', () => openProduct(card.dataset.productId));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openProduct(card.dataset.productId);
      }
    });
  });
}

/* =========================================================
   Detalle de producto y pedido por WhatsApp
   ========================================================= */
function openProduct(productId) {
  selectedProduct = products.find((product) => product.id === productId);
  if (!selectedProduct) return;

  selectedPhotoIndex = 0;
  const colors = selectedProduct.colors?.length ? selectedProduct.colors : ['Sin color'];
  $('#detailContent').innerHTML = `
    <div class="detail-art">${renderProductDetailArt(selectedProduct, colors[0])}</div>
    <div class="detail-content">
      <div class="category">${escapeHtml(selectedProduct.category)}</div>
      <h2>${escapeHtml(selectedProduct.name)}</h2>
      <p>${escapeHtml(selectedProduct.description)}</p>
      <div class="detail-price">${formatPrice(selectedProduct.price)}</div>
      <span class="label">Elige un color</span>
      <div class="color-options">
        ${colors.map((color, index) => `
          <button class="color-opt ${index === 0 ? 'selected' : ''}"
            data-color="${escapeHtml(color)}">${escapeHtml(color)}</button>
        `).join('')}
      </div>
      <a class="whatsapp" href="#" id="orderLink" target="_blank" rel="noopener">
        Pedir por WhatsApp&nbsp; ↗
      </a>
    </div>
  `;

  $('#detailContent').querySelectorAll('.color-opt').forEach((button) => {
    button.addEventListener('click', () => {
      $('#detailContent').querySelectorAll('.color-opt')
        .forEach((option) => option.classList.remove('selected'));
      button.classList.add('selected');
      selectedPhotoIndex = 0;
      renderSelectedProductPhotos(button.dataset.color);
      updateWhatsAppLink();
    });
  });

  bindDetailPhotoEvents();
  updateWhatsAppLink();
  $('#productModal').classList.add('show');
  document.body.style.overflow = 'hidden';
}

function renderSelectedProductPhotos(color) {
  $('#detailContent .detail-art').innerHTML = renderProductDetailArt(
    selectedProduct,
    color,
    selectedPhotoIndex,
  );
  bindDetailPhotoEvents();
}

function bindDetailPhotoEvents() {
  const selectedColor = $('#detailContent .color-opt.selected')?.dataset.color;
  const images = getProductImages(selectedProduct, selectedColor);

  $('#detailContent').querySelectorAll('[data-photo-step]').forEach((button) => {
    button.addEventListener('click', () => {
      selectedPhotoIndex = (selectedPhotoIndex + Number(button.dataset.photoStep) + images.length) % images.length;
      renderSelectedProductPhotos(selectedColor);
    });
  });

  $('#detailContent').querySelectorAll('[data-photo-index]').forEach((button) => {
    button.addEventListener('click', () => {
      selectedPhotoIndex = Number(button.dataset.photoIndex);
      renderSelectedProductPhotos(selectedColor);
    });
  });
}

function updateWhatsAppLink() {
  const selectedColor = $('#detailContent .color-opt.selected')?.dataset.color || 'Sin especificar';
  const message = `Hola, quiero pedir: ${selectedProduct.name}. Color: ${selectedColor}. Precio: ${formatPrice(selectedProduct.price)}.`;
  $('#orderLink').href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function closeProductModal() {
  $('#productModal').classList.remove('show');
  document.body.style.overflow = '';
}

/* =========================================================
   Panel de administración
   ========================================================= */
function refreshAdminPanel() {
  $('#pCategory').innerHTML = categories.map((category) => `
    <option>${escapeHtml(category)}</option>
  `).join('');
  $('#categoryTags').innerHTML = categories.map((category) => `
    <span class="cat-tag">${escapeHtml(category)}</span>
  `).join('');
  $('#adminCount').textContent = `(${products.length})`;

  if (products.length === 0) {
    $('#adminList').innerHTML = '<p class="admin-empty">Aún no hay productos.</p>';
    return;
  }

  $('#adminList').innerHTML = products.map((product) => `
    <div class="admin-row">
      <div class="admin-thumb">
        ${product.image
          ? `<img src="${escapeHtml(product.image)}" alt="">`
          : '<span class="mini-cup" aria-hidden="true"></span>'}
      </div>
      <div class="admin-row-info">
        <strong>${escapeHtml(product.name)}</strong>
        <small>${escapeHtml(product.category)} · ${formatPrice(product.price)}</small>
      </div>
      <div class="row-actions">
        <button class="secondary" data-edit-product="${escapeHtml(product.id)}">Editar</button>
        <button class="danger" data-delete-product="${escapeHtml(product.id)}">Borrar</button>
      </div>
    </div>
  `).join('');

  $('#adminList').querySelectorAll('[data-edit-product]').forEach((button) => {
    button.addEventListener('click', () => editProduct(button.dataset.editProduct));
  });
  $('#adminList').querySelectorAll('[data-delete-product]').forEach((button) => {
    button.addEventListener('click', () => deleteProduct(button.dataset.deleteProduct));
  });
}

function renderColorImageFields(imageMap = editingColorImages) {
  const colors = [...new Set(
    $('#pColors').value.split(',').map((color) => color.trim()).filter(Boolean),
  )];

  if (colors.length === 0) {
    $('#colorImageFields').innerHTML = '<p class="color-image-help">Primero escribe los colores disponibles separados por comas.</p>';
    return;
  }

  $('#colorImageFields').innerHTML = colors.map((color) => {
    const savedImages = normalizeColorImages(imageMap[color]);
    const savedUrls = savedImages.filter((image) => !image.startsWith('data:'));
    const status = savedImages.length
      ? `${savedImages.length} ${savedImages.length === 1 ? 'foto guardada' : 'fotos guardadas'} para este color.`
      : 'Sin fotos asignadas.';

    return `
      <div class="color-image-row" data-color="${escapeHtml(color)}">
        <strong>${escapeHtml(color)}</strong>
        <textarea class="color-image-urls" rows="2"
          aria-label="URLs de imagen para ${escapeHtml(color)}"
          placeholder="Pega una URL por línea">${escapeHtml(savedUrls.join('\n'))}</textarea>
        <input class="color-image-file" type="file" accept="image/*" multiple
          aria-label="Subir imagen para ${escapeHtml(color)}">
        <span class="color-image-status">${status}</span>
        <button class="secondary color-image-remove" type="button" data-remove-color-image>Quitar fotos</button>
      </div>
    `;
  }).join('');
}

function editProduct(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  editingColorImages = { ...(product.colorImages || {}) };
  $('#editId').value = product.id;
  $('#pName').value = product.name;
  $('#pPrice').value = product.price;
  $('#pCategory').value = product.category;
  $('#pDescription').value = product.description;
  $('#pColors').value = (product.colors || []).join(', ');
  renderColorImageFields(editingColorImages);
  $('#colorPhotoSettings').open = Object.keys(editingColorImages).length > 0;
  $('#pImageUrl').value = product.image?.startsWith('data:') ? '' : (product.image || '');
  $('#pImageFile').value = '';
  $('#formTitle').textContent = 'Editar producto';
  $('#saveProduct').textContent = 'Guardar cambios';
  $('#cancelEdit').hidden = false;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetProductForm() {
  $('#productForm').reset();
  editingColorImages = {};
  $('#colorImageFields').innerHTML = '';
  $('#colorPhotoSettings').open = false;
  $('#editId').value = '';
  $('#formTitle').textContent = 'Agregar producto';
  $('#saveProduct').textContent = 'Guardar producto';
  $('#cancelEdit').hidden = true;
}

function deleteProduct(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product || !confirm(`¿Eliminar “${product.name}” del catálogo?`)) return;

  products = products.filter((item) => item.id !== productId);
  saveCatalog();
  renderProducts();
  refreshAdminPanel();
  showToast('Producto eliminado');
}

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

function handleProductFormSubmit(event) {
  event.preventDefault();
  saveProductFromForm();
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function readImageFile(file) {
  if (typeof createImageBitmap !== 'function') return readFileAsDataUrl(file);

  try {
    const bitmap = await createImageBitmap(file);
    const maxDimension = 1200;
    const scale = Math.min(1, maxDimension / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));

    const context = canvas.getContext('2d');
    context.fillStyle = '#fff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close?.();

    const optimizedImage = await new Promise((resolve) => {
      canvas.toBlob(resolve, 'image/jpeg', 0.78);
    });
    if (optimizedImage) return readFileAsDataUrl(optimizedImage);
  } catch {
    // Si el navegador no puede optimizarla, se conserva el archivo original.
  }

  return readFileAsDataUrl(file);
}

async function saveProductFromForm() {
  const mainImageFile = $('#pImageFile').files[0];
  const mainImageUrl = $('#pImageUrl').value.trim();
  const maxImageSize = 12 * 1024 * 1024;

  if (mainImageFile?.size > maxImageSize) {
    showToast('La imagen principal debe pesar menos de 12 MB');
    return;
  }

  try {
    const colorImages = {};
    const colorRows = [...$('#colorImageFields').querySelectorAll('.color-image-row')];
    let totalColorFileSize = 0;

    for (const row of colorRows) {
      const color = row.dataset.color;
      const colorFiles = [...row.querySelector('.color-image-file').files];
      const colorUrls = row.querySelector('.color-image-urls').value
        .split(/[\n,]+/)
        .map((url) => url.trim())
        .filter(Boolean);

      if (colorFiles.some((file) => file.size > maxImageSize)) {
        showToast(`Cada imagen de ${color} debe pesar menos de 12 MB`);
        return;
      }

      totalColorFileSize += colorFiles.reduce((total, file) => total + file.size, 0);
      if (totalColorFileSize > 20 * 1024 * 1024) {
        showToast('Las fotos seleccionadas no deben superar 20 MB en total');
        return;
      }

      const existingImages = normalizeColorImages(editingColorImages[color]);
      const preservedUploads = existingImages.filter((image) => image.startsWith('data:'));
      const uploadedImages = await Promise.all(colorFiles.map(readImageFile));
      const images = [...new Set([...preservedUploads, ...colorUrls, ...uploadedImages])];
      if (images.length) colorImages[color] = images;
    }

    const mainImage = mainImageFile
      ? await readImageFile(mainImageFile)
      : mainImageUrl;
    const productId = $('#editId').value
      || `p-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const previousProduct = products.find((product) => product.id === productId);
    const product = {
      id: productId,
      name: $('#pName').value.trim(),
      price: Number($('#pPrice').value),
      category: $('#pCategory').value,
      description: $('#pDescription').value.trim(),
      colors: $('#pColors').value.split(',').map((color) => color.trim()).filter(Boolean),
      image: mainImage || previousProduct?.image || '',
      colorImages,
    };

    const existingIndex = products.findIndex((item) => item.id === productId);
    const previousProducts = products;
    const previousCategories = categories;
    products = existingIndex >= 0
      ? products.map((item) => (item.id === productId ? product : item))
      : [product, ...products];
    if (!categories.includes(product.category)) categories = [...categories, product.category];

    if (!saveCatalog()) {
      products = previousProducts;
      categories = previousCategories;
      return;
    }

    renderFilters();
    renderProducts();
    refreshAdminPanel();
    resetProductForm();
    showToast(existingIndex >= 0 ? 'Producto actualizado' : 'Producto agregado');
  } catch {
    showToast('No se pudieron guardar las imágenes del producto');
  }
}

function addCategory() {
  const category = $('#newCategory').value.trim();
  if (!category) return;

  if (categories.some((item) => normalizeText(item) === normalizeText(category))) {
    showToast('Esa categoría ya existe');
    return;
  }

  categories.push(category);
  saveCatalog();
  $('#newCategory').value = '';
  renderFilters();
  renderProducts();
  refreshAdminPanel();
  showToast('Categoría creada');
}

/* =========================================================
   Navegación y eventos
   ========================================================= */
function updateRoute() {
  const isAdminRoute = window.location.hash === '#admin';
  $('#storeView').classList.toggle('hidden', isAdminRoute);
  $('#adminView').classList.toggle('active', isAdminRoute);

  if (isAdminRoute) {
    $('#loginOverlay').classList.add('show');
    setTimeout(() => $('#adminPassword').focus(), 80);
  } else {
    $('#loginOverlay').classList.remove('show');
  }
}

function handleAdminLogin(event) {
  event.preventDefault();

  if ($('#adminPassword').value !== ADMIN_PASSWORD) {
    $('#loginError').textContent = 'Contraseña incorrecta. Intenta de nuevo.';
    return;
  }

  $('#loginOverlay').classList.remove('show');
  $('#loginError').textContent = '';
  $('#adminPassword').value = '';
  refreshAdminPanel();
}

function bindEvents() {
  $('#searchInput').addEventListener('input', (event) => {
    searchQuery = event.target.value.trim();
    renderProducts();
  });

  $('#closeModal').addEventListener('click', closeProductModal);
  $('#productModal').addEventListener('click', (event) => {
    if (event.target === $('#productModal')) closeProductModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeProductModal();
  });

  $('#adminLink').addEventListener('click', (event) => {
    event.preventDefault();
    window.location.hash = 'admin';
  });
  $('#backStore').addEventListener('click', () => {
    window.location.hash = '';
    updateRoute();
  });
  window.addEventListener('hashchange', updateRoute);
  $('#cancelLogin').addEventListener('click', () => {
    window.location.hash = '';
    updateRoute();
  });
  $('#loginForm').addEventListener('submit', handleAdminLogin);

  $('#addCategory').addEventListener('click', addCategory);
  $('#newCategory').addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      addCategory();
    }
  });

  $('#productForm').addEventListener('submit', handleProductFormSubmit);
  $('#cancelEdit').addEventListener('click', resetProductForm);
  $('#pColors').addEventListener('change', () => renderColorImageFields(editingColorImages));
  $('#colorImageFields').addEventListener('click', (event) => {
    const removeButton = event.target.closest('[data-remove-color-image]');
    if (!removeButton) return;

    const row = removeButton.closest('.color-image-row');
    delete editingColorImages[row.dataset.color];
    row.querySelector('.color-image-urls').value = '';
    row.querySelector('.color-image-file').value = '';
    row.querySelector('.color-image-status').textContent = 'Sin fotos asignadas.';
  });
  $('#colorImageFields').addEventListener('change', (event) => {
    if (!event.target.matches('.color-image-file')) return;

    const row = event.target.closest('.color-image-row');
    const selectedCount = event.target.files.length;
    const savedCount = normalizeColorImages(editingColorImages[row.dataset.color]).length;
    const totalCount = selectedCount + savedCount;
    row.querySelector('.color-image-status').textContent = totalCount
      ? `${totalCount} ${totalCount === 1 ? 'foto lista' : 'fotos listas'} para este color.`
      : 'Sin fotos asignadas.';
  });
}

function initializeCatalog() {
  $('#year').textContent = new Date().getFullYear();
  bindEvents();
  renderFilters();
  renderProducts();
  updateRoute();
}

initializeCatalog();

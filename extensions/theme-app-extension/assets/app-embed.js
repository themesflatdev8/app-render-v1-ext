(async () => {
  const shop = Shopify.shop; // Hoặc lấy shop từ session
  const sectionId = 'hello-section';
  const token = '';

  const resp = await fetch(`https://${shop}/admin/api/2025-07/metafields.json?namespace=app_blocks&key=${sectionId}`, {
    headers: { 'X-Shopify-Access-Token': token }
  });
  const data = await resp.json();
  const html = data.metafields?.[0]?.value?.html;
  if (html) {
    const container = document.querySelector('main') || document.body;
    const div = document.createElement('div');
    div.innerHTML = html;
    container.prepend(div);
  }
})();

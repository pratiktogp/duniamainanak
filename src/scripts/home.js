/**
 * Controller halaman Beranda (digunakan oleh root index.html dan src/pages/home.html).
 */

import { APP_CONFIG } from '../config/app-config.js';
import { loadCatalogData } from '../services/catalog-service.js';
import { buildCatalogUrl } from '../services/url-service.js';
import { renderNavbar } from '../components/navbar.js';
import { renderHeroSection } from '../components/hero-section.js';
import { renderProductGrid } from '../components/product-card.js';
import { renderEmptyState } from '../components/empty-state.js';
import {
  renderArticlesSection,
  renderBanners,
  renderErrorNotice,
  renderTaxonomyPreview,
} from '../components/section-states.js';
import { renderFooter } from '../components/footer.js';

export async function initHomePage() {
  const headerEl = document.getElementById('site-header');
  const heroEl = document.getElementById('hero-section');
  const errorEl = document.getElementById('api-error-slot');
  const bannerEl = document.getElementById('home-banner-slot');
  const featuredContainer = document.getElementById('featured-products-slot');
  const taxonomyContainer = document.getElementById('taxonomy-preview-slot');
  const articlesContainer = document.getElementById('articles-preview-slot');
  const footerEl = document.getElementById('site-footer');
  const allCatalogLink = document.getElementById('home-view-all-catalog');

  const store = await loadCatalogData();

  renderNavbar(headerEl, {
    activePage: 'home',
    siteName: store.settings.site_name,
  });

  renderHeroSection(heroEl, {
    settings: store.settings,
    ageGroups: store.ageGroups,
  });

  renderErrorNotice(errorEl, store.error);
  renderBanners(bannerEl, store.banners);

  if (allCatalogLink) {
    allCatalogLink.href = buildCatalogUrl();
  }

  const featuredProducts = store.products
    .filter((p) => p.is_featured)
    .concat(store.products.filter((p) => !p.is_featured))
    .slice(0, APP_CONFIG.FEATURED_PRODUCTS_LIMIT);

  if (featuredContainer) {
    if (featuredProducts.length > 0) {
      featuredContainer.className = 'product-grid';
      renderProductGrid(featuredContainer, featuredProducts);
    } else {
      featuredContainer.className = '';
      renderEmptyState(featuredContainer, {
        variant: 'catalog-ready',
        connectionStatus: store.connectionStatus,
        showCatalogAction: true,
      });
    }
  }

  renderTaxonomyPreview(taxonomyContainer, store.categories, store.skills);
  renderArticlesSection(
    articlesContainer,
    store.articles.slice(0, APP_CONFIG.HOME_ARTICLES_LIMIT)
  );

  renderFooter(footerEl, { settings: store.settings });
}

if (document.body?.dataset?.autoInit === 'home') {
  initHomePage();
}

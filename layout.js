const header = `
  <header class="site-header">
    <a class="brand" href="index.html" aria-label="Worknest — trang chủ">
      <span class="brand-mark"><img src="image/icons/worknest-logo.png" alt=""></span>
      <span class="brand-copy"><strong>Worknest</strong><small>Find your place. Build your future.</small></span>
    </a>
    <nav class="main-nav" aria-label="Điều hướng chính">
      <a class="nav-link" data-page="home" href="index.html"><span class="nav-symbol">⌂</span>Trang chủ</a>
      <a class="nav-link" data-page="jobs" href="find-jobs.html"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.4"/><path d="m16 16 4.5 4.5"/></svg>Tìm việc</a>
      <a class="nav-link" data-page="categories" href="categories.html"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/></svg>Ngành nghề</a>
      <a class="nav-link" data-page="companies" href="companies.html"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V8l8-4v16M12 10h8v10M2.5 20h19"/><path d="M7.5 9.5h1M7.5 13h1M7.5 16.5h1M15.5 13h1M15.5 16.5h1"/></svg>Doanh nghiệp</a>
      <a class="nav-link" data-page="guides" href="career-advice.html"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5c3-.9 5.6-.5 8 1.2v13c-2.4-1.7-5-2.1-8-1.2zM20 5.5c-3-.9-5.6-.5-8 1.2v13c2.4-1.7 5-2.1 8-1.2z"/></svg>Cẩm nang</a>
      <a class="nav-link nav-extra" data-page="about" href="about-us.html"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.7 9a2.4 2.4 0 1 1 4.4 1.3c-.8 1-2.1 1.2-2.1 2.8M12 17h.01"/></svg>Giới thiệu</a>
      <a class="nav-link nav-extra" data-page="contact" href="contact.html"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>Liên hệ</a>
    </nav>
    <button class="mobile-menu-toggle" type="button" aria-label="Mở menu" aria-expanded="false"><span></span><span></span><span></span></button>
    <div class="header-actions">
      <a class="notification" href="my-applications.html" aria-label="Đơn ứng tuyển"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></svg></a>
      <a class="button button-quiet" href="account.html?mode=login">Đăng nhập</a>
      <a class="button button-primary button-small" href="account.html?mode=register">Đăng ký <span aria-hidden="true">↗</span></a>
    </div>
  </header>`;

const footer = `
  <footer class="site-footer">
    <div class="footer-main section-wrap">
      <a class="brand footer-brand" href="index.html"><span class="brand-mark"><img src="image/icons/worknest-logo.png" alt=""></span><span class="brand-copy"><strong>Worknest</strong><small>Find your place. Build your future.</small></span></a>
      <p class="footer-note">Worknest — nơi tìm thấy<br>công việc dành cho bạn.</p>
      <div class="footer-links"><a href="about-us.html">Về chúng tôi</a><a href="career-advice.html">Cẩm nang nghề nghiệp</a><a href="contact.html">Liên hệ</a><a href="my-applications.html">Đơn ứng tuyển</a></div>
      <div class="social-links" aria-label="Liên hệ"><a href="contact.html" aria-label="Liên hệ Worknest">✉</a></div>
    </div>
    <div class="footer-bottom section-wrap"><span>© 2026 Worknest. Find your place. Build your future.</span></div>
  </footer>`;

document.querySelector('#shared-header').innerHTML = header;
document.querySelector('#shared-footer').innerHTML = footer;

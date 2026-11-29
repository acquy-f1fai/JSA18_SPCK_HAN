const jobs = [
  { id: 'google-software-engineer', title: 'Software Engineer', company: 'Google', companyId: 'google', logo: 'G', logoClass: 'google-logo', category: 'technology', categoryName: 'Công nghệ thông tin', city: 'Hà Nội', salary: '20–40 triệu', level: '2–4 năm kinh nghiệm', type: 'Toàn thời gian', posted: 1, description: 'Cùng nhóm kỹ sư xây dựng các sản phẩm có thể phục vụ hàng triệu người dùng. Vị trí phù hợp với người thích giải quyết vấn đề và làm việc trong môi trường đa ngành.', skills: 'JavaScript, TypeScript, cấu trúc dữ liệu, giao tiếp tiếng Anh', requirements: ['Có kinh nghiệm phát triển phần mềm web.', 'Nắm vững ít nhất một ngôn ngữ lập trình.', 'Chủ động trao đổi và phối hợp với đồng đội.'], benefits: ['Lộ trình phát triển nghề nghiệp rõ ràng.', 'Môi trường làm việc linh hoạt.', 'Gói chăm sóc sức khỏe cho nhân viên.'] },
  { id: 'fpt-frontend-developer', title: 'Frontend Developer', company: 'FPT Software', companyId: 'fpt', logo: 'FPT', logoClass: 'fpt-logo', category: 'technology', categoryName: 'Công nghệ thông tin', city: 'Đà Nẵng', salary: '15–30 triệu', level: '1–3 năm kinh nghiệm', type: 'Toàn thời gian', posted: 2, description: 'Phát triển giao diện web cho các sản phẩm số, phối hợp với thiết kế và backend để hoàn thiện trải nghiệm người dùng.', skills: 'HTML, CSS, JavaScript, React, Git', requirements: ['Có nền tảng tốt về HTML, CSS và JavaScript.', 'Biết làm việc với API và Git.', 'Quan tâm đến khả năng truy cập và responsive.'], benefits: ['Được hướng dẫn bởi đội ngũ giàu kinh nghiệm.', 'Có ngân sách học tập và chứng chỉ.', 'Bảo hiểm sức khỏe theo chính sách công ty.'] },
  { id: 'shopee-product-manager', title: 'Product Manager', company: 'Shopee', companyId: 'shopee', logo: 'S', logoClass: 'shoppe-logo', category: 'business', categoryName: 'Kinh doanh – Marketing', city: 'TP. Hồ Chí Minh', salary: '30–50 triệu', level: '3–5 năm kinh nghiệm', type: 'Toàn thời gian', posted: 3, description: 'Làm việc cùng các nhóm kinh doanh, dữ liệu và kỹ thuật để tìm hiểu nhu cầu khách hàng và cải thiện sản phẩm.', skills: 'Product discovery, phân tích dữ liệu, giao tiếp', requirements: ['Có kinh nghiệm quản lý sản phẩm số.', 'Biết dùng dữ liệu để xác định vấn đề.', 'Có khả năng điều phối nhiều nhóm cùng lúc.'], benefits: ['Môi trường sản phẩm năng động.', 'Cơ hội làm việc với đội ngũ đa quốc gia.', 'Chính sách nghỉ phép linh hoạt.'] },
  { id: 'vingroup-data-scientist', title: 'Data Scientist', company: 'Vingroup', companyId: 'vingroup', logo: 'V', logoClass: 'vingroup-logo', category: 'technology', categoryName: 'Công nghệ thông tin', city: 'Hà Nội', salary: '25–45 triệu', level: '2–5 năm kinh nghiệm', type: 'Toàn thời gian', posted: 4, description: 'Phân tích dữ liệu vận hành và xây dựng mô hình giúp các nhóm đưa ra quyết định tốt hơn.', skills: 'Python, SQL, thống kê, machine learning', requirements: ['Có nền tảng về thống kê và phân tích dữ liệu.', 'Sử dụng tốt Python và SQL.', 'Có thể trình bày kết quả cho nhóm không chuyên kỹ thuật.'], benefits: ['Dự án dữ liệu ở quy mô lớn.', 'Hỗ trợ đào tạo chuyên môn.', 'Môi trường phối hợp nhiều lĩnh vực.'] },
  { id: 'momo-marketing-executive', title: 'Marketing Executive', company: 'MoMo', companyId: 'momo', logo: 'M', logoClass: 'momo-logo', category: 'business', categoryName: 'Kinh doanh – Marketing', city: 'TP. Hồ Chí Minh', salary: '18–28 triệu', level: '1–3 năm kinh nghiệm', type: 'Toàn thời gian', posted: 5, description: 'Lên kế hoạch và theo dõi các chiến dịch marketing số, phối hợp cùng nhóm nội dung và phân tích.', skills: 'Digital marketing, nội dung, phân tích chiến dịch', requirements: ['Có kinh nghiệm triển khai chiến dịch số.', 'Biết đọc các chỉ số marketing cơ bản.', 'Viết và trình bày ý tưởng rõ ràng.'], benefits: ['Được tham gia nhiều chiến dịch thực tế.', 'Có ngân sách học tập.', 'Không gian làm việc thân thiện.'] },
  { id: 'tiki-ux-designer', title: 'UX Designer', company: 'Tiki', companyId: 'tiki', logo: 'T', logoClass: 'tiki-logo', category: 'design', categoryName: 'Thiết kế – Sáng tạo', city: 'Linh hoạt', salary: '16–26 triệu', level: '1–3 năm kinh nghiệm', type: 'Hybrid', posted: 6, description: 'Nghiên cứu hành vi người dùng, thiết kế luồng trải nghiệm và kiểm tra giải pháp cùng nhóm sản phẩm.', skills: 'Figma, wireframe, prototyping, user research', requirements: ['Có portfolio thể hiện quy trình thiết kế.', 'Biết trao đổi với người dùng và tổng hợp insight.', 'Sẵn sàng làm việc cùng kỹ sư và product manager.'], benefits: ['Lịch làm việc kết hợp linh hoạt.', 'Được kiểm thử thiết kế với người dùng.', 'Nhóm sản phẩm gắn kết.'] },
  { id: 'greenpower-electrical-engineer', title: 'Electrical Engineer', company: 'Green Power', companyId: 'green-power', logo: 'GP', logoClass: 'green-logo', category: 'engineering', categoryName: 'Kỹ thuật', city: 'Bình Dương', salary: '20–32 triệu', level: '2–4 năm kinh nghiệm', type: 'Toàn thời gian', posted: 7, description: 'Tham gia thiết kế và giám sát hệ thống điện cho các dự án năng lượng tái tạo.', skills: 'AutoCAD, thiết kế điện, an toàn lao động', requirements: ['Tốt nghiệp ngành kỹ thuật điện hoặc liên quan.', 'Đọc hiểu bản vẽ kỹ thuật.', 'Tuân thủ quy trình an toàn tại công trường.'], benefits: ['Được tham gia các dự án năng lượng xanh.', 'Trang bị bảo hộ và đào tạo an toàn.', 'Hỗ trợ đi lại theo dự án.'] },
  { id: 'sunrise-english-teacher', title: 'English Teacher', company: 'Sunrise Academy', companyId: 'sunrise', logo: 'SA', logoClass: 'sunrise-logo', category: 'education', categoryName: 'Giáo dục', city: 'Hà Nội', salary: '12–20 triệu', level: 'Mới tốt nghiệp – 2 năm', type: 'Bán thời gian', posted: 8, description: 'Chuẩn bị bài học và hỗ trợ học viên xây dựng thói quen sử dụng tiếng Anh tự tin hơn.', skills: 'Tiếng Anh, thuyết trình, thiết kế bài học', requirements: ['Có khả năng tiếng Anh tốt.', 'Yêu thích việc hướng dẫn người học.', 'Có thể sắp xếp lịch dạy buổi tối hoặc cuối tuần.'], benefits: ['Được cung cấp giáo trình và tài liệu.', 'Lịch dạy có thể trao đổi trước.', 'Cơ hội tham gia các khóa đào tạo nội bộ.'] },
  { id: 'vingroup-healthcare-coordinator', title: 'Healthcare Coordinator', company: 'Vingroup', companyId: 'vingroup', logo: 'V', logoClass: 'vingroup-logo', category: 'health', categoryName: 'Y tế – Sức khỏe', city: 'Hà Nội', salary: '14–22 triệu', level: '1–3 năm kinh nghiệm', type: 'Toàn thời gian', posted: 9, description: 'Hỗ trợ điều phối lịch hẹn và thông tin giữa khách hàng với đội ngũ chuyên môn trong môi trường dịch vụ sức khỏe.', skills: 'Điều phối, chăm sóc khách hàng, hồ sơ y tế', requirements: ['Có kinh nghiệm chăm sóc khách hàng hoặc điều phối.', 'Giao tiếp rõ ràng và tôn trọng quyền riêng tư.', 'Sử dụng tốt các công cụ văn phòng.'], benefits: ['Được đào tạo quy trình dịch vụ.', 'Môi trường làm việc phối hợp nhiều nhóm.', 'Có lộ trình phát triển chuyên môn.'] },
  { id: 'momo-financial-analyst', title: 'Financial Analyst', company: 'MoMo', companyId: 'momo', logo: 'M', logoClass: 'momo-logo', category: 'finance', categoryName: 'Tài chính – Ngân hàng', city: 'TP. Hồ Chí Minh', salary: '20–32 triệu', level: '2–4 năm kinh nghiệm', type: 'Toàn thời gian', posted: 10, description: 'Tổng hợp dữ liệu tài chính, chuẩn bị báo cáo và hỗ trợ các nhóm lập kế hoạch hoạt động.', skills: 'Excel, phân tích tài chính, SQL cơ bản', requirements: ['Có nền tảng về tài chính, kế toán hoặc phân tích.', 'Cẩn thận khi làm việc với số liệu.', 'Có khả năng diễn giải kết quả rõ ràng.'], benefits: ['Được làm việc cùng các nhóm sản phẩm và vận hành.', 'Có cơ hội học thêm về công nghệ tài chính.', 'Hỗ trợ đào tạo theo nhu cầu công việc.'] },
  { id: 'tiki-content-producer', title: 'Content Producer', company: 'Tiki', companyId: 'tiki', logo: 'T', logoClass: 'tiki-logo', category: 'media', categoryName: 'Truyền thông – Giải trí', city: 'TP. Hồ Chí Minh', salary: '14–24 triệu', level: '1–3 năm kinh nghiệm', type: 'Hybrid', posted: 11, description: 'Lên ý tưởng và sản xuất nội dung số cho các chiến dịch, phối hợp với thiết kế và nhóm marketing.', skills: 'Viết nội dung, biên tập, mạng xã hội', requirements: ['Có portfolio nội dung hoặc dự án cá nhân.', 'Viết tiếng Việt rõ ràng, đúng ngữ cảnh.', 'Biết làm việc theo lịch phát hành.'], benefits: ['Được tham gia các chiến dịch đa dạng.', 'Lịch làm việc kết hợp linh hoạt.', 'Có không gian thử nghiệm ý tưởng mới.'] }
];

const categories = [
  { id: 'technology', name: 'Công nghệ thông tin', description: 'Phát triển phần mềm, dữ liệu, sản phẩm số và hạ tầng công nghệ.' },
  { id: 'business', name: 'Kinh doanh – Marketing', description: 'Bán hàng, phát triển thị trường, truyền thông và tăng trưởng.' },
  { id: 'design', name: 'Thiết kế – Sáng tạo', description: 'Thiết kế sản phẩm, trải nghiệm người dùng và nội dung sáng tạo.' },
  { id: 'health', name: 'Y tế – Sức khỏe', description: 'Chăm sóc sức khỏe, y tế cộng đồng và dịch vụ hỗ trợ.' },
  { id: 'engineering', name: 'Kỹ thuật', description: 'Cơ điện, xây dựng, sản xuất và năng lượng.' },
  { id: 'education', name: 'Giáo dục', description: 'Giảng dạy, đào tạo và phát triển học liệu.' },
  { id: 'finance', name: 'Tài chính – Ngân hàng', description: 'Phân tích tài chính, kế toán và dịch vụ ngân hàng.' },
  { id: 'media', name: 'Truyền thông – Giải trí', description: 'Sản xuất nội dung, báo chí và tổ chức sự kiện.' }
];

const companies = [
  { id: 'google', name: 'Google', industry: 'Công nghệ', location: 'Hà Nội', size: 'Dữ liệu minh hoạ', description: 'Nhóm sản phẩm và kỹ thuật tập trung vào công cụ số, dữ liệu và trải nghiệm người dùng.' },
  { id: 'fpt', name: 'FPT Software', industry: 'Phát triển phần mềm', location: 'Đà Nẵng', size: 'Dữ liệu minh hoạ', description: 'Môi trường công nghệ với các dự án phát triển phần mềm cho nhiều lĩnh vực.' },
  { id: 'shopee', name: 'Shopee', industry: 'Thương mại điện tử', location: 'TP. Hồ Chí Minh', size: 'Dữ liệu minh hoạ', description: 'Đội ngũ sản phẩm, vận hành và kinh doanh trong lĩnh vực thương mại điện tử.' },
  { id: 'vingroup', name: 'Vingroup', industry: 'Công nghệ và dịch vụ', location: 'Hà Nội', size: 'Dữ liệu minh hoạ', description: 'Các nhóm đa ngành cùng phát triển sản phẩm và dịch vụ hướng đến cuộc sống hiện đại.' },
  { id: 'momo', name: 'MoMo', industry: 'Công nghệ tài chính', location: 'TP. Hồ Chí Minh', size: 'Dữ liệu minh hoạ', description: 'Sản phẩm tài chính số với các nhóm kỹ thuật, marketing, vận hành và phân tích.' },
  { id: 'tiki', name: 'Tiki', industry: 'Thương mại điện tử', location: 'Linh hoạt', size: 'Dữ liệu minh hoạ', description: 'Nhóm sản phẩm số chú trọng trải nghiệm mua sắm và dịch vụ khách hàng.' },
  { id: 'green-power', name: 'Green Power', industry: 'Năng lượng', location: 'Bình Dương', size: 'Dữ liệu minh hoạ', description: 'Đơn vị mô phỏng trong bản demo, tập trung vào các dự án năng lượng sạch.' },
  { id: 'sunrise', name: 'Sunrise Academy', industry: 'Giáo dục', location: 'Hà Nội', size: 'Dữ liệu minh hoạ', description: 'Đơn vị mô phỏng trong bản demo, xây dựng chương trình học tiếng Anh thực hành.' }
];

const guides = [
  { id: 'cv-that-an-tuong', category: 'Hồ sơ nghề nghiệp', title: 'CV rõ ràng giúp nhà tuyển dụng nhìn thấy thế mạnh của bạn', time: '5 phút đọc', text: 'Một CV tốt không cần nhiều hiệu ứng. Hãy ưu tiên thông tin liên hệ, kinh nghiệm liên quan và kết quả cụ thể.', sections: ['Bắt đầu với vị trí bạn đang hướng đến. Mỗi phiên bản CV nên thể hiện vì sao kinh nghiệm của bạn phù hợp với vai trò đó.', 'Mô tả việc đã làm bằng hành động và kết quả. Nếu có thể, hãy thêm con số giúp người đọc hiểu quy mô hoặc tác động.', 'Đọc lại lỗi chính tả, kiểm tra thông tin liên hệ và giữ định dạng nhất quán trước khi gửi.'] },
  { id: 'phong-van-tu-tin', category: 'Phỏng vấn', title: 'Chuẩn bị cho buổi phỏng vấn bằng những câu chuyện thật', time: '4 phút đọc', text: 'Một vài ví dụ cụ thể về cách bạn xử lý công việc sẽ giúp câu trả lời tự nhiên và dễ nhớ hơn.', sections: ['Đọc kỹ mô tả công việc và ghi lại những kỹ năng được nhắc đến nhiều nhất.', 'Chuẩn bị hai hoặc ba câu chuyện ngắn về tình huống, hành động và kết quả. Chọn ví dụ thật, kể theo cách dễ hiểu.', 'Cuối buổi, hỏi về công việc hằng ngày, cách nhóm phối hợp và tiêu chí thành công trong những tháng đầu.'] },
  { id: 'tim-viec-co-chon-loc', category: 'Tìm việc', title: 'Lập kế hoạch tìm việc vừa sức và có trọng tâm', time: '6 phút đọc', text: 'Một lịch tìm việc đều đặn giúp bạn theo dõi tiến độ mà không phải gửi hồ sơ theo cách vội vàng.', sections: ['Xác định ba tiêu chí quan trọng nhất, chẳng hạn lĩnh vực, địa điểm và mức độ kinh nghiệm.', 'Chọn một khoảng thời gian cố định để xem tin mới, điều chỉnh CV và ghi lại các hồ sơ đã gửi.', 'Sau mỗi buổi phỏng vấn hoặc lần ứng tuyển, ghi chú điều bạn học được để chuẩn bị tốt hơn cho lần tiếp theo.'] }
];

const heroSlides = [
  { caption: 'Khám phá công việc phù hợp với nhịp sống của bạn.', alt: 'Người trẻ khám phá cơ hội nghề nghiệp trong không gian hiện đại', position: '50% 50%' },
  { caption: 'Tìm hiểu những nơi có thể giúp bạn phát triển.', alt: 'Văn phòng sáng tạo giữa thành phố', position: '18% 50%' },
  { caption: 'Bắt đầu bước tiếp theo bằng một lựa chọn rõ ràng.', alt: 'Công cụ số hỗ trợ công việc và học tập', position: '84% 50%' }
];

const main = document.querySelector('#page-content');
const homeContent = main.innerHTML;
const storageKeys = { saved: 'worknest-saved-jobs', applications: 'worknest-applications', cv: 'worknest-cv', profile: 'worknest-profile', messages: 'worknest-messages', newsletter: 'worknest-newsletter' };

function readList(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function readObject(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || '{}') || {};
  } catch {
    return {};
  }
}

function saveData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function escapeHtml(value) {
  return String(value || '').replace(/[&<>"']/g, function (character) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character];
  });
}

function currentRoute() {
  const file = window.location.pathname.split('/').pop() || 'index.html';
  const pages = { 'index.html': 'home', 'find-jobs.html': 'jobs', 'job-details.html': 'job', 'categories.html': 'categories', 'companies.html': 'companies', 'create-cv.html': 'create-cv', 'my-applications.html': 'applications', 'career-advice.html': 'guides', 'about-us.html': 'about', 'contact.html': 'contact', 'account.html': 'login' };
  const params = new URLSearchParams(window.location.search);
  let page = pages[file] || 'not-found';
  if (file === 'companies.html' && params.has('company')) page = 'company';
  if (file === 'account.html') page = params.get('mode') === 'register' ? 'register' : 'login';
  const id = params.get('id') || params.get('company') || params.get('article') || '';
  return { page: page, id: id, params: params };
}

function routeLink(path) {
  const parts = path.split('?');
  const segments = parts[0].split('/').filter(Boolean);
  const page = segments[0] || 'home';
  const id = segments[1] || '';
  const files = { home: 'index.html', jobs: 'find-jobs.html', job: 'job-details.html', categories: 'categories.html', companies: 'companies.html', company: 'companies.html', 'create-cv': 'create-cv.html', applications: 'my-applications.html', guides: 'career-advice.html', about: 'about-us.html', contact: 'contact.html', login: 'account.html', register: 'account.html' };
  const params = new URLSearchParams(parts[1] || '');
  if (page === 'job' && id) params.set('id', id);
  if (page === 'company' && id) params.set('company', id);
  if (page === 'guides' && id) params.set('article', id);
  if (page === 'login' || page === 'register') params.set('mode', page);
  const query = params.toString();
  return (files[page] || 'index.html') + (query ? '?' + query : '');
}

function showHeroSlide(index) {
  const image = document.querySelector('[data-hero-image]');
  const caption = document.querySelector('[data-hero-caption]');
  const dots = document.querySelectorAll('[data-hero-slide]');
  if (!image || !caption) return;
  const slideIndex = (index + heroSlides.length) % heroSlides.length;
  image.style.objectPosition = heroSlides[slideIndex].position;
  image.style.transformOrigin = heroSlides[slideIndex].position;
  image.alt = heroSlides[slideIndex].alt;
  image.dataset.slide = slideIndex;
  caption.textContent = heroSlides[slideIndex].caption;
  dots.forEach(function (dot, dotIndex) {
    const isActive = dotIndex === slideIndex;
    dot.classList.toggle('active', isActive);
    dot.setAttribute('aria-pressed', String(isActive));
  });
}

function pageFrame(kicker, title, description, content) {
  return '<section class="page-wrap section-wrap"><div class="page-heading"><p class="page-kicker">' + kicker + '</p><h1>' + title + '</h1><p>' + description + '</p></div>' + content + '</section>';
}

function companyFor(id) {
  return companies.find(function (company) { return company.id === id; });
}

function jobFor(id) {
  return jobs.find(function (job) { return job.id === id; });
}

function jobCard(job) {
  const saved = readList(storageKeys.saved).includes(job.id);
  return '<article class="listing-card"><div class="listing-card-top"><span class="company-mark ' + job.logoClass + '">' + escapeHtml(job.logo) + '</span><button class="save-button ' + (saved ? 'is-saved' : '') + '" data-save-job="' + job.id + '" type="button" aria-label="' + (saved ? 'Bỏ lưu việc làm' : 'Lưu việc làm') + '" aria-pressed="' + saved + '">' + (saved ? '♥' : '♡') + '</button></div><p class="listing-company">' + escapeHtml(job.company) + '</p><h3><a href="' + routeLink('job/' + job.id) + '">' + escapeHtml(job.title) + '</a></h3><div class="listing-tags"><span>' + escapeHtml(job.categoryName) + '</span><span>' + escapeHtml(job.type) + '</span></div><div class="listing-meta"><span>' + escapeHtml(job.city) + '</span><strong>' + escapeHtml(job.salary) + ' <small>/ tháng</small></strong></div><div class="listing-bottom"><span>' + job.posted + ' ngày trước · ' + escapeHtml(job.level) + '</span><a class="text-link" href="' + routeLink('job/' + job.id) + '">Chi tiết <span>→</span></a></div></article>';
}

function companyCard(company) {
  const count = jobs.filter(function (job) { return job.companyId === company.id; }).length;
  return '<a class="company-card" href="' + routeLink('company/' + company.id) + '"><span class="company-monogram">' + escapeHtml(company.name.slice(0, 1)) + '</span><span class="company-card-copy"><strong>' + escapeHtml(company.name) + '</strong><small>' + escapeHtml(company.industry) + ' · ' + escapeHtml(company.location) + '</small><small>' + count + ' vị trí mẫu</small></span><span class="company-arrow">↗</span></a>';
}

function jobsPage(params) {
  const query = params.get('q') || '';
  const category = params.get('category') || '';
  const city = params.get('city') || '';
  const sort = params.get('sort') || 'recent';
  let results = jobs.filter(function (job) {
    const searchable = (job.title + ' ' + job.company + ' ' + job.city + ' ' + job.categoryName + ' ' + job.skills).toLowerCase();
    return (!query || searchable.includes(query.toLowerCase())) && (!category || job.category === category) && (!city || job.city === city || (city === 'Linh hoạt' && job.city === city));
  });
  if (sort === 'salary') {
    results = results.slice().sort(function (first, second) { return Number(second.salary.match(/\d+/)[0]) - Number(first.salary.match(/\d+/)[0]); });
  } else {
    results = results.slice().sort(function (first, second) { return first.posted - second.posted; });
  }
  const categoryOptions = categories.map(function (item) { return '<option value="' + item.id + '" ' + (category === item.id ? 'selected' : '') + '>' + escapeHtml(item.name) + '</option>'; }).join('');
  const cityOptions = ['Hà Nội', 'Đà Nẵng', 'TP. Hồ Chí Minh', 'Bình Dương', 'Linh hoạt'].map(function (item) { return '<option ' + (city === item ? 'selected' : '') + '>' + item + '</option>'; }).join('');
  const filters = '<form class="filter-bar" id="job-filters"><label>Từ khóa<input name="q" type="search" value="' + escapeHtml(query) + '" placeholder="Chức danh, kỹ năng..."></label><label>Ngành nghề<select name="category"><option value="">Tất cả ngành nghề</option>' + categoryOptions + '</select></label><label>Địa điểm<select name="city"><option value="">Mọi địa điểm</option>' + cityOptions + '</select></label><label>Sắp xếp<select name="sort"><option value="recent" ' + (sort === 'recent' ? 'selected' : '') + '>Mới đăng</option><option value="salary" ' + (sort === 'salary' ? 'selected' : '') + '>Mức lương cao</option></select></label><button class="button button-primary" type="submit">Lọc việc làm</button></form>';
  const cards = results.length ? '<div class="listing-grid">' + results.map(jobCard).join('') + '</div>' : '<div class="empty-state"><h2>Chưa tìm thấy vị trí phù hợp</h2><p>Thử đổi từ khóa hoặc chọn lại bộ lọc để xem các vị trí mẫu khác.</p><a class="button button-quiet" href="#/jobs">Xóa bộ lọc</a></div>';
  const content = '<div class="demo-notice">Các tin bên dưới là dữ liệu minh hoạ cho bản demo, không phải tin tuyển dụng đang mở.</div>' + filters + '<div class="results-heading"><strong>' + results.length + ' vị trí phù hợp</strong><a href="#/applications?tab=saved">Việc làm đã lưu</a></div>' + cards;
  return pageFrame('TÌM KIẾM CƠ HỘI', 'Tìm công việc phù hợp với bạn', 'Dùng bộ lọc để thu hẹp lựa chọn theo lĩnh vực, địa điểm và mức lương.', content);
}

function jobDetailsPage(id) {
  const job = jobFor(id);
  if (!job) return pageFrame('CƠ HỘI NGHỀ NGHIỆP', 'Không tìm thấy công việc', 'Vị trí này có thể đã bị gỡ khỏi bản demo.', '<a class="button button-primary" href="#/jobs">Quay lại tìm việc</a>');
  const company = companyFor(job.companyId);
  const profile = readObject(storageKeys.profile);
  const alreadyApplied = readList(storageKeys.applications).some(function (application) { return application.jobId === job.id; });
  const applicationForm = alreadyApplied ? '<div class="success-panel"><strong>Bạn đã gửi hồ sơ cho vị trí này.</strong><p>Trạng thái được lưu trên thiết bị hiện tại.</p><a href="#/applications">Xem đơn ứng tuyển</a></div>' : '<form class="application-form" id="apply-form" data-job-id="' + job.id + '"><h2>Gửi hồ sơ quan tâm</h2><p>Thông tin chỉ được lưu trong trình duyệt này.</p><label>Họ và tên<input name="name" required value="' + escapeHtml(profile.name) + '"></label><label>Email liên hệ<input name="email" type="email" required value="' + escapeHtml(profile.email) + '"></label><label>Lời nhắn<textarea name="message" rows="4" placeholder="Giới thiệu ngắn về kinh nghiệm phù hợp"></textarea></label><button class="button button-primary" type="submit">Lưu hồ sơ ứng tuyển</button><p class="form-status" aria-live="polite"></p></form>';
  const content = '<div class="detail-layout"><article class="detail-main"><div class="detail-company"><span class="company-mark ' + job.logoClass + '">' + escapeHtml(job.logo) + '</span><div><a href="#/company/' + company.id + '">' + escapeHtml(company.name) + '</a><small>' + escapeHtml(company.industry) + ' · ' + escapeHtml(company.location) + '</small></div><button class="save-button ' + (readList(storageKeys.saved).includes(job.id) ? 'is-saved' : '') + '" data-save-job="' + job.id + '" type="button" aria-label="Lưu việc làm">' + (readList(storageKeys.saved).includes(job.id) ? '♥' : '♡') + '</button></div><div class="detail-section"><h2>Về vị trí này</h2><p>' + escapeHtml(job.description) + '</p><h3>Bạn sẽ làm gì</h3><ul>' + job.requirements.map(function (item) { return '<li>' + escapeHtml(item) + '</li>'; }).join('') + '</ul><h3>Điều kiện và kỹ năng</h3><p>' + escapeHtml(job.skills) + '</p><h3>Quyền lợi</h3><ul>' + job.benefits.map(function (item) { return '<li>' + escapeHtml(item) + '</li>'; }).join('') + '</ul></div></article><aside class="detail-sidebar"><div class="detail-summary"><p class="page-kicker">THÔNG TIN CÔNG VIỆC</p><h2>' + escapeHtml(job.title) + '</h2><strong class="salary-large">' + escapeHtml(job.salary) + ' <small>/ tháng</small></strong><dl><div><dt>Địa điểm</dt><dd>' + escapeHtml(job.city) + '</dd></div><div><dt>Kinh nghiệm</dt><dd>' + escapeHtml(job.level) + '</dd></div><div><dt>Hình thức</dt><dd>' + escapeHtml(job.type) + '</dd></div><div><dt>Ngành nghề</dt><dd>' + escapeHtml(job.categoryName) + '</dd></div></dl><span class="demo-notice">Tin mẫu · đăng ' + job.posted + ' ngày trước</span></div>' + applicationForm + '</aside></div><a class="back-link" href="#/jobs">← Quay lại danh sách việc làm</a>';
  return pageFrame('CHI TIẾT CÔNG VIỆC', job.title, company.name + ' · ' + job.city + ' · ' + job.salary + ' / tháng', content);
}

function categoriesPage() {
  const cards = categories.map(function (category) {
    const count = jobs.filter(function (job) { return job.category === category.id; }).length;
    return '<a class="category-detail-card" href="#/jobs?category=' + category.id + '"><span class="category-count">' + String(count).padStart(2, '0') + '</span><h2>' + escapeHtml(category.name) + '</h2><p>' + escapeHtml(category.description) + '</p><span class="text-link">Xem vị trí <span>→</span></span></a>';
  }).join('');
  return pageFrame('KHÁM PHÁ LĨNH VỰC', 'Tìm hướng đi bạn yêu thích', 'Mỗi lĩnh vực mở ra những kiểu công việc và con đường phát triển khác nhau.', '<div class="category-detail-grid">' + cards + '</div>');
}

function companiesPage() {
  return pageFrame('ĐƠN VỊ TUYỂN DỤNG', 'Khám phá doanh nghiệp', 'Tìm hiểu lĩnh vực hoạt động và các vị trí mẫu tại từng doanh nghiệp.', '<div class="demo-notice">Hồ sơ doanh nghiệp và số lượng vị trí là nội dung minh hoạ.</div><div class="company-grid">' + companies.map(companyCard).join('') + '</div>');
}

function companyDetailsPage(id) {
  const company = companyFor(id);
  if (!company) return pageFrame('DOANH NGHIỆP', 'Không tìm thấy doanh nghiệp', 'Hồ sơ này không có trong dữ liệu mẫu.', '<a class="button button-primary" href="#/companies">Xem danh sách doanh nghiệp</a>');
  const companyJobs = jobs.filter(function (job) { return job.companyId === company.id; });
  const content = '<div class="demo-notice">Thông tin dưới đây được tạo cho bản demo, không đại diện cho trang tuyển dụng chính thức của doanh nghiệp.</div><div class="company-profile"><span class="company-monogram company-monogram-large">' + escapeHtml(company.name.slice(0, 1)) + '</span><div><p class="page-kicker">' + escapeHtml(company.industry) + '</p><h2>' + escapeHtml(company.name) + '</h2><p>' + escapeHtml(company.description) + '</p><span>' + escapeHtml(company.location) + ' · Hồ sơ minh hoạ</span></div></div><div class="section-heading"><h2>Vị trí mẫu tại ' + escapeHtml(company.name) + '</h2></div>' + (companyJobs.length ? '<div class="listing-grid">' + companyJobs.map(jobCard).join('') + '</div>' : '<div class="empty-state"><p>Hiện chưa có vị trí mẫu tại doanh nghiệp này.</p></div>') + '<a class="back-link" href="#/companies">← Tất cả doanh nghiệp</a>';
  return pageFrame('TÌM HIỂU DOANH NGHIỆP', company.name, company.industry + ' · ' + company.location, content);
}

function cvPage() {
  const cv = readObject(storageKeys.cv);
  const fields = [
    ['name', 'Họ và tên', 'text', 'Nguyễn Minh Anh'],
    ['email', 'Email', 'email', 'ban@example.com'],
    ['phone', 'Số điện thoại', 'tel', '09xx xxx xxx'],
    ['title', 'Vị trí mong muốn', 'text', 'Frontend Developer'],
    ['skills', 'Kỹ năng', 'text', 'HTML, CSS, JavaScript'],
    ['education', 'Học vấn', 'text', 'Tên trường và chuyên ngành']
  ];
  const inputs = fields.map(function (field) { return '<label>' + field[1] + '<input name="' + field[0] + '" type="' + field[2] + '" placeholder="' + field[3] + '" value="' + escapeHtml(cv[field[0]]) + '" ' + (['name', 'email', 'title'].includes(field[0]) ? 'required' : '') + '></label>'; }).join('');
  const content = '<div class="cv-builder"><form class="cv-form" id="cv-form"><div class="form-section-title"><h2>Thông tin của bạn</h2><p>Lưu bản nháp CV trên trình duyệt hiện tại.</p></div>' + inputs + '<label>Giới thiệu<textarea name="summary" rows="5" placeholder="Tóm tắt thế mạnh và mục tiêu nghề nghiệp">' + escapeHtml(cv.summary) + '</textarea></label><label>Kinh nghiệm<textarea name="experience" rows="5" placeholder="Vai trò, công việc và kết quả nổi bật">' + escapeHtml(cv.experience) + '</textarea></label><button class="button button-primary" type="submit">Lưu bản CV</button><p class="form-status" aria-live="polite"></p></form><aside class="cv-preview" id="cv-preview"><p class="page-kicker">BẢN XEM TRƯỚC</p><h2>' + escapeHtml(cv.name || 'Tên của bạn') + '</h2><strong>' + escapeHtml(cv.title || 'Vị trí mong muốn') + '</strong><p>' + escapeHtml(cv.email || 'Email') + (cv.phone ? ' · ' + escapeHtml(cv.phone) : '') + '</p><h3>Giới thiệu</h3><p data-cv-preview="summary">' + escapeHtml(cv.summary || 'Phần giới thiệu sẽ hiển thị tại đây.') + '</p><h3>Kỹ năng</h3><p data-cv-preview="skills">' + escapeHtml(cv.skills || 'Các kỹ năng của bạn') + '</p><h3>Kinh nghiệm</h3><p data-cv-preview="experience">' + escapeHtml(cv.experience || 'Kinh nghiệm làm việc hoặc dự án') + '</p><h3>Học vấn</h3><p data-cv-preview="education">' + escapeHtml(cv.education || 'Thông tin học vấn') + '</p></aside></div><p class="demo-notice">Bản demo lưu nội dung trong trình duyệt, chưa xuất thành tệp PDF.</p>';
  return pageFrame('HỒ SƠ CÁ NHÂN', 'Tạo CV của bạn', 'Điền thông tin ngắn gọn để chuẩn bị hồ sơ ứng tuyển.', content);
}

function applicationsPage(params) {
  const tab = params.get('tab') === 'saved' ? 'saved' : 'applied';
  const savedIds = readList(storageKeys.saved);
  const applications = readList(storageKeys.applications);
  const savedJobs = savedIds.map(jobFor).filter(Boolean);
  const appliedJobs = applications.map(function (application) { return { application: application, job: jobFor(application.jobId) }; }).filter(function (item) { return item.job; });
  const tabs = '<div class="page-tabs"><a class="' + (tab === 'applied' ? 'active' : '') + '" href="#/applications">Đơn đã gửi <span>' + appliedJobs.length + '</span></a><a class="' + (tab === 'saved' ? 'active' : '') + '" href="#/applications?tab=saved">Việc đã lưu <span>' + savedJobs.length + '</span></a></div>';
  let content = '';
  if (tab === 'saved') {
    content = savedJobs.length ? '<div class="listing-grid">' + savedJobs.map(jobCard).join('') + '</div>' : '<div class="empty-state"><h2>Chưa có việc làm đã lưu</h2><p>Chọn biểu tượng trái tim ở một vị trí để lưu lại tại đây.</p><a class="button button-primary" href="#/jobs">Khám phá việc làm</a></div>';
  } else if (appliedJobs.length) {
    content = '<div class="application-list">' + appliedJobs.map(function (item) { return '<article class="application-row"><div class="company-monogram">' + escapeHtml(item.job.logo.slice(0, 1)) + '</div><div><h2><a href="#/job/' + item.job.id + '">' + escapeHtml(item.job.title) + '</a></h2><p>' + escapeHtml(item.job.company) + ' · ' + escapeHtml(item.job.city) + '</p><small>Đã lưu ngày ' + escapeHtml(item.application.date) + '</small></div><span class="status-pill">Đã lưu trên thiết bị</span></article>'; }).join('') + '</div><p class="demo-notice">Đây là danh sách trên thiết bị hiện tại. Hồ sơ chưa được gửi đến doanh nghiệp.</p>';
  } else {
    content = '<div class="empty-state"><h2>Bạn chưa gửi hồ sơ nào</h2><p>Khi lưu thông tin ứng tuyển ở trang chi tiết công việc, đơn sẽ xuất hiện tại đây.</p><a class="button button-primary" href="#/jobs">Tìm việc phù hợp</a></div>';
  }
  return pageFrame('THEO DÕI HỒ SƠ', 'Việc làm của tôi', 'Quản lý các vị trí đã lưu và thông tin ứng tuyển trong bản demo.', tabs + content);
}

function guidesPage(id) {
  if (id) {
    const guide = guides.find(function (item) { return item.id === id; });
    if (!guide) return pageFrame('CẨM NANG NGHỀ NGHIỆP', 'Không tìm thấy bài viết', 'Bài viết này không có trong cẩm nang mẫu.', '<a class="button button-primary" href="#/guides">Quay lại cẩm nang</a>');
    const paragraphs = guide.sections.map(function (section) { return '<p>' + escapeHtml(section) + '</p>'; }).join('');
    return pageFrame(escapeHtml(guide.category.toUpperCase()), escapeHtml(guide.title), guide.time + ' · Nội dung hướng nghiệp tham khảo', '<article class="guide-article">' + paragraphs + '<div class="guide-callout"><strong>Mỗi hành trình nghề nghiệp đều khác nhau.</strong><p>Hãy điều chỉnh gợi ý theo mục tiêu và hoàn cảnh của bạn.</p></div><a class="back-link" href="#/guides">← Tất cả cẩm nang</a></article>');
  }
  const cards = guides.map(function (guide) { return '<article class="guide-card"><p class="page-kicker">' + escapeHtml(guide.category) + ' · ' + guide.time + '</p><h2><a href="#/guides/' + guide.id + '">' + escapeHtml(guide.title) + '</a></h2><p>' + escapeHtml(guide.text) + '</p><a class="text-link" href="#/guides/' + guide.id + '">Đọc bài viết <span>→</span></a></article>'; }).join('');
  return pageFrame('GÓC PHÁT TRIỂN SỰ NGHIỆP', 'Cẩm nang nghề nghiệp', 'Gợi ý thực tế để chuẩn bị hồ sơ, phỏng vấn và tìm công việc phù hợp.', '<div class="guide-grid">' + cards + '</div>');
}

function aboutPage() {
  const content = '<div class="about-panel"><p class="page-kicker">WORKNEST</p><h2>Kết nối đúng cơ hội, từng bước xây dựng tương lai nghề nghiệp.</h2><p>Worknest là ý tưởng nền tảng giúp người tìm việc khám phá cơ hội theo năng lực và định hướng. Website demo này tập trung vào việc tìm kiếm, lưu vị trí, chuẩn bị CV và theo dõi hồ sơ trong một giao diện thống nhất.</p></div><div class="about-columns"><article><span>01</span><h3>Dành cho người tìm việc</h3><p>Tìm vị trí theo lĩnh vực và địa điểm, xem thông tin rõ ràng, lưu công việc quan tâm và chuẩn bị hồ sơ.</p></article><article><span>02</span><h3>Dành cho doanh nghiệp</h3><p>Hồ sơ doanh nghiệp giúp ứng viên hiểu lĩnh vực hoạt động. Doanh nghiệp có thể liên hệ để trao đổi về nhu cầu tuyển dụng.</p></article><article><span>03</span><h3>Minh bạch trong bản demo</h3><p>Các tin tuyển dụng là dữ liệu mẫu. Những nội dung bạn lưu chỉ nằm trong trình duyệt trên thiết bị hiện tại.</p></article></div><div class="about-cta"><div><h2>Bạn đang cần tuyển dụng?</h2><p>Gửi lời nhắn để trao đổi về nhu cầu của doanh nghiệp.</p></div><a class="button button-primary" href="#/contact">Liên hệ Worknest</a></div>';
  return pageFrame('VỀ WORKNEST', 'Một điểm bắt đầu cho hành trình nghề nghiệp', 'Worknest hướng đến trải nghiệm tìm việc rõ ràng, gần gũi và hữu ích.', content);
}

function contactPage() {
  const content = '<div class="contact-layout"><div class="contact-copy"><p class="page-kicker">CHÚNG TÔI SẴN SÀNG LẮNG NGHE</p><h2>Hãy cho Worknest biết bạn cần hỗ trợ điều gì.</h2><p>Ứng viên có thể gửi góp ý về trải nghiệm tìm việc. Doanh nghiệp có thể để lại thông tin về nhu cầu tuyển dụng.</p><div class="contact-detail"><strong>Kênh liên hệ</strong><span>Biểu mẫu liên hệ trên trang này.</span></div><div class="contact-detail"><strong>Phản hồi</strong><span>Bản demo lưu nội dung trên thiết bị hiện tại.</span></div></div><form class="contact-form" id="contact-form"><label>Họ và tên<input name="name" required></label><label>Email<input name="email" type="email" required></label><label>Bạn liên hệ với vai trò<select name="reason"><option>Ứng viên</option><option>Doanh nghiệp tuyển dụng</option><option>Góp ý sản phẩm</option></select></label><label>Nội dung<textarea name="message" rows="6" required></textarea></label><button class="button button-primary" type="submit">Lưu lời nhắn</button><p class="form-status" aria-live="polite"></p></form></div>';
  return pageFrame('LIÊN HỆ', 'Kết nối với Worknest', 'Gửi câu hỏi hoặc lời nhắn để bắt đầu cuộc trao đổi.', content);
}

function accountPage(page) {
  const profile = readObject(storageKeys.profile);
  const isRegister = page === 'register';
  const title = isRegister ? 'Tạo hồ sơ demo' : 'Chào mừng trở lại';
  const content = '<div class="account-layout"><div class="account-intro"><p class="page-kicker">WORKNEST PROFILE</p><h2>' + (isRegister ? 'Bắt đầu hành trình tìm việc của bạn.' : 'Lưu thông tin để dùng trong bản demo.') + '</h2><p>Bản demo không có máy chủ xác thực. Tên và email chỉ được lưu trong trình duyệt trên thiết bị hiện tại.</p><a href="#/applications">Xem việc đã lưu và hồ sơ</a></div><form class="account-form" id="profile-form"><h2>' + title + '</h2><label>Họ và tên<input name="name" required value="' + escapeHtml(profile.name) + '"></label><label>Email<input name="email" type="email" required value="' + escapeHtml(profile.email) + '"></label><button class="button button-primary" type="submit">Lưu hồ sơ trên thiết bị</button><p class="form-status" aria-live="polite"></p><p class="account-switch">' + (isRegister ? 'Đã có hồ sơ demo?' : 'Bạn mới sử dụng Worknest?') + ' <a href="#/' + (isRegister ? 'login' : 'register') + '">' + (isRegister ? 'Đăng nhập' : 'Tạo hồ sơ') + '</a></p></form></div>';
  return pageFrame(isRegister ? 'ĐĂNG KÝ' : 'ĐĂNG NHẬP', 'Hồ sơ Worknest', 'Lưu thông tin liên hệ để điền nhanh khi tạo CV và gửi hồ sơ.', content);
}

function render() {
  const route = currentRoute();
  const titles = { home: 'Worknest — Tìm việc đúng chất, xây tương lai', jobs: 'Tìm việc — Worknest', job: 'Chi tiết công việc — Worknest', categories: 'Ngành nghề — Worknest', companies: 'Doanh nghiệp — Worknest', company: 'Hồ sơ doanh nghiệp — Worknest', 'create-cv': 'Tạo CV — Worknest', applications: 'Việc làm của tôi — Worknest', guides: 'Cẩm nang nghề nghiệp — Worknest', about: 'Về Worknest', contact: 'Liên hệ Worknest', login: 'Đăng nhập — Worknest', register: 'Đăng ký — Worknest' };
  if (route.page === 'home') {
    main.innerHTML = homeContent;
  } else if (route.page === 'jobs') {
    main.innerHTML = jobsPage(route.params);
  } else if (route.page === 'job') {
    main.innerHTML = jobDetailsPage(route.id);
  } else if (route.page === 'categories') {
    main.innerHTML = categoriesPage();
  } else if (route.page === 'companies') {
    main.innerHTML = companiesPage();
  } else if (route.page === 'company') {
    main.innerHTML = companyDetailsPage(route.id);
  } else if (route.page === 'create-cv') {
    main.innerHTML = cvPage();
  } else if (route.page === 'applications') {
    main.innerHTML = applicationsPage(route.params);
  } else if (route.page === 'guides') {
    main.innerHTML = guidesPage(route.id);
  } else if (route.page === 'about') {
    main.innerHTML = aboutPage();
  } else if (route.page === 'contact') {
    main.innerHTML = contactPage();
  } else if (route.page === 'login' || route.page === 'register') {
    main.innerHTML = accountPage(route.page);
  } else {
    main.innerHTML = pageFrame('WORKNEST', 'Trang chưa được tìm thấy', 'Bạn có thể quay lại trang chủ hoặc xem các vị trí đang có trong bản demo.', '<a class="button button-primary" href="#/home">Về trang chủ</a>');
  }
  document.title = titles[route.page] || 'Worknest';
  document.querySelectorAll('.main-nav .nav-link').forEach(function (link) {
    const linkPage = link.dataset.page;
    const activePage = route.page === 'job' || route.page === 'company' ? (route.page === 'job' ? 'jobs' : 'companies') : route.page;
    link.classList.toggle('active', linkPage === activePage);
    if (linkPage === activePage) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  const menuButton = document.querySelector('.mobile-menu-toggle');
  const menu = document.querySelector('.main-nav');
  menu.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Mở menu');
  if (route.page === 'home') showHeroSlide(0);
  if (route.page !== 'home') window.scrollTo(0, 0);
}

function showMessage(form, message) {
  const status = form.querySelector('.form-status');
  if (status) status.textContent = message;
}

function updatePreview(form) {
  const preview = document.querySelector('#cv-preview');
  if (!preview) return;
  const values = new FormData(form);
  preview.querySelector('h2').textContent = values.get('name') || 'Tên của bạn';
  preview.querySelector('strong').textContent = values.get('title') || 'Vị trí mong muốn';
  preview.querySelector('h2').nextElementSibling.nextElementSibling.textContent = (values.get('email') || 'Email') + (values.get('phone') ? ' · ' + values.get('phone') : '');
  ['summary', 'skills', 'experience', 'education'].forEach(function (name) {
    const target = preview.querySelector('[data-cv-preview="' + name + '"]');
    if (target) target.textContent = values.get(name) || target.dataset.placeholder || 'Chưa có thông tin';
  });
}

document.addEventListener('click', function (event) {
  const slideButton = event.target.closest('[data-hero-slide]');
  if (slideButton) {
    showHeroSlide(Number(slideButton.dataset.heroSlide));
    return;
  }
  if (event.target.closest('[data-hero-prev]')) {
    const activeSlide = Number(document.querySelector('[data-hero-image]')?.dataset.slide || 0);
    showHeroSlide(activeSlide - 1);
    return;
  }
  if (event.target.closest('[data-hero-next]')) {
    const activeSlide = Number(document.querySelector('[data-hero-image]')?.dataset.slide || 0);
    showHeroSlide(activeSlide + 1);
    return;
  }
  const saveButton = event.target.closest('[data-save-job]');
  if (saveButton) {
    const jobId = saveButton.dataset.saveJob;
    let saved = readList(storageKeys.saved);
    if (saved.includes(jobId)) saved = saved.filter(function (id) { return id !== jobId; });
    else saved.push(jobId);
    saveData(storageKeys.saved, saved);
    const wasSaved = saved.includes(jobId);
    saveButton.classList.toggle('is-saved', wasSaved);
    saveButton.textContent = wasSaved ? '♥' : '♡';
    saveButton.setAttribute('aria-pressed', String(wasSaved));
    saveButton.setAttribute('aria-label', wasSaved ? 'Bỏ lưu việc làm' : 'Lưu việc làm');
    return;
  }
  if (event.target.closest('.mobile-menu-toggle')) {
    const button = document.querySelector('.mobile-menu-toggle');
    const menu = document.querySelector('.main-nav');
    const open = !menu.classList.contains('is-open');
    menu.classList.toggle('is-open', open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
    return;
  }
  const routeAnchor = event.target.closest('a[href^="#/"]');
  if (routeAnchor) {
    event.preventDefault();
    window.location.href = routeLink(routeAnchor.getAttribute('href').slice(2));
    return;
  }
  if (event.target.closest('a[href]')) {
    document.querySelector('.main-nav').classList.remove('is-open');
    document.querySelector('.mobile-menu-toggle').setAttribute('aria-expanded', 'false');
  }
});

document.addEventListener('input', function (event) {
  if (event.target.closest('#cv-form')) updatePreview(event.target.form);
});

document.addEventListener('submit', function (event) {
  const form = event.target;
  if (form.id === 'home-search') {
    event.preventDefault();
    const query = new FormData(form).get('q').trim();
    window.location.href = routeLink('jobs' + (query ? '?q=' + encodeURIComponent(query) : ''));
  } else if (form.id === 'job-filters') {
    event.preventDefault();
    const values = new FormData(form);
    const params = new URLSearchParams();
    ['q', 'category', 'city', 'sort'].forEach(function (name) {
      const value = String(values.get(name) || '').trim();
      if (value) params.set(name, value);
    });
    window.location.href = routeLink('jobs' + (params.toString() ? '?' + params.toString() : ''));
  } else if (form.id === 'apply-form') {
    event.preventDefault();
    const values = new FormData(form);
    const applications = readList(storageKeys.applications);
    const jobId = form.dataset.jobId;
    if (applications.some(function (application) { return application.jobId === jobId && application.email === values.get('email'); })) {
      showMessage(form, 'Bạn đã lưu hồ sơ cho vị trí này bằng email đó.');
      return;
    }
    const application = { id: Date.now(), jobId: jobId, name: values.get('name').trim(), email: values.get('email').trim(), message: values.get('message').trim(), date: new Date().toLocaleDateString('vi-VN') };
    applications.push(application);
    saveData(storageKeys.applications, applications);
    const profile = readObject(storageKeys.profile);
    saveData(storageKeys.profile, Object.assign({}, profile, { name: application.name, email: application.email }));
    render();
  } else if (form.id === 'cv-form') {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(form).entries());
    saveData(storageKeys.cv, values);
    showMessage(form, 'Đã lưu bản CV trên thiết bị này.');
  } else if (form.id === 'contact-form') {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(form).entries());
    const messages = readList(storageKeys.messages);
    messages.push(Object.assign({ date: new Date().toLocaleDateString('vi-VN') }, values));
    saveData(storageKeys.messages, messages);
    form.reset();
    showMessage(form, 'Đã lưu lời nhắn trên thiết bị này. Bản demo chưa gửi email.');
  } else if (form.id === 'profile-form') {
    event.preventDefault();
    const values = new FormData(form);
    saveData(storageKeys.profile, { name: values.get('name').trim(), email: values.get('email').trim() });
    showMessage(form, 'Đã lưu hồ sơ demo trên thiết bị này.');
  } else if (form.id === 'newsletter-form') {
    event.preventDefault();
    const email = new FormData(form).get('email').trim();
    const emails = readList(storageKeys.newsletter);
    if (!emails.includes(email)) emails.push(email);
    saveData(storageKeys.newsletter, emails);
    showMessage(form, 'Đã lưu email trong bản demo. Chưa có email nào được gửi.');
  }
});

render();

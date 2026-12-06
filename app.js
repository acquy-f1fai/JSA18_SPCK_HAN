const jobs = [
  {
    id: "google-software-engineer",
    title: "Software Engineer",
    company: "Google",
    companyId: "google",
    logo: "G",
    logoClass: "google-logo",
    category: "technology",
    categoryName: "Công nghệ thông tin",
    city: "Hà Nội",
    salary: "20–40 triệu",
    level: "2–4 năm kinh nghiệm",
    type: "Toàn thời gian",
    posted: 1,
    description:
      "Cùng nhóm kỹ sư xây dựng các sản phẩm có thể phục vụ hàng triệu người dùng. Vị trí phù hợp với người thích giải quyết vấn đề và làm việc trong môi trường đa ngành.",
    skills: "JavaScript, TypeScript, cấu trúc dữ liệu, giao tiếp tiếng Anh",
    requirements: [
      "Có kinh nghiệm phát triển phần mềm web.",
      "Nắm vững ít nhất một ngôn ngữ lập trình.",
      "Chủ động trao đổi và phối hợp với đồng đội.",
    ],
    benefits: [
      "Lộ trình phát triển nghề nghiệp rõ ràng.",
      "Môi trường làm việc linh hoạt.",
      "Gói chăm sóc sức khỏe cho nhân viên.",
    ],
  },
  {
    id: "fpt-frontend-developer",
    title: "Frontend Developer",
    company: "FPT Software",
    companyId: "fpt",
    logo: "FPT",
    logoClass: "fpt-logo",
    category: "technology",
    categoryName: "Công nghệ thông tin",
    city: "Đà Nẵng",
    salary: "15–30 triệu",
    level: "1–3 năm kinh nghiệm",
    type: "Toàn thời gian",
    posted: 2,
    description:
      "Phát triển giao diện web cho các sản phẩm số, phối hợp với thiết kế và backend để hoàn thiện trải nghiệm người dùng.",
    skills: "HTML, CSS, JavaScript, React, Git",
    requirements: [
      "Có nền tảng tốt về HTML, CSS và JavaScript.",
      "Biết làm việc với API và Git.",
      "Quan tâm đến khả năng truy cập và responsive.",
    ],
    benefits: [
      "Được hướng dẫn bởi đội ngũ giàu kinh nghiệm.",
      "Có ngân sách học tập và chứng chỉ.",
      "Bảo hiểm sức khỏe theo chính sách công ty.",
    ],
  },
  {
    id: "shopee-product-manager",
    title: "Product Manager",
    company: "Shopee",
    companyId: "shopee",
    logo: "S",
    logoClass: "shoppe-logo",
    category: "business",
    categoryName: "Kinh doanh & Quản lý",
    city: "TP. Hồ Chí Minh",
    salary: "30–50 triệu",
    level: "3–5 năm kinh nghiệm",
    type: "Toàn thời gian",
    posted: 3,
    description:
      "Làm việc cùng các nhóm kinh doanh, dữ liệu và kỹ thuật để tìm hiểu nhu cầu khách hàng và cải thiện sản phẩm.",
    skills: "Product discovery, phân tích dữ liệu, giao tiếp",
    requirements: [
      "Có kinh nghiệm quản lý sản phẩm số.",
      "Biết dùng dữ liệu để xác định vấn đề.",
      "Có khả năng điều phối nhiều nhóm cùng lúc.",
    ],
    benefits: [
      "Môi trường sản phẩm năng động.",
      "Cơ hội làm việc với đội ngũ đa quốc gia.",
      "Chính sách nghỉ phép linh hoạt.",
    ],
  },
  {
    id: "vingroup-data-scientist",
    title: "Data Scientist",
    company: "Vingroup",
    companyId: "vingroup",
    logo: "V",
    logoClass: "vingroup-logo",
    category: "technology",
    categoryName: "Công nghệ thông tin",
    city: "Hà Nội",
    salary: "25–45 triệu",
    level: "2–5 năm kinh nghiệm",
    type: "Toàn thời gian",
    posted: 4,
    description:
      "Phân tích dữ liệu vận hành và xây dựng mô hình giúp các nhóm đưa ra quyết định tốt hơn.",
    skills: "Python, SQL, thống kê, machine learning",
    requirements: [
      "Có nền tảng về thống kê và phân tích dữ liệu.",
      "Sử dụng tốt Python và SQL.",
      "Có thể trình bày kết quả cho nhóm không chuyên kỹ thuật.",
    ],
    benefits: [
      "Dự án dữ liệu ở quy mô lớn.",
      "Hỗ trợ đào tạo chuyên môn.",
      "Môi trường phối hợp nhiều lĩnh vực.",
    ],
  },
  {
    id: "momo-marketing-executive",
    title: "Marketing Executive",
    company: "MoMo",
    companyId: "momo",
    logo: "M",
    logoClass: "momo-logo",
    category: "marketing",
    categoryName: "Marketing",
    city: "TP. Hồ Chí Minh",
    salary: "18–28 triệu",
    level: "1–3 năm kinh nghiệm",
    type: "Toàn thời gian",
    posted: 5,
    description:
      "Lên kế hoạch và theo dõi các chiến dịch marketing số, phối hợp cùng nhóm nội dung và phân tích.",
    skills: "Digital marketing, nội dung, phân tích chiến dịch",
    requirements: [
      "Có kinh nghiệm triển khai chiến dịch số.",
      "Biết đọc các chỉ số marketing cơ bản.",
      "Viết và trình bày ý tưởng rõ ràng.",
    ],
    benefits: [
      "Được tham gia nhiều chiến dịch thực tế.",
      "Có ngân sách học tập.",
      "Không gian làm việc thân thiện.",
    ],
  },
  {
    id: "tiki-ux-designer",
    title: "UX Designer",
    company: "Tiki",
    companyId: "tiki",
    logo: "T",
    logoClass: "tiki-logo",
    category: "design",
    categoryName: "Thiết kế – Sáng tạo",
    city: "Linh hoạt",
    salary: "16–26 triệu",
    level: "1–3 năm kinh nghiệm",
    type: "Hybrid",
    posted: 6,
    description:
      "Nghiên cứu hành vi người dùng, thiết kế luồng trải nghiệm và kiểm tra giải pháp cùng nhóm sản phẩm.",
    skills: "Figma, wireframe, prototyping, user research",
    requirements: [
      "Có portfolio thể hiện quy trình thiết kế.",
      "Biết trao đổi với người dùng và tổng hợp insight.",
      "Sẵn sàng làm việc cùng kỹ sư và product manager.",
    ],
    benefits: [
      "Lịch làm việc kết hợp linh hoạt.",
      "Được kiểm thử thiết kế với người dùng.",
      "Nhóm sản phẩm gắn kết.",
    ],
  },
  {
    id: "brightmind-financial-analyst",
    title: "Financial Analyst",
    company: "BrightMind",
    companyId: "brightmind",
    logo: "B",
    logoClass: "green-logo",
    category: "finance",
    categoryName: "Tài chính",
    city: "TP. Hồ Chí Minh",
    salary: "20–32 triệu",
    level: "2–4 năm kinh nghiệm",
    type: "Toàn thời gian",
    posted: 7,
    description:
      "Phân tích báo cáo, theo dõi chỉ số tài chính và chia sẻ thông tin hỗ trợ các nhóm lập kế hoạch.",
    skills: "Excel, phân tích dữ liệu, lập báo cáo",
    requirements: [
      "Có nền tảng về tài chính, kế toán hoặc phân tích dữ liệu.",
      "Sử dụng bảng tính và trình bày kết quả rõ ràng.",
      "Chú ý đến độ chính xác và bảo mật thông tin.",
    ],
    benefits: [
      "Được hướng dẫn về quy trình và công cụ của nhóm.",
      "Có thời gian học hỏi chuyên môn.",
      "Lịch làm việc linh hoạt theo thỏa thuận.",
    ],
  },
  {
    id: "sunrise-english-teacher",
    title: "English Teacher",
    company: "Sunrise Academy",
    companyId: "sunrise",
    logo: "SA",
    logoClass: "sunrise-logo",
    category: "education",
    categoryName: "Giáo dục",
    city: "Hà Nội",
    salary: "12–20 triệu",
    level: "Mới tốt nghiệp – 2 năm",
    type: "Bán thời gian",
    posted: 8,
    description:
      "Chuẩn bị bài học và hỗ trợ học viên xây dựng thói quen sử dụng tiếng Anh tự tin hơn.",
    skills: "Tiếng Anh, thuyết trình, thiết kế bài học",
    requirements: [
      "Có khả năng tiếng Anh tốt.",
      "Yêu thích việc hướng dẫn người học.",
      "Có thể sắp xếp lịch dạy buổi tối hoặc cuối tuần.",
    ],
    benefits: [
      "Được cung cấp giáo trình và tài liệu.",
      "Lịch dạy có thể trao đổi trước.",
      "Cơ hội tham gia các khóa đào tạo nội bộ.",
    ],
  },
  {
    id: "carecircle-wellbeing-coordinator",
    title: "Wellbeing Coordinator",
    company: "CareCircle",
    companyId: "carecircle",
    logo: "C",
    logoClass: "health-logo",
    category: "health",
    categoryName: "Sức khỏe",
    city: "Hà Nội",
    salary: "14–22 triệu",
    level: "1–3 năm kinh nghiệm",
    type: "Toàn thời gian",
    posted: 9,
    description: "Hỗ trợ các hoạt động chăm sóc sức khỏe cộng đồng, phối hợp lịch tư vấn và cập nhật tài liệu hướng dẫn.",
    skills: "Giao tiếp, tổ chức, chăm sóc khách hàng",
    requirements: ["Có kinh nghiệm hỗ trợ khách hàng hoặc cộng đồng.", "Giao tiếp rõ ràng và tôn trọng sự riêng tư.", "Biết sắp xếp nhiều đầu việc."],
    benefits: ["Được đào tạo quy trình nội bộ.", "Lịch làm việc ổn định.", "Môi trường cộng tác hỗ trợ."],
  },
  {
    id: "nextgen-customer-support",
    title: "Customer Support Specialist",
    company: "NextGen",
    companyId: "nextgen",
    logo: "N",
    logoClass: "nextgen-logo",
    category: "customer-service",
    categoryName: "Dịch vụ khách hàng",
    city: "Linh hoạt",
    salary: "12–18 triệu",
    level: "Mới tốt nghiệp – 2 năm",
    type: "Remote",
    posted: 10,
    description: "Giải đáp câu hỏi, hướng dẫn khách hàng sử dụng dịch vụ và chuyển tiếp các vấn đề cần hỗ trợ chuyên sâu.",
    skills: "Viết, giao tiếp, xử lý tình huống",
    requirements: ["Viết và trao đổi thân thiện, rõ ràng.", "Biết ghi nhận vấn đề và theo dõi đến khi hoàn tất.", "Có thể làm việc theo lịch đã thống nhất."],
    benefits: ["Có tài liệu hướng dẫn công việc.", "Làm việc từ xa theo lịch nhóm.", "Có người hướng dẫn trong thời gian đầu."],
  },
];

const categories = [
  {
    id: "technology",
    name: "Công nghệ thông tin",
    description:
      "Phát triển phần mềm, dữ liệu, sản phẩm số và hạ tầng công nghệ.",
  },
  {
    id: "business",
    name: "Kinh doanh & Quản lý",
    description:
      "Bán hàng, phát triển thị trường, truyền thông và tăng trưởng.",
  },
  {
    id: "marketing",
    name: "Marketing",
    description: "Nội dung, chiến dịch truyền thông, nghiên cứu thị trường và tăng trưởng.",
  },
  {
    id: "design",
    name: "Thiết kế & Sáng tạo",
    description:
      "Thiết kế sản phẩm, trải nghiệm người dùng và nội dung sáng tạo.",
  },
  {
    id: "finance",
    name: "Tài chính – Ngân hàng",
    description: "Phân tích tài chính, kế toán và dịch vụ ngân hàng.",
  },
  {
    id: "health",
    name: "Y tế – Sức khỏe",
    description: "Chăm sóc sức khỏe, y tế cộng đồng và dịch vụ hỗ trợ.",
  },
  {
    id: "education",
    name: "Giáo dục",
    description: "Giảng dạy, đào tạo và phát triển học liệu.",
  },
  {
    id: "customer-service",
    name: "Dịch vụ khách hàng",
    description: "Tư vấn, hỗ trợ và giúp khách hàng sử dụng sản phẩm, dịch vụ.",
  },
];

const companies = [
  {
    id: "google",
    name: "Google",
    industry: "Công nghệ",
    location: "Hà Nội",
    size: "Dữ liệu minh hoạ",
    description:
      "Nhóm sản phẩm và kỹ thuật tập trung vào công cụ số, dữ liệu và trải nghiệm người dùng.",
  },
  {
    id: "fpt",
    name: "FPT Software",
    industry: "Phát triển phần mềm",
    location: "Đà Nẵng",
    size: "Dữ liệu minh hoạ",
    description:
      "Môi trường công nghệ với các dự án phát triển phần mềm cho nhiều lĩnh vực.",
  },
  {
    id: "shopee",
    name: "Shopee",
    industry: "Thương mại điện tử",
    location: "TP. Hồ Chí Minh",
    size: "Dữ liệu minh hoạ",
    description:
      "Đội ngũ sản phẩm, vận hành và kinh doanh trong lĩnh vực thương mại điện tử.",
  },
  {
    id: "vingroup",
    name: "Vingroup",
    industry: "Công nghệ và dịch vụ",
    location: "Hà Nội",
    size: "Dữ liệu minh hoạ",
    description:
      "Các nhóm đa ngành cùng phát triển sản phẩm và dịch vụ hướng đến cuộc sống hiện đại.",
  },
  {
    id: "momo",
    name: "MoMo",
    industry: "Công nghệ tài chính",
    location: "TP. Hồ Chí Minh",
    size: "Dữ liệu minh hoạ",
    description:
      "Sản phẩm tài chính số với các nhóm kỹ thuật, marketing, vận hành và phân tích.",
  },
  {
    id: "tiki",
    name: "Tiki",
    industry: "Thương mại điện tử",
    location: "Linh hoạt",
    size: "Dữ liệu minh hoạ",
    description:
      "Nhóm sản phẩm số chú trọng trải nghiệm mua sắm và dịch vụ khách hàng.",
  },
  {
    id: "brightmind",
    name: "BrightMind",
    industry: "Tài chính",
    location: "TP. Hồ Chí Minh",
    size: "Dữ liệu minh hoạ",
    description:
      "Doanh nghiệp hư cấu trong bản demo, giới thiệu vai trò phân tích và lập kế hoạch tài chính.",
  },
  {
    id: "sunrise",
    name: "Sunrise Academy",
    industry: "Giáo dục",
    location: "Hà Nội",
    size: "Dữ liệu minh hoạ",
    description:
      "Đơn vị mô phỏng trong bản demo, xây dựng chương trình học tiếng Anh thực hành.",
  },
  {
    id: "carecircle",
    name: "CareCircle",
    industry: "Y tế – Sức khỏe",
    location: "Hà Nội",
    size: "Dữ liệu minh họa",
    description: "Doanh nghiệp hư cấu trong bản demo, giới thiệu hoạt động hỗ trợ sức khỏe cộng đồng.",
  },
  {
    id: "nextgen",
    name: "NextGen",
    industry: "Dịch vụ khách hàng",
    location: "Linh hoạt",
    size: "Dữ liệu minh họa",
    description: "Doanh nghiệp hư cấu trong bản demo, giới thiệu vai trò hỗ trợ khách hàng từ xa.",
  },
];

const guides = [
  {
    id: "cv-that-an-tuong",
    category: "Hồ sơ nghề nghiệp",
    title: "CV rõ ràng giúp nhà tuyển dụng nhìn thấy thế mạnh của bạn",
    time: "5 phút đọc",
    text: "Một CV tốt không cần nhiều hiệu ứng. Hãy ưu tiên thông tin liên hệ, kinh nghiệm liên quan và kết quả cụ thể.",
    sections: [
      "Bắt đầu với vị trí bạn đang hướng đến. Mỗi phiên bản CV nên thể hiện vì sao kinh nghiệm của bạn phù hợp với vai trò đó.",
      "Mô tả việc đã làm bằng hành động và kết quả. Nếu có thể, hãy thêm con số giúp người đọc hiểu quy mô hoặc tác động.",
      "Đọc lại lỗi chính tả, kiểm tra thông tin liên hệ và giữ định dạng nhất quán trước khi gửi.",
    ],
  },
  {
    id: "phong-van-tu-tin",
    category: "Phỏng vấn",
    title: "Chuẩn bị cho buổi phỏng vấn bằng những câu chuyện thật",
    time: "4 phút đọc",
    text: "Một vài ví dụ cụ thể về cách bạn xử lý công việc sẽ giúp câu trả lời tự nhiên và dễ nhớ hơn.",
    sections: [
      "Đọc kỹ mô tả công việc và ghi lại những kỹ năng được nhắc đến nhiều nhất.",
      "Chuẩn bị hai hoặc ba câu chuyện ngắn về tình huống, hành động và kết quả. Chọn ví dụ thật, kể theo cách dễ hiểu.",
      "Cuối buổi, hỏi về công việc hằng ngày, cách nhóm phối hợp và tiêu chí thành công trong những tháng đầu.",
    ],
  },
  {
    id: "tim-viec-co-chon-loc",
    category: "Tìm việc",
    title: "Lập kế hoạch tìm việc vừa sức và có trọng tâm",
    time: "6 phút đọc",
    text: "Một lịch tìm việc đều đặn giúp bạn theo dõi tiến độ mà không phải gửi hồ sơ theo cách vội vàng.",
    sections: [
      "Xác định ba tiêu chí quan trọng nhất, chẳng hạn lĩnh vực, địa điểm và mức độ kinh nghiệm.",
      "Chọn một khoảng thời gian cố định để xem tin mới, điều chỉnh CV và ghi lại các hồ sơ đã gửi.",
      "Sau mỗi buổi phỏng vấn hoặc lần ứng tuyển, ghi chú điều bạn học được để chuẩn bị tốt hơn cho lần tiếp theo.",
    ],
  },
];

function readStore(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    if (saved) return JSON.parse(saved);
    if (key === "worknest.user") {
      const sessionUser = sessionStorage.getItem(key);
      return sessionUser ? JSON.parse(sessionUser) : fallback;
    }
    return fallback;
  } catch (error) {
    return fallback;
  }
}

function writeStore(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, function (character) {
    const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return entities[character];
  });
}

function getAllJobs() {
  const removedIds = readStore("worknest.removedJobIds", []);
  const statuses = readStore("worknest.jobStatuses", {});
  return jobs.concat(readStore("worknest.postedJobs", [])).map(function (job) {
    return Object.assign({}, job, { status: statuses[job.id] || job.status || "Đã duyệt" });
  }).filter(function (job) {
    return !removedIds.includes(job.id) && job.status === "Đã duyệt";
  });
}

function getAllCompanies() {
  const removedIds = readStore("worknest.removedCompanyIds", []);
  return companies.concat(readStore("worknest.postedCompanies", [])).filter(function (company) {
    return !removedIds.includes(company.id);
  });
}

function getJobById(id) {
  return getAllJobs().find(function (job) { return job.id === id; });
}

function getCompanyById(id) {
  return getAllCompanies().find(function (company) { return company.id === id; });
}

function categoryName(id) {
  const category = categories.find(function (item) { return item.id === id; });
  return category ? category.name : "Khác";
}

function companyMonogram(name) {
  return String(name || "W").split(/\s+/).slice(0, 2).map(function (part) {
    return part.charAt(0);
  }).join("").toUpperCase();
}

function jobCardMarkup(job) {
  const saved = readStore("worknest.savedJobs", []);
  const isSaved = saved.includes(job.id);
  return `<article class="job-result-card">
    <div class="job-result-logo">${escapeHTML(job.logo || companyMonogram(job.company))}</div>
    <div class="job-result-main">
      <p class="job-result-kicker">${escapeHTML(job.company)} <span>· ${escapeHTML(categoryName(job.category))}</span></p>
      <h2><a href="job-details.html?id=${encodeURIComponent(job.id)}">${escapeHTML(job.title)}</a></h2>
      <p class="job-result-description">${escapeHTML(job.description)}</p>
      <div class="job-result-tags"><span>⌖ ${escapeHTML(job.city)}</span><span>◷ ${escapeHTML(job.type)}</span><span>${escapeHTML(job.salary)} / tháng</span></div>
    </div>
    <button class="save-button" type="button" data-save-job="${escapeHTML(job.id)}" aria-label="${isSaved ? "Bỏ lưu" : "Lưu"} ${escapeHTML(job.title)}" aria-pressed="${isSaved}">${isSaved ? "♥" : "♡"}</button>
    <a class="job-result-apply" href="job-details.html?id=${encodeURIComponent(job.id)}">Xem việc làm <span>→</span></a>
  </article>`;
}

function showMessage(element, message, kind) {
  if (!element) return;
  element.textContent = message;
  element.className = `form-status ${kind || ""}`;
}

function initializeMobileMenu() {
  const toggle = document.querySelector(".mobile-menu-toggle");
  const nav = document.querySelector(".main-nav");
  const pageMap = { "index.html": "home", "find-jobs.html": "jobs", "categories.html": "categories", "companies.html": "companies", "career-advice.html": "guides", "about-us.html": "about", "contact.html": "contact" };
  const activePage = pageMap[window.location.pathname.split("/").pop() || "index.html"];
  if (activePage) document.querySelectorAll(".nav-link[data-page]").forEach(function (link) {
    const active = link.dataset.page === activePage;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  if (!toggle || !nav) return;
  toggle.addEventListener("click", function () {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("is-open", !expanded);
  });
}

function initializeHeaderAccount() {
  const user = readStore("worknest.user", null);
  const actions = document.querySelector(".header-actions");
  if (!actions) return;
  const employerLink = document.createElement("a");
  employerLink.className = "button button-quiet employer-link";
  employerLink.href = "post-job.html";
  employerLink.textContent = "Đăng tin";
  if (!actions.querySelector('a[href="post-job.html"]')) actions.prepend(employerLink);
  if (!user) return;
  const loginLink = actions.querySelector('a[href="login.html"]');
  const registerLink = actions.querySelector('a[href="register.html"]');
  if (loginLink) loginLink.remove();
  if (registerLink) registerLink.remove();
  const profileLink = document.createElement("a");
  profileLink.className = "button button-quiet";
  profileLink.href = "account.html";
  profileLink.textContent = user.name || "Tài khoản";
  const logoutButton = document.createElement("button");
  logoutButton.className = "button button-quiet logout-button";
  logoutButton.type = "button";
  logoutButton.textContent = "Đăng xuất";
  logoutButton.addEventListener("click", function () {
    localStorage.removeItem("worknest.user");
    sessionStorage.removeItem("worknest.user");
    window.location.reload();
  });
  actions.append(profileLink, logoutButton);
}

function initializeHomePage() {
  const page = document.querySelector(".hero");
  if (!page) return;
  const allJobs = getAllJobs();
  document.querySelectorAll("[data-job-count]").forEach(function (node) {
    node.textContent = allJobs.length.toLocaleString("vi-VN");
  });
  document.querySelectorAll("[data-company-count]").forEach(function (node) {
    node.textContent = getAllCompanies().length.toLocaleString("vi-VN");
  });
  document.querySelectorAll("[data-application-count]").forEach(function (node) {
    node.textContent = readStore("worknest.applications", []).length.toLocaleString("vi-VN");
  });
  const featuredGrid = document.querySelector(".job-grid");
  if (featuredGrid) featuredGrid.innerHTML = allJobs.slice(0, 4).map(function (job) {
    const saved = readStore("worknest.savedJobs", []).includes(job.id);
    return `<article class="job-card" data-job-id="${escapeHTML(job.id)}"><div class="job-top"><div class="company-logo">${escapeHTML(job.logo || companyMonogram(job.company))}</div><button class="save-button" data-save-job="${escapeHTML(job.id)}" type="button" aria-label="Lưu việc làm" aria-pressed="${saved}">${saved ? "♥" : "♡"}</button></div><p class="company-name"><a href="company-details.html?id=${encodeURIComponent(job.companyId || "")}">${escapeHTML(job.company)}</a></p><h3><a href="job-details.html?id=${encodeURIComponent(job.id)}">${escapeHTML(job.title)}</a></h3><div class="job-meta"><span>${escapeHTML(job.city)}</span><strong>${escapeHTML(job.salary)} <small>/ tháng</small></strong></div><div class="job-card-foot"><a href="job-details.html?id=${encodeURIComponent(job.id)}" class="apply-link">Xem chi tiết</a></div></article>`;
  }).join("");
  const searchForm = document.querySelector("#home-search");
  if (searchForm) {
    searchForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const values = new FormData(searchForm);
      const query = new URLSearchParams();
      if (values.get("q")) query.set("q", values.get("q"));
      if (values.get("location")) query.set("location", values.get("location"));
      if (values.get("type")) query.set("type", values.get("type"));
      window.location.href = `find-jobs.html?${query.toString()}`;
    });
  }
  const newsletter = document.querySelector("#newsletter-form");
  if (newsletter) {
    newsletter.addEventListener("submit", function (event) {
      event.preventDefault();
      const email = new FormData(newsletter).get("email").trim();
      const subscriptions = readStore("worknest.newsletter", []);
      if (!subscriptions.includes(email)) subscriptions.push(email);
      writeStore("worknest.newsletter", subscriptions);
      newsletter.reset();
      showMessage(newsletter.querySelector(".form-status"), "Cảm ơn bạn! Email đã được lưu trong bản demo này.", "success");
    });
  }
  const footer = document.querySelector(".newsletter");
  if (footer && !document.querySelector(".home-extra-sections")) {
    footer.insertAdjacentHTML("beforebegin", homeSectionsMarkup());
    page.insertAdjacentElement("afterend", document.querySelector(".trusted-strip"));
  }
}

const guideAnchors = { "cv-that-an-tuong": "cv-guide", "phong-van-tu-tin": "interview-guide", "tim-viec-co-chon-loc": "search-guide" };

function homeSectionsMarkup() {
  const featuredCompanies = getAllCompanies().slice(0, 4);
  const featuredGuides = guides.slice(0, 3);
  return `<div class="home-extra-sections">
    <section class="section-wrap trusted-strip"><div><strong>Được giới thiệu trên Worknest</strong><small>Tên doanh nghiệp và tin tuyển dụng dưới đây là dữ liệu minh họa.</small></div>${featuredCompanies.slice(0, 4).map(function (company) {
      return `<a href="company-details.html?id=${encodeURIComponent(company.id)}"><span class="company-monogram">${escapeHTML(companyMonogram(company.name))}</span><strong>${escapeHTML(company.name)}</strong><small>${getAllJobs().filter(function (job) { return job.companyId === company.id; }).length} tin mẫu</small></a>`;
    }).join("")}</section>
    <section class="section-wrap company-feature-section"><div class="section-heading"><div><p class="section-kicker">NƠI LÀM VIỆC</p><h2>Doanh nghiệp nổi bật</h2></div><a class="text-link" href="companies.html">Xem tất cả <span>↗</span></a></div><div class="home-company-grid">${featuredCompanies.map(function (company) {
      return `<a class="home-company-card" href="company-details.html?id=${encodeURIComponent(company.id)}"><span class="company-monogram">${escapeHTML(companyMonogram(company.name))}</span><span><strong>${escapeHTML(company.name)}</strong><small>${escapeHTML(company.industry)} · ${escapeHTML(company.location)}</small><small>${getAllJobs().filter(function (job) { return job.companyId === company.id; }).length} tin mẫu</small></span><span class="home-card-arrow">→</span></a>`;
    }).join("")}</div></section>
    <section class="section-wrap how-it-works"><div class="section-heading"><div><p class="section-kicker">BẮT ĐẦU THẬT ĐƠN GIẢN</p><h2>Ba bước để tiến về phía trước</h2></div></div><div class="steps-grid"><article><b>01</b><h3>Tạo hồ sơ</h3><p>Ghi lại thế mạnh và mục tiêu nghề nghiệp của bạn.</p></article><article><b>02</b><h3>Tìm công việc phù hợp</h3><p>Lọc cơ hội theo lĩnh vực, địa điểm và hình thức làm việc.</p></article><article><b>03</b><h3>Ứng tuyển và theo dõi</h3><p>Lưu tin quan tâm và xem trạng thái trong hồ sơ cá nhân.</p></article></div></section>
    <section class="section-wrap cv-promo"><div class="cv-promo-copy"><p class="section-kicker">HỒ SƠ SẴN SÀNG</p><h2>Biến kinh nghiệm thành một CV rõ ràng.</h2><p>Gom thông tin, kỹ năng và dự án vào bố cục dễ đọc. Bản nháp được lưu trên thiết bị của bạn.</p><a class="button button-primary" href="create-cv.html">Tạo CV của bạn <span>→</span></a></div><div class="cv-promo-art" aria-hidden="true"><img src="image/icons/cv-sheet.svg" alt=""><span>CV<br>WORKNEST</span></div></section>
    <section class="section-wrap home-guides"><div class="section-heading"><div><p class="section-kicker">GÓC PHÁT TRIỂN</p><h2>Mẹo nhỏ cho hành trình nghề nghiệp</h2></div><a class="text-link" href="career-advice.html">Đọc cẩm nang <span>↗</span></a></div><div class="home-guide-grid">${featuredGuides.map(function (guide) {
      return `<article><p>${escapeHTML(guide.category)} · ${escapeHTML(guide.time)}</p><h3>${escapeHTML(guide.title)}</h3><a href="career-advice.html#${guideAnchors[guide.id]}">Đọc bài viết →</a></article>`;
    }).join("")}</div></section>
    <section class="section-wrap home-cta"><div><p class="section-kicker">BƯỚC TIẾP THEO CỦA BẠN</p><h2>Sẵn sàng tìm cơ hội phù hợp?</h2><p>Tạo hồ sơ, khám phá công việc và theo dõi những vị trí bạn quan tâm.</p></div><a class="button button-primary" href="register.html">Bắt đầu ngay <span>→</span></a><img src="image/icons/pixel-heart-sparkle.svg" alt="" aria-hidden="true"></section>
  </div>`;
}

function initializeJobSearchPage() {
  const list = document.querySelector(".static-job-list");
  if (!list) return;
  list.classList.add("job-results");
  const params = new URLSearchParams(window.location.search);
  const categoryOptions = categories.map(function (category) {
    const selected = params.get("category") === category.id ? "selected" : "";
    return `<option value="${escapeHTML(category.id)}" ${selected}>${escapeHTML(category.name)}</option>`;
  }).join("");
  const typeOptions = [...new Set(getAllJobs().map(function (job) { return job.type; }))].map(function (type) {
    return `<option value="${escapeHTML(type)}" ${params.get("type") === type ? "selected" : ""}>${escapeHTML(type)}</option>`;
  }).join("");
  list.insertAdjacentHTML("beforebegin", `<form class="job-filter-panel" id="job-filter-form">
    <label class="filter-keyword">Từ khóa<input name="q" type="search" placeholder="Chức danh, kỹ năng hoặc công ty" value="${escapeHTML(params.get("q") || "")}"></label>
    <label>Địa điểm<select name="location"><option value="">Mọi địa điểm</option>${[...new Set(getAllJobs().map(function (job) { return job.city; }))].map(function (city) { return `<option ${params.get("location") === city ? "selected" : ""}>${escapeHTML(city)}</option>`; }).join("")}</select></label>
    <label>Ngành nghề<select name="category"><option value="">Tất cả ngành</option>${categoryOptions}</select></label>
    <label>Hình thức<select name="type"><option value="">Mọi hình thức</option>${typeOptions}</select></label>
    <label>Mức lương<select name="salary"><option value="">Mọi mức lương</option><option value="under15">Dưới 15 triệu</option><option value="15to30">15–30 triệu</option><option value="over30">Trên 30 triệu</option></select></label>
    <label>Kinh nghiệm<select name="experience"><option value="">Mọi kinh nghiệm</option><option value="junior">Mới tốt nghiệp – 2 năm</option><option value="mid">2–4 năm</option><option value="senior">Trên 4 năm</option></select></label>
    <label>Sắp xếp<select name="sort"><option value="recent">Mới cập nhật</option><option value="salary">Lương cao trước</option><option value="title">Tên công việc A–Z</option></select></label>
    <button class="button button-primary" type="reset">Xóa bộ lọc</button>
  </form><div class="results-toolbar"><p id="job-result-count" aria-live="polite"></p><span>Dữ liệu tuyển dụng minh họa cho bản demo.</span></div>`);
  list.innerHTML = `<div id="job-result-items" class="job-result-list"></div><nav id="job-pagination" class="job-pagination" aria-label="Phân trang kết quả"></nav>`;
  const form = document.querySelector("#job-filter-form");
  form.addEventListener("input", renderJobResults);
  form.addEventListener("change", renderJobResults);
  form.addEventListener("reset", function () {
    window.setTimeout(function () {
      form.elements.q.value = "";
      form.elements.category.value = "";
      form.elements.location.value = "";
      form.elements.type.value = "";
      form.elements.salary.value = "";
      form.elements.experience.value = "";
      form.elements.sort.value = "recent";
      renderJobResults();
    }, 0);
  });
  renderJobResults();
}

function renderJobResults() {
  const form = document.querySelector("#job-filter-form");
  const resultTarget = document.querySelector("#job-result-items");
  if (!form || !resultTarget) return;
  const values = new FormData(form);
  const keyword = String(values.get("q") || "").trim().toLowerCase();
  let matchingJobs = getAllJobs().filter(function (job) {
    const searchable = [job.title, job.company, job.description, job.skills, job.city].join(" ").toLowerCase();
    const salaryValues = String(job.salary).match(/[\d.]+/g) || [0];
    const minimumSalary = Number(salaryValues[0]);
    const maximumSalary = Number(salaryValues[1] || salaryValues[0]);
    const experienceValues = String(job.level).match(/[\d.]+/g) || [0];
    const minimumExperience = String(job.level).toLowerCase().includes("mới") ? 0 : Number(experienceValues[0]);
    const maximumExperience = Number(experienceValues[1] || experienceValues[0]);
    const salaryGroup = values.get("salary");
    const salaryMatches = !salaryGroup || (salaryGroup === "under15" && maximumSalary < 15) || (salaryGroup === "15to30" && maximumSalary >= 15 && minimumSalary <= 30) || (salaryGroup === "over30" && maximumSalary > 30);
    const experienceGroup = values.get("experience");
    const experienceMatches = !experienceGroup || (experienceGroup === "junior" && maximumExperience <= 2) || (experienceGroup === "mid" && minimumExperience <= 4 && maximumExperience >= 2) || (experienceGroup === "senior" && maximumExperience > 4);
    return (!keyword || searchable.includes(keyword)) && (!values.get("location") || job.city === values.get("location")) && (!values.get("category") || job.category === values.get("category")) && (!values.get("type") || job.type === values.get("type")) && salaryMatches && experienceMatches;
  });
  if (values.get("sort") === "salary") matchingJobs.sort(function (a, b) {
    return Number((String(b.salary).match(/[\d.]+/) || [0])[0]) - Number((String(a.salary).match(/[\d.]+/) || [0])[0]);
  });
  if (values.get("sort") === "title") matchingJobs.sort(function (a, b) { return a.title.localeCompare(b.title); });
  const pageSize = 5;
  const pageCount = Math.max(1, Math.ceil(matchingJobs.length / pageSize));
  let pageNumber = Number(document.querySelector("#job-pagination")?.dataset.page || 1);
  pageNumber = Math.min(pageNumber, pageCount);
  document.querySelector("#job-pagination").dataset.page = pageNumber;
  const visibleJobs = matchingJobs.slice((pageNumber - 1) * pageSize, pageNumber * pageSize);
  resultTarget.innerHTML = visibleJobs.length ? visibleJobs.map(jobCardMarkup).join("") : `<div class="static-card static-empty"><span class="static-empty-icon">⌕</span><h2>Chưa tìm thấy việc làm phù hợp</h2><p>Hãy thử đổi từ khóa hoặc bỏ bớt một vài bộ lọc.</p></div>`;
  const count = document.querySelector("#job-result-count");
  count.textContent = `${matchingJobs.length} vị trí phù hợp`;
  const pagination = document.querySelector("#job-pagination");
  pagination.innerHTML = Array.from({ length: pageCount }, function (_, index) {
    const page = index + 1;
    return `<button type="button" class="${page === pageNumber ? "is-current" : ""}" data-page="${page}" aria-label="Trang ${page}" aria-current="${page === pageNumber ? "page" : "false"}">${page}</button>`;
  }).join("");
}

function initializeSavedJobs() {
  document.addEventListener("click", function (event) {
    const button = event.target.closest("[data-save-job]");
    if (!button) return;
    const id = button.dataset.saveJob;
    let saved = readStore("worknest.savedJobs", []);
    if (saved.includes(id)) saved = saved.filter(function (savedId) { return savedId !== id; });
    else saved.push(id);
    writeStore("worknest.savedJobs", saved);
    document.querySelectorAll(`[data-save-job="${CSS.escape(id)}"]`).forEach(function (item) {
      const isSaved = saved.includes(id);
      item.textContent = isSaved ? "♥" : "♡";
      item.setAttribute("aria-pressed", String(isSaved));
      item.setAttribute("aria-label", `${isSaved ? "Bỏ lưu" : "Lưu"} ${getJobById(id)?.title || "việc làm"}`);
    });
  });
  const pagination = document.querySelector("#job-pagination");
  if (pagination) pagination.addEventListener("click", function (event) {
    const button = event.target.closest("[data-page]");
    if (!button) return;
    pagination.dataset.page = button.dataset.page;
    renderJobResults();
    document.querySelector(".results-toolbar")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function initializeJobDetailsPage() {
  const page = document.querySelector(".static-page");
  if (!page || !window.location.pathname.endsWith("job-details.html")) return;
  const requestedId = new URLSearchParams(window.location.search).get("id") || window.location.hash.slice(1);
  const job = getJobById(requestedId) || getAllJobs()[0];
  const relatedJobs = getAllJobs().filter(function (item) {
    return item.id !== job.id && (item.category === job.category || item.companyId === job.companyId);
  }).slice(0, 3);
  const saved = readStore("worknest.savedJobs", []).includes(job.id);
  page.innerHTML = `<div class="job-detail-layout">
    <div class="job-detail-main">
      <a class="back-link" href="find-jobs.html">← Quay lại danh sách</a>
      <article class="static-card job-detail-heading"><div class="job-result-logo">${escapeHTML(job.logo || companyMonogram(job.company))}</div><div><p class="static-kicker">${escapeHTML(categoryName(job.category))} · ${escapeHTML(job.city)}</p><h1>${escapeHTML(job.title)}</h1><p>${escapeHTML(job.company)} · ${escapeHTML(job.type)} · ${escapeHTML(job.level)}</p></div><button class="save-button" data-save-job="${escapeHTML(job.id)}" type="button" aria-pressed="${saved}">${saved ? "♥" : "♡"}<span class="sr-only">Lưu việc làm</span></button>
      <div class="job-detail-actions"><button class="button button-primary" type="button" data-apply-job="${escapeHTML(job.id)}">Ứng tuyển ngay <span>→</span></button><span class="job-salary">${escapeHTML(job.salary)} / tháng</span></div></article>
      <article class="static-card job-detail-content"><h2>Giới thiệu công việc</h2><p>${escapeHTML(job.description)}</p><h2>Trách nhiệm</h2><ul><li>Phối hợp với nhóm liên quan để hoàn thành mục tiêu công việc.</li><li>Chia sẻ tiến độ và chủ động đề xuất cách cải thiện quy trình.</li><li>Đóng góp vào chất lượng sản phẩm hoặc dịch vụ của nhóm.</li></ul><h2>Yêu cầu</h2><p>${escapeHTML(job.requirements?.join(" ") || job.skills || "Kinh nghiệm phù hợp với vị trí.")}</p><h2>Kỹ năng liên quan</h2><p>${escapeHTML(job.skills || "Kỹ năng chuyên môn theo vị trí.")}</p><h2>Quyền lợi</h2><ul>${(job.benefits || ["Môi trường làm việc hỗ trợ", "Cơ hội học hỏi và phát triển"]).map(function (benefit) { return `<li>${escapeHTML(benefit)}</li>`; }).join("")}</ul><p class="demo-data-note">Tin tuyển dụng mẫu, dùng để minh họa cách Worknest hoạt động.</p></article>
      <div class="static-card application-panel" id="application-panel" hidden></div>
    </div>
    <aside class="job-detail-aside"><article class="static-card"><p class="static-kicker">DOANH NGHIỆP</p><h2>${escapeHTML(job.company)}</h2><p>${escapeHTML(job.categoryName || categoryName(job.category))} · ${escapeHTML(job.city)}</p><a class="static-link" href="company-details.html?id=${encodeURIComponent(job.companyId || "")}">Xem trang doanh nghiệp <span>→</span></a></article><article class="static-card"><h2>Công việc liên quan</h2>${relatedJobs.length ? relatedJobs.map(function (item) { return `<p><a class="related-job-link" href="job-details.html?id=${encodeURIComponent(item.id)}"><strong>${escapeHTML(item.title)}</strong><small>${escapeHTML(item.company)} · ${escapeHTML(item.city)}</small></a></p>`; }).join("") : `<p>Chưa có vị trí tương tự trong dữ liệu mẫu.</p>`}</article></aside>
  </div>`;
}

function openApplicationForm(jobId) {
  const panel = document.querySelector("#application-panel");
  const job = getJobById(jobId);
  if (!panel || !job) return;
  const user = readStore("worknest.user", {});
  panel.hidden = false;
  panel.innerHTML = `<h2>Ứng tuyển ${escapeHTML(job.title)}</h2><p class="form-help">Thông tin sẽ được lưu trong trình duyệt này để minh họa quy trình.</p><form id="application-form" class="simple-form"><label>Họ và tên<input name="name" autocomplete="name" value="${escapeHTML(user.name || "")}" required></label><label>Email<input name="email" type="email" autocomplete="email" value="${escapeHTML(user.email || "")}" required></label><label>Đường dẫn CV hoặc portfolio<input name="cv" type="url" placeholder="https://... (không bắt buộc)"></label><label>Lời nhắn<textarea name="message" rows="4" placeholder="Chia sẻ ngắn gọn về sự phù hợp của bạn"></textarea></label><div class="form-actions"><button class="button button-primary" type="submit">Gửi hồ sơ</button><button class="button button-quiet" type="button" data-close-application>Đóng</button></div><p class="form-status" aria-live="polite"></p></form>`;
  panel.scrollIntoView({ behavior: "smooth", block: "center" });
}

function initializeApplicationActions() {
  document.addEventListener("click", function (event) {
    const applyButton = event.target.closest("[data-apply-job]");
    if (applyButton) openApplicationForm(applyButton.dataset.applyJob);
    if (event.target.closest("[data-close-application]")) {
      const panel = document.querySelector("#application-panel");
      if (panel) panel.hidden = true;
    }
  });
  document.addEventListener("submit", function (event) {
    if (event.target.id !== "application-form") return;
    event.preventDefault();
    const form = event.target;
    const values = Object.fromEntries(new FormData(form).entries());
    const jobId = new URLSearchParams(window.location.search).get("id") || window.location.hash.slice(1) || getAllJobs()[0].id;
    const applications = readStore("worknest.applications", []);
    const alreadyApplied = applications.some(function (application) { return application.jobId === jobId && application.email === values.email; });
    if (alreadyApplied) {
      showMessage(form.querySelector(".form-status"), "Bạn đã gửi hồ sơ cho vị trí này trong bản demo.", "error");
      return;
    }
    applications.unshift({ id: `application-${Date.now()}`, jobId: jobId, name: values.name, email: values.email, cv: values.cv, message: values.message, status: "Đã nhận hồ sơ", submittedAt: new Date().toLocaleDateString("vi-VN") });
    writeStore("worknest.applications", applications);
    showMessage(form.querySelector(".form-status"), "Hồ sơ đã được lưu. Bạn có thể theo dõi tại mục Việc làm của tôi.", "success");
    form.querySelector('button[type="submit"]').disabled = true;
  });
}

function initializeMyApplicationsPage() {
  const page = document.querySelector(".static-page");
  if (!page || !window.location.pathname.endsWith("my-applications.html")) return;
  const savedIds = readStore("worknest.savedJobs", []);
  const currentUser = readStore("worknest.user", null);
  const allApplications = readStore("worknest.applications", []);
  const applications = currentUser ? allApplications.filter(function (application) { return application.email === currentUser.email; }) : allApplications;
  const savedJobs = savedIds.map(getJobById).filter(Boolean);
  const applicationCards = applications.map(function (application) {
    const job = getJobById(application.jobId);
    if (!job) return "";
    return `<article class="application-card"><div><p class="static-kicker">${escapeHTML(application.submittedAt || "")}</p><h3>${escapeHTML(job.title)}</h3><p>${escapeHTML(job.company)} · ${escapeHTML(job.city)}</p></div><span class="status-pill">${escapeHTML(application.status || "Đã nhận hồ sơ")}</span></article>`;
  }).join("");
  const savedCards = savedJobs.length ? `<div class="job-result-list">${savedJobs.map(jobCardMarkup).join("")}</div>` : `<div class="static-card static-empty"><span class="static-empty-icon">♡</span><h3>Chưa có việc làm đã lưu</h3><p>Nhấn biểu tượng trái tim trên một tin tuyển dụng để lưu lại.</p><a class="static-button" href="find-jobs.html">Khám phá việc làm</a></div>`;
  const submitted = applicationCards || `<div class="static-card static-empty"><span class="static-empty-icon">↗</span><h3>Chưa có hồ sơ ứng tuyển</h3><p>Khi gửi hồ sơ cho một vị trí, trạng thái sẽ được cập nhật tại đây.</p><a class="static-button" href="find-jobs.html">Tìm việc phù hợp</a></div>`;
  page.innerHTML = `<div class="static-heading"><p class="static-kicker">HỒ SƠ CỦA BẠN</p><h1>Việc làm của tôi</h1><p>Theo dõi các vị trí đã lưu và hồ sơ đã gửi. Thông tin được lưu trên thiết bị này.</p></div><section class="my-jobs-section"><h2>Hồ sơ ứng tuyển <span>${applications.length}</span></h2><div class="application-list">${submitted}</div></section><section class="my-jobs-section"><h2>Việc làm đã lưu <span>${savedJobs.length}</span></h2>${savedCards}</section>`;
}

function initializeCategoriesPage() {
  if (!window.location.pathname.endsWith("categories.html")) return;
  const cards = document.querySelectorAll(".static-category");
  cards.forEach(function (card, index) {
    const category = categories[index];
    if (!category) return;
    const count = getAllJobs().filter(function (job) { return job.category === category.id; }).length;
    card.href = `find-jobs.html?category=${encodeURIComponent(category.id)}`;
    card.insertAdjacentHTML("beforeend", `<span class="category-job-count">${count} vị trí trong dữ liệu mẫu</span>`);
  });
}

function initializeCompaniesPage() {
  if (!window.location.pathname.endsWith("companies.html")) return;
  const page = document.querySelector(".static-page");
  const cards = [...document.querySelectorAll(".static-company")];
  if (!page || !cards.length) return;
  getAllCompanies().forEach(function (company) {
    if (cards.some(function (card) { return card.querySelector("h2")?.textContent.trim() === company.name; })) return;
    const card = document.createElement("article");
    card.className = "static-card static-company";
    card.innerHTML = `<span class="static-monogram">${escapeHTML(companyMonogram(company.name))}</span><h2>${escapeHTML(company.name)}</h2><p>${escapeHTML(company.industry)} · ${escapeHTML(company.location)}</p><a class="static-link" href="company-details.html?id=${encodeURIComponent(company.id)}">Xem doanh nghiệp →</a>`;
    page.querySelector(".static-grid")?.append(card);
  });
  const allCompanyCards = [...document.querySelectorAll(".static-company")];
  page.querySelector(".static-heading")?.insertAdjacentHTML("afterend", `<div class="company-search"><label>Tìm doanh nghiệp<input id="company-search-input" type="search" placeholder="Tên hoặc lĩnh vực"></label><label>Lĩnh vực<select id="company-industry-filter"><option value="">Tất cả lĩnh vực</option>${[...new Set(getAllCompanies().map(function (company) { return company.industry; }))].map(function (industry) { return `<option>${escapeHTML(industry)}</option>`; }).join("")}</select></label><p class="demo-data-note">Danh sách doanh nghiệp trong trang là dữ liệu minh họa, không xác nhận quan hệ đối tác.</p></div>`);
  allCompanyCards.forEach(function (card) {
    const name = card.querySelector("h2")?.textContent.trim() || "";
    const company = getAllCompanies().find(function (item) { return item.name === name; });
    if (company) {
      card.dataset.companyName = company.name.toLowerCase();
      card.dataset.companyIndustry = company.industry;
      card.dataset.companyId = company.id;
      card.querySelector(".static-link")?.setAttribute("href", `company-details.html?id=${encodeURIComponent(company.id)}`);
      card.querySelector(".static-link").textContent = "Xem doanh nghiệp →";
      card.querySelector(".static-link").classList.add("company-detail-link");
      if (!card.querySelector(".company-summary")) {
        const roleCount = getAllJobs().filter(function (job) { return job.companyId === company.id; }).length;
        card.insertAdjacentHTML("beforeend", `<p class="company-summary">${escapeHTML(company.description)}</p><p class="company-job-count">${roleCount} tin tuyển dụng mẫu</p>`);
      }
    } else card.hidden = true;
  });
  const update = function () {
    const query = document.querySelector("#company-search-input").value.trim().toLowerCase();
    const industry = document.querySelector("#company-industry-filter").value;
    allCompanyCards.forEach(function (card) {
      const visible = (!query || `${card.dataset.companyName} ${card.dataset.companyIndustry}`.toLowerCase().includes(query)) && (!industry || card.dataset.companyIndustry === industry);
      card.hidden = !visible;
    });
  };
  document.querySelector("#company-search-input").addEventListener("input", update);
  document.querySelector("#company-industry-filter").addEventListener("change", update);
  const companyId = new URLSearchParams(window.location.search).get("company");
  if (companyId) window.location.replace(`company-details.html?id=${encodeURIComponent(companyId)}`);
}

function initializeCompanyDetailsPage() {
  if (!window.location.pathname.endsWith("company-details.html")) return;
  const page = document.querySelector("#page-content");
  if (!page) return;
  const companyId = new URLSearchParams(window.location.search).get("id");
  const company = getCompanyById(companyId) || getAllCompanies()[0];
  const companyJobs = getAllJobs().filter(function (job) { return job.companyId === company.id; });
  const followed = readStore("worknest.followedCompanies", []).includes(company.id);
  page.innerHTML = `<section class="static-page company-detail-page"><a class="back-link" href="companies.html">← Tất cả doanh nghiệp</a><div class="company-cover"><div class="company-cover-mark">${escapeHTML(companyMonogram(company.name))}</div><div><p class="static-kicker">${escapeHTML(company.industry)}</p><h1>${escapeHTML(company.name)}</h1><p>${escapeHTML(company.location)} · ${escapeHTML(company.size || "Quy mô chưa cung cấp")}</p></div><button class="button button-primary" type="button" data-follow-company="${escapeHTML(company.id)}" aria-pressed="${followed}">${followed ? "Đang theo dõi" : "Theo dõi doanh nghiệp"}</button></div><p class="demo-data-note">Thông tin doanh nghiệp trên trang này là dữ liệu minh họa.</p><div class="company-about-grid"><article class="static-card"><h2>Về doanh nghiệp</h2><p>${escapeHTML(company.description)}</p><h3>Văn hóa và cách làm việc</h3><p>Hãy xem mô tả của từng vị trí để tìm hiểu kỳ vọng, nhóm làm việc và quyền lợi cụ thể.</p><h3>Thông tin</h3><p>${escapeHTML(company.industry)} · ${escapeHTML(company.location)} · ${escapeHTML(company.size || "Quy mô chưa cung cấp")}</p></article><article class="static-card"><h2>Vị trí đang giới thiệu</h2><p>${companyJobs.length} vị trí trong bộ dữ liệu mẫu</p>${companyJobs.length ? companyJobs.map(function (job) { return `<a class="related-job-link" href="job-details.html?id=${encodeURIComponent(job.id)}"><strong>${escapeHTML(job.title)}</strong><small>${escapeHTML(job.city)} · ${escapeHTML(job.salary)} / tháng</small></a>`; }).join("") : `<p>Hiện chưa có vị trí mẫu của doanh nghiệp này.</p>`}</article></div></section>`;
  document.addEventListener("click", function (event) {
    const button = event.target.closest("[data-follow-company]");
    if (!button) return;
    let ids = readStore("worknest.followedCompanies", []);
    ids = ids.includes(company.id) ? ids.filter(function (id) { return id !== company.id; }) : ids.concat(company.id);
    writeStore("worknest.followedCompanies", ids);
    button.setAttribute("aria-pressed", String(ids.includes(company.id)));
    button.textContent = ids.includes(company.id) ? "Đang theo dõi" : "Theo dõi doanh nghiệp";
  });
}

function initializeAuthForms() {
  const form = document.querySelector(".auth-form");
  if (!form) return;
  const page = window.location.pathname;
  const isRegister = page.endsWith("register.html");
  const note = document.querySelector(".auth-note");
  if (note) note.textContent = "Bản demo chỉ lưu tên và email trên thiết bị này. Mật khẩu không được lưu; cần máy chủ để xác thực thật.";
  const submit = form.querySelector('button[type="submit"]');
  if (submit) submit.disabled = false;
  if (isRegister) {
    const passwordInput = form.querySelector('input[name="password"]');
    if (passwordInput && !form.querySelector('input[name="confirmPassword"]')) {
      passwordInput.closest("label").insertAdjacentHTML("afterend", `<label>Nhập lại mật khẩu<input type="password" name="confirmPassword" autocomplete="new-password" minlength="8" required></label><label>Loại tài khoản<select name="accountType"><option value="job-seeker">Người tìm việc</option><option value="employer">Nhà tuyển dụng</option></select></label>`);
    }
  } else if (page.endsWith("login.html")) {
    const passwordLabel = form.querySelector('input[name="password"]')?.closest("label");
    if (passwordLabel && !form.querySelector(".remember-row")) passwordLabel.insertAdjacentHTML("afterend", `<div class="remember-row"><label><input type="checkbox" name="remember"> Ghi nhớ đăng nhập trên thiết bị này</label><button type="button" class="text-button" data-forgot-password>Quên mật khẩu?</button></div>`);
  }
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const values = Object.fromEntries(new FormData(form).entries());
    if (isRegister) {
      if (values.password !== values.confirmPassword) {
        form.querySelector('input[name="confirmPassword"]').setCustomValidity("Mật khẩu nhập lại chưa khớp.");
        form.querySelector('input[name="confirmPassword"]').reportValidity();
        return;
      }
      form.querySelector('input[name="confirmPassword"]').setCustomValidity("");
      const user = { name: values.name.trim(), email: values.email.trim(), accountType: values.accountType || "job-seeker" };
      writeStore("worknest.account", user);
      writeStore("worknest.user", user);
      window.location.href = "account.html?welcome=1";
      return;
    }
    const user = readStore("worknest.account", null);
    if (!user || user.email.toLowerCase() !== values.email.trim().toLowerCase()) {
      showMessage(form.querySelector(".form-status") || ensureFormStatus(form), "Chưa tìm thấy tài khoản demo với email này. Hãy tạo tài khoản trước.", "error");
      return;
    }
    if (form.elements.remember?.checked) {
      writeStore("worknest.user", user);
      sessionStorage.removeItem("worknest.user");
    } else {
      localStorage.removeItem("worknest.user");
      sessionStorage.setItem("worknest.user", JSON.stringify(user));
    }
    window.location.href = "account.html";
  });
  form.querySelector('input[name="confirmPassword"]')?.addEventListener("input", function (event) {
    event.target.setCustomValidity("");
  });
  document.querySelector("[data-forgot-password]")?.addEventListener("click", function () {
    showMessage(form.querySelector(".form-status") || ensureFormStatus(form), "Bản demo không gửi email đặt lại mật khẩu. Bạn có thể tạo tài khoản mới để thử luồng đăng nhập.", "error");
  });
}

function ensureFormStatus(form) {
  const status = document.createElement("p");
  status.className = "form-status";
  status.setAttribute("aria-live", "polite");
  form.append(status);
  return status;
}

function initializeAccountPage() {
  if (!window.location.pathname.endsWith("account.html")) return;
  const page = document.querySelector(".auth-main");
  if (!page) return;
  const user = readStore("worknest.user", null);
  if (!user) {
    page.querySelector(".auth-heading h2").textContent = "Đăng nhập hoặc tạo tài khoản";
    page.querySelector(".auth-heading > p:last-child").textContent = "Tạo tài khoản demo để lưu hồ sơ và theo dõi việc làm.";
    return;
  }
  const applications = readStore("worknest.applications", []).filter(function (application) { return application.email === user.email; });
  const savedCount = readStore("worknest.savedJobs", []).length;
  const accountType = user.accountType === "employer" ? "Nhà tuyển dụng" : "Người tìm việc";
  page.innerHTML = `<div class="auth-heading"><p class="static-kicker">TÀI KHOẢN CỦA BẠN</p><h2>Xin chào, ${escapeHTML(user.name)}</h2><p>${escapeHTML(user.email)} · ${accountType} · Hồ sơ demo trên thiết bị này.</p></div><div class="account-summary-grid"><article class="static-card"><span>${savedCount}</span><strong>Việc làm đã lưu</strong></article><article class="static-card"><span>${applications.length}</span><strong>Hồ sơ đã gửi</strong></article></div><div class="auth-entry-links"><a class="auth-entry-link" href="create-cv.html"><span class="auth-entry-number">01</span><span class="auth-entry-copy"><strong>Chỉnh sửa CV</strong><small>Quản lý bản nháp CV của bạn</small></span><span class="auth-entry-arrow">→</span></a><a class="auth-entry-link" href="my-applications.html"><span class="auth-entry-number">02</span><span class="auth-entry-copy"><strong>Việc làm của tôi</strong><small>Xem tin đã lưu và hồ sơ ứng tuyển</small></span><span class="auth-entry-arrow">→</span></a><a class="auth-entry-link" href="find-jobs.html"><span class="auth-entry-number">03</span><span class="auth-entry-copy"><strong>Tiếp tục tìm việc</strong><small>Khám phá các vị trí trong dữ liệu mẫu</small></span><span class="auth-entry-arrow">→</span></a></div>`;
}

function initializeContactForm() {
  if (!window.location.pathname.endsWith("contact.html")) return;
  const cards = document.querySelector(".static-contact-layout");
  if (!cards) return;
  cards.innerHTML = `<article class="static-card contact-info-card"><p class="static-kicker">LIÊN HỆ</p><h2>Chúng tôi sẵn sàng lắng nghe</h2><p>Đây là bản demo học tập. Chưa có địa chỉ, số điện thoại hoặc email hỗ trợ thực tế được cấu hình.</p><div class="contact-faq"><h3>FAQ</h3><details><summary>Dữ liệu việc làm có thật không?</summary><p>Không. Các tin và doanh nghiệp hiển thị dùng để minh họa chức năng của website.</p></details><details><summary>Thông tin liên hệ của tôi được gửi đi đâu?</summary><p>Bản demo lưu tin nhắn trong trình duyệt hiện tại và không gửi đến máy chủ.</p></details><details><summary>Làm thế nào để theo dõi hồ sơ?</summary><p>Mở mục “Việc làm của tôi” sau khi gửi hồ sơ mẫu.</p></details></div></article><article class="static-card contact-form-card"><h2>Gửi lời nhắn</h2><form id="contact-form" class="simple-form"><label>Họ và tên<input name="name" autocomplete="name" required minlength="2"></label><label>Email<input name="email" type="email" autocomplete="email" required></label><label>Chủ đề<select name="subject" required><option value="">Chọn chủ đề</option><option>Hỗ trợ người tìm việc</option><option>Thông tin doanh nghiệp</option><option>Góp ý website</option></select></label><label>Nội dung<textarea name="message" rows="5" required minlength="10"></textarea></label><button class="button button-primary" type="submit">Gửi tin nhắn <span>→</span></button><p class="form-status" aria-live="polite"></p></form></article>`;
  document.querySelector("#contact-form").addEventListener("submit", function (event) {
    event.preventDefault();
    const form = event.currentTarget;
    const messages = readStore("worknest.messages", []);
    messages.unshift(Object.fromEntries(new FormData(form).entries()));
    writeStore("worknest.messages", messages);
    form.reset();
    showMessage(form.querySelector(".form-status"), "Cảm ơn bạn. Tin nhắn đã được lưu trong bản demo trên thiết bị này.", "success");
  });
}

function initializeCareerAdvicePage() {
  if (!window.location.pathname.endsWith("career-advice.html")) return;
  const grid = document.querySelector(".static-guide-grid");
  if (!grid) return;
  grid.insertAdjacentHTML("beforebegin", `<div class="guide-search"><label>Tìm chủ đề<input type="search" id="guide-search-input" placeholder="CV, phỏng vấn, tìm việc..."></label><label>Chủ đề<select id="guide-category-filter"><option value="">Tất cả chủ đề</option>${[...new Set(guides.map(function (guide) { return guide.category; }))].map(function (category) { return `<option>${escapeHTML(category)}</option>`; }).join("")}</select></label></div>`);
  const cards = [...grid.querySelectorAll(".static-card")];
  cards.forEach(function (card) {
    card.insertAdjacentHTML("beforeend", `<p class="guide-meta">Biên tập demo · 04.12.2026</p>`);
  });
  const update = function () {
    const query = document.querySelector("#guide-search-input").value.trim().toLowerCase();
    const category = document.querySelector("#guide-category-filter").value.toLowerCase();
    cards.forEach(function (card, index) {
      const guide = guides[index];
      const matches = (!query || `${guide.title} ${guide.text} ${guide.category}`.toLowerCase().includes(query)) && (!category || guide.category.toLowerCase() === category);
      card.hidden = !matches;
    });
  };
  document.querySelector("#guide-search-input").addEventListener("input", update);
  document.querySelector("#guide-category-filter").addEventListener("change", update);
}

function initializeCVEditor() {
  if (!window.location.pathname.endsWith("create-cv.html")) return;
  const page = document.querySelector(".static-page");
  if (!page) return;
  const savedCV = readStore("worknest.cv", {});
  page.innerHTML = `<div class="static-heading"><p class="static-kicker">HỒ SƠ CÁ NHÂN</p><h1>Tạo CV của bạn</h1><p>Điền thông tin và xem trước thay đổi ngay bên cạnh. Bản nháp được lưu trên thiết bị này.</p></div><div class="cv-editor-layout"><form id="cv-form" class="static-card simple-form cv-editor"><label>Họ và tên<input name="name" value="${escapeHTML(savedCV.name || "")}" required></label><label>Vị trí mong muốn<input name="target" value="${escapeHTML(savedCV.target || "")}" required></label><div class="form-two-columns"><label>Email<input name="email" type="email" value="${escapeHTML(savedCV.email || "")}" required></label><label>Số điện thoại<input name="phone" type="tel" value="${escapeHTML(savedCV.phone || "")}"></label></div><label>Thành phố<input name="location" value="${escapeHTML(savedCV.location || "")}"></label><label>Giới thiệu<textarea name="summary" rows="3">${escapeHTML(savedCV.summary || "")}</textarea></label><label>Kinh nghiệm làm việc<textarea name="experience" rows="4">${escapeHTML(savedCV.experience || "")}</textarea></label><label>Học vấn<textarea name="education" rows="3">${escapeHTML(savedCV.education || "")}</textarea></label><label>Kỹ năng<input name="skills" value="${escapeHTML(savedCV.skills || "")}" placeholder="Ví dụ: giao tiếp, Excel, JavaScript"></label><label>Ngôn ngữ<input name="languages" value="${escapeHTML(savedCV.languages || "")}"></label><label>Chứng chỉ<textarea name="certifications" rows="2">${escapeHTML(savedCV.certifications || "")}</textarea></label><label>Dự án<textarea name="projects" rows="3">${escapeHTML(savedCV.projects || "")}</textarea></label><div class="form-actions"><button class="button button-primary" type="submit">Lưu bản nháp</button><button class="button button-quiet" type="button" id="print-cv">In / lưu PDF</button></div><p class="form-status" aria-live="polite"></p></form><article class="static-card cv-preview" id="cv-preview" aria-live="polite"></article></div>`;
  const form = document.querySelector("#cv-form");
  const preview = document.querySelector("#cv-preview");
  const render = function () {
    const values = Object.fromEntries(new FormData(form).entries());
    preview.innerHTML = `<header><p class="static-kicker">WORKNEST · CV</p><h2>${escapeHTML(values.name || "Họ và tên")}</h2><h3>${escapeHTML(values.target || "Vị trí mong muốn")}</h3><p>${escapeHTML(values.email || "email@example.com")} ${values.phone ? `· ${escapeHTML(values.phone)}` : ""} ${values.location ? `· ${escapeHTML(values.location)}` : ""}</p></header>${[["Giới thiệu", values.summary], ["Kinh nghiệm", values.experience], ["Học vấn", values.education], ["Kỹ năng", values.skills], ["Ngôn ngữ", values.languages], ["Chứng chỉ", values.certifications], ["Dự án", values.projects]].filter(function (row) { return row[1]; }).map(function (row) { return `<section><h3>${row[0]}</h3><p>${escapeHTML(row[1]).replace(/\n/g, "<br>")}</p></section>`; }).join("")}`;
  };
  form.addEventListener("input", render);
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    writeStore("worknest.cv", Object.fromEntries(new FormData(form).entries()));
    showMessage(form.querySelector(".form-status"), "Bản nháp CV đã được lưu trên thiết bị này.", "success");
  });
  document.querySelector("#print-cv").addEventListener("click", function () { window.print(); });
  render();
}

function initializePostJobForm() {
  const form = document.querySelector("#post-job-form");
  if (!form) return;
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const values = Object.fromEntries(new FormData(form).entries());
    const companyName = values.company.trim();
    const existingCompany = getAllCompanies().find(function (company) { return company.name.toLowerCase() === companyName.toLowerCase(); });
    const companyId = existingCompany ? existingCompany.id : companyName.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const existingCompanies = readStore("worknest.postedCompanies", []);
    if (!existingCompany && !getCompanyById(companyId)) {
      existingCompanies.push({ id: companyId, name: companyName, industry: categoryName(values.category), location: values.city, size: "Dữ liệu minh họa", description: `Doanh nghiệp được thêm trong bản demo Worknest, hoạt động trong lĩnh vực ${categoryName(values.category)}.` });
      writeStore("worknest.postedCompanies", existingCompanies);
    }
    const idBase = values.title.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const newJob = { id: `${companyId}-${idBase}-${Date.now()}`, title: values.title.trim(), company: companyName, companyId: companyId, logo: companyMonogram(companyName), category: values.category, categoryName: categoryName(values.category), city: values.city.trim(), salary: values.salary.trim(), level: values.level.trim(), type: values.type, posted: 0, status: "Đã duyệt", description: values.description.trim(), skills: "", requirements: values.requirements.split("\n").map(function (line) { return line.trim(); }).filter(Boolean), benefits: values.benefits.split("\n").map(function (line) { return line.trim(); }).filter(Boolean) };
    const submittedJobs = readStore("worknest.postedJobs", []);
    submittedJobs.unshift(newJob);
    writeStore("worknest.postedJobs", submittedJobs);
    showMessage(form.querySelector(".form-status"), "Tin mẫu đã được thêm. Đang mở trang tìm việc…", "success");
    window.setTimeout(function () {
      window.location.href = `find-jobs.html?q=${encodeURIComponent(newJob.title)}`;
    }, 700);
  });
}

function initializeFooter() {
  document.querySelectorAll(".footer-main").forEach(function (footer) {
    if (footer.querySelector(".footer-directory")) return;
    const oldLinks = footer.querySelector(".footer-links");
    const directory = document.createElement("div");
    directory.className = "footer-directory";
    directory.innerHTML = `<div><strong>Dành cho ứng viên</strong><a href="find-jobs.html">Tìm việc</a><a href="categories.html">Ngành nghề</a><a href="create-cv.html">Tạo CV</a><a href="my-applications.html">Việc làm của tôi</a></div><div><strong>Dành cho nhà tuyển dụng</strong><a href="post-job.html">Đăng tin</a><a href="companies.html">Doanh nghiệp</a><a href="contact.html">Liên hệ</a></div><div><strong>Về Worknest</strong><a href="about-us.html">Giới thiệu</a><a href="career-advice.html">Cẩm nang nghề nghiệp</a><a href="privacy.html">Quyền riêng tư</a><a href="terms.html">Điều khoản</a></div>`;
    if (oldLinks) oldLinks.replaceWith(directory);
    else footer.append(directory);
  });
}

initializeMobileMenu();
initializeHeaderAccount();
initializeFooter();
initializeHomePage();
initializeJobSearchPage();
initializeSavedJobs();
initializeJobDetailsPage();
initializeApplicationActions();
initializeMyApplicationsPage();
initializeCategoriesPage();
initializeCompaniesPage();
initializeCompanyDetailsPage();
initializeAuthForms();
initializeAccountPage();
initializeContactForm();
initializeCareerAdvicePage();
initializeCVEditor();
initializePostJobForm();


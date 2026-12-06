function adminRead(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    return fallback;
  }
}

function adminWrite(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function adminEscape(value) {
  return String(value ?? "").replace(/[&<>"']/g, function (character) {
    const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return entities[character];
  });
}

function adminActivity(message) {
  const activity = adminRead("worknest.adminActivity", []);
  activity.unshift({ message: message, at: new Date().toLocaleString("vi-VN") });
  adminWrite("worknest.adminActivity", activity.slice(0, 20));
}

function initializeAdminLogin() {
  const form = document.querySelector("#admin-login-form");
  if (!form) return;
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    sessionStorage.setItem("worknest.adminDemo", "true");
    const values = new FormData(form);
    sessionStorage.setItem("worknest.adminEmail", values.get("email"));
    window.location.href = "index.html";
  });
}

function adminStatCard(label, value) {
  return `<article class="admin-stat-card"><small>${adminEscape(label)}</small><strong>${Number(value).toLocaleString("vi-VN")}</strong></article>`;
}

function adminRenderTable(headers, rows) {
  if (!rows.length) return `<div class="admin-empty">Chưa có dữ liệu để hiển thị.</div>`;
  return `<div class="admin-table-tools"><label><span class="sr-only">Tìm trong bảng</span><input type="search" data-admin-table-filter placeholder="Tìm theo từ khóa, vị trí hoặc email"></label></div><div class="admin-table-wrap"><table class="admin-table"><thead><tr>${headers.map(function (header) { return `<th>${adminEscape(header)}</th>`; }).join("")}</tr></thead><tbody>${rows.join("")}</tbody></table></div>`;
}

function adminDashboard() {
  const allJobs = getAllJobs();
  const allCompanies = getAllCompanies();
  const applications = adminRead("worknest.applications", []);
  const user = adminRead("worknest.user", null) || adminRead("worknest.account", null);
  const userEmails = new Set(applications.map(function (application) { return application.email; }));
  if (user) userEmails.add(user.email);
  const allStoredJobs = jobs.concat(adminRead("worknest.postedJobs", []));
  const statuses = adminRead("worknest.jobStatuses", {});
  const pendingCount = allStoredJobs.filter(function (job) { return (statuses[job.id] || job.status || "Đã duyệt") === "Chờ duyệt"; }).length;
  const recent = adminRead("worknest.adminActivity", []).slice(0, 6);
  const bars = [allJobs.length, allCompanies.length, applications.length, adminRead("worknest.newsletter", []).length];
  const maxValue = Math.max(1, ...bars);
  const recentJobs = allJobs.slice(0, 4).map(function (job) {
    return `<li><strong>${adminEscape(job.title)}</strong><span>${adminEscape(job.company)} · ${adminEscape(job.city)}</span></li>`;
  });
  const recentApplications = applications.slice(0, 4).map(function (application) {
    const job = getJobById(application.jobId);
    return `<li><strong>${adminEscape(application.name)}</strong><span>${adminEscape(job?.title || "Tin đã xóa")} · ${adminEscape(application.status || "Đã nhận hồ sơ")}</span></li>`;
  });
  return `<section class="admin-stats">${adminStatCard("Người dùng demo", userEmails.size)}${adminStatCard("Tin đã đăng", allJobs.length)}${adminStatCard("Hồ sơ ứng tuyển", applications.length)}${adminStatCard("Tin chờ duyệt", pendingCount)}</section>
    <div class="admin-dashboard-grid"><section class="admin-panel"><h2>Dữ liệu đang có</h2><div class="admin-bars">${bars.map(function (value, index) { return `<span style="height:${Math.max(8, value / maxValue * 100)}%" data-label="${["Việc làm", "Công ty", "Hồ sơ", "Email"][index]}"></span>`; }).join("")}</div></section><section class="admin-panel"><h2>Hoạt động gần đây</h2>${recent.length ? `<ul class="admin-activity">${recent.map(function (item) { return `<li>${adminEscape(item.message)} <small>· ${adminEscape(item.at)}</small></li>`; }).join("")}</ul>` : `<p class="admin-empty">Chưa có thao tác quản trị nào.</p>`}</section></div>
    <div class="admin-dashboard-grid admin-recent-grid"><section class="admin-panel"><h2>Tin tuyển dụng mới nhất</h2>${recentJobs.length ? `<ul class="admin-recent-list">${recentJobs.join("")}</ul>` : `<p class="admin-empty">Chưa có tin tuyển dụng.</p>`}</section><section class="admin-panel"><h2>Hồ sơ ứng tuyển mới nhất</h2>${recentApplications.length ? `<ul class="admin-recent-list">${recentApplications.join("")}</ul>` : `<p class="admin-empty">Chưa có hồ sơ ứng tuyển.</p>`}</section></div>`;
}

function adminUsers() {
  const user = adminRead("worknest.user", null) || adminRead("worknest.account", null);
  const applications = adminRead("worknest.applications", []);
  const users = [];
  if (user) users.push(user);
  applications.forEach(function (application) {
    if (!users.some(function (item) { return item.email === application.email; })) users.push({ name: application.name, email: application.email, accountType: "Ứng viên" });
  });
  const rows = users.map(function (item) {
    return `<tr><td>${adminEscape(item.name)}</td><td>${adminEscape(item.email)}</td><td>${adminEscape(item.accountType || "Người tìm việc")}</td><td><button class="danger" type="button" data-admin-action="remove-user" data-email="${adminEscape(item.email)}">Xóa demo</button></td></tr>`;
  });
  return `<section class="admin-panel"><h2>Người dùng được lưu trong trình duyệt</h2>${adminRenderTable(["Tên", "Email", "Loại tài khoản", "Thao tác"], rows)}</section>`;
}

function adminJobs() {
  const allJobs = jobs.concat(adminRead("worknest.postedJobs", []));
  const postedIds = adminRead("worknest.postedJobs", []).map(function (job) { return job.id; });
  const hiddenIds = adminRead("worknest.removedJobIds", []);
  const statuses = adminRead("worknest.jobStatuses", {});
  const rows = allJobs.map(function (job) {
    const canDelete = postedIds.includes(job.id);
    const status = statuses[job.id] || job.status || "Đã duyệt";
    const visibleStatus = hiddenIds.includes(job.id) ? "Tạm ẩn" : status;
    return `<tr><td>${adminEscape(job.title)}</td><td>${adminEscape(job.company)}</td><td>${adminEscape(job.city)}</td><td>${adminEscape(categoryName(job.category))}</td><td>${canDelete ? "Tin demo mới" : "Dữ liệu mẫu"}</td><td><select data-job-status="${adminEscape(job.id)}"><option ${visibleStatus === "Đã duyệt" ? "selected" : ""}>Đã duyệt</option><option ${visibleStatus === "Chờ duyệt" ? "selected" : ""}>Chờ duyệt</option><option ${visibleStatus === "Tạm ẩn" ? "selected" : ""}>Tạm ẩn</option></select></td><td>${canDelete ? `<button class="danger" type="button" data-admin-action="remove-job" data-id="${adminEscape(job.id)}">Xóa tin</button>` : "—"}</td></tr>`;
  });
  return `<section class="admin-panel"><h2>Quản lý tin tuyển dụng</h2><p class="admin-empty">Đổi trạng thái để duyệt, chờ duyệt hoặc ẩn tin mẫu. Chỉ tin mới đăng mới có thể xóa.</p>${adminRenderTable(["Vị trí", "Doanh nghiệp", "Địa điểm", "Ngành", "Nguồn", "Trạng thái", "Thao tác"], rows)}</section>`;
}

function adminCompanies() {
  const postedIds = adminRead("worknest.postedCompanies", []).map(function (company) { return company.id; });
  const hiddenIds = adminRead("worknest.removedCompanyIds", []);
  const rows = companies.concat(adminRead("worknest.postedCompanies", [])).map(function (company) {
    const canDelete = postedIds.includes(company.id);
    return `<tr><td>${adminEscape(company.name)}</td><td>${adminEscape(company.industry)}</td><td>${adminEscape(company.location)}</td><td>${canDelete ? "Tin demo mới" : "Dữ liệu mẫu"}</td><td>${hiddenIds.includes(company.id) ? "Ẩn" : "Đang hiển thị"}</td><td><button type="button" data-admin-action="toggle-company" data-id="${adminEscape(company.id)}">${hiddenIds.includes(company.id) ? "Hiện lại" : "Ẩn"}</button> ${canDelete ? `<button class="danger" type="button" data-admin-action="remove-company" data-id="${adminEscape(company.id)}">Xóa</button>` : ""}</td></tr>`;
  });
  return `<section class="admin-panel"><h2>Doanh nghiệp trong dữ liệu</h2>${adminRenderTable(["Tên", "Lĩnh vực", "Địa điểm", "Nguồn", "Trạng thái", "Thao tác"], rows)}</section>`;
}

function adminApplications() {
  const applications = adminRead("worknest.applications", []);
  const rows = applications.map(function (application) {
    const job = getJobById(application.jobId);
    const status = application.status || "Đã nhận hồ sơ";
    return `<tr><td>${adminEscape(application.name)}</td><td>${adminEscape(application.email)}</td><td>${adminEscape(job?.title || "Tin đã xóa")}</td><td><select data-application-status="${adminEscape(application.id)}"><option ${status === "Đã nhận hồ sơ" ? "selected" : ""}>Đã nhận hồ sơ</option><option ${status === "Đang xem xét" ? "selected" : ""}>Đang xem xét</option><option ${status === "Đã kết thúc" ? "selected" : ""}>Đã kết thúc</option></select></td><td><button class="danger" type="button" data-admin-action="remove-application" data-id="${adminEscape(application.id)}">Xóa</button></td></tr>`;
  });
  return `<section class="admin-panel"><h2>Quản lý hồ sơ ứng tuyển</h2>${adminRenderTable(["Ứng viên", "Email", "Vị trí", "Trạng thái", "Thao tác"], rows)}</section>`;
}

function adminReports() {
  const jobsTotal = getAllJobs().length;
  const applications = adminRead("worknest.applications", []);
  const savedJobs = adminRead("worknest.savedJobs", []).length;
  const newsletterCount = adminRead("worknest.newsletter", []).length;
  const rates = jobsTotal ? Math.round(applications.length / jobsTotal * 100) : 0;
  return `<div class="admin-report-grid"><section class="admin-panel"><h2>Tin tuyển dụng</h2><strong>${jobsTotal}</strong><p>Tổng số tin hiển thị trong dữ liệu mẫu.</p></section><section class="admin-panel"><h2>Lượt lưu</h2><strong>${savedJobs}</strong><p>Tin đã được lưu trên thiết bị.</p></section><section class="admin-panel"><h2>Hồ sơ ứng tuyển</h2><strong>${applications.length}</strong><p>Tỷ lệ hồ sơ trên tin: ${rates}%</p></section><section class="admin-panel"><h2>Đăng ký email</h2><strong>${newsletterCount}</strong><p>Email được nhập trong form newsletter.</p></section></div>`;
}

function adminSettings() {
  const newsletterCount = adminRead("worknest.newsletter", []).length;
  return `<section class="admin-panel admin-settings"><h2>Cài đặt bản demo</h2><p>Những thiết lập này chỉ thay đổi dữ liệu trong trình duyệt hiện tại.</p><label><input type="checkbox" checked disabled> Cho phép lưu việc làm cục bộ</label><label><input type="checkbox" checked disabled> Lưu CV trên thiết bị</label><label><input type="checkbox" checked disabled> Biểu mẫu liên hệ lưu cục bộ</label><p>${newsletterCount} email đăng ký newsletter đang được lưu.</p><div class="admin-danger-zone"><h2>Xóa dữ liệu demo</h2><p>Xóa hồ sơ, tin mới đăng, CV, tin nhắn và thiết lập từ trình duyệt này.</p><button type="button" data-admin-action="clear-demo">Xóa dữ liệu demo</button></div></section>`;
}

function renderAdminPage() {
  const content = document.querySelector("#admin-content");
  if (!content) return;
  if (sessionStorage.getItem("worknest.adminDemo") !== "true") {
    window.location.replace("login.html");
    return;
  }
  const view = new URLSearchParams(window.location.search).get("view") || "dashboard";
  const viewTitles = { dashboard: "Tổng quan", users: "Người dùng", jobs: "Việc làm", companies: "Doanh nghiệp", applications: "Ứng tuyển", reports: "Báo cáo & phân tích", settings: "Cài đặt" };
  const renderers = { dashboard: adminDashboard, users: adminUsers, jobs: adminJobs, companies: adminCompanies, applications: adminApplications, reports: adminReports, settings: adminSettings };
  document.querySelector("#admin-page-title").textContent = viewTitles[view] || viewTitles.dashboard;
  document.querySelectorAll("[data-view]").forEach(function (link) {
    link.classList.toggle("active", link.dataset.view === view);
  });
  content.innerHTML = (renderers[view] || adminDashboard)();
}

function initializeAdminActions() {
  const logout = document.querySelector("#admin-logout");
  if (logout) logout.addEventListener("click", function () {
    sessionStorage.removeItem("worknest.adminDemo");
    sessionStorage.removeItem("worknest.adminEmail");
    window.location.href = "login.html";
  });
  const content = document.querySelector("#admin-content");
  if (!content) return;
  content.addEventListener("input", function (event) {
    const filter = event.target.closest("[data-admin-table-filter]");
    if (!filter) return;
    const table = filter.closest(".admin-panel")?.querySelector(".admin-table");
    if (!table) return;
    const query = filter.value.trim().toLocaleLowerCase("vi-VN");
    table.querySelectorAll("tbody tr").forEach(function (row) {
      row.hidden = !row.textContent.toLocaleLowerCase("vi-VN").includes(query);
    });
  });
  content.addEventListener("change", function (event) {
    const jobStatus = event.target.closest("[data-job-status]");
    if (jobStatus) {
      const statuses = adminRead("worknest.jobStatuses", {});
      statuses[jobStatus.dataset.jobStatus] = jobStatus.value;
      adminWrite("worknest.jobStatuses", statuses);
      adminActivity(`Đổi trạng thái tin ${jobStatus.dataset.jobStatus}`);
      renderAdminPage();
      return;
    }
    const select = event.target.closest("[data-application-status]");
    if (!select) return;
    const applications = adminRead("worknest.applications", []);
    const application = applications.find(function (item) { return item.id === select.dataset.applicationStatus; });
    if (application) {
      application.status = select.value;
      adminWrite("worknest.applications", applications);
      adminActivity(`Cập nhật hồ sơ ${application.name}`);
    }
  });
  content.addEventListener("click", function (event) {
    const button = event.target.closest("[data-admin-action]");
    if (!button) return;
    const action = button.dataset.adminAction;
    const id = button.dataset.id;
    if (action === "remove-job" && window.confirm("Xóa tin mẫu này khỏi dữ liệu trên thiết bị?")) {
      adminWrite("worknest.postedJobs", adminRead("worknest.postedJobs", []).filter(function (job) { return job.id !== id; }));
      adminActivity("Xóa tin tuyển dụng mẫu");
    }
    if (action === "remove-company" && window.confirm("Xóa doanh nghiệp mẫu vừa thêm?")) {
      adminWrite("worknest.postedCompanies", adminRead("worknest.postedCompanies", []).filter(function (company) { return company.id !== id; }));
      adminActivity("Xóa doanh nghiệp mẫu");
    }
    if (action === "toggle-company") {
      const hiddenIds = adminRead("worknest.removedCompanyIds", []);
      const updatedIds = hiddenIds.includes(id) ? hiddenIds.filter(function (companyId) { return companyId !== id; }) : hiddenIds.concat(id);
      adminWrite("worknest.removedCompanyIds", updatedIds);
      adminActivity(`${updatedIds.includes(id) ? "Ẩn" : "Hiện lại"} doanh nghiệp ${id}`);
    }
    if (action === "remove-application" && window.confirm("Xóa hồ sơ ứng tuyển mẫu này?")) {
      adminWrite("worknest.applications", adminRead("worknest.applications", []).filter(function (application) { return application.id !== id; }));
      adminActivity("Xóa hồ sơ ứng tuyển");
    }
    if (action === "remove-user" && window.confirm("Xóa tài khoản demo và thông tin liên quan trên thiết bị?")) {
      localStorage.removeItem("worknest.user");
      localStorage.removeItem("worknest.account");
      sessionStorage.removeItem("worknest.user");
      adminWrite("worknest.applications", adminRead("worknest.applications", []).filter(function (application) { return application.email !== button.dataset.email; }));
      adminActivity("Xóa người dùng demo");
    }
    if (action === "clear-demo" && window.confirm("Xóa toàn bộ dữ liệu demo khỏi trình duyệt này?")) {
      ["worknest.user", "worknest.account", "worknest.cv", "worknest.savedJobs", "worknest.applications", "worknest.newsletter", "worknest.messages", "worknest.postedJobs", "worknest.postedCompanies", "worknest.followedCompanies", "worknest.jobStatuses", "worknest.removedJobIds", "worknest.removedCompanyIds"].forEach(function (key) { localStorage.removeItem(key); });
      sessionStorage.removeItem("worknest.user");
      adminWrite("worknest.adminActivity", [{ message: "Đã xóa dữ liệu demo", at: new Date().toLocaleString("vi-VN") }]);
    }
    renderAdminPage();
  });
}

initializeAdminLogin();
renderAdminPage();
initializeAdminActions();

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
    categoryName: "Kinh doanh – Marketing",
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
    category: "business",
    categoryName: "Kinh doanh – Marketing",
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
    id: "greenpower-electrical-engineer",
    title: "Electrical Engineer",
    company: "Green Power",
    companyId: "green-power",
    logo: "GP",
    logoClass: "green-logo",
    category: "engineering",
    categoryName: "Kỹ thuật",
    city: "Bình Dương",
    salary: "20–32 triệu",
    level: "2–4 năm kinh nghiệm",
    type: "Toàn thời gian",
    posted: 7,
    description:
      "Tham gia thiết kế và giám sát hệ thống điện cho các dự án năng lượng tái tạo.",
    skills: "AutoCAD, thiết kế điện, an toàn lao động",
    requirements: [
      "Tốt nghiệp ngành kỹ thuật điện hoặc liên quan.",
      "Đọc hiểu bản vẽ kỹ thuật.",
      "Tuân thủ quy trình an toàn tại công trường.",
    ],
    benefits: [
      "Được tham gia các dự án năng lượng xanh.",
      "Trang bị bảo hộ và đào tạo an toàn.",
      "Hỗ trợ đi lại theo dự án.",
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
    name: "Kinh doanh – Marketing",
    description:
      "Bán hàng, phát triển thị trường, truyền thông và tăng trưởng.",
  },
  {
    id: "design",
    name: "Thiết kế – Sáng tạo",
    description:
      "Thiết kế sản phẩm, trải nghiệm người dùng và nội dung sáng tạo.",
  },
  {
    id: "health",
    name: "Y tế – Sức khỏe",
    description: "Chăm sóc sức khỏe, y tế cộng đồng và dịch vụ hỗ trợ.",
  },
  {
    id: "engineering",
    name: "Kỹ thuật",
    description: "Cơ điện, xây dựng, sản xuất và năng lượng.",
  },
  {
    id: "education",
    name: "Giáo dục",
    description: "Giảng dạy, đào tạo và phát triển học liệu.",
  },
  {
    id: "finance",
    name: "Tài chính – Ngân hàng",
    description: "Phân tích tài chính, kế toán và dịch vụ ngân hàng.",
  },
  {
    id: "media",
    name: "Truyền thông – Giải trí",
    description: "Sản xuất nội dung, báo chí và tổ chức sự kiện.",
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
    id: "green-power",
    name: "Green Power",
    industry: "Năng lượng",
    location: "Bình Dương",
    size: "Dữ liệu minh hoạ",
    description:
      "Đơn vị mô phỏng trong bản demo, tập trung vào các dự án năng lượng sạch.",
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


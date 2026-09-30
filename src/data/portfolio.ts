import type { PortfolioData } from '../types/portfolio';

export const portfolioData: PortfolioData = {
  personal: {
    fullName: 'Trần Thanh Thắng',
    shortName: 'Thắng.dev',
    role: 'Backend / Fullstack Intern',
    heroSubtitle: 'Sinh viên năm 4 đam mê xây dựng hệ thống web ổn định, logic xử lý rõ ràng và luôn chủ động trau dồi qua dự án thực tế.',
    summary:
      'Mình là sinh viên năm 4 ngành Công nghệ Thông tin tại Đại học Văn Hiến. Với định hướng phát triển trở thành Backend / Fullstack Developer, mình tập trung rèn luyện tư duy lập trình, kiến trúc hệ thống MVC, REST API và các cơ chế xử lý dữ liệu thời gian thực. Ngoài giờ lập trình, mình yêu thích âm nhạc và chơi guitar, tính cách hòa đồng, tích cực và luôn sẵn sàng học hỏi cái mới từ đội ngũ kỹ thuật trong môi trường làm việc thực tế.',
    hometown: 'Bà Rịa – Vũng Tàu',
    personality: 'Hòa đồng, hoạt bát, cầu thị',
    hobbies: ['Âm nhạc', 'Chơi đàn guitar', 'Tìm hiểu kiến trúc web'],
    avatarUrl: `${import.meta.env.BASE_URL}assets/profile.jpg`,
    // Đường dẫn CV: Nút "Xem CV" chỉ hiển thị khi có đường dẫn hợp lệ. Để trống "" nếu muốn ẩn.
    cvUrl: `${import.meta.env.BASE_URL}assets/tran-thanh-thang-resume.pdf`,
  },

  education: {
    school: 'Đại học Văn Hiến',
    degree: 'Cử nhân Công nghệ Thông tin',
    major: 'Công nghệ Thông tin',
    currentYear: 'Sinh viên năm 4',
    gpa: '3.33 / 4.0',
    highlights: [
      'Học lực Giỏi với điểm trung bình tích lũy GPA 3.33/4.0',
      'Định hướng chuyên sâu về phát triển ứng dụng Web, Backend và Fullstack',
      'Vận dụng kiến thức lý thuyết vào các dự án cá nhân hoàn chỉnh với luồng xử lý thực tế',
    ],
  },

  skills: [
    {
      title: 'Backend',
      categoryKey: 'backend',
      description: 'Xây dựng API, xử lý nghiệp vụ máy chủ và giao tiếp thời gian thực',
      items: [
        'Node.js',
        'Express.js',
        'Socket.IO',
        'PHP 8 (PDO)',
        'RESTful API',
        'JWT & Refresh Token (HttpOnly Cookie)',
        'PHPMailer (SMTP TLS)',
      ],
    },
    {
      title: 'Frontend',
      categoryKey: 'frontend',
      description: 'Phát triển giao diện web hiện đại, kiểm soát kiểu dữ liệu và quản lý trạng thái',
      items: [
        'React',
        'TypeScript',
        'Vite',
        'Tailwind CSS',
        'Zustand',
        'Bootstrap 5',
        'HTML5 & Modern CSS',
        'JavaScript (ES6+)',
      ],
    },
    {
      title: 'Database',
      categoryKey: 'database',
      description: 'Thiết kế lược đồ cơ sở dữ liệu quan hệ và phi quan hệ',
      items: [
        'MongoDB (Mongoose ODM)',
        'MySQL / MariaDB',
      ],
    },
    {
      title: 'Công cụ & Triển khai',
      categoryKey: 'tools',
      description: 'Hỗ trợ quy trình kiểm thử, quản lý phiên bản và môi trường',
      items: [
        'Git & GitHub',
        'Postman',
        'Swagger UI',
        'Cloudinary & Multer',
        'XAMPP (Apache, MySQL)',
        'Vercel & Render Config',
      ],
    },
  ],

  projects: [
    {
      id: 'chirp',
      title: 'Chirp — Ứng dụng chat thời gian thực',
      tagline: 'Full-stack Real-time Chat App với Socket.IO, JWT Auth và Cursor Pagination',
      description:
        'Ứng dụng nhắn tin trực tuyến full-stack hỗ trợ kết bạn, trò chuyện 1-1 và chat nhóm. Đồng bộ tin nhắn, trạng thái online và chỉ báo đã xem tức thời mà không cần tải lại trang.',
      role: '', // Để trống cho ứng viên bổ sung vai trò cụ thể khi cần
      repositoryUrl: 'https://github.com/tranthanhthan1412/Chirp',
      // liveDemoUrl để trống hoặc không khai báo vì chưa có URL demo công khai theo README dự án
      liveDemoUrl: undefined,
      techStack: {
        backend: ['Node.js', 'Express', 'Socket.IO', 'JWT', 'bcrypt', 'Multer', 'Cloudinary'],
        frontend: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Zustand', 'Axios', 'Lucide React'],
        database: ['MongoDB', 'Mongoose'],
        tools: ['Git', 'Render Config', 'Vercel Config'],
      },
      keyFeatures: [
        'Nhắn tin 1-1 và tạo nhóm trò chuyện với bạn bè, đồng bộ thời gian thực bằng Socket.IO.',
        'Hệ thống kết bạn: Tìm kiếm người dùng qua username, gửi/nhận lời mời và chấp thuận kết bạn.',
        'Cơ chế phân trang tin nhắn con trỏ (Cursor Pagination) kết hợp createdAt và _id giúp tải tin cũ mượt mà không trùng lặp.',
        'Quản lý phiên đăng nhập an toàn với mật khẩu băm bcrypt, JWT Access Token và Refresh Token trong HttpOnly cookie.',
        'Hồ sơ cá nhân: Cập nhật thông tin và upload ảnh đại diện qua Multer lên Cloudinary (hỗ trợ JPG, PNG, WebP).',
      ],
      technicalDetails: {
        architecture:
          'Mô hình Client - Server phân tách hoàn toàn giữa Frontend (Vite + React + TS) và Backend (Node.js + Express + Socket.IO). Giao tiếp dữ liệu kết hợp linh hoạt giữa REST API cho các tác vụ CRUD và WebSocket (Socket.IO) cho các luồng sự kiện tức thời.',
        highlights: [
          'Axios Interceptor tự động làm mới token phiên làm việc: Chia sẻ chung một promise refresh khi nhiều request gửi đồng thời gặp lỗi token 401.',
          'Đồng bộ kết nối mạng: Frontend tự động fetch lại danh sách bạn bè, hội thoại và tin nhắn khi Socket.IO kết nối lại sau sự cố gián đoạn mạng.',
          'Theo dõi đa kết nối: Máy chủ quản lý mapping nhiều socket connection trên cùng một người dùng để cập nhật trạng thái online chính xác khi mở nhiều tab.',
          'Bảo vệ truy cập phía Backend: Kiểm tra quan hệ bạn bè trước khi tạo cuộc hội thoại và xác minh thành viên hợp lệ trước khi cấp quyền xem lịch sử tin nhắn nhóm.',
        ],
        backendImplementation: [
          'RESTful API phân tầng: routes (auth, conversation, friend, message, user) -> controllers -> models (Mongoose Schema).',
          'Socket handlers xử lý join room, send message, mark as read, typing event và disconnect state.',
          'Xử lý bảo mật: Cookie-parser kiểm tra HttpOnly cookie, mã hóa mật khẩu 10 vòng muối với bcrypt.',
        ],
        frontendImplementation: [
          'Quản lý trạng thái phân tách rõ ràng theo domain bằng Zustand: useAuthStore, useChatStore, useFriendStore, useSocketStore.',
          'Tối ưu giao diện với Skeleton loading, chỉ báo trạng thái gửi tin nhắn, toast notification (Sonner) và hỗ trợ Dark/Light mode.',
        ],
        databaseDesign: [
          'Schema User: Lưu trữ tài khoản, mật khẩu băm, thông tin cá nhân và link avatar Cloudinary.',
          'Schema Friend: Quản lý trạng thái quan hệ bạn bè (pending, accepted) giữa các cặp người dùng.',
          'Schema Conversation & Message: Lưu trữ cấu trúc hội thoại, người tham gia, tin nhắn văn bản kèm con trỏ thời gian createdAt.',
        ],
      },
    },
    {
      id: 'guitarx',
      title: 'GuitarX — Website kinh doanh nhạc cụ & phụ kiện',
      tagline: 'Hệ thống thương mại điện tử chuyên nghiệp theo mô hình MVC với PHP và MySQL',
      description:
        'Nền tảng mua sắm nhạc cụ guitar trực tuyến toàn diện, cung cấp trải nghiệm duyệt danh mục, giỏ hàng, áp dụng voucher, đặt hàng gửi mail xác nhận và hệ thống quản trị admin chuyên sâu.',
      role: '', // Để trống cho ứng viên bổ sung vai trò cụ thể khi cần
      repositoryUrl: 'https://github.com/tranthanhthan1412/GuitarX',
      // liveDemoUrl để trống vì chạy trên môi trường XAMPP local
      liveDemoUrl: undefined,
      techStack: {
        backend: ['PHP 8.2', 'PDO', 'Session', 'PHPMailer (SMTP TLS)'],
        frontend: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5.3.3', 'SweetAlert2'],
        database: ['MySQL / MariaDB'],
        tools: ['XAMPP (Apache, MySQL)', 'Git'],
      },
      keyFeatures: [
        'Duyệt sản phẩm đa danh mục (Acoustic, Classic, Điện, Bass, Ukulele), tìm kiếm thông minh và phân trang.',
        'Quản lý giỏ hàng linh hoạt: Thêm nhanh, cập nhật số lượng trực tiếp và áp dụng mã giảm giá (voucher).',
        'Đặt hàng & Thông báo tự động: Lưu trữ đơn hàng vào database và gửi email xác nhận chi tiết đơn qua PHPMailer.',
        'Tương tác người dùng: Danh sách sản phẩm yêu thích (Wishlist), đánh giá sản phẩm và khung chat trực tiếp với admin.',
        'Bảng điều khiển Admin Dashboard: Thống kê doanh thu, đơn hàng, người dùng; quản lý toàn bộ sản phẩm, danh mục và flash sale.',
      ],
      technicalDetails: {
        architecture:
          'Mô hình kiến trúc Model - View - Controller (MVC) thuần với Single Entry Point (index.php?act=...). Luồng điều hướng rõ ràng: index.php -> MainController -> Model xử lý dữ liệu qua PDO -> View hiển thị giao diện người dùng.',
        highlights: [
          'Khai thác PDO với Prepared Statements giúp bảo vệ truy vấn khỏi lỗ hổng SQL Injection phổ biến.',
          'Quản lý giỏ hàng kết hợp linh hoạt giữa cơ sở dữ liệu và phiên làm việc (PHP Session).',
          'Đóng gói module gửi mail qua PHPMailer với cơ chế bảo mật kết nối SMTP TLS qua cổng an toàn.',
          'Phân quyền hệ thống độc lập: Giao diện khách hàng và phân hệ quản trị Admin được tách biệt thành các controller và view riêng.',
        ],
        backendImplementation: [
          'Tổ chức thư mục chuẩn mực: /controller (Controller.php, user.php), /model (m_sanpham.php, m_donhang.php, m_giohang.php, m_voucher.php, m_chat.php...), /view và /admin.',
          'Xử lý logic tính toán tổng tiền đơn hàng, kiểm tra hạn sử dụng và điều kiện giảm giá của mã voucher.',
        ],
        frontendImplementation: [
          'Giao diện thân thiện sử dụng Bootstrap 5.3.3, tối ưu hiển thị danh sách sản phẩm dạng thẻ lưới (grid system).',
          'Thông báo hành động người dùng sinh động, không gây gián đoạn với thư viện SweetAlert2.',
        ],
        databaseDesign: [
          'Thiết kế lược đồ cơ sở dữ liệu quan hệ cho cửa hàng bán lẻ: bảng sanpham, danhmuc, user, donhang, chitietdonhang, giohang, favorite, voucher, chat.',
          'Ràng buộc khóa ngoại giữa đơn hàng và chi tiết đơn hàng, đảm bảo tính toàn vẹn dữ liệu giao dịch.',
        ],
      },
    },
  ],

  social: {
    github: 'https://github.com/tranthanhthan1412',
    email: 'tranthanhthang333@gmail.com',
    linkedin: '',
    phone: '',
  },
};

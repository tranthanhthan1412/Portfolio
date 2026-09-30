# Portfolio Cá Nhân — Trần Thanh Thắng
> **Vị trí mục tiêu:** Backend / Fullstack Intern  
> **Sinh viên:** Năm 4 ngành Công nghệ Thông tin, Đại học Văn Hiến (GPA: 3.33/4.0)

---

## 🌟 Tổng quan & Phong cách thiết kế
Website portfolio cá nhân xây dựng với phong cách lập trình viên hiện đại, tinh giản và chuyên nghiệp:
- **Tone màu chủ đạo:** Nền Dark Charcoal (`#0B0F17`), Thẻ Component (`#131B2A`), Chữ trắng ngà (`#F1F5F9`), Điểm nhấn xanh Cyan (`#38BDF8`).
- **Typography:** Font *Plus Jakarta Sans* và *JetBrains Mono* tối ưu hỗ trợ tiếng Việt.
- **Tính xác thực:** Toàn bộ kỹ năng và 2 dự án (**Chirp** và **GuitarX**) được đối chiếu và xác thực trực tiếp từ mã nguồn thực tế; không tự bịa kinh nghiệm, số liệu hay thanh phần trăm.
- **Hiệu năng & Trải nghiệm:** Tương thích di động, tablet, desktop; hỗ trợ `prefers-reduced-motion`; bù trừ thanh điều hướng dính (`scroll-margin-top`) không làm che tiêu đề.

---

## 🛠️ Công nghệ sử dụng
- **Core:** React 19, TypeScript
- **Bundler:** Vite
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React & Custom SVG
- **Dữ liệu tập trung:** `src/data/portfolio.ts`

---

## 🚀 Hướng dẫn chạy dự án trên máy (Local)

### 1. Yêu cầu môi trường
- **Node.js:** Phiên bản 18+ (khuyến nghị Node 20+)
- **npm:** Phiên bản 9+

### 2. Cài đặt và khởi chạy
Mở terminal (PowerShell / Command Prompt / Bash) tại thư mục dự án:

```bash
# Cài đặt thư viện phụ thuộc
npm install

# Khởi chạy máy chủ phát triển
npm run dev
```

Truy cập trình duyệt tại: `http://localhost:5173`

### 3. Kiểm tra bản build sản xuất
```bash
# Kiểm tra kiểu dữ liệu TypeScript và đóng gói bản build
npm run build

# Xem trước kết quả build
npm run preview
```

---

## 📝 Hướng dẫn tùy chỉnh nội dung

Toàn bộ thông tin được tập trung tại một file duy nhất:
👉 [`src/data/portfolio.ts`](src/data/portfolio.ts)

### 1. Cập nhật thông tin cá nhân & Liên hệ
Trong `portfolioData.personal` và `portfolioData.social`:
- **Email, LinkedIn, Số điện thoại:** Đang được để trống `""`. Khi bạn điền giá trị vào, các thẻ liên kết sẽ tự động xuất hiện trên giao diện tại mục **Liên hệ**. Nếu để trống, giao diện sẽ tự động ẩn đi.
- **Vai trò trong dự án (`role`):** Đang để trống trong từng dự án để bạn bổ sung vai trò cụ thể của mình (ví dụ: *Fullstack Developer*, *Backend Developer*).

### 2. Thêm hoặc cập nhật CV ứng tuyển
1. Đặt file CV của bạn vào thư mục: `public/assets/CV_Resume.pdf` (hoặc tên file tùy chọn).
2. Trong `src/data/portfolio.ts`, gán đường dẫn vào trường:
   ```typescript
   cvUrl: '/assets/CV_Resume.pdf',
   ```
   *(Nếu bạn để `cvUrl: ''`, nút **"Xem CV"** trên Navbar và Hero sẽ tự động ẩn).*

### 3. Bổ sung dự án mới
Thêm một đối tượng mới vào mảng `projects` trong `src/data/portfolio.ts` theo cấu trúc:
```typescript
{
  id: 'ten-du-an',
  title: 'Tên dự án',
  tagline: 'Mô tả ngắn 1 dòng',
  description: 'Mô tả chi tiết bài toán giải quyết',
  role: 'Vai trò của bạn',
  repositoryUrl: 'https://github.com/...',
  liveDemoUrl: undefined, // Điền URL nếu có demo thật, hoặc để undefined để ẩn
  techStack: {
    backend: ['Node.js', 'Express'],
    frontend: ['React', 'Tailwind CSS'],
    database: ['MongoDB'],
    tools: ['Git'],
  },
  keyFeatures: [
    'Tính năng 1...',
    'Tính năng 2...',
  ],
  technicalDetails: {
    architecture: 'Kiến trúc hệ thống...',
    highlights: ['Điểm nổi bật kỹ thuật...'],
  },
}
```

---

## 🌐 Hướng dẫn Triển khai lên Vercel (Deploy)

Dự án là ứng dụng Single Page Application tĩnh siêu nhẹ, hoàn toàn tương thích và tối ưu khi deploy lên **Vercel**:

1. Đẩy mã nguồn dự án lên kho lưu trữ GitHub cá nhân:
   ```bash
   git init
   git add .
   git commit -m "feat: complete personal portfolio website"
   git branch -M main
   git remote add origin https://github.com/<username>/portfolio.git
   git push -u origin main
   ```
2. Truy cập [vercel.com](https://vercel.com) và đăng nhập bằng tài khoản GitHub.
3. Chọn **Add New...** -> **Project** -> Chọn repository vừa tải lên.
4. Cấu hình cài đặt build (Vercel tự động nhận diện Vite):
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Nhấn nút **Deploy**. Sau khoảng 30 giây, website của bạn sẽ hoạt động trực tuyến với chứng chỉ SSL miễn phí!

---

## 📁 Cấu trúc thư mục mã nguồn
```text
Portfolio/
├── public/
│   ├── assets/
│   │   └── CV_Resume.pdf     # File CV ứng tuyển thực tế
│   └── favicon.ico           # Biểu tượng tab trình duyệt
├── src/
│   ├── components/           # Các thành phần giao diện tách bạch
│   │   ├── About.tsx         # Phần giới thiệu bản thân, học vấn, sở thích
│   │   ├── Contact.tsx       # Liên kết mạng xã hội & thông tin liên lạc
│   │   ├── Education.tsx     # Chi tiết học vấn ĐH Văn Hiến & GPA 3.33
│   │   ├── Footer.tsx        # Chân trang & nút cuộn lên đầu
│   │   ├── Hero.tsx          # Banner chào đón & Monogram "TT"
│   │   ├── Icons.tsx         # Bộ icon SVG chuyên dụng
│   │   ├── Navbar.tsx        # Thanh điều hướng sticky & menu mobile
│   │   ├── ProjectModal.tsx  # Cửa sổ xem chi tiết kiến trúc kỹ thuật dự án
│   │   ├── Projects.tsx      # Danh sách 2 dự án tiêu biểu (Chirp, GuitarX)
│   │   └── Skills.tsx        # Nhóm kỹ năng đã kiểm chứng
│   ├── data/
│   │   └── portfolio.ts      # Dữ liệu nội dung tập trung duy nhất
│   ├── types/
│   │   └── index.ts          # Định nghĩa kiểu dữ liệu TypeScript
│   ├── App.tsx               # Khung trang chính
│   ├── index.css             # Thiết lập Tailwind v4 & typography
│   └── main.tsx              # Điểm khởi động React
├── index.html                # HTML gốc với SEO Meta tags & Google Fonts
├── package.json              # Khai báo dependency và lệnh scripts
├── tsconfig.json             # Cấu hình TypeScript
└── vite.config.ts            # Cấu hình Vite & Tailwind plugin
```

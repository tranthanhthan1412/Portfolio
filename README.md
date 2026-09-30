# Trần Thanh Thắng — Portfolio

Website portfolio cá nhân, giới thiệu bản thân, kỹ năng, dự án, học vấn và CV ứng tuyển Backend / Fullstack Intern.

Sử dụng React 19, TypeScript, Vite, Tailwind CSS 4 và Lucide React.

## Chạy dự án

Cài đặt Node.js theo yêu cầu `engines` của phiên bản Vite trong `package-lock.json`, cùng npm.

```bash
npm ci
npm run dev
```

Mở địa chỉ do Vite hiển thị trong terminal (mặc định `http://localhost:5173`).

```bash
npm run build    # Kiểm tra TypeScript và tạo bản build trong dist/
npm run preview  # Xem trước bản build
```

## Cấu trúc

```text
public/
  assets/
    profile.jpg                  # Ảnh đại diện
    tran-thanh-thang-resume.pdf   # CV ứng tuyển
  favicon.ico
src/
  components/
    layout/                      # SiteHeader, SiteFooter
    sections/                    # Hero, About, Skills, Projects, Education, Contact
    modals/                      # ResumeModal, ProjectDetailsModal
    SocialIcons.tsx              # Biểu tượng GitHub, LinkedIn
  data/
    portfolio.ts                 # Nội dung portfolio
  styles/
    globals.css                  # Tailwind và CSS toàn cục
  types/
    portfolio.ts                 # Kiểu dữ liệu portfolio
  App.tsx                        # Ghép các phần của trang
  main.tsx                       # Khởi tạo React
index.html                       # HTML, metadata và font
vite.config.ts
tsconfig*.json
```

Component và tệp TSX dùng PascalCase; thư mục và tài nguyên tĩnh dùng chữ thường. Tên component thể hiện vai trò: `*Section`, `*Modal`, `SiteHeader`, `SiteFooter`.

## Cập nhật nội dung

- Sửa thông tin cá nhân, liên hệ, kỹ năng, học vấn và dự án tại [`src/data/portfolio.ts`](src/data/portfolio.ts).
- Thay ảnh và CV trong `public/assets/`; cập nhật `personal.avatarUrl` và `personal.cvUrl` nếu đổi tên tệp. Đường dẫn công khai bắt đầu bằng `/assets/`.
- Để `cvUrl`, email, LinkedIn hoặc số điện thoại trống nếu muốn ẩn liên kết tương ứng.
- Thêm dự án vào mảng `projects`, theo kiểu `Project` trong [`src/types/portfolio.ts`](src/types/portfolio.ts). Chỉ điền `liveDemoUrl` khi có bản demo.
- Sửa tiêu đề, mô tả và metadata chia sẻ tại `index.html`.

## Triển khai

Chạy `npm run build` và triển khai thư mục `dist/` lên dịch vụ lưu trữ website tĩnh. Với Vercel, chọn preset **Vite**, build command **`npm run build`**, output directory **`dist`**.

`node_modules/`, `dist/` và cache TypeScript là các tệp sinh tự động, không đưa vào Git. Cache TypeScript được lưu trong `node_modules/.cache/` để giữ thư mục gốc gọn gàng.

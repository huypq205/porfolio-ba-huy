# Portfolio — Phạm Quang Huy (Fresher BA)

Portfolio cá nhân, xây bằng Next.js + Tailwind CSS, sẵn sàng deploy miễn phí trên Vercel.

## Cấu trúc trang

- `/` — Trang chủ
- `/gioi-thieu` — Giới thiệu, học vấn, chứng chỉ, khen thưởng
- `/du-an` — Danh sách dự án
- `/du-an/he-thong-kho` — Case study: Hệ thống Quản lý Kho
- `/du-an/ai-agent-pm` — Case study: AI Agent hỗ trợ PM
- `/ky-nang` — Kỹ năng
- `/lien-he` — Liên hệ

## Chạy thử ở máy local

Cần cài [Node.js](https://nodejs.org) bản 20 trở lên.

```bash
npm install
npm run dev
```

Mở http://localhost:3000

## Việc cần làm trước khi public (rất quan trọng)

1. **Thay ảnh chân dung**: đang là placeholder ở trang `/gioi-thieu`.
   - Thêm file ảnh vào `public/images/portrait.jpg`
   - Mở `app/gioi-thieu/page.tsx`, tìm khối `<svg>` placeholder (có comment
     "Thay ảnh chân dung thật...") và thay bằng:
     ```jsx
     <img src="/images/portrait.jpg" alt="Phạm Quang Huy" className="w-full h-full object-cover" />
     ```
2. **Thay sơ đồ swimlane / use case bằng ảnh thật** (nếu bạn có file từ draw.io):
   - Export ảnh PNG từ draw.io, đặt vào `public/images/`
   - Trong `app/du-an/he-thong-kho/page.tsx`, thay `<SwimlaneDiagram />` và
     `<UseCaseDiagram />` bằng thẻ `<img src="/images/ten-file.png" ... />`
   - Hai component hiện tại (`components/SwimlaneDiagram.tsx`,
     `components/UseCaseDiagram.tsx`) là bản vẽ SVG minh họa dựa trên mô tả dự
     án trong CV — có thể giữ nguyên nếu bạn thích phong cách nhất quán này,
     không bắt buộc phải thay.
3. **Cập nhật link mockup Figma/draw.io thật** nếu muốn gắn vào case study
   (hiện chưa có link, bạn có thể thêm một nút "Xem mockup" trỏ ra ngoài).

## Deploy lên Vercel (miễn phí)

**Cách 1 — qua GitHub (khuyên dùng):**

1. Tạo repo mới trên GitHub, đẩy code lên:
   ```bash
   git init
   git add .
   git commit -m "Portfolio BA - Phạm Quang Huy"
   git branch -M main
   git remote add origin <link-repo-github-cua-ban>
   git push -u origin main
   ```
2. Vào https://vercel.com → **Add New Project** → chọn repo vừa tạo.
3. Vercel tự nhận diện Next.js, chỉ cần bấm **Deploy**.
4. Sau khi xong, bạn sẽ có domain dạng `ten-portfolio.vercel.app` — vào
   **Settings → Domains** để đổi thành tên bạn muốn (vd: `huypq-ba.vercel.app`).

**Cách 2 — qua Vercel CLI (nhanh, không cần GitHub):**

```bash
npm install -g vercel
vercel
```

Làm theo hướng dẫn trên terminal, chọn tên project → Vercel sẽ build và trả
về link `ten-portfolio.vercel.app` ngay lập tức.

## Tech stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4
- Font tự host qua `@fontsource` (Space Grotesk, Inter, JetBrains Mono) —
  không phụ thuộc Google Fonts lúc build

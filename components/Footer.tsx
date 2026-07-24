// export default function Footer() {
//   return (
//     <footer className="border-t border-[var(--line)] mt-32">
//       <div className="container-page py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
//         <div>
//           <p className="font-display font-semibold text-sm">Phạm Quang Huy</p>
//           <p className="text-sm text-[var(--ink-faint)] mt-0.5">
//             Fresher Business Analyst · Hà Nội
//           </p>
//         </div>
//         <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[var(--ink-soft)] font-mono-tag">
//           <a href="mailto:huypq205@gmail.com" className="hover:text-[var(--primary)]">
//             huypq205@gmail.com
//           </a>
//           <a href="tel:0947711898" className="hover:text-[var(--primary)]">
//             0947 711 898
//           </a>
//         </div>
//       </div>
//     </footer>
//   );
// }
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-32 bg-gradient-to-br from-[#08132d] via-[#16234a] to-[#4f46e5] border-t border-white/10 text-white">
      <div className="container-page py-20">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-14">

          {/* Left */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center justify-center font-bold text-lg">
                H
              </div>

              <div>
                <h3 className="text-xl font-semibold">
                  Phạm Quang Huy
                </h3>

                <p className="text-sm text-slate-400">
                  Fresher Business Analyst
                </p>
              </div>
            </div>

            <p className="max-w-sm leading-8 text-slate-400">
              Đam mê tìm hiểu bài toán nghiệp vụ và biến
              yêu cầu thành các giải pháp số hiệu quả. Luôn học hỏi
              và phát triển kỹ năng trong lĩnh vực Business Analysis,
              Mô hình hóa quy trình và Tư duy sản phẩm.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="uppercase tracking-[0.25em] text-xs text-slate-500 mb-6">
              Navigation
            </h4>

            <div className="space-y-4">
              <a
                href="gioi-thieu"
                className="block transition hover:text-cyan-400"
              >
                Giới thiệu
              </a>

              <a
                href="du-an"
                className="block transition hover:text-cyan-400"
              >
                Dự án
              </a>

              <a
                href="ki-nang"
                className="block transition hover:text-cyan-400"
              >
                Kĩ năng
              </a>

              <a
                href="lien-he"
                className="block transition hover:text-cyan-400"
              >
                Liên hệ
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="uppercase tracking-[0.25em] text-xs text-slate-500 mb-6">
              Get In Touch
            </h4>

            <div className="space-y-8">

              <div className="flex items-start gap-4">
                <Mail
                  size={20}
                  className="text-cyan-400 mt-1 flex-shrink-0"
                />

                <div>
                  <p className="text-xs uppercase text-slate-500 mb-1">
                    Email
                  </p>

                  <a
                    href="mailto:huypq205@gmail.com"
                    className="hover:text-cyan-400 transition"
                  >
                    huypq205@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone
                  size={20}
                  className="text-cyan-400 mt-1 flex-shrink-0"
                />

                <div>
                  <p className="text-xs uppercase text-slate-500 mb-1">
                    Phone
                  </p>

                  <a
                    href="tel:0947711898"
                    className="hover:text-cyan-400 transition"
                  >
                    0947 711 898
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin
                  size={20}
                  className="text-cyan-400 mt-1 flex-shrink-0"
                />

                <div>
                  <p className="text-xs uppercase text-slate-500 mb-1">
                    Location
                  </p>

                  <p>Hà Nội, Việt Nam</p>
                </div>
              </div>

            </div>
          </div>

        </div>

        <div className="mt-16 pt-8 border-t border-white/10">
          <p className="text-sm text-slate-500">
            © 2026 Phạm Quang Huy. Built with Next.js 24.
          </p>
        </div>

      </div>
    </footer>
  );
}
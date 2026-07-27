import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-32 bg-[#141414] border-t border-white/10 text-white">
      <div className="container-page py-20">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-14">

          {/* Left */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-full bg-[var(--primary)] flex items-center justify-center font-bold text-lg text-[#141414]">
                H
              </div>
              <div>
                <h3 className="text-xl font-semibold">Phạm Quang Huy</h3>
                <p className="text-sm text-white/40">Fresher Business Analyst</p>
              </div>
            </div>
            <p className="max-w-sm leading-8 text-white/40">
              Đam mê tìm hiểu các bài toán nghiệp vụ và biến
              yêu cầu thành các giải pháp số một cách hiệu quả. Luôn học hỏi
              và phát triển kỹ năng trong lĩnh vực Business Analysis,
              mô hình hóa quy trình và Tư duy sản phẩm.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="uppercase tracking-[0.25em] text-xs text-white/30 mb-6">
              Navigation
            </h4>
            <div className="space-y-4">
              <div className="space-y-4">
                <a href="/gioi-thieu" className="block text-white/60 transition hover:text-[var(--primary)]">Giới thiệu</a>
                <a href="/du-an" className="block text-white/60 transition hover:text-[var(--primary)]">Dự án</a>
                <a href="/ky-nang" className="block text-white/60 transition hover:text-[var(--primary)]">Kỹ năng</a>
                <a href="/lien-he" className="block text-white/60 transition hover:text-[var(--primary)]">Liên hệ</a>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="uppercase tracking-[0.25em] text-xs text-white/30 mb-6">
              Get In Touch
            </h4>
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <Mail size={20} className="text-[var(--primary)] mt-1 flex-shrink-0" />
                <div>
                  <p className="text-xs uppercase text-white/30 mb-1">Email</p>
                  <a href="mailto:huypq205@gmail.com" className="text-white/60 hover:text-[var(--primary)] transition">
                    huypq205@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone size={20} className="text-[var(--primary)] mt-1 flex-shrink-0" />
                <div>
                  <p className="text-xs uppercase text-white/30 mb-1">Phone</p>
                  <a href="tel:0947711898" className="text-white/60 hover:text-[var(--primary)] transition">
                    0947 711 898
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin size={20} className="text-[var(--primary)] mt-1 flex-shrink-0" />
                <div>
                  <p className="text-xs uppercase text-white/30 mb-1">Location</p>
                  <p className="text-white/60">Hà Nội, Việt Nam</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        <div className="mt-16 pt-8 border-t border-white/10">
          <p className="text-sm text-white/30">
            © 2026 Phạm Quang Huy. Built with Next.js.
          </p>
        </div>

      </div>
    </footer >
  );
}
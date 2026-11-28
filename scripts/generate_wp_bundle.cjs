const fs = require('fs');
const path = require('path');

// Reusable SVG Partners with clean vector graphics
const PARTNERS_MARQUEE_HTML = `
<!-- ================= PHẦN ĐỐI TÁC HÀNG HẢI CHUYỂN ĐỘNG VÔ TẬN ================= -->
<div class="nts-partners-section">
  <div class="nts-partners-inner">
    <div class="nts-section-badge">HỆ THỐNG LIÊN MINH TOÀN CẦU</div>
    <h3 class="nts-partners-title">ĐỐI TÁC CHIẾN LƯỢC & HÃNG TÀU HÀNG HẢI QUỐC TẾ</h3>
    <p class="nts-partners-subtitle">Nhất Thiên Sơn tự hào hợp tác chặt chẽ cùng các tập đoàn vận tải biển và logistics hàng đầu thế giới</p>
    
    <div class="nts-marquee-wrapper">
      <div class="nts-marquee-track">
        <!-- Logo 1: Huegatex -->
        <div class="nts-partner-card">
          <div class="nts-logo-box">
            <svg viewBox="0 0 160 40" class="nts-partner-svg">
              <path d="M12 6 C6 14, 6 26, 12 34 C18 26, 18 14, 12 6 Z" fill="#0284c7" />
              <circle cx="24" cy="20" r="5" fill="#f97316" />
              <text x="38" y="25" font-family="'Plus Jakarta Sans', sans-serif" font-weight="900" font-size="16" fill="#0f172a" letter-spacing="1">HUEGATEX</text>
            </svg>
          </div>
          <span class="nts-partner-caption">Dệt may Huế (HDM)</span>
        </div>

        <!-- Logo 2: ITL Logistics -->
        <div class="nts-partner-card">
          <div class="nts-logo-box">
            <svg viewBox="0 0 160 40" class="nts-partner-svg">
              <path d="M10 12 L28 8 L22 24 L10 12 Z" fill="#dc2626" />
              <path d="M16 20 L32 16 L26 32 L16 20 Z" fill="#ef4444" opacity="0.85" />
              <text x="40" y="27" font-family="'Plus Jakarta Sans', sans-serif" font-weight="900" font-size="20" fill="#002D62" letter-spacing="1.5">ITL</text>
            </svg>
          </div>
          <span class="nts-partner-caption">ITL Global Logistics</span>
        </div>

        <!-- Logo 3: Maersk Line -->
        <div class="nts-partner-card">
          <div class="nts-logo-box">
            <svg viewBox="0 0 160 40" class="nts-partner-svg">
              <rect x="6" y="8" width="24" height="24" rx="4" fill="#42B0D5" />
              <polygon points="18,11 20,17 26,17 21,21 23,27 18,23 13,27 15,21 10,17 16,17" fill="#ffffff" />
              <text x="38" y="26" font-family="'Plus Jakarta Sans', sans-serif" font-weight="900" font-size="17" fill="#1e293b" letter-spacing="2">MAERSK</text>
            </svg>
          </div>
          <span class="nts-partner-caption">Hãng tàu Maersk Đan Mạch</span>
        </div>

        <!-- Logo 4: ONE -->
        <div class="nts-partner-card">
          <div class="nts-logo-box">
            <svg viewBox="0 0 160 40" class="nts-partner-svg">
              <rect x="6" y="8" width="40" height="24" rx="4" fill="#FF1493" />
              <text x="26" y="25" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-weight="900" font-size="15" fill="#ffffff" letter-spacing="1">ONE</text>
              <text x="54" y="25" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="12" fill="#334155">NETWORK</text>
            </svg>
          </div>
          <span class="nts-partner-caption">Ocean Network Express</span>
        </div>

        <!-- Logo 5: COSCO -->
        <div class="nts-partner-card">
          <div class="nts-logo-box">
            <svg viewBox="0 0 160 40" class="nts-partner-svg">
              <circle cx="18" cy="20" r="12" fill="none" stroke="#003399" stroke-width="3" />
              <path d="M10 20 Q18 12 26 20 Q18 28 10 20" fill="#dc2626" />
              <text x="38" y="26" font-family="'Plus Jakarta Sans', sans-serif" font-weight="900" font-size="16" fill="#003399" letter-spacing="1.5">COSCO</text>
            </svg>
          </div>
          <span class="nts-partner-caption">COSCO Shipping Heavy</span>
        </div>

        <!-- Logo 6: CMA CGM -->
        <div class="nts-partner-card">
          <div class="nts-logo-box">
            <svg viewBox="0 0 160 40" class="nts-partner-svg">
              <rect x="6" y="10" width="20" height="20" rx="3" fill="#002D62" />
              <path d="M12 10 L26 10 L16 30 L6 30 Z" fill="#dc2626" opacity="0.9" />
              <text x="34" y="25" font-family="'Plus Jakarta Sans', sans-serif" font-weight="900" font-size="15" fill="#002D62" letter-spacing="1">CMA CGM</text>
            </svg>
          </div>
          <span class="nts-partner-caption">Hãng tàu CMA CGM Pháp</span>
        </div>

        <!-- DUPLICATE SET CHO HIỆU ỨNG VÔ TẬN -->
        <div class="nts-partner-card">
          <div class="nts-logo-box">
            <svg viewBox="0 0 160 40" class="nts-partner-svg">
              <path d="M12 6 C6 14, 6 26, 12 34 C18 26, 18 14, 12 6 Z" fill="#0284c7" />
              <circle cx="24" cy="20" r="5" fill="#f97316" />
              <text x="38" y="25" font-family="'Plus Jakarta Sans', sans-serif" font-weight="900" font-size="16" fill="#0f172a" letter-spacing="1">HUEGATEX</text>
            </svg>
          </div>
          <span class="nts-partner-caption">Dệt may Huế (HDM)</span>
        </div>

        <div class="nts-partner-card">
          <div class="nts-logo-box">
            <svg viewBox="0 0 160 40" class="nts-partner-svg">
              <path d="M10 12 L28 8 L22 24 L10 12 Z" fill="#dc2626" />
              <path d="M16 20 L32 16 L26 32 L16 20 Z" fill="#ef4444" opacity="0.85" />
              <text x="40" y="27" font-family="'Plus Jakarta Sans', sans-serif" font-weight="900" font-size="20" fill="#002D62" letter-spacing="1.5">ITL</text>
            </svg>
          </div>
          <span class="nts-partner-caption">ITL Global Logistics</span>
        </div>

        <div class="nts-partner-card">
          <div class="nts-logo-box">
            <svg viewBox="0 0 160 40" class="nts-partner-svg">
              <rect x="6" y="8" width="24" height="24" rx="4" fill="#42B0D5" />
              <polygon points="18,11 20,17 26,17 21,21 23,27 18,23 13,27 15,21 10,17 16,17" fill="#ffffff" />
              <text x="38" y="26" font-family="'Plus Jakarta Sans', sans-serif" font-weight="900" font-size="17" fill="#1e293b" letter-spacing="2">MAERSK</text>
            </svg>
          </div>
          <span class="nts-partner-caption">Hãng tàu Maersk Đan Mạch</span>
        </div>

        <div class="nts-partner-card">
          <div class="nts-logo-box">
            <svg viewBox="0 0 160 40" class="nts-partner-svg">
              <rect x="6" y="8" width="40" height="24" rx="4" fill="#FF1493" />
              <text x="26" y="25" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-weight="900" font-size="15" fill="#ffffff" letter-spacing="1">ONE</text>
              <text x="54" y="25" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="12" fill="#334155">NETWORK</text>
            </svg>
          </div>
          <span class="nts-partner-caption">Ocean Network Express</span>
        </div>
      </div>
    </div>
  </div>
</div>
`;

// Reusable Footer HTML
const FOOTER_HTML = `
<!-- ================= CHÂN TRANG FOOTER CHÍNH THỨC NHẤT THIÊN SƠN ================= -->
<footer class="nts-footer-section">
  <div class="nts-footer-inner">
    <div class="nts-footer-grid">
      
      <!-- Cột 1: Thông tin thương hiệu & Logo -->
      <div class="nts-footer-col">
        <div class="nts-footer-logo-wrap">
          <div class="nts-logo-white-box">
            <img src="https://i.postimg.cc/fL1w7gQw/Logo-Nhat-Thien-Son-Sai-Gon.png" alt="Nhất Thiên Sơn Sài Gòn" class="nts-footer-logo-img" />
          </div>
          <div class="nts-brand-title-wrap">
            <span class="nts-brand-sub">CÔNG TY TNHH</span>
            <span class="nts-brand-main">NHẤT THIÊN SƠN SÀI GÒN</span>
          </div>
        </div>
        <p class="nts-footer-desc">
          Nhà cung cấp giải pháp vận tải đa phương thức, giao nhận đường biển FCL/LCL, vận chuyển hàng không và khai báo hải quan chuyên nghiệp hàng đầu tại Việt Nam.
        </p>
        
        <!-- Bộ 3 nút Mạng xã hội chính thức -->
        <div class="nts-social-links">
          <a href="https://facebook.com" target="_blank" rel="noopener" class="nts-social-btn" title="Facebook Nhất Thiên Sơn">
            <svg viewBox="0 0 24 24" class="nts-icon-svg" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            Facebook
          </a>
          <a href="https://zalo.me/0888447239" target="_blank" rel="noopener" class="nts-social-btn nts-zalo-btn" title="Zalo Official">
            <span class="nts-zalo-dot">Z</span>
            Zalo 0888.447.239
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener" class="nts-social-btn" title="LinkedIn">
            <svg viewBox="0 0 24 24" class="nts-icon-svg" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            LinkedIn
          </a>
        </div>
      </div>

      <!-- Cột 2: Danh mục dịch vụ -->
      <div class="nts-footer-col">
        <h4 class="nts-footer-heading">DỊCH VỤ VẬN TẢI</h4>
        <ul class="nts-footer-menu">
          <li><a href="#dich-vu">Vận tải Đường biển (FCL / LCL Quốc tế)</a></li>
          <li><a href="#dich-vu">Vận tải Đường bộ & Xe đầu kéo Container</a></li>
          <li><a href="#dich-vu">Vận chuyển Hàng không Hỏa tốc</a></li>
          <li><a href="#dich-vu">Hệ thống Kho bãi & Phân phối (WMS)</a></li>
          <li><a href="#dich-vu">Khai báo Hải quan & Thủ tục Xuất nhập khẩu</a></li>
          <li><a href="#bao-gia">Bảo hiểm hàng hóa & Đóng gói pallet chuẩn</a></li>
        </ul>
      </div>

      <!-- Cột 3: Liên kết nhanh -->
      <div class="nts-footer-col">
        <h4 class="nts-footer-heading">THÔNG TIN HỖ TRỢ</h4>
        <ul class="nts-footer-menu">
          <li><a href="#gioi-thieu">Về Nhất Thiên Sơn Sài Gòn</a></li>
          <li><a href="#tra-cuu">Tra cứu Hành trình Vận đơn (Tracking)</a></li>
          <li><a href="#du-an">Dự án Logistics tiêu biểu</a></li>
          <li><a href="#uu-dai">Chính sách ưu đãi doanh nghiệp</a></li>
          <li><a href="#bao-gia">Yêu cầu báo giá cước tuyến nhanh</a></li>
          <li><a href="tel:0888447239">Hotline tư vấn khẩn cấp 24/7</a></li>
        </ul>
      </div>

      <!-- Cột 4: Thông tin liên hệ & Pháp lý -->
      <div class="nts-footer-col">
        <h4 class="nts-footer-heading">TRỤ SỞ & LIÊN HỆ</h4>
        <div class="nts-contact-item">
          <svg viewBox="0 0 24 24" class="nts-contact-icon" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
          <span>Số 18, Đường số 1, KDC Cityland Park Hills, P.10, Q.Gò Vấp, TP.HCM</span>
        </div>
        <div class="nts-contact-item">
          <svg viewBox="0 0 24 24" class="nts-contact-icon" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
          <a href="tel:0888447239" class="nts-hotline-highlight">0888.447.239 (Hotline 24/7)</a>
        </div>
        <div class="nts-contact-item">
          <svg viewBox="0 0 24 24" class="nts-contact-icon" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
          <span>operation@nhatthienson.com</span>
        </div>

        <!-- Dấu Bộ Công Thương & Chứng nhận -->
        <div class="nts-badge-bct">
          <div class="nts-bct-icon">✓</div>
          <div>
            <div class="nts-bct-title">ĐÃ ĐĂNG KÝ VẬN TẢI QUỐC TẾ</div>
            <div class="nts-bct-sub">Mã số thuế: 0316889241 - Sở KH&ĐT TP.HCM</div>
          </div>
        </div>
      </div>

    </div>

    <!-- Thanh bản quyền đáy trang -->
    <div class="nts-footer-bottom">
      <div>© 2026 CÔNG TY TNHH NHẤT THIÊN SƠN SÀI GÒN. All rights reserved.</div>
      <div>Hệ thống quản lý chuỗi cung ứng chuẩn quốc tế ISO 9001:2015</div>
    </div>
  </div>
</footer>
`;

// Base scoped CSS
const BASE_CSS = `
<style>
/* NHÚNG GOOGLE FONT CHUẨN TIẾNG VIỆT 100% */
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,600;1,700&display=swap&subset=vietnamese');

/* KHẮC PHỤC TRIỆT ĐỂ LỖI FONT TRÊN MỌI THEME WORDPRESS */
.nts-wp-scope,
.nts-wp-scope * {
  font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif !important;
  box-sizing: border-box !important;
  -webkit-font-smoothing: antialiased !important;
  -moz-osx-font-smoothing: grayscale !important;
  text-rendering: optimizeLegibility !important;
}

.nts-wp-scope {
  width: 100% !important;
  background-color: #f8fafc;
  color: #1e293b;
  line-height: 1.6;
  margin: 0;
  padding: 0;
}

/* TIÊU ĐỀ & VĂN BẢN CHUNG */
.nts-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}
.nts-hero-banner {
  background: linear-gradient(135deg, #001A3D 0%, #002D62 60%, #0B3B7B 100%);
  color: #ffffff;
  padding: 60px 20px;
  text-align: center;
  position: relative;
  overflow: hidden;
}
.nts-badge-pill {
  display: inline-block;
  background: rgba(255, 90, 0, 0.15);
  border: 1px solid #FF5A00;
  color: #FFC72C;
  font-size: 13px;
  font-weight: 800;
  padding: 6px 18px;
  border-radius: 50px;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 16px;
}
.nts-hero-title {
  font-size: 36px;
  font-weight: 900;
  color: #ffffff;
  margin: 0 0 16px 0;
  line-height: 1.25;
}
.nts-hero-title span {
  color: #FFC72C;
}
.nts-hero-sub {
  font-size: 16px;
  color: #cbd5e1;
  max-width: 780px;
  margin: 0 auto;
  line-height: 1.7;
}

/* NÚT BẤM */
.nts-btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: linear-gradient(135deg, #FF5A00 0%, #E04D00 100%);
  color: #ffffff !important;
  font-size: 15px;
  font-weight: 700;
  padding: 13px 28px;
  border-radius: 8px;
  text-decoration: none !important;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(255, 90, 0, 0.35);
}
.nts-btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(255, 90, 0, 0.5);
  background: #ff6814;
}
.nts-btn-outline {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: transparent;
  color: #002D62 !important;
  border: 2px solid #002D62;
  font-size: 15px;
  font-weight: 700;
  padding: 11px 26px;
  border-radius: 8px;
  text-decoration: none !important;
  cursor: pointer;
  transition: all 0.3s ease;
}
.nts-btn-outline:hover {
  background: #002D62;
  color: #ffffff !important;
}

/* ĐỐI TÁC CUỘN VÔ TẬN (MARQUEE) */
.nts-partners-section {
  background: #ffffff;
  padding: 50px 20px;
  border-top: 1px solid #e2e8f0;
  border-bottom: 1px solid #e2e8f0;
}
.nts-partners-inner {
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
}
.nts-section-badge {
  font-size: 12px;
  font-weight: 800;
  color: #FF5A00;
  letter-spacing: 2px;
  margin-bottom: 8px;
}
.nts-partners-title {
  font-size: 24px;
  font-weight: 900;
  color: #002D62;
  margin: 0 0 10px 0;
}
.nts-partners-subtitle {
  font-size: 14.5px;
  color: #64748b;
  margin: 0 auto 35px auto;
  max-width: 650px;
}
.nts-marquee-wrapper {
  overflow: hidden;
  position: relative;
  width: 100%;
  padding: 10px 0;
}
.nts-marquee-wrapper::before,
.nts-marquee-wrapper::after {
  content: '';
  position: absolute;
  top: 0;
  width: 70px;
  height: 100%;
  z-index: 2;
  pointer-events: none;
}
.nts-marquee-wrapper::before {
  left: 0;
  background: linear-gradient(to right, #ffffff, transparent);
}
.nts-marquee-wrapper::after {
  right: 0;
  background: linear-gradient(to left, #ffffff, transparent);
}
.nts-marquee-track {
  display: flex;
  gap: 30px;
  width: max-content;
  animation: ntsMarqueeScroll 28s linear infinite;
}
.nts-marquee-track:hover {
  animation-play-state: paused;
}
@keyframes ntsMarqueeScroll {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
.nts-partner-card {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 14px 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-width: 190px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.03);
  transition: all 0.3s ease;
}
.nts-partner-card:hover {
  transform: translateY(-4px);
  border-color: #cbd5e1;
  box-shadow: 0 6px 16px rgba(0,0,0,0.08);
}
.nts-logo-box {
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.nts-partner-svg {
  height: 34px;
  width: auto;
  max-width: 150px;
}
.nts-partner-caption {
  font-size: 11px;
  color: #64748b;
  font-weight: 600;
  margin-top: 6px;
}

/* CHÂN TRANG FOOTER */
.nts-footer-section {
  background: #001838;
  color: #94a3b8;
  padding: 60px 20px 25px 20px;
  border-top: 4px solid #FF5A00;
}
.nts-footer-inner {
  max-width: 1200px;
  margin: 0 auto;
}
.nts-footer-grid {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1.3fr;
  gap: 35px;
  margin-bottom: 50px;
}
@media (max-width: 992px) {
  .nts-footer-grid { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 600px) {
  .nts-footer-grid { grid-template-columns: 1fr; }
}
.nts-footer-logo-wrap {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 18px;
}
.nts-logo-white-box {
  background: #ffffff;
  padding: 6px 12px;
  border-radius: 8px;
  display: flex;
  align-items: center;
}
.nts-footer-logo-img {
  height: 38px;
  width: auto;
}
.nts-brand-title-wrap {
  display: flex;
  flex-direction: column;
}
.nts-brand-sub {
  font-size: 10px;
  font-weight: 700;
  color: #94a3b8;
  letter-spacing: 1px;
}
.nts-brand-main {
  font-size: 15px;
  font-weight: 900;
  color: #ffffff;
  letter-spacing: 0.5px;
}
.nts-footer-desc {
  font-size: 13.5px;
  line-height: 1.7;
  color: #94a3b8;
  margin-bottom: 22px;
}
.nts-social-links {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
.nts-social-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #0b254a;
  color: #ffffff !important;
  font-size: 12px;
  font-weight: 700;
  padding: 8px 14px;
  border-radius: 6px;
  text-decoration: none !important;
  border: 1px solid #1e3a63;
  transition: all 0.2s;
}
.nts-social-btn:hover {
  background: #FF5A00;
  border-color: #FF5A00;
}
.nts-icon-svg {
  width: 14px;
  height: 14px;
}
.nts-zalo-dot {
  background: #0068ff;
  color: #ffffff;
  width: 16px;
  height: 16px;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 900;
  display: flex;
  align-items: center;
  justify-content: center;
}
.nts-footer-heading {
  font-size: 14px;
  font-weight: 800;
  color: #ffffff;
  margin: 0 0 20px 0;
  letter-spacing: 1px;
  border-left: 3px solid #FF5A00;
  padding-left: 10px;
}
.nts-footer-menu {
  list-style: none;
  padding: 0;
  margin: 0;
}
.nts-footer-menu li {
  margin-bottom: 11px;
}
.nts-footer-menu a {
  color: #94a3b8;
  text-decoration: none !important;
  font-size: 13.5px;
  transition: color 0.2s;
}
.nts-footer-menu a:hover {
  color: #FFC72C;
  padding-left: 4px;
}
.nts-contact-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 12px;
  font-size: 13.5px;
  color: #94a3b8;
}
.nts-contact-icon {
  width: 16px;
  height: 16px;
  margin-top: 3px;
  flex-shrink: 0;
  color: #FF5A00;
}
.nts-hotline-highlight {
  color: #FFC72C !important;
  font-size: 15px;
  font-weight: 800;
  text-decoration: none !important;
}
.nts-badge-bct {
  background: #00224d;
  border: 1px solid #0d386c;
  border-radius: 8px;
  padding: 12px 14px;
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 18px;
}
.nts-bct-icon {
  background: #10b981;
  color: #ffffff;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  font-size: 13px;
  font-weight: 900;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.nts-bct-title {
  font-size: 11.5px;
  font-weight: 800;
  color: #ffffff;
}
.nts-bct-sub {
  font-size: 10.5px;
  color: #94a3b8;
}
.nts-footer-bottom {
  border-top: 1px solid #0f2c54;
  padding-top: 22px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 12px;
  color: #64748b;
}

/* CARDS & GRIDS TRANG CHỦ & DỊCH VỤ */
.nts-stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin: -35px auto 40px auto;
  max-width: 1150px;
  padding: 0 20px;
  position: relative;
  z-index: 10;
}
@media (max-width: 800px) {
  .nts-stats-grid { grid-template-columns: repeat(2, 1fr); margin-top: 20px; }
}
.nts-stat-card {
  background: #ffffff;
  padding: 22px 18px;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(0,0,0,0.08);
  border: 1px solid #e2e8f0;
  text-align: center;
  border-bottom: 4px solid #002D62;
}
.nts-stat-num {
  font-size: 32px;
  font-weight: 900;
  color: #002D62;
  line-height: 1;
  margin-bottom: 6px;
}
.nts-stat-num span { color: #FF5A00; }
.nts-stat-label {
  font-size: 13px;
  font-weight: 700;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.nts-services-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 25px;
  margin: 40px 0;
}
@media (max-width: 768px) {
  .nts-services-grid { grid-template-columns: 1fr; }
}
.nts-service-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 30px;
  box-shadow: 0 4px 16px rgba(0,0,0,0.04);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}
.nts-service-card:hover {
  transform: translateY(-5px);
  border-color: #002D62;
  box-shadow: 0 10px 28px rgba(0,45,98,0.12);
}
.nts-service-tag {
  display: inline-block;
  background: #f1f5f9;
  color: #002D62;
  font-size: 11px;
  font-weight: 800;
  padding: 4px 10px;
  border-radius: 6px;
  margin-bottom: 12px;
  width: fit-content;
}
.nts-service-title {
  font-size: 20px;
  font-weight: 900;
  color: #002D62;
  margin: 0 0 12px 0;
}
.nts-service-desc {
  font-size: 14px;
  color: #475569;
  line-height: 1.65;
  margin-bottom: 18px;
}
.nts-service-points {
  list-style: none;
  padding: 0;
  margin: 0 0 22px 0;
}
.nts-service-points li {
  font-size: 13px;
  color: #334155;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.nts-service-points li::before {
  content: '✓';
  color: #10b981;
  font-weight: 900;
}

/* KHUNG TRA CỨU VẬN ĐƠN */
.nts-tracking-box {
  background: #ffffff;
  max-width: 780px;
  margin: 30px auto 0 auto;
  padding: 12px;
  border-radius: 12px;
  box-shadow: 0 12px 35px rgba(0,0,0,0.25);
  display: flex;
  gap: 10px;
}
@media (max-width: 600px) {
  .nts-tracking-box { flex-direction: column; }
}
.nts-tracking-input {
  flex: 1;
  border: 1px solid #cbd5e1 !important;
  border-radius: 8px;
  padding: 12px 18px;
  font-size: 15px;
  color: #0f172a;
  outline: none;
}
.nts-tracking-input:focus {
  border-color: #002D62 !important;
  box-shadow: 0 0 0 3px rgba(0,45,98,0.15);
}

/* QUY TRÌNH 4 BƯỚC */
.nts-process-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin: 40px 0;
}
@media (max-width: 800px) {
  .nts-process-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 500px) {
  .nts-process-grid { grid-template-columns: 1fr; }
}
.nts-step-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 24px 18px;
  text-align: center;
  position: relative;
}
.nts-step-num {
  width: 42px;
  height: 42px;
  background: #002D62;
  color: #FFC72C;
  font-size: 18px;
  font-weight: 900;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 14px auto;
  border: 2px solid #FF5A00;
}
.nts-step-title {
  font-size: 16px;
  font-weight: 800;
  color: #002D62;
  margin: 0 0 8px 0;
}
.nts-step-desc {
  font-size: 13px;
  color: #64748b;
  margin: 0;
  line-height: 1.5;
}

/* FORM BÁO GIÁ TRỰC TUYẾN */
.nts-quote-wrapper {
  background: #ffffff;
  border-radius: 16px;
  border: 1px solid #e2e8f0;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0,0,0,0.06);
  display: grid;
  grid-template-columns: 1fr 1.3fr;
  margin: 40px 0;
}
@media (max-width: 850px) {
  .nts-quote-wrapper { grid-template-columns: 1fr; }
}
.nts-quote-info {
  background: linear-gradient(135deg, #001f47 0%, #002D62 100%);
  color: #ffffff;
  padding: 40px 30px;
}
.nts-quote-form {
  padding: 40px 30px;
  background: #ffffff;
}
.nts-form-group {
  margin-bottom: 16px;
}
.nts-form-label {
  display: block;
  font-size: 13px;
  font-weight: 700;
  color: #334155;
  margin-bottom: 6px;
}
.nts-form-control {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid #cbd5e1 !important;
  border-radius: 6px;
  font-size: 14px;
  color: #0f172a;
}
.nts-form-control:focus {
  border-color: #FF5A00 !important;
  outline: none;
  box-shadow: 0 0 0 3px rgba(255,90,0,0.15);
}
</style>
`;

// Build Page 1: Trang Chủ (Home)
const PAGE_HOME_HTML = `
<!-- ==========================================================================
     TRANG CHỦ - CÔNG TY TNHH NHẤT THIÊN SƠN SÀI GÒN LOGISTICS
     Copy toàn bộ mã này vào khối "Custom HTML" trên trang chủ WordPress
     ========================================================================== -->
${BASE_CSS}

<div class="nts-wp-scope">
  <!-- HERO BANNER TRANG CHỦ -->
  <div class="nts-hero-banner">
    <div class="nts-container">
      <div class="nts-badge-pill">GIẢI PHÁP VẬN TẢI & LOGISTICS QUỐC TẾ</div>
      <h1 class="nts-hero-title">KẾT NỐI TOÀN CẦU, <span>TỐI ƯU CHI PHÍ</span> CHUỖI CUNG ỨNG</h1>
      <p class="nts-hero-sub">Nhất Thiên Sơn Logistics cung cấp dịch vụ giao nhận đường biển quốc tế, đường bộ nội địa, hàng không hỏa tốc và kho bãi hiện đại, đồng hành cùng hơn 500+ doanh nghiệp xuất nhập khẩu.</p>
      
      <!-- Khung tra cứu nhanh vận đơn -->
      <div class="nts-tracking-box">
        <input type="text" id="ntsHomeTrackingInput" class="nts-tracking-input" placeholder="Nhập số vận đơn (VD: NTS-VN-8899, ONE2026, MSK9921)..." />
        <button class="nts-btn-primary" onclick="alert('Hệ thống đang đồng bộ dữ liệu vệ tinh AIS. Vui lòng liên hệ Hotline 0888.447.239 để được thông báo tọa độ thực tế tức thì!')">
          Tra Cứu Vận Đơn
        </button>
      </div>
    </div>
  </div>

  <!-- 4 THỐNG KÊ NĂNG LỰC -->
  <div class="nts-stats-grid">
    <div class="nts-stat-card">
      <div class="nts-stat-num">10<span>+</span></div>
      <div class="nts-stat-label">Năm kinh nghiệm</div>
    </div>
    <div class="nts-stat-card">
      <div class="nts-stat-num">50K<span>+</span></div>
      <div class="nts-stat-label">TEU Container / Năm</div>
    </div>
    <div class="nts-stat-card">
      <div class="nts-stat-num">99.8<span>%</span></div>
      <div class="nts-stat-label">Đúng tiến độ cam kết</div>
    </div>
    <div class="nts-stat-card">
      <div class="nts-stat-num">24<span>/7</span></div>
      <div class="nts-stat-label">Hỗ trợ khẩn cấp</div>
    </div>
  </div>

  <!-- 4 DỊCH VỤ TRỌNG TÂM -->
  <div class="nts-container" style="padding-bottom: 40px;">
    <div style="text-align: center; margin-bottom: 30px;">
      <div class="nts-section-badge">DỊCH VỤ CỐT LÕI</div>
      <h2 style="font-size: 28px; font-weight: 900; color: #002D62; margin: 0 0 10px 0;">GIẢI PHÁP LOGISTICS TOÀN DIỆN</h2>
      <p style="color: #64748b; font-size: 15px; margin: 0;">Linh hoạt, an toàn tuyệt đối và tiết kiệm từ 15-25% chi phí vận hành cho doanh nghiệp</p>
    </div>

    <div class="nts-services-grid">
      <!-- Dịch vụ 1 -->
      <div class="nts-service-card">
        <div>
          <span class="nts-service-tag">SEA FREIGHT</span>
          <h3 class="nts-service-title">Vận Tải Đường Biển Quốc Tế</h3>
          <p class="nts-service-desc">Vận chuyển FCL nguyên container và LCL hàng lẻ đi Bắc Mỹ, Châu Âu, Nhật Bản, Hàn Quốc và Đông Nam Á với giá cước ưu đãi trực tiếp từ hãng tàu.</p>
          <ul class="nts-service-points">
            <li>Hợp đồng dài hạn với Maersk, ONE, COSCO, CMA CGM</li>
            <li>Đảm bảo slot mùa cao điểm không bị delay tàu</li>
            <li>Hỗ trợ làm thủ tục hải quan xuất nhập trọn gói</li>
          </ul>
        </div>
        <div>
          <a href="#bao-gia" class="nts-btn-primary" style="width: 100%;">Nhận Báo Giá Cước Tàu</a>
        </div>
      </div>

      <!-- Dịch vụ 2 -->
      <div class="nts-service-card">
        <div>
          <span class="nts-service-tag">INLAND TRUCKING</span>
          <h3 class="nts-service-title">Vận Tải Đường Bộ & Đầu Kéo</h3>
          <p class="nts-service-desc">Đội ngũ hơn 45+ xe đầu kéo container hiện đại, xe tải thùng kín đạt chuẩn GPS kết nối liên tục từ cảng Cát Lái, Cái Mép đến các khu công nghiệp toàn quốc.</p>
          <ul class="nts-service-points">
            <li>Theo dõi định vị GPS hành trình theo thời gian thực</li>
            <li>Giao hàng tận kho Door-to-Door chuẩn xác từng giờ</li>
            <li>Bảo hiểm hàng hóa 100% giá trị theo hợp đồng</li>
          </ul>
        </div>
        <div>
          <a href="#bao-gia" class="nts-btn-primary" style="width: 100%;">Điều Xe Container Ngay</a>
        </div>
      </div>

      <!-- Dịch vụ 3 -->
      <div class="nts-service-card">
        <div>
          <span class="nts-service-tag">AIR FREIGHT</span>
          <h3 class="nts-service-title">Vận Chuyển Hàng Không Hỏa Tốc</h3>
          <p class="nts-service-desc">Chuyên trách hàng mẫu, linh kiện điện tử, dược phẩm và hàng may mặc cần giao gấp đến các thị trường trọng điểm trên toàn cầu trong 24-48 giờ.</p>
          <ul class="nts-service-points">
            <li>Đối tác của các hãng hàng không Vietnam Airlines, Cathay, Emirates</li>
            <li>Ưu tiên bốc dỡ và thủ tục hải quan sân bay Tân Sơn Nhất / Nội Bài</li>
            <li>Kiểm soát nhiệt độ cho mặt hàng đặc thù</li>
          </ul>
        </div>
        <div>
          <a href="#bao-gia" class="nts-btn-primary" style="width: 100%;">Tư Vấn Cước Bay Nhanh</a>
        </div>
      </div>

      <!-- Dịch vụ 4 -->
      <div class="nts-service-card">
        <div>
          <span class="nts-service-tag">WAREHOUSING</span>
          <h3 class="nts-service-title">Hệ Thống Kho Bãi & Phân Phối</h3>
          <p class="nts-service-desc">Hệ thống kho diện tích hơn 15.000m² tại Bình Dương, Đồng Nai và TP.HCM, trang bị phần mềm WMS quét mã Barcode, kiểm kê tự động.</p>
          <ul class="nts-service-points">
            <li>Dịch vụ đóng gói pallet, dán nhãn tem phụ chuẩn xuất khẩu</li>
            <li>Hệ thống camera giám sát an ninh 24/24 và PCCC tiêu chuẩn</li>
            <li>Lưu kho ngắn hạn và dài hạn với chi phí linh hoạt</li>
          </ul>
        </div>
        <div>
          <a href="#bao-gia" class="nts-btn-primary" style="width: 100%;">Đặt Kho Bãi Tiện Ích</a>
        </div>
      </div>
    </div>
  </div>

  <!-- PHẦN ĐỐI TÁC HÀNG HẢI -->
  ${PARTNERS_MARQUEE_HTML}

  <!-- KHUNG CAM KẾT & QUY TRÌNH 4 BƯỚC -->
  <div class="nts-container" style="padding: 50px 20px;">
    <div style="text-align: center; margin-bottom: 25px;">
      <div class="nts-section-badge">QUY TRÌNH LÀM VIỆC</div>
      <h2 style="font-size: 26px; font-weight: 900; color: #002D62; margin: 0 0 10px 0;">4 BƯỚC TIẾP NHẬN & XỬ LÝ ĐƠN HÀNG</h2>
      <p style="color: #64748b; font-size: 14.5px;">Chuẩn hóa quy trình giúp hàng hóa thông suốt và bảo mật tuyệt đối</p>
    </div>

    <div class="nts-process-grid">
      <div class="nts-step-card">
        <div class="nts-step-num">1</div>
        <h4 class="nts-step-title">Tiếp nhận yêu cầu</h4>
        <p class="nts-step-desc">Khảo sát loại hàng, kích thước, khối lượng và lộ trình cần vận chuyển.</p>
      </div>
      <div class="nts-step-card">
        <div class="nts-step-num">2</div>
        <h4 class="nts-step-title">Báo giá & Ký kết</h4>
        <p class="nts-step-desc">Lên phương án cước tối ưu nhất và cam kết tiến độ bằng văn bản pháp lý.</p>
      </div>
      <div class="nts-step-card">
        <div class="nts-step-num">3</div>
        <h4 class="nts-step-title">Vận hành & Theo dõi</h4>
        <p class="nts-step-desc">Đóng gói, bốc xếp, thông quan và cập nhật GPS hành trình liên tục.</p>
      </div>
      <div class="nts-step-card">
        <div class="nts-step-num">4</div>
        <h4 class="nts-step-title">Giao nhận & Đối soát</h4>
        <p class="nts-step-desc">Giao hàng tận tay, ký biên bản bàn giao hoàn chỉnh và hóa đơn VAT.</p>
      </div>
    </div>

    <!-- HỘP KÊU GỌI HÀNH ĐỘNG -->
    <div style="background: linear-gradient(135deg, #002D62 0%, #001838 100%); border-radius: 16px; padding: 40px 30px; text-align: center; color: #ffffff; margin-top: 30px; border: 1px solid rgba(255,90,0,0.3);">
      <h3 style="font-size: 24px; font-weight: 900; color: #FFC72C; margin: 0 0 10px 0;">BẠN CẦN TƯ VẤN CƯỚC VẬN CHUYỂN TIẾT KIỆM CHO ĐƠN HÀNG MỚI?</h3>
      <p style="color: #cbd5e1; font-size: 15px; max-width: 650px; margin: 0 auto 25px auto;">Đội ngũ chuyên viên logistics của Nhất Thiên Sơn luôn sẵn sàng tính toán phương án tối ưu nhất trong vòng 15 phút.</p>
      <div style="display: flex; gap: 14px; justify-content: center; flex-wrap: wrap;">
        <a href="tel:0888447239" class="nts-btn-primary">Gọi Hotline: 0888.447.239</a>
        <a href="https://zalo.me/0888447239" target="_blank" class="nts-btn-outline" style="border-color: #ffffff; color: #ffffff !important;">Nhắn Zalo Nhận Báo Giá</a>
      </div>
    </div>
  </div>

  <!-- CHÂN TRANG FOOTER CHÍNH THỨC -->
  ${FOOTER_HTML}
</div>
`;

// Build Page 2: Trang Dịch Vụ (Services)
const PAGE_SERVICES_HTML = `
<!-- ==========================================================================
     TRANG DỊCH VỤ - CÔNG TY TNHH NHẤT THIÊN SƠN SÀI GÒN LOGISTICS
     Copy toàn bộ mã này vào khối "Custom HTML" trên trang Dịch Vụ WordPress
     ========================================================================== -->
${BASE_CSS}

<div class="nts-wp-scope">
  <!-- HERO BANNER TRANG DỊCH VỤ -->
  <div class="nts-hero-banner">
    <div class="nts-container">
      <div class="nts-badge-pill">DANH MỤC DỊCH VỤ CHUYÊN SÂU</div>
      <h1 class="nts-hero-title">DỊCH VỤ VẬN TẢI & <span>LOGISTICS TRỌN GÓI</span></h1>
      <p class="nts-hero-sub">Hệ thống dịch vụ chuẩn hóa quốc tế: Đường biển FCL/LCL, Đường bộ đầu kéo container, Hàng không hỏa tốc và Kho bãi thông minh WMS.</p>
    </div>
  </div>

  <!-- CHI TIẾT 4 NHÓM DỊCH VỤ -->
  <div class="nts-container" style="padding: 40px 20px;">
    <div class="nts-services-grid">
      
      <!-- 1. Đường biển -->
      <div class="nts-service-card" style="border-top: 4px solid #0284c7;">
        <div>
          <span class="nts-service-tag" style="background: #e0f2fe; color: #0369a1;">CODE: NTS-SEA-01</span>
          <h3 class="nts-service-title">Vận Tải Đường Biển Quốc Tế (FCL & LCL)</h3>
          <p class="nts-service-desc">Kết nối các cảng biển lớn của Việt Nam (Hải Phòng, Đà Nẵng, Quy Nhơn, Cát Lái, Cái Mép) tới hơn 180 quốc gia trên thế giới với lịch tàu cố định hàng tuần.</p>
          <ul class="nts-service-points">
            <li>Hàng nguyên container (FCL): GP 20ft, 40ft, 40HC, RF lạnh, Open Top</li>
            <li>Hàng lẻ đóng ghép (LCL): Gom hàng an toàn, tiết kiệm chi phí tối đa</li>
            <li>Dịch vụ khai báo hải quan, xin C/O form D, E, AK, EUR.1 trọn gói</li>
            <li>Hợp tác chiến lược: Maersk, ONE, COSCO, Evergreen, Yang Ming</li>
          </ul>
        </div>
        <div>
          <a href="tel:0888447239" class="nts-btn-primary" style="width: 100%;">Tư Vấn Giá Cước Biển</a>
        </div>
      </div>

      <!-- 2. Đường bộ -->
      <div class="nts-service-card" style="border-top: 4px solid #FF5A00;">
        <div>
          <span class="nts-service-tag" style="background: #ffedd5; color: #c2410c;">CODE: NTS-ROAD-02</span>
          <h3 class="nts-service-title">Vận Tải Đường Bộ & Đầu Kéo Container</h3>
          <p class="nts-service-desc">Mạng lưới vận chuyển phủ khắp 63 tỉnh thành, đặc biệt là các hành lang kinh tế trọng điểm miền Nam và miền Trung, kết nối cảng biển và khu chế xuất.</p>
          <ul class="nts-service-points">
            <li>Đội xe hơn 45 xe đầu kéo đời mới, bảo dưỡng định kỳ khắt khe</li>
            <li>Lắp đặt thiết bị định vị GPS hành trình và camera cabin 24/7</li>
            <li>Vận chuyển hàng siêu trường, siêu trọng, máy móc dây chuyền</li>
            <li>Đội ngũ tài xế trên 5 năm kinh nghiệm, thông thạo địa hình</li>
          </ul>
        </div>
        <div>
          <a href="tel:0888447239" class="nts-btn-primary" style="width: 100%;">Đặt Xe Vận Chuyển</a>
        </div>
      </div>

      <!-- 3. Hàng không -->
      <div class="nts-service-card" style="border-top: 4px solid #8b5cf6;">
        <div>
          <span class="nts-service-tag" style="background: #ede9fe; color: #6d28d9;">CODE: NTS-AIR-03</span>
          <h3 class="nts-service-title">Vận Chuyển Hàng Không Hỏa Tốc</h3>
          <p class="nts-service-desc">Giải pháp nhanh nhất cho các lô hàng đòi hỏi khắt khe về thời gian, hàng mẫu hợp đồng, linh kiện công nghệ cao và hàng tươi sống bảo quản nhiệt độ.</p>
          <ul class="nts-service-points">
            <li>Thời gian bay đến các thị trường Châu Á chỉ từ 24 - 36 giờ</li>
            <li>Thời gian bay đến Châu Âu & Bắc Mỹ từ 48 - 72 giờ</li>
            <li>Bốc dỡ ưu tiên tại các kho hàng SCSC, TCS (Sân bay Tân Sơn Nhất)</li>
            <li>Cung cấp mã AWB theo dõi trực tuyến mọi lúc mọi nơi</li>
          </ul>
        </div>
        <div>
          <a href="tel:0888447239" class="nts-btn-primary" style="width: 100%;">Báo Giá Hàng Không</a>
        </div>
      </div>

      <!-- 4. Kho bãi -->
      <div class="nts-service-card" style="border-top: 4px solid #10b981;">
        <div>
          <span class="nts-service-tag" style="background: #d1fae5; color: #047857;">CODE: NTS-LOG-04</span>
          <h3 class="nts-service-title">Kho Bãi Thông Minh & Quản Lý Chuỗi Cung Ứng</h3>
          <p class="nts-service-desc">Cung cấp giải pháp lưu trữ, phân loại và hoàn thiện đơn hàng theo yêu cầu riêng của từng khách hàng, tích hợp công nghệ mã vạch Barcode & RFID hiện đại.</p>
          <ul class="nts-service-points">
            <li>Hệ thống phần mềm WMS theo dõi tồn kho theo thời gian thực</li>
            <li>Dịch vụ đóng thùng, quấn màng co, dán nhãn tem phụ chuẩn quy định</li>
            <li>Bốc dỡ xe nâng chuyên dụng lên tới 5 tấn</li>
            <li>Bảo hiểm phòng chống cháy nổ và rủi ro đạt chuẩn quốc tế</li>
          </ul>
        </div>
        <div>
          <a href="tel:0888447239" class="nts-btn-primary" style="width: 100%;">Thuê Kho Linh Hoạt</a>
        </div>
      </div>

    </div>
  </div>

  <!-- PHẦN ĐỐI TÁC HÀNG HẢI -->
  ${PARTNERS_MARQUEE_HTML}

  <!-- CHÂN TRANG FOOTER CHÍNH THỨC -->
  ${FOOTER_HTML}
</div>
`;

// Build Page 3: Trang Về Chúng Tôi (About)
const PAGE_ABOUT_HTML = `
<!-- ==========================================================================
     TRANG GIỚI THIỆU / VỀ CHÚNG TÔI - NHẤT THIÊN SƠN SÀI GÒN LOGISTICS
     Copy toàn bộ mã này vào khối "Custom HTML" trên trang Giới Thiệu WordPress
     ========================================================================== -->
${BASE_CSS}

<div class="nts-wp-scope">
  <!-- HERO BANNER TRANG ABOUT -->
  <div class="nts-hero-banner">
    <div class="nts-container">
      <div class="nts-badge-pill">HỒ SƠ NĂNG LỰC DOANH NGHIỆP</div>
      <h1 class="nts-hero-title">VỀ CHÚNG TÔI - <span>NHẤT THIÊN SƠN LOGISTICS</span></h1>
      <p class="nts-hero-sub">Hơn một thập kỷ dựng xây uy tín, mang giải pháp vận tải chuyên nghiệp và tin cậy đến hàng trăm đối tác xuất nhập khẩu trong và ngoài nước.</p>
    </div>
  </div>

  <!-- NỘI DUNG CÂU CHUYỆN & TẦM NHÌN -->
  <div class="nts-container" style="padding: 50px 20px;">
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: center; margin-bottom: 50px;">
      <div>
        <div class="nts-section-badge">CÂU CHUYỆN THƯƠNG HIỆU</div>
        <h2 style="font-size: 28px; font-weight: 900; color: #002D62; margin: 0 0 16px 0; line-height: 1.3;">KHẲNG ĐỊNH VỊ THẾ BẰNG SỰ TẬN TÂM & TỐC ĐỘ</h2>
        <p style="color: #475569; font-size: 14.5px; line-height: 1.7; margin-bottom: 14px;">
          Được thành lập với sứ mệnh giải tỏa áp lực vận hành chuỗi cung ứng cho các doanh nghiệp xuất nhập khẩu, <b>CÔNG TY TNHH NHẤT THIÊN SƠN SÀI GÒN</b> đã không ngừng đầu tư mở rộng đội xe, chuẩn hóa quy trình và mở rộng liên minh với các hãng tàu hàng hải hàng đầu thế giới.
        </p>
        <p style="color: #475569; font-size: 14.5px; line-height: 1.7; margin-bottom: 20px;">
          Với phương châm <i>"An toàn trên từng dặm đường, chuẩn xác từng múi giờ"</i>, chúng tôi xem thành công và sự hanh thông trong từng chuyến hàng của khách hàng là thước đo giá trị cao nhất.
        </p>
        <div style="display: flex; gap: 12px;">
          <a href="tel:0888447239" class="nts-btn-primary">Liên Hệ Hợp Tác Ngay</a>
          <a href="https://zalo.me/0888447239" target="_blank" class="nts-btn-outline">Trò Chuyện Zalo</a>
        </div>
      </div>

      <!-- Khung số liệu nổi bật -->
      <div style="background: #ffffff; border-radius: 16px; border: 1px solid #e2e8f0; padding: 35px; box-shadow: 0 10px 30px rgba(0,0,0,0.06); border-left: 6px solid #FF5A00;">
        <h3 style="font-size: 20px; font-weight: 900; color: #002D62; margin: 0 0 20px 0;">CAM KẾT NĂNG LỰC NHẤT THIÊN SƠN</h3>
        
        <div style="margin-bottom: 18px; padding-bottom: 14px; border-bottom: 1px solid #f1f5f9;">
          <div style="font-size: 12px; font-weight: 800; color: #FF5A00;">01. MẠNG LƯỚI TOÀN CẦU</div>
          <div style="font-size: 14px; color: #334155; font-weight: 600; margin-top: 4px;">Hiện diện tại hơn 180 cảng biển và 120 phi trường quốc tế.</div>
        </div>

        <div style="margin-bottom: 18px; padding-bottom: 14px; border-bottom: 1px solid #f1f5f9;">
          <div style="font-size: 12px; font-weight: 800; color: #0284c7;">02. HỆ THỐNG TRANG THIẾT BỊ</div>
          <div style="font-size: 14px; color: #334155; font-weight: 600; margin-top: 4px;">45+ xe đầu kéo container và hơn 15.000m² kho bãi phân phối hiện đại.</div>
        </div>

        <div style="margin-bottom: 18px; padding-bottom: 14px; border-bottom: 1px solid #f1f5f9;">
          <div style="font-size: 12px; font-weight: 800; color: #10b981;">03. ĐỘI NGŨ CHUYÊN GIA</div>
          <div style="font-size: 14px; color: #334155; font-weight: 600; margin-top: 4px;">100% nhân sự được đào tạo nghiệp vụ giao nhận FIATA và khai báo hải quan điện tử VNACCS.</div>
        </div>

        <div>
          <div style="font-size: 12px; font-weight: 800; color: #8b5cf6;">04. BẢO HIỂM RỦI RO 100%</div>
          <div style="font-size: 14px; color: #334155; font-weight: 600; margin-top: 4px;">Bảo hiểm trách nhiệm giao nhận vận tải toàn diện lên tới hàng triệu USD.</div>
        </div>
      </div>
    </div>

    <!-- 4 GIÁ TRỊ CỐT LÕI -->
    <div style="text-align: center; margin-bottom: 30px;">
      <div class="nts-section-badge">TRIẾT LÝ VẬN HÀNH</div>
      <h2 style="font-size: 26px; font-weight: 900; color: #002D62; margin: 0 0 10px 0;">4 GIÁ TRỊ CỐT LÕI TẠO NÊN SỰ KHÁC BIỆT</h2>
    </div>

    <div class="nts-services-grid">
      <div class="nts-service-card" style="padding: 24px;">
        <h4 style="font-size: 18px; font-weight: 800; color: #002D62; margin: 0 0 10px 0;">TỐC ĐỘ & ĐÚNG HẸN</h4>
        <p style="font-size: 13.5px; color: #64748b; margin: 0;">Kiểm soát nghiêm ngặt từng mốc thời gian giao nhận, đảm bảo không làm gián đoạn chuỗi sản xuất của đối tác.</p>
      </div>

      <div class="nts-service-card" style="padding: 24px;">
        <h4 style="font-size: 18px; font-weight: 800; color: #002D62; margin: 0 0 10px 0;">MINH BẠCH & TẬN TÂM</h4>
        <p style="font-size: 13.5px; color: #64748b; margin: 0;">Báo giá trọn gói không phát sinh chi phí ẩn. Cập nhật trạng thái lộ trình hàng hóa trung thực và tức thì.</p>
      </div>

      <div class="nts-service-card" style="padding: 24px;">
        <h4 style="font-size: 18px; font-weight: 800; color: #002D62; margin: 0 0 10px 0;">TỐI ƯU CHI PHÍ</h4>
        <p style="font-size: 13.5px; color: #64748b; margin: 0;">Lựa chọn tuyến đường và phương thức vận tải đa phương thức kết hợp thông minh để tiết kiệm tối đa ngân sách.</p>
      </div>

      <div class="nts-service-card" style="padding: 24px;">
        <h4 style="font-size: 18px; font-weight: 800; color: #002D62; margin: 0 0 10px 0;">ĐỒNG HÀNH DÀI LÂU</h4>
        <p style="font-size: 13.5px; color: #64748b; margin: 0;">Chúng tôi không chỉ là nhà xe, chúng tôi là đối tác chiến lược phụ trách huyết mạch lưu thông hàng hóa của bạn.</p>
      </div>
    </div>
  </div>

  <!-- PHẦN ĐỐI TÁC HÀNG HẢI -->
  ${PARTNERS_MARQUEE_HTML}

  <!-- CHÂN TRANG FOOTER CHÍNH THỨC -->
  ${FOOTER_HTML}
</div>
`;

// Build Page 4: Trang Dự Án Tiêu Biểu (Projects)
const PAGE_PROJECTS_HTML = `
<!-- ==========================================================================
     TRANG DỰ ÁN TIÊU BIỂU - NHẤT THIÊN SƠN SÀI GÒN LOGISTICS
     Copy toàn bộ mã này vào khối "Custom HTML" trên trang Dự Án WordPress
     ========================================================================== -->
${BASE_CSS}

<div class="nts-wp-scope">
  <!-- HERO BANNER TRANG PROJECTS -->
  <div class="nts-hero-banner">
    <div class="nts-container">
      <div class="nts-badge-pill">NĂNG LỰC THỰC CHIẾN</div>
      <h1 class="nts-hero-title">DỰ ÁN LOGISTICS <span>TIÊU BIỂU</span></h1>
      <p class="nts-hero-sub">Tổng hợp các chuyên án vận chuyển đường biển, đường bộ và khai báo hải quan quy mô lớn đã được Nhất Thiên Sơn thực hiện thành công cho các tập đoàn đa quốc gia.</p>
    </div>
  </div>

  <!-- DANH SÁCH 4 DỰ ÁN TIÊU BIỂU -->
  <div class="nts-container" style="padding: 40px 20px;">
    <div class="nts-services-grid">
      
      <!-- Dự án 1 -->
      <div class="nts-service-card" style="border-left: 5px solid #002D62;">
        <span class="nts-service-tag">DỰ ÁN XUẤT KHẨU QUỐC TẾ</span>
        <h3 class="nts-service-title">Vận Chuyển 2.500 TEU Hàng Dệt May Sang Hoa Kỳ & Châu Âu</h3>
        <p class="nts-service-desc">Phối hợp cùng tập đoàn dệt may Huegatex (HDM) đóng gói container chuẩn IICL-5, hoàn tất kiểm định C/O form B và vận chuyển an toàn đến các cảng Los Angeles và Rotterdam.</p>
        <ul class="nts-service-points">
          <li>Khối lượng: 2.500 TEU FCL</li>
          <li>Thời gian: Thông suốt trong 6 tháng cao điểm</li>
          <li>Tỉ lệ đúng hạn: 100% không trễ chuyến tàu</li>
        </ul>
        <div style="font-size: 13px; font-weight: 700; color: #10b981;">✓ Hoàn thành xuất sắc & Khách hàng gia hạn hợp đồng 3 năm</div>
      </div>

      <!-- Dự án 2 -->
      <div class="nts-service-card" style="border-left: 5px solid #FF5A00;">
        <span class="nts-service-tag">HÀNG KHÔNG HỎA TỐC</span>
        <h3 class="nts-service-title">Vận Chuyển Hỏa Tốc Linh Kiện Điện Tử Sài Gòn - Seoul</h3>
        <p class="nts-service-desc">Đảm nhận vận chuyển lô hàng 12 tấn linh kiện bán dẫn công nghệ cao phục vụ dây chuyền lắp ráp tại Hàn Quốc với yêu cầu kiểm soát độ ẩm và chống sốc tuyệt đối.</p>
        <ul class="nts-service-points">
          <li>Hình thức: Vận chuyển đường hàng không (Air Freight)</li>
          <li>Thời gian hoàn thành: 28 giờ từ khi xuất kho đến khi hạ cánh</li>
          <li>Thủ tục: Thông quan luồng xanh nhanh chóng tại TSN</li>
        </ul>
        <div style="font-size: 13px; font-weight: 700; color: #10b981;">✓ Đáp ứng chuẩn xác yêu cầu nghiêm ngặt của đối tác Hàn Quốc</div>
      </div>

      <!-- Dự án 3 -->
      <div class="nts-service-card" style="border-left: 5px solid #0284c7;">
        <span class="nts-service-tag">SIÊU TRƯỜNG SIÊU TRỌNG</span>
        <h3 class="nts-service-title">Di Dời & Lắp Đặt Dây Chuyền Nhà Máy Năng Lượng 800 Tấn</h3>
        <p class="nts-service-desc">Điều động 12 rơ-moóc chuyên dụng chở các cấu kiện tuabin gió và máy biến áp quá khổ từ cảng Cái Mép về công trường dự án tại Bình Thuận an toàn tuyệt đối.</p>
        <ul class="nts-service-points">
          <li>Quy mô: 800 tấn thiết bị siêu trọng</li>
          <li>Có xe cảnh sát dẫn đường và khảo sát độ cao tĩnh không cầu đường</li>
          <li>Bảo hiểm hàng hóa trị giá 5.000.000 USD</li>
        </ul>
        <div style="font-size: 13px; font-weight: 700; color: #10b981;">✓ Bàn giao đúng tiến độ đóng điện của chủ đầu tư</div>
      </div>

      <!-- Dự án 4 -->
      <div class="nts-service-card" style="border-left: 5px solid #10b981;">
        <span class="nts-service-tag">KHO BÃI THÔNG MINH WMS</span>
        <h3 class="nts-service-title">Quản Lý & Phân Phối Kho Dược Phẩm & Tiêu Dùng Chuẩn GSP</h3>
        <p class="nts-service-desc">Triển khai hệ thống phần mềm WMS quản lý hơn 5.000 pallet hàng tiêu dùng nhanh (FMCG), xuất nhập hàng tự động theo phương pháp FIFO chuẩn quốc tế.</p>
        <ul class="nts-service-points">
          <li>Quy mô diện tích kho: 8.000m² tại KCN Sóng Thần</li>
          <li>Tỉ lệ sai sót xuất kho: Dưới 0.01%</li>
          <li>Hỗ trợ phân phối chặng cuối đến 200 siêu thị miền Nam</li>
        </ul>
        <div style="font-size: 13px; font-weight: 700; color: #10b981;">✓ Tiết kiệm 22% chi phí lưu kho và nhân công cho đối tác</div>
      </div>

    </div>
  </div>

  <!-- PHẦN ĐỐI TÁC HÀNG HẢI -->
  ${PARTNERS_MARQUEE_HTML}

  <!-- CHÂN TRANG FOOTER CHÍNH THỨC -->
  ${FOOTER_HTML}
</div>
`;

// Build Page 5: Trang Báo Giá & Ưu Đãi (Sale)
const PAGE_SALE_HTML = `
<!-- ==========================================================================
     TRANG ƯU ĐÃI & BÁO GIÁ - CÔNG TY TNHH NHẤT THIÊN SƠN SÀI GÒN LOGISTICS
     Copy toàn bộ mã này vào khối "Custom HTML" trên trang Ưu Đãi / Báo Giá WordPress
     ========================================================================== -->
${BASE_CSS}

<div class="nts-wp-scope">
  <!-- HERO BANNER TRANG SALE -->
  <div class="nts-hero-banner">
    <div class="nts-container">
      <div class="nts-badge-pill">CHƯƠNG TRÌNH KHUYẾN MÃI ĐẶC BIỆT 2026</div>
      <h1 class="nts-hero-title">ƯU ĐÃI CƯỚC & <span>NHẬN BÁO GIÁ TỨC THÌ</span></h1>
      <p class="nts-hero-sub">Tiết kiệm ngay 15% chi phí vận chuyển cho hợp đồng mới và nhận voucher giảm giá dịch vụ thông quan trọn gói.</p>
    </div>
  </div>

  <!-- KHUNG MÃ KHUYẾN MÃI NTS2026 & BẢNG GIẢM GIÁ -->
  <div class="nts-container" style="padding: 40px 20px;">
    
    <div style="background: linear-gradient(135deg, #FF5A00 0%, #D84315 100%); border-radius: 16px; padding: 25px 30px; color: #ffffff; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 20px; box-shadow: 0 10px 25px rgba(255,90,0,0.3); margin-bottom: 40px;">
      <div>
        <div style="font-size: 13px; font-weight: 800; text-transform: uppercase; letter-spacing: 1.5px; opacity: 0.9;">MÃ KHUYẾN MÃI ĐỘC QUYỀN TRỰC TUYẾN</div>
        <div style="font-size: 32px; font-weight: 900; letter-spacing: 3px; margin: 4px 0;">MÃ: NTS2026</div>
        <div style="font-size: 14px; opacity: 0.95;">Giảm trực tiếp 1.500.000 VNĐ cho đơn hàng vận chuyển quốc tế FCL đầu tiên.</div>
      </div>
      <div>
        <a href="tel:0888447239" style="background: #ffffff; color: #FF5A00 !important; font-size: 15px; font-weight: 800; padding: 14px 26px; border-radius: 8px; text-decoration: none !important; display: inline-block;">Áp Dụng Mã Ngay</a>
      </div>
    </div>

    <!-- 3 GÓI ƯU ĐÃI CHÍNH -->
    <div class="nts-services-grid" style="grid-template-columns: repeat(3, 1fr);">
      <div class="nts-service-card">
        <span class="nts-service-tag" style="background: #e0f2fe; color: #0284c7;">GÓI DOANH NGHIỆP MỚI</span>
        <h4 style="font-size: 18px; font-weight: 900; color: #002D62; margin: 0 0 10px 0;">GIẢM 15% CƯỚC TÀU BIỂN</h4>
        <p style="font-size: 13px; color: #64748b; margin-bottom: 15px;">Áp dụng cho mọi tuyến đường biển xuất khẩu đi Mỹ, Châu Âu, Nhật Bản và Trung Quốc trong tháng này.</p>
        <div style="font-size: 12px; font-weight: 700; color: #10b981;">✓ Miễn phí tư vấn mã HS Code</div>
      </div>

      <div class="nts-service-card">
        <span class="nts-service-tag" style="background: #ffedd5; color: #ea580c;">GÓI NỘI ĐỊA ĐẦU KÉO</span>
        <h4 style="font-size: 18px; font-weight: 900; color: #002D62; margin: 0 0 10px 0;">TẶNG 1 CHUYẾN XE ĐẦU KÉO</h4>
        <p style="font-size: 13px; color: #64748b; margin-bottom: 15px;">Tặng ngay 01 chuyến kéo container miễn phí cho hợp đồng vận chuyển nội địa từ 10 chuyến trở lên.</p>
        <div style="font-size: 12px; font-weight: 700; color: #10b981;">✓ Giảm 10% phí lưu ca xe</div>
      </div>

      <div class="nts-service-card">
        <span class="nts-service-tag" style="background: #d1fae5; color: #059669;">GÓI KHO BÃI TIỆN ÍCH</span>
        <h4 style="font-size: 18px; font-weight: 900; color: #002D62; margin: 0 0 10px 0;">MIỄN PHÍ 14 NGÀY LƯU KHO</h4>
        <p style="font-size: 13px; color: #64748b; margin-bottom: 15px;">Miễn phí lưu kho hàng bãi và giảm 50% chi phí đóng gói pallet cho khách hàng ký hợp đồng 6 tháng.</p>
        <div style="font-size: 12px; font-weight: 700; color: #10b981;">✓ Miễn phí phần mềm WMS tra cứu</div>
      </div>
    </div>

    <!-- KHUNG ĐIỀN FORM BÁO GIÁ TRỰC TIẾP -->
    <div class="nts-quote-wrapper">
      <div class="nts-quote-info">
        <div class="nts-section-badge" style="color: #FFC72C; border-color: #FFC72C;">TƯ VẤN BÁO GIÁ 24/7</div>
        <h3 style="font-size: 24px; font-weight: 900; color: #ffffff; margin: 10px 0 16px 0;">GỬI YÊU CẦU BÁO GIÁ NHANH</h3>
        <p style="color: #cbd5e1; font-size: 14px; line-height: 1.7; margin-bottom: 25px;">
          Điền thông tin hàng hóa của bạn vào biểu mẫu bên cạnh. Đội ngũ điều phối viên của Nhất Thiên Sơn sẽ phân tích tuyến đường tối ưu và gửi báo giá chi tiết qua Zalo/Email trong vòng 15 phút.
        </p>

        <div style="margin-bottom: 18px;">
          <div style="font-size: 12px; font-weight: 700; color: #94a3b8;">HOTLINE HỖ TRỢ TRỰC TIẾP</div>
          <a href="tel:0888447239" style="font-size: 22px; font-weight: 900; color: #FFC72C; text-decoration: none;">0888.447.239</a>
        </div>

        <div>
          <div style="font-size: 12px; font-weight: 700; color: #94a3b8;">EMAIL TIẾP NHẬN BÁO GIÁ</div>
          <div style="font-size: 14px; font-weight: 700; color: #ffffff;">operation@nhatthienson.com</div>
        </div>
      </div>

      <!-- Form nhập liệu -->
      <div class="nts-quote-form">
        <form onsubmit="event.preventDefault(); alert('Cảm ơn Quý khách! Nhất Thiên Sơn đã tiếp nhận yêu cầu báo giá và sẽ liên hệ qua SĐT/Zalo trong ít phút.');">
          <div class="nts-form-group">
            <label class="nts-form-label">Họ và tên người liên hệ (*)</label>
            <input type="text" class="nts-form-control" placeholder="Ví dụ: Nguyễn Văn A" required />
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
            <div class="nts-form-group">
              <label class="nts-form-label">Số điện thoại / Zalo (*)</label>
              <input type="tel" class="nts-form-control" placeholder="0901 xxx xxx" required />
            </div>
            <div class="nts-form-group">
              <label class="nts-form-label">Địa chỉ Email</label>
              <input type="email" class="nts-form-control" placeholder="email@congty.com" />
            </div>
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
            <div class="nts-form-group">
              <label class="nts-form-label">Dịch vụ cần báo giá</label>
              <select class="nts-form-control">
                <option>Đường biển quốc tế (FCL / LCL)</option>
                <option>Đường bộ & Xe đầu kéo container</option>
                <option>Hàng không hỏa tốc (Air Freight)</option>
                <option>Kho bãi & Đóng gói pallet</option>
                <option>Thủ tục hải quan trọn gói</option>
              </select>
            </div>
            <div class="nts-form-group">
              <label class="nts-form-label">Mã ưu đãi (nếu có)</label>
              <input type="text" class="nts-form-control" value="NTS2026" />
            </div>
          </div>

          <div class="nts-form-group">
            <label class="nts-form-label">Thông tin lô hàng & Tuyến đường</label>
            <textarea class="nts-form-control" rows="3" placeholder="Ví dụ: Cần vận chuyển 2 cont 40HC từ KCN Tân Bình đi cảng Long Beach (Mỹ), hàng nội thất gỗ..."></textarea>
          </div>

          <button type="submit" class="nts-btn-primary" style="width: 100%; padding: 14px; font-size: 16px;">
            Gửi Yêu Cầu Báo Giá Tức Thì
          </button>
        </form>
      </div>
    </div>
  </div>

  <!-- PHẦN ĐỐI TÁC HÀNG HẢI -->
  ${PARTNERS_MARQUEE_HTML}

  <!-- CHÂN TRANG FOOTER CHÍNH THỨC -->
  ${FOOTER_HTML}
</div>
`;

// Build Page 6: Chân trang riêng (Footer only)
const PAGE_FOOTER_HTML = `
<!-- ==========================================================================
     CHÂN TRANG (FOOTER RIÊNG) - NHẤT THIÊN SƠN SÀI GÒN LOGISTICS
     Copy đoạn này nếu bạn muốn chèn riêng vào Footer Widget / Footer Builder của Theme WordPress
     ========================================================================== -->
${BASE_CSS}

<div class="nts-wp-scope">
  ${FOOTER_HTML}
</div>
`;

// Helper to escape HTML for textareas
function escapeHtml(string) {
  return String(string)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// Generate the final HTML template container
const exportTemplateContent = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Bộ Mã Nguồn HTML + CSS Sang WordPress - Nhất Thiên Sơn Sài Gòn Logistics</title>
  <!-- Nhúng Google Font chuẩn Tiếng Việt 100%, tuyệt đối không lỗi dấu tiếng Việt -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
  <style>
    body {
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: #0b1120;
      color: #e2e8f0;
      margin: 0;
      padding: 30px 20px;
    }
    .export-container {
      max-width: 1200px;
      margin: 0 auto;
    }
    .header-box {
      background: linear-gradient(135deg, #002D62 0%, #001838 100%);
      border: 1px solid rgba(255, 90, 0, 0.4);
      border-radius: 20px;
      padding: 35px 30px;
      margin-bottom: 25px;
      text-align: center;
      box-shadow: 0 10px 30px rgba(0,0,0,0.5);
    }
    .header-box h1 {
      color: #FFC72C;
      font-size: 26px;
      margin: 0 0 12px 0;
      font-weight: 900;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .header-box p {
      color: #cbd5e1;
      font-size: 14.5px;
      margin: 0 auto 16px auto;
      max-width: 820px;
      line-height: 1.65;
    }
    .guideline-box {
      background: rgba(16, 185, 129, 0.12);
      border: 1px solid rgba(16, 185, 129, 0.35);
      border-radius: 12px;
      padding: 16px 20px;
      max-width: 850px;
      margin: 0 auto;
      text-align: left;
      font-size: 13.5px;
      color: #a7f3d0;
      line-height: 1.6;
    }
    .guideline-box b {
      color: #34d399;
    }
    .nav-tabs {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      margin: 25px 0 20px 0;
      justify-content: center;
    }
    .tab-btn {
      background: #1e293b;
      color: #cbd5e1;
      border: 1px solid #334155;
      padding: 12px 18px;
      border-radius: 10px;
      cursor: pointer;
      font-size: 13.5px;
      font-weight: 700;
      transition: all 0.2s;
    }
    .tab-btn:hover, .tab-btn.active {
      background: #FF5A00;
      color: #ffffff;
      border-color: #FF5A00;
      box-shadow: 0 4px 15px rgba(255, 90, 0, 0.4);
    }
    .code-panel {
      display: none;
      background: #131d31;
      border: 1px solid #334155;
      border-radius: 16px;
      padding: 24px;
      margin-bottom: 30px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.3);
    }
    .code-panel.active {
      display: block;
    }
    .panel-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 15px;
      border-bottom: 1px solid #233554;
      padding-bottom: 14px;
      flex-wrap: wrap;
      gap: 10px;
    }
    .panel-top h2 {
      font-size: 17px;
      margin: 0;
      color: #38bdf8;
      font-weight: 800;
    }
    .copy-btn {
      background: #0284c7;
      color: #ffffff;
      border: none;
      padding: 10px 22px;
      border-radius: 8px;
      font-weight: 800;
      font-size: 14px;
      cursor: pointer;
      transition: all 0.2s;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .copy-btn:hover {
      background: #0369a1;
      transform: translateY(-2px);
    }
    textarea {
      width: 100%;
      height: 480px;
      background: #070d18;
      color: #38bdf8;
      font-family: Consolas, Monaco, 'Courier New', monospace;
      font-size: 12.5px;
      border: 1px solid #334155;
      border-radius: 10px;
      padding: 16px;
      box-sizing: border-box;
      resize: vertical;
      line-height: 1.5;
    }
    .tip-box {
      background: rgba(2, 132, 199, 0.12);
      border: 1px solid rgba(2, 132, 199, 0.3);
      color: #7dd3fc;
      padding: 12px 16px;
      border-radius: 8px;
      font-size: 13px;
      margin-bottom: 14px;
    }
    .preview-frame-wrap {
      margin-top: 20px;
      border: 1px solid #334155;
      border-radius: 12px;
      overflow: hidden;
      background: #ffffff;
    }
    .preview-header {
      background: #1e293b;
      color: #94a3b8;
      padding: 8px 16px;
      font-size: 12px;
      font-weight: 700;
      border-bottom: 1px solid #334155;
      display: flex;
      justify-content: space-between;
    }
  </style>
</head>
<body>

  <div class="export-container">
    <div class="header-box">
      <h1>BỘ MÃ NGUỒN GIAO DIỆN WORDPRESS NHẤT THIÊN SƠN LOGISTICS</h1>
      <p>Mã HTML & CSS thuần túy, <b>tuyệt đối không bị lỗi phông chữ Tiếng Việt</b> (nhúng trực tiếp Plus Jakarta Sans & Inter hỗ trợ 100% tiếng Việt có dấu và ghi đè triệt để font của theme WordPress).</p>
      
      <div class="guideline-box">
        <b>💡 HƯỚNG DẪN 3 BƯỚC ĐƯA LÊN WORDPRESS DỄ DÀNG:</b><br>
        1. Trong trang quản trị WordPress, vào <b>Trang (Pages)</b> &gt; Chọn trang bạn muốn sửa (hoặc Thêm trang mới).<br>
        2. Nhấn nút <b>+ Thêm khối</b> &gt; Tìm và chọn khối <b>HTML tùy chỉnh (Custom HTML)</b>.<br>
        3. Nhấn nút <b>"Sao chép toàn bộ mã"</b> ở tab tương ứng bên dưới và <b>Dán (Ctrl + V)</b> vào khối HTML tùy chỉnh &gt; Nhấn <b>Cập nhật (Update)</b> là xong!
      </div>
    </div>

    <!-- Thanh chuyển tab -->
    <div class="nav-tabs">
      <button class="tab-btn active" onclick="showTab('tab-home', this)">1. Trang Chủ (Home)</button>
      <button class="tab-btn" onclick="showTab('tab-services', this)">2. Dịch Vụ (Services)</button>
      <button class="tab-btn" onclick="showTab('tab-about', this)">3. Về Chúng Tôi (About)</button>
      <button class="tab-btn" onclick="showTab('tab-projects', this)">4. Dự Án Tiêu Biểu (Projects)</button>
      <button class="tab-btn" onclick="showTab('tab-sale', this)">5. Ưu Đãi & Báo Giá (Quote)</button>
      <button class="tab-btn" onclick="showTab('tab-footer', this)">6. Chân Trang (Footer Riêng)</button>
    </div>

    <!-- TAB 1: TRANG CHỦ -->
    <div id="tab-home" class="code-panel active">
      <div class="panel-top">
        <h2>1. Mã nguồn TRANG CHỦ (Home) - Đầy đủ Tra cứu vận đơn, Thống kê, 4 Dịch vụ, Đối tác & Chân trang</h2>
        <button class="copy-btn" onclick="copyCode('code-home')">📋 Sao chép mã Trang Chủ</button>
      </div>
      <div class="tip-box">✓ Đã tích hợp sẵn: Tra cứu vận đơn, 4 thẻ thống kê năng lực, 4 khối dịch vụ cốt lõi, dải đối tác hàng hải chuyển động vô tận, và chân trang chính thức của Nhất Thiên Sơn.</div>
      <textarea id="code-home" readonly>${escapeHtml(PAGE_HOME_HTML)}</textarea>
    </div>

    <!-- TAB 2: DỊCH VỤ -->
    <div id="tab-services" class="code-panel">
      <div class="panel-top">
        <h2>2. Mã nguồn TRANG DỊCH VỤ (Services) - Đường biển, Đường bộ container, Hàng không, Kho bãi</h2>
        <button class="copy-btn" onclick="copyCode('code-services')">📋 Sao chép mã Dịch Vụ</button>
      </div>
      <div class="tip-box">✓ Đã tích hợp sẵn: 4 thẻ dịch vụ chi tiết kèm mã code dịch vụ, danh sách gạch đầu dòng tính năng, nút tư vấn giá cước, dải đối tác và chân trang.</div>
      <textarea id="code-services" readonly>${escapeHtml(PAGE_SERVICES_HTML)}</textarea>
    </div>

    <!-- TAB 3: VỀ CHÚNG TÔI -->
    <div id="tab-about" class="code-panel">
      <div class="panel-top">
        <h2>3. Mã nguồn TRANG GIỚI THIỆU (About Us) - Câu chuyện thương hiệu, Tầm nhìn, 4 Giá trị cốt lõi</h2>
        <button class="copy-btn" onclick="copyCode('code-about')">📋 Sao chép mã Giới Thiệu</button>
      </div>
      <div class="tip-box">✓ Đã tích hợp sẵn: Câu chuyện thương hiệu Nhất Thiên Sơn Sài Gòn, khối chỉ số cam kết năng lực, 4 giá trị cốt lõi, dải đối tác hàng hải và chân trang.</div>
      <textarea id="code-about" readonly>${escapeHtml(PAGE_ABOUT_HTML)}</textarea>
    </div>

    <!-- TAB 4: DỰ ÁN TIÊU BIỂU -->
    <div id="tab-projects" class="code-panel">
      <div class="panel-top">
        <h2>4. Mã nguồn TRANG DỰ ÁN TIÊU BIỂU (Projects) - 4 Chuyên án vận tải lớn & Bàn giao xuất sắc</h2>
        <button class="copy-btn" onclick="copyCode('code-projects')">📋 Sao chép mã Dự Án</button>
      </div>
      <div class="tip-box">✓ Đã tích hợp sẵn: 4 dự án thực tế (2.500 TEU Dệt may Huế sang Mỹ/EU, 12 tấn linh kiện điện tử đi Hàn Quốc, 800 tấn thiết bị siêu trọng, và kho thông minh FMCG) kèm đối tác & chân trang.</div>
      <textarea id="code-projects" readonly>${escapeHtml(PAGE_PROJECTS_HTML)}</textarea>
    </div>

    <!-- TAB 5: ƯU ĐÃI & BÁO GIÁ -->
    <div id="tab-sale" class="code-panel">
      <div class="panel-top">
        <h2>5. Mã nguồn TRANG ƯU ĐÃI & BÁO GIÁ (Promotions & Quote Request) - Mã NTS2026 & Form trực tuyến</h2>
        <button class="copy-btn" onclick="copyCode('code-sale')">📋 Sao chép mã Ưu Đãi & Báo Giá</button>
      </div>
      <div class="tip-box">✓ Đã tích hợp sẵn: Thẻ ưu đãi độc quyền voucher NTS2026, 3 gói khuyến mãi hiện hành, và Form điền thông tin gửi báo giá trực tuyến tức thì kèm đối tác & chân trang.</div>
      <textarea id="code-sale" readonly>${escapeHtml(PAGE_SALE_HTML)}</textarea>
    </div>

    <!-- TAB 6: CHÂN TRANG RIÊNG -->
    <div id="tab-footer" class="code-panel">
      <div class="panel-top">
        <h2>6. Mã nguồn CHÂN TRANG RIÊNG (Footer) - Dùng chèn vào Widget chân trang của theme WordPress</h2>
        <button class="copy-btn" onclick="copyCode('code-footer')">📋 Sao chép mã Chân Trang</button>
      </div>
      <div class="tip-box">✓ Logo Nhất Thiên Sơn nền trắng sang trọng, mô tả doanh nghiệp, bộ 3 nút mạng xã hội (Facebook, Zalo, LinkedIn), danh mục liên kết, thông tin trụ sở, hotline và chứng nhận Bộ Công Thương.</div>
      <textarea id="code-footer" readonly>${escapeHtml(PAGE_FOOTER_HTML)}</textarea>
    </div>

  </div>

  <script>
    function showTab(tabId, btn) {
      document.querySelectorAll('.code-panel').forEach(el => el.classList.remove('active'));
      document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));
      document.getElementById(tabId).classList.add('active');
      if (btn) {
        btn.classList.add('active');
      }
    }

    function copyCode(id) {
      var copyText = document.getElementById(id);
      copyText.select();
      copyText.setSelectionRange(0, 999999);
      navigator.clipboard.writeText(copyText.value).then(function() {
        alert("Đã sao chép toàn bộ mã nguồn vào bộ nhớ tạm (Clipboard)! Bạn chỉ cần dán vào khối Custom HTML trên WordPress.");
      }).catch(function() {
        document.execCommand('copy');
        alert("Đã sao chép mã nguồn!");
      });
    }
  </script>
</body>
</html>
`;

fs.writeFileSync(path.join(__dirname, '../public/wordpress-template.html'), exportTemplateContent, 'utf-8');
console.log('Successfully generated /public/wordpress-template.html with all pages!');

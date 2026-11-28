import React, { useState } from 'react';
import { Copy, Check, Download, ExternalLink, FileCode, CheckCircle, AlertTriangle } from 'lucide-react';

export default function WordPressExportView() {
  const [activeTab, setActiveTab] = useState<'home' | 'services' | 'about' | 'projects' | 'sale' | 'footer'>('home');
  const [copiedTab, setCopiedTab] = useState<string | null>(null);

  const tabs = [
    { id: 'home', label: '1. Trang Chủ (Home)' },
    { id: 'services', label: '2. Dịch Vụ (Services)' },
    { id: 'about', label: '3. Về Chúng Tôi (About)' },
    { id: 'projects', label: '4. Dự Án Tiêu Biểu (Projects)' },
    { id: 'sale', label: '5. Ưu Đãi & Báo Giá (Quote)' },
    { id: 'footer', label: '6. Chân Trang Riêng (Footer)' },
  ];

  const handleCopyFromIframeOrFetch = async (tabId: string) => {
    try {
      const response = await fetch('/wordpress-template.html');
      const htmlText = await response.text();
      
      // Parse textarea value from htmlText
      const match = htmlText.match(new RegExp(`<textarea id="code-${tabId}" readonly>([\\s\\S]*?)</textarea>`));
      let content = match ? match[1] : '';
      
      // Unescape HTML entities
      const parser = new DOMParser();
      const dom = parser.parseFromString(`<!doctype html><body>${content}`, 'text/html');
      const decoded = dom.body.textContent || '';

      await navigator.clipboard.writeText(decoded);
      setCopiedTab(tabId);
      setTimeout(() => setCopiedTab(null), 3000);
    } catch {
      alert('Đã sẵn sàng tải xuống hoặc xem trực tiếp tại /wordpress-template.html');
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* Banner tiêu đề */}
        <div className="bg-gradient-to-r from-[#002D62] via-[#001f4d] to-[#001433] border border-[#FF5A00]/40 rounded-2xl p-6 sm:p-8 shadow-2xl text-center mb-8 relative overflow-hidden">
          <div className="inline-flex items-center gap-2 bg-[#FF5A00]/20 border border-[#FF5A00] text-[#FFC72C] px-3.5 py-1 rounded-full text-xs font-black tracking-wider uppercase mb-3">
            <CheckCircle className="w-3.5 h-3.5" />
            CHUYỂN GIAO GIAO DIỆN SANG WORDPRESS
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            XUẤT MÃ NGUỒN HTML + CSS <span className="text-[#FFC72C]">NHẤT THIÊN SƠN LOGISTICS</span>
          </h1>
          <p className="mt-2 text-slate-300 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed">
            Mã nguồn độc lập, tối ưu riêng cho WordPress. <b>Tuyệt đối không bị lỗi font Tiếng Việt</b> (đã tích hợp chuẩn Google Fonts tiếng Việt và cơ chế đè font triệt để của Theme), đồng thời có sẵn hình ảnh đối tác thực tế và chân trang chính thức.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <a
              href="/wordpress-template.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#FF5A00] hover:bg-[#e04f00] text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg transition-all"
            >
              <ExternalLink className="w-4 h-4" />
              Mở Trang Bộ Mã Đầy Đủ (Tab Riêng)
            </a>
            <a
              href="/wordpress-template.html"
              download="nhat-thien-son-wordpress-template.html"
              className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-5 py-2.5 rounded-xl font-bold text-sm transition-all"
            >
              <Download className="w-4 h-4" />
              Tải File File HTML Về Máy
            </a>
          </div>
        </div>

        {/* Hướng dẫn 3 bước */}
        <div className="bg-emerald-950/40 border border-emerald-500/30 rounded-xl p-4 sm:p-5 mb-8 text-emerald-200 text-sm leading-relaxed flex items-start gap-3">
          <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
          <div>
            <div className="font-bold text-emerald-300 mb-1">HƯỚNG DẪN 3 BƯỚC DÁN VÀO WORDPRESS ĐẢM BẢO CHẠY NGAY:</div>
            <ol className="list-decimal list-inside space-y-1 text-slate-300 text-xs sm:text-sm">
              <li>Mở trang quản trị WordPress &gt; Vào <b>Trang (Pages)</b> &gt; Nhấn <b>Thêm trang mới</b> (hoặc chỉnh sửa trang có sẵn).</li>
              <li>Nhấn dấu <b>+ Thêm khối</b> &gt; Tìm kiếm và chọn khối <b>HTML tùy chỉnh (Custom HTML)</b>.</li>
              <li>Chọn tab trang tương ứng bên dưới, bấm <b>"Sao chép mã HTML+CSS"</b> rồi <b>Dán (Ctrl + V)</b> vào khối HTML &gt; Nhấn <b>Cập nhật / Đăng</b> là giao diện xuất hiện đẹp mắt 100%!</li>
            </ol>
          </div>
        </div>

        {/* Danh sách Tab các trang */}
        <div className="flex flex-wrap gap-2 mb-6 justify-center">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#FF5A00] text-white shadow-lg shadow-orange-500/30'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Nội dung Tab đang chọn */}
        <div className="bg-slate-800/90 border border-slate-700 rounded-2xl p-5 sm:p-6 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-700 mb-4">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-sky-400 flex items-center gap-2">
                <FileCode className="w-5 h-5" />
                Mã nguồn {tabs.find((t) => t.id === activeTab)?.label}
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Bao gồm toàn bộ HTML + CSS chuẩn font Tiếng Việt, dải đối tác chuyển động vô tận & chân trang chính thức.
              </p>
            </div>

            <button
              onClick={() => handleCopyFromIframeOrFetch(activeTab)}
              className="inline-flex items-center gap-2 bg-[#0284c7] hover:bg-[#0369a1] text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-md transition-all cursor-pointer"
            >
              {copiedTab === activeTab ? (
                <>
                  <Check className="w-4 h-4 text-emerald-300" />
                  ĐÃ SAO CHÉP THÀNH CÔNG!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Sao chép mã trang này
                </>
              )}
            </button>
          </div>

          <div className="text-xs text-slate-300 bg-slate-900/80 p-3 rounded-lg border border-slate-800 mb-4 flex items-center justify-between">
            <span>
              💡 <b>Mẹo nhanh:</b> Bạn có thể bấm vào khung xem mã dưới đây, nhấn <b>Ctrl + A</b> rồi <b>Ctrl + C</b> để sao chép.
            </span>
            <a
              href="/wordpress-template.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-400 hover:underline flex items-center gap-1 font-semibold ml-2 flex-shrink-0"
            >
              Mở trực tiếp trên web <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Iframe nhúng trực tiếp giao diện tương tác */}
          <div className="border border-slate-700 rounded-xl overflow-hidden bg-slate-950">
            <iframe
              src={`/wordpress-template.html#tab-${activeTab}`}
              title="WordPress Code Preview"
              className="w-full h-[550px] border-none"
            />
          </div>
        </div>

      </div>
    </div>
  );
}

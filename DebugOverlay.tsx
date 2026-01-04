
import React from 'react';

interface DebugOverlayProps {
  data: { email: string; password: string };
  onClose: () => void;
}

const DebugOverlay: React.FC<DebugOverlayProps> = ({ data, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[200] p-4">
      <div className="bg-[#1c1e21] text-[#e4e6eb] p-6 rounded-xl shadow-2xl max-w-md w-full border border-[#3e4042]">
        <div className="flex justify-between items-center mb-6 border-b border-[#3e4042] pb-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <span className="text-green-500">●</span> Thông tin đã thu thập
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl">&times;</button>
        </div>
        
        <div className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Tài khoản / Email</label>
            <div className="bg-[#242526] p-3 rounded border border-[#3e4042] font-mono text-lg break-all">
              {data.email || <span className="text-gray-600 italic">Trống</span>}
            </div>
          </div>
          
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Mật khẩu</label>
            <div className="bg-[#242526] p-3 rounded border border-[#3e4042] font-mono text-lg break-all">
              {data.password || <span className="text-gray-600 italic">Trống</span>}
            </div>
          </div>

          <div className="pt-4 border-t border-[#3e4042]">
            <p className="text-xs text-gray-500 leading-relaxed italic">
              Thông tin này chỉ được lưu trữ tạm thời trong bộ nhớ của trình duyệt này để phục vụ mục đích trình diễn.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DebugOverlay;

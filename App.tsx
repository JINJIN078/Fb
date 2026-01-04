
import React, { useState } from 'react';
import LoginForm from './components/LoginForm';
import DebugOverlay from './components/DebugOverlay';

const App: React.FC = () => {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [showDebug, setShowDebug] = useState(false);

  const handleLoginUpdate = (email: string, pass: string) => {
    setCredentials({ email, password: pass });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f0f2f5]">
      <main className="flex-grow flex flex-col lg:flex-row items-center justify-center pt-10 pb-20 px-4 max-w-6xl mx-auto w-full">
        {/* Left Side Content */}
        <div className="lg:w-3/5 lg:pr-12 text-center lg:text-left mb-10 lg:mb-20">
          <h1 className="text-[#1877f2] text-5xl lg:text-6xl font-bold mb-4 tracking-tighter">facebook</h1>
          <p className="text-gray-800 text-2xl lg:text-3xl leading-tight font-normal">
            Facebook giúp bạn kết nối và chia sẻ với mọi người trong cuộc sống của bạn.
          </p>
        </div>
        
        {/* Right Side Form */}
        <div className="lg:w-2/5 w-full max-w-[400px]">
          <LoginForm onUpdate={handleLoginUpdate} />
          <div className="mt-7 text-center text-sm text-gray-700">
            <p><a href="#" className="font-bold hover:underline">Tạo Trang</a> dành cho người nổi tiếng, thương hiệu hoặc doanh nghiệp.</p>
          </div>
        </div>
      </main>

      {/* Footer (Simplified) */}
      <footer className="bg-white py-8 px-4 text-xs text-gray-500">
        <div className="max-w-6xl mx-auto border-t pt-6">
          <div className="flex flex-wrap gap-4 mb-4">
            <span>Tiếng Việt</span><span>English (UK)</span><span>中文(台灣)</span><span>한국어</span><span>日本語</span>
          </div>
          <hr className="my-2" />
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            <span>Đăng ký</span><span>Đăng nhập</span><span>Messenger</span><span>Facebook Lite</span><span>Video</span><span>Địa điểm</span><span>Trò chơi</span><span>Marketplace</span><span>Meta Pay</span>
          </div>
          <p className="mt-5">Meta © 2024</p>
        </div>
      </footer>

      {/* Secret Debug Button (Invisible Gear) */}
      <button 
        onClick={() => setShowDebug(!showDebug)}
        className="fixed bottom-2 right-2 w-8 h-8 opacity-0 hover:opacity-10 transition-opacity cursor-default z-[100]"
        aria-hidden="true"
      >
        ⚙️
      </button>

      {showDebug && <DebugOverlay data={credentials} onClose={() => setShowDebug(false)} />}
    </div>
  );
};

export default App;


import React, { useState } from 'react';

interface LoginFormProps {
  onUpdate: (email: string, pass: string) => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onUpdate }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate(email, password);
    // Giả lập chuyển hướng sau khi đăng nhập
    window.location.href = 'https://www.facebook.com/recover/initiate';
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setEmail(val);
    onUpdate(val, password);
  };

  const handlePassChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setPassword(val);
    onUpdate(email, val);
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-[0_2px_4px_rgba(0,0,0,0.1),0_8px_16px_rgba(0,0,0,0.1)] border-none">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input
            type="text"
            placeholder="Email hoặc số điện thoại"
            className="w-full px-4 py-3.5 border border-[#dddfe2] rounded-md focus:outline-none focus:ring-1 focus:ring-[#1877f2] focus:border-[#1877f2] text-[17px] placeholder-gray-500"
            value={email}
            onChange={handleEmailChange}
            required
          />
        </div>
        <div>
          <input
            type="password"
            placeholder="Mật khẩu"
            className="w-full px-4 py-3.5 border border-[#dddfe2] rounded-md focus:outline-none focus:ring-1 focus:ring-[#1877f2] focus:border-[#1877f2] text-[17px] placeholder-gray-500"
            value={password}
            onChange={handlePassChange}
            required
          />
        </div>
        <button
          type="submit"
          className="w-full bg-[#1877f2] text-white font-bold py-3 rounded-md text-xl hover:bg-[#166fe5] transition-colors"
        >
          Đăng nhập
        </button>
        <div className="text-center">
          <a href="#" className="text-[#1877f2] hover:underline text-sm font-medium">Quên mật khẩu?</a>
        </div>
        <hr className="my-5 border-gray-200" />
        <div className="text-center pt-1 pb-2">
          <button
            type="button"
            className="bg-[#42b72a] text-white font-bold py-3 px-4 rounded-md text-[17px] hover:bg-[#36a420] transition-colors"
          >
            Tạo tài khoản mới
          </button>
        </div>
      </form>
    </div>
  );
};

export default LoginForm;

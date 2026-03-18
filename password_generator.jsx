import React, { useState, useEffect, useCallback } from 'react';
import { Copy, RefreshCw, Check, ShieldCheck, ShieldAlert, Shield } from 'lucide-react';

const App = () => {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(16);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [copied, setCopied] = useState(false);
  const [strength, setStrength] = useState({ label: '', color: '', score: 0 });

  // Password Generation Logic
  const generatePassword = useCallback(() => {
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+~`|}{[]:;?><,./-=';

    let characters = '';
    if (includeUppercase) characters += uppercase;
    if (includeLowercase) characters += lowercase;
    if (includeNumbers) characters += numbers;
    if (includeSymbols) characters += symbols;

    if (characters === '') {
      setPassword('設定を選択してください');
      return;
    }

    let generatedPassword = '';
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * characters.length);
      generatedPassword += characters[randomIndex];
    }
    setPassword(generatedPassword);
    setCopied(false);
  }, [length, includeUppercase, includeLowercase, includeNumbers, includeSymbols]);

  // Evaluate Password Strength
  useEffect(() => {
    let score = 0;
    if (password.length > 8) score++;
    if (password.length > 12) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (password === '設定を選択してください' || !password) {
      setStrength({ label: '---', color: 'text-gray-400', score: 0 });
    } else if (score <= 2) {
      setStrength({ label: '弱い', color: 'text-red-500', score: 1 });
    } else if (score <= 4) {
      setStrength({ label: '普通', color: 'text-yellow-500', score: 2 });
    } else {
      setStrength({ label: '強力', color: 'text-green-500', score: 3 });
    }
  }, [password]);

  // Initial generation
  useEffect(() => {
    generatePassword();
  }, []);

  const copyToClipboard = () => {
    if (password && password !== '設定を選択してください') {
      const el = document.createElement('textarea');
      el.value = password;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
        {/* Header */}
        <div className="bg-slate-900 p-6 text-white text-center">
          <h1 className="text-2xl font-bold tracking-tight">Password Generator</h1>
          <p className="text-slate-400 text-sm mt-1">安全なパスワードを即座に生成</p>
        </div>

        <div className="p-6 space-y-6">
          {/* Output Display */}
          <div className="relative group">
            <div className="w-full bg-slate-100 p-4 pr-12 rounded-lg border-2 border-transparent group-hover:border-blue-400 transition-all duration-200 break-all min-h-[64px] flex items-center text-xl font-mono font-medium text-slate-800">
              {password}
            </div>
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex space-x-1">
              <button 
                onClick={generatePassword}
                className="p-2 text-slate-500 hover:text-blue-600 hover:bg-white rounded-md transition-colors"
                title="再生成"
              >
                <RefreshCw size={20} />
              </button>
              <button 
                onClick={copyToClipboard}
                className={`p-2 rounded-md transition-all ${copied ? 'text-green-600 bg-green-50' : 'text-slate-500 hover:text-blue-600 hover:bg-white'}`}
                title="コピー"
              >
                {copied ? <Check size={20} /> : <Copy size={20} />}
              </button>
            </div>
          </div>

          {/* Strength Indicator */}
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center space-x-2">
              {strength.score === 1 && <ShieldAlert size={18} className={strength.color} />}
              {strength.score === 2 && <Shield size={18} className={strength.color} />}
              {strength.score === 3 && <ShieldCheck size={18} className={strength.color} />}
              <span className={`text-sm font-bold ${strength.color}`}>強度: {strength.label}</span>
            </div>
            <div className="flex space-x-1">
              {[1, 2, 3].map((step) => (
                <div 
                  key={step} 
                  className={`h-1.5 w-12 rounded-full transition-colors duration-500 ${step <= strength.score ? (strength.score === 1 ? 'bg-red-500' : strength.score === 2 ? 'bg-yellow-500' : 'bg-green-500') : 'bg-slate-200'}`}
                />
              ))}
            </div>
          </div>

          {/* Settings */}
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-semibold text-slate-700">長さ: {length}</label>
              </div>
              <input 
                type="range" 
                min="4" 
                max="50" 
                value={length} 
                onChange={(e) => setLength(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>

            <div className="grid grid-cols-1 gap-3">
              <label className="flex items-center justify-between p-3 bg-slate-50 rounded-lg cursor-pointer hover:bg-slate-100 transition-colors">
                <span className="text-sm text-slate-700">大文字 (A-Z)</span>
                <input 
                  type="checkbox" 
                  checked={includeUppercase} 
                  onChange={(e) => setIncludeUppercase(e.target.checked)}
                  className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
              </label>
              <label className="flex items-center justify-between p-3 bg-slate-50 rounded-lg cursor-pointer hover:bg-slate-100 transition-colors">
                <span className="text-sm text-slate-700">小文字 (a-z)</span>
                <input 
                  type="checkbox" 
                  checked={includeLowercase} 
                  onChange={(e) => setIncludeLowercase(e.target.checked)}
                  className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
              </label>
              <label className="flex items-center justify-between p-3 bg-slate-50 rounded-lg cursor-pointer hover:bg-slate-100 transition-colors">
                <span className="text-sm text-slate-700">数字 (0-9)</span>
                <input 
                  type="checkbox" 
                  checked={includeNumbers} 
                  onChange={(e) => setIncludeNumbers(e.target.checked)}
                  className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
              </label>
              <label className="flex items-center justify-between p-3 bg-slate-50 rounded-lg cursor-pointer hover:bg-slate-100 transition-colors">
                <span className="text-sm text-slate-700">記号 (!@#$...)</span>
                <input 
                  type="checkbox" 
                  checked={includeSymbols} 
                  onChange={(e) => setIncludeSymbols(e.target.checked)}
                  className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
              </label>
            </div>
          </div>

          <button 
            onClick={generatePassword}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-blue-200 active:scale-[0.98]"
          >
            パスワードを生成
          </button>
        </div>

        <div className="bg-slate-50 p-4 border-t border-slate-100 text-center">
          <p className="text-xs text-slate-400">
            生成されたパスワードはサーバーに保存されません。
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;
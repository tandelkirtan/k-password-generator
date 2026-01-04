import { useState, useCallback, useEffect, useRef } from 'react';
import { Copy, RefreshCw, Check, ShieldCheck, ShieldAlert, Shield } from 'lucide-react';
import './App.css';

function App() {
  const [length, setLength] = useState(12);
  const [number, setNumber] = useState(true);
  const [char, setChar] = useState(true);
  const [uppercase, setUppercase] = useState(true);
  const [lowercase, setLowercase] = useState(true);
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);
  const [strength, setStrength] = useState(0);

  const passwordRef = useRef(null);

  const calculateStrength = useCallback((pass) => {
    let score = 0;
    if (pass.length > 8) score++;
    if (pass.length > 12) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;
    setStrength(score);
  }, []);

  const passGenerator = useCallback(() => {
    let pass = "";
    let str = "";
    
    if (uppercase) str += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (lowercase) str += "abcdefghijklmnopqrstuvwxyz";
    if (number) str += "0123456789";
    if (char) str += "!@#$%^&*()_+~`|}{[]:;?><,./-=";

    // Fallback if nothing is selected
    if (str.length === 0) {
      setPassword("");
      setStrength(0);
      return;
    }

    for (let i = 1; i <= length; i++) {
      let charIndex = Math.floor(Math.random() * str.length);
      pass += str.charAt(charIndex);
    }
    
    setPassword(pass);
    calculateStrength(pass);
  }, [length, number, char, uppercase, lowercase, calculateStrength]);

  const copyToClipboard = useCallback(() => {
    if (!password) return;
    window.navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [password]);

  useEffect(() => {
    passGenerator();
  }, [length, number, char, uppercase, lowercase, passGenerator]);

  const getStrengthColor = () => {
    if (strength <= 2) return "bg-red-500";
    if (strength <= 3) return "bg-yellow-500";
    return "bg-green-500";
  };

  const getStrengthText = () => {
    if (strength <= 2) return "Weak";
    if (strength <= 3) return "Medium";
    return "Strong";
  };

  return (
    <div className="min-h-screen bg-neutral-950 flex items-center justify-center p-4 text-neutral-200 font-sans selection:bg-emerald-500 selection:text-white">
      <div className="w-full max-w-md bg-neutral-900/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-neutral-800 p-6 sm:p-8 space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
            Password Generator
          </h1>
          <p className="text-neutral-400 text-sm">Create secure passwords instantly</p>
        </div>

        {/* Display Area */}
        <div className="relative group">
          <div className="relative bg-neutral-950 rounded-xl border border-neutral-800 p-4 flex items-center justify-between transition-all group-hover:border-emerald-500/50 group-focus-within:border-emerald-500">
            <input
              type="text"
              value={password}
              className="bg-transparent border-none outline-none text-xl sm:text-2xl text-neutral-100 w-full font-mono placeholder-neutral-600 truncate"
              placeholder="Select options..."
              readOnly
              ref={passwordRef}
            />
            <div className="flex items-center gap-2 pl-2">
               <button
                onClick={passGenerator}
                className="p-2 hover:bg-neutral-800 rounded-lg transition-colors text-neutral-400 hover:text-emerald-400"
                title="Regenerate"
              >
                <RefreshCw size={20} />
              </button>
              <button
                onClick={copyToClipboard}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  copied 
                    ? "bg-emerald-500/20 text-emerald-400" 
                    : "hover:bg-neutral-800 text-neutral-400 hover:text-emerald-400"
                }`}
                title="Copy to clipboard"
              >
                {copied ? <Check size={20} /> : <Copy size={20} />}
              </button>
            </div>
          </div>
          
          {/* Strength Indicator */}
          {password && (
            <div className="absolute -bottom-1.5 left-4 right-4 h-1 bg-neutral-800 rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-500 ${getStrengthColor()}`} 
                style={{ width: `${(strength / 5) * 100}%` }}
              />
            </div>
          )}
        </div>

        {/* Strength Label */}
         <div className="flex items-center justify-between text-sm px-1">
            <span className="text-neutral-400">Strength</span>
            <div className="flex items-center gap-2">
                <span className={`font-medium ${
                    strength <= 2 ? "text-red-400" : strength <= 3 ? "text-yellow-400" : "text-emerald-400"
                }`}>
                    {getStrengthText()}
                </span>
                {strength <= 2 ? <ShieldAlert size={14} className="text-red-400"/> : 
                 strength <= 3 ? <Shield size={14} className="text-yellow-400"/> : 
                 <ShieldCheck size={14} className="text-emerald-400"/>}
            </div>
         </div>

        {/* Controls */}
        <div className="space-y-6 bg-neutral-800/50 p-5 rounded-xl border border-neutral-700/50">
          
          {/* Length Slider */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-sm font-medium text-neutral-300">Password Length</label>
              <span className="text-emerald-400 font-bold font-mono text-lg">{length}</span>
            </div>
            <input
              type="range"
              min={6}
              max={30}
              value={length}
              onChange={(e) => setLength(parseInt(e.target.value))}
              className="w-full h-2 bg-neutral-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
          </div>

          {/* Checkboxes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center justify-between p-3 bg-neutral-900/50 rounded-lg border border-neutral-700/50 hover:border-neutral-600 transition-colors cursor-pointer" onClick={() => setUppercase(!uppercase)}>
              <label className="cursor-pointer select-none text-sm text-neutral-300">Uppercase (A-Z)</label>
              <input
                type="checkbox"
                checked={uppercase}
                onChange={() => setUppercase(!uppercase)}
                className="w-5 h-5 rounded border-neutral-600 text-emerald-500 focus:ring-emerald-500 focus:ring-offset-neutral-900 bg-neutral-800"
              />
            </div>
            
            <div className="flex items-center justify-between p-3 bg-neutral-900/50 rounded-lg border border-neutral-700/50 hover:border-neutral-600 transition-colors cursor-pointer" onClick={() => setLowercase(!lowercase)}>
              <label className="cursor-pointer select-none text-sm text-neutral-300">Lowercase (a-z)</label>
              <input
                type="checkbox"
                checked={lowercase}
                onChange={() => setLowercase(!lowercase)}
                className="w-5 h-5 rounded border-neutral-600 text-emerald-500 focus:ring-emerald-500 focus:ring-offset-neutral-900 bg-neutral-800"
              />
            </div>

            <div className="flex items-center justify-between p-3 bg-neutral-900/50 rounded-lg border border-neutral-700/50 hover:border-neutral-600 transition-colors cursor-pointer" onClick={() => setNumber(!number)}>
              <label className="cursor-pointer select-none text-sm text-neutral-300">Numbers (0-9)</label>
              <input
                type="checkbox"
                checked={number}
                onChange={() => setNumber(!number)}
                className="w-5 h-5 rounded border-neutral-600 text-emerald-500 focus:ring-emerald-500 focus:ring-offset-neutral-900 bg-neutral-800"
              />
            </div>

            <div className="flex items-center justify-between p-3 bg-neutral-900/50 rounded-lg border border-neutral-700/50 hover:border-neutral-600 transition-colors cursor-pointer" onClick={() => setChar(!char)}>
              <label className="cursor-pointer select-none text-sm text-neutral-300">Symbols (!@#)</label>
              <input
                type="checkbox"
                checked={char}
                onChange={() => setChar(!char)}
                className="w-5 h-5 rounded border-neutral-600 text-emerald-500 focus:ring-emerald-500 focus:ring-offset-neutral-900 bg-neutral-800"
              />
            </div>
          </div>
        </div>

        {/* Generate Button (Main) */}
        <button
          onClick={passGenerator}
          className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-semibold shadow-lg shadow-emerald-500/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
        >
          <RefreshCw size={20} />
          Generate Password
        </button>

        {/* Footer */}
        <div className="text-center text-neutral-500 text-sm mt-4">
          <p>
            Powered by{" "}
            <a 
              href="https://kirtandel.vercel.app/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-emerald-300 hover:underline transition-colors"
            >
              kirtandel
            </a>
          </p>
        </div>

      </div>
    </div>
  );
}

export default App;

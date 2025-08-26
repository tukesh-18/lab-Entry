import { useState } from "react";
import { Lock,AlertCircle } from 'lucide-react';

const LoginForm = ({ onLogin, error, isLoading }) => {
  // Local state for form inputs
  const [credentials, setCredentials] = useState({ username: '', password: '' });

  // Handle form submission
  const handleSubmit = () => {
    onLogin(credentials);
  };

  // Handle input changes
  const handleInputChange = (field, value) => {
    setCredentials(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-4">
      {/* Main login container */}
      <div className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-8 w-full max-w-md border border-slate-700 shadow-2xl">
        
        {/* Header section with icon and title */}
        <div className="text-center mb-8">
          <div className="mx-auto w-20 h-20 bg-blue-600/20 rounded-full flex items-center justify-center mb-4">
            <Lock className="w-10 h-10 text-blue-400" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Lab Access Portal</h1>
          <p className="text-slate-400">Enter credentials to access the laboratory</p>
        </div>

        {/* Login form */}
        <div className="space-y-6">
          {/* Username input */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Username</label>
            <input
              type="text"
              value={credentials.username}
              onChange={(e) => handleInputChange('username', e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
              className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="Enter username"
              disabled={isLoading}
            />
          </div>

          {/* Password input */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
            <input
              type="password"
              value={credentials.password}
              onChange={(e) => handleInputChange('password', e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
              className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="Enter password"
              disabled={isLoading}
            />
          </div>

          {/* Error message display */}
          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-400">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span className="text-sm">{error}</span>
            </div>
          )}

          {/* Submit button with loading state */}
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isLoading}
            className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Authenticating...
              </>
            ) : (
              'Access Lab'
            )}
          </button>
        </div>

        {/* Demo credentials hint */}
        <div className="mt-6 p-4 bg-slate-700/30 rounded-lg border border-slate-600">
          <p className="text-xs text-slate-400 text-center">
            Demo Credentials: admin / lab123
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;

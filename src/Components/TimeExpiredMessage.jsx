import { Clock } from "lucide-react";

const TimeExpiredMessage = ({ onReset }) => (
  <div className="min-h-screen bg-gradient-to-br from-slate-900 via-red-900 to-slate-900 flex items-center justify-center p-4">
    <div className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-8 text-center border border-slate-700 shadow-2xl max-w-md w-full">
      
      {/* Expired icon */}
      <div className="mx-auto w-20 h-20 bg-red-600/20 rounded-full flex items-center justify-center mb-6">
        <Clock className="w-10 h-10 text-red-400" />
      </div>
      
      {/* Expired message */}
      <h2 className="text-2xl font-bold text-white mb-4">Session Expired</h2>
      <p className="text-slate-400 mb-6">
        Your allocated lab time has ended. Please contact an administrator for a new session.
      </p>
      
      {/* Reset button */}
      <button
        onClick={onReset}
        className="px-6 py-3 bg-slate-600 hover:bg-slate-700 text-white font-medium rounded-lg transition-all duration-200"
      >
        Return to Login
      </button>
    </div>
  </div>
);

export default TimeExpiredMessage;
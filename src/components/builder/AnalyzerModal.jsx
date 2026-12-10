import React from 'react';

const AnalyzerModal = ({ isOpen, onClose, analysis }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-gray-800 border border-gray-700 rounded-xl max-w-2xl w-full max-h-[80vh] overflow-hidden flex flex-col shadow-2xl">
        <div className="p-6 border-b border-gray-700 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            ATS Job Fit Analysis 🎯
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="p-8 overflow-y-auto">
          <div className="mb-8 text-center">
            <div className="inline-flex items-center justify-center w-32 h-32 rounded-full border-8 border-gray-700 relative">
              <span className={`text-3xl font-bold ${analysis.score >= 75 ? 'text-green-500' : analysis.score >= 50 ? 'text-yellow-500' : 'text-red-500'}`}>
                {analysis.score}
              </span>
              <span className="text-xs text-gray-400 absolute -bottom-6">ATS SCORE</span>
            </div>
          </div>

          {analysis.breakdown && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              <div className="bg-gray-900/60 border border-gray-700/60 rounded-lg p-3 text-center">
                <div className="text-xs text-gray-400">Keywords</div>
                <div className="text-base font-bold text-white">{analysis.breakdown.keywords}/35</div>
              </div>
              <div className="bg-gray-900/60 border border-gray-700/60 rounded-lg p-3 text-center">
                <div className="text-xs text-gray-400">Impact</div>
                <div className="text-base font-bold text-white">{analysis.breakdown.impact}/25</div>
              </div>
              <div className="bg-gray-900/60 border border-gray-700/60 rounded-lg p-3 text-center">
                <div className="text-xs text-gray-400">Clarity</div>
                <div className="text-base font-bold text-white">{analysis.breakdown.clarity}/20</div>
              </div>
              <div className="bg-gray-900/60 border border-gray-700/60 rounded-lg p-3 text-center">
                <div className="text-xs text-gray-400">Completeness</div>
                <div className="text-base font-bold text-white">{analysis.breakdown.completeness}/20</div>
              </div>
            </div>
          )}

          {analysis.missingKeywords?.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-300 mb-2">Missing Job Description Keywords</h3>
              <div className="flex flex-wrap gap-1.5">
                {analysis.missingKeywords.map((kw) => (
                  <span key={kw} className="px-2 py-0.5 text-xs rounded bg-yellow-500/10 text-yellow-300 border border-yellow-500/30">
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          )}

          <h3 className="text-lg font-semibold text-white mb-4">Actionable Feedback</h3>
          <ul className="space-y-3">
            {analysis.feedback.map((item, index) => (
              <li key={index} className="flex gap-3 text-gray-300 bg-gray-900/50 p-3 rounded-lg border border-gray-700/50">
                <span className="text-green-500 font-bold">•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="p-6 border-t border-gray-700 flex justify-end">
          <button 
            onClick={onClose}
            className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-lg transition-all"
          >
            Got it!
          </button>
        </div>
      </div>
    </div>
  );
};

export default AnalyzerModal;

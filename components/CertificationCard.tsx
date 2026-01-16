
import React from 'react';
import { Certification } from '../types';

const CertificationCard: React.FC<{ cert: Certification }> = ({ cert }) => {
  return (
    <div className="glass p-4 rounded-2xl border border-white/5 hover:border-blue-500/30 transition-all flex items-center gap-4 group">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-white/5 border border-white/10 group-hover:scale-110 transition-transform ${
        cert.issuer.includes('Google') ? 'text-blue-400' : 'text-orange-400'
      }`}>
        {cert.icon === 'cloud' ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"/></svg>
        ) : (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
        )}
      </div>
      <div>
        <h4 className="text-sm font-bold text-gray-200">{cert.name}</h4>
        <p className="text-[10px] text-gray-500 uppercase tracking-wider">{cert.issuer} • {cert.date}</p>
      </div>
    </div>
  );
};

export default CertificationCard;

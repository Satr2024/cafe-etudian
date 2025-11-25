
import React from 'react';
import Card from './Card';

const Contact: React.FC = () => {
  return (
    <section className="py-16 md:py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <Card className="candy-cane-border">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-orange-700 mb-8 flex items-center justify-center gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-orange-600"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                     Contacts
                    <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#78350f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h.01"/><path d="M19 12h.01"/><path d="M12 18.5c4-1.5 5.5-5 5.5-8.5 0-2-1.5-3.5-3.5-3.5A3.5 3.5 0 0 0 10.5 10"/><path d="M12 18.5c-4-1.5-5.5-5-5.5-8.5 0-2 1.5-3.5 3.5-3.5a3.5 3.5 0 0 1 3.5 3.5"/><path d="M12 6.5V10"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M12 22s3-3 3-7"/><path d="M12 22s-3-3-3-7"/><circle cx="12" cy="13" r="1.5" fill="#ef4444" stroke="none"/></svg>
                </h2>
            </div>
            <div className="space-y-6 max-w-md mx-auto">
                <div className="flex items-start gap-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-orange-500 mt-1 flex-shrink-0">
                        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                    </svg>
                    <div>
                        <p className="font-bold text-lg text-gray-800">Serey Suon <span className="font-normal text-gray-600">— par Teams</span></p>
                    </div>
                </div>
                <div className="flex items-start gap-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-orange-500 mt-1 flex-shrink-0"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                    <div>
                        <p className="font-bold text-lg text-gray-800">serey.suon@ymcaquebec.org</p>
                    </div>
                </div>
                <div className="flex items-start gap-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-orange-500 mt-1 flex-shrink-0"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                    <div>
                         <a href="https://www.instagram.com/stex_cafeetudiant" target="_blank" rel="noopener noreferrer" className="font-bold text-lg text-purple-600 hover:underline">
                            @stex_cafeetudiant
                         </a>
                    </div>
                </div>
            </div>
             <div className="mt-12 pt-6 border-t border-orange-200/80 text-center">
                <p className="text-sm text-gray-600">Site créé par Benit Madimba et le comité Marketing.</p>
            </div>
        </Card>
      </div>
    </section>
  );
};

export default Contact;

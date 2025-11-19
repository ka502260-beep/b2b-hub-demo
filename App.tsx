import React, { useState } from 'react';
import { Header } from './components/Header';
import { Home } from './components/Home';
import { QuoteForm } from './components/QuoteForm';
import { StatusCheck } from './components/StatusCheck';
import { AdminDashboard } from './components/AdminDashboard';
import { QuoteRequest, QuoteStatus, ManufacturingType } from './types';

// Mock Initial Data for Admin View
const MOCK_REQUESTS: QuoteRequest[] = [
  {
    id: 'REQ-882910',
    companyName: '넥스트모빌리티',
    contactPerson: '박지성 팀장',
    email: 'js.park@nextmob.com',
    phone: '010-1111-2222',
    projectTitle: 'EV 배터리 모듈 브라켓',
    description: '알루미늄 6061 소재, 아노다이징 처리 필요. 공차 정밀도 높음.',
    manufacturingType: ManufacturingType.CNC,
    material: 'AL6061',
    quantity: 50,
    files: ['drawing_v2.stp'],
    status: QuoteStatus.IN_PRODUCTION,
    createdAt: '2024-05-15T09:00:00Z',
    aiSummary: '고정밀 알루미늄 브라켓 50개 양산 요청'
  },
  {
    id: 'REQ-882911',
    companyName: '퓨처로보틱스',
    contactPerson: '이민호 선임',
    email: 'mh.lee@futurebot.io',
    phone: '010-3333-4444',
    projectTitle: '로봇 팔 관절 기어',
    description: '나일론 소재 3D 프린팅 (SLS) 출력 요청. 강도 테스트용.',
    manufacturingType: ManufacturingType.PRINTING_3D,
    material: 'PA12',
    quantity: 5,
    files: ['gear_assy.stl'],
    status: QuoteStatus.SUBMITTED,
    createdAt: '2024-05-21T14:30:00Z',
    aiSummary: '기능 테스트용 SLS 방식 로봇 기어 시제품'
  }
];

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState('home');
  const [requests, setRequests] = useState<QuoteRequest[]>(MOCK_REQUESTS);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleNavigate = (id: string) => {
    setCurrentView(id);
    window.scrollTo(0, 0);
  };

  const handleQuoteSubmit = (newRequest: QuoteRequest) => {
    setRequests(prev => [newRequest, ...prev]);
    setSuccessMessage(`견적 요청이 접수되었습니다. 접수번호: ${newRequest.id}`);
    setCurrentView('status');
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Header activeTab={currentView} onNavigate={handleNavigate} />

      <main>
        {successMessage && (
          <div className="bg-green-50 border-b border-green-100 p-4 text-center text-green-800 flex items-center justify-center gap-2 animate-in slide-in-from-top-2">
             <span>✅ {successMessage}</span>
             <button onClick={() => setSuccessMessage(null)} className="ml-4 text-sm underline opacity-70 hover:opacity-100">닫기</button>
          </div>
        )}

        {currentView === 'home' && (
          <Home onStartQuote={() => handleNavigate('quote')} />
        )}

        {currentView === 'quote' && (
          <div className="animate-in fade-in duration-500">
            <div className="bg-slate-900 py-12 text-center">
              <h1 className="text-3xl font-bold text-white">견적 문의</h1>
              <p className="text-slate-400 mt-2">도면 파일을 업로드하고 24시간 내에 견적을 받아보세요.</p>
            </div>
            <QuoteForm onSubmitSuccess={handleQuoteSubmit} />
          </div>
        )}

        {currentView === 'status' && (
           <div className="animate-in fade-in duration-500">
             <StatusCheck />
           </div>
        )}

        {currentView === 'admin' && (
           <div className="animate-in fade-in duration-500">
             <AdminDashboard requests={requests} />
           </div>
        )}
      </main>

      <footer className="bg-slate-900 text-slate-400 py-12 mt-auto">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-white font-bold text-lg mb-4">2NACCCO</h3>
              <p className="text-sm">
                대한민국 1등 B2B 제조 플랫폼.<br/>
                설계부터 양산까지 원스톱 솔루션.
              </p>
            </div>
            <div>
              <h4 className="text-white font-medium mb-4">서비스</h4>
              <ul className="space-y-2 text-sm">
                <li>CNC 가공</li>
                <li>3D 프린팅</li>
                <li>판금 가공</li>
                <li>사출 성형</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-medium mb-4">고객센터</h4>
              <ul className="space-y-2 text-sm">
                <li>1588-0000</li>
                <li>support@promakers.com</li>
                <li>평일 09:00 - 18:00</li>
              </ul>
            </div>
            <div>
               <h4 className="text-white font-medium mb-4">Legal</h4>
               <ul className="space-y-2 text-sm">
                <li>이용약관</li>
                <li>개인정보처리방침</li>
               </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-sm text-center">
            &copy; {new Date().getFullYear()} 2NACCCO Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
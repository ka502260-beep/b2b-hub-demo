import React, { useState } from 'react';
import { Search, Box, Truck, FileCheck, ClipboardList, XCircle } from 'lucide-react';
import { QuoteStatus } from '../types';

export const StatusCheck: React.FC = () => {
  const [searchId, setSearchId] = useState('');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Mock API Call
    setTimeout(() => {
      if (searchId.length > 3) {
        setResult({
          id: searchId,
          status: QuoteStatus.IN_PRODUCTION,
          title: "2024년형 모터 하우징 시제품",
          date: "2024-05-20",
          steps: [
            { label: '접수', date: '05.20', done: true },
            { label: '검토', date: '05.21', done: true },
            { label: '제작', date: '진행중', done: false, active: true },
            { label: '배송', date: '-', done: false },
          ]
        });
      } else {
        setResult(null);
      }
      setLoading(false);
    }, 1000);
  };

  const getStatusIcon = (status: QuoteStatus) => {
    switch (status) {
      case QuoteStatus.SUBMITTED: return <ClipboardList className="w-12 h-12 text-blue-500" />;
      case QuoteStatus.QUOTED: return <FileCheck className="w-12 h-12 text-green-500" />;
      case QuoteStatus.IN_PRODUCTION: return <Box className="w-12 h-12 text-orange-500" />;
      case QuoteStatus.SHIPPED: return <Truck className="w-12 h-12 text-purple-500" />;
      default: return <XCircle className="w-12 h-12 text-red-500" />;
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-16 px-4">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">진행상황 조회</h2>
        <p className="text-slate-500">
          견적 요청 시 발급된 접수번호를 입력하시면 실시간 진행 상황을 확인하실 수 있습니다.
        </p>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        <form onSubmit={handleCheck} className="flex gap-3 mb-8">
          <input
            type="text"
            placeholder="접수번호 입력 (예: REQ-123456)"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            className="flex-1 rounded-lg border-slate-300 border px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <button 
            type="submit"
            disabled={loading}
            className="bg-slate-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-slate-800 transition-colors disabled:opacity-70"
          >
            {loading ? '조회중...' : '조회'}
          </button>
        </form>

        {result && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="border-t border-slate-100 pt-8">
              <div className="flex flex-col md:flex-row items-center gap-6 mb-8 bg-slate-50 p-6 rounded-xl">
                {getStatusIcon(result.status)}
                <div className="text-center md:text-left">
                  <span className="text-sm font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded mb-2 inline-block">
                    {result.status}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900">{result.title}</h3>
                  <p className="text-slate-500 text-sm">접수일: {result.date} | 접수번호: {result.id}</p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="relative flex justify-between">
                <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-100 -z-10 -translate-y-1/2"></div>
                {result.steps.map((step: any, idx: number) => (
                  <div key={idx} className="flex flex-col items-center bg-white px-2">
                    <div className={`w-4 h-4 rounded-full border-2 ${
                      step.active ? 'bg-blue-600 border-blue-600 shadow-[0_0_0_4px_rgba(37,99,235,0.2)]' : 
                      step.done ? 'bg-blue-600 border-blue-600' : 'bg-white border-slate-300'
                    }`}></div>
                    <span className={`text-xs font-medium mt-2 ${step.active || step.done ? 'text-slate-900' : 'text-slate-400'}`}>
                      {step.label}
                    </span>
                    <span className="text-[10px] text-slate-400">{step.date}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
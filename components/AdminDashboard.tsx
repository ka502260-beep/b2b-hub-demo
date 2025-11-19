import React from 'react';
import { QuoteRequest, QuoteStatus } from '../types';
import { FileText, MoreHorizontal, CheckCircle, XCircle, Clock } from 'lucide-react';

interface AdminDashboardProps {
  requests: QuoteRequest[];
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ requests }) => {
  // Stats
  const pendingCount = requests.filter(r => r.status === QuoteStatus.SUBMITTED).length;
  const productionCount = requests.filter(r => r.status === QuoteStatus.IN_PRODUCTION).length;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-slate-900">관리자 대시보드</h1>
        <div className="flex gap-3">
          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
            신규 접수: {pendingCount}건
          </span>
          <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-medium">
            제작 중: {productionCount}건
          </span>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500">
              <tr>
                <th className="px-6 py-3 font-medium">ID / 날짜</th>
                <th className="px-6 py-3 font-medium">기업 / 담당자</th>
                <th className="px-6 py-3 font-medium">프로젝트 / AI 요약</th>
                <th className="px-6 py-3 font-medium">제작 방식</th>
                <th className="px-6 py-3 font-medium">상태</th>
                <th className="px-6 py-3 font-medium text-right">관리</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {requests.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                    아직 접수된 견적 요청이 없습니다.
                  </td>
                </tr>
              ) : (
                requests.map((req) => (
                  <tr key={req.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-900">{req.id}</div>
                      <div className="text-xs text-slate-500">{req.createdAt.split('T')[0]}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-900">{req.companyName || '-'}</div>
                      <div className="text-xs text-slate-500">{req.contactPerson}</div>
                    </td>
                    <td className="px-6 py-4 max-w-xs">
                      <div className="font-medium text-slate-900 truncate">{req.projectTitle}</div>
                      {req.aiSummary && (
                        <div className="mt-1 text-xs text-indigo-600 bg-indigo-50 p-1 rounded border border-indigo-100 truncate">
                          🤖 {req.aiSummary}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-block bg-slate-100 text-slate-700 px-2 py-1 rounded text-xs font-medium">
                        {req.manufacturingType}
                      </span>
                      <div className="text-xs text-slate-500 mt-1">{req.quantity} ea</div>
                    </td>
                    <td className="px-6 py-4">
                       <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${
                         req.status === QuoteStatus.SUBMITTED ? 'bg-blue-50 text-blue-700 border-blue-100' :
                         req.status === QuoteStatus.IN_PRODUCTION ? 'bg-orange-50 text-orange-700 border-orange-100' :
                         'bg-green-50 text-green-700 border-green-100'
                       }`}>
                        {req.status === QuoteStatus.SUBMITTED && <Clock className="w-3 h-3" />}
                        {req.status === QuoteStatus.IN_PRODUCTION && <Clock className="w-3 h-3" />}
                        {req.status === QuoteStatus.QUOTED && <CheckCircle className="w-3 h-3" />}
                        {req.status}
                       </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-slate-400 hover:text-slate-600">
                        <MoreHorizontal className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
import React, { useState } from 'react';
import { Upload, FileText, Check, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
import { ManufacturingType, QuoteRequest, QuoteStatus } from '../types';
import { analyzeProjectRequirement } from '../services/geminiService';

interface QuoteFormProps {
  onSubmitSuccess: (request: QuoteRequest) => void;
}

export const QuoteForm: React.FC<QuoteFormProps> = ({ onSubmitSuccess }) => {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiFeedback, setAiFeedback] = useState<any>(null);

  // Form State
  const [formData, setFormData] = useState({
    companyName: '',
    contactPerson: '',
    email: '',
    phone: '',
    projectTitle: '',
    description: '',
    manufacturingType: ManufacturingType.CNC,
    material: '',
    quantity: 1,
    files: [] as File[],
    ndaAgreed: false,
    privacyAgreed: false
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFormData(prev => ({
        ...prev,
        files: [...prev.files, ...Array.from(e.target.files || [])]
      }));
    }
  };

  const handleAnalyze = async () => {
    if (!formData.description) return;
    setIsAnalyzing(true);
    const analysis = await analyzeProjectRequirement(formData.description, formData.material, formData.quantity);
    setAiFeedback(analysis);
    setIsAnalyzing(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.privacyAgreed) {
      alert("개인정보 수집 및 이용에 동의해주세요.");
      return;
    }

    setIsSubmitting(true);

    // Simulate network request
    await new Promise(resolve => setTimeout(resolve, 2000));

    const newRequest: QuoteRequest = {
      id: `REQ-${Date.now().toString().slice(-6)}`,
      ...formData,
      files: formData.files.map(f => f.name),
      status: QuoteStatus.SUBMITTED,
      createdAt: new Date().toISOString(),
      aiSummary: aiFeedback?.summary || "분석 대기중",
    };

    setIsSubmitting(false);
    onSubmitSuccess(newRequest);
  };

  const nextStep = () => setStep(prev => Math.min(prev + 1, 3));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  return (
    <div className="max-w-3xl mx-auto py-12 px-4">
      {/* Stepper */}
      <div className="mb-8">
        <div className="flex items-center justify-between relative">
          <div className="absolute left-0 top-1/2 w-full h-0.5 bg-slate-200 -z-10"></div>
          {[1, 2, 3].map((s) => (
            <div key={s} className={`flex flex-col items-center bg-slate-50 px-2`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
                step >= s ? 'bg-blue-600 text-white' : 'bg-slate-300 text-slate-500'
              }`}>
                {step > s ? <Check className="w-4 h-4" /> : s}
              </div>
              <span className="text-xs mt-2 text-slate-600 font-medium">
                {s === 1 ? '기본정보' : s === 2 ? '제작사양' : '검토/제출'}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
        <form onSubmit={handleSubmit}>
          {/* Step 1: Basic Info */}
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <h2 className="text-2xl font-bold text-slate-900">기본 정보 입력</h2>
              <p className="text-slate-500">정확한 견적 전달을 위해 연락처를 입력해주세요.</p>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">회사명 (선택)</label>
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                    placeholder="주식회사 2NACCCO"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">담당자명 <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    name="contactPerson"
                    required
                    value={formData.contactPerson}
                    onChange={handleInputChange}
                    className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                    placeholder="김철수 연구원"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">이메일 <span className="text-red-500">*</span></label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                    placeholder="example@company.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">연락처 <span className="text-red-500">*</span></label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                    placeholder="010-1234-5678"
                  />
                </div>
              </div>
              <div className="flex justify-end pt-4">
                <button
                  type="button"
                  onClick={nextStep}
                  className="bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 font-medium"
                >
                  다음 단계로
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Specs */}
          {step === 2 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <h2 className="text-2xl font-bold text-slate-900">제작 사양 상세</h2>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">프로젝트 제목</label>
                <input
                  type="text"
                  name="projectTitle"
                  required
                  value={formData.projectTitle}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                  placeholder="예: 2024년형 모터 하우징 시제품"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">제작 방식</label>
                  <select
                    name="manufacturingType"
                    value={formData.manufacturingType}
                    onChange={handleInputChange}
                    className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                  >
                    {Object.values(ManufacturingType).map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">필요 수량</label>
                  <input
                    type="number"
                    name="quantity"
                    min="1"
                    value={formData.quantity}
                    onChange={handleInputChange}
                    className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">상세 설명 및 요구사항</label>
                <div className="relative">
                  <textarea
                    name="description"
                    rows={4}
                    required
                    value={formData.description}
                    onChange={handleInputChange}
                    className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                    placeholder="재질, 후가공, 공차 등 상세 요구사항을 적어주세요."
                  />
                  <button
                    type="button"
                    onClick={handleAnalyze}
                    disabled={isAnalyzing || !formData.description}
                    className="absolute right-2 bottom-2 text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded-md border border-indigo-200 hover:bg-indigo-100 flex items-center gap-1 disabled:opacity-50"
                  >
                    {isAnalyzing ? <Loader2 className="w-3 h-3 animate-spin" /> : "✨ AI 분석"}
                  </button>
                </div>
                {aiFeedback && (
                  <div className="mt-3 p-4 bg-indigo-50 rounded-lg border border-indigo-100 text-sm">
                    <h4 className="font-semibold text-indigo-900 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4" /> AI 분석 리포트
                    </h4>
                    <ul className="mt-2 space-y-1 text-indigo-800">
                      <li>• <strong>추천 공정:</strong> {aiFeedback.recommendedMethod}</li>
                      <li>• <strong>난이도:</strong> {aiFeedback.complexityLevel}</li>
                      <li>• <strong>팁:</strong> {aiFeedback.technicalFeedback}</li>
                    </ul>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">도면 파일 첨부</label>
                <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:bg-slate-50 transition-colors cursor-pointer relative">
                  <input 
                    type="file" 
                    multiple 
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    onChange={handleFileChange}
                  />
                  <Upload className="mx-auto h-10 w-10 text-slate-400 mb-2" />
                  <p className="text-sm text-slate-600">클릭하거나 파일을 드래그하여 업로드하세요</p>
                  <p className="text-xs text-slate-400 mt-1">STEP, STP, DWG, DXF, PDF (최대 50MB)</p>
                </div>
                {formData.files.length > 0 && (
                  <ul className="mt-3 space-y-2">
                    {formData.files.map((file, idx) => (
                      <li key={idx} className="flex items-center text-sm text-slate-700 bg-slate-100 px-3 py-2 rounded">
                        <FileText className="w-4 h-4 mr-2 text-slate-500" />
                        {file.name}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={prevStep}
                  className="text-slate-600 px-6 py-2.5 font-medium hover:text-slate-900"
                >
                  이전
                </button>
                <button
                  type="button"
                  onClick={nextStep}
                  className="bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 font-medium"
                >
                  다음 단계로
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Review */}
          {step === 3 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
              <h2 className="text-2xl font-bold text-slate-900">제출 전 확인</h2>

              <div className="bg-slate-50 rounded-xl p-6 space-y-4 text-sm">
                <div className="grid grid-cols-3 gap-4 border-b border-slate-200 pb-4">
                  <span className="text-slate-500">프로젝트명</span>
                  <span className="col-span-2 font-medium text-slate-900">{formData.projectTitle}</span>
                </div>
                <div className="grid grid-cols-3 gap-4 border-b border-slate-200 pb-4">
                  <span className="text-slate-500">담당자/연락처</span>
                  <span className="col-span-2 font-medium text-slate-900">{formData.contactPerson} / {formData.phone}</span>
                </div>
                <div className="grid grid-cols-3 gap-4 border-b border-slate-200 pb-4">
                  <span className="text-slate-500">제작 사양</span>
                  <span className="col-span-2 font-medium text-slate-900">
                    {formData.manufacturingType} / {formData.quantity}개
                  </span>
                </div>
                 <div className="grid grid-cols-3 gap-4">
                  <span className="text-slate-500">첨부 파일</span>
                  <span className="col-span-2 font-medium text-slate-900">
                    {formData.files.length > 0 ? `${formData.files.length}개의 파일` : '없음'}
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input 
                    type="checkbox" 
                    name="privacyAgreed"
                    checked={formData.privacyAgreed}
                    onChange={(e) => setFormData(prev => ({...prev, privacyAgreed: e.target.checked}))}
                    className="mt-1 rounded border-slate-300 text-blue-600 focus:ring-blue-500" 
                  />
                  <span className="text-sm text-slate-600">
                    [필수] 개인정보 수집 및 이용에 동의합니다. 견적 산출 및 상담 목적 외에는 사용되지 않습니다.
                  </span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input 
                    type="checkbox" 
                    name="ndaAgreed"
                    checked={formData.ndaAgreed}
                    onChange={(e) => setFormData(prev => ({...prev, ndaAgreed: e.target.checked}))}
                    className="mt-1 rounded border-slate-300 text-blue-600 focus:ring-blue-500" 
                  />
                  <span className="text-sm text-slate-600">
                    [선택] 보안 유지 계약(NDA) 체결을 희망합니다.
                  </span>
                </label>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={prevStep}
                  className="text-slate-600 px-6 py-2.5 font-medium hover:text-slate-900"
                >
                  수정하기
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 font-bold shadow-lg shadow-blue-500/20 flex items-center gap-2 disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" /> 제출 중...
                    </>
                  ) : (
                    '견적 요청서 제출'
                  )}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};
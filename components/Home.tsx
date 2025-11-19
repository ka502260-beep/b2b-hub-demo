import React from 'react';
import { ArrowRight, CheckCircle2, Layers, Cpu, ShieldCheck } from 'lucide-react';

interface HomeProps {
  onStartQuote: () => void;
}

export const Home: React.FC<HomeProps> = ({ onStartQuote }) => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden bg-slate-900 text-white">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/1920/1080')] bg-cover bg-center opacity-20"></div>
        <div className="relative container mx-auto px-4 flex flex-col items-center text-center">
          <div className="inline-flex items-center rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-sm font-medium text-blue-300 mb-6 backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-blue-400 mr-2"></span>
            B2B 전용 제조 솔루션
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 max-w-4xl leading-tight">
            아이디어를 현실로 만드는 <br />
            <span className="text-blue-500">가장 확실한 제조 파트너</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl">
            시제품 제작부터 양산까지. CNC, 3D 프린팅, 판금 가공 등 
            전문 엔지니어의 검토를 거친 최적의 견적을 받아보세요.
          </p>
          <button 
            onClick={onStartQuote}
            className="group inline-flex items-center justify-center rounded-lg bg-blue-600 px-8 py-4 text-base font-semibold text-white transition-all hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/25"
          >
            무료 견적 요청하기
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-10">
            <div className="flex flex-col items-start p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-md transition-shadow">
              <div className="h-12 w-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 mb-6">
                <Cpu className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">AI 기반 공정 분석</h3>
              <p className="text-slate-600 leading-relaxed">
                업로드한 도면과 요구사항을 AI가 분석하여 
                최적의 제조 방식과 소재를 제안합니다.
              </p>
            </div>
            <div className="flex flex-col items-start p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-md transition-shadow">
              <div className="h-12 w-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 mb-6">
                <Layers className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">실시간 공정 트래킹</h3>
              <p className="text-slate-600 leading-relaxed">
                견적 산출부터 제작, QA, 배송까지 모든 단계를
                웹사이트에서 실시간으로 확인할 수 있습니다.
              </p>
            </div>
            <div className="flex flex-col items-start p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-md transition-shadow">
              <div className="h-12 w-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 mb-6">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">철저한 보안/NDA</h3>
              <p className="text-slate-600 leading-relaxed">
                기업 고객을 위한 보안 인프라. 
                모든 파일은 암호화되어 저장되며 요청 시 NDA 체결이 가능합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="py-16 border-t border-slate-200 bg-slate-50">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-8">Trusted by Innovative Companies</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale">
            {/* Placeholders for logos using text for now */}
            <span className="text-xl font-bold text-slate-800">SAMSUNG</span>
            <span className="text-xl font-bold text-slate-800">LG Energy</span>
            <span className="text-xl font-bold text-slate-800">HYUNDAI</span>
            <span className="text-xl font-bold text-slate-800">SK innovation</span>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="rounded-3xl bg-slate-900 p-8 md:p-16 text-center relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                지금 바로 제작을 시작하세요
              </h2>
              <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
                도면이 없어도 괜찮습니다. 아이디어만 있으면 저희 엔지니어 팀이 설계를 도와드립니다.
              </p>
              <button 
                onClick={onStartQuote}
                className="inline-flex items-center justify-center rounded-lg bg-white px-8 py-3 text-base font-bold text-slate-900 hover:bg-slate-100 transition-colors"
              >
                견적 문의하기
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
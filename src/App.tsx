import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mic, 
  Timer as TimerIcon, 
  BookOpen, 
  ChevronRight, 
  CheckCircle2, 
  Lightbulb, 
  RefreshCcw,
  Volume2,
  Languages,
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { SPEAKING_TESTS } from './constants';
import { SpeakingTest, AppStep } from './types';
import { getSpeakingSuggestion } from './services/geminiService';

// --- Components ---

const Timer = ({ duration, onComplete, autoStart = false, label }: { duration: number, onComplete?: () => void, autoStart?: boolean, label: string }) => {
  const [timeLeft, setTimeLeft] = useState(duration);
  const [isActive, setIsActive] = useState(autoStart);
  
  useEffect(() => {
    let interval: any;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      onComplete?.();
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, onComplete]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const percentage = (timeLeft / duration) * 100;

  return (
    <div className="p-6 border-2 border-slate-900 bg-white shadow-[4px_4px_0px_0px_rgba(30,41,59,1)]">
      <div className="text-[10px] uppercase font-bold text-slate-400 mb-1">{label}</div>
      <div className="flex items-center gap-4">
        <span className={`font-mono text-4xl font-bold ${timeLeft <= 10 ? 'text-red-600 animate-pulse' : 'text-slate-900'}`}>
          {formatTime(timeLeft)}
        </span>
        <div className="flex-1 h-3 bg-slate-100 border border-slate-900 overflow-hidden">
          <div 
            className={`h-full transition-all duration-1000 ${timeLeft <= 10 ? 'bg-red-500' : 'bg-blue-600'}`} 
            style={{ width: `${percentage}%` }}
          />
        </div>
        <button 
          onClick={() => setIsActive(!isActive)}
          className="px-3 py-1 bg-slate-900 text-white text-[10px] font-bold uppercase hover:bg-slate-800 transition-colors"
        >
          {isActive ? 'Pause' : 'Start'}
        </button>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [step, setStep] = useState<AppStep>('landing');
  const [selectedTest, setSelectedTest] = useState<SpeakingTest | null>(null);
  const [isBilingual, setIsBilingual] = useState(true);
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isRecording, setIsRecording] = useState(false);

  const startTest = (test: SpeakingTest) => {
    setSelectedTest(test);
    setStep('intro');
    setSuggestion(null);
  };

  const nextStep = () => {
    setSuggestion(null);
    if (step === 'intro') setStep('task1');
    else if (step === 'task1') setStep('task2');
    else if (step === 'task2') setStep('task3');
    else if (step === 'task3') setStep('result');
  };

  const handleGetSuggestion = async (taskType: 'intro' | 'task1' | 'task2' | 'task3') => {
    if (!selectedTest) return;
    setIsGenerating(true);
    let prompt = '';
    let options: string[] | undefined = undefined;

    if (taskType === 'intro') {
      prompt = "Good morning/afternoon. My full name is ... I was born on ... I am the student of the class ... My student ID is ... The date of the test is ... The place of test is at ...";
    } else if (taskType === 'task1') {
      prompt = selectedTest.task1.map(t => t.text).join('; ');
    } else if (taskType === 'task2') {
      prompt = selectedTest.task2.situation;
      options = selectedTest.task2.options;
    } else if (taskType === 'task3') {
      prompt = selectedTest.task3.topic;
    }
    
    const res = await getSpeakingSuggestion(taskType, prompt, options);
    setSuggestion(res);
    setIsGenerating(false);
  };

  const SuggestionBox = ({ taskType }: { taskType: 'intro' | 'task1' | 'task2' | 'task3' }) => (
    <div className="bg-white border-2 border-slate-900 p-8 flex-1 flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-black flex items-center gap-2 uppercase tracking-tighter">
          <div className="w-1.5 h-6 bg-blue-600"></div>
          Gợi ý cấu trúc & Bài mẫu từ AI
        </h3>
        <button 
          onClick={() => handleGetSuggestion(taskType)}
          disabled={isGenerating}
          className="flex items-center gap-2 px-6 py-2 bg-slate-900 text-white text-[10px] font-bold uppercase hover:bg-slate-800 disabled:opacity-50"
        >
          {isGenerating ? <RefreshCcw className="w-3 h-3 animate-spin" /> : <Lightbulb className="w-3 h-3" />}
          {suggestion ? 'Tạo lại gợi ý' : 'Lấy gợi ý bài mẫu'}
        </button>
      </div>

      <div className="flex-1 bg-slate-50 border border-slate-200 overflow-y-auto min-h-[150px] max-h-[400px]">
        {!suggestion && !isGenerating && (
          <div className="h-full flex flex-col items-center justify-center text-slate-400 p-12 text-center">
            <div className="w-12 h-12 border-2 border-dotted border-slate-300 rounded-full flex items-center justify-center mb-4">
              <Lightbulb className="w-6 h-6" />
            </div>
            <p className="text-sm font-bold uppercase tracking-widest mb-2">Đang chờ ý tưởng</p>
            <p className="text-xs font-medium italic">Nhấn nút "Lấy gợi ý" để Gemini xây dựng bài mẫu cho bạn.</p>
          </div>
        )}

        {isGenerating && (
          <div className="h-full flex flex-col items-center justify-center p-12 space-y-4">
            <RefreshCcw className="w-8 h-8 text-blue-600 animate-spin" />
            <p className="text-sm font-bold uppercase tracking-widest animate-pulse">Đang tư vấn với AI Coach...</p>
          </div>
        )}

        {suggestion && !isGenerating && (
          <div className="p-8">
            <div className="markdown-body prose prose-slate max-w-none">
              <ReactMarkdown>{suggestion}</ReactMarkdown>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans flex flex-col">
      {/* Header */}
      <header className="h-16 bg-white border-b-2 border-slate-900 px-8 flex justify-between items-center shadow-sm relative z-50">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setStep('landing')}>
          <div className="w-8 h-8 bg-blue-600 flex items-center justify-center text-white font-bold">SB</div>
          <h1 className="text-xl font-bold tracking-tighter uppercase"> Speaking Buddy <span className="text-blue-600">EN23</span></h1>
        </div>

        <div className="hidden md:flex gap-6 items-center">
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase font-bold text-slate-400">Trạng thái</span>
            <span className="text-sm font-semibold italic">{step === 'landing' ? 'Đang chờ' : `Đang luyện tập ${step}`}</span>
          </div>
          <div className="h-8 w-[1px] bg-slate-200"></div>
          <button 
            onClick={() => setIsBilingual(!isBilingual)}
            className={`flex items-center gap-2 px-4 py-1.5 border-2 border-slate-900 font-bold uppercase text-[10px] transition-all transform active:translate-y-0.5 ${
              isBilingual ? 'bg-slate-900 text-white shadow-none' : 'bg-white text-slate-900 shadow-[2px_2px_0px_0px_rgba(30,41,59,1)]'
            }`}
          >
            <Languages className="w-3 h-3" />
            {isBilingual ? 'Song ngữ: BẬT' : 'Chỉ tiếng Anh'}
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto p-8 relative">
        <AnimatePresence mode="wait">
          
          {step === 'landing' && (
            <motion.div 
              key="landing"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-12"
            >
              <div className="space-y-6">
                <span className="inline-block px-3 py-1 bg-slate-900 text-white text-xs font-bold uppercase tracking-widest">Bảng điều khiển</span>
                <h2 className="text-6xl font-black tracking-tighter leading-none uppercase">
                  LUYỆN THI <br/>
                  <span className="text-blue-600">SPEAKING 2</span> EN23
                </h2>
                <p className="text-slate-500 text-xl max-w-xl border-l-4 border-blue-600 pl-6 py-2 italic font-serif">
                  Luyện tập với các đề thi thực tế, nhận gợi ý từ AI Gemini và làm chủ kỹ năng nói của bạn.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SPEAKING_TESTS.map((test) => (
                  <button
                    key={test.id}
                    onClick={() => startTest(test)}
                    className="group bg-white border-2 border-slate-900 p-8 text-left transition-all hover:shadow-[8px_8px_0px_0px_rgba(30,41,59,1)] hover:-translate-x-1 hover:-translate-y-1"
                  >
                    <div className="text-[10px] uppercase font-bold text-slate-400 mb-2">Bộ đề thi</div>
                    <h3 className="text-2xl font-bold mb-4 group-hover:text-blue-600 transition-colors uppercase leading-tight">{test.title}</h3>
                    <div className="flex items-center gap-4 text-xs font-mono font-bold text-slate-500">
                      <span className="flex items-center gap-1"><TimerIcon className="w-3 h-3" /> 7 PHÚT</span>
                      <span className="flex items-center gap-1"><Mic className="w-3 h-3" /> 3 PHẦN</span>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 'intro' && selectedTest && (
            <motion.div 
              key="intro"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid grid-cols-12 gap-8"
            >
              <div className="col-span-12 md:col-span-4 space-y-6">
                 <Timer duration={60} autoStart label="Thời gian chuẩn bị Giới thiệu" />
                 <div className="bg-white border-2 border-slate-900 p-6 space-y-4">
                    <span className="inline-block px-2 py-0.5 bg-blue-600 text-white text-[10px] font-bold uppercase">Hướng dẫn</span>
                    <p className="text-sm font-medium italic leading-relaxed text-slate-600">
                      Sử dụng 1 phút đầu tiên để giới thiệu bản thân theo kịch bản có sẵn.
                    </p>
                 </div>
              </div>

              <div className="col-span-12 md:col-span-8 flex flex-col gap-6">
                <div className="bg-white border-2 border-slate-900 p-8 flex-1">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="w-1.5 h-6 bg-slate-900"></div>
                    <h3 className="text-xl font-bold uppercase tracking-tight">Phần 0: Thông tin cá nhân</h3>
                  </div>
                  
                  <div className="bg-slate-50 border border-slate-200 p-8 font-mono leading-relaxed text-slate-800 text-lg decoration-blue-600/30 underline underline-offset-8">
                    <p className="mb-4">- Good morning/afternoon. - My full name is ... - I was born on ...</p>
                    <p className="mb-4">- I am the student of the class ... - My student ID is ...</p>
                    <p className="mb-4">- The date of the test is .... (e.g. the 12th of December 2019).</p>
                    <p>- The place of test is at ....</p>
                  </div>
                  
                  {isBilingual && (
                    <div className="mt-6 bg-blue-50 border-l-4 border-blue-600 p-6 italic font-serif text-slate-600">
                      Chào buổi sáng/chiều. Tên đầy đủ của tôi là... Tôi sinh ngày... 
                      Tôi là sinh viên lớp... Mã số sinh viên của tôi là... 
                      Ngày thi là... Nơi thi là...
                    </div>
                  )}
                </div>
                <SuggestionBox taskType="intro" />
                <button 
                  onClick={nextStep}
                  className="w-full bg-slate-900 text-white py-4 font-bold uppercase tracking-widest text-sm shadow-[4px_4px_0px_0px_rgba(59,130,246,0.5)] hover:bg-slate-800 transition-all active:translate-y-1 active:shadow-none"
                >
                  Xác nhận & Sang Phần 1 →
                </button>
              </div>
            </motion.div>
          )}

          {step === 'task1' && selectedTest && (
            <motion.div 
              key="task1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid grid-cols-12 gap-8"
            >
              <div className="col-span-12 md:col-span-4 space-y-6">
                <Timer duration={60} autoStart label="Phần thi Phát âm" />
                <div className="bg-white border-2 border-slate-900 p-6">
                  <span className="inline-block px-2 py-0.5 bg-purple-600 text-white text-[10px] font-bold uppercase mb-3">Mục tiêu</span>
                  <p className="text-sm font-medium italic text-slate-600">
                    Sử dụng ngữ điệu phù hợp (↗ hoặc ↘) khi đọc to. Chú ý đến trọng âm câu và các âm không nhấn.
                  </p>
                </div>
              </div>

              <div className="col-span-12 md:col-span-8 flex flex-col gap-6">
                <div className="bg-white border-2 border-slate-900 p-8 flex-1">
                  <div className="flex items-center gap-2 mb-8">
                    <div className="w-1.5 h-6 bg-purple-600"></div>
                    <h3 className="text-xl font-bold uppercase tracking-tight">Phần 1: Đọc to các câu</h3>
                  </div>
                  
                  <div className="space-y-4">
                    {selectedTest.task1.map((item, idx) => (
                      <div key={idx} className="bg-slate-50 border-l-4 border-purple-300 p-5 flex items-center gap-6 group hover:border-purple-600 transition-colors">
                        <span className="font-mono text-2xl font-black text-slate-300 group-hover:text-purple-600">{idx + 1}</span>
                        <p className="text-xl font-bold tracking-tight text-slate-800">
                          {item.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                <SuggestionBox taskType="task1" />
                <button 
                  onClick={nextStep}
                  className="w-full bg-slate-900 text-white py-4 font-bold uppercase tracking-widest text-sm shadow-[4px_4px_0px_0px_rgba(168,85,247,0.5)] hover:bg-slate-800 transition-all"
                >
                  Tiếp tục Phần 2 →
                </button>
              </div>
            </motion.div>
          )}

          {(step === 'task2' || step === 'task3') && selectedTest && (
            <motion.div 
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid grid-cols-12 gap-8"
            >
              <div className="col-span-12 md:col-span-4 space-y-6">
                <Timer 
                  duration={step === 'task2' ? 120 : 180} 
                  autoStart 
                  label={step === 'task2' ? 'Chuẩn bị & Trình bày Tình huống' : 'Thảo luận Chủ đề'} 
                />
                
                <div className="bg-white border-2 border-slate-900 p-6 space-y-4">
                  <span className={`inline-block px-2 py-0.5 text-white text-[10px] font-bold uppercase ${
                    step === 'task2' ? 'bg-indigo-600' : 'bg-emerald-600'
                  }`}>Đề bài • Prompt</span>
                  <h2 className="text-2xl font-extrabold leading-tight tracking-tighter uppercase underline decoration-slate-900 underline-offset-8">
                    {step === 'task2' ? 'Tình huống thực tế' : 'Chủ đề thảo luận'}
                  </h2>
                  <p className="text-lg font-bold italic text-slate-700 leading-relaxed pt-2">
                    {step === 'task2' ? selectedTest.task2.situation : selectedTest.task3.topic}
                  </p>
                  {isBilingual && (
                    <div className="text-xs text-slate-500 bg-slate-50 p-4 border border-slate-200 italic font-serif">
                      {step === 'task2' ? selectedTest.task2.vietnameseContext : selectedTest.task3.vietnameseTopic}
                    </div>
                  )}
                </div>

                <button 
                  onClick={() => setIsRecording(!isRecording)}
                  className={`w-full py-4 border-2 border-slate-900 font-bold uppercase tracking-widest text-sm transition-all flex items-center justify-center gap-3 ${
                    isRecording 
                      ? 'bg-red-600 text-white animate-pulse' 
                      : 'bg-white text-slate-900 hover:bg-slate-50 shadow-[4px_4px_0px_0px_rgba(30,41,59,1)]'
                  }`}
                >
                  <Mic className="w-5 h-5" />
                  {isRecording ? 'Đang ghi âm...' : 'Bắt đầu ghi bài nói'}
                </button>
              </div>

              <div className="col-span-12 md:col-span-8 space-y-6 flex flex-col">
                <SuggestionBox taskType={step as 'task2' | 'task3'} />
                <button 
                  onClick={nextStep}
                  className={`w-full py-4 text-white font-bold uppercase tracking-widest text-sm shadow-[4px_4px_0px_0px_rgba(30,41,59,1)] transition-all ${
                    step === 'task2' ? 'bg-indigo-600' : 'bg-emerald-600'
                  }`}
                >
                  {step === 'task2' ? 'Hoàn thành Phần 2 & Sang Phần 3 →' : 'Kết thúc bài thi thử'}
                </button>
              </div>
            </motion.div>
          )}

          {step === 'result' && (
            <motion.div 
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-2xl mx-auto text-center space-y-12 py-12"
            >
              <div className="relative inline-block">
                <div className="absolute inset-0 bg-emerald-500 blur-3xl opacity-20 animate-pulse"></div>
                <div className="relative border-4 border-slate-900 bg-white p-12 shadow-[12px_12px_0px_0px_rgba(16,185,129,1)]">
                  <CheckCircle2 className="w-24 h-24 text-emerald-500 mx-auto mb-8" />
                  <h2 className="text-5xl font-black tracking-tighter uppercase mb-4 leading-none">Hoàn thành <br/>Luyện tập</h2>
                  <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Trạng thái: Đã hoàn tất bài thi thử</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <button 
                  onClick={() => setStep('landing')}
                  className="bg-white border-2 border-slate-900 py-6 font-bold uppercase tracking-widest text-sm shadow-[6px_6px_0px_0px_rgba(30,41,59,1)] hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[10px_10px_0px_0px_rgba(30,41,59,1)] transition-all active:translate-y-0 active:shadow-none"
                >
                  Quay về Danh sách đề
                </button>
                <button 
                  onClick={() => startTest(selectedTest!)}
                  className="bg-blue-600 text-white border-2 border-slate-900 py-6 font-bold uppercase tracking-widest text-sm shadow-[6px_6px_0px_0px_rgba(30,41,59,1)] hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[10px_10px_0px_0px_rgba(30,41,59,1)] transition-all active:translate-y-0 active:shadow-none"
                >
                  Luyện tập lại đề này
                </button>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Footer Branding */}
      <footer className="h-16 bg-white border-t-2 border-slate-900 px-8 flex items-center justify-between shadow-lg relative z-50 mt-auto">
        <div className="flex gap-4 items-center">
          <div className="flex gap-1 items-end h-4">
             {[...Array(10)].map((_, i) => (
               <div 
                 key={i} 
                 className={`w-1 bg-blue-400`} 
                 style={{ height: `${Math.sin(i * 0.5) * 50 + 50}%` }}
               />
             ))}
          </div>
          <span className="text-[10px] font-mono uppercase font-black text-slate-500 tracking-tighter">Hệ thống phân tích AI đang hoạt động</span>
        </div>
        <div className="flex gap-4">
          <span className="text-[10px] uppercase font-bold text-slate-400">Preparation Lab EN23</span>
        </div>
      </footer>
    </div>
  );
}

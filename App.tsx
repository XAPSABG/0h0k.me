
import React from 'react';
import Button from './components/Button';

const logoUrl = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzUwIiBoZWlnaHQ9IjkwIiB2aWV3Qm94PSIwIDAgMzUwIDkwIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0ibG9nby1ncmFkaWVudCIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMzMzMzRkYiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNGRjMzMzMiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48dGV4dCB4PSI1MCUiIHk9IjUwJSIgZHk9IjAuMzVlbSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9IkFyaWFsLCBIZWx2ZXRpY2EsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iODAiIGZvbnQtd2VpZ2h0PSI5MDAiIGZpbGw9IiMxYTFhMWEiIHN0cm9rZT0idXJsKCNsb2dvLWdyYWRpZW50KSIgc3Ryb2tlLXdpZHRoPSIyLjUiIHBhaW50LW9yZGVyPSJzdHJva2UiIGxldHRlci1zcGFjaW5nPSIyIj5PSE9LPC90ZXh0Pjwvc3ZnPg==';

const App: React.FC = () => {
  return (
    <div className="bg-black min-h-screen flex flex-col items-center justify-center text-white p-4 font-sans overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm"></div>
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'radial-gradient(#444 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      ></div>
      
      <main className="z-10 flex flex-col items-center text-center">
        <img 
          src={logoUrl} 
          alt="0h0k.me logo" 
          className="w-4/5 max-w-md mb-12 animate-fade-in-down"
        />
        
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 animate-fade-in-up">
          <Button onClick={() => alert('GTA 6 Countdown clicked!')}>
            GTA 6 Countdown
          </Button>
          <Button onClick={() => alert('Chelsea clicked!')}>
            Chelsea
          </Button>
          <Button onClick={() => alert('Weather clicked!')}>
            Weather
          </Button>
        </div>
      </main>

      <style>{`
        @keyframes fade-in-down {
          0% {
            opacity: 0;
            transform: translateY(-20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fade-in-up {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-down {
          animation: fade-in-down 0.8s ease-out forwards;
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out 0.4s forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
};

export default App;

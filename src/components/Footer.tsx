import { Phone, MapPin, Mail, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-warm-accent text-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 items-start">
          <div className="space-y-6">
            <h3 className="text-4xl font-serif font-bold">헵시바 선교회</h3>
            <p className="text-white/80 text-base leading-relaxed max-w-xs font-medium">
              하나님의 기쁨이 되는 선교회입니다. 
              교회를 세워가며 복음을 전하고 사랑을 실천하며 영혼들을 그리스도께 인도합니다.
            </p>
            <div className="flex items-center gap-2 text-white/50 text-xs">
              <Heart className="w-4 h-4 fill-current" />
              <span>Hephzibah Mission</span>
            </div>
          </div>

          <div className="space-y-8">
            <h4 className="text-lg font-serif font-bold uppercase tracking-widest text-white/50">연락처 및 주소</h4>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-white/50 uppercase tracking-wider mb-1">전화번호</p>
                  <p className="text-base font-medium">010-3264-8413</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-white/50 uppercase tracking-wider mb-1">이메일</p>
                  <p className="text-base font-medium">samuel_koo@hanmail.net</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <h4 className="text-lg font-serif font-bold uppercase tracking-widest text-white/50">오시는 길</h4>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-white/50 uppercase tracking-wider mb-1">주소</p>
                <p className="text-base font-medium leading-relaxed">
                  인천광역시 계양구 봉오대로 744번길 7<br />1동 805호
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-white/10 text-center text-white/30 text-xs">
          <p>2026. Hephzibah Mission.</p>
        </div>
      </div>
    </footer>
  );
}

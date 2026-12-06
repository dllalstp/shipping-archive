import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Ship,
  Search,
  Plus,
  Calendar,
  FileText,
  TrendingUp,
  TrendingDown,
  ShieldAlert,
  Cpu,
  Anchor,
  Globe,
  X,
  Trash2,
  BookOpen,
  Tag,
  CheckCircle2,
  ArrowUpRight,
  Layers,
  Filter,
  Download,
  Upload,
  RefreshCw,
  Copy,
  ClipboardPaste,
  Smartphone
} from 'lucide-react';

// 초기 샘플 리포트 데이터 (오늘 나눈 심층 분석 및 KOBC/KR/지정학 리스크 반영)
const INITIAL_REPORTS = [
  {
    id: 'rep-2026-1206',
    title: '2026년 12월 06일 해운업계 동향 분석 레포트',
    subtitle: '컨테이너 1,500만 TEU 수주잔고와 선종별 운임 디커플링 및 주요 선사 AI 전환 현황',
    date: '2026. 12. 06',
    seriesNo: 'VOL. 26-49',
    category: '시황/운임',
    sources: ['KOBC (한국해양진흥공사)', 'Alphaliner', 'Kpler', '주요 선사 공시'],
    kpis: [
      { label: '컨테이너 수주잔고', value: '1,500만 TEU', trend: 'up' },
      { label: '27년 컨테이너 운임 전망', value: '하락 전환 (-30%)', trend: 'down' },
      { label: 'VLCC 유조선 시황', value: '2028년까지 강세', trend: 'up' }
    ],
    summary:
      '호르무즈 해협 봉쇄 여파가 2027년 상반기 중 진정 국면에 접어들 경우, 컨테이너선은 역대급 신조선 공급(1,500만 TEU)과 우회 항로 해소가 맞물려 급격한 운임 하락이 예상되는 반면, 유조선(VLCC)은 신조선 부족과 그림자 선단 배제, 원유 재고 재비축 수요로 2028년까지 고운임 기조가 유지될 전망입니다.',
    sections: [
      {
        heading: '1. 세계 컨테이너 수주잔고 1,500만 TEU와 운임 디커플링',
        bullets: [
          '수주잔고 규모: 전 세계 운항 컨테이너 선복량(약 3,000만~3,300만 TEU)의 45~50%에 달하는 1,500만 TEU가 조선소 인도 대기 중으로, 해운업계의 잠재적 공급 과잉 압력으로 작용.',
          '컨테이너 vs 유조선 전망 엇갈림: 알파라이너는 호르무즈 사태 진정(2027년 1분기 말~상반기 예상) 시 희망봉 우회 선복(10~15%) 방출로 컨테이너 운임 급락을 예측한 반면, 케이플러는 유조선 신조선 부족과 사후 비축유(Restocking) 수요로 2028년까지 강세를 전망.',
          '정기선 수에즈 복귀 시차: 주간 정시 운항(Weekly Service) 배차 간격 재조정, 항만 선석(Berth) 및 내륙 물류 예약 변경, 얼라이언스 합의 및 전쟁위험보험료 인하 절차로 실제 복귀까지 최소 2~4개월 소요.'
        ]
      },
      {
        heading: '2. 그림자 선단(Shadow Fleet) 확산과 국내 해운업계 영향',
        bullets: [
          '구조적 특징: 서방 제재를 피해 러시아·이란·베네수엘라 원유를 운송하는 15~20년 이상 노후 무보험 유조선 집단(전 세계 유조선의 10~15% 이탈)으로, 합법적 화이트 선단 공급을 축소시킴.',
          '국내 업계 리스크 및 수혜: 울산·여수 출항 석유제품의 공해상 환적 논란(2026.10) 이후 화주·선박 실질 소유주 실사 부담이 가중되었으며, 한반도 인근 무보험 다크 선박(AIS 차단) 충돌 위험 상존. 반면 팬오션·SK해운 등 합법 탱커 선사는 고운임 반사이익 확보.'
        ]
      },
      {
        heading: '3. 선사·항만 수직계열화 및 수출입 오퍼레이션 AI 전환',
        bullets: [
          '터미널 수직계열화: HMM(타코마 WUT 투자), MSC(TiL), Maersk(APM Terminals), CMA CGM 등은 우선 접안권(정시성 확보)과 불황기 하역 수익 방어를 위해 항만 터미널 직접 운영 확대.',
          '수출입 팀 리스크와 AI 대응: 컷오프(Doc/Cargo Closing) 압박, 호르무즈 봉쇄에 따른 132척 고립 및 대체 환적항 병목, 위장 위험물(DG) 적발을 위해 NLP 키워드 스크리닝 및 사내 AI 에이전트(CMA CGM MAIA, ONE QUAVEO, HMM 컴패스 등) 도입 가속화.'
        ]
      }
    ]
  },
  {
    id: 'rep-2026-1129',
    title: '2026년 11월 4주차 주간 해운·지정학 리스크 브리핑',
    subtitle: 'KOBC 주간 통합 시황, KR 탈탄소·AI 기술 동향 및 중동·홍해 항로 리스크 점검',
    date: '2026. 11. 29',
    seriesNo: 'VOL. 26-48',
    category: '지정학/통상 리스크',
    sources: ['KOBC (한국해양진흥공사)', 'KR (한국선급)', '코리아쉬핑가제트'],
    kpis: [
      { label: '운항 지연 증발 선복', value: '170만 TEU (5%)', trend: 'down' },
      { label: '말라카 해협 해상절도', value: '108건 (19년 최다)', trend: 'up' },
      { label: 'IMO 환경규제 대응', value: 'CII·CBAM 강화', trend: 'neutral' }
    ],
    summary:
      '이란·호르무즈 해협의 군사적 긴장과 홍해 우회 운항 장기화로 글로벌 컨테이너 선복의 약 5%(170만 TEU)가 바다 위에 묶여 결항(Blank Sailing)과 강제 롤오버가 빈번해지고 있습니다. 한국선급(KR) 및 해양진흥공사는 지정학적 위기와 탄소 규제에 대응한 선대 개편 및 AI 기반 예지보전(CBM) 고도화를 강조하고 있습니다.',
    sections: [
      {
        heading: '1. KOBC 주간 해운시황 및 항만 적체 동향',
        bullets: [
          '글로벌 정시성 저하: 희망봉 우회 및 페르시아만 인근 선박 우회로 콜롬보, 싱가포르, 인도 서안 항만의 환적 적체가 심화되며 피더선 연결 지연(Missed Connection) 속출.',
          '건화물(벌크) 및 탱커 시황: 계절적 원자재 물동량과 중동 원유 조달선 다변화(미주·서아프리카 장거리 톤마일 증가)로 대형 유조선 및 케이프사이즈 벌크선 운임 지지.'
        ]
      },
      {
        heading: '2. KR(한국선급) 및 해사 기술·규제 동향',
        bullets: [
          'AI 상태기반 유지보수(CBM) 확산: 팬오션, 장금상선 등 국내 주요 선사는 KR과 협력해 선박 엔진·설비 고장을 사전 예측하는 AI 관제 시스템을 확대 적용 중.',
          '친환경 연료 전환 및 탄소 규제: EU 탄소국경조정제도(CBAM) 본격 시행 및 IMO CII 등급 관리 압박에 따라 친환경 이중연료(DF) 선박 발주 및 경제운항(Slow Steaming) 최적화 필수화.'
        ]
      },
      {
        heading: '3. 지정학·해상 보안 리스크 체크리스트',
        bullets: [
          '말라카·싱가포르 해협 보안 위협: 아시아 해적퇴치협정(ReCAAP) 집계 기준 해상 절도·강도 사건이 108건으로 급증하며 대형 컨테이너선까지 표적이 되어 입항 후 봉인(Seal) 검수 및 클레임 관리 중요성 부각.',
          '대러·대이란 2차 제재 컴플라이언스: 중고선 매각 시 최종 매수자 실사 의무 강화 및 이중용도 품목 적하목록(Manifest) 사전 필터링 체계 구축 권고.'
        ]
      }
    ]
  },
  {
    id: 'rep-2026-1122',
    title: '글로벌 선사의 수출입 오퍼레이션 AI 전환(AX) 심층 분석',
    subtitle: 'CMA CGM, ONE, Maersk, HMM, 현대글로비스, 팬오션 현업 적용 사례 및 중소 선사 전략',
    date: '2026. 11. 22',
    seriesNo: 'SPECIAL ISSUE',
    category: '선사/AI전략',
    sources: ['글로벌 선사 DX 리포트', '코리아쉬핑가제트', '해운물류 IT 동향'],
    kpis: [
      { label: '서류 입력 시간 단축', value: '최대 80% 절감', trend: 'up' },
      { label: '위장 위험물 적발 벌금', value: '대당 $15,000~30,000', trend: 'neutral' },
      { label: 'AI 도입 핵심 축', value: '시간관리 & 리스크통제', trend: 'up' }
    ],
    summary:
      '선사 및 포워딩 수출입 팀의 경쟁력은 반복 서류 처리 시간 단축(시간 관리)과 돌발 지연·위험물 오신고 차단(리스크 컨트롤)에서 결정됩니다. CMA CGM과 ONE이 사내 AI 에이전트와 음성 AI까지 현업에 전면 배치한 가운데, 중견·중소 선사 및 포워더는 상용 AI-OCR과 이메일 트리아지 SaaS를 조립해 대형사 수준의 밀착 케어를 구현할 수 있습니다.',
    sections: [
      {
        heading: '1. 글로벌 및 국내 주요 선사·물류사 AI 도입 현황',
        bullets: [
          'CMA CGM: Mistral AI 기반 사내 어시스턴트 MAIA와 Smart Pricing(실시간 맞춤형 운임 산출)을 영업에 적용하고, AI 보이스 에이전트를 20개국 이상에 도입해 트럭·화주 반출입 전화 응대를 자동화.',
          'ONE (Ocean Network Express): 베트남 AI 합작사 QUAVEO(2026.1 설립)를 통해 항만 혼잡 시 배선·환적 최적화 시뮬레이션 및 B/L·정산 백오피스 AI 에이전트 개발.',
          'HMM & 현대글로비스: HMM은 17개 언어 지원 화주용 생성형 AI 챗봇 및 사내 시스템(컴패스) 효율화를 추진 중이며, 현대글로비스는 복합운송 수요 예측과 공장~통관 전 구간 AI 가시성 내재화.',
          '팬오션 & 중견 컨테이너 선사: 팬오션은 플릿 오퍼레이션 시스템 기반 벌크·탱커 최적 항로 및 용선 시황 분석에 집중하며, 장금상선은 해외 법인 전용 수출입 AI 앱 개발 추진.'
        ]
      },
      {
        heading: '2. 현행 선사 AI의 구조적 한계점',
        bullets: [
          '운항 편중 현상: 국내 선사의 AI 투자가 선박 연료 절감·자율운항에 집중되어, 정작 수출입 팀의 롤오버 우선순위 결정, 체화료(Demurrage) 협상, B/L 오기재 검수는 수작업 비중이 높음.',
          '동적 재스케줄링 AI 부재: 호르무즈 봉쇄 같은 대규모 항로 마비 시 수천 개 컨테이너의 환적 경로를 실시간 재배치하는 의사결정 AI는 극소수 선사에만 국한.'
        ]
      },
      {
        heading: '3. 중견·중소 선사 및 포워더를 위한 실전 AI 조립 로드맵',
        bullets: [
          '비정형 무역서류 AI-OCR 및 이메일 트리아지: 화주별 양식이 다른 CI·PL·S/R을 자동 인식해 ERP에 입력하고, 수신 메일을 긴급도(B/L 수정 vs 단순 스케줄 문의)별로 자동 분류·초안 생성.',
          '선제적 리스크 경보 워크플로우: B/L과 적하목록 교차 검증 AI로 오타 벌금을 차단하고, AIS 선박 지연 및 프리타임(Free Time) 만료 48시간 전 자동 알림으로 화주 신뢰도 제고.'
        ]
      }
    ]
  }
];

const CATEGORIES = ['전체', '시황/운임', '선사/AI전략', '지정학/통상 리스크'];

const STORAGE_KEY = 'shipping_insight_archive_v1';

export default function App() {
  // 로컬 스토리지에서 리포트 목록 불러오기
  const [reports, setReports] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Failed to load reports from localStorage:', e);
    }
    return INITIAL_REPORTS;
  });

  const [selectedCategory, setSelectedCategory] = useState('전체');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeReport, setActiveReport] = useState(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isSyncModalOpen, setIsSyncModalOpen] = useState(false);
  const [syncMode, setSyncMode] = useState('merge'); // 'merge' | 'overwrite'
  const [clipboardSyncText, setClipboardSyncText] = useState('');
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const fileInputRef = useRef(null);

  // 새 리포트 작성 폼 상태
  const [newTitle, setNewTitle] = useState('');
  const [newSubtitle, setNewSubtitle] = useState('');
  const [newDate, setNewDate] = useState(() => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}. ${mm}. ${dd}`;
  });
  const [newSeriesNo, setNewSeriesNo] = useState('VOL. 26-50');
  const [newCategory, setNewCategory] = useState('시황/운임');
  const [newSources, setNewSources] = useState('KOBC (한국해양진흥공사), KR (한국선급), 코리아쉬핑가제트');
  const [newKpiLabel1, setNewKpiLabel1] = useState('SCFI 주간 지수');
  const [newKpiVal1, setNewKpiVal1] = useState('');
  const [newKpiLabel2, setNewKpiLabel2] = useState('핵심 리스크/이슈');
  const [newKpiVal2, setNewKpiVal2] = useState('');
  const [newSummary, setNewSummary] = useState('');
  const [newBody, setNewBody] = useState('');

  // 리포트 변경 시 로컬 스토리지 동기화
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
    } catch (e) {
      console.error('Failed to save reports to localStorage:', e);
    }
  }, [reports]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 3200);
  };

  // 1. 전체 데이터 JSON 파일 다운로드 (백업 내보내기)
  const handleExportJsonFile = () => {
    try {
      const now = new Date();
      const yyyy = now.getFullYear();
      const mm = String(now.getMonth() + 1).padStart(2, '0');
      const dd = String(now.getDate()).padStart(2, '0');
      const filename = `maritime_insight_backup_${yyyy}${mm}${dd}.json`;

      const payload = {
        app: 'MARITIME_INSIGHT_ARCHIVE',
        version: 1,
        exportedAt: now.toISOString(),
        reports
      };

      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      showToast(`전체 리포트(${reports.length}건)가 ${filename} 파일로 저장되었습니다.`);
    } catch (err) {
      console.error('Export failed:', err);
      showToast('백업 파일 생성 중 오류가 발생했습니다.');
    }
  };

  // 공통 데이터 병합/덮어쓰기 처리 함수
  const applyImportedReports = (rawParsed) => {
    const incomingList = Array.isArray(rawParsed)
      ? rawParsed
      : rawParsed && Array.isArray(rawParsed.reports)
      ? rawParsed.reports
      : rawParsed && rawParsed.id && rawParsed.title
      ? [rawParsed]
      : null;

    if (!incomingList || incomingList.length === 0) {
      showToast('올바른 리포트 백업 형식이 아닙니다.');
      return false;
    }

    // 필수 필드 검증
    const validReports = incomingList.filter(
      (item) => item && typeof item.title === 'string' && typeof item.summary === 'string'
    );

    if (validReports.length === 0) {
      showToast('유효한 리포트 데이터를 찾을 수 없습니다.');
      return false;
    }

    if (syncMode === 'overwrite') {
      setReports(validReports);
      showToast(`총 ${validReports.length}건의 리포트로 전체 덮어쓰기 동기화 완료!`);
    } else {
      // 스마트 병합: ID 또는 제목 기준으로 중복 제거 후 신규 리포트 추가
      setReports((prev) => {
        const existingIds = new Set(prev.map((r) => r.id));
        const existingTitles = new Set(prev.map((r) => r.title.trim()));
        const newItems = validReports.filter(
          (item) => !existingIds.has(item.id) && !existingTitles.has(item.title.trim())
        );
        const updated = [...newItems, ...prev];
        showToast(
          newItems.length > 0
            ? `신규 리포트 ${newItems.length}건이 병합되었습니다. (총 ${updated.length}건)`
            : '이미 모든 리포트가 최신 상태로 동기화되어 있습니다.'
        );
        return updated;
      });
    }
    return true;
  };

  // 2. JSON 파일 업로드로 동기화
  const handleFileImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        const success = applyImportedReports(parsed);
        if (success) {
          setIsSyncModalOpen(false);
        }
      } catch (err) {
        console.error('JSON parse error:', err);
        showToast('JSON 파일을 읽는 데 실패했습니다. 파일 형식을 확인해주세요.');
      } finally {
        e.target.value = '';
      }
    };
    reader.readAsText(file);
  };

  // 3. 클립보드(카톡 전달용) 전체 백업 코드 복사
  const handleCopyAllToClipboard = async () => {
    try {
      const payload = JSON.stringify({
        app: 'MARITIME_INSIGHT_ARCHIVE',
        exportedAt: new Date().toISOString(),
        reports
      });
      await navigator.clipboard.writeText(payload);
      showToast('전체 백업 코드가 클립보드에 복사되었습니다. 카카오톡에 붙여넣어 전송하세요!');
    } catch (err) {
      showToast('클립보드 복사에 실패했습니다. 파일 백업을 이용해 주세요.');
    }
  };

  // 4. 단일 리포트 공유 코드 복사 (상세 모달에서 사용)
  const handleCopySingleReport = async (report) => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(report));
      showToast(`'${report.title}' 공유 코드가 복사되었습니다. 모바일에서 붙여넣기 하세요!`);
    } catch (err) {
      showToast('리포트 코드 복사에 실패했습니다.');
    }
  };

  // 5. 클립보드 텍스트 붙여넣기 동기화 실행
  const handleClipboardTextSync = () => {
    if (!clipboardSyncText.trim()) {
      showToast('동기화할 백업 코드를 붙여넣어 주세요.');
      return;
    }
    try {
      const parsed = JSON.parse(clipboardSyncText.trim());
      const success = applyImportedReports(parsed);
      if (success) {
        setClipboardSyncText('');
        setIsSyncModalOpen(false);
      }
    } catch (err) {
      showToast('코드 형식이 올바르지 않습니다. 복사한 전체 텍스트를 그대로 붙여넣어 주세요.');
    }
  };

  // 필터링 및 검색된 리포트 목록
  const filteredReports = useMemo(() => {
    return reports.filter((rep) => {
      const matchesCategory = selectedCategory === '전체' || rep.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      if (!q) return matchesCategory;

      const inTitle = rep.title.toLowerCase().includes(q);
      const inSubtitle = (rep.subtitle || '').toLowerCase().includes(q);
      const inSummary = rep.summary.toLowerCase().includes(q);
      const inSources = (rep.sources || []).some((s) => s.toLowerCase().includes(q));
      const inSections = (rep.sections || []).some(
        (sec) =>
          sec.heading.toLowerCase().includes(q) ||
          sec.bullets.some((b) => b.toLowerCase().includes(q))
      );

      return matchesCategory && (inTitle || inSubtitle || inSummary || inSources || inSections);
    });
  }, [reports, selectedCategory, searchQuery]);

  // 카테고리별 카운트
  const categoryCounts = useMemo(() => {
    const counts = { 전체: reports.length };
    CATEGORIES.slice(1).forEach((cat) => {
      counts[cat] = reports.filter((r) => r.category === cat).length;
    });
    return counts;
  }, [reports]);

  // 본문 텍스트/마크다운을 섹션 구조로 파싱하는 헬퍼
  const parseBodyToSections = (rawText) => {
    const lines = rawText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    if (lines.length === 0) {
      return [
        {
          heading: '주요 동향 및 분석 내용',
          bullets: ['작성된 상세 본문 내용이 없습니다.']
        }
      ];
    }

    const sections = [];
    let currentSection = { heading: '1. 핵심 분석 요약', bullets: [] };

    lines.forEach((line) => {
      // #, ##, ### 또는 숫자로 시작하는 제목 라인 감지
      if (/^(#{1,3}\s+|\d+\.\s+|\[.+\])/.test(line)) {
        if (currentSection.bullets.length > 0) {
          sections.push(currentSection);
        }
        const cleanHeading = line.replace(/^#{1,3}\s+/, '');
        currentSection = { heading: cleanHeading, bullets: [] };
      } else {
        const cleanBullet = line.replace(/^[-*•]\s+/, '');
        currentSection.bullets.push(cleanBullet);
      }
    });

    if (currentSection.bullets.length > 0 || sections.length === 0) {
      if (currentSection.bullets.length === 0) {
        currentSection.bullets.push(currentSection.heading);
      }
      sections.push(currentSection);
    }

    return sections;
  };

  // 새 리포트 저장 핸들러
  const handleCreateReport = (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newSummary.trim()) {
      showToast('리포트 제목과 핵심 요약은 필수 입력 항목입니다.');
      return;
    }

    const kpis = [];
    if (newKpiVal1.trim()) {
      kpis.push({ label: newKpiLabel1.trim() || '주요 지표 1', value: newKpiVal1.trim(), trend: 'up' });
    }
    if (newKpiVal2.trim()) {
      kpis.push({ label: newKpiLabel2.trim() || '주요 지표 2', value: newKpiVal2.trim(), trend: 'neutral' });
    }

    const parsedSources = newSources
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const created = {
      id: `rep-${Date.now()}`,
      title: newTitle.trim(),
      subtitle: newSubtitle.trim() || '주간 해운 시황 및 산업 동향 심층 리서치 브리핑',
      date: newDate.trim() || '2026. 12. 13',
      seriesNo: newSeriesNo.trim() || 'WEEKLY BRIEF',
      category: newCategory,
      sources: parsedSources.length > 0 ? parsedSources : ['KOBC', 'KR', '자체 리서치'],
      kpis,
      summary: newSummary.trim(),
      sections: parseBodyToSections(newBody)
    };

    setReports((prev) => [created, ...prev]);
    setIsCreateModalOpen(false);
    setActiveReport(created);
    showToast('새 리포트가 아카이브에 저장되었습니다.');

    // 입력 폼 초기화
    setNewTitle('');
    setNewSubtitle('');
    setNewKpiVal1('');
    setNewKpiVal2('');
    setNewSummary('');
    setNewBody('');
  };

  // 리포트 삭제 핸들러
  const handleDeleteReport = (id) => {
    setReports((prev) => prev.filter((r) => r.id !== id));
    if (activeReport && activeReport.id === id) {
      setActiveReport(null);
    }
    setDeleteConfirmId(null);
    showToast('리포트가 아카이브에서 삭제되었습니다.');
  };

  // 샘플 데이터 초기화 핸들러
  const handleResetSamples = () => {
    setReports(INITIAL_REPORTS);
    setSelectedCategory('전체');
    setSearchQuery('');
    showToast('기본 샘플 리포트 3건으로 초기화되었습니다.');
  };

  // 카테고리 배지 스타일
  const getCategoryBadgeStyle = (category) => {
    switch (category) {
      case '시황/운임':
        return 'bg-[#EBF3FA] text-[#1E4E79] border-[#BBD6EE]';
      case '선사/AI전략':
        return 'bg-emerald-50 text-emerald-800 border-emerald-200';
      case '지정학/통상 리스크':
        return 'bg-amber-50 text-amber-800 border-amber-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case '시황/운임':
        return <TrendingUp className="w-3.5 h-3.5" />;
      case '선사/AI전략':
        return <Cpu className="w-3.5 h-3.5" />;
      case '지정학/통상 리스크':
        return <ShieldAlert className="w-3.5 h-3.5" />;
      default:
        return <FileText className="w-3.5 h-3.5" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F7FA] text-slate-800 flex flex-col font-sans">
      {/* 알림 토스트 */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-[#0F2942] text-white px-4 py-3 rounded-lg shadow-xl border border-[#1E4E79] text-sm font-medium animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 상단 기관형 리서치 헤더 (KITA & KOBC 감성) */}
      <header className="bg-[#0F2942] text-white border-b-4 border-[#1E4E79] shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wider uppercase text-sky-300">
                <span className="inline-flex items-center gap-1.5 bg-[#1E4E79]/70 border border-sky-400/30 px-2.5 py-1 rounded">
                  <Anchor className="w-3.5 h-3.5" />
                  WEEKLY RESEARCH PORTFOLIO
                </span>
                <span className="text-slate-300">KOBC · KR · KITA INSIGHT</span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white flex items-center gap-3">
                <Ship className="w-8 h-8 text-sky-400 shrink-0 hidden sm:block" />
                MARITIME &amp; TRADE INSIGHT ARCHIVE
              </h1>

              <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
                한국해양진흥공사(KOBC), 한국선급(KR), 주요 해운 전문지 및 지정학·통상 리스크 분석 리포트 아카이브.
                매주 축적되는 해운 시황 데이터와 선사 AI 전환(AX) 인사이트를 기록합니다.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                onClick={handleExportJsonFile}
                title="전체 리포트를 JSON 파일로 백업"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 active:bg-white/25 text-white font-semibold px-4 py-3 rounded-lg border border-white/20 transition-all cursor-pointer text-sm"
              >
                <Download className="w-4 h-4 text-sky-300" />
                <span>데이터 백업 (내보내기)</span>
              </button>

              <button
                onClick={() => setIsSyncModalOpen(true)}
                title="PC-모바일 간 리포트 동기화"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 active:bg-white/25 text-white font-semibold px-4 py-3 rounded-lg border border-white/20 transition-all cursor-pointer text-sm"
              >
                <RefreshCw className="w-4 h-4 text-emerald-300" />
                <span>데이터 동기화 (불러오기)</span>
              </button>

              <button
                onClick={() => setIsCreateModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 bg-[#1E4E79] hover:bg-[#286399] active:bg-[#163B5C] text-white font-semibold px-5 py-3 rounded-lg border border-sky-400/30 shadow-sm transition-all cursor-pointer text-sm sm:text-base"
              >
                <Plus className="w-5 h-5 text-sky-300" />
                <span>새 리포트 등록</span>
              </button>
            </div>
          </div>

          {/* 상단 아카이브 핵심 지표 요약 바 */}
          <div className="mt-6 pt-5 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            <div className="bg-white/5 border border-white/10 rounded-lg px-4 py-3">
              <div className="text-xs text-slate-300 font-medium">누적 아카이브 리포트</div>
              <div className="text-xl sm:text-2xl font-bold text-white mt-0.5">{reports.length}건</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-lg px-4 py-3">
              <div className="text-xs text-slate-300 font-medium">주요 트래킹 기관</div>
              <div className="text-sm sm:text-base font-bold text-sky-300 mt-1">KOBC · KR · KITA</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-lg px-4 py-3">
              <div className="text-xs text-slate-300 font-medium">주간 리서치 루틴</div>
              <div className="text-sm sm:text-base font-bold text-white mt-1">매주 금 수집 · 토 발간</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-lg px-4 py-3">
              <div className="text-xs text-slate-300 font-medium">최근 업데이트</div>
              <div className="text-sm sm:text-base font-bold text-emerald-300 mt-1">
                {reports[0]?.date || '2026. 12. 06'}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 메인 콘텐츠 영역 */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* 필터 및 키워드 검색 바 */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 sm:p-5 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* 카테고리 탭 */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-1 hidden sm:inline-flex items-center gap-1">
                <Filter className="w-3.5 h-3.5" />
                분류
              </span>
              {CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 border ${
                      isActive
                        ? 'bg-[#0F2942] text-white border-[#0F2942] shadow-sm'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-[#0F2942]'
                    }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`text-xs px-1.5 py-0.5 rounded-full ${
                        isActive ? 'bg-[#1E4E79] text-sky-200' : 'bg-slate-200/80 text-slate-600'
                      }`}
                    >
                      {categoryCounts[cat] || 0}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* 키워드 검색 입력창 */}
            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="키워드 검색 (예: 호르무즈, TEU, HMM, AI)"
                className="w-full pl-10 pr-9 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-[#1E4E79] focus:ring-2 focus:ring-[#1E4E79]/15 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  aria-label="검색어 지우기"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* 결과 안내 및 초기화 옵션 */}
        <div className="flex items-center justify-between mb-4 px-1">
          <div className="text-sm text-slate-600 font-medium">
            총 <span className="font-bold text-[#0F2942]">{filteredReports.length}건</span>의 분석 리포트가 조회되었습니다.
          </div>
          {reports.length !== INITIAL_REPORTS.length && (
            <button
              onClick={handleResetSamples}
              className="text-xs text-slate-500 hover:text-[#1E4E79] underline cursor-pointer"
            >
              기본 샘플 데이터 복원
            </button>
          )}
        </div>

        {/* 리포트 카드 그리드 */}
        {filteredReports.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-12 text-center shadow-sm">
            <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-800 mb-1">일치하는 리포트가 없습니다</h3>
            <p className="text-sm text-slate-500 mb-4">
              다른 검색어를 입력하거나 카테고리 필터를 초기화해 보세요.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('전체');
                setSearchQuery('');
              }}
              className="px-4 py-2 bg-[#0F2942] text-white text-sm font-semibold rounded-lg hover:bg-[#1E4E79] transition-colors cursor-pointer"
            >
              전체 리포트 보기
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReports.map((report) => (
              <article
                key={report.id}
                onClick={() => setActiveReport(report)}
                className="group bg-white rounded-xl border border-slate-200 hover:border-[#1E4E79] shadow-sm hover:shadow-lg transition-all duration-200 flex flex-col justify-between overflow-hidden cursor-pointer"
              >
                {/* 카드 상단 네이비 악센트 바 */}
                <div>
                  <div className="h-1.5 w-full bg-gradient-to-r from-[#0F2942] to-[#1E4E79] group-hover:from-[#1E4E79] group-hover:to-sky-500 transition-all" />

                  <div className="p-5 sm:p-6">
                    {/* 메타 상단: 카테고리 배지 & 발행일 */}
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-md border ${getCategoryBadgeStyle(
                          report.category
                        )}`}
                      >
                        {getCategoryIcon(report.category)}
                        {report.category}
                      </span>

                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        <span>{report.date}</span>
                      </div>
                    </div>

                    {/* 시리즈 번호 & 제목 */}
                    <div className="text-[11px] font-bold tracking-wider text-[#1E4E79] uppercase mb-1">
                      {report.seriesNo}
                    </div>
                    <h2 className="text-lg font-extrabold text-[#0F2942] group-hover:text-[#1E4E79] leading-snug mb-2 transition-colors line-clamp-2">
                      {report.title}
                    </h2>
                    {report.subtitle && (
                      <p className="text-xs font-medium text-slate-500 mb-3 line-clamp-1">
                        {report.subtitle}
                      </p>
                    )}

                    {/* 핵심 요약 텍스트 */}
                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-3 mb-4">
                      {report.summary}
                    </p>

                    {/* KPI 요약 배지 */}
                    {report.kpis && report.kpis.length > 0 && (
                      <div className="space-y-1.5 mb-4 pt-3 border-t border-slate-100">
                        {report.kpis.slice(0, 3).map((kpi, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between text-xs bg-[#F8FAFC] border border-slate-200/80 rounded px-2.5 py-1.5"
                          >
                            <span className="text-slate-500 font-medium">{kpi.label}</span>
                            <span className="font-bold text-[#0F2942] flex items-center gap-1">
                              {kpi.trend === 'up' && <TrendingUp className="w-3 h-3 text-emerald-600" />}
                              {kpi.trend === 'down' && <TrendingDown className="w-3 h-3 text-rose-600" />}
                              {kpi.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* 카드 하단 출처 태그 및 상세보기 버튼 */}
                <div className="px-5 sm:px-6 py-3.5 bg-[#F8FAFC] border-t border-slate-100 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1 overflow-hidden">
                    {(report.sources || []).slice(0, 2).map((src, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] font-medium text-slate-500 bg-white border border-slate-200 px-2 py-0.5 rounded truncate max-w-[120px]"
                      >
                        {src}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1E4E79] group-hover:translate-x-0.5 transition-transform shrink-0">
                    리포트 열람
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      {/* 푸터 */}
      <footer className="bg-white border-t border-slate-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2 font-semibold text-[#0F2942]">
            <Ship className="w-4 h-4 text-[#1E4E79]" />
            <span>MARITIME &amp; TRADE INSIGHT ARCHIVE</span>
          </div>
          <div>
            데이터 출처: 한국해양진흥공사(KOBC), 한국선급(KR), 한국무역협회(KITA) 및 해운 전문지 리서치 아카이브
          </div>
        </div>
      </footer>

      {/* ===================================================================== */}
      {/* 1. 리포트 상세 뷰 모달 (KITA Trade Brief 스타일 전문 문서 레이아웃) */}
      {/* ===================================================================== */}
      {activeReport && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          onClick={() => setActiveReport(null)}
        >
          <div
            className="bg-white w-full max-w-4xl rounded-xl shadow-2xl border border-slate-200 overflow-hidden my-auto max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* 모달 상단 컨트롤 바 */}
            <div className="bg-[#0F2942] text-white px-5 sm:px-8 py-3.5 flex items-center justify-between border-b border-[#1E4E79] shrink-0">
              <div className="flex items-center gap-2.5 text-xs font-bold tracking-wider uppercase text-sky-300">
                <span>MARITIME RESEARCH BRIEF</span>
                <span className="text-white/40">|</span>
                <span className="text-white">{activeReport.seriesNo}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopySingleReport(activeReport)}
                  title="이 리포트만 모바일로 옮기기 위해 코드 복사"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-sky-200 hover:text-white bg-white/10 hover:bg-white/20 rounded-lg transition-colors cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">리포트 공유 코드 복사</span>
                  <span className="sm:hidden">코드 복사</span>
                </button>

                {deleteConfirmId === activeReport.id ? (
                  <div className="flex items-center gap-1.5 bg-rose-950/90 border border-rose-500/50 px-2.5 py-1 rounded text-xs">
                    <span className="text-rose-200 font-medium">삭제할까요?</span>
                    <button
                      onClick={() => handleDeleteReport(activeReport.id)}
                      className="text-white bg-rose-600 hover:bg-rose-500 px-2 py-0.5 rounded font-bold cursor-pointer"
                    >
                      확인
                    </button>
                    <button
                      onClick={() => setDeleteConfirmId(null)}
                      className="text-slate-300 hover:text-white px-1.5 py-0.5 cursor-pointer"
                    >
                      취소
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setDeleteConfirmId(activeReport.id)}
                    title="리포트 삭제"
                    className="p-1.5 text-slate-300 hover:text-rose-300 hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}

                <button
                  onClick={() => setActiveReport(null)}
                  aria-label="모달 닫기"
                  className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* 모달 본문 스크롤 영역 */}
            <div className="p-6 sm:p-10 overflow-y-auto space-y-6">
              {/* 리포트 타이틀 헤더 (Trade Brief 스타일) */}
              <div className="border-t-4 border-[#0F2942] border-b-2 border-[#0F2942] py-5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded border ${getCategoryBadgeStyle(
                      activeReport.category
                    )}`}
                  >
                    {getCategoryIcon(activeReport.category)}
                    {activeReport.category}
                  </span>
                  <span className="text-sm font-bold text-slate-600">
                    발행일: {activeReport.date}
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#0F2942] leading-tight mb-2">
                  {activeReport.title}
                </h2>
                {activeReport.subtitle && (
                  <p className="text-sm sm:text-base text-slate-600 font-medium">
                    {activeReport.subtitle}
                  </p>
                )}

                {/* 참조 기관 태그 */}
                {activeReport.sources && activeReport.sources.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-slate-200 flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-bold text-[#0F2942] flex items-center gap-1">
                      <Globe className="w-3.5 h-3.5 text-[#1E4E79]" />
                      참조 기관 및 데이터:
                    </span>
                    {activeReport.sources.map((src, i) => (
                      <span
                        key={i}
                        className="bg-slate-100 text-slate-700 font-semibold px-2.5 py-0.5 rounded border border-slate-200"
                      >
                        {src}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* 핵심 요약 박스 (Executive Summary) */}
              <div className="bg-[#F8FAFC] border-l-4 border-[#0F2942] border-y border-r border-slate-200 p-4 sm:p-5 rounded-r-lg">
                <div className="text-xs font-extrabold text-[#1E4E79] uppercase tracking-wider mb-1.5">
                  EXECUTIVE SUMMARY · 핵심 요약
                </div>
                <p className="text-sm sm:text-[15px] text-slate-800 leading-relaxed font-medium">
                  {activeReport.summary}
                </p>
              </div>

              {/* KPI 하이라이트 그리드 */}
              {activeReport.kpis && activeReport.kpis.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {activeReport.kpis.map((kpi, idx) => (
                    <div
                      key={idx}
                      className="bg-[#F0F6FC] border border-[#C7DDF2] rounded-lg p-3.5"
                    >
                      <div className="text-xs font-semibold text-[#1E4E79] mb-1">{kpi.label}</div>
                      <div className="text-base sm:text-lg font-extrabold text-[#0F2942]">
                        {kpi.value}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* 본문 섹션 리스트 */}
              <div className="space-y-6 pt-2">
                {(activeReport.sections || []).map((section, sIdx) => (
                  <section key={sIdx} className="space-y-2.5">
                    <h3 className="text-base sm:text-lg font-extrabold text-[#0F2942] border-b border-slate-300 pb-1.5 flex items-center gap-2">
                      <span className="w-2 h-5 bg-[#1E4E79] inline-block rounded-xs shrink-0" />
                      <span>{section.heading}</span>
                    </h3>
                    <ul className="space-y-2.5 pl-1">
                      {section.bullets.map((bullet, bIdx) => {
                        const colonIdx = bullet.indexOf(':');
                        const hasPrefix = colonIdx > 0 && colonIdx < 28;
                        return (
                          <li
                            key={bIdx}
                            className="text-sm sm:text-[15px] text-slate-700 leading-relaxed flex items-start gap-2.5"
                          >
                            <span className="text-[#1E4E79] font-bold mt-1 text-xs">▪</span>
                            <span>
                              {hasPrefix ? (
                                <>
                                  <strong className="text-[#0F2942] font-bold">
                                    {bullet.slice(0, colonIdx + 1)}
                                  </strong>
                                  {bullet.slice(colonIdx + 1)}
                                </>
                              ) : (
                                bullet
                              )}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                ))}
              </div>
            </div>

            {/* 모달 하단 닫기 버튼 영역 */}
            <div className="bg-slate-50 px-6 py-3.5 border-t border-slate-200 flex items-center justify-between shrink-0">
              <span className="text-xs text-slate-500">
                MARITIME &amp; TRADE INSIGHT ARCHIVE
              </span>
              <button
                onClick={() => setActiveReport(null)}
                className="px-5 py-2 bg-[#0F2942] hover:bg-[#1E4E79] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                목록으로 돌아가기
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* 2. PC ↔ 모바일 데이터 동기화 및 백업 센터 모달 */}
      {/* ===================================================================== */}
      {isSyncModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          onClick={() => setIsSyncModalOpen(false)}
        >
          <div
            className="bg-white w-full max-w-xl rounded-xl shadow-2xl border border-slate-200 overflow-hidden my-auto max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#0F2942] text-white px-6 py-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-sky-400" />
                <h2 className="text-lg font-bold">PC ↔ 모바일 데이터 동기화 센터</h2>
              </div>
              <button
                onClick={() => setIsSyncModalOpen(false)}
                aria-label="동기화 모달 닫기"
                className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5">
              {/* 동기화 방식 선택 (스마트 병합 vs 전체 덮어쓰기) */}
              <div className="bg-[#F8FAFC] border border-slate-200 rounded-lg p-3.5">
                <div className="text-xs font-extrabold text-[#0F2942] mb-2">
                  1단계: 불러오기 병합 방식 선택
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setSyncMode('merge')}
                    className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                      syncMode === 'merge'
                        ? 'bg-[#EBF3FA] border-[#1E4E79] text-[#0F2942]'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-xs font-bold">스마트 병합 (권장)</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      기존 리포트를 유지하고 중복되지 않은 새 리포트만 추가
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSyncMode('overwrite')}
                    className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                      syncMode === 'overwrite'
                        ? 'bg-[#EBF3FA] border-[#1E4E79] text-[#0F2942]'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-xs font-bold">전체 덮어쓰기</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      현재 기기의 목록을 불러온 백업 데이터로 완전히 교체
                    </div>
                  </button>
                </div>
              </div>

              {/* 방법 A: JSON 파일 업로드/다운로드 */}
              <div className="border border-slate-200 rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      방법 A. 백업 파일(.json)로 동기화
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      PC에서 내보낸 JSON 파일을 카카오톡 &#39;나에게 보내기&#39;로 전송 후 모바일에서 선택하세요.
                    </p>
                  </div>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json,application/json"
                  onChange={handleFileImport}
                  className="hidden"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={handleExportJsonFile}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-[#0F2942] text-xs font-bold rounded-lg border border-slate-300 transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-[#1E4E79]" />
                    <span>현재 기기 백업 파일 저장</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0F2942] hover:bg-[#1E4E79] text-white text-xs font-bold rounded-lg shadow-xs transition-colors cursor-pointer"
                  >
                    <Upload className="w-4 h-4 text-sky-300" />
                    <span>백업 파일(.json) 불러오기</span>
                  </button>
                </div>
              </div>

              {/* 방법 B: 클립보드 텍스트 복사/붙여넣기 (파일 없이 카톡 텍스트로 즉시 이동) */}
              <div className="border border-slate-200 rounded-lg p-4 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-extrabold text-[#0F2942]">
                      방법 B. 클립보드 코드 복사 · 붙여넣기
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      파일 다운로드 없이 텍스트 코드만 복사해 카톡으로 보내고 아래에 붙여넣으세요.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyAllToClipboard}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 bg-[#EBF3FA] hover:bg-[#DCE9F6] text-[#1E4E79] text-xs font-bold rounded-lg border border-[#BBD6EE] shrink-0 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>전체 코드 복사</span>
                  </button>
                </div>

                <textarea
                  rows={3}
                  value={clipboardSyncText}
                  onChange={(e) => setClipboardSyncText(e.target.value)}
                  placeholder='여기에 복사한 백업 코드({"app":"MARITIME_INSIGHT_ARCHIVE"...} 또는 단일 리포트 코드)를 붙여넣으세요.'
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-mono text-slate-800 focus:outline-none focus:bg-white focus:border-[#1E4E79]"
                />

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleClipboardTextSync}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1E4E79] hover:bg-[#0F2942] text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
                  >
                    <ClipboardPaste className="w-4 h-4" />
                    <span>붙여넣은 코드 동기화 실행</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 px-6 py-3 border-t border-slate-200 flex justify-end shrink-0">
              <button
                type="button"
                onClick={() => setIsSyncModalOpen(false)}
                className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* 3. 새 리포트 등록(작성) 모달 */}
      {/* ===================================================================== */}
      {isCreateModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          onClick={() => setIsCreateModalOpen(false)}
        >
          <div
            className="bg-white w-full max-w-2xl rounded-xl shadow-2xl border border-slate-200 overflow-hidden my-auto max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#0F2942] text-white px-6 py-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Layers className="w-5 h-5 text-sky-400" />
                <h2 className="text-lg font-bold">새 주간 해운 동향 리포트 등록</h2>
              </div>
              <button
                onClick={() => setIsCreateModalOpen(false)}
                aria-label="작성 모달 닫기"
                className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateReport} className="p-6 overflow-y-auto space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    카테고리 *
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm font-medium text-slate-800 focus:outline-none focus:border-[#1E4E79]"
                  >
                    {CATEGORIES.slice(1).map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    발행일자 *
                  </label>
                  <input
                    type="text"
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    placeholder="2026. 12. 13"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-800 focus:outline-none focus:border-[#1E4E79]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    호수 / 시리즈 표기
                  </label>
                  <input
                    type="text"
                    value={newSeriesNo}
                    onChange={(e) => setNewSeriesNo(e.target.value)}
                    placeholder="VOL. 26-50"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-800 focus:outline-none focus:border-[#1E4E79]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  리포트 제목 *
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="예: 2026년 12월 2주차 주간 해운 시황 및 선사 AI 동향 레포트"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-[#1E4E79]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  부제목 (한 줄 핵심 테마)
                </label>
                <input
                  type="text"
                  value={newSubtitle}
                  onChange={(e) => setNewSubtitle(e.target.value)}
                  placeholder="예: KOBC 운임지수 변동, KR 친환경 선박 규제, 중동 항로 리스크 분석"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-[#1E4E79]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  참조 출처 (쉼표로 구분)
                </label>
                <input
                  type="text"
                  value={newSources}
                  onChange={(e) => setNewSources(e.target.value)}
                  placeholder="KOBC (한국해양진흥공사), KR (한국선급), 코리아쉬핑가제트"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-[#1E4E79]"
                />
              </div>

              {/* 선택적 KPI 요약 배지 입력 */}
              <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200 space-y-2.5">
                <div className="text-xs font-bold text-[#0F2942] flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-[#1E4E79]" />
                  <span>핵심 KPI 지표 배지 (선택 입력)</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      value={newKpiLabel1}
                      onChange={(e) => setNewKpiLabel1(e.target.value)}
                      placeholder="지표명 (예: SCFI 지수)"
                      className="w-1/2 px-2.5 py-1.5 bg-white border border-slate-300 rounded text-xs"
                    />
                    <input
                      type="text"
                      value={newKpiVal1}
                      onChange={(e) => setNewKpiVal1(e.target.value)}
                      placeholder="수치 (예: 2,450pt)"
                      className="w-1/2 px-2.5 py-1.5 bg-white border border-slate-300 rounded text-xs"
                    />
                  </div>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      value={newKpiLabel2}
                      onChange={(e) => setNewKpiLabel2(e.target.value)}
                      placeholder="지표명 (예: 주요 리스크)"
                      className="w-1/2 px-2.5 py-1.5 bg-white border border-slate-300 rounded text-xs"
                    />
                    <input
                      type="text"
                      value={newKpiVal2}
                      onChange={(e) => setNewKpiVal2(e.target.value)}
                      placeholder="내용 (예: 수에즈 통항 지연)"
                      className="w-1/2 px-2.5 py-1.5 bg-white border border-slate-300 rounded text-xs"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  핵심 요약 (Executive Summary) *
                </label>
                <textarea
                  required
                  rows={3}
                  value={newSummary}
                  onChange={(e) => setNewSummary(e.target.value)}
                  placeholder="해당 주차 리포트의 핵심 결론과 시황 요약을 작성하세요."
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-[#1E4E79]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  상세 본문 (마크다운 헤딩 # 또는 번호 1. 로 섹션 구분 가능)
                </label>
                <textarea
                  rows={6}
                  value={newBody}
                  onChange={(e) => setNewBody(e.target.value)}
                  placeholder={`1. KOBC 주간 운임 및 시황 분석\n- 컨테이너 운임: 북미·유럽 노선 선복 조정으로 보합세 유지\n- 벌크 시황: 철광석 물동량 회복세\n\n2. 지정학 및 선사 AI 동향\n- 주요 선사별 디지털 전환 및 리스크 관리 동향 정리`}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-800 font-mono focus:outline-none focus:bg-white focus:border-[#1E4E79]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2.5 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0F2942] hover:bg-[#1E4E79] text-white text-sm font-bold rounded-lg shadow-sm transition-colors cursor-pointer"
                >
                  아카이브에 저장
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
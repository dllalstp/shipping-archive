import React, { useState, useEffect, useMemo } from 'react';
import {
  Ship, TrendingUp, TrendingDown, Search, Plus,
  Calendar, ChevronRight, X, Sparkles, FileText,
  RefreshCw, MessageSquare, Send, Users, Lock, Lightbulb, Trash2,
  LogIn, UserPlus, LogOut, UserCheck, ShieldCheck, Crown, BookOpen, Info
} from 'lucide-react';

// ============================================================================
// ★ Supabase 연결 설정 ★
// ============================================================================
const SUPABASE_URL = 'https://hmpcksdmvuuydufndnwn.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_-VeWBr-bWvsutMxk6P22uA_gsjNUTgP';
const TEAM_INVITE_CODE = 'maritime2026';
// ============================================================================

const INITIAL_SAMPLE_REPORTS = [
  {
    id: 'sample-1',
    author: '이세민 (총괄 관리자)',
    date: '2026-12-06',
    category: '시황 및 운임 분석',
    title: '컨테이너 공급 과잉에 따른 운임 하방 압력과 탱커·벌크 시황의 디커플링 분석',
    summary: '신조 선박 인도 러시로 컨테이너 운임(SCFI)이 약세를 면치 못하는 반면, 벌크선·원유선 시장은 계절적 물동량과 지정학 변수로 견조한 흐름을 이어가는 양극화 국면 분석.',
    tags: ['컨테이너 시황', 'SCFI', 'BDI', '선복량 증가율', '그림자 선단'],
    metrics: [
      { label: '컨테이너 운임 지수 (SCFI·매주 금요일 발표)', value: '2,085pt (-3.4% WoW)', trend: 'down' },
      { label: '벌크선 운임 지수 (BDI·주간 변동 추이)', value: '1,685pt (+4.1% WoW)', trend: 'up' },
      { label: '글로벌 선복량 증가율 (YoY·전년 동기 대비)', value: '+8.9% YoY', trend: 'up' }
    ],
    metric_remark: `• 컨테이너 운임(SCFI, 주간 -3.4%) 하락 원인: 2023~2024년 대량 발주된 초대형 컨테이너선이 연말 집중 인도되면서 선복 공급량이 물동량 증가 속도를 크게 앞질렀기 때문입니다.
• 벌크선 운임(BDI, 주간 +4.1%) 상승 원인: 겨울철 난방용 석탄 및 남미·호주산 철광석·곡물 선적 수요가 유입되며 케이프사이즈(대형 벌크선) 중심의 용선료가 반등했습니다.
• 글로벌 선복량 증가율(+8.9% YoY) 배경: 친환경 규제 대응을 위한 신조선 인도가 이어지는 가운데, 선사들이 노후선 폐선(해체)을 미루면서 전체 선복 공급량이 전년 대비 8.9% 증가했습니다.`,
    glossary: [
      { term: 'WoW (Week-over-Week·전주 대비)', desc: 'SCFI·BDI처럼 매주 변동하는 운임 지수에서 직전 주 발표 수치 대비 이번 주 수치가 몇 % 오르내렸는지를 나타내는 지표입니다.' },
      { term: '디커플링 (Decoupling·탈동조화)', desc: '같은 해운 산업 내에서도 컨테이너선(하락)과 벌크·탱커선(상승)의 시황 흐름이 서로 반대로 움직이는 현상입니다.' },
      { term: '스팟 운임 (Spot Rate)', desc: '장기 계약(SC)을 맺지 않고 선적 시점의 시장 수급에 따라 건별로 즉시 계약하는 단기 해상 운임입니다.' },
      { term: '롤오버 (Roll-over·선적 이월)', desc: '선박의 선복(화물 적재 공간) 부족이나 임시 결항으로 인해 예약된 화물이 해당 배에 실리지 못하고 다음 항차 선박으로 밀리는 현상입니다.' },
      { term: '그림자 선단 (Shadow Fleet)', desc: '서방의 원유 수출 제재를 회피하기 위해 선박 소유주를 불투명하게 감추고 보험 없이 운항하는 노후 유조선(탱커) 집단을 뜻합니다.' }
    ],
    content: `1. 핵심 요약 (Executive Summary)
해운 시장은 선종별 수급 불균형으로 인해 뚜렷한 디커플링(탈동조화)을 보이고 있습니다. 컨테이너 부문은 2023~2024년 발주된 초대형 선박들의 본격적인 인도로 공급 과잉 압력이 현실화되고 있으며, 벌크선(철광석·석탄·곡물 운반선)과 탱커(원유운반선) 부문은 계절적 수요와 지정학적 우회 항로 고착화로 타이트한 수급이 지속되고 있습니다.

2. 컨테이너 시장 동향: 공급 압력과 선사들의 방어 전략
• 아시아-유럽 및 미주 노선의 신규 선복 투입이 이어지며 스팟(단기 계약) 운임 하방 압력이 가중되고 있습니다.
• HMM, Maersk, CMA CGM 등 주요 원양 선사들은 임시 결항(Blank Sailing) 확대와 감속 운항(Slow Steaming)을 통해 공급 조절에 나서고 있으나, 얼라이언스 재편 이후 점유율 방어 경쟁으로 운임 방어력이 제한적인 상황입니다.

3. 벌크선 및 탱커 시장 동향: 구조적 공급 제한과 계절 수요
• 벌크선 시장(BDI)은 중국의 철광석 재고 확충과 겨울철 발전용 석탄 물동량 증가에 힘입어 견조한 상승세를 기록했습니다.
• 초대형원유운반선(VLCC)과 석유제품선(MR) 역시 신조 발주 잔량이 역사적 저점 수준인 가운데, 그림자 선단(Shadow Fleet) 이동 및 운항 거리(Ton-mile) 증가가 운임을 지지하고 있습니다.

4. 선사 영업 및 수출입 오퍼레이션 시사점
• 컨테이너 영업 측면에서는 스팟 화물 비중 축소와 우량 화주 대상 장기운송계약(SC) 물량 조기 확보가 필수적입니다.
• 수입/수출 화주 입장에서는 운임 하락기 스팟 활용 폭을 넓히되, 결항 증가에 따른 스케줄 변동성(Roll-over·선적 이월) 관리에 주력해야 합니다.`,
    issues_and_questions: `[현업의 구조적 문제점 및 개선 과제]
• 선복 과잉 국면에서 선사들의 임시 결항(Blank Sailing)이 빈번해지며, 수출입 화주와 포워더 입장에서는 선적 지연(Roll-over) 및 납기 불확실성이 오히려 심화되고 있음.
• 운임 하락기에는 단순 최저가 경쟁만으로는 화주 이탈을 막기 어려워, 정확한 ETA(도착 예정 시간) 예측과 선복 보장이 핵심 경쟁력으로 부상함.

[AI 활용 및 인사이트 심화 질문]
Q1. 선사 영업(Sales) 담당자라면 운임 하락기 화주 이탈을 막기 위해 어떤 데이터 기반 부가가치(예: BAF 투명성, 정시성 데이터)를 제안할 수 있을까?
Q2. 반복적인 선적 스케줄 변경 및 Roll-over 발생 시, 화주에게 대체 선박과 비용 영향을 즉시 안내하는 AI 자동 알림 워크플로우를 어떻게 설계할 수 있을까?`
  },
  {
    id: 'sample-2',
    author: '이세민 (총괄 관리자)',
    date: '2026-11-29',
    category: '주요 선사 동향',
    title: '국내외 주요 컨테이너 선사(HMM·고려해운·장금상선·ONE) 선대 재편 및 얼라이언스 대응 전략',
    summary: '글로벌 해운동맹 재편 이후 원양 선사와 인트라아시아(Intra-Asia) 중견 선사들의 항로 다변화 및 친환경 선박 확보 전략 비교 분석.',
    tags: ['HMM', '고려해운', '장금상선', 'ONE', 'SM상선', '얼라이언스'],
    metrics: [
      { label: '컨테이너 운임 지수 (SCFI·매주 금요일 발표)', value: '2,120pt (-1.8% WoW)', trend: 'down' },
      { label: '벌크선 운임 지수 (BDI·주간 변동 추이)', value: '1,618pt (+1.5% WoW)', trend: 'up' },
      { label: '글로벌 선복량 증가율 (YoY·전년 동기 대비)', value: '+8.5% YoY', trend: 'up' }
    ],
    metric_remark: `• 컨테이너 운임(SCFI, 주간 -1.8%) 약보합 원인: 해운동맹(얼라이언스) 재편을 앞두고 주요 원양 선사들이 노선 점유율 유지를 위해 공격적인 운임 프로모션을 전개한 영향입니다.
• 벌크선 운임(BDI, 주간 +1.5%) 강보합 원인: 대서양 수역의 곡물 및 보크사이트 선적 수요가 꾸준히 유지되며 중소형 벌크선(파나막스·수프라막스) 운임을 방어했습니다.
• 글로벌 선복량 증가율(+8.5% YoY) 배경: 원양 선사를 중심으로 메탄올·LNG 이중연료 추진 친환경 신조선이 순차적으로 인도되면서 전체 선복량이 전년 대비 8.5% 늘어났습니다.`,
    glossary: [
      { term: '얼라이언스 (Alliance·해운동맹)', desc: '대형 컨테이너 선사들이 선박과 항로 네트워크를 공동으로 운영하여 운항 비용을 절감하고 기항지를 확대하기 위해 맺는 전략적 제휴입니다.' },
      { term: '인트라아시아 (Intra-Asia)', desc: '한국, 중국, 일본, 동남아시아, 인도 등 아시아 역내 국가들 사이를 오가는 근해 해상 운송 항로를 말합니다.' },
      { term: '피더 노선 (Feeder Service)', desc: '초대형 모선(Mother Vessel)이 직접 기항하기 어려운 중소형 항만과 대형 허브 항만(부산항 등) 사이를 연결해 화물을 실어 나르는 지선 운송입니다.' },
      { term: 'S/R (Shipping Request·선적요청서)', desc: '화주가 선사에게 화물 선적을 공식적으로 요청하며 제출하는 서류로, 선하증권(B/L) 발행의 기초 자료가 됩니다.' }
    ],
    content: `1. 원양 선사 동향 (HMM · ONE · Maersk · CMA CGM)
• 프리미어 얼라이언스(Premier Alliance) 체제 하에서 HMM과 ONE은 미주 및 구주 기간항로의 기항지 최적화와 MSC와의 선복 교환 협력을 통해 네트워크 커버리지를 유지하고 있습니다.
• Maersk와 CMA CGM은 메탄올 및 LNG 이중연료 추진선 도입 속도를 높이며 글로벌 화주들의 Scope 3 탄소배출 감축 요구에 선제적으로 대응 중입니다.

2. 인트라아시아 및 근해 선사 동향 (고려해운 · 장금상선 · SM상선)
• 고려해운(KMTC)과 장금상선(Sinokor)은 중국발 동남아·인도향 공급망 다변화(China+1) 수혜를 흡수하기 위해 신규 피더 노선 개설과 선대 효율화에 집중하고 있습니다.
• SM상선은 미주 서안 특화 노선의 정시성 제고와 비용 구조 슬림화를 통해 틈새 시장 수익성 방어에 주력하고 있습니다.`,
    issues_and_questions: `[현업의 구조적 문제점 및 개선 과제]
• 인트라아시아 노선은 기항지가 많고 리드타임이 짧아, 선적 서류(S/R, B/L) 마감과 장치장 반입 일정 관리에 오퍼레이션 인력의 수작업 부하가 집중됨.
• 글로벌 화주들의 친환경 운송(Green Corridor) 요구가 커지고 있으나, 중견 선사와 화주 간 탄소 배출량 데이터 표준화가 미흡함.

[AI 활용 및 인사이트 심화 질문]
Q1. 인트라아시아 근해 선사(고려해운·장금상선 등)가 대형 원양 선사 대비 가질 수 있는 영업적 강점과 AI를 접목한 맞춤형 화주 서비스는 무엇일까?
Q2. 화주가 제출하는 선적요청서(S/R)와 인보이스(CI/PL)의 불일치 오류를 선적 마감 전에 자동으로 걸러내는 AI 검증 프로세스를 어떻게 구축할 수 있을까?`
  },
  {
    id: 'sample-3',
    author: '이세민 (총괄 관리자)',
    date: '2026-11-22',
    category: '해운 AI 및 실무 과제',
    title: '해운 선사의 AI 도입 현황과 수출입 오퍼레이션·영업 직무의 미개척 자동화 영역',
    summary: '선박 항로 최적화 및 RPA 도입을 넘어, 비정형 선적 서류 검증과 돌발 운항 차질(Disruption) 대응을 위한 AI 에이전트 활용 전략.',
    tags: ['해운 AI', '수출입 오퍼레이션', '선사 영업', 'RPA', '위험물 스크리닝'],
    metrics: [
      { label: '컨테이너 운임 지수 (SCFI·매주 금요일 발표)', value: '2,158pt (-0.9% WoW)', trend: 'down' },
      { label: '벌크선 운임 지수 (BDI·주간 변동 추이)', value: '1,594pt (+2.2% WoW)', trend: 'up' },
      { label: '글로벌 선복량 증가율 (YoY·전년 동기 대비)', value: '+8.2% YoY', trend: 'up' }
    ],
    metric_remark: `• 컨테이너 운임(SCFI, 주간 -0.9%) 소폭 하락 원인: 비수기 진입에 따른 미주·유럽향 물동량 둔화로 선사들의 운임 인상(GRI) 시도가 일부만 반영되었습니다.
• 벌크선 운임(BDI, 주간 +2.2%) 상승 원인: 태평양 수역의 석탄 및 곡물 화물 유입이 늘어나면서 공선(빈 배) 비율이 빠르게 해소되었습니다.
• 글로벌 선복량 증가율(+8.2% YoY) 배경: 선사의 AI 최적 항로 운항 및 스마트 선박 도입으로 운항 효율은 개선되고 있으나, 신조선 인도 물량 누적으로 전년 대비 선복량이 8.2% 증가했습니다.`,
    glossary: [
      { term: 'RPA (Robotic Process Automation)', desc: '선적 서류 입력, 운임 정산, 화물 추적 조회 등 사람이 반복적으로 수행하던 정형화된 사무 업무를 소프트웨어 로봇이 자동으로 처리하는 기술입니다.' },
      { term: 'DG Screening (위험물 사전 탐지)', desc: '선박 화재나 폭발 사고를 막기 위해 화주가 제출한 서류 내 품명을 AI로 분석해 미신고 위험물(리튬배터리, 화학물질 등)을 선적 전에 걸러내는 절차입니다.' },
      { term: 'B/L (Bill of Lading·선하증권)', desc: '선사가 화주로부터 화물을 정상적으로 수령해 선적했음을 증명하고, 목적항에서 화물을 인도할 것을 약속하는 핵심 유가증권입니다.' },
      { term: 'HS Code (국제통일상품분류체계)', desc: '대외 무역 거래 상품을 숫자로 분류한 국제 공통 코드로, 관세율 결정 및 수출입 통관 요건 확인의 기준이 됩니다.' }
    ],
    content: `1. 글로벌 선사의 현재 AI 활용 영역
• 운항 및 연료 최적화: 기상·해류 데이터를 결합한 최적 항로 산출(Weather Routing)을 통해 연료비 절감 및 CII(탄소집약도지수) 등급 관리.
• 화물 안전(DG Screening): 선적 서류 내 키워드 분석을 통한 미신고 위험물(리튬배터리, 화학제품 등) 사전 적발.
• 다이나믹 프라이싱: 잔여 선복률과 과거 예약 취소율을 예측해 스팟 운임을 실시간 조정.

2. 현업의 미개척 공백 (Pain Points)
• 예외 상황(Exception) 대응: 기상 악화나 항만 파업으로 선박 스케줄이 변경될 때, 수백 건의 B/L별 대체 루트 산출과 화주 안내가 여전히 담당자의 수작업 엑셀·이메일에 의존하고 있습니다.
• 비정형 서류 대조: 화주마다 양식이 다른 상업송장(CI), 포장명세서(PL), 선적요청서(S/R) 간 품목·중량·HS Code 불일치를 대조하는 과정에서 휴먼 에러가 빈번히 발생합니다.`,
    issues_and_questions: `[현업의 구조적 문제점 및 개선 과제]
• 선사의 AI 투자가 주로 해상 운항(선박 연료·안전) 영역에 집중되어 있어, 실제 수출입 오퍼레이션 및 영업 현장의 '예외 상황(Disruption) 관리'는 여전히 수작업 비중이 높음.
• 현장 실무자가 코딩 없이도 AI를 활용해 반복적인 서류 대조와 화주 응대 초안을 자동화할 수 있는 실무형 워크플로우가 부족함.

[AI 활용 및 인사이트 심화 질문]
Q1. 내가 수출입 오퍼레이션 인턴/신입사원이라면, 매일 아침 선적 예정 화물의 지연 여부와 서류 누락을 10분 만에 브리핑받는 AI 루틴을 어떻게 만들 수 있을까?
Q2. 화주의 과거 선적 패턴(계절성, 주요 품목, 선호 선적일)을 AI로 분석해 선제적으로 선복을 제안하는 영업 대시보드에는 어떤 지표가 꼭 들어가야 할까?`
  }
];

const CATEGORIES = [
  '전체',
  '시황 및 운임 분석',
  '주요 선사 동향',
  '지정학 및 공급망 리스크',
  '해운 AI 및 실무 과제'
];

// 수치 문자열의 부호(+/-)에 따라 증가=초록(up), 감소=빨강(down)을 일관되게 판별하는 함수
function resolveTrendDirection(item) {
  if (!item) return 'up';
  const val = String(item.value || '');
  if (val.includes('-')) return 'down';
  if (val.includes('+')) return 'up';
  return item.trend === 'down' ? 'down' : 'up';
}

function parseReportExtras(report) {
  let metricItems = [];
  let remark = report.metric_remark || '';
  let glossary = report.glossary || [];

  if (Array.isArray(report.metrics)) {
    metricItems = report.metrics
      .filter((m) => m && m.type !== 'meta')
      .map((m) => ({
        ...m,
        trend: resolveTrendDirection(m)
      }));
    const metaObj = report.metrics.find((m) => m && m.type === 'meta');
    if (metaObj) {
      if (!remark && metaObj.remark) remark = metaObj.remark;
      if (glossary.length === 0 && Array.isArray(metaObj.glossary)) glossary = metaObj.glossary;
    }
  }

  return { metricItems, remark, glossary };
}

export default function App() {
  const [reports, setReports] = useState([]);
  const [comments, setComments] = useState([]);
  const [membersList, setMembersList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dbConnected, setDbConnected] = useState(false);

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('maritime_current_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [authMode, setAuthMode] = useState('login');
  const [authForm, setAuthForm] = useState({
    username: '',
    password: '',
    displayName: '',
    inviteCode: ''
  });
  const [authLoading, setAuthLoading] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState('전체');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedReport, setSelectedReport] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isMembersModalOpen, setIsMembersModalOpen] = useState(false);

  const [commentContent, setCommentContent] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);

  const [newReport, setNewReport] = useState({
    date: new Date().toISOString().split('T')[0],
    category: '시황 및 운임 분석',
    title: '',
    summary: '',
    tags: '',
    scfiValue: '',
    scfiTrend: 'down',
    bdiValue: '',
    bdiTrend: 'up',
    fleetGrowthValue: '',
    fleetGrowthTrend: 'up',
    metricRemark: '',
    glossaryText: '',
    content: '',
    issues_and_questions: ''
  });
  const [submittingReport, setSubmittingReport] = useState(false);

  const isAdmin = currentUser?.role === 'admin' || currentUser?.username === 'semin0408';

  const headers = {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    'Content-Type': 'application/json'
  };

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const [repRes, comRes] = await Promise.all([
        fetch(`${SUPABASE_URL}/rest/v1/reports?select=*&order=created_at.desc`, { headers }),
        fetch(`${SUPABASE_URL}/rest/v1/comments?select=*&order=created_at.asc`, { headers })
      ]);

      if (!repRes.ok) throw new Error('Supabase 연결 실패');

      const repData = await repRes.json();
      const comData = comRes.ok ? await comRes.json() : [];

      setDbConnected(true);
      setReports(repData.length === 0 ? INITIAL_SAMPLE_REPORTS : [...repData, ...INITIAL_SAMPLE_REPORTS]);
      setComments(comData);
    } catch (err) {
      console.error(err);
      setDbConnected(false);
      setReports(INITIAL_SAMPLE_REPORTS);
    } finally {
      setLoading(false);
    }
  };

  const fetchMembersList = async () => {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/members?select=id,username,display_name,role,created_at&order=created_at.asc`, { headers });
      if (res.ok) {
        const data = await res.json();
        setMembersList(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (currentUser) {
      fetchAllData();
      if (isAdmin) {
        fetchMembersList();
      }
    }
  }, [currentUser]);

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    const username = authForm.username.trim();
    const password = authForm.password.trim();

    if (!username || !password) {
      alert('아이디와 비밀번호를 입력해 주세요.');
      return;
    }

    setAuthLoading(true);
    try {
      if (authMode === 'signup') {
        const displayName = authForm.displayName.trim();
        if (!displayName) {
          alert('표시 이름(예: 김민수 인턴)을 입력해 주세요.');
          setAuthLoading(false);
          return;
        }
        if (authForm.inviteCode.trim() !== TEAM_INVITE_CODE) {
          alert('팀 초대코드가 일치하지 않습니다.');
          setAuthLoading(false);
          return;
        }

        const checkRes = await fetch(
          `${SUPABASE_URL}/rest/v1/members?username=eq.${encodeURIComponent(username)}&select=id`,
          { headers }
        );
        if (!checkRes.ok) {
          const errDetail = await checkRes.text();
          throw new Error(`회원가입 조회 오류 (${checkRes.status}): ${errDetail}`);
        }
        const existing = await checkRes.json();
        if (existing && existing.length > 0) {
          alert('이미 사용 중인 아이디입니다. 다른 아이디를 입력해 주세요.');
          setAuthLoading(false);
          return;
        }

        const role = username === 'semin0408' ? 'admin' : 'member';
        const finalDisplayName = username === 'semin0408' && !displayName.includes('관리자')
          ? `${displayName} (총괄 관리자)`
          : displayName;

        const createRes = await fetch(`${SUPABASE_URL}/rest/v1/members`, {
          method: 'POST',
          headers: { ...headers, Prefer: 'return=representation' },
          body: JSON.stringify({
            username,
            password,
            display_name: finalDisplayName,
            role
          })
        });

        if (!createRes.ok) {
          const errText = await createRes.text();
          throw new Error(`회원가입 저장 실패: ${errText}`);
        }
        const [created] = await createRes.json();

        const userObj = {
          id: created.id,
          username: created.username,
          displayName: created.display_name,
          role: created.role || role
        };
        setCurrentUser(userObj);
        localStorage.setItem('maritime_current_user', JSON.stringify(userObj));
        setAuthForm({ username: '', password: '', displayName: '', inviteCode: '' });
      } else {
        const loginRes = await fetch(
          `${SUPABASE_URL}/rest/v1/members?username=eq.${encodeURIComponent(username)}&password=eq.${encodeURIComponent(password)}&select=*`,
          { headers }
        );
        if (!loginRes.ok) {
          const errDetail = await loginRes.text();
          throw new Error(`로그인 API 오류 (${loginRes.status}): ${errDetail}`);
        }
        const users = await loginRes.json();

        if (!users || users.length === 0) {
          alert('아이디 또는 비밀번호가 올바르지 않습니다.');
          setAuthLoading(false);
          return;
        }

        const found = users[0];
        const userObj = {
          id: found.id,
          username: found.username,
          displayName: found.display_name,
          role: found.role || (found.username === 'semin0408' ? 'admin' : 'member')
        };
        setCurrentUser(userObj);
        localStorage.setItem('maritime_current_user', JSON.stringify(userObj));
        setAuthForm({ username: '', password: '', displayName: '', inviteCode: '' });
      }
    } catch (err) {
      alert(err.message);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setSelectedReport(null);
    setIsAddModalOpen(false);
    setIsMembersModalOpen(false);
    localStorage.removeItem('maritime_current_user');
  };

  const handleDeleteMember = async (member) => {
    if (member.username === 'semin0408' || member.role === 'admin') {
      alert('총괄 관리자 계정은 삭제할 수 없습니다.');
      return;
    }
    if (!window.confirm(`${member.display_name} (${member.username}) 회원을 삭제하시겠습니까?`)) return;

    try {
      await fetch(`${SUPABASE_URL}/rest/v1/members?id=eq.${member.id}`, {
        method: 'DELETE',
        headers
      });
      await fetchMembersList();
    } catch (err) {
      alert('회원 삭제 실패: ' + err.message);
    }
  };

  const filteredReports = useMemo(() => {
    return reports.filter((item) => {
      const matchesCategory = selectedCategory === '전체' || item.category === selectedCategory;
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        item.title?.toLowerCase().includes(q) ||
        item.summary?.toLowerCase().includes(q) ||
        item.author?.toLowerCase().includes(q) ||
        (item.tags || []).some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [reports, selectedCategory, searchQuery]);

  // 수치 입력 시 '+' 또는 '-' 부호에 따라 증감 화살표 자동 동기화
  const handleMetricInputChange = (fieldVal, fieldTrend, rawValue) => {
    let nextTrend = newReport[fieldTrend];
    if (rawValue.includes('-')) nextTrend = 'down';
    else if (rawValue.includes('+')) nextTrend = 'up';

    setNewReport((prev) => ({
      ...prev,
      [fieldVal]: rawValue,
      [fieldTrend]: nextTrend
    }));
  };

  const handleAddReport = async (e) => {
    e.preventDefault();
    if (!currentUser) return;
    if (!newReport.title.trim() || !newReport.content.trim()) {
      alert('제목과 본문은 필수 입력 항목입니다.');
      return;
    }

    const parsedGlossary = newReport.glossaryText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const sepIdx = line.indexOf(':');
        if (sepIdx !== -1) {
          return {
            term: line.slice(0, sepIdx).replace(/^[-•*]\s*/, '').trim(),
            desc: line.slice(sepIdx + 1).trim()
          };
        }
        return { term: line.replace(/^[-•*]\s*/, '').trim(), desc: '' };
      });

    const metricsPayload = [
      {
        label: '컨테이너 운임 지수 (SCFI·매주 금요일 발표)',
        value: newReport.scfiValue.trim() || '데이터 미입력',
        trend: resolveTrendDirection({ value: newReport.scfiValue, trend: newReport.scfiTrend })
      },
      {
        label: '벌크선 운임 지수 (BDI·주간 변동 추이)',
        value: newReport.bdiValue.trim() || '데이터 미입력',
        trend: resolveTrendDirection({ value: newReport.bdiValue, trend: newReport.bdiTrend })
      },
      {
        label: '글로벌 선복량 증가율 (YoY·전년 동기 대비)',
        value: newReport.fleetGrowthValue.trim() || '데이터 미입력',
        trend: resolveTrendDirection({ value: newReport.fleetGrowthValue, trend: newReport.fleetGrowthTrend })
      },
      {
        type: 'meta',
        remark: newReport.metricRemark.trim(),
        glossary: parsedGlossary
      }
    ];

    const payload = {
      author: currentUser.displayName,
      date: newReport.date,
      category: newReport.category,
      title: newReport.title.trim(),
      summary: newReport.summary.trim() || newReport.content.slice(0, 110) + '...',
      tags: newReport.tags.split(',').map((t) => t.trim()).filter(Boolean),
      metrics: metricsPayload,
      content: newReport.content.trim(),
      issues_and_questions: newReport.issues_and_questions.trim()
    };

    if (!dbConnected) {
      setReports([{ id: Date.now(), ...payload }, ...reports]);
      setIsAddModalOpen(false);
      return;
    }

    setSubmittingReport(true);
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/reports`, {
        method: 'POST',
        headers: { ...headers, Prefer: 'return=representation' },
        body: JSON.stringify(payload)
      });

      if (!res.ok) throw new Error('리포트 저장 실패');

      await fetchAllData();
      setIsAddModalOpen(false);
      setNewReport((prev) => ({
        ...prev,
        title: '',
        summary: '',
        tags: '',
        scfiValue: '',
        bdiValue: '',
        fleetGrowthValue: '',
        metricRemark: '',
        glossaryText: '',
        content: '',
        issues_and_questions: ''
      }));
    } catch (err) {
      alert('저장 중 오류가 발생했습니다: ' + err.message);
    } finally {
      setSubmittingReport(false);
    }
  };

  const handleDeleteReport = async (report) => {
    if (String(report.id).startsWith('sample-')) {
      alert('기본 샘플 리포트는 삭제할 수 없습니다.');
      return;
    }
    if (!isAdmin && report.author !== currentUser?.displayName) {
      alert('본인이 작성한 리포트만 삭제할 수 있습니다. (총괄 관리자는 모든 글 삭제 가능)');
      return;
    }
    if (!window.confirm('정말 이 리포트를 삭제하시겠습니까?')) return;

    try {
      await fetch(`${SUPABASE_URL}/rest/v1/reports?id=eq.${report.id}`, {
        method: 'DELETE',
        headers
      });
      setSelectedReport(null);
      await fetchAllData();
    } catch (err) {
      alert('삭제 실패: ' + err.message);
    }
  };

  const handleDeleteComment = async (comment) => {
    if (!isAdmin && comment.author !== currentUser?.displayName) {
      alert('본인이 작성한 댓글만 삭제할 수 있습니다.');
      return;
    }
    if (!window.confirm('이 댓글을 삭제하시겠습니까?')) return;

    try {
      await fetch(`${SUPABASE_URL}/rest/v1/comments?id=eq.${comment.id}`, {
        method: 'DELETE',
        headers
      });
      await fetchAllData();
    } catch (err) {
      alert('댓글 삭제 실패: ' + err.message);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!selectedReport || !currentUser) return;

    if (String(selectedReport.id).startsWith('sample-')) {
      alert('기본 샘플 리포트에는 댓글을 저장할 수 없습니다. 상단 [새 리포트 등록]으로 올린 팀 리포트에서 의견 공유를 시작해 보세요!');
      return;
    }
    if (!commentContent.trim()) return;

    setSubmittingComment(true);
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/comments`, {
        method: 'POST',
        headers: { ...headers, Prefer: 'return=representation' },
        body: JSON.stringify({
          report_id: selectedReport.id,
          author: currentUser.displayName,
          content: commentContent.trim()
        })
      });

      if (!res.ok) throw new Error('댓글 등록 실패');
      setCommentContent('');
      await fetchAllData();
    } catch (err) {
      alert('댓글 저장 오류: ' + err.message);
    } finally {
      setSubmittingComment(false);
    }
  };

  const selectedReportComments = useMemo(() => {
    if (!selectedReport) return [];
    return comments.filter((c) => c.report_id === selectedReport.id);
  }, [comments, selectedReport]);

  if (!currentUser) {
    return (
      <div className="min-h-screen w-full bg-gradient-to-br from-slate-950 via-slate-900 to-sky-950 flex flex-col items-center justify-center p-4 font-sans">
        <div className="w-full max-w-md">
          <div className="text-center mb-7">
            <div className="inline-flex items-center justify-center bg-sky-500/20 border border-sky-400/30 p-3.5 rounded-2xl mb-4 shadow-lg">
              <Ship className="w-8 h-8 text-sky-400" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight !text-white">
              MARITIME INSIGHT ARCHIVE
            </h1>
            <p className="text-xs sm:text-sm !text-slate-300 mt-2">
              해운 시황 · 선사 동향 · 수출입 오퍼레이션 & AI 실무 연구 아카이브
            </p>
            <div className="inline-flex items-center gap-1.5 mt-3 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] !text-sky-300 font-medium">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>승인된 스터디 멤버 전용 비공개 공간</span>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="grid grid-cols-2 border-b border-slate-200 bg-slate-50 text-xs sm:text-sm font-bold">
              <button
                type="button"
                onClick={() => setAuthMode('login')}
                className={`py-3.5 transition flex items-center justify-center gap-1.5 ${
                  authMode === 'login'
                    ? 'bg-white text-sky-700 border-b-2 border-sky-600'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <LogIn className="w-4 h-4" />
                <span>멤버 로그인</span>
              </button>
              <button
                type="button"
                onClick={() => setAuthMode('signup')}
                className={`py-3.5 transition flex items-center justify-center gap-1.5 ${
                  authMode === 'signup'
                    ? 'bg-white text-sky-700 border-b-2 border-sky-600'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <UserPlus className="w-4 h-4" />
                <span>신규 팀원 가입</span>
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="p-6 sm:p-7 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">아이디</label>
                <input
                  type="text"
                  placeholder="영문 또는 숫자 아이디 입력"
                  value={authForm.username}
                  onChange={(e) => setAuthForm({ ...authForm, username: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">비밀번호</label>
                <input
                  type="password"
                  placeholder="비밀번호 입력"
                  value={authForm.password}
                  onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  required
                />
              </div>

              {authMode === 'signup' && (
                <>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      표시 이름 (리포트·댓글 작성자명)
                    </label>
                    <input
                      type="text"
                      placeholder="예: 김민수 인턴 / 이세민"
                      value={authForm.displayName}
                      onChange={(e) => setAuthForm({ ...authForm, displayName: e.target.value })}
                      className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      팀 초대코드
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="password"
                        placeholder="공유받은 초대코드 입력"
                        value={authForm.inviteCode}
                        onChange={(e) => setAuthForm({ ...authForm, inviteCode: e.target.value })}
                        className="w-full pl-10 pr-3.5 py-2.5 border border-slate-300 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                        required
                      />
                    </div>
                  </div>
                </>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-500 !text-white text-sm font-bold shadow-md transition disabled:opacity-50 mt-2"
              >
                {authLoading
                  ? '확인 중...'
                  : authMode === 'login'
                  ? '아카이브 입장하기'
                  : '가입 완료 및 입장하기'}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  const selectedExtras = selectedReport ? parseReportExtras(selectedReport) : null;

  return (
    <div className="min-h-screen w-full bg-slate-50 text-slate-900 font-sans">
      <header className="w-full bg-slate-900 !text-white sticky top-0 z-30 shadow-md border-b border-slate-800">
        <div className="w-full max-w-[1760px] mx-auto px-6 lg:px-12 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="bg-sky-500/20 border border-sky-400/30 p-2.5 rounded-xl">
              <Ship className="w-6 h-6 text-sky-400" />
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight !text-white">
                  MARITIME INSIGHT ARCHIVE
                </h1>
                <span
                  className={`text-xs font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1 ${
                    dbConnected
                      ? 'bg-emerald-500/20 !text-emerald-300 border border-emerald-400/30'
                      : 'bg-amber-500/20 !text-amber-300 border border-amber-400/30'
                  }`}
                >
                  <Users className="w-3.5 h-3.5" />
                  {dbConnected ? '팀 실시간 동기화 ON' : '로컬 샘플 모드'}
                </span>
              </div>
              <p className="text-xs sm:text-sm !text-slate-300 mt-0.5">
                해운 시황 · 선사 동향 · 수출입 오퍼레이션 & AI 실무 연구 공동 아카이브
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              onClick={fetchAllData}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 !text-white text-xs sm:text-sm font-medium border border-slate-700 transition"
              title="최신 팀 리포트 및 댓글 새로고침"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              <span>새로고침</span>
            </button>

            {isAdmin && (
              <button
                onClick={() => {
                  fetchMembersList();
                  setIsMembersModalOpen(true);
                }}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 !text-amber-300 text-xs sm:text-sm font-semibold border border-amber-400/40 transition"
              >
                <Crown className="w-4 h-4 text-amber-400" />
                <span>회원 관리 ({membersList.length})</span>
              </button>
            )}

            <div className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800/80 border border-slate-700 text-xs sm:text-sm font-semibold">
              {isAdmin ? (
                <>
                  <Crown className="w-4 h-4 text-amber-400" />
                  <span className="!text-amber-300">{currentUser.displayName}</span>
                </>
              ) : (
                <>
                  <UserCheck className="w-4 h-4 text-emerald-400" />
                  <span className="!text-sky-300">{currentUser.displayName}</span>
                </>
              )}
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-1 px-3 py-2 rounded-lg bg-slate-800 hover:bg-rose-950 !text-slate-300 hover:!text-rose-300 text-xs sm:text-sm border border-slate-700 transition"
              title="로그아웃"
            >
              <LogOut className="w-4 h-4" />
              <span>로그아웃</span>
            </button>

            <button
              onClick={() => setIsAddModalOpen(true)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 !text-slate-950 text-xs sm:text-sm font-bold shadow-sm transition"
            >
              <Plus className="w-4 h-4" />
              <span>새 리포트 등록</span>
            </button>
          </div>
        </div>
      </header>

      <main className="w-full max-w-[1760px] mx-auto px-6 lg:px-12 py-8">
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-sky-950 rounded-2xl p-7 lg:p-8 !text-white mb-8 shadow-sm border border-slate-800">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold !text-sky-300 bg-sky-500/15 border border-sky-400/30 px-3 py-1 rounded-full mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>공동 리서치 보드</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold !text-white tracking-tight">
                매주 축적하는 해운 산업 인사이트 & AI 실무 적용 기록
              </h2>
              <p className="text-sm sm:text-base !text-slate-200 mt-2">
                금요일 시황 리포트 업로드 후, 하단의 <strong className="!text-sky-300 font-bold">현업 문제점 & AI 심화 질문</strong>에 대해 팀원들과 댓글로 의견을 나눠보세요.
              </p>
            </div>
            <div className="flex gap-4 shrink-0">
              <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl px-6 py-4 text-center min-w-[110px]">
                <div className="text-3xl font-extrabold !text-sky-400">{reports.length}</div>
                <div className="text-xs !text-slate-200 mt-1">누적 리포트</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl px-6 py-4 text-center min-w-[110px]">
                <div className="text-3xl font-extrabold !text-emerald-400">{comments.length}</div>
                <div className="text-xs !text-slate-200 mt-1">팀원 인사이트</div>
              </div>
            </div>
          </div>
        </div>

        {/* 검색 및 카테고리 필터 */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-7">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition ${
                  selectedCategory === cat
                    ? 'bg-slate-900 !text-white shadow-sm'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="제목, 선사명, 작성자, 키워드 검색..."
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
        </div>

        {/* 리포트 카드 그리드 */}
        {loading ? (
          <div className="text-center py-20 text-slate-500 text-sm">
            리포트 데이터를 불러오는 중입니다...
          </div>
        ) : filteredReports.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <FileText className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-600 font-medium">조건에 일치하는 리포트가 없습니다.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredReports.map((report) => {
              const reportCommentCount = comments.filter((c) => c.report_id === report.id).length;
              const { metricItems } = parseReportExtras(report);
              return (
                <article
                  key={report.id}
                  onClick={() => setSelectedReport(report)}
                  className="bg-white rounded-2xl border border-slate-200 hover:border-sky-400 hover:shadow-md transition cursor-pointer flex flex-col justify-between p-5 group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-sky-50 text-sky-700 border border-sky-100">
                        {report.category}
                      </span>
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {report.date}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-slate-900 group-hover:text-sky-700 transition line-clamp-2 mb-2">
                      {report.title}
                    </h3>

                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-4">
                      {report.summary}
                    </p>

                    {metricItems.length > 0 && (
                      <div className="bg-slate-50 rounded-xl p-2.5 mb-4 border border-slate-100 space-y-1.5">
                        {metricItems.slice(0, 3).map((m, idx) => (
                          <div key={idx} className="flex items-center justify-between text-[11px] gap-2">
                            <span className="text-slate-500 truncate">{m.label.split('(')[0].trim()}</span>
                            <span
                              className={`font-bold flex items-center gap-0.5 shrink-0 ${
                                m.trend === 'up' ? 'text-emerald-600' : 'text-rose-600'
                              }`}
                            >
                              {m.trend === 'up' ? (
                                <TrendingUp className="w-3 h-3" />
                              ) : (
                                <TrendingDown className="w-3 h-3" />
                              )}
                              {m.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {(report.tags || []).slice(0, 3).map((tag, idx) => (
                        <span
                          key={idx}
                          className="text-[11px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-sky-500"></span>
                        {report.author || '작성자 미상'}
                      </span>
                      <div className="flex items-center gap-3 text-slate-500">
                        <span className="flex items-center gap-1 font-medium text-sky-600">
                          <MessageSquare className="w-3.5 h-3.5" />
                          {reportCommentCount}
                        </span>
                        <span className="flex items-center gap-0.5 font-semibold text-slate-800 group-hover:translate-x-0.5 transition">
                          상세보기 <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      {/* 총괄 관리자 전용 회원 관리 모달 */}
      {isMembersModalOpen && isAdmin && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden">
            <div className="bg-slate-900 px-6 py-4 flex items-center justify-between !text-white">
              <div className="flex items-center gap-2">
                <Crown className="w-5 h-5 text-amber-400" />
                <h3 className="text-base font-bold !text-white">가입 멤버 관리 (총괄 관리자 전용)</h3>
              </div>
              <button
                onClick={() => setIsMembersModalOpen(false)}
                className="p-1 text-slate-400 hover:text-white rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 max-h-[65vh] overflow-y-auto space-y-3">
              {membersList.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-6">등록된 회원 정보가 없습니다.</p>
              ) : (
                membersList.map((m) => (
                  <div
                    key={m.id}
                    className="flex items-center justify-between p-3.5 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-slate-900">{m.display_name}</span>
                        {m.role === 'admin' || m.username === 'semin0408' ? (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800">
                            총괄 관리자
                          </span>
                        ) : (
                          <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-sky-100 text-sky-800">
                            일반 멤버
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">아이디: {m.username}</div>
                    </div>
                    {m.role !== 'admin' && m.username !== 'semin0408' && (
                      <button
                        onClick={() => handleDeleteMember(m)}
                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                        title="회원 삭제"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* 리포트 상세 보기 모달 */}
      {selectedReport && selectedExtras && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
            <div className="sticky top-0 bg-white/95 backdrop-blur border-b border-slate-200 px-6 py-4 flex items-center justify-between z-10">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-sky-50 text-sky-700">
                  {selectedReport.category}
                </span>
                <span className="text-xs text-slate-500">
                  기준일: {selectedReport.date} · 작성자: <strong>{selectedReport.author}</strong>
                </span>
              </div>
              <div className="flex items-center gap-2">
                {!String(selectedReport.id).startsWith('sample-') &&
                  (isAdmin || selectedReport.author === currentUser?.displayName) && (
                    <button
                      onClick={() => handleDeleteReport(selectedReport)}
                      className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 rounded-lg transition"
                      title="리포트 삭제"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>삭제</span>
                    </button>
                  )}
                <button
                  onClick={() => setSelectedReport(null)}
                  className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                  {selectedReport.title}
                </h2>
                <p className="text-sm text-slate-600 mt-2 bg-slate-50 p-3.5 rounded-xl border border-slate-200/80">
                  {selectedReport.summary}
                </p>
              </div>

              {/* 상단 3대 핵심 지표 카드 (증가 = 초록색 고정 / 감소 = 빨간색 고정) */}
              {selectedExtras.metricItems.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[11px] text-slate-500 px-0.5">
                    <span>* 주간 발표 운임지수(SCFI·BDI) 및 글로벌 선복량 스냅샷 ({selectedReport.date} 기준)</span>
                    <span>
                      <strong className="text-emerald-600">▲ 증가(+)</strong> / <strong className="text-rose-600">▼ 감소(-)</strong>
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {selectedExtras.metricItems.map((m, idx) => (
                      <div
                        key={idx}
                        className="bg-slate-50 border border-slate-200 rounded-xl p-4"
                      >
                        <div className="text-xs font-semibold text-slate-600 mb-1.5 leading-snug">
                          {m.label}
                        </div>
                        <div
                          className={`text-base font-extrabold flex items-center gap-1.5 ${
                            m.trend === 'up' ? 'text-emerald-600' : 'text-rose-600'
                          }`}
                        >
                          {m.trend === 'up' ? (
                            <TrendingUp className="w-4 h-4 shrink-0" />
                          ) : (
                            <TrendingDown className="w-4 h-4 shrink-0" />
                          )}
                          <span>{m.value}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* 지표 변동 원인 Remark */}
                  {selectedExtras.remark && (
                    <div className="bg-sky-50/80 border border-sky-200/80 rounded-xl p-4">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-sky-900 mb-1.5">
                        <Info className="w-4 h-4 text-sky-600 shrink-0" />
                        <span>REMARK · 주요 지표 변동 원인 분석</span>
                      </div>
                      <div className="whitespace-pre-line text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {selectedExtras.remark}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* 본문 분석 내용 */}
              <div className="prose prose-slate max-w-none">
                <div className="whitespace-pre-line text-sm text-slate-800 leading-relaxed">
                  {selectedReport.content}
                </div>
              </div>

              {/* 현업 문제점 및 심화 질문 */}
              {selectedReport.issues_and_questions && (
                <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-5 space-y-2.5">
                  <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                    <Lightbulb className="w-5 h-5 text-amber-600 shrink-0" />
                    <span>현업의 문제점·개선 과제 & AI·인사이트 심화 질문</span>
                  </div>
                  <div className="whitespace-pre-line text-xs sm:text-sm text-amber-950 leading-relaxed">
                    {selectedReport.issues_and_questions}
                  </div>
                </div>
              )}

              {/* 태그 */}
              <div className="flex flex-wrap gap-1.5">
                {(selectedReport.tags || []).map((t, i) => (
                  <span
                    key={i}
                    className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md"
                  >
                    #{t}
                  </span>
                ))}
              </div>

              {/* 팀원 인사이트 토론 바로 상단: 핵심 해운·실무 전문용어 정리 */}
              {selectedExtras.glossary.length > 0 && (
                <div className="bg-indigo-50/60 border border-indigo-200/80 rounded-2xl p-5 space-y-3">
                  <div className="flex items-center gap-2 text-indigo-950 font-bold text-sm">
                    <BookOpen className="w-4 h-4 text-indigo-600 shrink-0" />
                    <span>본문 핵심 해운·무역 전문용어 정리 (Glossary)</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedExtras.glossary.map((item, idx) => (
                      <div
                        key={idx}
                        className="bg-white/90 border border-indigo-100 rounded-xl p-3"
                      >
                        <div className="text-xs font-bold text-indigo-900 mb-1">
                          {item.term}
                        </div>
                        {item.desc && (
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {item.desc}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 팀원 댓글 섹션 */}
              <div className="pt-6 border-t border-slate-200">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-4">
                  <MessageSquare className="w-4 h-4 text-sky-600" />
                  <span>팀원 인사이트 & AI 적용 아이디어 토론 ({selectedReportComments.length})</span>
                </h3>

                <div className="space-y-3 mb-5">
                  {selectedReportComments.length === 0 ? (
                    <div className="text-xs text-slate-500 bg-slate-50 p-4 rounded-xl text-center border border-dashed border-slate-200">
                      아직 등록된 팀원 의견이 없습니다. 위 심화 질문에 대한 나의 생각을 첫 번째로 남겨보세요!
                    </div>
                  ) : (
                    selectedReportComments.map((c) => (
                      <div
                        key={c.id}
                        className="bg-slate-50 border border-slate-200/80 rounded-xl p-3.5"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-sky-800">{c.author}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] text-slate-400">
                              {new Date(c.created_at).toLocaleString('ko-KR', {
                                month: 'short',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </span>
                            {(isAdmin || c.author === currentUser?.displayName) && (
                              <button
                                onClick={() => handleDeleteComment(c)}
                                className="text-slate-400 hover:text-rose-600 transition"
                                title="댓글 삭제"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-700 whitespace-pre-line leading-relaxed">
                          {c.content}
                        </p>
                      </div>
                    ))
                  )}
                </div>

                <form onSubmit={handleAddComment} className="bg-slate-100/80 p-4 rounded-xl space-y-2.5">
                  <div className="text-xs font-semibold text-slate-600">
                    작성자: <span className="text-sky-700 font-bold">{currentUser.displayName}</span>
                  </div>
                  <div className="flex gap-2">
                    <textarea
                      rows={2}
                      placeholder="현업 적용 아이디어, AI 활용 방안, 또는 추가 의견을 자유롭게 남겨주세요..."
                      value={commentContent}
                      onChange={(e) => setCommentContent(e.target.value)}
                      className="flex-1 px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                      required
                    />
                    <button
                      type="submit"
                      disabled={submittingComment}
                      className="px-4 py-2 bg-sky-600 hover:bg-sky-500 !text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shrink-0 transition disabled:opacity-50"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>등록</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 새 리포트 등록 모달 */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
            <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between z-10">
              <div>
                <h3 className="text-lg font-bold text-slate-900">새 해운 리서치 리포트 등록</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  작성자: <strong className="text-sky-700">{currentUser.displayName}</strong>
                </p>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddReport} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">카테고리</label>
                  <select
                    value={newReport.category}
                    onChange={(e) => setNewReport({ ...newReport, category: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
                  >
                    {CATEGORIES.filter((c) => c !== '전체').map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    기준일 (금요일 발표일)
                  </label>
                  <input
                    type="date"
                    value={newReport.date}
                    onChange={(e) => setNewReport({ ...newReport, date: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">리포트 제목 *</label>
                <input
                  type="text"
                  placeholder="예: 12월 2주차 SCFI·BDI 주간 운임 동향 및 HMM·고려해운 노선 전략 분석"
                  value={newReport.title}
                  onChange={(e) => setNewReport({ ...newReport, title: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">핵심 한줄 요약</label>
                <input
                  type="text"
                  placeholder="카드 목록에 표시될 1~2줄 핵심 요약을 입력하세요"
                  value={newReport.summary}
                  onChange={(e) => setNewReport({ ...newReport, summary: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
                />
              </div>

              {/* 3대 핵심 지표 고정 입력 영역 (부호 +/- 입력 시 초록/빨강 자동 전환) */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800">
                    상단 3대 핵심 지표 입력 (주간 변동 스냅샷)
                  </span>
                  <span className="text-[11px] text-slate-500">
                    ※ <strong>+</strong> 입력 시 초록색, <strong>-</strong> 입력 시 빨간색 자동 적용
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {/* 1. 컨테이너 운임 지수 */}
                  <div className="bg-white p-2.5 rounded-lg border border-slate-200 space-y-1.5">
                    <label className="block text-[11px] font-bold text-slate-700">
                      1. 컨테이너 운임 지수 (SCFI·매주 금요일)
                    </label>
                    <input
                      type="text"
                      placeholder="예: 2,150pt (-3.4% WoW)"
                      value={newReport.scfiValue}
                      onChange={(e) =>
                        handleMetricInputChange('scfiValue', 'scfiTrend', e.target.value)
                      }
                      className="w-full px-2.5 py-1.5 border border-slate-300 rounded text-xs"
                    />
                    <select
                      value={newReport.scfiTrend}
                      onChange={(e) => setNewReport({ ...newReport, scfiTrend: e.target.value })}
                      className="w-full px-2 py-1 border border-slate-300 rounded text-xs"
                    >
                      <option value="up">▲ 증가 (초록색)</option>
                      <option value="down">▼ 감소 (빨간색)</option>
                    </select>
                  </div>

                  {/* 2. 벌크선 운임 지수 */}
                  <div className="bg-white p-2.5 rounded-lg border border-slate-200 space-y-1.5">
                    <label className="block text-[11px] font-bold text-slate-700">
                      2. 벌크선 운임 지수 (BDI·주간 추이)
                    </label>
                    <input
                      type="text"
                      placeholder="예: 1,685pt (+4.1% WoW)"
                      value={newReport.bdiValue}
                      onChange={(e) =>
                        handleMetricInputChange('bdiValue', 'bdiTrend', e.target.value)
                      }
                      className="w-full px-2.5 py-1.5 border border-slate-300 rounded text-xs"
                    />
                    <select
                      value={newReport.bdiTrend}
                      onChange={(e) => setNewReport({ ...newReport, bdiTrend: e.target.value })}
                      className="w-full px-2 py-1 border border-slate-300 rounded text-xs"
                    >
                      <option value="up">▲ 증가 (초록색)</option>
                      <option value="down">▼ 감소 (빨간색)</option>
                    </select>
                  </div>

                  {/* 3. 글로벌 선복량 증가율 */}
                  <div className="bg-white p-2.5 rounded-lg border border-slate-200 space-y-1.5">
                    <label className="block text-[11px] font-bold text-slate-700">
                      3. 글로벌 선복량 증가율 (YoY·전년 대비)
                    </label>
                    <input
                      type="text"
                      placeholder="예: +8.9% YoY"
                      value={newReport.fleetGrowthValue}
                      onChange={(e) =>
                        handleMetricInputChange(
                          'fleetGrowthValue',
                          'fleetGrowthTrend',
                          e.target.value
                        )
                      }
                      className="w-full px-2.5 py-1.5 border border-slate-300 rounded text-xs"
                    />
                    <select
                      value={newReport.fleetGrowthTrend}
                      onChange={(e) =>
                        setNewReport({ ...newReport, fleetGrowthTrend: e.target.value })
                      }
                      className="w-full px-2 py-1 border border-slate-300 rounded text-xs"
                    >
                      <option value="up">▲ 증가 (초록색)</option>
                      <option value="down">▼ 감소 (빨간색)</option>
                    </select>
                  </div>
                </div>

                {/* 지표 변동 원인 Remark 입력 */}
                <div>
                  <label className="block text-[11px] font-bold text-sky-900 mb-1">
                    REMARK · 지표 증감률 변동 원인 요약 (4~5줄)
                  </label>
                  <textarea
                    rows={4}
                    placeholder="• 컨테이너 운임(SCFI, 주간) 변동 원인: ...&#10;• 벌크선 운임(BDI, 주간) 변동 원인: ...&#10;• 글로벌 선복량 증가율(YoY) 배경: ..."
                    value={newReport.metricRemark}
                    onChange={(e) => setNewReport({ ...newReport, metricRemark: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-sky-200 rounded-lg text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  본문 분석 내용 *
                </label>
                <textarea
                  rows={6}
                  placeholder="시황 동향, 주요 선사 움직임, 수출입 오퍼레이션 및 영업 시사점을 정리해 주세요..."
                  value={newReport.content}
                  onChange={(e) => setNewReport({ ...newReport, content: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
                  required
                />
              </div>

              <div className="bg-amber-50/70 p-3.5 rounded-xl border border-amber-200">
                <label className="block text-xs font-bold text-amber-900 mb-1">
                  현업 문제점·개선 과제 & AI·인사이트 심화 질문
                </label>
                <textarea
                  rows={4}
                  placeholder="[현업의 문제점]&#10;• ...&#10;&#10;[AI 활용 및 인사이트 질문]&#10;Q1. ..."
                  value={newReport.issues_and_questions}
                  onChange={(e) =>
                    setNewReport({ ...newReport, issues_and_questions: e.target.value })
                  }
                  className="w-full px-3 py-2 bg-white border border-amber-200 rounded-lg text-sm"
                />
              </div>

              {/* 전문용어 사전 입력란 */}
              <div className="bg-indigo-50/70 p-3.5 rounded-xl border border-indigo-200">
                <label className="block text-xs font-bold text-indigo-950 mb-1">
                  핵심 해운·무역 전문용어 정리 (한 줄에 하나씩 `용어: 설명` 형식으로 입력)
                </label>
                <textarea
                  rows={4}
                  placeholder="그림자 선단 (Shadow Fleet): 서방 제재를 피해 소유주를 감추고 운항하는 노후 유조선 집단&#10;스팟 운임 (Spot Rate): 장기 계약 없이 선적 시점 수급에 따라 단기 계약하는 해상 운임&#10;롤오버 (Roll-over): 선복 부족이나 결항으로 화물이 다음 배로 밀리는 현상"
                  value={newReport.glossaryText}
                  onChange={(e) => setNewReport({ ...newReport, glossaryText: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-indigo-200 rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  태그 (쉼표로 구분)
                </label>
                <input
                  type="text"
                  placeholder="예: HMM, SCFI, BDI, 수출입오퍼레이션, AI자동화"
                  value={newReport.tags}
                  onChange={(e) => setNewReport({ ...newReport, tags: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  취소
                </button>
                <button
                  type="submit"
                  disabled={submittingReport}
                  className="px-5 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 !text-white text-sm font-bold shadow-sm disabled:opacity-50"
                >
                  {submittingReport ? '저장 중...' : '팀 아카이브에 등록하기'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
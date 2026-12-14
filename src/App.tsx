import { useEffect, useState } from 'react';
import { DoodleArrow, DoodleStar, DoodleUnderline } from './components/Doodles';
import { Header } from './components/Header';
import { StoryboardModal, TeamMemberModal, TeaserModal } from './components/Modals';
import { SmartImage } from './components/SmartImage';
import {
  CONCEPT_PILLARS,
  DEPARTMENT_SHOWCASES,
  EQUIPMENT_LIST,
  FORMAT_STEPS,
  HERO_IMAGES,
  INITIAL_INTERVIEWEES,
  INITIAL_SCHEDULE,
  INITIAL_TEAM,
  IntervieweeProfile,
  OBJECTIVES,
  ScheduleData,
  SchedulePhase,
  ScheduleStatus,
  STORYBOARD_SCENES,
  StoryboardScene,
  TEAM_ROLES,
  TeamMember,
} from './data/presentationData';

const STORAGE_KEYS = {
  interviewees: 'ss_presentation_interviewees_v1',
  schedule: 'ss_presentation_schedule_v1',
  team: 'ss_presentation_team_v1',
};

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const ACCENT_STYLES = {
  'vivid-orange': {
    border: 'border-vivid-orange',
    text: 'text-vivid-orange',
    badge: 'bg-vivid-orange text-on-accent-orange',
  },
  'electric-blue': {
    border: 'border-electric-blue',
    text: 'text-electric-blue',
    badge: 'bg-electric-blue text-on-tertiary',
  },
} as const;

const STATUS_BADGE_STYLES: Record<ScheduleStatus, string> = {
  รอดำเนินการ: 'bg-secondary-20 text-neon-lime',
  กำลังดำเนินการ: 'bg-tertiary-20 text-electric-blue',
  เสร็จสิ้น: 'bg-primary-20 text-primary-80',
};

export default function App() {
  const [activeScheduleTab, setActiveScheduleTab] = useState<SchedulePhase>('pre');
  const [selectedScene, setSelectedScene] = useState<StoryboardScene | null>(null);
  const [teaserOpen, setTeaserOpen] = useState(false);

  const [interviewees, setInterviewees] = useState<IntervieweeProfile[]>(() =>
    loadStored(STORAGE_KEYS.interviewees, INITIAL_INTERVIEWEES)
  );
  const [editingInterviewee, setEditingInterviewee] = useState<string | null>(null);

  const [schedule, setSchedule] = useState<ScheduleData>(() =>
    loadStored(STORAGE_KEYS.schedule, INITIAL_SCHEDULE)
  );
  const [editingScheduleRow, setEditingScheduleRow] = useState<number | null>(null);

  const [team, setTeam] = useState<TeamMember[]>(() =>
    loadStored(STORAGE_KEYS.team, INITIAL_TEAM)
  );
  const [teamModalOpen, setTeamModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);
  const [memberForm, setMemberForm] = useState({
    name: '',
    role: TEAM_ROLES[0],
    duty: '',
  });
  const [showBackTop, setShowBackTop] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.interviewees, JSON.stringify(interviewees));
    } catch {
      // Ignore storage quota errors
    }
  }, [interviewees]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.schedule, JSON.stringify(schedule));
    } catch {
      // Ignore storage quota errors
    }
  }, [schedule]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.team, JSON.stringify(team));
    } catch {
      // Ignore storage quota errors
    }
  }, [team]);

  useEffect(() => {
    const onScroll = () => {
      setShowBackTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openAddTeamMember = () => {
    setEditingMember(null);
    setMemberForm({
      name: '[ชื่อ-นามสกุล สมาชิกใหม่]',
      role: TEAM_ROLES[0],
      duty: 'ระบุหน้าที่รับผิดชอบในการผลิตรายการ',
    });
    setTeamModalOpen(true);
  };

  const openEditTeamMember = (member: TeamMember) => {
    setEditingMember(member);
    setMemberForm({
      name: member.name,
      role: member.role,
      duty: member.duty,
    });
    setTeamModalOpen(true);
  };

  const saveTeamMember = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (editingMember) {
      setTeam((prev) =>
        prev.map((m) => (m.id === editingMember.id ? { ...m, ...memberForm } : m))
      );
    } else {
      setTeam((prev) => {
        const nextId = prev.length ? Math.max(...prev.map((m) => m.id)) + 1 : 1;
        return [...prev, { id: nextId, ...memberForm }];
      });
    }
    setTeamModalOpen(false);
  };

  const deleteTeamMember = (id: number) => {
    setTeam((prev) => prev.filter((m) => m.id !== id));
  };

  const updateIntervieweeField = (
    id: string,
    field: 'name' | 'summary',
    value: string
  ) => {
    setInterviewees((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const updateScheduleCell = (
    phase: SchedulePhase,
    idx: number,
    field: 'date' | 'time' | 'location' | 'owner' | 'status',
    value: string
  ) => {
    setSchedule((prev) => ({
      ...prev,
      [phase]: prev[phase].map((row, i) =>
        i === idx ? { ...row, [field]: value } : row
      ),
    }));
  };

  return (
    <div className="min-h-screen bg-bg-void text-on-surface relative overflow-x-hidden">
      <Header onNavigate={scrollToSection} />

      {/* 01. HERO SECTION */}
      <section
        id="hero"
        className="relative pt-gutter-xl pb-section px-gutter-md md:px-gutter-xl max-w-7xl mx-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          {/* Left Asymmetrical Copy */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg relative z-10">
            <div className="flex items-center gap-gutter-sm flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neon-purple text-on-primary font-mono text-label-sm">
                TV PRODUCTION PROJECT
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-bg-card border border-neon-lime text-neon-lime font-mono text-label-sm">
                INTERACTIVE PRESENTATION
              </span>
              <DoodleStar className="w-7 h-7 doodle-float" />
            </div>

            <div className="relative">
              <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface uppercase tracking-tight">
                BEHIND THE
                <span className="block">CHOICE</span>
              </h1>
              <div className="mt-1">
                <DoodleUnderline color="#C5FF16" className="w-56 md:w-72 h-4" />
              </div>
              <p className="font-display text-headline-md text-neon-lime tracking-wide mt-gutter-sm uppercase">
                BEYOND EDUCATION, INTO SUCCESS
              </p>
            </div>

            <p className="font-body text-body-lg text-on-surface-variant max-w-xl text-pretty">
              “ทุกความสำเร็จมีเรื่องราว เบื้องหลังทุกความฝันมีเส้นทางและแรงสนับสนุนที่สำคัญ”
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <button
                type="button"
                onClick={() => scrollToSection('intro')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-neon-lime text-on-secondary font-label text-label-lg hover:bg-secondary-90 btn-press-effect cursor-pointer whitespace-nowrap"
              >
                <span>สำรวจโครงการ</span>
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  arrow_downward
                </span>
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('storyboard')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-neon-purple text-on-primary font-label text-label-lg hover:bg-primary-20 btn-press-effect cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  view_carousel
                </span>
                <span>ดูสตอรี่บอร์ด</span>
              </button>
            </div>

            <div className="flex items-center gap-gutter-md pt-gutter-sm text-on-surface-variant">
              <DoodleArrow className="w-14 h-9 shrink-0" />
              <span className="font-body text-body-md">
                นำเสนอเรื่องราวของ 2 ผู้ให้สัมภาษณ์จากสาขาอาหารและโภชนาการ และสาขาการท่องเที่ยว
                พร้อมแรงสนับสนุนจากครอบครัว
              </span>
            </div>
          </div>

          {/* Right Asymmetrical Dual Interviewee Showcase */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md relative">
            {interviewees.map((person, index) => {
              const style = ACCENT_STYLES[person.accentColor];
              return (
                <div
                  key={person.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => scrollToSection('interviewees')}
                  onKeyDown={(ev) => {
                    if (ev.key === 'Enter' || ev.key === ' ') {
                      ev.preventDefault();
                      scrollToSection('interviewees');
                    }
                  }}
                  className={`bg-bg-card border ${style.border} rounded-2xl overflow-hidden flex flex-col group interviewee-card-hover cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-lime ${
                    index === 1 ? 'sm:mt-8' : ''
                  }`}
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-surface-container-high">
                    <SmartImage
                      src={person.heroImage}
                      alt={`${person.heroTitle} ${person.heroRole}`}
                      className="w-full h-full object-cover object-top"
                    />
                    <div
                      className={`absolute top-3 left-3 px-3 py-1 rounded-full ${style.badge} font-label text-label-sm`}
                    >
                      {person.heroBadge}
                    </div>
                  </div>
                  <div className="p-gutter-md flex flex-col gap-1">
                    <span className={`font-mono text-label-sm ${style.text}`}>
                      {person.id === 'food' ? 'FOOD & NUTRITION' : 'TOURISM'}
                    </span>
                    <h2 className="font-headline text-title-md text-on-surface">
                      {person.heroTitle}
                    </h2>
                    <p className="font-body text-body-md text-on-surface-variant">
                      {person.heroRole}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 02. PROGRAM INTRODUCTION */}
      <section
        id="intro"
        className="py-section px-gutter-md md:px-gutter-xl max-w-7xl mx-auto border-t border-outline-variant"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden border border-neon-purple bg-bg-card">
              <SmartImage
                src={HERO_IMAGES.introStudio}
                alt="บรรยากาศสตูดิโอถ่ายทำรายการสัมภาษณ์ Success Stories"
                className="w-full aspect-video object-cover"
              />
              <div className="p-gutter-md flex items-center justify-between gap-gutter-md bg-bg-card border-t border-outline-variant">
                <div>
                  <span className="font-mono text-label-sm text-neon-lime">
                    INTERACTIVE VIDEO PREVIEW
                  </span>
                  <p className="font-headline text-title-md text-on-surface">
                    จำลองบรรยากาศรายการโทรทัศน์
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setTeaserOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neon-purple text-on-primary font-label text-label-lg hover:bg-primary-20 transition-colors shrink-0 cursor-pointer whitespace-nowrap"
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    play_circle
                  </span>
                  <span>เปิดดูตัวอย่าง</span>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col gap-gutter-md">
            <span className="font-mono text-label-sm text-primary-80">
              02 — PROGRAM INTRODUCTION
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              “เรื่องราวที่มากกว่าความสำเร็จ”
            </h2>
            <DoodleUnderline color="#7315F5" className="w-44 h-4" />
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              รายการโทรทัศน์รูปแบบสารคดีสัมภาษณ์ ที่ถ่ายทอดชีวิตของนักศึกษาที่ประสบความสำเร็จควบคู่กับมุมมองของผู้ปกครอง
              เพื่อสะท้อนเส้นทางการศึกษา ความมุ่งมั่น ความสามารถ และแรงสนับสนุนอันอบอุ่นจากครอบครัว
            </p>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              เนื้อหาของรายการมุ่งเน้นการสร้างแรงบันดาลใจให้แก่นักศึกษารุ่นใหม่
              พร้อมสะท้อนให้เห็นคุณค่าของการศึกษาสายวิชาชีพและการนำความรู้ไปประยุกต์ใช้ในการประกอบอาชีพจริง
            </p>
          </div>
        </div>
      </section>

      {/* 03. PROGRAM CONCEPT */}
      <section
        id="concept"
        className="py-section px-gutter-md md:px-gutter-xl max-w-7xl mx-auto border-t border-outline-variant"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div>
            <span className="font-mono text-label-sm text-neon-lime">
              03 — VISUAL STORYTELLING
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface uppercase mt-1">
              THE STORY BEHIND SUCCESS
            </h2>
          </div>
          <p className="font-body text-body-md text-on-surface-variant max-w-md">
            แนวคิดหลัก 4 ประการที่ร้อยเรียงเรื่องราวจากการเรียนรู้สู่ความสำเร็จจริง
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {CONCEPT_PILLARS.map((item) => (
            <article
              key={item.num}
              className={`bg-bg-card border border-outline-variant ${item.borderHoverClass} rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-md h-full transition-colors`}
            >
              <div className="flex items-center justify-between">
                <span className={`px-3 py-1 rounded-full font-mono text-label-sm ${item.tagClass}`}>
                  {item.num}
                </span>
                <span
                  className={`material-symbols-outlined text-headline-md ${item.accentClass}`}
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
              </div>
              <div className="flex flex-col gap-gutter-sm">
                <h3 className="font-headline text-title-lg text-on-surface">{item.title}</h3>
                <p className="font-body text-body-md text-on-surface-variant">{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 04. PROGRAM OBJECTIVES */}
      <section
        id="objectives"
        className="py-section px-gutter-md md:px-gutter-xl max-w-7xl mx-auto border-t border-outline-variant"
      >
        <div className="mb-gutter-xl">
          <span className="font-mono text-label-sm text-electric-blue">
            04 — PROGRAM OBJECTIVES
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mt-1">
            วัตถุประสงค์ของการผลิตรายการ
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {OBJECTIVES.map((obj) => (
            <article
              key={obj.num}
              className="bg-bg-card border border-outline-variant hover:border-neon-lime rounded-xl p-gutter-lg flex items-start gap-gutter-md transition-colors h-full"
            >
              <div className="w-12 h-12 rounded-xl bg-surface-container-high border border-outline-variant flex items-center justify-center shrink-0 text-neon-lime">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  {obj.icon}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-label-sm text-primary-80">
                  OBJECTIVE {obj.num}
                </span>
                <h3 className="font-headline text-title-lg text-on-surface">{obj.title}</h3>
                <p className="font-body text-body-md text-on-surface-variant">{obj.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 05. INTERVIEW PROFILES */}
      <section
        id="interviewees"
        className="py-section px-gutter-md md:px-gutter-xl max-w-7xl mx-auto border-t border-outline-variant"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div>
            <span className="font-mono text-label-sm text-neon-lime">
              05 — INTERVIEW PROFILES
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface uppercase mt-1">
              MEET THE INTERVIEWEES
            </h2>
          </div>
          <p className="font-body text-body-md text-on-surface-variant max-w-md">
            แนะนำผู้ให้สัมภาษณ์ตัวแทนจาก 2 สาขาวิชา (สามารถคลิกแก้ไขชื่อและรายละเอียดได้โดยตรง)
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
          {interviewees.map((person) => {
            const style = ACCENT_STYLES[person.accentColor];
            const isEditing = editingInterviewee === person.id;

            return (
              <article
                key={person.id}
                className={`bg-bg-card border ${style.border} rounded-2xl overflow-hidden flex flex-col h-full`}
              >
                <div className="grid grid-cols-1 sm:grid-cols-12 flex-1">
                  <div className="sm:col-span-5 aspect-[3/4] sm:aspect-auto bg-surface-container-high overflow-hidden">
                    <SmartImage
                      src={person.image}
                      alt={person.department}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  <div className="sm:col-span-7 p-gutter-lg flex flex-col justify-between gap-gutter-md">
                    <div className="flex flex-col gap-gutter-sm">
                      <span className={`font-mono text-label-sm ${style.text}`}>
                        {person.code}
                      </span>

                      {isEditing ? (
                        <input
                          type="text"
                          aria-label={`ชื่อผู้ให้สัมภาษณ์ ${person.department}`}
                          value={person.name}
                          onChange={(ev) =>
                            updateIntervieweeField(person.id, 'name', ev.target.value)
                          }
                          className="bg-surface-container-high border border-neon-lime rounded-DEFAULT px-3 py-2 text-on-surface font-headline text-title-md w-full focus:outline-none"
                        />
                      ) : (
                        <h3 className="font-headline text-title-lg text-on-surface">
                          {person.name}
                        </h3>
                      )}

                      <div className="flex flex-wrap gap-gutter-xs">
                        <span className="px-3 py-1 rounded-full bg-surface-container-high text-on-surface font-label text-label-sm">
                          {person.department}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-neon-purple text-on-primary font-label text-label-sm">
                          บทบาท: {person.role}
                        </span>
                      </div>

                      {isEditing ? (
                        <textarea
                          rows={3}
                          aria-label={`รายละเอียด ${person.department}`}
                          value={person.summary}
                          onChange={(ev) =>
                            updateIntervieweeField(person.id, 'summary', ev.target.value)
                          }
                          className="bg-surface-container-high border border-neon-lime rounded-DEFAULT px-3 py-2 text-on-surface-variant font-body text-body-md w-full mt-1 focus:outline-none"
                        />
                      ) : (
                        <p className="font-body text-body-md text-on-surface-variant mt-1">
                          {person.summary}
                        </p>
                      )}

                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {person.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-0.5 rounded-full border border-outline-variant text-on-surface-variant font-body text-label-sm"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-gutter-sm border-t border-outline-variant flex justify-end">
                      <button
                        type="button"
                        onClick={() =>
                          setEditingInterviewee(isEditing ? null : person.id)
                        }
                        className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-surface-container-high text-neon-lime font-label text-label-sm hover:bg-neon-lime hover:text-on-secondary transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          {isEditing ? 'check' : 'edit'}
                        </span>
                        <span>{isEditing ? 'บันทึกข้อมูล' : 'แก้ไขข้อมูลผู้ให้สัมภาษณ์'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 06. PROGRAM FORMAT TIMELINE */}
      <section
        id="format"
        className="py-section px-gutter-md md:px-gutter-xl max-w-7xl mx-auto border-t border-outline-variant"
      >
        <div className="mb-gutter-xl">
          <span className="font-mono text-label-sm text-primary-80">
            06 — PROGRAM FORMAT
          </span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface uppercase mt-1">
            HOW THE STORY UNFOLDS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {FORMAT_STEPS.map((st) => (
            <div
              key={st.step}
              className="bg-bg-card border border-outline-variant hover:border-neon-purple rounded-xl p-gutter-lg flex flex-col gap-gutter-md h-full transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-headline-lg text-neon-lime tabular-nums">
                  {st.step}
                </span>
                <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-primary-80">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    {st.icon}
                  </span>
                </div>
              </div>
              <div>
                <h3 className="font-headline text-title-lg text-on-surface">{st.title}</h3>
                <p className="font-body text-body-md text-on-surface-variant mt-1">
                  {st.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 07. INTERACTIVE STORYBOARD */}
      <section
        id="storyboard"
        className="py-section px-gutter-md md:px-gutter-xl max-w-7xl mx-auto border-t border-outline-variant"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div>
            <span className="font-mono text-label-sm text-neon-lime">
              07 — INTERACTIVE STORYBOARD
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface uppercase mt-1">
              FROM SCRIPT TO SCREEN
            </h2>
          </div>
          <p className="font-body text-body-md text-on-surface-variant max-w-md">
            คลิกที่แต่ละฉาก (อัตราส่วน 16:9) เพื่อเปิดดูรายละเอียดมุมกล้อง การเคลื่อนกล้อง และเสียงประกอบ
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {STORYBOARD_SCENES.map((sc) => (
            <div
              key={sc.scene}
              role="button"
              tabIndex={0}
              onClick={() => setSelectedScene(sc)}
              onKeyDown={(ev) => {
                if (ev.key === 'Enter' || ev.key === ' ') {
                  ev.preventDefault();
                  setSelectedScene(sc);
                }
              }}
              className="group bg-bg-card border border-outline-variant hover:border-neon-lime rounded-xl overflow-hidden flex flex-col cursor-pointer transition-colors h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-lime"
            >
              <div className="relative aspect-video bg-surface-container-high overflow-hidden">
                <SmartImage
                  src={sc.image}
                  alt={`${sc.scene} — ${sc.title}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-bg-void text-neon-lime font-mono text-label-sm border border-neon-lime">
                  {sc.scene}
                </span>
                <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-bg-void text-on-surface font-mono text-label-sm">
                  16:9
                </span>
              </div>

              <div className="p-gutter-md flex flex-col justify-between flex-1 gap-gutter-sm">
                <div>
                  <h3 className="font-display text-title-lg text-on-surface group-hover:text-neon-lime transition-colors">
                    {sc.scene} — {sc.title}
                  </h3>
                  <p className="font-headline text-label-lg text-electric-blue mt-0.5">
                    {sc.thTitle}
                  </p>
                  <p className="font-body text-body-md text-on-surface-variant mt-2">
                    {sc.desc}
                  </p>
                </div>
                <div className="pt-gutter-sm border-t border-outline-variant flex items-center justify-between text-neon-lime font-label text-label-sm">
                  <span>{sc.angle}</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    open_in_full
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 08. PRODUCTION SCHEDULE */}
      <section
        id="schedule"
        className="py-section px-gutter-md md:px-gutter-xl max-w-7xl mx-auto border-t border-outline-variant"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-lg">
          <div>
            <span className="font-mono text-label-sm text-electric-blue">
              08 — PRODUCTION SCHEDULE
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface uppercase mt-1">
              THE PRODUCTION JOURNEY
            </h2>
          </div>

          <div className="flex flex-wrap gap-gutter-sm" role="tablist" aria-label="ระยะการผลิต">
            {(
              [
                { key: 'pre', label: 'PRE-PRODUCTION (เตรียมการผลิต)' },
                { key: 'prod', label: 'PRODUCTION (การผลิต)' },
                { key: 'post', label: 'POST-PRODUCTION (หลังการผลิต)' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={activeScheduleTab === tab.key}
                onClick={() => {
                  setActiveScheduleTab(tab.key);
                  setEditingScheduleRow(null);
                }}
                className={
                  activeScheduleTab === tab.key
                    ? 'px-4 py-2 rounded-full bg-neon-lime text-on-secondary font-label text-label-lg transition-colors cursor-pointer'
                    : 'px-4 py-2 rounded-full bg-bg-card border border-outline-variant text-on-surface-variant hover:border-neon-lime font-label text-label-lg transition-colors cursor-pointer'
                }
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="w-full overflow-x-auto bg-bg-card border border-outline-variant rounded-xl">
          <table className="w-full text-left border-collapse min-w-[780px]">
            <thead className="bg-surface-container-high border-b border-outline-variant">
              <tr>
                {[
                  'ลำดับ',
                  'วันที่',
                  'เวลา',
                  'รายละเอียดงาน',
                  'สถานที่',
                  'ผู้รับผิดชอบ',
                  'สถานะการดำเนินงาน',
                  'จัดการ',
                ].map((h) => (
                  <th
                    key={h}
                    scope="col"
                    className="px-gutter-md py-3.5 text-on-surface font-label text-label-lg whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {schedule[activeScheduleTab].map((row, idx) => {
                const isEditing = editingScheduleRow === idx;
                return (
                  <tr
                    key={`${activeScheduleTab}-${row.no}`}
                    className="hover:bg-surface-container-high transition-colors"
                  >
                    <td className="px-gutter-md py-3.5 font-mono text-neon-lime tabular-nums">
                      {row.no}
                    </td>
                    <td className="px-gutter-md py-3.5 text-on-surface-variant font-body text-body-md">
                      {isEditing ? (
                        <input
                          type="text"
                          aria-label={`วันที่ของ ${row.task}`}
                          value={row.date}
                          onChange={(ev) =>
                            updateScheduleCell(activeScheduleTab, idx, 'date', ev.target.value)
                          }
                          className="bg-bg-void border border-neon-lime rounded px-2 py-1 text-on-surface w-28 text-body-md focus:outline-none"
                        />
                      ) : (
                        row.date
                      )}
                    </td>
                    <td className="px-gutter-md py-3.5 text-on-surface-variant font-body text-body-md tabular-nums">
                      {isEditing ? (
                        <input
                          type="text"
                          aria-label={`เวลาของ ${row.task}`}
                          value={row.time}
                          onChange={(ev) =>
                            updateScheduleCell(activeScheduleTab, idx, 'time', ev.target.value)
                          }
                          className="bg-bg-void border border-neon-lime rounded px-2 py-1 text-on-surface w-28 text-body-md focus:outline-none"
                        />
                      ) : (
                        row.time
                      )}
                    </td>
                    <td className="px-gutter-md py-3.5 text-on-surface font-body text-body-md font-medium">
                      {row.task}
                    </td>
                    <td className="px-gutter-md py-3.5 text-on-surface-variant font-body text-body-md">
                      {isEditing ? (
                        <input
                          type="text"
                          aria-label={`สถานที่ของ ${row.task}`}
                          value={row.location}
                          onChange={(ev) =>
                            updateScheduleCell(activeScheduleTab, idx, 'location', ev.target.value)
                          }
                          className="bg-bg-void border border-neon-lime rounded px-2 py-1 text-on-surface w-32 text-body-md focus:outline-none"
                        />
                      ) : (
                        row.location
                      )}
                    </td>
                    <td className="px-gutter-md py-3.5 text-on-surface-variant font-body text-body-md">
                      {isEditing ? (
                        <input
                          type="text"
                          aria-label={`ผู้รับผิดชอบของ ${row.task}`}
                          value={row.owner}
                          onChange={(ev) =>
                            updateScheduleCell(activeScheduleTab, idx, 'owner', ev.target.value)
                          }
                          className="bg-bg-void border border-neon-lime rounded px-2 py-1 text-on-surface w-32 text-body-md focus:outline-none"
                        />
                      ) : (
                        row.owner
                      )}
                    </td>
                    <td className="px-gutter-md py-3.5">
                      {isEditing ? (
                        <select
                          aria-label={`สถานะของ ${row.task}`}
                          value={row.status}
                          onChange={(ev) =>
                            updateScheduleCell(activeScheduleTab, idx, 'status', ev.target.value)
                          }
                          className="bg-bg-void border border-neon-lime rounded px-2 py-1 text-on-surface text-label-sm focus:outline-none"
                        >
                          {(['รอดำเนินการ', 'กำลังดำเนินการ', 'เสร็จสิ้น'] as const).map(
                            (st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            )
                          )}
                        </select>
                      ) : (
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full font-label text-label-sm whitespace-nowrap ${
                            STATUS_BADGE_STYLES[row.status] || STATUS_BADGE_STYLES['รอดำเนินการ']
                          }`}
                        >
                          {row.status}
                        </span>
                      )}
                    </td>
                    <td className="px-gutter-md py-3.5">
                      <button
                        type="button"
                        onClick={() => setEditingScheduleRow(isEditing ? null : idx)}
                        className="text-electric-blue hover:text-neon-lime font-label text-label-sm whitespace-nowrap cursor-pointer"
                      >
                        {isEditing ? 'บันทึก' : 'แก้ไข'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* 09. DEPARTMENT PRODUCTION */}
      <section
        id="departments"
        className="py-section px-gutter-md md:px-gutter-xl max-w-7xl mx-auto border-t border-outline-variant"
      >
        <div className="mb-gutter-xl">
          <span className="font-mono text-label-sm text-vivid-orange">
            09 — DEPARTMENT PRODUCTION
          </span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface uppercase mt-1">
            BEHIND THE EXPERIENCE
          </h2>
        </div>

        <div className="flex flex-col gap-gutter-xl">
          {DEPARTMENT_SHOWCASES.map((dept) => {
            const style = ACCENT_STYLES[dept.accent];
            return (
              <div
                key={dept.id}
                className={`bg-bg-card border ${style.border} rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12`}
              >
                <div
                  className={`lg:col-span-6 aspect-video lg:aspect-auto bg-surface-container-high ${
                    dept.imageFirst ? '' : 'order-1 lg:order-2'
                  }`}
                >
                  <SmartImage
                    src={dept.image}
                    alt={dept.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div
                  className={`lg:col-span-6 p-gutter-xl flex flex-col justify-center gap-gutter-md ${
                    dept.imageFirst ? '' : 'order-2 lg:order-1'
                  }`}
                >
                  <span className={`font-mono text-label-sm ${style.text}`}>
                    {dept.partLabel}
                  </span>
                  <h3 className="font-headline text-headline-md text-on-surface">
                    {dept.title}
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                    {dept.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 font-body text-body-md text-on-surface-variant"
                      >
                        <span
                          className={`material-symbols-outlined ${style.text} text-title-md`}
                          aria-hidden="true"
                        >
                          check_circle
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 10. PRODUCTION TEAM */}
      <section
        id="team"
        className="py-section px-gutter-md md:px-gutter-xl max-w-7xl mx-auto border-t border-outline-variant"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div>
            <span className="font-mono text-label-sm text-primary-80">
              10 — PRODUCTION TEAM
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface uppercase mt-1">
              THE PEOPLE BEHIND THE STORY
            </h2>
          </div>

          <button
            type="button"
            onClick={openAddTeamMember}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-neon-lime text-on-secondary font-label text-label-lg hover:bg-secondary-90 transition-colors shrink-0 cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              person_add
            </span>
            <span>เพิ่มสมาชิกทีมงาน</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {team.map((member, index) => (
            <article
              key={member.id}
              className="bg-bg-card border border-outline-variant hover:border-neon-purple rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-md h-full transition-colors"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center gap-gutter-md">
                  <div className="w-14 h-14 rounded-full bg-surface-container-high border border-neon-lime flex items-center justify-center shrink-0 font-display text-title-lg text-neon-lime tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-headline text-title-md text-on-surface truncate">
                      {member.name}
                    </h3>
                    <p className="font-label text-label-lg text-electric-blue">
                      {member.role}
                    </p>
                  </div>
                </div>
                <p className="font-body text-body-md text-on-surface-variant mt-2">
                  {member.duty}
                </p>
              </div>

              <footer className="flex items-center justify-end gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
                <button
                  type="button"
                  onClick={() => openEditTeamMember(member)}
                  className="px-3 py-1.5 rounded-full bg-surface-container-high text-on-surface hover:text-neon-lime font-label text-label-sm transition-colors cursor-pointer"
                >
                  แก้ไข
                </button>
                <button
                  type="button"
                  onClick={() => deleteTeamMember(member.id)}
                  className="px-3 py-1.5 rounded-full bg-surface-container-high text-vivid-orange hover:bg-accent-orange-20 font-label text-label-sm transition-colors cursor-pointer"
                >
                  ลบ
                </button>
              </footer>
            </article>
          ))}
        </div>
      </section>

      {/* 11. PRODUCTION EQUIPMENT */}
      <section
        id="equipment"
        className="py-section px-gutter-md md:px-gutter-xl max-w-7xl mx-auto border-t border-outline-variant"
      >
        <div className="mb-gutter-xl">
          <span className="font-mono text-label-sm text-neon-lime">
            11 — PRODUCTION EQUIPMENT
          </span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface uppercase mt-1">
            TOOLS OF THE TRADE
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {EQUIPMENT_LIST.map((eq) => (
            <article
              key={eq.name}
              className="bg-bg-card border border-outline-variant hover:border-electric-blue rounded-xl p-gutter-lg flex flex-col gap-gutter-md h-full transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center text-neon-lime">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    {eq.icon}
                  </span>
                </div>
                <span className="font-mono text-label-sm text-electric-blue px-2.5 py-0.5 rounded-full bg-tertiary-20">
                  {eq.tag}
                </span>
              </div>
              <div>
                <h3 className="font-headline text-title-lg text-on-surface">{eq.name}</h3>
                <p className="font-mono text-label-sm text-primary-80 mt-0.5">{eq.en}</p>
                <p className="font-body text-body-md text-on-surface-variant mt-2">
                  {eq.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 12. CLOSING SECTION */}
      <section
        id="closing"
        className="py-section px-gutter-md md:px-gutter-xl max-w-7xl mx-auto border-t border-outline-variant"
      >
        <div className="relative rounded-2xl overflow-hidden border border-neon-purple bg-bg-card">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 p-gutter-xl flex flex-col gap-gutter-md">
              <span className="font-mono text-label-sm text-neon-lime">
                SUCCESS STORIES — FINALE
              </span>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface uppercase">
                EVERY SUCCESS HAS A STORY.
              </h2>
              <p className="font-headline text-headline-md text-neon-lime">
                “ทุกความสำเร็จ มีเรื่องราวที่รอการถ่ายทอด”
              </p>
              <p className="font-body text-body-md text-on-surface-variant">
                โครงการผลิตรายการโทรทัศน์ SUCCESS STORIES — BEYOND EDUCATION, INTO SUCCESS
              </p>
              <div className="pt-gutter-sm">
                <button
                  type="button"
                  onClick={() => scrollToSection('hero')}
                  className="inline-flex items-center gap-2 px-gutter-lg py-3 rounded-full bg-neon-lime text-on-secondary font-label text-label-lg hover:bg-secondary-90 transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    arrow_upward
                  </span>
                  <span>กลับขึ้นด้านบน</span>
                </button>
              </div>
            </div>
            <div className="lg:col-span-6 aspect-video lg:aspect-auto h-full bg-surface-container-high">
              <SmartImage
                src={HERO_IMAGES.closingDuo}
                alt="ผู้ให้สัมภาษณ์ตัวแทนทั้งสองสาขาวิชาในชุดเชฟสีขาวและชุดสูทสีดำ"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FLOATING BACK TO TOP BUTTON */}
      {showBackTop && (
        <button
          type="button"
          onClick={() => scrollToSection('hero')}
          aria-label="กลับขึ้นด้านบน"
          className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-neon-lime text-on-secondary border border-bg-void flex items-center justify-center hover:scale-105 transition-transform shadow-lg cursor-pointer"
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            arrow_upward
          </span>
        </button>
      )}

      {/* MODALS */}
      <StoryboardModal
        scene={selectedScene}
        onClose={() => setSelectedScene(null)}
        onSelectScene={setSelectedScene}
      />
      <TeaserModal open={teaserOpen} onClose={() => setTeaserOpen(false)} />
      <TeamMemberModal
        open={teamModalOpen}
        editingMember={editingMember}
        form={memberForm}
        onChangeForm={setMemberForm}
        onSave={saveTeamMember}
        onClose={() => setTeamModalOpen(false)}
      />
    </div>
  );
}

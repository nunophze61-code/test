export interface NavItem {
  id: string;
  label: string;
}

export interface ConceptPillar {
  num: string;
  title: string;
  desc: string;
  icon: string;
  accentClass: string;
  borderHoverClass: string;
  tagClass: string;
}

export interface ObjectiveItem {
  num: string;
  title: string;
  desc: string;
  icon: string;
}

export interface IntervieweeProfile {
  id: 'food' | 'tourism';
  code: string;
  heroBadge: string;
  heroTitle: string;
  heroRole: string;
  heroImage: string;
  name: string;
  department: string;
  role: string;
  image: string;
  accentColor: 'vivid-orange' | 'electric-blue';
  summary: string;
  tags: string[];
}

export interface FormatStep {
  step: string;
  title: string;
  desc: string;
  icon: string;
}

export interface StoryboardScene {
  scene: string;
  title: string;
  thTitle: string;
  image: string;
  desc: string;
  ratio: string;
  angle: string;
  movement: string;
  audio: string;
}

export type SchedulePhase = 'pre' | 'prod' | 'post';

export type ScheduleStatus = 'รอดำเนินการ' | 'กำลังดำเนินการ' | 'เสร็จสิ้น';

export interface ScheduleRow {
  no: string;
  date: string;
  time: string;
  task: string;
  location: string;
  owner: string;
  status: ScheduleStatus;
}

export type ScheduleData = Record<SchedulePhase, ScheduleRow[]>;

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  duty: string;
}

export interface EquipmentItem {
  name: string;
  en: string;
  desc: string;
  icon: string;
  tag: string;
}

export interface DepartmentShowcase {
  id: string;
  partLabel: string;
  title: string;
  image: string;
  alt: string;
  accent: 'vivid-orange' | 'electric-blue';
  items: string[];
  imageFirst: boolean;
}

export const HERO_IMAGES = {
  introStudio:
    'https://lh3.googleusercontent.com/aida/ALJJyrD7axLqtGH9QCX7SDwG0oe2tNd2fFaeXccAdhiLpv1mb7Qk1pzw-iyuYi0mQ4W3XiXHln8A28bC_Dplky-XSdb0jw8t_cSxRyUrizskh2dlmC2ONv1_n8SkJqRzHgN-ERX4Sc6M1QJ-zS7qBrwK4WaYWqM4EJtkUSwmAuazsJGcaXcDvmtTE8lM-A19zIOQuWEd_XXTRacaO6nsN2gnwrNNSXOGA5aNPyN1AxXtIQlVwnCJ3-JplpBKXkNxaEja',
  closingDuo:
    'https://lh3.googleusercontent.com/aida/ALJJyrCMcDk6BqNUk0JSVey6u0iXFRturHWaI8iI5yeY53M3p6aC7dVRaoNYwGznnXSrZ0j8UzHBesiB9TkoYwykMQCXxou0vO4K-OlLUOgTUJy0eCSVpjobAu-a5jYkIXgKKKWXhTMgmgSsYvTH-sR9eMUAYCpZ8XidsU_t1hPnbPEraL_uybWVJMHL_OdXKCO3D5MvM5OBIIOSTJR6-OzaGj-gB83PKWGQ7qGc0fNZ80WlAX8roA',
  teaserFrame:
    'https://lh3.googleusercontent.com/aida/ALJJyrDjDC5f3GklA700GsB-03g_iWLFEMZmuzxrZckGGVfR6wTlNsVNwSnIUfuaO4ZL1lXHpy4w5A6n3Pq9PpNzthas-KWdXiz0Uh0zfA431gVQ7oxZvACA3sFS8WDNVx_SA0wcEMhM-Aq5YsChwFm7fQvPLHu5i0ozergkqBBtnAzkjqZgpHA67lOr2l3I2DP4HVCpiNiA4Z52NVy7nI5mGn6WmpcVz22nQ2Rcp17Lv4SM7FNGwFe19gA',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'hero', label: 'หน้าหลัก' },
  { id: 'concept', label: 'แนวคิดรายการ' },
  { id: 'interviewees', label: 'ผู้ให้สัมภาษณ์' },
  { id: 'format', label: 'รูปแบบรายการ' },
  { id: 'storyboard', label: 'สตอรี่บอร์ด' },
  { id: 'schedule', label: 'แผนการผลิต' },
  { id: 'team', label: 'ทีมงาน' },
];

export const CONCEPT_PILLARS: ConceptPillar[] = [
  {
    num: '01',
    title: 'เส้นทางสู่ความสำเร็จ',
    desc: 'ถ่ายทอดประสบการณ์การเรียนรู้ ความมุ่งมั่น และการพัฒนาตนเองของนักศึกษา',
    icon: 'route',
    accentClass: 'text-neon-lime',
    borderHoverClass: 'hover:border-neon-lime',
    tagClass: 'bg-secondary-20 text-neon-lime',
  },
  {
    num: '02',
    title: 'พลังแห่งครอบครัว',
    desc: 'นำเสนอความรัก ความเข้าใจ และการสนับสนุนจากผู้ปกครอง',
    icon: 'favorite',
    accentClass: 'text-primary-80',
    borderHoverClass: 'hover:border-neon-purple',
    tagClass: 'bg-primary-20 text-primary-80',
  },
  {
    num: '03',
    title: 'ทักษะสู่การทำงาน',
    desc: 'สะท้อนความสามารถและทักษะวิชาชีพที่สามารถนำไปใช้ในการประกอบอาชีพจริง',
    icon: 'workspace_premium',
    accentClass: 'text-electric-blue',
    borderHoverClass: 'hover:border-electric-blue',
    tagClass: 'bg-tertiary-20 text-electric-blue',
  },
  {
    num: '04',
    title: 'แรงบันดาลใจสู่คนรุ่นใหม่',
    desc: 'ส่งต่อข้อคิดและประสบการณ์เพื่อสร้างแรงบันดาลใจให้กับนักศึกษารุ่นต่อไป',
    icon: 'bolt',
    accentClass: 'text-vivid-orange',
    borderHoverClass: 'hover:border-vivid-orange',
    tagClass: 'bg-accent-orange-20 text-vivid-orange',
  },
];

export const OBJECTIVES: ObjectiveItem[] = [
  {
    num: '01',
    title: 'ถ่ายทอดเรื่องราวนักศึกษา',
    desc: 'เพื่อถ่ายทอดเรื่องราวและประสบการณ์ของนักศึกษาที่ประสบความสำเร็จ',
    icon: 'auto_stories',
  },
  {
    num: '02',
    title: 'สะท้อนบทบาทผู้ปกครอง',
    desc: 'เพื่อสะท้อนบทบาทของผู้ปกครองที่มีส่วนสนับสนุนความสำเร็จ',
    icon: 'diversity_1',
  },
  {
    num: '03',
    title: 'เผยแพร่คุณค่าสายวิชาชีพ',
    desc: 'เพื่อเผยแพร่คุณค่าและศักยภาพของการจัดการศึกษาในสายวิชาชีพ',
    icon: 'school',
  },
  {
    num: '04',
    title: 'สร้างแรงบันดาลใจสู่ผู้ชม',
    desc: 'เพื่อสร้างแรงบันดาลใจให้แก่นักศึกษาและผู้ชมทั่วไป',
    icon: 'campaign',
  },
];

export const INITIAL_INTERVIEWEES: IntervieweeProfile[] = [
  {
    id: 'food',
    code: 'INTERVIEWEE 01 — FOOD & NUTRITION',
    heroBadge: 'ผู้ให้สัมภาษณ์ 01',
    heroTitle: 'ตัวแทนสาขาอาหารและโภชนาการ',
    heroRole: 'บทบาท: ผู้ให้สัมภาษณ์ (ชุดเชฟสีขาว)',
    heroImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrDOV6kGLK-MazpMEiOVO38X1E-RDhyJ3sRbidcrpgMU-jlUTzv45K-NnK83ilf5L6ksIeMYvObEFcg56cfDXgXeq9zYA80BDLytP4QhMmlXkILHFtDxMYrmz57-Y0HnXwlAtf5rADNbN4Rgq3Biul8IjFWHvShNkYUl1kR-qmXGklKQ078AMrSShpv_yH2o2LGmFQSBvTSoxVXrjNfNz8KcGOZHmaOowM4P01WYO-3JofA9tcTrktQ28l4',
    name: '[ชื่อ-นามสกุล ผู้ให้สัมภาษณ์ สาขาอาหารและโภชนาการ]',
    department: 'สาขาวิชาอาหารและโภชนาการ',
    role: 'ผู้ให้สัมภาษณ์',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBa8gLoZKABR6WHKZfuxDv2uaNLuey_xYyHrYOKKkyDP6o9rOU59M1v6ozgL09DunAw81eEYHoSOmbAnYe7D5aTrO6ZC0rXwaUysjb2nPGqU-Xp7v3bIl3YJa4vSucedYuyXrFSMzJqLUSLAQbFLYfwa41Dq5jEVZKyewWPBsZ_56w2ChJvwuQnBON3fy-3MKIShwz2twM9lC3s65XK4OXVXJiVYATADvCTabITQHheoE2fdRgjzgbP9ViQxtbioA',
    accentColor: 'vivid-orange',
    summary:
      'ตัวแทนนักศึกษาสายอาชีพด้านอาหารและโภชนาการ ผู้เชี่ยวชาญด้านการเตรียมวัตถุดิบ การประกอบอาหาร และศิลปะการจัดจานระดับมืออาชีพ',
    tags: ['อาหารและโภชนาการ', 'อุปกรณ์ครัว', 'การประกอบอาหาร'],
  },
  {
    id: 'tourism',
    code: 'INTERVIEWEE 02 — TOURISM',
    heroBadge: 'ผู้ให้สัมภาษณ์ 02',
    heroTitle: 'ตัวแทนสาขาการท่องเที่ยว',
    heroRole: 'บทบาท: ผู้ให้สัมภาษณ์ (ชุดสูทสีดำ)',
    heroImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrBkoGqRp_MdCKDsFdqHNvqaLWOOKck2TuV5IteMLxKJwgWZSm0mWvFfH28gKM7FuBYaJt7qBW9YB8mhPFYMvYGeR1E3EBNmAvSFFSACWpZz2mmCCm4lK1cIUei9Sj59uVUP1atMNKV4Usv1R9zGuP9RXapkFC4CgOyiXdCOhOCIwdp1Jd-VsEx0CcTx4AAmFhAGM-nVUlrwW8vfFEZnYz2q8UcBw-4RxvFvCFNfR8lYeMISvpUYlPmikMYd02A8EYd2',
    name: '[ชื่อ-นามสกุล ผู้ให้สัมภาษณ์ สาขาการท่องเที่ยว]',
    department: 'สาขาวิชาการท่องเที่ยว',
    role: 'ผู้ให้สัมภาษณ์',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBkoGqRp_MdCKDsFdqHNvqaLWOOKck2TuV5IteMLxKJwgWZSm0mWvFfH28gKM7FuBYaJt7qBW9YB8mhPFYMvYGeR1E3EBNmAvSFFSACWpZz2mmCCm4lK1cIUei9Sj59uVUP1atMNKV4Usv1R9zGuP9RXapkFC4CgOyiXdCOhOCIwdp1Jd-VsEx0CcTx4AAmFhAGM-nVUlrwW8vfFEZnYz2q8UcBw-4RxvFvCFNfR8lYeMISvpUYlPmikMYd02A8EYd2',
    accentColor: 'electric-blue',
    summary:
      'ตัวแทนนักศึกษาสายอาชีพด้านการท่องเที่ยวและการโรงแรม ถ่ายทอดบุคลิกภาพความเป็นมืออาชีพ งานบริการ และการจัดการประสบการณ์ผู้มาเยือน',
    tags: ['โรงแรมและบริการ', 'การเดินทาง', 'งานบริการ'],
  },
];

export const FORMAT_STEPS: FormatStep[] = [
  {
    step: '01',
    title: 'เปิดรายการ',
    desc: 'แนะนำชื่อรายการและประเด็นที่จะนำเสนอ',
    icon: 'movie_filter',
  },
  {
    step: '02',
    title: 'แนะนำแขกรับเชิญ',
    desc: 'นำเสนอประวัติและแนะนำผู้ให้สัมภาษณ์',
    icon: 'badge',
  },
  {
    step: '03',
    title: 'เส้นทางสู่ความสำเร็จ',
    desc: 'สัมภาษณ์นักศึกษาเกี่ยวกับประสบการณ์การศึกษา ความท้าทาย และความสำเร็จ',
    icon: 'trending_up',
  },
  {
    step: '04',
    title: 'เบื้องหลังความสำเร็จ',
    desc: 'สัมภาษณ์เกี่ยวกับประสบการณ์การทำงานและการฝึกทักษะวิชาชีพ',
    icon: 'engineering',
  },
  {
    step: '05',
    title: 'พลังจากครอบครัว',
    desc: 'สัมภาษณ์ผู้ปกครองเกี่ยวกับการสนับสนุนและการเลี้ยงดู',
    icon: 'volunteer_activism',
  },
  {
    step: '06',
    title: 'บทสรุปและแรงบันดาลใจ',
    desc: 'สรุปประเด็นสำคัญและข้อคิดจากเรื่องราวที่นำเสนอ',
    icon: 'auto_awesome',
  },
];

export const STORYBOARD_SCENES: StoryboardScene[] = [
  {
    scene: 'SCENE 01',
    title: 'OPENING TITLE',
    thTitle: 'ภาพเปิดรายการ',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDjDC5f3GklA700GsB-03g_iWLFEMZmuzxrZckGGVfR6wTlNsVNwSnIUfuaO4ZL1lXHpy4w5A6n3Pq9PpNzthas-KWdXiz0Uh0zfA431gVQ7oxZvACA3sFS8WDNVx_SA0wcEMhM-Aq5YsChwFm7fQvPLHu5i0ozergkqBBtnAzkjqZgpHA67lOr2l3I2DP4HVCpiNiA4Z52NVy7nI5mGn6WmpcVz22nQ2Rcp17Lv4SM7FNGwFe19gA',
    desc: 'ภาพเปิดรายการ แสดงชื่อ SUCCESS STORIES พร้อมโมชั่นกราฟิกและเอกลักษณ์ของรายการ',
    ratio: '16:9 (1920 × 1080 px)',
    angle: 'Graphic Motion / Eye-Level Frame',
    movement: 'Kinetic Zoom & Light Sweep',
    audio: 'ดนตรีประกอบจังหวะโมเดิร์นบีท + Sound Effect สัญลักษณ์รายการ',
  },
  {
    scene: 'SCENE 02',
    title: 'INTRODUCTION',
    thTitle: 'แนะนำรายการและผู้ให้สัมภาษณ์',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCMr-TmhIZwkslgwsj75MFJxZd3HcRQqlH7danR_TEsZFli6Q_a89nt7yC8vDm5DaZrDNhRq7FmXJfzMvDBHklpUnWVgrhWi8yc9JJUzErA0KGPUVe0OiU-UIZHeOoA4zJibSi2GO-egJzK8UokkIytm8ybnEGAPbsTj0z5K-Yds5hqY_rgZI88pYOQUFrfwPVqUr3b9lIC___m9-XDZYnB3KH0ZHJBr9nTyA2X9aleHzQ1g-uKDCJv',
    desc: 'ภาพแนะนำรายการและแนะนำบุคคลผู้ให้สัมภาษณ์ทั้งสองสาขาวิชาในบรรยากาศสตูดิโอ',
    ratio: '16:9 (1920 × 1080 px)',
    angle: 'Wide Shot (WS) / Two-Shot',
    movement: 'Slow Dolly In (เดินกล้องเข้าหาอย่างนุ่มนวล)',
    audio: 'เสียงบรรยายเปิดรายการ (Voice Over) + Ambient Studio Tone',
  },
  {
    scene: 'SCENE 03',
    title: 'STUDENT INTERVIEW',
    thTitle: 'สัมภาษณ์นักศึกษาที่ประสบความสำเร็จ',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrB-Gyfod73gt_uWJHD99DR2NZHVizkne-p96LNp8WxujJHl2cY4bNebw9a360gXBSEyhfQeMP-CliFiER_0ULuZcacWloFxWycgOEiF3CBMoaUv2yekfdAm5zXo_ARas7PymDzEfmRJj7cCKYXhFa-b1GTNi5L4YtEeGSGpbYpEVOt5s9kw65H171TicdMIwmBKetQ40WTgS3hV2D8J40TH77RimjbYXb5claxngk5zKBsRa1KBkt00bzxp1A',
    desc: 'ภาพการสัมภาษณ์นักศึกษาที่ประสบความสำเร็จ พร้อมบรรยากาศการสนทนาที่จริงใจ',
    ratio: '16:9 (1920 × 1080 px)',
    angle: 'Medium Close-Up (MCU)',
    movement: 'Static Camera A + Subtle Slider Camera B',
    audio: 'เสียงสนทนาผู้ให้สัมภาษณ์ (ไมโครโฟนไร้สาย) + ดนตรีคลอเบาๆ',
  },
  {
    scene: 'SCENE 04',
    title: 'FOOD & NUTRITION',
    thTitle: 'นำเสนอผลงานด้านอาหาร',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBYg43jCWjGrWnJIElinBY-g4vKbSVhD4dk6x18N38ts5EVGesA9XEc2O0pMmeBHu_KyFhnQevcER-1RlgvsGNmu5UZbsd3GkyMis8WsPs4sN0QzsnrGqzM20dbO_gJM5FY7puJ1f16sL__JRBHhDbSrLWlRk8g8P9d7RlhRKZbCRhUfd22Xev-W2M5Vvy2f-LxUQ3D9SMSj9Y8AZarVJ8d9tQDw2dj1pYXf4hIMljEzi1A4Jz18g',
    desc: 'ภาพการนำเสนอผลงานด้านอาหาร การประกอบอาหาร และกิจกรรมภายในห้องปฏิบัติการ',
    ratio: '16:9 (1920 × 1080 px)',
    angle: 'Close-Up (CU) & High-Angle Top Shot',
    movement: 'Handheld Dynamic Follow + Rack Focus',
    audio: 'เสียงประกอบการทำอาหารจริง (Foley) + เสียงบรรยายประสบการณ์',
  },
  {
    scene: 'SCENE 05',
    title: 'TOURISM',
    thTitle: 'นำเสนอผลงานด้านการท่องเที่ยว',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrA6Kybkjia7aEu_w5bcOIi6Pc0k7Lh4S-ps1f6oS6FJ71JCXn7BHEM5I99hSIxzdO--sjQnp6HQOU0hbzdbekeztNMDPVy0nsTMY5xX-e7d1yhaZINZuOmdWQ_cfVN1pc1JEu5GY6Zh4wLpATrjdSFxdKejYb1xu7fOC65yeyS3KREvOHExgwzhBmN5ZwJt8KFLtZqTh2SONkyA8JMJPK89Gi8OKcnjvJ6o1_GI1shmKHpJsN-ih5_6C7I',
    desc: 'ภาพการนำเสนอผลงานด้านการท่องเที่ยว การบริการ และประสบการณ์วิชาชีพ',
    ratio: '16:9 (1920 × 1080 px)',
    angle: 'Medium Shot (MS) / Over-the-Shoulder',
    movement: 'Gimbal Tracking Shot (เคลื่อนที่ตามการบริการ)',
    audio: 'เสียงต้อนรับและสนทนาในงานบริการ + ดนตรีจังหวะอบอุ่น',
  },
  {
    scene: 'SCENE 06',
    title: 'CLOSING',
    thTitle: 'สรุปเรื่องราวและปิดท้ายรายการ',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrA0kxlZaxZ58CnpiX21nGrMUQzPgcFr-iqzgVaVwvuvx_GpqKu_5FPmUZvF7NG9fDfZdSkHMnrJBM9ihoRd3aTu_9gowuuC_h40npL2o3jRBXsPe25ab_emzJja-kSLd_HFMPhTU8WQDJpEA9iyDjAZk0eLgJLiLGVhjlAXiGZxp6KPW8NsxMYucp68pIZWck44QWANn-Hbt61VCxqWa2OGHrYFPOi1LpnWMRZ1DN0IigKajMsox4om6g',
    desc: 'ภาพสรุปเรื่องราวและปิดท้ายรายการด้วยข้อความสร้างแรงบันดาลใจจากผู้ให้สัมภาษณ์และครอบครัว',
    ratio: '16:9 (1920 × 1080 px)',
    angle: 'Wide Shot (WS) -> Slow Pull Back',
    movement: 'Slow Zoom Out & Fade to End Credit',
    audio: 'ดนตรีปิดท้ายที่สร้างแรงบันดาลใจ + ข้อความสรุปจากผู้ให้สัมภาษณ์',
  },
];

export const INITIAL_SCHEDULE: ScheduleData = {
  pre: [
    { no: '01', date: '[วันที่ตัวอย่าง]', time: '[เวลาตัวอย่าง]', task: 'วางแผนแนวคิดรายการ', location: '[สถานที่ตัวอย่าง]', owner: '[ผู้รับผิดชอบ]', status: 'รอดำเนินการ' },
    { no: '02', date: '[วันที่ตัวอย่าง]', time: '[เวลาตัวอย่าง]', task: 'พัฒนาเนื้อหาและเขียนบท', location: '[สถานที่ตัวอย่าง]', owner: '[ผู้รับผิดชอบ]', status: 'รอดำเนินการ' },
    { no: '03', date: '[วันที่ตัวอย่าง]', time: '[เวลาตัวอย่าง]', task: 'จัดทำสตอรี่บอร์ด', location: '[สถานที่ตัวอย่าง]', owner: '[ผู้รับผิดชอบ]', status: 'รอดำเนินการ' },
    { no: '04', date: '[วันที่ตัวอย่าง]', time: '[เวลาตัวอย่าง]', task: 'เตรียมผู้ให้สัมภาษณ์', location: '[สถานที่ตัวอย่าง]', owner: '[ผู้รับผิดชอบ]', status: 'รอดำเนินการ' },
    { no: '05', date: '[วันที่ตัวอย่าง]', time: '[เวลาตัวอย่าง]', task: 'สำรวจสถานที่ถ่ายทำ', location: '[สถานที่ตัวอย่าง]', owner: '[ผู้รับผิดชอบ]', status: 'รอดำเนินการ' },
    { no: '06', date: '[วันที่ตัวอย่าง]', time: '[เวลาตัวอย่าง]', task: 'จัดเตรียมอุปกรณ์', location: '[สถานที่ตัวอย่าง]', owner: '[ผู้รับผิดชอบ]', status: 'รอดำเนินการ' },
  ],
  prod: [
    { no: '01', date: '[วันที่ตัวอย่าง]', time: '[เวลาตัวอย่าง]', task: 'จัดเตรียมสถานที่และอุปกรณ์', location: '[สถานที่ตัวอย่าง]', owner: '[ผู้รับผิดชอบ]', status: 'รอดำเนินการ' },
    { no: '02', date: '[วันที่ตัวอย่าง]', time: '[เวลาตัวอย่าง]', task: 'บันทึกภาพการสัมภาษณ์', location: '[สถานที่ตัวอย่าง]', owner: '[ผู้รับผิดชอบ]', status: 'รอดำเนินการ' },
    { no: '03', date: '[วันที่ตัวอย่าง]', time: '[เวลาตัวอย่าง]', task: 'ถ่ายทำภาพประกอบด้านอาหาร', location: '[สถานที่ตัวอย่าง]', owner: '[ผู้รับผิดชอบ]', status: 'รอดำเนินการ' },
    { no: '04', date: '[วันที่ตัวอย่าง]', time: '[เวลาตัวอย่าง]', task: 'ถ่ายทำภาพประกอบด้านการท่องเที่ยว', location: '[สถานที่ตัวอย่าง]', owner: '[ผู้รับผิดชอบ]', status: 'รอดำเนินการ' },
    { no: '05', date: '[วันที่ตัวอย่าง]', time: '[เวลาตัวอย่าง]', task: 'บันทึกภาพบรรยากาศและกิจกรรม', location: '[สถานที่ตัวอย่าง]', owner: '[ผู้รับผิดชอบ]', status: 'รอดำเนินการ' },
    { no: '06', date: '[วันที่ตัวอย่าง]', time: '[เวลาตัวอย่าง]', task: 'ตรวจสอบคุณภาพไฟล์ภาพและเสียง', location: '[สถานที่ตัวอย่าง]', owner: '[ผู้รับผิดชอบ]', status: 'รอดำเนินการ' },
  ],
  post: [
    { no: '01', date: '[วันที่ตัวอย่าง]', time: '[เวลาตัวอย่าง]', task: 'ตัดต่อวิดีโอ', location: '[สถานที่ตัวอย่าง]', owner: '[ผู้รับผิดชอบ]', status: 'รอดำเนินการ' },
    { no: '02', date: '[วันที่ตัวอย่าง]', time: '[เวลาตัวอย่าง]', task: 'ปรับแต่งสีภาพ', location: '[สถานที่ตัวอย่าง]', owner: '[ผู้รับผิดชอบ]', status: 'รอดำเนินการ' },
    { no: '03', date: '[วันที่ตัวอย่าง]', time: '[เวลาตัวอย่าง]', task: 'ออกแบบกราฟิกประกอบรายการ', location: '[สถานที่ตัวอย่าง]', owner: '[ผู้รับผิดชอบ]', status: 'รอดำเนินการ' },
    { no: '04', date: '[วันที่ตัวอย่าง]', time: '[เวลาตัวอย่าง]', task: 'สร้างโมชั่นกราฟิก', location: '[สถานที่ตัวอย่าง]', owner: '[ผู้รับผิดชอบ]', status: 'รอดำเนินการ' },
    { no: '05', date: '[วันที่ตัวอย่าง]', time: '[เวลาตัวอย่าง]', task: 'ออกแบบไตเติลและเครดิต', location: '[สถานที่ตัวอย่าง]', owner: '[ผู้รับผิดชอบ]', status: 'รอดำเนินการ' },
    { no: '06', date: '[วันที่ตัวอย่าง]', time: '[เวลาตัวอย่าง]', task: 'มิกซ์เสียง', location: '[สถานที่ตัวอย่าง]', owner: '[ผู้รับผิดชอบ]', status: 'รอดำเนินการ' },
    { no: '07', date: '[วันที่ตัวอย่าง]', time: '[เวลาตัวอย่าง]', task: 'ตรวจสอบและส่งมอบผลงาน', location: '[สถานที่ตัวอย่าง]', owner: '[ผู้รับผิดชอบ]', status: 'รอดำเนินการ' },
  ],
};

export const DEPARTMENT_SHOWCASES: DepartmentShowcase[] = [
  {
    id: 'food',
    partLabel: 'PART 01 — FOOD & NUTRITION',
    title: 'สาขาอาหารและโภชนาการ',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrChYwBGkUnrQLvR3TmYUHfoLY6BK4QjS5ilnBPKfEQFPsM_8umwOPt4r9FA_4x7zPW4ZWcYM5mW90Ou80rRsQhmoOZ_-s7EwiBJ-qCtwdH7UL8RQCPT3n97wwXJz2pgteMMkUuZmkAq7ZBZrOgYmNKQnV1yq-U6LXLPawJU4p6xSF3SHHQHzfxzzkBT84BjMqXmBwrP6u7IHRQJqXoQhduq-jJtdd-OAWvOw77enPiK-ZHOJbeEadbS5GVB',
    alt: 'การถ่ายทำสาขาอาหารและโภชนาการ',
    accent: 'vivid-orange',
    items: [
      'การเตรียมวัตถุดิบ',
      'การประกอบอาหาร',
      'การสาธิตการทำอาหาร',
      'การจัดตกแต่งอาหาร',
      'การจัดจานและนำเสนออาหาร',
      'การฝึกปฏิบัติงานในห้องครัว',
    ],
    imageFirst: true,
  },
  {
    id: 'tourism',
    partLabel: 'PART 02 — TOURISM',
    title: 'สาขาการท่องเที่ยว',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrB7UkGYmugnLMFPt9W4O3YveyKBIZFpGzVRZeLM9KCmPJI8JGPsL4HEvyaY2-PJBjXIy3CXEXqLWgPQ-5KulkWzL86m69B7zgBa8CHbsSd_AKctztPLHRmtyTo2vNr6u1NR4TnJnX_I--yCm0TONr5khjyD08X_u306x8tuVF1OE_RUiwp3expBqa_rFpRKMDJcclIeZCaHwQBnRblj_qHUwW7LE9Cb36U2qA-WqDbLD59MlZXCGdxqR9bJAg',
    alt: 'การถ่ายทำสาขาการท่องเที่ยวและการโรงแรม',
    accent: 'electric-blue',
    items: [
      'การต้อนรับและการบริการ',
      'การให้ข้อมูลด้านการท่องเที่ยว',
      'งานโรงแรมและการบริการ',
      'การจัดการประสบการณ์ผู้ใช้บริการ',
      'การฝึกทักษะด้านการสื่อสาร',
      'การฝึกปฏิบัติงานด้านการท่องเที่ยว',
    ],
    imageFirst: false,
  },
];

export const TEAM_ROLES: string[] = [
  'ผู้กำกับรายการ',
  'ผู้อำนวยการผลิต',
  'ผู้เขียนบท',
  'ช่างภาพ',
  'ผู้ควบคุมกล้อง',
  'ทีมจัดแสง',
  'ทีมบันทึกเสียง',
  'ผู้ตัดต่อวิดีโอ',
  'นักออกแบบโมชั่นกราฟิก',
  'นักออกแบบกราฟิก',
  'ผู้ประสานงานการผลิต',
];

export const INITIAL_TEAM: TeamMember[] = [
  { id: 1, name: '[ชื่อ-นามสกุล สมาชิก 01]', role: 'ผู้กำกับรายการ', duty: 'กำกับภาพรวมการเล่าเรื่อง จังหวะการสัมภาษณ์ และทิศทางสร้างสรรค์ของรายการ' },
  { id: 2, name: '[ชื่อ-นามสกุล สมาชิก 02]', role: 'ผู้อำนวยการผลิต', duty: 'บริหารแผนการผลิต งบประมาณ ตารางถ่ายทำ และการประสานงานทุกฝ่าย' },
  { id: 3, name: '[ชื่อ-นามสกุล สมาชิก 03]', role: 'ผู้เขียนบท', duty: 'พัฒนาโครงเรื่อง สคริปต์คำถามสัมภาษณ์ และบทบรรยายตลอดรายการ' },
  { id: 4, name: '[ชื่อ-นามสกุล สมาชิก 04]', role: 'ช่างภาพ', duty: 'ออกแบบภาพ จัดองค์ประกอบเฟรม และถ่ายทำภาพนิ่งเบื้องหลังการผลิต' },
  { id: 5, name: '[ชื่อ-นามสกุล สมาชิก 05]', role: 'ผู้ควบคุมกล้อง', duty: 'ควบคุมกล้องวิดีโอหลักและกล้องรองตามมุมกล้องในสตอรี่บอร์ด' },
  { id: 6, name: '[ชื่อ-นามสกุล สมาชิก 06]', role: 'ทีมจัดแสง', duty: 'ออกแบบและติดตั้งไฟสตูดิโอให้ได้อารมณ์ภาพแบบ Cinematic' },
  { id: 7, name: '[ชื่อ-นามสกุล สมาชิก 07]', role: 'ทีมบันทึกเสียง', duty: 'ติดตั้งไมโครโฟนไร้สายและควบคุมคุณภาพเสียงสนทนาตลอดการถ่ายทำ' },
  { id: 8, name: '[ชื่อ-นามสกุล สมาชิก 08]', role: 'ผู้ตัดต่อวิดีโอ', duty: 'ลำดับภาพ ปรับแต่งสี (Color Grading) และมิกซ์เสียงในขั้นหลังการผลิต' },
  { id: 9, name: '[ชื่อ-นามสกุล สมาชิก 09]', role: 'นักออกแบบโมชั่นกราฟิก', duty: 'สร้างไตเติลเปิดรายการ กราฟิกเคลื่อนไหว และเอฟเฟกต์ประกอบฉาก' },
  { id: 10, name: '[ชื่อ-นามสกุล สมาชิก 10]', role: 'นักออกแบบกราฟิก', duty: 'ออกแบบอัตลักษณ์ภาพ สติกเกอร์กราฟิก ลายเส้น Doodle และเครดิตท้ายรายการ' },
  { id: 11, name: '[ชื่อ-นามสกุล สมาชิก 11]', role: 'ผู้ประสานงานการผลิต', duty: 'ประสานงานผู้ให้สัมภาษณ์ ผู้ปกครอง สถานที่ และคิวถ่ายทำ' },
];

export const EQUIPMENT_LIST: EquipmentItem[] = [
  { name: 'กล้องถ่ายวิดีโอ', en: 'Cinema Camera', desc: 'บันทึกภาพความละเอียดสูงระดับ 4K สำหรับฉากสัมภาษณ์และภาพประกอบสาขาวิชา', icon: 'videocam', tag: 'VIDEO' },
  { name: 'ขาตั้งกล้อง', en: 'Fluid Head Tripod', desc: 'รองรับการแพนและทิลต์กล้องอย่างนุ่มนวลเพื่อความนิ่งระดับมืออาชีพ', icon: 'camera_enhance', tag: 'SUPPORT' },
  { name: 'ไมโครโฟนไร้สาย', en: 'Wireless Lavalier Mic', desc: 'รับเสียงสนทนาของผู้ให้สัมภาษณ์และผู้ปกครองอย่างคมชัด ไร้สายรบกวน', icon: 'mic', tag: 'AUDIO' },
  { name: 'อุปกรณ์จัดแสง', en: 'Studio LED Lighting Kit', desc: 'สร้างแสงหลักและแสงริมไลท์สีม่วง-เขียวนีออนเพื่อมิติภาพแบบ Cinematic', icon: 'wb_incandescent', tag: 'LIGHTING' },
  { name: 'เครื่องผสมเสียง', en: 'Audio Mixer', desc: 'ควบคุมระดับเสียงหลายแชนแนลแบบเรียลไทม์ระหว่างการบันทึกเทป', icon: 'tune', tag: 'AUDIO' },
  { name: 'อุปกรณ์สลับภาพ', en: 'Video Switcher', desc: 'สลับมุมกล้องหลายตัวพร้อมกันเพื่อความต่อเนื่องของบทสนทนา', icon: 'switch_video', tag: 'PRODUCTION' },
  { name: 'คอมพิวเตอร์สำหรับตัดต่อ', en: 'Editing Workstation', desc: 'ประมวลผลตัดต่อวิดีโอ ปรับสี และเรนเดอร์โมชั่นกราฟิกความเร็วสูง', icon: 'desktop_windows', tag: 'POST' },
  { name: 'อุปกรณ์บันทึกเสียง', en: 'Field Audio Recorder', desc: 'บันทึกเสียงสำรองคุณภาพสูงและเสียงบรรยากาศห้องปฏิบัติการจริง', icon: 'graphic_eq', tag: 'AUDIO' },
];

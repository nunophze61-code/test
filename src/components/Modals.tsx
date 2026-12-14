import { useEffect, useRef, useState } from 'react';
import {
  STORYBOARD_SCENES,
  StoryboardScene,
  TEAM_ROLES,
  TeamMember,
} from '../data/presentationData';
import { SmartImage } from './SmartImage';

interface StoryboardModalProps {
  scene: StoryboardScene | null;
  onClose: () => void;
  onSelectScene: (scene: StoryboardScene) => void;
}

export function StoryboardModal({
  scene,
  onClose,
  onSelectScene,
}: StoryboardModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (scene) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [scene]);

  const currentIdx = scene
    ? STORYBOARD_SCENES.findIndex((s) => s.scene === scene.scene)
    : -1;
  const prevScene =
    currentIdx > 0 ? STORYBOARD_SCENES[currentIdx - 1] : null;
  const nextScene =
    currentIdx >= 0 && currentIdx < STORYBOARD_SCENES.length - 1
      ? STORYBOARD_SCENES[currentIdx + 1]
      : null;

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(ev) => {
        if (ev.target === dialogRef.current) onClose();
      }}
      className="m-auto bg-bg-card text-on-surface border border-neon-lime rounded-2xl p-gutter-lg md:p-gutter-xl max-w-3xl w-[calc(100%-2rem)] shadow-2xl"
    >
      {scene && (
        <div className="flex flex-col gap-gutter-md">
          <div className="flex items-start justify-between gap-gutter-md">
            <div>
              <span className="font-mono text-label-sm text-neon-lime">
                {scene.scene} • {scene.ratio}
              </span>
              <h3 className="font-display text-headline-lg text-on-surface mt-0.5">
                {scene.title} — {scene.thTitle}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="ปิดหน้าต่าง"
              className="w-10 h-10 rounded-full bg-surface-container-high border border-outline-variant text-on-surface hover:text-neon-lime hover:border-neon-lime flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          <div className="aspect-video rounded-xl overflow-hidden border border-outline-variant bg-surface-container-high">
            <SmartImage
              src={scene.image}
              alt={`${scene.scene} — ${scene.title}`}
              className="w-full h-full object-cover"
            />
          </div>

          <p className="font-body text-body-lg text-on-surface">{scene.desc}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md bg-surface-container-high p-gutter-md rounded-xl border border-outline-variant">
            <div>
              <span className="font-mono text-label-sm text-electric-blue">
                มุมกล้อง (CAMERA ANGLE)
              </span>
              <p className="font-body text-body-md text-on-surface mt-0.5">
                {scene.angle}
              </p>
            </div>
            <div>
              <span className="font-mono text-label-sm text-primary-80">
                การเคลื่อนกล้อง (MOVEMENT)
              </span>
              <p className="font-body text-body-md text-on-surface mt-0.5">
                {scene.movement}
              </p>
            </div>
            <div className="md:col-span-2">
              <span className="font-mono text-label-sm text-vivid-orange">
                เสียงประกอบและบทสนทนา (AUDIO &amp; DIALOGUE)
              </span>
              <p className="font-body text-body-md text-on-surface mt-0.5">
                {scene.audio}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-gutter-sm border-t border-outline-variant gap-gutter-sm">
            <button
              type="button"
              disabled={!prevScene}
              onClick={() => prevScene && onSelectScene(prevScene)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-high text-on-surface font-label text-label-sm hover:text-neon-lime disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chevron_left
              </span>
              <span>{prevScene ? prevScene.scene : 'ฉากแรก'}</span>
            </button>
            <span className="font-mono text-label-sm text-on-surface-variant tabular-nums">
              {currentIdx + 1} / {STORYBOARD_SCENES.length}
            </span>
            <button
              type="button"
              disabled={!nextScene}
              onClick={() => nextScene && onSelectScene(nextScene)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-high text-on-surface font-label text-label-sm hover:text-neon-lime disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <span>{nextScene ? nextScene.scene : 'ฉากสุดท้าย'}</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chevron_right
              </span>
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}

interface TeaserModalProps {
  open: boolean;
  onClose: () => void;
}

export function TeaserModal({ open, onClose }: TeaserModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [frameIndex, setFrameIndex] = useState(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) dialog.showModal();
    } else {
      setIsPlaying(false);
      setFrameIndex(0);
      if (dialog.open) dialog.close();
    }
  }, [open]);

  useEffect(() => {
    if (!open || !isPlaying) return;
    const timer = window.setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % STORYBOARD_SCENES.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [open, isPlaying]);

  const activeFrame = STORYBOARD_SCENES[frameIndex];

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(ev) => {
        if (ev.target === dialogRef.current) onClose();
      }}
      className="m-auto bg-bg-card text-on-surface border border-neon-purple rounded-2xl p-gutter-lg md:p-gutter-xl max-w-2xl w-[calc(100%-2rem)] shadow-2xl"
    >
      <div className="flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-md">
          <h3 className="font-headline text-headline-md text-on-surface">
            ตัวอย่างบรรยากาศรายการ SUCCESS STORIES
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่าง"
            className="w-10 h-10 rounded-full bg-surface-container-high border border-outline-variant text-on-surface hover:text-neon-lime flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="relative aspect-video rounded-xl overflow-hidden border border-neon-lime bg-surface-container-high">
          <SmartImage
            src={activeFrame.image}
            alt={`${activeFrame.scene} — ${activeFrame.title}`}
            className="w-full h-full object-cover transition-opacity duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-void/90 via-bg-void/45 to-transparent flex flex-col items-center justify-center gap-2 p-gutter-md text-center">
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'หยุดการแสดงตัวอย่าง' : 'เล่นตัวอย่างสไลด์โชว์'}
              className="w-16 h-16 rounded-full bg-neon-lime/95 text-on-secondary flex items-center justify-center hover:scale-105 transition-transform cursor-pointer shadow-lg"
            >
              <span className="material-symbols-outlined text-4xl" aria-hidden="true">
                {isPlaying ? 'pause' : 'play_arrow'}
              </span>
            </button>
            <p className="font-headline text-title-lg text-on-surface mt-1">
              SUCCESS STORIES — BEYOND EDUCATION, INTO SUCCESS
            </p>
            <p className="font-body text-body-md text-on-surface-variant max-w-md">
              {isPlaying
                ? `${activeFrame.scene}: ${activeFrame.thTitle} (${activeFrame.angle})`
                : 'พื้นที่สำหรับฝังไฟล์วิดีโอทีเซอร์จริงหลังเสร็จสิ้นขั้น Post-Production (กดปุ่มเพื่อจำลองลำดับฉาก)'}
            </p>
          </div>
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
            <span className="px-2.5 py-1 rounded-full bg-bg-void/90 border border-outline-variant font-mono text-label-sm text-neon-lime">
              {activeFrame.scene}
            </span>
            <div className="flex items-center gap-1.5">
              {STORYBOARD_SCENES.map((sc, idx) => (
                <button
                  key={sc.scene}
                  type="button"
                  onClick={() => setFrameIndex(idx)}
                  aria-label={`เลือกฉาก ${sc.scene}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === frameIndex
                      ? 'w-6 bg-neon-lime'
                      : 'w-2 bg-on-surface/40 hover:bg-on-surface/75'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}

interface TeamMemberModalProps {
  open: boolean;
  editingMember: TeamMember | null;
  form: { name: string; role: string; duty: string };
  onChangeForm: (form: { name: string; role: string; duty: string }) => void;
  onSave: (ev: React.FormEvent) => void;
  onClose: () => void;
}

export function TeamMemberModal({
  open,
  editingMember,
  form,
  onChangeForm,
  onSave,
  onClose,
}: TeamMemberModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(ev) => {
        if (ev.target === dialogRef.current) onClose();
      }}
      className="m-auto bg-bg-card text-on-surface border border-neon-lime rounded-2xl p-gutter-lg md:p-gutter-xl max-w-lg w-[calc(100%-2rem)] shadow-2xl"
    >
      <form onSubmit={onSave} className="flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-md">
          <h3 className="font-headline text-headline-md text-on-surface">
            {editingMember ? 'แก้ไขข้อมูลสมาชิกทีมงาน' : 'เพิ่มสมาชิกทีมงานใหม่'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่าง"
            className="w-9 h-9 rounded-full bg-surface-container-high text-on-surface hover:text-neon-lime flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div>
          <label
            htmlFor="member-name"
            className="block font-label text-label-lg text-on-surface mb-1"
          >
            ชื่อและนามสกุล
          </label>
          <input
            id="member-name"
            type="text"
            required
            value={form.name}
            onChange={(ev) => onChangeForm({ ...form, name: ev.target.value })}
            className="w-full rounded-DEFAULT bg-surface-container-high border border-outline-variant focus:border-neon-lime focus:outline-none text-on-surface px-3 py-2 font-body text-body-md"
          />
        </div>

        <div>
          <label
            htmlFor="member-role"
            className="block font-label text-label-lg text-on-surface mb-1"
          >
            ตำแหน่ง
          </label>
          <select
            id="member-role"
            value={form.role}
            onChange={(ev) => onChangeForm({ ...form, role: ev.target.value })}
            className="w-full rounded-DEFAULT bg-surface-container-high border border-outline-variant focus:border-neon-lime focus:outline-none text-on-surface px-3 py-2 font-body text-body-md"
          >
            {TEAM_ROLES.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="member-duty"
            className="block font-label text-label-lg text-on-surface mb-1"
          >
            หน้าที่รับผิดชอบ
          </label>
          <textarea
            id="member-duty"
            rows={3}
            required
            value={form.duty}
            onChange={(ev) => onChangeForm({ ...form, duty: ev.target.value })}
            className="w-full rounded-DEFAULT bg-surface-container-high border border-outline-variant focus:border-neon-lime focus:outline-none text-on-surface px-3 py-2 font-body text-body-md"
          />
        </div>

        <div className="flex justify-end gap-gutter-sm pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-full bg-surface-container-high text-on-surface hover:text-neon-lime font-label text-label-lg transition-colors cursor-pointer"
          >
            ยกเลิก
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-full bg-neon-lime text-on-secondary hover:bg-secondary-90 font-label text-label-lg transition-colors cursor-pointer"
          >
            บันทึกข้อมูล
          </button>
        </div>
      </form>
    </dialog>
  );
}

import { useSensor } from '../context/SensorContext.jsx'
import { useLang } from '../context/LangContext.jsx'
import { ALERT_LEVELS, getAlertLevel, getTierColors } from '../utils/wbgtLogic.js'
import { Thermometer, Info } from 'lucide-react'

/**
 * ระดับการเฝ้าระวัง WBGT (4 ระดับ ตามตารางของระบบ)
 * เดิมเป็น Work–Rest (ACGIH) พร้อมเลือกภาระงาน — เปลี่ยนเป็นตารางระดับเฝ้าระวังที่ครอบคลุมทุกภาระงานพร้อมกัน
 * (ชื่อไฟล์คงเดิมเพื่อไม่ต้องแก้ import ใน App.jsx)
 */
export default function WorkRestAdvisory() {
  const { latestReading } = useSensor()
  const { t } = useLang()

  const wbgt = latestReading?.wbgt
  const active = getAlertLevel(wbgt)            // null = ยังไม่มีข้อมูล
  const colors = getTierColors(active?.tier)

  return (
    <div className="card p-5 h-full flex flex-col gap-4">
      {/* ── Title ── */}
      <div className="flex items-center gap-2">
        <Thermometer className="w-4 h-4 text-slate-500 flex-shrink-0" />
        <h2 className="text-sm font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">
          {t('workRestAdvisory')}
        </h2>
      </div>

      {/* ── Current level ── */}
      <div className={`rounded-lg p-4 border-l-4 ${colors.border} bg-slate-50 dark:bg-slate-700/50 shadow-sm transition-all`}>
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <span className="text-xs text-slate-500 dark:text-slate-400">{t('currentStatus')}</span>
            <p className={`text-xl font-extrabold tracking-wide mt-0.5 ${colors.text}`}>
              {active ? `ระดับ ${active.level}` : 'รอข้อมูล'}
            </p>
            {active && (
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 mt-0.5">{active.title}</p>
            )}
          </div>
          <div className="text-right flex-shrink-0">
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">WBGT (เฉลี่ย 1 นาที)</p>
            <p className={`text-2xl font-black tabular-nums ${colors.text}`}>
              {wbgt != null ? `${Number(wbgt).toFixed(1)}°C` : '—'}
            </p>
          </div>
        </div>

        {active && (
          <div className="mt-3 pt-2.5 border-t border-slate-200 dark:border-slate-600/60 flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
            <Info className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
            <p className="leading-relaxed">{active.advice}</p>
          </div>
        )}
      </div>

      {/* ── Level table ── */}
      <div className="flex flex-col gap-1.5 flex-1">
        <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
          ตารางระดับการเฝ้าระวัง (ขีดจำกัดงานหนัก 30 / ปานกลาง 32 / เบา 34°C)
        </p>
        {ALERT_LEVELS.map((row) => {
          const c = getTierColors(row.tier)
          const isActive = active?.tier === row.tier
          return (
            <div
              key={row.tier}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all duration-200 ${
                isActive
                  ? `border-2 ${c.border} bg-white dark:bg-slate-700 shadow-sm font-semibold`
                  : 'opacity-40 hover:opacity-75 bg-slate-50/50 dark:bg-slate-800/30'
              }`}
            >
              <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${c.bg}`} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-xs ${c.text}`}>ระดับ {row.level} · {row.title}</span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-mono whitespace-nowrap">{row.range}</span>
                </div>
                <span className="text-[10px] text-slate-400">LED: {row.led}</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

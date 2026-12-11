/**
 * WBGT alert levels — ตารางระดับการเฝ้าระวังของระบบ (ตรงกับ firmware v4.3+)
 *
 * ขีดจำกัดกฎกระทรวงฯ พ.ศ. 2559: งานหนัก 30 | งานปานกลาง 32 | งานเบา 34 °C
 * ระดับ 1: WBGT < 30        เขียวนิ่ง
 * ระดับ 2: 30 ≤ WBGT < 32   เหลืองนิ่ง   (เกินเกณฑ์งานหนัก)
 * ระดับ 3: 32 ≤ WBGT < 34   ส้มนิ่ง      (เกินเกณฑ์งานหนักและงานปานกลาง)
 * ระดับ 4: WBGT ≥ 34        แดงกะพริบ    (เกินเกณฑ์ทุกภาระงาน)
 */

export const WBGT_LEVEL_LIMITS = { L2: 30.0, L3: 32.0, L4: 34.0 }

export const ALERT_LEVELS = [
  {
    level: 1, tier: 'L1', min: -Infinity, max: WBGT_LEVEL_LIMITS.L2,
    range: '< 30°C',
    title: 'ไม่เกินเกณฑ์ทุกภาระงาน',
    advice: 'ติดตามค่า WBGT ตามปกติ',
    led: 'เขียวนิ่ง',
  },
  {
    level: 2, tier: 'L2', min: WBGT_LEVEL_LIMITS.L2, max: WBGT_LEVEL_LIMITS.L3,
    range: '≥ 30 ถึง < 32°C',
    title: 'เกินเกณฑ์งานหนัก',
    advice: 'ผู้ปฏิบัติงานหนักควรประเมินภาระงานและพิจารณามาตรการควบคุมความร้อน',
    led: 'เหลืองนิ่ง',
  },
  {
    level: 3, tier: 'L3', min: WBGT_LEVEL_LIMITS.L3, max: WBGT_LEVEL_LIMITS.L4,
    range: '≥ 32 ถึง < 34°C',
    title: 'เกินเกณฑ์งานหนักและงานปานกลาง',
    advice: 'ผู้ปฏิบัติงานหนักและงานปานกลางควรประเมินภาระงานและพิจารณามาตรการควบคุมความร้อน',
    led: 'ส้มนิ่ง',
  },
  {
    level: 4, tier: 'L4', min: WBGT_LEVEL_LIMITS.L4, max: Infinity,
    range: '≥ 34°C',
    title: 'เกินเกณฑ์ทุกภาระงาน',
    advice: 'แจ้งผู้รับผิดชอบให้ประเมินและดำเนินมาตรการควบคุมโดยทันที',
    led: 'แดงกะพริบ',
  },
]

export const ALERT_BANNER_MIN = WBGT_LEVEL_LIMITS.L4   // แสดงแบนเนอร์เตือนเมื่อถึงระดับ 4
export const DANGER_THRESHOLD = ALERT_BANNER_MIN       // ชื่อเดิม (เผื่อมีโค้ดอื่นอ้างถึง)

/**
 * คืนข้อมูลระดับเฝ้าระวังของค่า WBGT (null ถ้ายังไม่มีค่า)
 * เปรียบเทียบที่ทศนิยม 2 ตำแหน่ง เหมือนที่อุปกรณ์ใช้บันทึก
 */
export function getAlertLevel(wbgt) {
  if (wbgt == null || Number.isNaN(Number(wbgt))) return null
  const v = Math.round(Number(wbgt) * 100) / 100
  return ALERT_LEVELS.find((l) => v < l.max) ?? ALERT_LEVELS[ALERT_LEVELS.length - 1]
}

/** Tailwind classes ของแต่ละระดับ (เขียนเต็มเพื่อไม่ให้ถูกตัดตอน build) */
export function getTierColors(tier) {
  switch (tier) {
    case 'L1': return { bg: 'bg-green-500',  border: 'border-green-500',  text: 'text-green-500',  badge: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' }
    case 'L2': return { bg: 'bg-yellow-400', border: 'border-yellow-400', text: 'text-yellow-500', badge: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' }
    case 'L3': return { bg: 'bg-orange-500', border: 'border-orange-500', text: 'text-orange-500', badge: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400' }
    case 'L4': return { bg: 'bg-red-500',    border: 'border-red-500',    text: 'text-red-500',    badge: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400' }
    default:   return { bg: 'bg-gray-400',   border: 'border-gray-400',   text: 'text-gray-400',   badge: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300' }
  }
}

export function getSeverityColors(severity) {
  switch (severity?.toLowerCase()) {
    case 'critical':  return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
    case 'high':      return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400'
    case 'medium':    return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
    case 'low':       return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
    default:          return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
  }
}

/* أيقونات خطية بلوني الشعار: الخط الأزرق أساسي، والصنف g أخضر */
const ICONS = {
  service: [
    // صيانة وإصلاح: مفتاح ربط أمام الوحدة
    '<rect x="5" y="8" width="38" height="14" rx="3"/><path d="M11 17h26"/><path class="g" d="M31 27a6 6 0 0 0-7.500 7.500L15 43l-3-3 8.500-8.500A6 6 0 0 1 28 24l-3.500 3.500 3 3z" transform="translate(4 0)"/>',
    // صيانة وقائية: جدول وعلامة صح
    '<rect x="7" y="10" width="34" height="31" rx="3"/><path d="M7 19h34M16 6v8M32 6v8"/><path class="g" d="m17 30 5 5 10-10"/>',
    // توريد: شاحنة
    '<path d="M4 12h25v22H4zM29 19h9l6 7v8H29z"/><circle class="g f" cx="13" cy="36" r="4.500"/><circle class="g f" cx="36" cy="36" r="4.500"/>'
  ],
  type: [
    // مركزي
    '<rect x="5" y="14" width="38" height="25" rx="2"/><path d="M27 14v25M9 39v4M39 39v4M31 20h8M31 26h8M31 32h8"/><circle class="g" cx="16" cy="26.500" r="7"/><path class="g" d="M16 19.500v14M9 26.500h14"/>',
    // مخفي
    '<path d="M3 27h42"/><rect x="9" y="9" width="30" height="12" rx="2"/><path d="M14 21v6M34 21v6"/><path class="g" d="M17 32v8M24 32v11M31 32v8"/>',
    // جداري سبليت
    '<rect x="4" y="9" width="40" height="16" rx="4"/><path d="M10 20h28M35 14h3"/><path class="g" d="M14 31c0 4-3 4-3 8M24 31v9M34 31c0 4 3 4 3 8"/>',
    // سقفي
    '<path d="M3 7h42M12 7v5M36 7v5"/><path d="M6 12h36l-4 12H10z"/><path d="M14 19h20"/><path class="g" d="m14 30-5 9M24 30v11M34 30l5 9"/>',
    // دولابي
    '<rect x="12" y="4" width="24" height="38" rx="2"/><path d="M12 32h24M15 42v3M33 42v3M28 37h4"/><path class="g" d="M17 10h14M17 15h14M17 20h14"/>',
    // شباك
    '<rect x="4" y="11" width="40" height="27" rx="2"/><path d="M31 11v27M35 18h5M35 24h5"/><circle cx="37.500" cy="32" r="2"/><path class="g" d="M9 18h17M9 24.500h17M9 31h17"/>'
  ]
};

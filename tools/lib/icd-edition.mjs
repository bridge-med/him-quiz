// 問題が前提にした ICD の版を、根拠資料の名称（sources[].title）と基準時点（asOf）に書かれた版だけから決める。
// 推測はしない: 「ICD-10（2013年版）」「（2013年版）準拠」と明記された問だけに版を付ける。
// ICD-11 の資料（ICD-11・令和8年総務省告示第11号）も根拠にしている問は、両方の版を示す。
// 根拠資料と基準時点が版を書いていない問には付けない（問の文・解説は根拠にしない）。

const R10 = /ICD-10\s*[(（]?\s*2013年版|[(（]2013年版[)）]\s*準拠/;
const R11 = /ICD-11|告示第11号|総務省告示\s*第?11号/;

function evidence(q) {
  return [q.asOf || '', ...(q.sources || []).map((s) => s.title || '')].join(' / ').normalize('NFKC');
}

// '10': ICD-10（2013年版）準拠の資料に基づく / '10+11': ICD-10（2013年版）と ICD-11 の資料に基づく / null: 付けない
export function icdEditionOf(q) {
  const ev = evidence(q);
  if (!R10.test(ev)) return null;
  return R11.test(ev) ? '10+11' : '10';
}

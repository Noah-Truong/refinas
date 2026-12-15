"""Re-sync address / postal code / access text in src/data/stores.generated.ts with the
official store pages (refinas.jp/gym/<slug>). Photos, trainers and the rest are left as is.

    python3 scripts/sync_official.py            # fetch pages and update the file
    python3 scripts/sync_official.py --dry-run  # only print the differences

Rules (client 2026-11): access lines are quoted from the official page as written; lines that
only link to another store ("…店はこちら!➤URL") are dropped because NearbyGyms covers them.
"""
import json, re, subprocess, sys, unicodedata
from pathlib import Path
from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parent.parent
GEN = ROOT / 'src/data/stores.generated.ts'
PREFS = '北海道|東京都|大阪府|京都府|' + '|'.join(
    p + '県' for p in '青森 岩手 宮城 秋田 山形 福島 茨城 栃木 群馬 埼玉 千葉 神奈川 新潟 富山 石川 福井 山梨 長野 岐阜 静岡 愛知 三重 '
    '滋賀 兵庫 奈良 和歌山 鳥取 島根 岡山 広島 山口 徳島 香川 愛媛 高知 福岡 佐賀 長崎 熊本 大分 宮崎 鹿児島 沖縄'.split())


def norm(s: str) -> str:
    return re.sub(r'\s+', '', unicodedata.normalize('NFKC', s or '')).replace('−', '-').replace('ー', '-')


def fetch(url: str) -> str:
    return subprocess.run(['curl', '-sSL', '-m', '60', url], capture_output=True, text=True, check=True).stdout


def official_fields(html: str):
    soup = BeautifulSoup(html, 'lxml')
    prof = {}
    for dt in soup.find_all('dt'):
        dd = dt.find_next_sibling('dd')
        if dd:
            prof.setdefault(dt.get_text(strip=True), [re.sub(r'\s+', ' ', x).strip() for x in dd.get_text('\n').split('\n') if x.strip()])
    addr_raw = ' '.join(prof.get('住所', []))
    m = re.search(r'〒?\s*(\d{3})[-－]?(\d{4})', unicodedata.normalize('NFKC', addr_raw))
    postal = f'{m.group(1)}-{m.group(2)}' if m else None
    addr = unicodedata.normalize('NFKC', re.sub(r'〒?\s*\d{3}[-－]?\d{4}', '', addr_raw)).strip()
    addr = re.sub(r'\s+', ' ', addr)
    addr = re.sub(rf'^({PREFS})\s+', r'\1', addr)
    lines = []
    for line in prof.get('最寄り駅', []):
        if 'はこちら' in line or 'http' in line:
            continue
        lines.append(line)
    return postal, addr, lines


def main():
    dry = '--dry-run' in sys.argv
    src = GEN.read_text(encoding='utf-8')
    head, body = src[:src.index('= ') + 2], src[src.index('= ') + 2:src.rindex(';')]
    recs = json.loads(body)
    changed = 0
    touched_nearby = []
    for r in recs:
        postal, addr, lines = official_fields(fetch(r['officialUrl']))
        notes = []
        if postal and postal != r['postalCode']:
            notes.append(f"postal {r['postalCode']} -> {postal}"); r['postalCode'] = postal
        if addr and norm(addr) != norm(r['address']):
            pref = re.match(rf'^({PREFS})', r['address'])
            if pref and not re.match(rf'^({PREFS})', addr):
                addr = pref.group(1) + addr
            if norm(addr) != norm(r['address']):
                notes.append(f"address {r['address']} -> {addr}"); r['address'] = addr
        if lines and [norm(x) for x in lines] != [norm(a['text']) for a in r['access']]:
            notes.append(f"access {[a['text'] for a in r['access']]} -> {lines}")
            r['access'] = [{'text': x} for x in lines]
        if notes:
            changed += 1
            print(r['slug'], *notes, sep='\n  ')
    # nearby-store notes quote the other store's first access line — keep them in step
    first = {r['slug']: (r['access'][0]['text'] if r['access'] else None) for r in recs}
    for r in recs:
        for n in r['nearbyGyms']:
            if n['accessNote'] != first[n['slug']]:
                if not dry:
                    n['accessNote'] = first[n['slug']]
                print(f"  nearby note on {r['slug']} for {n['slug']} -> {first[n['slug']]}")
                touched_nearby.append(r['slug'])
    if (changed or touched_nearby) and not dry:
        GEN.write_text(head + json.dumps(recs, ensure_ascii=False, indent=2) + ';\n', encoding='utf-8')
    print(f'{changed} store(s) {"would change" if dry else "updated"}')


if __name__ == '__main__':
    main()

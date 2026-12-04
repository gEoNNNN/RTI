import json,re,os,collections
def count(s):
    raw=len(re.findall(r"[ăâîșțĂÂÎȘȚ]",s))
    ent=len(re.findall(r"&#(259|226|238|537|539|351|194|206|536|538);|&(acirc|icirc|Acirc|Icirc|sect|#x)?",s))
    return raw
files=[]
for dp,dn,fn in os.walk('src'):
    if '\\en' in dp or '\\ru' in dp: continue
    for f in fn:
        if f.endswith(('.json','.jsx','.js')) and f not in ('products.json',):
            files.append(os.path.join(dp,f))
for p in sorted(files):
    s=open(p,encoding='utf-8',errors='replace').read()
    print(f"{p:60s} len={len(s):8d} dia={count(s):6d}")

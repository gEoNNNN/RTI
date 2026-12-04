import json,re,os,collections,sys
root='src/data'
files=[f for f in os.listdir(root) if f.endswith('.json')]
cnt=collections.Counter()
for f in files:
    s=open(os.path.join(root,f),encoding='utf-8').read()
    # skip keys? just all text
    for w in re.findall(r"[A-Za-zĂÂÎȘȚăâîșț]+",s):
        cnt[w.lower()]+=1
print(len(cnt))
print(sum(cnt.values()))

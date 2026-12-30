import base64,re
r=lambda f:open(f,encoding='utf8').read()
def b(p): return base64.b64encode(open('../node_modules/'+p,'rb').read()).decode()
face=''
for fam,w,p in [('Shantell Sans','700','@fontsource/shantell-sans/files/shantell-sans-%s-700-normal.woff2'),('Nunito','200 1000','@fontsource-variable/nunito/files/nunito-%s-wght-normal.woff2')]:
    for sub,u in [('latin-ext','U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF'),('latin','U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD')]:
        face+=f"@font-face{{font-family:'{fam}';font-weight:{w};font-display:swap;src:url(data:font/woff2;base64,{b(p%sub)}) format('woff2');unicode-range:{u}}}\n"
lic=[r('../node_modules/'+x+'/LICENSE').split('\n')[0] for x in ('@fontsource/shantell-sans','@fontsource-variable/nunito')]
js='\n'.join(r(f) for f in ['core.js','c1.js','c2.js','c3.js','art.js','engine.js'])
assert '</script' not in js
icon="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%232458C6'/%3E%3Cpath d='M12 36l7-4 9 18L40 14h14' fill='none' stroke='%23FFE066' stroke-width='6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"
h=f'''<!DOCTYPE html>
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Yağız’ın Matematik Macerası</title><link rel="icon" href="{icon}">
<!-- Yazı tipleri SIL Open Font License 1.1 ile dağıtılır (https://openfontlicense.org): Shantell Sans: {lic[0]} | Nunito: {lic[1]} -->
<style>
{face}{r('style.css')}</style></head><body><div id="app"></div><dialog id="dlg" aria-label="Pencere"></dialog><noscript>Bu oyun için JavaScript açık olmalı.</noscript>
<script>
{js}</script></body></html>'''
open('../yagiz-matematik-7.html','w',encoding='utf8').write(h);print(len(h)//1024,'KB',lic)

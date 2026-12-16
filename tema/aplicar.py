# Inserta el tema en una guía: python3 tema/aplicar.py hal/index.html "HAL S3201" "Paciente adulto" hal-vistos
import sys,re,pathlib
f,nombre,sub,clave=sys.argv[1:5];d=pathlib.Path(__file__).parent
s=open(f,encoding='utf-8').read()
s=re.sub(r'\n?<style id="tema-pro">.*?</style>','',s,flags=re.S);s=re.sub(r'\n?<script id="tema-pro">.*?</script>','',s,flags=re.S)
css=(d/'tema.css').read_text();js=(d/'tema.js').read_text()
cfg='window.TEMA='+__import__('json').dumps({'nombre':nombre,'sub':sub,'clave':clave},ensure_ascii=False)+';\n'
sty=f'<style id="tema-pro">\n{css}</style>\n'
if '</head>' in s: s=s.replace('</head>',sty+'</head>',1)
else: i=s.index('</style>')+len('</style>\n'); s=s[:i]+sty+s[i:]
scr=f'<script id="tema-pro">\n{cfg}{js}</script>\n'
i=s.rfind('</body>')
s=s[:i]+scr+s[i:] if i>=0 else s.rstrip('\n')+'\n'+scr
s=s.replace('<meta name="theme-color" content="#1f7a5a">','<meta name="theme-color" content="#0d5c45">')
s=s.replace('aria-label="Compartir enlace directo">🔗 Compartir','aria-label="Compartir enlace directo">Compartir')
open(f,'w',encoding='utf-8').write(s)

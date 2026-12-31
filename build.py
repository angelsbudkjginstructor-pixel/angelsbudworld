# Joins the parts in src/ into one index.html
import os
d=os.path.dirname(os.path.abspath(__file__));r=lambda f:open(f'{d}/src/{f}',encoding='utf8').read()
js=''.join(r(f+'.js') for f in ['2','legend','3','net','4','5','more','6','7','snd','8','arc','mini','9','10','13','14','15','12','16','home','17','hq','away','story','core','story2','story3','calm','build','remote','skills','fight','sticker','malaysia','ctown','kart','needs','city','jobs','exam','11'])
open(f'{d}/index.html','w',encoding='utf8').write('''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<title>Angels Bud World</title>
<meta name="claude:search" content="Angels Bud World is a Roblox-style 3D learning game in the browser. Students run and jump across floating islands and play the answer: climb a sky tower, race through answer gates, blast a giant robot boss, hatch pets and explore a trap-filled temple, find hidden chests, grow a garden, with Math, English, Bahasa Malaysia and Sejarah/Science questions. Teachers can open a class room code. Bright cartoon look.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&display=swap" rel="stylesheet">
<style>
'''+r('0.css')+'</style></head><body>\n'+r('1.html')+'''<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js"></script>
<script>
'''+js+'</script>\n</body></html>\n')
import re
open(f'{d}/version.json','w').write('{"version": '+re.search(r'version:([\d.]+)',js).group(1)+'}\n')
print(os.path.getsize(f'{d}/index.html'))

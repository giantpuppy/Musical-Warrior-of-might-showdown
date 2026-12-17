"""Build the offline mini-tool and a standalone review copy."""
from pathlib import Path
import re, base64, zipfile
base = Path(__file__).resolve().parent
src = base / 'app'
out = base / 'dist'
out.mkdir(exist_ok=True)
files = {p.relative_to(src).as_posix():p.read_bytes() for p in src.rglob('*') if p.is_file()}
license_note = b'/*\n' + b'\n'.join(files.pop('assets/'+s+'.txt') for s in ('MIT','OFL')) + b'\n*/\n'
files['kubai.js'] = license_note + files['kubai.js']
html = files['index.html'].decode()
files['index.html'] = html.replace('<html lang="zh-CN">','<html lang="zh-CN" data-host="xhs">').encode()
for name in re.findall(r'(?:src|href)="\./([^"]+)"',html):
    assert name in files
archive = out/'Warrior-Showdown-0.2.3.zip'
with zipfile.ZipFile(archive,'w',zipfile.ZIP_DEFLATED) as z:
    for name,data in sorted(files.items()):
        z.writestr(name,data)
with zipfile.ZipFile(archive) as z:
    assert z.testzip() is None and 'index.html' in z.namelist()
html = html.replace('<link rel="stylesheet" href="./style.css">','<style>'+files['style.css'].decode()+'</style>')
for name,data in files.items():
    if name.endswith('.js'):
        html = html.replace(f'<script src="./{name}"></script>','<script>'+data.decode()+'</script>')
for name,mime in [('poster.webp','image/webp'),('grain.png','image/png'),('brush.woff','font/woff')]:
    path = 'assets/'+name
    assert './'+path in html
    html = html.replace('./'+path,'data:'+mime+';base64,'+base64.b64encode(files[path]).decode())
assert 'src="./' not in html and "url('./" not in html
(out/'Warrior-Showdown-Preview.html').write_text(html,encoding='utf8')
print(archive.name,archive.stat().st_size,'bytes')

"""Združi atlas v eno samostojno datoteko HTML (npr. za oddajo v Moodle ali delo brez strežnika).

Uporaba:  python3 orodja/zdruzi.py
Rezultat: atlasIKT-za-OPP.html v korenski mapi repozitorija.
Povezave na razširjene vodiče delujejo, če je datoteka v isti mapi kot mapa gradiva/.
"""
import pathlib, re

KOREN = pathlib.Path(__file__).resolve().parent.parent
html = (KOREN / 'index.html').read_text(encoding='utf-8')

def css(m):
    vsebina = (KOREN / m.group(1)).read_text(encoding='utf-8')
    return '<style>\n' + vsebina + '\n</style>'

def js(m):
    vsebina = (KOREN / m.group(1)).read_text(encoding='utf-8').replace('</script', '<\\/script')
    return '<script>\n' + vsebina + '\n</script>'

html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', css, html)
html = re.sub(r'<script src="([^"]+)"></script>', js, html)
cilj = KOREN / 'atlasIKT-za-OPP.html'
cilj.write_text(html, encoding='utf-8')
print(f'Ustvarjeno: {cilj.name} ({cilj.stat().st_size / 1024:.0f} KB)')

from html.parser import HTMLParser
from pathlib import Path
import json

class Text(HTMLParser):
    def __init__(self):
        super().__init__(); self.skip=0; self.parts=[]
    def handle_starttag(self, tag, attrs):
        if tag in ('script','style'): self.skip+=1
        if tag in ('p','br','h1','h2','h3','h4','h5','li','div'): self.parts.append('\n')
    def handle_endtag(self,tag):
        if tag in ('script','style'): self.skip-=1
        if tag in ('p','h1','li','div'): self.parts.append('\n')
    def handle_data(self,data):
        if not self.skip: self.parts.append(data)

for folder in sorted(Path('Data/source_archive/ME-SEN').iterdir()):
    parser=Text(); parser.feed((folder/'original.html').read_text())
    text='\n'.join(x.strip() for x in ''.join(parser.parts).splitlines() if x.strip())
    (folder/'page_text.txt').write_text(text)
    print(folder.name, text[-18000:] if 'TJ-' in folder.name else text[:14000])

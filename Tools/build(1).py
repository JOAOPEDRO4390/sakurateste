"""Monta o index.html a partir de Source/ e Assets/. Uso: python Tools/build.py"""
import os,re,base64
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
C={}
def ler(p): return open(os.path.join(R,p),'rb').read()
def resolver(m):
    t,p=m.group(1),m.group(2)
    if t=='incluir': return montar(ler(p).decode('utf-8'))
    if t=='b64': return base64.b64encode(ler(p)).decode()
    p,i=p.rsplit(':',1)
    if p not in C: C[p]=ler(p).decode('utf-8').split('\n')
    return C[p][int(i)]
def montar(s): return re.sub('\u27e6(incluir|b64|dados):([^\u27e7]+)\u27e7',resolver,s)
if __name__=='__main__':
    html=montar(ler('Source/index.template.html').decode('utf-8'))
    open(os.path.join(R,'index.html'),'wb').write(html.encode('utf-8'))
    print('index.html montado:',len(html.encode('utf-8')),'bytes')

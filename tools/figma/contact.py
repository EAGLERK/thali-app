import json,sys
from PIL import Image, ImageDraw
d,th=sys.argv[1],sys.argv[2]
m=sorted(json.load(open(f'{d}/manifest-{th}.json')),key=lambda e:(e['flow'],e['id']))
cols=9;w,h=170,290
rows=(len(m)+cols-1)//cols
sheet=Image.new('RGB',(cols*w,rows*(h+30)),'white');dr=ImageDraw.Draw(sheet)
for i,e in enumerate(m):
    im=Image.open(f'{d}/'+e['file']).convert('RGB').resize((w-6,h-6))
    x,y=(i%cols)*w,(i//cols)*(h+30)
    sheet.paste(im,(x+3,y+3));dr.text((x+3,y+h-2),(e['flow'][:2]+'.'+e['id']+' '+e['label'])[:30],fill='black');dr.text((x+3,y+h+10),e['label'][30:60],fill='black')
import os;os.makedirs('out',exist_ok=True);sheet.save(f'out/{os.path.basename(d)}-contact-{th}.png');print(len(m))

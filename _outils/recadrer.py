# Recadre les photos du client pour retirer le filigrane (boîtes en fractions de l'image).
import sys
from PIL import Image
R="recu/so-events-animation-recu/"; O="recu/retouche/"
C={
 "pyramide":("mariage-91-ferme-jallots.png",(0,0,0.867,0.76)),
 "pyramide-portrait":("mariage-91-ferme-jallots.png",(0.06,0,0.54,0.76)),
 "salle-bleue":("blanche-castille-dourdan.png",(0.21,0,1,0.96)),
 "salle-rouge":("blanche-castille-saint-valentin.jpg",(0,0,0.60,1)),
 "salle-magenta":("soiree-karaoke-2.jpg",(0,0,0.655,1)),
 "grande-salle":("voici-nous-realisons-voici-2.jpg",(0,0,0.69,1)),
 "cabine-dj":("voici-nous-realisons-voici-3.jpg",(0.26,0,1,0.82)),
 "piste-jallots":("ferme-jallots-91.png",(0.27,0,1,1)),
 "nouvel-an":("dj-nouvel.jpg",(0,0,0.675,1)),
 "piste-soiree":("voici-nous-realisons-voici.jpg",(0,0,0.66,0.9)),
 "salon-dj":("dj-salon.jpg",(0,0,1,1)),
 "photobooth":("voici-nous-realisons-voici-5.jpg",(0,0,1,1)),
 "voeux-maire":("voeux-maire.png",(0,0,0.7,1)),
 "karaoke":("soiree-karaoke.jpg",(0,0,1,1)),
 "stand-salon":("stand-salon-dj-mariage.jpg",(0,0,1,0.8)),
 "foule":("voici-nous-realisons-voici-4.jpg",(0,0,1,1)),
 "scene-lumiere":("voici-nous-realisons-voici-6.jpg",(0,0,1,1)),
 "dj-mariage":("dj-mariage-91.jpg",(0,0,1,1)),
}
for n,(f,b) in C.items():
    im=Image.open(R+f).convert("RGB"); W,H=im.size
    box=tuple(int(round(v)) for v in (b[0]*W,b[1]*H,b[2]*W,b[3]*H))
    im.crop(box).save(O+n+".jpg",quality=93)
    print(n, box[2]-box[0], box[3]-box[1])
# Agrandissement léger des sources sous 1300 px qui servent en grand (leçon stephane-verfaillie).
from PIL import ImageFilter
for n in ("salle-rouge","photobooth"):
    im=Image.open(O+n+".jpg"); w=1320
    im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.2,40,2)); im.save(O+n+".jpg",quality=93)

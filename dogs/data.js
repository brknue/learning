/* Photos (and recordings) from Wikimedia Commons; credit and licence on each item. */
var ITEMS = [
{
"name": "German Shepherd",
"img": "img/german-shepherd.jpg",
"group": "Sheepdogs & cattle dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:German_Shepherd_-_DSC_0346_(10096362833).jpg\" rel=\"noopener\">gomagoti</a>, CC BY-SA 2.5",
"pop": 1,
"info": "Germany. Large herding and police dog with upright ears and a black saddle."
},
{
"name": "Pembroke Welsh Corgi",
"img": "img/pembroke-welsh-corgi.jpg",
"group": "Sheepdogs & cattle dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Welsh_Pembroke_Corgi.jpg\" rel=\"noopener\">Dog breed facts</a>, CC BY-SA 4.0",
"pop": 1,
"info": "Wales. Short-legged herding dog with a fox-like face and usually no tail."
},
{
"name": "Australian Shepherd",
"img": "img/australian-shepherd.jpg",
"group": "Sheepdogs & cattle dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Australian_Shepherd_Blue_Merle.jpg\" rel=\"noopener\">Martin Voss</a>, CC BY-SA 3.0",
"pop": 1,
"info": "USA (despite the name). Herding dog, often blue merle with mixed-colour eyes."
},
{
"name": "Shetland Sheepdog",
"img": "img/shetland-sheepdog.jpg",
"group": "Sheepdogs & cattle dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Shetland_Sheepdog_sable.jpg\" rel=\"noopener\">Flickr user nickobec (Nick Cowie)</a>, CC BY-SA 2.0",
"pop": 1,
"info": "Shetland Islands. Looks like a miniature long-coated collie."
},
{
"name": "Belgian Malinois",
"img": "img/belgian-malinois.jpg",
"group": "Sheepdogs & cattle dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:04_-_Belgian_shepherd_dog_varieties_-_Groenendael%2CTervuren%2C_Malinois%2C_Laekenois.jpg\" rel=\"noopener\">Various, see description. Compiled by User:Adventurous36</a>, CC BY-SA 4.0",
"pop": 1,
"info": "Belgium. Lean, fawn shepherd with a black mask; the police and army dog."
},
{
"name": "Border Collie",
"img": "img/border-collie.jpg",
"group": "Sheepdogs & cattle dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Border_Collie_600.jpg\" rel=\"noopener\">unknown author</a>, CC BY-SA 3.0",
"pop": 1,
"info": "Scotland/England border. Very clever sheepdog, usually black and white."
},
{
"name": "Rough Collie",
"img": "img/rough-collie.jpg",
"group": "Sheepdogs & cattle dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Rough-Collie-japan08_(cropped).jpg\" rel=\"noopener\">Yasu w</a>, CC BY-SA 4.0",
"pop": 1,
"info": "Scotland. Long flowing coat, white ruff and a narrow wedge head (Lassie)."
},
{
"name": "Australian Cattle Dog",
"img": "img/australian-cattle-dog.jpg",
"group": "Sheepdogs & cattle dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:ACD-blue-spud.jpg\" rel=\"noopener\">Zingpix</a>, CC BY 3.0",
"info": "Australia. Compact herder, blue or red speckled coat; nips at heels."
},
{
"name": "Bearded Collie",
"img": "img/bearded-collie.jpg",
"group": "Sheepdogs & cattle dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Bearded_Collie_600.jpg\" rel=\"noopener\">unknown author</a>, CC BY-SA 3.0",
"info": "Scotland. Long, shaggy herder with a beard; the coat parts down the back."
},
{
"name": "Briard",
"img": "img/briard.jpg",
"group": "Sheepdogs & cattle dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Briard_fauve.JPG\" rel=\"noopener\">Birgit Balzer, Deutschland (uploaded by Caronna 17:00, 10 Feb 2005 (UTC))</a>, CC BY-SA 3.0",
"info": "France. Big shaggy shepherd with long eyebrows and double dewclaws on the back legs."
},
{
"name": "Cardigan Welsh Corgi",
"img": "img/cardigan-welsh-corgi.png",
"group": "Sheepdogs & cattle dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Cardigan_Welsh_Corgi%2C_Profile.png\" rel=\"noopener\">FatFairfax</a>, CC BY-SA 3.0",
"info": "Wales. Like the Pembroke but with a long fox-like tail and rounder ears."
},
{
"name": "Komondor",
"img": "img/komondor.jpg",
"group": "Sheepdogs & cattle dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Komondor_delvin.jpg\" rel=\"noopener\">Nikki68 at Russian Wikipedia</a>, CC BY 2.5",
"info": "Hungary. Huge white flock guard covered in long cords like a mop."
},
{
"name": "Old English Sheepdog",
"img": "img/old-english-sheepdog.jpg",
"group": "Sheepdogs & cattle dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Old_English_Sheepdog_(side).jpg\" rel=\"noopener\">AKS.9955</a>, CC BY-SA 4.0",
"info": "England. Big shaggy grey-and-white coat that hides the eyes; no tail."
},
{
"name": "Dobermann",
"img": "img/dobermann.jpg",
"group": "Pinschers & schnauzers",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Dobermann_handling.jpg\" rel=\"noopener\">Miroslav Cacik</a>, Copyrighted free use",
"pop": 1,
"info": "Germany. Sleek black-and-tan guard dog with a long muzzle."
},
{
"name": "Miniature Schnauzer",
"img": "img/miniature-schnauzer.jpg",
"group": "Pinschers & schnauzers",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Miniature_Schnauzer_salt_%26_pepper_(cropped).jpg\" rel=\"noopener\">Canarian</a>, CC BY-SA 3.0",
"pop": 1,
"info": "Germany. Small, wiry, with bushy eyebrows and a beard."
},
{
"name": "Affenpinscher",
"img": "img/affenpinscher.jpg",
"group": "Pinschers & schnauzers",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Affenpinscher.jpg\" rel=\"noopener\">unknown author</a>, GPL",
"info": "Germany. Toy dog with a shaggy black \"monkey\" face."
},
{
"name": "Giant Schnauzer",
"img": "img/giant-schnauzer.jpg",
"group": "Pinschers & schnauzers",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Nev_Lemar_Barbara1.jpg\" rel=\"noopener\">Petrucha</a>, CC BY-SA 3.0",
"info": "Germany. Large black wiry dog with a beard and bushy eyebrows."
},
{
"name": "Miniature Pinscher",
"img": "img/miniature-pinscher.jpg",
"group": "Pinschers & schnauzers",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Miniature_pinscher.jpg\" rel=\"noopener\">Sebastian Wallin. Sebastian Wallin. Sebwal</a>, CC BY 3.0",
"info": "Germany. Tiny, sleek, black-and-tan; trots with a high-stepping \"hackney\" gait."
},
{
"name": "Standard Schnauzer",
"img": "img/standard-schnauzer.jpg",
"group": "Pinschers & schnauzers",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Standard_Grey_Schnauzer_(cropped).JPG\" rel=\"noopener\">Tamorlan</a>, CC BY-SA 3.0",
"info": "Germany. The original schnauzer: medium, wiry, salt-and-pepper, bearded."
},
{
"name": "Rottweiler",
"img": "img/rottweiler.jpg",
"group": "Mastiffs & mountain dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Rottweiler_standing_facing_left.jpg\" rel=\"noopener\">Dr. Manfred Herrmann Allgemeiner Deutscher Rottweiler-Klub (ADRK) e.V. http://www.ADRK.de</a>, CC BY-SA 3.0",
"pop": 1,
"info": "Germany. Powerful black dog with rust markings on face, chest and legs."
},
{
"name": "Bulldog",
"img": "img/bulldog.jpg",
"group": "Mastiffs & mountain dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Whitebulldog.jpg\" rel=\"noopener\">Av3553 at English Wikipedia.</a>, GFDL",
"pop": 1,
"info": "England. Heavy, low and wide with a pushed-in face and loose wrinkles."
},
{
"name": "Boxer",
"img": "img/boxer.jpg",
"group": "Mastiffs & mountain dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Male_fawn_Boxer_undocked.jpg\" rel=\"noopener\">Mood210</a>, CC BY-SA 3.0",
"pop": 1,
"info": "Germany. Muscular, square head with an undershot jaw; fawn or brindle."
},
{
"name": "Great Dane",
"img": "img/great-dane.jpg",
"group": "Mastiffs & mountain dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Dog_niemiecki_%C5%BC%C3%B3%C5%82ty_LM980.jpg\" rel=\"noopener\">Lilly M</a>, CC BY-SA 2.5",
"pop": 1,
"info": "Germany. One of the tallest breeds; giant, elegant and gentle."
},
{
"name": "Cane Corso",
"img": "img/cane-corso.png",
"group": "Mastiffs & mountain dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Cane_corso_temi_1_1024x768x24_(cropped).png\" rel=\"noopener\">Claudio Domiziani</a>, CC BY-SA 2.5",
"pop": 1,
"info": "Italy. Muscular mastiff with a big square head, short coat, often black or grey."
},
{
"name": "Bernese Mountain Dog",
"img": "img/bernese-mountain-dog.jpg",
"group": "Mastiffs & mountain dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:3-BerneseMountainDogInGrass.jpg\" rel=\"noopener\">FriendlyToaster</a>, CC BY 4.0",
"pop": 1,
"info": "Switzerland. Big tricolour farm dog: black, white and rust."
},
{
"name": "Newfoundland",
"img": "img/newfoundland.jpg",
"group": "Mastiffs & mountain dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Newfoundland_dog_Smoky.jpg\" rel=\"noopener\">Flickr user DanDee Shots</a>, CC BY 2.0",
"pop": 1,
"info": "Canada. Massive black water-rescue dog with webbed feet."
},
{
"name": "St. Bernard",
"img": "img/st-bernard.jpg",
"group": "Mastiffs & mountain dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Hummel_Vedor_vd_Robandahoeve.jpg\" rel=\"noopener\">Blanky</a>, CC BY-SA 3.0",
"pop": 1,
"info": "Swiss Alps. Huge rescue dog, red and white, with a broad head."
},
{
"name": "Shar Pei",
"img": "img/shar-pei.jpg",
"group": "Mastiffs & mountain dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Adult_sharpei.jpg\" rel=\"noopener\">Yan Mis/&amp;Den Rakov</a>, CC BY-SA 4.0",
"pop": 1,
"info": "China. Deep wrinkles, small ears and a blue-black tongue."
},
{
"name": "Bullmastiff",
"img": "img/bullmastiff.jpg",
"group": "Mastiffs & mountain dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Bullmastiff_edited.JPG\" rel=\"noopener\">Fausto Moreno</a>, CC BY-SA 3.0",
"info": "England. Bulldog x mastiff estate guard: fawn or brindle, black muzzle."
},
{
"name": "Dogue de Bordeaux",
"img": "img/dogue-de-bordeaux.jpg",
"group": "Mastiffs & mountain dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:French_Mastiff_female_4.jpg\" rel=\"noopener\">Canarian</a>, CC BY-SA 4.0",
"info": "France. Massive red-fawn mastiff with a huge wrinkled head."
},
{
"name": "English Mastiff",
"img": "img/english-mastiff.jpg",
"group": "Mastiffs & mountain dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Westgort_Anticipation_17_months.JPG\" rel=\"noopener\">Radovan Rohovsky</a>, CC BY-SA 3.0",
"info": "England. One of the heaviest breeds: fawn with a black mask and drooping jowls."
},
{
"name": "Great Pyrenees",
"img": "img/great-pyrenees.png",
"group": "Mastiffs & mountain dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Great_Pyrenees_Mountain_Dog_2.png\" rel=\"noopener\">HeartSpoon</a>, CC BY-SA 4.0",
"info": "France/Spain. Big white flock guard with a thick coat and a plumed tail."
},
{
"name": "Leonberger",
"img": "img/leonberger.jpg",
"group": "Mastiffs & mountain dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Leonberger_male.jpg\" rel=\"noopener\">Kurre92</a>, CC BY-SA 4.0",
"info": "Germany. Giant lion-like dog with a long tawny coat and a black mask."
},
{
"name": "Neapolitan Mastiff",
"img": "img/neapolitan-mastiff.jpg",
"group": "Mastiffs & mountain dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:5_Year_old_male_in_Napoli_Stance_(2).jpg\" rel=\"noopener\">Philip Thompson</a>, CC BY-SA 3.0",
"info": "Italy. Enormous, with deep folds of loose skin over the head and body."
},
{
"name": "Tibetan Mastiff",
"img": "img/tibetan-mastiff.jpg",
"group": "Mastiffs & mountain dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:BIR_Grupp_2-_TIBETANSK_MASTIFF%2C_Legenda_Tibeta_Temudzhin_(23938629470).jpg\" rel=\"noopener\">Svenska Mässan from Sweden</a>, CC BY 2.0",
"info": "Tibet. Huge guard dog with a heavy mane around the neck."
},
{
"name": "Yorkshire Terrier",
"img": "img/yorkshire-terrier.jpg",
"group": "Terriers",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:(2_version)_Grupp_3%2C_YORKSHIRETERRIER%2C_NO_UCH_SE_UCH_Oxzar_Amazing_Bel%E2%80%99s_Toffy_(24310212305).jpg\" rel=\"noopener\">Svenska Mässan from Sweden</a>, CC BY-SA 4.0",
"pop": 1,
"info": "England. Tiny terrier with a long, silky steel-blue and tan coat."
},
{
"name": "West Highland White Terrier",
"img": "img/west-highland-white-terrier.jpg",
"group": "Terriers",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:West_Highland_White_Terrier_Krakow.jpg\" rel=\"noopener\">Christopher Walker from Krakow, Poland</a>, CC BY 2.0",
"pop": 1,
"info": "Scotland. Small white terrier with a round, chrysanthemum-like face."
},
{
"name": "Bull Terrier",
"img": "img/bull-terrier.jpg",
"group": "Terriers",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Bullterrier-3453301920.jpg\" rel=\"noopener\">Pixabay User TC-TORRES</a>, CC0",
"pop": 1,
"info": "England. Egg-shaped head with small triangular eyes."
},
{
"name": "Jack Russell Terrier",
"img": "img/jack-russell-terrier.jpg",
"group": "Terriers",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Jack_Russell_Terrier_1.jpg\" rel=\"noopener\">Plank</a>, CC BY 3.0",
"pop": 1,
"info": "England. Small, energetic white terrier with tan or black patches."
},
{
"name": "Airedale Terrier",
"img": "img/airedale-terrier.jpg",
"group": "Terriers",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Airedale_Terrier.jpg\" rel=\"noopener\">by Jane@rangeairevision.com</a>, Copyrighted free use",
"pop": 1,
"info": "England. \"King of terriers\": the largest, tan with a black saddle."
},
{
"name": "Staffordshire Bull Terrier",
"img": "img/staffordshire-bull-terrier.jpg",
"group": "Terriers",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:%D7%A1%D7%90%D7%98%D7%A3_%D7%90%D7%A0%D7%92%D7%9C%D7%99.jpg\" rel=\"noopener\">Or Logassi</a>, CC BY-SA 4.0",
"pop": 1,
"info": "England. Short, stocky and muscular with a broad head and a wide grin."
},
{
"name": "American Staffordshire Terrier",
"img": "img/american-staffordshire-terrier.jpg",
"group": "Terriers",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:AMERICAN_STAFFORDSHIRE_TERRIER%2C_Zican%E2%80%99s_Bz_Ez_Dragon_(24208348891).2.jpg\" rel=\"noopener\">Svenska Mässan from Sweden</a>, CC BY-SA 4.0",
"info": "USA. Taller, heavier cousin of the Staffie; broad skull, short coat."
},
{
"name": "Bedlington Terrier",
"img": "img/bedlington-terrier.jpg",
"group": "Terriers",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Boutchie_apres_championnat_004.JPG\" rel=\"noopener\">David Owsiany</a>, CC BY-SA 4.0",
"info": "England. Looks like a lamb: curly coat and a pear-shaped head."
},
{
"name": "Border Terrier",
"img": "img/border-terrier.jpg",
"group": "Terriers",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Border_Terrier.jpg\" rel=\"noopener\">unknown author</a>, GPL",
"info": "England/Scotland. Small wiry terrier with an otter-shaped head."
},
{
"name": "Cairn Terrier",
"img": "img/cairn-terrier.jpg",
"group": "Terriers",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Cairn-Terrier-Garten1.jpg\" rel=\"noopener\">Ronald Müller-Hagen (Ketterechts)</a>, CC BY-SA 3.0",
"info": "Scotland. Small shaggy terrier with a fox-like face (Toto in The Wizard of Oz)."
},
{
"name": "Scottish Terrier",
"img": "img/scottish-terrier.jpg",
"group": "Terriers",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Scottish_Terrier_Photo_of_Face.jpg\" rel=\"noopener\">Elise Carroll</a>, CC BY-SA 4.0",
"info": "Scotland. Short-legged, usually black, long beard and eyebrows."
},
{
"name": "Soft-coated Wheaten Terrier",
"img": "img/soft-coated-wheaten-terrier.jpg",
"group": "Terriers",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Soft-Coated_Wheaten_Terrier.jpg\" rel=\"noopener\">Terrierkännaren</a>, CC BY-SA 3.0",
"info": "Ireland. Silky, wavy coat the colour of ripe wheat."
},
{
"name": "Wire Fox Terrier",
"img": "img/wire-fox-terrier.jpg",
"group": "Terriers",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Elias1%C4%8Derven2006.jpg\" rel=\"noopener\">Simona Nováková, owner</a>, Public domain",
"info": "England. White with tan and black patches, wiry coat, long flat head."
},
{
"name": "Siberian Husky",
"img": "img/siberian-husky.jpg",
"group": "Spitz & primitive types",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Husky_L.jpg\" rel=\"noopener\">xJaM (talk · contribs)</a>, CC BY-SA 3.0",
"pop": 1,
"info": "Siberia. Sled dog with a thick coat, wolf-like face and often blue eyes."
},
{
"name": "Pomeranian",
"img": "img/pomeranian.jpg",
"group": "Spitz & primitive types",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Pomeranian.JPG\" rel=\"noopener\">Blackoranges</a>, Public domain",
"pop": 1,
"info": "Germany/Poland. Tiny fluffy spitz with a foxy face and plumed tail."
},
{
"name": "Shiba Inu",
"img": "img/shiba-inu.jpg",
"group": "Spitz & primitive types",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Taka_Shiba.jpg\" rel=\"noopener\">Takashiba at English Wikipedia</a>, Public domain",
"pop": 1,
"info": "Japan. Small spitz with a fox-like face, curled tail and red coat."
},
{
"name": "Akita",
"img": "img/akita.png",
"group": "Spitz & primitive types",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Akita_Collage.png\" rel=\"noopener\">Peter Theakston; Keetanii; Melodorakitas; Sevenfatdogs</a>, CC BY 3.0",
"pop": 1,
"info": "Japan. Large, powerful spitz with a curled tail and bear-like head."
},
{
"name": "Samoyed",
"img": "img/samoyed.jpg",
"group": "Spitz & primitive types",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Samojed00.jpg\" rel=\"noopener\">No machine-readable author provided. Pleple2000 assumed (based on copyright claims).</a>, CC BY-SA 3.0",
"pop": 1,
"info": "Siberia. White fluffy spitz with an upturned 'smiling' mouth."
},
{
"name": "Alaskan Malamute",
"img": "img/alaskan-malamute.jpg",
"group": "Spitz & primitive types",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Alaskan_Malamute.jpg\" rel=\"noopener\">SCMW</a>, CC BY 3.0",
"pop": 1,
"info": "Alaska. Big, heavy sled dog; larger and broader than a husky, brown eyes."
},
{
"name": "Chow Chow",
"img": "img/chow-chow.jpg",
"group": "Spitz & primitive types",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Chow-chow_in_Tallinn.JPG\" rel=\"noopener\">Томасина</a>, CC BY-SA 3.0",
"pop": 1,
"info": "China. Lion-like mane and a blue-black tongue."
},
{
"name": "Basenji",
"img": "img/basenji.jpg",
"group": "Spitz & primitive types",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Basenji_Profile_(loosercrop).jpg\" rel=\"noopener\">fugzu</a>, CC BY 2.0",
"info": "Central Africa. The \"barkless\" dog: wrinkled forehead, tightly curled tail."
},
{
"name": "Finnish Spitz",
"img": "img/finnish-spitz.jpg",
"group": "Spitz & primitive types",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Finnish_Spitz_600.jpg\" rel=\"noopener\">unknown author</a>, CC BY-SA 3.0",
"info": "Finland. Fox-red spitz with pricked ears and a curled tail; barks to point birds."
},
{
"name": "Japanese Spitz",
"img": "img/japanese-spitz.jpg",
"group": "Spitz & primitive types",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:BIR_Grupp_5-_JAPANSK_SPETS%2C_Chezzay%E2%80%99s_Nice_N%E2%80%99Easy_(23938629860).jpg\" rel=\"noopener\">Svenska Mässan from Sweden</a>, CC BY 2.0",
"info": "Japan. Small pure-white spitz with a pointed face and a plumed tail."
},
{
"name": "Keeshond",
"img": "img/keeshond.jpg",
"group": "Spitz & primitive types",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Keeshond_Majic_standing_cropped.jpg\" rel=\"noopener\">dancing with wolves</a>, CC BY 2.0",
"info": "Netherlands. Fluffy grey spitz with dark \"spectacles\" round the eyes."
},
{
"name": "Norwegian Elkhound",
"img": "img/norwegian-elkhound.jpg",
"group": "Spitz & primitive types",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Elkhound2020_(cropped).jpg\" rel=\"noopener\">HawkNightingale175</a>, CC BY 4.0",
"info": "Norway. Grey spitz with a black muzzle and a tightly curled tail."
},
{
"name": "Pharaoh Hound",
"img": "img/pharaoh-hound.jpg",
"group": "Spitz & primitive types",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Pies_faraona_e34.jpg\" rel=\"noopener\">Pleple2000</a>, CC BY-SA 3.0",
"info": "Malta. Slim and tan with huge upright ears; it \"blushes\" on the nose and ears."
},
{
"name": "Xoloitzcuintle",
"img": "img/xoloitzcuintle.jpg",
"group": "Spitz & primitive types",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:BIR_Grupp_5-_MEXIKANSK_NAKENHUND%2C_Lokal_Hero%E2%80%99s_King_Og_Hart%E2%80%99s_Istas_(23607403303).jpg\" rel=\"noopener\">Svenska Mässan from Sweden</a>, CC BY 2.0",
"info": "Mexico. Usually hairless: smooth dark skin, big bat ears."
},
{
"name": "Dachshund",
"img": "img/dachshund.jpg",
"group": "Scent hounds",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:%EB%8B%A5%EC%8A%A4%ED%9B%88%ED%8A%B8(%EB%8B%A8%EB%AA%A8%EC%A2%85)_(Dachshund_(Short)).jpg\" rel=\"noopener\">Katemil94</a>, CC BY-SA 4.0",
"pop": 1,
"info": "Germany. 'Sausage dog' with a long body and short legs, bred to hunt badgers."
},
{
"name": "Beagle",
"img": "img/beagle.jpg",
"group": "Scent hounds",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Beagle_600.jpg\" rel=\"noopener\">unknown author</a>, CC BY-SA 3.0",
"pop": 1,
"info": "England. Small scent hound, tricolour coat, long ears, white-tipped tail."
},
{
"name": "Basset Hound",
"img": "img/basset-hound.jpg",
"group": "Scent hounds",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:BassetHound_profil.jpg\" rel=\"noopener\">Cali1008</a>, Public domain",
"pop": 1,
"info": "France. Long, low scent hound with very long ears and droopy eyes."
},
{
"name": "Rhodesian Ridgeback",
"img": "img/rhodesian-ridgeback.jpg",
"group": "Scent hounds",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Rhodesian_ridgeback.jpg\" rel=\"noopener\">Bonnie van den Born, http://www.bonfoto.nl</a>, CC BY-SA 3.0",
"pop": 1,
"info": "Southern Africa. Wheaten coat with a ridge of hair growing backwards along the spine."
},
{
"name": "Bloodhound",
"img": "img/bloodhound.jpg",
"group": "Scent hounds",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Bloodhound_Erland22.jpg\" rel=\"noopener\">User:Erland22</a>, CC BY-SA 4.0",
"pop": 1,
"info": "Belgium/France. Big scent tracker with loose wrinkled skin and long ears."
},
{
"name": "Dalmatian",
"img": "img/dalmatian.jpg",
"group": "Scent hounds",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Sun_Dog_Dalmatian.jpg\" rel=\"noopener\">Bradlien</a>, CC BY-SA 4.0",
"pop": 1,
"info": "Croatia. White coat covered in black or liver spots."
},
{
"name": "Black and Tan Coonhound",
"img": "img/black-and-tan-coonhound.jpg",
"group": "Scent hounds",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Black_and_Tan_Coonhound.jpg\" rel=\"noopener\">Steffen Heinz (Caronna)</a>, CC BY-SA 2.5",
"info": "USA. Black with tan points and very long, low-hung ears."
},
{
"name": "Bluetick Coonhound",
"img": "img/bluetick-coonhound.jpg",
"group": "Scent hounds",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:BluetickCoonhound.jpg\" rel=\"noopener\">unknown author</a>, Public domain",
"info": "USA. Mottled dark-blue coat with black spots."
},
{
"name": "Petit Basset Griffon Vendéen",
"img": "img/petit-basset-griffon-vendeen.jpg",
"group": "Scent hounds",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:P_Basset_Griffon_Vendeen_600.jpg\" rel=\"noopener\">Sannse</a>, CC BY-SA 3.0",
"info": "France. Short-legged scent hound with a rough, tousled coat and a beard."
},
{
"name": "Treeing Walker Coonhound",
"img": "img/treeing-walker-coonhound.jpg",
"group": "Scent hounds",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Treeing-walker-coonhound-standing.jpg\" rel=\"noopener\">Kingkong954</a>, Public domain",
"info": "USA. Tricolour hound like a large beagle; chases raccoons up trees."
},
{
"name": "German Shorthaired Pointer",
"img": "img/german-shorthaired-pointer.jpg",
"group": "Pointers & setters",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Duitse_staande_korthaar_10-10-2.jpg\" rel=\"noopener\">Bonnie van den Born, http://www.bonfoto.nl</a>, CC BY-SA 3.0",
"pop": 1,
"info": "Germany. Liver or liver-and-white ticked, short coat; freezes to point."
},
{
"name": "Brittany",
"img": "img/brittany.jpg",
"group": "Pointers & setters",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Zuri_txakurra_1_(cropped).JPG\" rel=\"noopener\">Olatz / souligne</a>, CC BY-SA 4.0",
"pop": 1,
"info": "France. Leggy orange-and-white or liver-and-white gun dog, often born with a short tail."
},
{
"name": "Vizsla",
"img": "img/vizsla.jpg",
"group": "Pointers & setters",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Wy%C5%BCe%C5%82_w%C4%99gierski_g%C5%82adkow%C5%82osy_500.jpg\" rel=\"noopener\">Pleple2000</a>, CC BY-SA 3.0",
"pop": 1,
"info": "Hungary. Lean pointer with a short golden-rust coat."
},
{
"name": "Weimaraner",
"img": "img/weimaraner.jpg",
"group": "Pointers & setters",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Weimaraner_Freika-2.jpg\" rel=\"noopener\">Rufus46</a>, CC BY-SA 3.0",
"pop": 1,
"info": "Germany. Sleek silver-grey hunting dog with light eyes."
},
{
"name": "Irish Setter",
"img": "img/irish-setter.jpg",
"group": "Pointers & setters",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Can_Setter_dog_GFDL.jpg\" rel=\"noopener\">Luis Miguel Bugallo Sánchez (Lmbuga Commons)(Lmbuga Galipedia) Publicada por/Publish by: Luis Miguel</a>, CC BY-SA 3.0",
"pop": 1,
"info": "Ireland. Deep mahogany-red silky coat."
},
{
"name": "English Pointer",
"img": "img/english-pointer.jpg",
"group": "Pointers & setters",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:English_Pointer_orange-white.jpg\" rel=\"noopener\">Canarian</a>, CC BY-SA 3.0",
"info": "England. Sleek, white with patches; a dished face and a whip tail held straight when pointing."
},
{
"name": "English Setter",
"img": "img/english-setter.jpg",
"group": "Pointers & setters",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:EnglishSetter9_fx_wb.jpg\" rel=\"noopener\">Elf at English Wikipedia</a>, CC BY-SA 3.0",
"info": "England. White with speckles (\"belton\"), silky feathering on legs and tail."
},
{
"name": "German Wirehaired Pointer",
"img": "img/german-wirehaired-pointer.jpg",
"group": "Pointers & setters",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Dan_vom_hardenberg_(cropped).jpg\" rel=\"noopener\">JainaKo</a>, CC BY-SA 3.0",
"info": "Germany. Like the shorthair but with a harsh wiry coat, beard and eyebrows."
},
{
"name": "Gordon Setter",
"img": "img/gordon-setter.jpg",
"group": "Pointers & setters",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Orrvilas_enska_w800px.jpg\" rel=\"noopener\">unknown author</a>, CC BY-SA 3.0",
"info": "Scotland. The heaviest setter: black and tan with silky feathering."
},
{
"name": "Labrador Retriever",
"img": "img/labrador-retriever.jpg",
"group": "Retrievers & spaniels",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Labrador_on_Quantock_(2175262184).jpg\" rel=\"noopener\">IDS.photos from Tiverton, UK</a>, CC BY-SA 2.0",
"pop": 1,
"info": "Canada/UK. Friendly gun dog with an otter-like tail; black, yellow or chocolate."
},
{
"name": "Golden Retriever",
"img": "img/golden-retriever.jpg",
"group": "Retrievers & spaniels",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Golden_Retriever_Dukedestiny01_drvd.jpg\" rel=\"noopener\">Dukedestiny01.jpg: &quot;Janneke Vreugdenhil&quot; derivative work: Anka Friedrich ([[User talk:Ankaaswe Trix </a>, Public domain",
"pop": 1,
"info": "Scotland. Gentle retriever with a long golden coat and feathered tail."
},
{
"name": "English Springer Spaniel",
"img": "img/english-springer-spaniel.jpg",
"group": "Retrievers & spaniels",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Springer_Spaniel_Wide_Shot.jpg\" rel=\"noopener\">Ratsniffer</a>, CC0",
"pop": 1,
"info": "England. Liver-and-white or black-and-white spaniel, longer in the leg than a cocker."
},
{
"name": "English Cocker Spaniel",
"img": "img/english-cocker-spaniel.jpg",
"group": "Retrievers & spaniels",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:%22Bill%22_-_Cocker_spaniel_anglais_2.JPG\" rel=\"noopener\">Jean-Pol GRANDMONT</a>, CC BY 4.0",
"pop": 1,
"info": "England. Medium gun dog with long silky ears."
},
{
"name": "American Cocker Spaniel",
"img": "img/american-cocker-spaniel.jpg",
"group": "Retrievers & spaniels",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:PointbreakHoneyimHome.jpg\" rel=\"noopener\">Kulala</a>, CC BY-SA 4.0",
"info": "USA. Smaller than the English cocker, with a domed head and a heavy coat."
},
{
"name": "Chesapeake Bay Retriever",
"img": "img/chesapeake-bay-retriever.jpg",
"group": "Retrievers & spaniels",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:CH_Chesapeake.jpg\" rel=\"noopener\">George Makatura</a>, Public domain",
"info": "USA. Brown, oily, wavy coat that sheds icy water; yellow eyes."
},
{
"name": "Flat-coated Retriever",
"img": "img/flat-coated-retriever.jpg",
"group": "Retrievers & spaniels",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Flat_Coated_Retriever_-_black.jpg\" rel=\"noopener\">Gunnandreassen</a>, CC BY-SA 3.0",
"info": "England. Glossy black or liver coat lying flat; long head."
},
{
"name": "Lagotto Romagnolo",
"img": "img/lagotto-romagnolo.jpg",
"group": "Retrievers & spaniels",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Bellalagotto4.jpg\" rel=\"noopener\">Entheta</a>, CC BY-SA 3.0",
"info": "Italy. Curly-coated water dog, now the truffle hunter."
},
{
"name": "Nova Scotia Duck Tolling Retriever",
"img": "img/nova-scotia-duck-tolling-retriever.jpg",
"group": "Retrievers & spaniels",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Duck_Toller.jpg\" rel=\"noopener\">Cal119 at English Wikipedia</a>, Public domain",
"info": "Canada. Small red retriever with white marks; \"tolls\" (lures) ducks."
},
{
"name": "Portuguese Water Dog",
"img": "img/portuguese-water-dog.jpg",
"group": "Retrievers & spaniels",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:C%C3%A3o_de_agua_Portugu%C3%AAs_2.jpg\" rel=\"noopener\">Silke Hollje-Schumacher</a>, CC BY-SA 3.0",
"info": "Portugal. Curly or wavy black coat, often clipped like a lion; webbed feet."
},
{
"name": "French Bulldog",
"img": "img/french-bulldog.jpg",
"group": "Companion & toy dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:2008-07-28_Dog_at_Frolick_Field.jpg\" rel=\"noopener\">Ildar Sagdejev (Specious)</a>, CC BY-SA 4.0",
"pop": 1,
"info": "France. Small, stocky, with big upright 'bat ears' and a flat face."
},
{
"name": "Poodle",
"img": "img/poodle.jpg",
"group": "Companion & toy dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Full_attention_(8067543690).jpg\" rel=\"noopener\">Tim Wilson from Blaine, MN, USA</a>, CC BY 2.0",
"pop": 1,
"info": "Germany/France. Curly, low-shedding coat; comes in toy, miniature and standard sizes."
},
{
"name": "Cavalier King Charles Spaniel",
"img": "img/cavalier-king-charles-spaniel.jpg",
"group": "Companion & toy dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:CarterBIS.Tiki.13.6.09.jpg\" rel=\"noopener\">Andreweatock</a>, CC BY-SA 3.0",
"pop": 1,
"info": "England. Small spaniel with long feathered ears and big dark eyes."
},
{
"name": "Shih Tzu",
"img": "img/shih-tzu.jpg",
"group": "Companion & toy dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Shihtzu_(cropped).jpg\" rel=\"noopener\">Canino21</a>, Public domain",
"pop": 1,
"info": "China/Tibet. Small lap dog with a long flowing coat and short muzzle."
},
{
"name": "Havanese",
"img": "img/havanese.jpg",
"group": "Companion & toy dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:DJI_0197_crp_wiki.jpg\" rel=\"noopener\">RenaatPeeters</a>, CC BY-SA 4.0",
"pop": 1,
"info": "Cuba. Small, silky, long coat; the national dog of Cuba."
},
{
"name": "Boston Terrier",
"img": "img/boston-terrier.jpg",
"group": "Companion & toy dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Boston-terrier-carlos-de.JPG\" rel=\"noopener\">Andreas Schlaugat</a>, CC BY 3.0",
"pop": 1,
"info": "USA. Small 'tuxedo' dog: black and white, with a short face and pointed ears."
},
{
"name": "Chihuahua",
"img": "img/chihuahua.jpg",
"group": "Companion & toy dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Chihuahua1_bvdb.jpg\" rel=\"noopener\">Bonnie van den Born, http://www.bonfoto.nl. The original uploader was Cwazi at Dutch Wikipedia.</a>, CC BY-SA 3.0",
"pop": 1,
"info": "Mexico. The smallest breed, with big eyes and large upright ears."
},
{
"name": "Pug",
"img": "img/pug.jpg",
"group": "Companion & toy dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Mops_oct09_cropped2.jpg\" rel=\"noopener\">Mops_oct09.jpg: Dagur Brynjólfsson from Hafnarfjordur, Iceland; derivative work: Anka Friedrich</a>, CC BY-SA 2.0",
"pop": 1,
"info": "China. Small, wrinkled flat face, curled tail, fawn or black."
},
{
"name": "Maltese",
"img": "img/maltese.jpg",
"group": "Companion & toy dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Maltese_600.jpg\" rel=\"noopener\">Sannse</a>, CC BY-SA 3.0",
"pop": 1,
"info": "Mediterranean. Toy dog with a long, straight, pure white coat."
},
{
"name": "Bichon Frisé",
"img": "img/bichon-frise.jpg",
"group": "Companion & toy dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Bichon_Fris%C3%A9_-_studdogbichon.jpg\" rel=\"noopener\">Heike Andres</a>, CC BY-SA 3.0 de",
"pop": 1,
"info": "Mediterranean/France. Small white powder-puff with a curly coat."
},
{
"name": "Papillon",
"img": "img/papillon.jpg",
"group": "Companion & toy dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Outdoor_Continental_Toy_Spaniel_Papillon.jpeg\" rel=\"noopener\">Gvdmoort</a>, CC BY-SA 3.0",
"pop": 1,
"info": "France/Belgium. Toy spaniel whose fringed ears look like butterfly wings."
},
{
"name": "Lhasa Apso",
"img": "img/lhasa-apso.jpg",
"group": "Companion & toy dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Aishia.jpg\" rel=\"noopener\">Elminjas at Dutch Wikipedia</a>, CC BY-SA 3.0",
"pop": 1,
"info": "Tibet. Small with a long straight coat parted down the back; tail curled over."
},
{
"name": "Brussels Griffon",
"img": "img/brussels-griffon.jpg",
"group": "Companion & toy dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Monkey_Bizniz_Drama_Queen.jpg\" rel=\"noopener\">Arne Fagerholt</a>, CC BY 3.0",
"info": "Belgium. Toy dog with a short upturned nose and a bearded, almost human face."
},
{
"name": "Chinese Crested",
"img": "img/chinese-crested.jpg",
"group": "Companion & toy dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:IndyStands.jpg\" rel=\"noopener\">Tommy Gildseth</a>, CC BY 3.0",
"info": "China. Hairless body with silky hair on the head, feet and tail."
},
{
"name": "Coton de Tulear",
"img": "img/coton-de-tulear.jpg",
"group": "Companion & toy dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Coton_de_Tular_1.jpg\" rel=\"noopener\">Uschi Goess (eingestellt von Caronna)</a>, CC BY-SA 3.0",
"info": "Madagascar. Small, white, with a soft coat like cotton."
},
{
"name": "Japanese Chin",
"img": "img/japanese-chin.jpg",
"group": "Companion & toy dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Chin_posing.jpg\" rel=\"noopener\">Joliot</a>, CC BY-SA 3.0",
"info": "Japan. Toy dog with a flat face, wide-set eyes and a silky black-and-white coat."
},
{
"name": "Pekingese",
"img": "img/pekingese.jpg",
"group": "Companion & toy dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:1AKC_Pekingese_Dog_Show_2011.jpg\" rel=\"noopener\">SheltieBoy</a>, CC BY 2.0",
"info": "China. Flat face, lion-like mane and a rolling walk."
},
{
"name": "Tibetan Terrier",
"img": "img/tibetan-terrier.jpg",
"group": "Companion & toy dogs",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Tibet_Terrier_Bennie_(cropped).jpg\" rel=\"noopener\">Mr407SW</a>, Public domain",
"info": "Tibet. Not a terrier: shaggy, square body, big flat \"snowshoe\" feet."
},
{
"name": "Whippet",
"img": "img/whippet.jpg",
"group": "Sighthounds",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Whippet_2018_6.jpg\" rel=\"noopener\">Canarian</a>, CC BY-SA 4.0",
"pop": 1,
"info": "England. Slim sighthound like a small greyhound; very fast."
},
{
"name": "Greyhound",
"img": "img/greyhound.jpg",
"group": "Sighthounds",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:GraceTheGreyhound.jpg\" rel=\"noopener\">Neurodoc</a>, CC BY-SA 3.0",
"pop": 1,
"info": "Ancient breed. Tall, thin racing sighthound with a deep chest."
},
{
"name": "Afghan Hound",
"img": "img/afghan-hound.jpg",
"group": "Sighthounds",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Afghan_dog_-_cropped.jpg\" rel=\"noopener\">Weaveravel</a>, CC BY-SA 4.0",
"info": "Afghanistan. Tall sighthound with a long silky coat and ringed tail."
},
{
"name": "Azawakh",
"img": "img/azawakh.jpg",
"group": "Sighthounds",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Bistrita_2015_(22).jpg\" rel=\"noopener\">Cristian.vantu</a>, CC BY-SA 4.0",
"info": "Sahel (West Africa). Extremely lean, long-legged sighthound; bones show under the skin."
},
{
"name": "Borzoi",
"img": "img/borzoi.jpg",
"group": "Sighthounds",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Chart_rosyjski_borzoj_rybnik-kamien_pl.jpg\" rel=\"noopener\">Pleple2000</a>, CC BY-SA 4.0",
"info": "Russia. Tall, narrow-headed sighthound with a long silky coat."
},
{
"name": "Irish Wolfhound",
"img": "img/irish-wolfhound.jpg",
"group": "Sighthounds",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:(2)_Irish_Wolfhound_4.jpg\" rel=\"noopener\">Dux</a>, CC BY-SA 3.0",
"info": "Ireland. The tallest breed; rough-coated giant sighthound."
},
{
"name": "Italian Greyhound",
"img": "img/italian-greyhound.jpg",
"group": "Sighthounds",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Italian_Greyhound_standing_gray_(cropped).jpg\" rel=\"noopener\">christina</a>, CC BY 2.0",
"info": "Italy. A miniature greyhound: tiny, delicate and fast."
},
{
"name": "Saluki",
"img": "img/saluki.jpg",
"group": "Sighthounds",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Red_Smooth_Saluki.jpg\" rel=\"noopener\">r.</a>, CC BY-SA 3.0",
"info": "Middle East. Slender sighthound with silky feathering on the ears and tail."
},
{
"name": "Scottish Deerhound",
"img": "img/scottish-deerhound.jpg",
"group": "Sighthounds",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Karrie.JPG\" rel=\"noopener\">Sisteskrik</a>, CC BY-SA 3.0",
"info": "Scotland. Very tall greyhound with a rough grey coat."
}
];

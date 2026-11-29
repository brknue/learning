/* Photos (and recordings) from Wikimedia Commons; credit and licence on each item. */
var ITEMS = [
{
"name": "Volkswagen",
"img": "img/volkswagen.png",
"group": "Germany",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:Volkswagen_logo_2019.svg\" rel=\"noopener\">Volkswagen</a>, Public domain",
"pop": 1,
"info": "Germany. The 'people's car' maker: V over W in a circle."
},
{
"name": "BMW",
"img": "img/bmw.png",
"group": "Germany",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:BMW.svg\" rel=\"noopener\">BMW</a>, Public domain",
"pop": 1,
"info": "Germany. Blue and white quarters in a black ring."
},
{
"name": "Mercedes-Benz",
"img": "img/mercedes-benz.png",
"group": "Germany",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:Mercedes-Benz_Logo_2010.svg\" rel=\"noopener\">Mercedes-Benz</a>, Public domain",
"crop": [
0.0,
0.0,
0.254,
1.0,
1.0
],
"pop": 1,
"info": "Germany. Three-pointed star for land, sea and air."
},
{
"name": "Audi",
"img": "img/audi.png",
"group": "Germany",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:Audi-Logo_2016.svg\" rel=\"noopener\">Strichpunkt / KMS Team</a>, Public domain",
"pop": 1,
"info": "Germany. Four interlocking rings for four merged companies."
},
{
"name": "Opel",
"img": "img/opel.png",
"group": "Germany",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:Opel-Logo_2017.svg\" rel=\"noopener\">Unknown authorUnknown author</a>, Public domain",
"pop": 1,
"info": "Germany. A lightning bolt in a circle."
},
{
"name": "Smart",
"img": "img/smart.png",
"group": "Germany",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:Smart_logo.svg\" rel=\"noopener\">Vascer</a>, Public domain",
"info": "Germany. Tiny city cars; a C and an arrow."
},
{
"name": "Toyota",
"img": "img/toyota.png",
"group": "Japan",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:Logo_Toyota.svg\" rel=\"noopener\">©2021 Toyota Motor Sales, U.S.A., Inc.</a>, Public domain",
"crop": [
0.208,
0.2925,
0.382,
0.7028,
1.0
],
"pop": 1,
"info": "Japan. Three ellipses forming a T."
},
{
"name": "Honda",
"img": "img/honda.png",
"group": "Japan",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:Honda_Logo.svg\" rel=\"noopener\">Honda Motor Co., Ltd.</a>, Public domain",
"pop": 1,
"info": "Japan. A bold H."
},
{
"name": "Nissan",
"img": "img/nissan.png",
"group": "Japan",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:Nissan_2020_logo.svg\" rel=\"noopener\">Nissan Motor Corporation</a>, Public domain",
"pop": 1,
"info": "Japan. Name across a circle."
},
{
"name": "Mazda",
"img": "img/mazda.png",
"group": "Japan",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:Mazda_logo_2024.svg\" rel=\"noopener\">Mazda</a>, Public domain",
"crop": [
0.0,
0.0,
0.296,
1.0,
1.223
],
"pop": 1,
"info": "Japan. Stylised M shaped like wings."
},
{
"name": "Subaru",
"img": "img/subaru.png",
"group": "Japan",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:Subaru_Logo_2024.svg\" rel=\"noopener\">TW8 MGP</a>, Public domain",
"crop": [
0.0,
0.0,
1.0,
0.6512,
2.551
],
"pop": 1,
"info": "Japan. Six stars of the Pleiades cluster."
},
{
"name": "Mitsubishi",
"img": "img/mitsubishi.png",
"group": "Japan",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:Mitsubishi_logo.svg\" rel=\"noopener\">Mitsubishi</a>, Public domain",
"pop": 1,
"info": "Japan. Three red diamonds."
},
{
"name": "Suzuki",
"img": "img/suzuki.png",
"group": "Japan",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:Suzuki_logo_2025.svg\" rel=\"noopener\">Suzuki Motor Corporation</a>, Public domain",
"crop": [
0.0,
0.0,
0.192,
1.0,
0.98
],
"pop": 1,
"info": "Japan. A sharp red S."
},
{
"name": "Lexus",
"img": "img/lexus.png",
"group": "Japan",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:Lexus_logo.svg\" rel=\"noopener\">Gaspard</a>, Public domain",
"crop": [
0.02,
0.0909,
0.254,
0.8909,
1.33
],
"pop": 1,
"info": "Japan. Toyota's luxury brand; an L in an oval."
},
{
"name": "Hyundai",
"img": "img/hyundai.png",
"group": "Korea",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:Hyundai_Motor_Company_logo.svg\" rel=\"noopener\">Hyundai Motor Company</a>, Public domain",
"crop": [
0.0,
0.0,
0.254,
1.0,
1.954
],
"pop": 1,
"info": "Korea. A slanted H, like two people shaking hands."
},
{
"name": "Kia",
"img": "img/kia.png",
"group": "Korea",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:KIA_logo3.svg\" rel=\"noopener\">Kia Corporation</a>, Public domain",
"pop": 1,
"info": "Korea. The word KIA in one stroke."
},
{
"name": "Ford",
"img": "img/ford.png",
"group": "USA",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:Ford_logo_flat.svg\" rel=\"noopener\">Ford Motor Company</a>, Public domain",
"pop": 1,
"info": "USA. Blue oval with a script signature."
},
{
"name": "Chevrolet",
"img": "img/chevrolet.png",
"group": "USA",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:Chevrolet-logo.svg\" rel=\"noopener\">Diego HC; converted to svg by FireDragonValo</a>, Public domain",
"crop": [
0.0,
0.0,
1.0,
0.6985,
2.732
],
"pop": 1,
"info": "USA. The golden 'bowtie'."
},
{
"name": "Tesla",
"img": "img/tesla.png",
"group": "USA",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:Tesla_T_symbol.svg\" rel=\"noopener\">Tesla (logo), Fry1989 eh? (vectorization)</a>, Public domain",
"pop": 1,
"info": "USA. A T shaped like part of an electric motor."
},
{
"name": "Cadillac",
"img": "img/cadillac.png",
"group": "USA",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:Cadillac_Logo_2021.svg\" rel=\"noopener\">Cadillac</a>, Public domain",
"crop": [
0.0,
0.0,
1.0,
0.6634,
3.676
],
"pop": 1,
"info": "USA. A crest; luxury brand of General Motors."
},
{
"name": "Buick",
"img": "img/buick.png",
"group": "USA",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:Buick-logo.svg\" rel=\"noopener\">Buik</a>, Public domain",
"info": "USA. Three shields."
},
{
"name": "Lincoln",
"img": "img/lincoln.png",
"group": "USA",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:Lincoln_logo.svg\" rel=\"noopener\">Original image: Lincoln. SVG version: Angelus</a>, Public domain",
"crop": [
0.0,
0.0,
1.0,
0.619,
4.274
],
"info": "USA. A four-pointed star in a rectangle."
},
{
"name": "Maserati",
"img": "img/maserati.png",
"group": "Italy",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:Maserati_logo_2.svg\" rel=\"noopener\">Maserati</a>, Public domain",
"crop": [
0.0,
0.0,
1.0,
0.7241,
3.401
],
"pop": 1,
"info": "Italy. Neptune's trident."
},
{
"name": "Renault",
"img": "img/renault.png",
"group": "France",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:Renault_2021.svg\" rel=\"noopener\">Renault</a>, Public domain",
"pop": 1,
"info": "France. A diamond."
},
{
"name": "Citroën",
"img": "img/citroen.png",
"group": "France",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:Citroen_2022.svg\" rel=\"noopener\">Citroën</a>, Public domain",
"crop": [
0.12,
0.0,
0.88,
0.7582,
1.027
],
"pop": 1,
"info": "France. Two chevrons (double V)."
},
{
"name": "Bugatti",
"img": "img/bugatti.png",
"group": "France",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:Bugatti_logo.svg\" rel=\"noopener\">Bugatti</a>, Public domain",
"info": "France. Red oval with EB."
},
{
"name": "SEAT",
"img": "img/seat.png",
"group": "Spain",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:SEAT_Logo_from_2017.svg\" rel=\"noopener\">SEAT S.A.</a>, Public domain",
"crop": [
0.0,
0.0,
1.0,
0.6558,
1.916
],
"pop": 1,
"info": "Spain. A sharp S."
},
{
"name": "Rolls-Royce",
"img": "img/rolls-royce.png",
"group": "UK",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:Rolls-royce.svg\" rel=\"noopener\">Logo der Rolls-Royce Group plc</a>, Public domain",
"pop": 1,
"info": "UK. Two overlapping Rs."
},
{
"name": "Mini",
"img": "img/mini.png",
"group": "UK",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:MINI_logo.svg\" rel=\"noopener\">BMW SVG by CMetalCore This W3C-unspecified vector image was created with Inkscape .</a>, Public domain",
"pop": 1,
"info": "UK. Wings around a circle with MINI."
},
{
"name": "Dacia",
"img": "img/dacia.png",
"group": "Romania",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:Dacia-Logo-2021.svg\" rel=\"noopener\">Renault Group</a>, Public domain",
"crop": [
0.0,
0.0,
1.0,
0.4672,
3.906
],
"info": "Romania. Budget brand of Renault."
},
{
"name": "MG",
"img": "img/mg.png",
"group": "UK",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:MG_Motor_2021_logo.svg\" rel=\"noopener\">SAIC Motor</a>, Public domain",
"pop": 1,
"info": "UK (now owned by SAIC, China). The letters MG in an octagon, from Morris Garages."
},
{
"name": "Vauxhall",
"img": "img/vauxhall.png",
"group": "UK",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:Vauxhall_logo_2026.svg\" rel=\"noopener\">Vauxhall</a>, Public domain",
"crop": [
0.25,
0.0,
0.732,
0.6986,
1.0
],
"pop": 1,
"info": "UK. A griffin holding a flag, from the arms of the Vauxhall area of London."
},
{
"name": "Koenigsegg",
"img": "img/koenigsegg.png",
"group": "Sweden",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:Koenigsegg_logo.svg\" rel=\"noopener\">™/® Koenigsegg Automotive AB</a>, Public domain",
"crop": [
0.0,
0.0,
0.18,
0.9921,
0.72
],
"info": "Sweden. Hypercar maker; the shield is the founder's family coat of arms."
},
{
"name": "Polestar",
"img": "img/polestar.png",
"group": "Sweden",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:Polestar_logo_2020.svg\" rel=\"noopener\">Unknown artistUnknown artist</a>, Public domain",
"pop": 1,
"info": "Sweden. Electric brand from Volvo; two chevrons forming a four-pointed star."
},
{
"name": "Rivian",
"img": "img/rivian.png",
"group": "USA",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:Rivian_logo.svg\" rel=\"noopener\">Unknown authorUnknown author</a>, Public domain",
"crop": [
0.006,
0.0286,
0.21,
0.9714,
1.03
],
"info": "USA. Electric trucks; two arrows pointing up and down like a compass."
},
{
"name": "Infiniti",
"img": "img/infiniti.png",
"group": "Japan",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:Infiniti_logo_1989_-_no_text.svg\" rel=\"noopener\">Infiniti</a>, Public domain",
"pop": 1,
"info": "Japan. Nissan's luxury brand: a road running to the horizon."
},
{
"name": "Acura",
"img": "img/acura.png",
"group": "Japan",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:Acura_logo.svg\" rel=\"noopener\">Basavarajtalwar</a>, Public domain",
"crop": [
0.324,
0.0,
0.654,
0.6074,
1.006
],
"pop": 1,
"info": "Japan. Honda's luxury brand: a calliper drawn like a letter A."
},
{
"name": "NIO",
"img": "img/nio.png",
"group": "China",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:NIO_logo_emblem.svg\" rel=\"noopener\">Original: NIO (car company) Vectorization: UnknownUnknown</a>, Public domain",
"info": "China. Electric cars; a sky (dome) above a road."
},
{
"name": "Chery",
"img": "img/chery.png",
"group": "China",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:Chery_logo.svg\" rel=\"noopener\">Chery</a>, Public domain",
"crop": [
0.198,
0.0,
0.802,
0.5181,
3.02
],
"info": "China. A stylised A in an oval, like a diamond shape opened up."
},
{
"name": "XPeng",
"img": "img/xpeng.png",
"group": "China",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:XPeng_logo.svg\" rel=\"noopener\">XPeng Motor</a>, Public domain",
"crop": [
0.002,
0.0161,
0.234,
0.9839,
1.933
],
"info": "China. Electric cars; a flat X like a pair of wings."
},
{
"name": "Tata",
"img": "img/tata.png",
"group": "India",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:Tata_logo.svg\" rel=\"noopener\">Tata Group</a>, Public domain",
"crop": [
0.15,
0.0543,
0.852,
0.563,
1.5
],
"info": "India. A T in a circle, the mark of the whole Tata group."
},
{
"name": "SsangYong",
"img": "img/ssangyong.png",
"group": "Korea",
"credit": "Logo: <a href=\"https://commons.wikimedia.org/wiki/File:Ssangyong_logo.svg\" rel=\"noopener\">Ssangyong Group</a>, Public domain",
"crop": [
0.0,
0.0,
0.336,
1.0,
0.971
],
"info": "Korea (now KGM). Two wing-like curves for \"twin dragons\"."
}
];

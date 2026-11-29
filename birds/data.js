/* Photos (and recordings) from Wikimedia Commons; credit and licence on each item. */
var ITEMS = [
{
"name": "American robin",
"img": "img/american-robin.jpg",
"group": "North America",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:American_robin_(71307).jpg\" rel=\"noopener\">Rhododendrites</a>, CC BY-SA 4.0 · Recording: <a href=\"https://commons.wikimedia.org/wiki/File%3ATurdus_migratorius_-_American_Robin_XC112597.mp3\" rel=\"noopener\">Jonathon Jongsma</a>, CC BY-SA 3.0",
"sci": "Turdus migratorius",
"info": "Cheery, rising and falling 'cheerily, cheer up, cheerio'.",
"audio": "audio/american-robin.mp3"
},
{
"name": "Barn swallow",
"img": "img/barn-swallow.jpg",
"group": "Europe",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Rauchschwalbe_Hirundo_rustica.jpg\" rel=\"noopener\">Andreas Trepte</a>, CC BY-SA 2.5 · Recording: <a href=\"https://commons.wikimedia.org/wiki/File%3AHirundo_rustica_-_Barn_Swallow_XC492101.mp3\" rel=\"noopener\">Marie-Lan Taÿ Pamart</a>, CC BY-SA 4.0",
"sci": "Hirundo rustica",
"info": "Fast twittering with a grating rattle in the middle.",
"audio": "audio/barn-swallow.mp3"
},
{
"name": "Barred owl",
"img": "img/barred-owl.jpg",
"group": "North America",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Barred_Owl_(33795815188).jpg\" rel=\"noopener\">Andy Reago &amp; Chrissy McClarren</a>, CC BY 2.0 · Recording: <a href=\"https://commons.wikimedia.org/wiki/File%3AStrix_varia_-_Barred_Owl_XC457078.mp3\" rel=\"noopener\">Rob Porter</a>, CC BY-SA 4.0",
"sci": "Strix varia",
"info": "'Who cooks for you? Who cooks for you-all?'",
"audio": "audio/barred-owl.mp3"
},
{
"name": "Black-capped chickadee",
"img": "img/black-capped-chickadee.jpg",
"group": "North America",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Poecile-atricapilla-001.jpg\" rel=\"noopener\">No machine-readable author provided. Mdf assumed (based on copyright claims).</a>, CC BY-SA 3.0 · Recording: <a href=\"https://commons.wikimedia.org/wiki/File%3APoecile_atricapillus_-_Black-capped_Chickadee_XC77884.mp3\" rel=\"noopener\">Jonathon Jongsma</a>, CC BY-SA 3.0",
"sci": "Poecile atricapillus",
"info": "Says 'chick-a-dee-dee-dee'; song is a clear 'fee-bee'.",
"audio": "audio/black-capped-chickadee.mp3"
},
{
"name": "Blue jay",
"img": "img/blue-jay.jpg",
"group": "North America",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Blue_jay_in_PP_(30960).jpg\" rel=\"noopener\">Rhododendrites</a>, CC BY-SA 4.0 · Recording: <a href=\"https://commons.wikimedia.org/wiki/File%3ABlue_Jay_%C2%B7_Geai_Bleu_Cyanocitta_cristata_-_La_P%C3%AAche%2C_Quebec_2026-09-03.mp3\" rel=\"noopener\">Ryan Hodnett</a>, CC BY-SA 4.0",
"sci": "Cyanocitta cristata",
"info": "Loud harsh 'jay! jay!' and squeaky-gate calls; mimics hawks.",
"audio": "audio/blue-jay.mp3"
},
{
"name": "Carrion crow",
"img": "img/carrion-crow.jpg",
"group": "Europe",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Carrion_crow_2022_04_05_05_02.jpg\" rel=\"noopener\">Alexis Lours</a>, CC BY 4.0 · Recording: <a href=\"https://commons.wikimedia.org/wiki/File%3ACorvus_corone_-_Carrion_Crow_XC509838.mp3\" rel=\"noopener\">Marie-Lan Taÿ Pamart</a>, CC BY-SA 4.0",
"sci": "Corvus corone",
"info": "Harsh, rolling 'kraah' repeated in threes or fours.",
"audio": "audio/carrion-crow.mp3"
},
{
"name": "Common blackbird",
"img": "img/common-blackbird.jpg",
"group": "Europe",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Common_Blackbird.jpg\" rel=\"noopener\">Andreas Trepte</a>, CC BY-SA 2.5 · Recording: <a href=\"https://commons.wikimedia.org/wiki/File%3ATurdus_merula_-_Common_Blackbird_XC436361.mp3\" rel=\"noopener\">Joost van Bruggen</a>, CC BY-SA 4.0",
"sci": "Turdus merula",
"info": "Rich, slow, fluting song from rooftops at dusk; loud chinking alarm call.",
"audio": "audio/common-blackbird.mp3"
},
{
"name": "Common chaffinch",
"img": "img/common-chaffinch.jpg",
"group": "Europe",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Male_Chaffinch_-_Fringilla_coelebs.jpg\" rel=\"noopener\">caroline legg</a>, CC BY 2.0 · Recording: <a href=\"https://commons.wikimedia.org/wiki/File%3AFringilla_coelebs_-_Common_Chaffinch_XC560861.mp3\" rel=\"noopener\">Olivier Grimm</a>, CC BY-SA 4.0",
"sci": "Fringilla coelebs",
"info": "Short cascading phrase that speeds up and ends with a flourish, like a bowler running up.",
"audio": "audio/common-chaffinch.mp3"
},
{
"name": "Common chiffchaff",
"img": "img/common-chiffchaff.jpg",
"group": "Europe",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Common_Chiffchaff_2025_04_04_01.jpg\" rel=\"noopener\">Alexis Lours</a>, CC BY 4.0 · Recording: <a href=\"https://commons.wikimedia.org/wiki/File%3APhylloscopus_collybita_-_Common_Chiffchaff_XC501590.mp3\" rel=\"noopener\">Diana Doyle</a>, CC BY-SA 4.0",
"sci": "Phylloscopus collybita",
"info": "Says its name: 'chiff-chaff-chiff-chaff', uneven and repetitive.",
"audio": "audio/common-chiffchaff.mp3"
},
{
"name": "Common cuckoo",
"img": "img/common-cuckoo.jpg",
"group": "Europe",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Cuckoo_(51169010335).jpg\" rel=\"noopener\">Andy Morffew from Itchen Abbas, Hampshire, UK</a>, CC BY 2.0 · Recording: <a href=\"https://commons.wikimedia.org/wiki/File%3ACuculus_canorus_-_Common_Cuckoo_XC537460.mp3\" rel=\"noopener\">Benoît Van Hecke</a>, CC BY-SA 4.0",
"sci": "Cuculus canorus",
"info": "The famous two-note 'cuck-oo', the male's spring call.",
"audio": "audio/common-cuckoo.mp3"
},
{
"name": "Common nightingale",
"img": "img/common-nightingale.jpg",
"group": "Europe",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Luscinia_megarhynchos_-_Common_nightingale_-_Nachtegaal_(cropped).jpg\" rel=\"noopener\">Warrieboy</a>, CC BY-SA 4.0 · Recording: <a href=\"https://commons.wikimedia.org/wiki/File%3ANightinggale_song.wav\" rel=\"noopener\">Michael Hohner</a>, CC BY-SA 3.0 de",
"sci": "Luscinia megarhynchos",
"info": "Powerful, varied song with deep 'jug-jug' notes and long crescendos, often at night.",
"audio": "audio/common-nightingale.mp3"
},
{
"name": "Common wood pigeon",
"img": "img/common-wood-pigeon.jpg",
"group": "Europe",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Columba_palumbus_EM1B1397_(27445478998).jpg\" rel=\"noopener\">Bengt Nyman from Vaxholm, Sweden</a>, CC BY 2.0 · Recording: <a href=\"https://commons.wikimedia.org/wiki/File%3ACorvus_corone_-_Carrion_Crow_XC524682.mp3\" rel=\"noopener\">Marie-Lan Taÿ Pamart</a>, CC BY-SA 4.0",
"sci": "Columba palumbus",
"info": "Soft five-note coo: 'coo-COO-coo, coo-coo'.",
"audio": "audio/common-wood-pigeon.mp3"
},
{
"name": "Eurasian blue tit",
"img": "img/eurasian-blue-tit.jpg",
"group": "Europe",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Eurasian_blue_tit_Lancashire.jpg\" rel=\"noopener\">Francis Franklin</a>, CC BY-SA 3.0 · Recording: <a href=\"https://commons.wikimedia.org/wiki/File%3ACyanistes_caeruleus_-_Eurasian_Blue_Tit_XC539309.mp3\" rel=\"noopener\">Benoît Van Hecke</a>, CC BY-SA 4.0",
"sci": "Cyanistes caeruleus",
"info": "High 'tsee-tsee' followed by a fast trill.",
"audio": "audio/eurasian-blue-tit.mp3"
},
{
"name": "Eurasian collared dove",
"img": "img/eurasian-collared-dove.jpg",
"group": "Europe",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:2022-04-06_Streptopelia_decaocto%2C_Plovdiv%2C_Bulgaria_1.jpg\" rel=\"noopener\">stevem4560</a>, CC BY 4.0 · Recording: <a href=\"https://commons.wikimedia.org/wiki/File%3AChant_Tourterelle_Turque_domestiqu%C3%A9e_(Siffli).wav\" rel=\"noopener\">Opsylac</a>, CC BY-SA 4.0",
"sci": "Streptopelia decaocto",
"info": "Three-note 'coo-COO-coo', stress on the middle.",
"audio": "audio/eurasian-collared-dove.mp3"
},
{
"name": "Eurasian magpie",
"img": "img/eurasian-magpie.jpg",
"group": "Europe",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Eurasian_magpie_2024_03_03_02.jpg\" rel=\"noopener\">Alexis Lours</a>, CC BY 4.0 · Recording: <a href=\"https://commons.wikimedia.org/wiki/File%3APica_pica-2015.6.11-part_1.flac\" rel=\"noopener\">Spyros Papanastasiou</a>, CC0",
"sci": "Pica pica",
"info": "Rattling chatter, like a machine gun.",
"audio": "audio/eurasian-magpie.mp3"
},
{
"name": "Eurasian skylark",
"img": "img/eurasian-skylark.jpg",
"group": "Europe",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Skylark_2%2C_Lake_District%2C_England_-_June_2009.jpg\" rel=\"noopener\">User:Diliff</a>, CC BY-SA 3.0 · Recording: <a href=\"https://commons.wikimedia.org/wiki/File%3AAlauda_arvensis_-_Eurasian_Skylark_XC528350.mp3\" rel=\"noopener\">Jens Loose</a>, CC BY-SA 4.0",
"sci": "Alauda arvensis",
"info": "Endless bubbling song poured out while hovering high over fields.",
"audio": "audio/eurasian-skylark.mp3"
},
{
"name": "Eurasian wren",
"img": "img/eurasian-wren.jpg",
"group": "Europe",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Eurasian_wren_2023_12_31_02.jpg\" rel=\"noopener\">Alexis Lours</a>, CC BY 4.0 · Recording: <a href=\"https://commons.wikimedia.org/wiki/File%3ATroglodytes_troglodytes_-_Eurasian_Wren_XC513761.mp3\" rel=\"noopener\">GESHORS Yann</a>, CC BY-SA 4.0",
"sci": "Troglodytes troglodytes",
"info": "Tiny bird, astonishingly loud: a long, fast rattle of trills.",
"audio": "audio/eurasian-wren.mp3"
},
{
"name": "European robin",
"img": "img/european-robin.jpg",
"group": "Europe",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Erithacus_rubecula_with_cocked_head.jpg\" rel=\"noopener\">Francis C. Franklin</a>, CC BY-SA 3.0 · Recording: <a href=\"https://commons.wikimedia.org/wiki/File%3AErithacus_rubecula_-_European_Robin_XC436940.mp3\" rel=\"noopener\">Joost van Bruggen</a>, CC BY-SA 4.0",
"sci": "Erithacus rubecula",
"info": "Thin, wistful, tumbling phrases; sings in winter and even at night under streetlights.",
"audio": "audio/european-robin.mp3"
},
{
"name": "Great spotted woodpecker",
"img": "img/great-spotted-woodpecker.jpg",
"group": "Europe",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Great_spotted_woodpecker_(Dendrocopos_major)_male_Drenthe.jpg\" rel=\"noopener\">Charles J. Sharp</a>, CC BY-SA 4.0 · Recording: <a href=\"https://commons.wikimedia.org/wiki/File%3ADendrocopos_major_-_Buntspecht_-_Karausche.wav\" rel=\"noopener\">MVmath20</a>, CC BY-SA 4.0",
"sci": "Dendrocopos major",
"info": "Sharp 'kik' call and fast drumming on dead wood in spring.",
"audio": "audio/great-spotted-woodpecker.mp3"
},
{
"name": "Great tit",
"img": "img/great-tit.jpg",
"group": "Europe",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Great_tit_(Parus_major)%2C_Parc_du_Rouge-Cloitre%2C_For%C3%AAt_de_Soignes%2C_Brussels_(26194636951).jpg\" rel=\"noopener\">Frank Vassen from Brussels, Belgium</a>, CC BY 2.0 · Recording: <a href=\"https://commons.wikimedia.org/wiki/File%3AParus_major_-_Great_Tit_XC541197.mp3\" rel=\"noopener\">Benoît Van Hecke</a>, CC BY-SA 4.0",
"sci": "Parus major",
"info": "Ringing 'teacher-teacher-teacher', like a squeaky bicycle pump.",
"audio": "audio/great-tit.mp3"
},
{
"name": "House sparrow",
"img": "img/house-sparrow.jpg",
"group": "Europe",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:House_sparrow_male_in_Prospect_Park_(53532).jpg\" rel=\"noopener\">Rhododendrites</a>, CC BY-SA 4.0 · Recording: <a href=\"https://commons.wikimedia.org/wiki/File%3APasser_domesticus_-_House_Sparrow_XC433158.mp3\" rel=\"noopener\">Joost van Bruggen</a>, CC BY-SA 4.0",
"sci": "Passer domesticus",
"info": "Simple cheerful chirps, often in noisy groups.",
"audio": "audio/house-sparrow.mp3"
},
{
"name": "Mallard",
"img": "img/mallard.jpg",
"group": "Europe & North America",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Anas_platyrhynchos_male_female_quadrat.jpg\" rel=\"noopener\">This picture was realized by Richard Bartz by using a Canon EF 70-300mm f/4-5.6 IS USM Lens</a>, CC BY-SA 2.5 · Recording: <a href=\"https://commons.wikimedia.org/wiki/File%3AAnas_platyrhynchos_-_Mallard_XC518422.mp3\" rel=\"noopener\">Marie-Lan Taÿ Pamart</a>, CC BY-SA 4.0",
"sci": "Anas platyrhynchos",
"info": "The female gives the classic loud, falling 'quack-quack-quack'.",
"audio": "audio/mallard.mp3"
},
{
"name": "Northern cardinal",
"img": "img/northern-cardinal.jpg",
"group": "North America",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Male_northern_cardinal_in_Central_Park_(52612).jpg\" rel=\"noopener\">Rhododendrites</a>, CC BY-SA 4.0 · Recording: <a href=\"https://commons.wikimedia.org/wiki/File%3ACardinalis_cardinalis_-_Northern_Cardinal_XC112830.mp3\" rel=\"noopener\">Jonathon Jongsma</a>, CC BY-SA 3.0",
"sci": "Cardinalis cardinalis",
"info": "Loud clear whistles: 'birdy-birdy-birdy' or 'cheer-cheer-cheer'.",
"audio": "audio/northern-cardinal.mp3"
},
{
"name": "Red-winged blackbird",
"img": "img/red-winged-blackbird.png",
"group": "North America",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Red-Winged_Blackbird.png\" rel=\"noopener\">Chuck Homler, Focus On Wildlife</a>, CC BY-SA 4.0 · Recording: <a href=\"https://commons.wikimedia.org/wiki/File%3AAgelaius_phoeniceus_-_Red-winged_Blackbird_XC569293.mp3\" rel=\"noopener\">Eric B</a>, CC BY-SA 4.0",
"sci": "Agelaius phoeniceus",
"info": "Gurgling 'conk-la-reee' from cattails.",
"audio": "audio/red-winged-blackbird.mp3"
},
{
"name": "Song sparrow",
"img": "img/song-sparrow.jpg",
"group": "North America",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Song_sparrow_in_Prospect_Park_(93031).jpg\" rel=\"noopener\">Rhododendrites</a>, CC BY-SA 4.0 · Recording: <a href=\"https://commons.wikimedia.org/wiki/File%3AMelospiza_melodia_-_Song_Sparrow_XC99569.mp3\" rel=\"noopener\">Jonathon Jongsma</a>, CC BY-SA 3.0",
"sci": "Melospiza melodia",
"info": "Starts with a few clear notes, then a jumble and a trill: 'Madge, Madge, put on your tea-kettle'.",
"audio": "audio/song-sparrow.mp3"
},
{
"name": "Song thrush",
"img": "img/song-thrush.jpg",
"group": "Europe",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:%D0%9F%D0%B5%D0%B2%D1%87%D0%B8%D0%B9_%D0%B4%D1%80%D0%BE%D0%B7%D0%B4_%D0%BD%D0%B0_%D0%BF%D0%B5%D0%BD%D1%8C%D0%BA%D0%B5_(Turdus_philomelos)%2C_%D0%91%D0%B8%D1%82%D1%86%D0%B5%D0%B2%D1%81%D0%BA%D0%B8%D0%B9_%D0%BB%D0%B5%D1%81.jpg\" rel=\"noopener\">Dion Art</a>, CC BY-SA 4.0 · Recording: <a href=\"https://commons.wikimedia.org/wiki/File%3ATurdus_philomelos_-_Song_Thrush_XC432917.mp3\" rel=\"noopener\">Joost van Bruggen</a>, CC BY-SA 4.0",
"sci": "Turdus philomelos",
"info": "Repeats each bold phrase two to four times.",
"audio": "audio/song-thrush.mp3"
},
{
"name": "Tawny owl",
"img": "img/tawny-owl.jpg",
"group": "Europe",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Strix_aluco_3_(Martin_Mecnarowski).jpg\" rel=\"noopener\">Martin Mecnarowski (http://www.photomecan.eu/)</a>, CC BY-SA 3.0 · Recording: <a href=\"https://commons.wikimedia.org/wiki/File%3ACARABO_Strix_Aluco231130_0180_MIX.01.wav\" rel=\"noopener\">Juan lacruz</a>, CC BY-SA 4.0",
"sci": "Strix aluco",
"info": "The female's 'ke-wick' and the male's wavering 'hoo-hoo-hooo'.",
"audio": "audio/tawny-owl.mp3"
}
];

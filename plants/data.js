/* Photos (and recordings) from Wikimedia Commons; credit and licence on each item. */
var ITEMS = [
{
"name": "Poison ivy",
"img": "img/poison-ivy.jpg",
"group": "Dangerous",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:2014-10-29_13_43_39_Poison_Ivy_foliage_during_autumn_leaf_coloration_in_Ewing%2C_New_Jersey.JPG\" rel=\"noopener\">Famartin</a>, CC BY-SA 4.0",
"sci": "Toxicodendron radicans",
"info": "'Leaves of three, let it be.' Its oil causes an itchy rash. North America."
},
{
"name": "Giant hogweed",
"img": "img/giant-hogweed.jpg",
"group": "Dangerous",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Giant_hogweed_in_Dunnyduff_Woods%2C_Keith.jpg\" rel=\"noopener\">Lucas Kendall</a>, CC BY-SA 4.0",
"sci": "Heracleum mantegazzianum",
"info": "Huge white flower umbrellas up to 5 m tall; sap plus sunlight burns skin."
},
{
"name": "Deadly nightshade",
"img": "img/deadly-nightshade.jpg",
"group": "Dangerous",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Atropa_belladonna_(16627871072).jpg\" rel=\"noopener\">Joan Simon from Barcelona, España</a>, CC BY-SA 2.0",
"sci": "Atropa belladonna",
"info": "Shiny black berries and purple bell flowers; very poisonous."
},
{
"name": "Foxglove",
"img": "img/foxglove.jpg",
"group": "Dangerous",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Digitalis_purpurea_LC0101.jpg\" rel=\"noopener\">Jörg Hempel</a>, CC BY-SA 3.0 de",
"sci": "Digitalis purpurea",
"info": "Tall spikes of purple bells; contains heart drugs; poisonous."
},
{
"name": "Poison hemlock",
"img": "img/poison-hemlock.jpg",
"group": "Dangerous",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Conium.jpg\" rel=\"noopener\">unknown author</a>, Public domain",
"sci": "Conium maculatum",
"info": "Purple-blotched hollow stems, mousy smell; deadly. Looks like cow parsley."
},
{
"name": "Lily of the valley",
"img": "img/lily-of-the-valley.jpg",
"group": "Dangerous",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Convallaria_majalis_inflorescence_-_Keila.jpg\" rel=\"noopener\">Ivar Leidus</a>, CC BY-SA 4.0",
"sci": "Convallaria majalis",
"info": "Small white bells; poisonous. Its leaves look like wild garlic but do not smell of garlic."
},
{
"name": "Oleander",
"img": "img/oleander.jpg",
"group": "Dangerous",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Nerium_oleander_flowers_leaves.jpg\" rel=\"noopener\">Alvesgaspar</a>, CC BY 2.5",
"sci": "Nerium oleander",
"info": "Popular hedge with pink or white flowers; every part is toxic."
},
{
"name": "Stinging nettle",
"img": "img/stinging-nettle.jpg",
"group": "Dangerous",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Fen_nettle_(Urtica_dioica_ssp._galeopsifolia)_-_geograph.org.uk_-_5423125.jpg\" rel=\"noopener\">Evelyn Simak</a>, CC BY-SA 2.0",
"sci": "Urtica dioica",
"info": "Hairs inject a stinging liquid; young leaves are edible when cooked."
},
{
"name": "Monkshood",
"img": "img/monkshood.jpg",
"group": "Dangerous",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Aconitum_napellus_230705.jpg\" rel=\"noopener\">Bernd Haynold</a>, CC BY-SA 2.5",
"sci": "Aconitum napellus",
"info": "Hooded blue-purple flowers; one of Europe's most poisonous plants."
},
{
"name": "Castor oil plant",
"img": "img/castor-oil-plant.jpg",
"group": "Dangerous",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Ricinus_March_2010-1.jpg\" rel=\"noopener\">Alvesgaspar</a>, CC BY-SA 3.0",
"sci": "Ricinus communis",
"info": "Big star-shaped leaves; its seeds contain ricin."
},
{
"name": "Wild garlic",
"img": "img/wild-garlic.jpg",
"group": "Wild & look-alikes",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Photo_of_Allium_Ursinum%2C_wild_garlic%2C_north-west_Hampshire%2C_UK%2C_May_2014.jpg\" rel=\"noopener\">Rodolph</a>, CC BY-SA 3.0",
"sci": "Allium ursinum",
"info": "Broad leaves that smell strongly of garlic when crushed; white star flowers."
},
{
"name": "Cow parsley",
"img": "img/cow-parsley.jpg",
"group": "Wild & look-alikes",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Anthriscus_sylvestris_TK_2021-05-16_2.jpg\" rel=\"noopener\">T. Kebert</a>, CC BY-SA 4.0",
"sci": "Anthriscus sylvestris",
"info": "Lacy white flower umbrellas on roadsides; easy to confuse with hemlock."
},
{
"name": "Elder",
"img": "img/elder.jpg",
"group": "Wild & look-alikes",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Sambucus_nigra_004.jpg\" rel=\"noopener\">Willow</a>, CC BY 2.5",
"sci": "Sambucus nigra",
"info": "Flat clusters of creamy flowers, then black berries (cook before eating)."
},
{
"name": "Dandelion",
"img": "img/dandelion.jpg",
"group": "Wild & look-alikes",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Taraxacum_officinale_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-135.jpg\" rel=\"noopener\">Walther Otto Müller</a>, Public domain",
"sci": "Taraxacum officinale",
"info": "Yellow flower that turns into a 'clock' of seeds; toothed leaves."
},
{
"name": "Common daisy",
"img": "img/common-daisy.jpg",
"group": "Wild & look-alikes",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Bellis_perennis_sl1.jpg\" rel=\"noopener\">Stefan.lefnaer</a>, CC BY-SA 4.0",
"sci": "Bellis perennis",
"info": "White petals round a yellow centre; closes at night."
},
{
"name": "Wheat",
"img": "img/wheat.jpg",
"group": "Crops",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Vehn%C3%A4pelto_6.jpg\" rel=\"noopener\">kallerna</a>, CC BY-SA 4.0",
"sci": "Triticum aestivum",
"info": "The world's most widely grown cereal; makes flour for bread."
},
{
"name": "Rice",
"img": "img/rice.jpg",
"group": "Crops",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Mature_Rice_(India)_by_Augustus_Binu.jpg\" rel=\"noopener\">Augustus Binu : flickr : Instagram</a>, CC BY-SA 3.0",
"sci": "Oryza sativa",
"info": "Grown in flooded paddies; feeds more than half the world."
},
{
"name": "Maize",
"img": "img/maize.jpg",
"group": "Crops",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Zea_mays_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-283.jpg\" rel=\"noopener\">Franz Eugen Köhler, Köhler&#x27;s Medizinal-Pflanzen</a>, Public domain",
"sci": "Zea mays",
"info": "Corn: tall grass with cobs of kernels; the biggest grain crop by weight."
},
{
"name": "Potato",
"img": "img/potato.jpg",
"group": "Crops",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Patates.jpg\" rel=\"noopener\">Scott Bauer, USDA ARS</a>, Public domain",
"sci": "Solanum tuberosum",
"info": "Underground tubers; flowers like its cousins tomato and nightshade."
},
{
"name": "Soybean",
"img": "img/soybean.jpg",
"group": "Crops",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Soybean.USDA.jpg\" rel=\"noopener\">unknown author</a>, Public domain",
"sci": "Glycine max",
"info": "Hairy pods with protein-rich beans; used for tofu, oil and animal feed."
},
{
"name": "Coffee",
"img": "img/coffee.jpg",
"group": "Crops",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Coffee_Flowers.JPG\" rel=\"noopener\">Marcelo Corrêa</a>, CC BY-SA 3.0",
"sci": "Coffea arabica",
"info": "Shrub with red 'cherries'; each holds two coffee beans."
},
{
"name": "Cacao",
"img": "img/cacao.jpg",
"group": "Crops",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Matadecacao.jpg\" rel=\"noopener\">Luisovalles</a>, CC BY 3.0",
"sci": "Theobroma cacao",
"info": "Pods grow straight from the trunk; seeds become chocolate."
},
{
"name": "Tea",
"img": "img/tea.jpg",
"group": "Crops",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Csinensis.jpg\" rel=\"noopener\">AxelBoldt at en.wikipedia</a>, Public domain",
"sci": "Camellia sinensis",
"info": "Evergreen shrub; young leaves make green, black and oolong tea."
},
{
"name": "Sunflower",
"img": "img/sunflower.jpg",
"group": "Crops",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Sunflower_sky_backdrop.jpg\" rel=\"noopener\">Fir0002</a>, GFDL 1.2",
"sci": "Helianthus annuus",
"info": "Huge flower heads that track the sun when young; seeds and oil."
},
{
"name": "Cotton",
"img": "img/cotton.jpg",
"group": "Crops",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:CottonPlant.JPG\" rel=\"noopener\">unknown author</a>, Public domain",
"sci": "Gossypium hirsutum",
"info": "Fluffy fibre bursts from the seed pods (bolls)."
},
{
"name": "Sugarcane",
"img": "img/sugarcane.jpg",
"group": "Crops",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Saccharum_officinarum_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-125.jpg\" rel=\"noopener\">Franz Eugen Köhler, Köhler&#x27;s Medizinal-Pflanzen</a>, Public domain",
"sci": "Saccharum officinarum",
"info": "Tall grass with juicy stems; most of the world's sugar."
},
{
"name": "Tomato",
"img": "img/tomato.jpg",
"group": "Crops",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Tomato_je.jpg\" rel=\"noopener\">Softeis</a>, CC BY-SA 3.0",
"sci": "Solanum lycopersicum",
"info": "A fruit botanically; from the same family as potato and nightshade."
},
{
"name": "Swiss cheese plant",
"img": "img/swiss-cheese-plant.jpg",
"group": "Houseplants",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Monstera_deliciosa2.jpg\" rel=\"noopener\">unknown author</a>, CC BY-SA 3.0",
"sci": "Monstera deliciosa",
"info": "Monstera: large glossy leaves with holes and slits."
},
{
"name": "Snake plant",
"img": "img/snake-plant.jpg",
"group": "Houseplants",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Snake_Plant_(Sansevieria_trifasciata_'Laurentii').jpg\" rel=\"noopener\">Mokkie</a>, CC BY-SA 3.0",
"sci": "Dracaena trifasciata",
"info": "Stiff upright sword leaves; almost impossible to kill."
},
{
"name": "Golden pothos",
"img": "img/golden-pothos.jpg",
"group": "Houseplants",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Money_Plant_(Epipremnum_aureum)_4.jpg\" rel=\"noopener\">Mokkie</a>, CC BY-SA 3.0",
"sci": "Epipremnum aureum",
"info": "Trailing vine with heart-shaped yellow-splashed leaves."
},
{
"name": "Peace lily",
"img": "img/peace-lily.jpg",
"group": "Houseplants",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Spathiphyllum_cochlearispathum_RTBG.jpg\" rel=\"noopener\">JJ Harrison (https://www.jjharrison.com.au/)</a>, CC BY-SA 3.0",
"sci": "Spathiphyllum wallisii",
"info": "Glossy leaves and white hood-like flowers; droops when thirsty."
},
{
"name": "Aloe vera",
"img": "img/aloe-vera.png",
"group": "Houseplants",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Aloe_vera_flower_inset.png\" rel=\"noopener\">Collage by en:User:MidgleyDJ, original images from Wikimedia commons (Image:Aloe_vera_offsets.jpg an</a>, CC BY-SA 3.0",
"sci": "Aloe vera",
"info": "Thick spiky succulent leaves full of soothing gel."
},
{
"name": "Spider plant",
"img": "img/spider-plant.jpg",
"group": "Houseplants",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Hierbabuena_0611_Revised.jpg\" rel=\"noopener\">Hierbabuena_0611.JPG: Dtarazona derivative work: Peter coxhead (talk)</a>, Public domain",
"sci": "Chlorophytum comosum",
"info": "Arching striped leaves and baby plantlets on long stems."
},
{
"name": "ZZ plant",
"img": "img/zz-plant.jpg",
"group": "Houseplants",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Zamioculcas_zamiifolia_1.jpg\" rel=\"noopener\">User:WeFt</a>, CC BY-SA 3.0",
"sci": "Zamioculcas zamiifolia",
"info": "Glossy waxy leaflets on thick stems; copes with low light."
},
{
"name": "Fiddle-leaf fig",
"img": "img/fiddle-leaf-fig.jpg",
"group": "Houseplants",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Starr_031108-0130_Ficus_lyrata.jpg\" rel=\"noopener\">Forest &amp; Kim Starr</a>, CC BY 3.0",
"sci": "Ficus lyrata",
"info": "Large violin-shaped leaves."
},
{
"name": "Rubber plant",
"img": "img/rubber-plant.jpg",
"group": "Houseplants",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Ficus_elastica_leaves_02.JPG\" rel=\"noopener\">B.navez</a>, CC BY-SA 3.0",
"sci": "Ficus elastica",
"info": "Thick shiny dark leaves; a fig from tropical Asia."
},
{
"name": "Moth orchid",
"img": "img/moth-orchid.jpg",
"group": "Houseplants",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Phalaenopsis_philippinensis_NationalOrchidGarden-Singapore.jpg\" rel=\"noopener\">unknown author</a>, CC BY-SA 3.0",
"sci": "Phalaenopsis amabilis",
"info": "Flat moth-shaped flowers on arching stems; the most common orchid."
}
];

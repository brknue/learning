/* Photos (and recordings) from Wikimedia Commons; credit and licence on each item. */
var ITEMS = [
{
"name": "English oak",
"img": "img/english-oak.jpg",
"group": "Broadleaf",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Quercus_robur.jpg\" rel=\"noopener\">unknown author</a>, CC BY-SA 3.0",
"sci": "Quercus robur",
"info": "Lobed leaves with tiny ear-like lobes at the base; acorns on long stalks."
},
{
"name": "Silver birch",
"img": "img/silver-birch.jpg",
"group": "Broadleaf",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Betula_pendula_Finland.jpg\" rel=\"noopener\">Percita at Flickr</a>, CC BY-SA 2.0",
"sci": "Betula pendula",
"info": "White papery bark with black diamond marks; small triangular leaves."
},
{
"name": "European beech",
"img": "img/european-beech.jpg",
"group": "Broadleaf",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Fagus-sylvatica-cansiglio-forest-italy.jpg\" rel=\"noopener\">GooseCanada</a>, CC BY-SA 4.0",
"sci": "Fagus sylvatica",
"info": "Smooth grey bark; oval wavy-edged leaves; triangular beech nuts."
},
{
"name": "Horse chestnut",
"img": "img/horse-chestnut.jpg",
"group": "Broadleaf",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Illustration_Aesculus_hippocastanum0_clean.jpg\" rel=\"noopener\">User:Kilom691</a>, Public domain",
"sci": "Aesculus hippocastanum",
"info": "Hand-shaped leaves of 5–7 leaflets; spiky cases with shiny conkers."
},
{
"name": "Sycamore maple",
"img": "img/sycamore-maple.jpg",
"group": "Broadleaf",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Acer_pseudoplatanus_005.jpg\" rel=\"noopener\">Willow</a>, CC BY 2.5",
"sci": "Acer pseudoplatanus",
"info": "Five-lobed leaves; paired winged seeds that spin like helicopters."
},
{
"name": "Sugar maple",
"img": "img/sugar-maple.jpg",
"group": "Broadleaf",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Acer_saccharum_1-jgreenlee_(5098070608).jpg\" rel=\"noopener\">Superior National Forest</a>, CC BY 2.0",
"sci": "Acer saccharum",
"info": "The maple-syrup tree; brilliant orange-red in autumn."
},
{
"name": "Weeping willow",
"img": "img/weeping-willow.jpg",
"group": "Broadleaf",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Chenonceau_-_jardin_Russell-Page_(01).jpg\" rel=\"noopener\">Fab5669</a>, CC BY-SA 4.0",
"sci": "Salix babylonica",
"info": "Long hanging branches that sweep the ground, usually near water."
},
{
"name": "European ash",
"img": "img/european-ash.jpg",
"group": "Broadleaf",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Fraxinus_excelsior.jpg\" rel=\"noopener\">No machine-readable author provided. MPF assumed (based on copyright claims).</a>, CC BY 2.5",
"sci": "Fraxinus excelsior",
"info": "Leaves of many paired leaflets; black buds in winter; bunches of 'keys'."
},
{
"name": "Small-leaved lime",
"img": "img/small-leaved-lime.jpg",
"group": "Broadleaf",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Tilia-cordata2.JPG\" rel=\"noopener\">unknown author</a>, CC BY-SA 3.0",
"sci": "Tilia cordata",
"info": "Heart-shaped leaves; sweet-scented flowers hanging from a pale leaf-like wing."
},
{
"name": "London plane",
"img": "img/london-plane.jpg",
"group": "Broadleaf",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Berkeley_Square_-_geograph.org.uk_-_911963.jpg\" rel=\"noopener\">Richard Croft</a>, CC BY-SA 2.0",
"sci": "Platanus × acerifolia",
"info": "Bark that flakes off in camouflage patches; spiky seed balls; city street tree."
},
{
"name": "Rowan",
"img": "img/rowan.jpg",
"group": "Broadleaf",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Rowan_tree_20081002b.jpg\" rel=\"noopener\">Eeno11</a>, CC BY-SA 3.0",
"sci": "Sorbus aucuparia",
"info": "Feathery leaves and bright red berry bunches in late summer."
},
{
"name": "Common alder",
"img": "img/common-alder.jpg",
"group": "Broadleaf",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:20120904Alnus_glutinosa01.jpg\" rel=\"noopener\">AnRo0002</a>, CC0",
"sci": "Alnus glutinosa",
"info": "Round leaves notched at the tip; small woody 'cones'; grows by water."
},
{
"name": "Hornbeam",
"img": "img/hornbeam.jpg",
"group": "Broadleaf",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Carpinus_betulus_-_Hunsr%C3%BCck_001.jpg\" rel=\"noopener\">Willow</a>, CC BY 2.5",
"sci": "Carpinus betulus",
"info": "Grey fluted, muscle-like trunk; ridged leaves; often a hedge."
},
{
"name": "Black walnut",
"img": "img/black-walnut.jpg",
"group": "Broadleaf",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Black_Walnut_nut_and_leave_detail.JPG\" rel=\"noopener\">unknown author</a>, Public domain",
"sci": "Juglans nigra",
"info": "Long leaves of many leaflets; round green-husked nuts."
},
{
"name": "Sweet chestnut",
"img": "img/sweet-chestnut.jpg",
"group": "Broadleaf",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Chestnuts.jpg\" rel=\"noopener\">Fir0002</a>, GFDL 1.2",
"sci": "Castanea sativa",
"info": "Long saw-toothed leaves; spiral-twisted bark; edible chestnuts in spiny cases."
},
{
"name": "Quaking aspen",
"img": "img/quaking-aspen.jpg",
"group": "Broadleaf",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:2013-10-06_15_04_21_Aspens_during_autumn_along_the_Changing_Canyon_Nature_Trail_in_Lamoille_Canyon%2C_Nevada.jpg\" rel=\"noopener\">Famartin</a>, CC BY-SA 3.0",
"sci": "Populus tremuloides",
"info": "Round leaves on flat stalks that tremble in the slightest wind; white bark."
},
{
"name": "Japanese maple",
"img": "img/japanese-maple.jpg",
"group": "Broadleaf",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Acer_palmatum0.jpg\" rel=\"noopener\">Kurt Stüber [1]</a>, CC BY-SA 3.0",
"sci": "Acer palmatum",
"info": "Small, deeply cut star-shaped leaves, often red; garden tree."
},
{
"name": "Japanese cherry",
"img": "img/japanese-cherry.jpg",
"group": "Broadleaf",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Cerisier_du_Japon_Prunus_serrulata.jpg\" rel=\"noopener\">Myrabella</a>, CC BY-SA 3.0",
"sci": "Prunus serrulata",
"info": "Clouds of pink or white blossom in spring; shiny banded bark."
},
{
"name": "Southern magnolia",
"img": "img/southern-magnolia.jpg",
"group": "Broadleaf",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Magn%C3%B2lia_a_Verbania.JPG\" rel=\"noopener\">Josep Renalias Lohen11</a>, CC BY-SA 3.0",
"sci": "Magnolia grandiflora",
"info": "Huge white fragrant flowers and glossy leathery leaves."
},
{
"name": "Holly",
"img": "img/holly.jpg",
"group": "Broadleaf",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Ilex-aquifolium_(Europaeische_Stechpalme-1).jpg\" rel=\"noopener\">Jürgen Howaldt</a>, CC BY-SA 2.0 de",
"sci": "Ilex aquifolium",
"info": "Spiky glossy evergreen leaves and red berries on female trees."
},
{
"name": "Norway spruce",
"img": "img/norway-spruce.jpg",
"group": "Conifer & ancient",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Kuusk_Keila-Paldiski_rdt_%C3%A4%C3%A4res.jpg\" rel=\"noopener\">Ivar Leidus</a>, CC BY-SA 3.0 ee",
"sci": "Picea abies",
"info": "The classic Christmas tree; sharp needles; long hanging cones."
},
{
"name": "Scots pine",
"img": "img/scots-pine.jpg",
"group": "Conifer & ancient",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Skuleskogen_pine.jpg\" rel=\"noopener\">Mickaël Delcey (Silverkey)</a>, CC BY-SA 3.0",
"sci": "Pinus sylvestris",
"info": "Orange-red upper bark; needles in pairs; flat-topped crown when old."
},
{
"name": "European larch",
"img": "img/european-larch.jpg",
"group": "Conifer & ancient",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:L'A_de_Bran%2C_(1798_m)_Val_d'Anniviers._Europese_larix_(Larix_decidua)_01.JPG\" rel=\"noopener\">Dominicus Johannes Bergsma</a>, CC BY-SA 4.0",
"sci": "Larix decidua",
"info": "A conifer that drops its needles in autumn; soft needles in tufts."
},
{
"name": "Giant sequoia",
"img": "img/giant-sequoia.jpg",
"group": "Conifer & ancient",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Grizzly_Giant_Mariposa_Grove.jpg\" rel=\"noopener\">Mike Murphy (talk · contribs)</a>, CC BY-SA 3.0",
"sci": "Sequoiadendron giganteum",
"info": "The most massive tree on Earth; spongy red-brown bark."
},
{
"name": "Coast redwood",
"img": "img/coast-redwood.jpg",
"group": "Conifer & ancient",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:US_199_Redwood_Highway.jpg\" rel=\"noopener\">Acroterion</a>, CC BY-SA 4.0",
"sci": "Sequoia sempervirens",
"info": "The tallest tree on Earth, over 110 m; fog-loving, California."
},
{
"name": "Monkey puzzle",
"img": "img/monkey-puzzle.jpg",
"group": "Conifer & ancient",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Araucaria_en_Parque_Nacional_Conguillio.jpg\" rel=\"noopener\">Vicente Fernández Rioja</a>, CC BY-SA 4.0",
"sci": "Araucaria araucana",
"info": "Branches covered in sharp, overlapping triangular leaves; from Chile."
},
{
"name": "Yew",
"img": "img/yew.jpg",
"group": "Conifer & ancient",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Taxus_baccata_MHNT.jpg\" rel=\"noopener\">Didier Descouens</a>, CC BY-SA 4.0",
"sci": "Taxus baccata",
"info": "Dark flat needles and red berry-like cones; very long-lived and poisonous."
},
{
"name": "Cedar of Lebanon",
"img": "img/cedar-of-lebanon.jpg",
"group": "Conifer & ancient",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:C%C3%A8dre_du_Liban_Barouk_2005.jpg\" rel=\"noopener\">Olivier BEZES</a>, CC BY 2.5",
"sci": "Cedrus libani",
"info": "Flat, layered branches like plates; barrel-shaped upright cones."
},
{
"name": "Douglas fir",
"img": "img/douglas-fir.jpg",
"group": "Conifer & ancient",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Pseudotsuga_menziesii_4584.JPG\" rel=\"noopener\">Walter Siegmund (talk)</a>, CC BY-SA 3.0",
"sci": "Pseudotsuga menziesii",
"info": "Cones with three-pointed bracts sticking out like mouse tails."
},
{
"name": "Ginkgo",
"img": "img/ginkgo.jpg",
"group": "Conifer & ancient",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:GINKGOBAUM-2.jpg\" rel=\"noopener\">EecherplazGinkgo06.jpg: Cayambe derivative work: Ginkgotree (talk)</a>, CC BY-SA 3.0",
"sci": "Ginkgo biloba",
"info": "Fan-shaped leaves; a 'living fossil' from the age of dinosaurs."
},
{
"name": "Baobab",
"img": "img/baobab.jpg",
"group": "Warm climate",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Baobab_and_elephant%2C_Tanzania.jpg\" rel=\"noopener\">Ferdinand Reus from Arnhem, Holland</a>, CC BY-SA 2.0",
"sci": "Adansonia digitata",
"info": "Huge bottle-shaped trunk that stores water; African savanna."
},
{
"name": "Olive",
"img": "img/olive.jpg",
"group": "Warm climate",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Olea_europaea_cuspidata-africana_Cape_Town.JPG\" rel=\"noopener\">Abu Shawka</a>, Public domain",
"sci": "Olea europaea",
"info": "Silvery narrow leaves and gnarled trunks; Mediterranean."
},
{
"name": "Tasmanian blue gum",
"img": "img/tasmanian-blue-gum.jpg",
"group": "Warm climate",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Eucalyptus_globulus_subsp._maidenii.jpg\" rel=\"noopener\">Ian Brooker and David Kleinig</a>, CC BY 3.0 au",
"sci": "Eucalyptus globulus",
"info": "Eucalyptus with peeling bark and blue-grey young leaves; smells of eucalyptus oil."
},
{
"name": "Coconut palm",
"img": "img/coconut-palm.jpg",
"group": "Warm climate",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Cocos_nucifera_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-187.jpg\" rel=\"noopener\">Franz Eugen Köhler, Köhler&#x27;s Medizinal-Pflanzen</a>, Public domain",
"sci": "Cocos nucifera",
"info": "Tall slender trunk topped with feathery fronds; coconuts."
},
{
"name": "Jacaranda",
"img": "img/jacaranda.jpg",
"group": "Warm climate",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Jacarand%C3%A1-mimoso_(do_tupi_%C3%AEakarand%C3%A1)_-_54942878507_02.jpg\" rel=\"noopener\">O Tupinólogo</a>, CC BY 4.0",
"sci": "Jacaranda mimosifolia",
"info": "Covered in violet-blue trumpet flowers; fern-like leaves."
},
{
"name": "Banyan",
"img": "img/banyan.jpg",
"group": "Warm climate",
"credit": "Photo: <a href=\"https://commons.wikimedia.org/wiki/File:Great_banyan_tree_kol.jpg\" rel=\"noopener\">McKay Savage</a>, CC BY 2.0",
"sci": "Ficus benghalensis",
"info": "A fig whose aerial roots grow down from branches into new trunks."
}
];

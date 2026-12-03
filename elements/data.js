/* The 118 elements: [number, symbol, name, standard atomic weight (IUPAC, abridged; [n] = mass number of the
   longest-lived isotope), category]. Group and period are worked out from the atomic number below.
   State is at 20 °C and normal pressure. Notes are short, everyday facts. */
var ELEMENTS = (function () {
  var raw = [
    [1, 'H', 'Hydrogen', '1.008', 'nonmetal'], [2, 'He', 'Helium', '4.0026', 'noble'],
    [3, 'Li', 'Lithium', '6.94', 'alkali'], [4, 'Be', 'Beryllium', '9.0122', 'alkaline'], [5, 'B', 'Boron', '10.81', 'metalloid'], [6, 'C', 'Carbon', '12.011', 'nonmetal'],
    [7, 'N', 'Nitrogen', '14.007', 'nonmetal'], [8, 'O', 'Oxygen', '15.999', 'nonmetal'], [9, 'F', 'Fluorine', '18.998', 'halogen'], [10, 'Ne', 'Neon', '20.180', 'noble'],
    [11, 'Na', 'Sodium', '22.990', 'alkali'], [12, 'Mg', 'Magnesium', '24.305', 'alkaline'], [13, 'Al', 'Aluminium', '26.982', 'post'], [14, 'Si', 'Silicon', '28.085', 'metalloid'],
    [15, 'P', 'Phosphorus', '30.974', 'nonmetal'], [16, 'S', 'Sulfur', '32.06', 'nonmetal'], [17, 'Cl', 'Chlorine', '35.45', 'halogen'], [18, 'Ar', 'Argon', '39.95', 'noble'],
    [19, 'K', 'Potassium', '39.098', 'alkali'], [20, 'Ca', 'Calcium', '40.078', 'alkaline'], [21, 'Sc', 'Scandium', '44.956', 'transition'], [22, 'Ti', 'Titanium', '47.867', 'transition'],
    [23, 'V', 'Vanadium', '50.942', 'transition'], [24, 'Cr', 'Chromium', '51.996', 'transition'], [25, 'Mn', 'Manganese', '54.938', 'transition'], [26, 'Fe', 'Iron', '55.845', 'transition'],
    [27, 'Co', 'Cobalt', '58.933', 'transition'], [28, 'Ni', 'Nickel', '58.693', 'transition'], [29, 'Cu', 'Copper', '63.546', 'transition'], [30, 'Zn', 'Zinc', '65.38', 'transition'],
    [31, 'Ga', 'Gallium', '69.723', 'post'], [32, 'Ge', 'Germanium', '72.630', 'metalloid'], [33, 'As', 'Arsenic', '74.922', 'metalloid'], [34, 'Se', 'Selenium', '78.971', 'nonmetal'],
    [35, 'Br', 'Bromine', '79.904', 'halogen'], [36, 'Kr', 'Krypton', '83.798', 'noble'],
    [37, 'Rb', 'Rubidium', '85.468', 'alkali'], [38, 'Sr', 'Strontium', '87.62', 'alkaline'], [39, 'Y', 'Yttrium', '88.906', 'transition'], [40, 'Zr', 'Zirconium', '91.224', 'transition'],
    [41, 'Nb', 'Niobium', '92.906', 'transition'], [42, 'Mo', 'Molybdenum', '95.95', 'transition'], [43, 'Tc', 'Technetium', '[98]', 'transition'], [44, 'Ru', 'Ruthenium', '101.07', 'transition'],
    [45, 'Rh', 'Rhodium', '102.91', 'transition'], [46, 'Pd', 'Palladium', '106.42', 'transition'], [47, 'Ag', 'Silver', '107.87', 'transition'], [48, 'Cd', 'Cadmium', '112.41', 'transition'],
    [49, 'In', 'Indium', '114.82', 'post'], [50, 'Sn', 'Tin', '118.71', 'post'], [51, 'Sb', 'Antimony', '121.76', 'metalloid'], [52, 'Te', 'Tellurium', '127.60', 'metalloid'],
    [53, 'I', 'Iodine', '126.90', 'halogen'], [54, 'Xe', 'Xenon', '131.29', 'noble'],
    [55, 'Cs', 'Caesium', '132.91', 'alkali'], [56, 'Ba', 'Barium', '137.33', 'alkaline'], [57, 'La', 'Lanthanum', '138.91', 'lanthanide'], [58, 'Ce', 'Cerium', '140.12', 'lanthanide'],
    [59, 'Pr', 'Praseodymium', '140.91', 'lanthanide'], [60, 'Nd', 'Neodymium', '144.24', 'lanthanide'], [61, 'Pm', 'Promethium', '[145]', 'lanthanide'], [62, 'Sm', 'Samarium', '150.36', 'lanthanide'],
    [63, 'Eu', 'Europium', '151.96', 'lanthanide'], [64, 'Gd', 'Gadolinium', '157.25', 'lanthanide'], [65, 'Tb', 'Terbium', '158.93', 'lanthanide'], [66, 'Dy', 'Dysprosium', '162.50', 'lanthanide'],
    [67, 'Ho', 'Holmium', '164.93', 'lanthanide'], [68, 'Er', 'Erbium', '167.26', 'lanthanide'], [69, 'Tm', 'Thulium', '168.93', 'lanthanide'], [70, 'Yb', 'Ytterbium', '173.05', 'lanthanide'],
    [71, 'Lu', 'Lutetium', '174.97', 'lanthanide'], [72, 'Hf', 'Hafnium', '178.49', 'transition'], [73, 'Ta', 'Tantalum', '180.95', 'transition'], [74, 'W', 'Tungsten', '183.84', 'transition'],
    [75, 'Re', 'Rhenium', '186.21', 'transition'], [76, 'Os', 'Osmium', '190.23', 'transition'], [77, 'Ir', 'Iridium', '192.22', 'transition'], [78, 'Pt', 'Platinum', '195.08', 'transition'],
    [79, 'Au', 'Gold', '196.97', 'transition'], [80, 'Hg', 'Mercury', '200.59', 'transition'], [81, 'Tl', 'Thallium', '204.38', 'post'], [82, 'Pb', 'Lead', '207.2', 'post'],
    [83, 'Bi', 'Bismuth', '208.98', 'post'], [84, 'Po', 'Polonium', '[209]', 'post'], [85, 'At', 'Astatine', '[210]', 'halogen'], [86, 'Rn', 'Radon', '[222]', 'noble'],
    [87, 'Fr', 'Francium', '[223]', 'alkali'], [88, 'Ra', 'Radium', '[226]', 'alkaline'], [89, 'Ac', 'Actinium', '[227]', 'actinide'], [90, 'Th', 'Thorium', '232.04', 'actinide'],
    [91, 'Pa', 'Protactinium', '231.04', 'actinide'], [92, 'U', 'Uranium', '238.03', 'actinide'], [93, 'Np', 'Neptunium', '[237]', 'actinide'], [94, 'Pu', 'Plutonium', '[244]', 'actinide'],
    [95, 'Am', 'Americium', '[243]', 'actinide'], [96, 'Cm', 'Curium', '[247]', 'actinide'], [97, 'Bk', 'Berkelium', '[247]', 'actinide'], [98, 'Cf', 'Californium', '[251]', 'actinide'],
    [99, 'Es', 'Einsteinium', '[252]', 'actinide'], [100, 'Fm', 'Fermium', '[257]', 'actinide'], [101, 'Md', 'Mendelevium', '[258]', 'actinide'], [102, 'No', 'Nobelium', '[259]', 'actinide'],
    [103, 'Lr', 'Lawrencium', '[266]', 'actinide'], [104, 'Rf', 'Rutherfordium', '[267]', 'transition'], [105, 'Db', 'Dubnium', '[268]', 'transition'], [106, 'Sg', 'Seaborgium', '[269]', 'transition'],
    [107, 'Bh', 'Bohrium', '[270]', 'transition'], [108, 'Hs', 'Hassium', '[269]', 'transition'], [109, 'Mt', 'Meitnerium', '[278]', 'unknown'], [110, 'Ds', 'Darmstadtium', '[281]', 'unknown'],
    [111, 'Rg', 'Roentgenium', '[282]', 'unknown'], [112, 'Cn', 'Copernicium', '[285]', 'unknown'], [113, 'Nh', 'Nihonium', '[286]', 'unknown'], [114, 'Fl', 'Flerovium', '[289]', 'unknown'],
    [115, 'Mc', 'Moscovium', '[290]', 'unknown'], [116, 'Lv', 'Livermorium', '[293]', 'unknown'], [117, 'Ts', 'Tennessine', '[294]', 'unknown'], [118, 'Og', 'Oganesson', '[294]', 'unknown']
  ];
  var GAS = [1, 2, 7, 8, 9, 10, 17, 18, 36, 54, 86], LIQUID = [35, 80];
  var NOTES = {
    1: 'The lightest and most common element in the universe; stars fuse it into helium.',
    2: 'Second lightest element; used in balloons, MRI scanners and deep-sea breathing gas.',
    3: 'The lightest metal; the key element of rechargeable lithium-ion batteries.',
    6: 'The basis of all life; diamond and graphite are both pure carbon.',
    7: 'About 78% of the air we breathe.',
    8: 'About 21% of the air; the most common element in the Earth’s crust.',
    9: 'The most reactive element; fluoride compounds protect teeth.',
    10: 'Glows red-orange in neon signs.',
    11: 'Soft metal that reacts violently with water; half of table salt (NaCl).',
    12: 'Light metal that burns with a bright white flame; in chlorophyll.',
    13: 'The most common metal in the Earth’s crust; light and does not rust.',
    14: 'The material of computer chips and solar cells; sand is silicon dioxide.',
    15: 'Essential for DNA and bones; white phosphorus glows in the dark.',
    16: 'Yellow solid that smells of rotten eggs when it forms hydrogen sulfide.',
    17: 'Green, poisonous gas used to disinfect drinking water and pools.',
    18: 'Almost 1% of the air; fills light bulbs and protects welding.',
    19: 'Essential for nerves and muscles; bananas are rich in it.',
    20: 'Builds bones, teeth, shells and limestone.',
    22: 'Strong, light and corrosion-free; used in aircraft and implants.',
    24: 'Gives stainless steel its shine and resistance to rust.',
    26: 'The most used metal; steel is mostly iron. Carries oxygen in blood.',
    27: 'Blue colour in glass; used in battery cathodes and magnets.',
    28: 'Used in coins, stainless steel and batteries.',
    29: 'Excellent conductor used for electric wires; turns green in air.',
    30: 'Coats steel to stop rust (galvanising); in brass with copper.',
    31: 'Melts in your hand at about 30 °C.',
    33: 'Famous poison; also used in some semiconductors.',
    35: 'One of only two elements that are liquid at room temperature.',
    36: 'Noble gas used in some lamps and lasers.',
    47: 'The best conductor of electricity of all elements.',
    50: 'Used for solder and tin plating of food cans.',
    53: 'Needed by the thyroid; added to table salt.',
    54: 'Used in bright car headlights and ion thrusters.',
    55: 'Defines the second: atomic clocks count its vibrations.',
    60: 'Makes the strongest permanent magnets (neodymium magnets).',
    74: 'Highest melting point of all metals (3,422 °C).',
    78: 'Precious metal used in catalytic converters and jewellery.',
    79: 'Never rusts or tarnishes; money and electronics.',
    80: 'The only metal that is liquid at room temperature.',
    82: 'Heavy, soft metal; used to shield X-rays, once in petrol and paint.',
    86: 'Radioactive gas that can collect in basements.',
    92: 'Heaviest naturally common element; fuel for nuclear power.',
    94: 'Made in reactors; used in nuclear weapons and space batteries.',
    118: 'The heaviest element made so far (2002).'
  };
  return raw.map(function (r) {
    var z = r[0], g, p;
    if (z <= 2) { p = 1; g = z === 1 ? 1 : 18; }
    else if (z <= 10) { p = 2; g = z <= 4 ? z - 2 : z + 8; }
    else if (z <= 18) { p = 3; g = z <= 12 ? z - 10 : z; }
    else if (z <= 36) { p = 4; g = z - 18; }
    else if (z <= 54) { p = 5; g = z - 36; }
    else if (z <= 86) { p = 6; g = z <= 56 ? z - 54 : z <= 71 ? null : z - 68; }
    else { p = 7; g = z <= 88 ? z - 86 : z <= 103 ? null : z - 100; }
    return {
      z: z, sym: r[1], name: r[2], mass: r[3], cat: r[4], group: g, period: p,
      state: GAS.indexOf(z) >= 0 ? 'gas' : LIQUID.indexOf(z) >= 0 ? 'liquid' : z > 100 ? 'unknown' : 'solid',
      note: NOTES[z] || ''
    };
  });
})();

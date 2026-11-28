// Centralized asset inventory referencing the original /assets directory without duplication or modification.

import logoWordmark from '../../assets/logo/logo1.png';
import logoBw from '../../assets/logo/logo_bw.jpg';

// T-Shirts (Front & Back)
import tshirt1Front from '../../assets/tshirt/tshirt1_f.png';
import tshirt1Back from '../../assets/tshirt/tshirt1_b.png';
import tshirt2Front from '../../assets/tshirt/tshirt2_f.png';
import tshirt2Back from '../../assets/tshirt/tshirt2_b.png';
import tshirt3Front from '../../assets/tshirt/tshirt3_f.png';
import tshirt3Back from '../../assets/tshirt/tshirt3_b.png';
import tshirt4Front from '../../assets/tshirt/tshirt4_f.png';
import tshirt4Back from '../../assets/tshirt/tshirt4_b.png';

// Hoodies (Front & Back)
import hoodie1Front from '../../assets/hoodie/hoodie1_f.png';
import hoodie1Back from '../../assets/hoodie/hoodie1_b.png';
import hoodie2Front from '../../assets/hoodie/hoodie2_f.png';
import hoodie2Back from '../../assets/hoodie/hoodie2_b.png';
import hoodie3Front from '../../assets/hoodie/hoodie3_f.png';
import hoodie3Back from '../../assets/hoodie/hoodie3_b.png';

// Crop Tops (Front only)
import croptop1 from '../../assets/croptop/croptop1.png';
import croptop2 from '../../assets/croptop/croptop2.png';
import croptop3 from '../../assets/croptop/croptop3.png';
import croptop4 from '../../assets/croptop/croptop4.png';

// Sweatshirts (Front & Back)
import swsh1Front from '../../assets/sweatshirt/swsh1_f.png';
import swsh1Back from '../../assets/sweatshirt/swsh1_b.png';
import swsh2Front from '../../assets/sweatshirt/swsh2_f.png';
import swsh2Back from '../../assets/sweatshirt/swsh2_b.png';
import swsh3Front from '../../assets/sweatshirt/swsh3_f.png';
import swsh3Back from '../../assets/sweatshirt/swsh3_b.png';

// Polos (WebP encoded with .png extension)
import polo1 from '../../assets/polo/polo1.png';
import polo2 from '../../assets/polo/polo2.png';
import polo3 from '../../assets/polo/polo3.png';
import polo4 from '../../assets/polo/polo4.png';

// Jerseys
import jersey1 from '../../assets/jersey/jersey1.png';
import jersey2 from '../../assets/jersey/jersey2.png';
import jersey3 from '../../assets/jersey/jersey3.png';
import jersey4 from '../../assets/jersey/jersey4.png';

// Gymwear & Trackpants
import gymwear1 from '../../assets/gymwear/gymwear1.png';
import gymwear2 from '../../assets/gymwear/gymwear2.png';
import trackpant1 from '../../assets/gymwear/trackpant1.png';
import trackpant2 from '../../assets/gymwear/trackpant2.png';

export const BRAND_ASSETS = {
  logoWordmark,
  logoBw,
};

export const GARMENT_ASSETS = {
  tshirt: {
    tshirt1: { front: tshirt1Front, back: tshirt1Back },
    tshirt2: { front: tshirt2Front, back: tshirt2Back },
    tshirt3: { front: tshirt3Front, back: tshirt3Back },
    tshirt4: { front: tshirt4Front, back: tshirt4Back },
  },
  hoodie: {
    hoodie1: { front: hoodie1Front, back: hoodie1Back },
    hoodie2: { front: hoodie2Front, back: hoodie2Back },
    hoodie3: { front: hoodie3Front, back: hoodie3Back },
  },
  croptop: {
    croptop1: { front: croptop1, back: null },
    croptop2: { front: croptop2, back: null },
    croptop3: { front: croptop3, back: null },
    croptop4: { front: croptop4, back: null },
  },
  sweatshirt: {
    swsh1: { front: swsh1Front, back: swsh1Back },
    swsh2: { front: swsh2Front, back: swsh2Back },
    swsh3: { front: swsh3Front, back: swsh3Back },
  },
  polo: { polo1, polo2, polo3, polo4 },
  jersey: { jersey1, jersey2, jersey3, jersey4 },
  gymwear: { gymwear1, gymwear2, trackpant1, trackpant2 },
};

export const INSTAGRAM_GALLERY = [
  { id: 'ig-1', src: tshirt1Back, alt: 'Acid-wash Inosuke back print tee by Thunibazaar' },
  { id: 'ig-2', src: hoodie1Back, alt: 'Custom racing graphic hoodie printed in Tuticorin' },
  { id: 'ig-3', src: swsh2Back, alt: 'Porsche 911 GT3 RS spec back print sweatshirt' },
  { id: 'ig-4', src: croptop2, alt: 'Lavender custom cloud graphic crop top' },
  { id: 'ig-5', src: tshirt4Back, alt: 'Silamb Arasan washed charcoal oversized tee' },
  { id: 'ig-6', src: swsh3Back, alt: 'BMW S1000RR motorsport crewneck sweatshirt' },
];

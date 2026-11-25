// src/data/services.ts
// Content and photos for the 7 service pages (/services/* and /es/servicios/*).
// URLs and menu labels live in src/i18n/routes.ts.
import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/routes';

// Bathrooms
import bano1 from '../assets/banos/bano1.jpg';
import bano2 from '../assets/banos/bano2.jpg';
import bano3 from '../assets/banos/bano3.jpg';
import bano4 from '../assets/banos/bano4.jpg';
import bano5 from '../assets/banos/bano5.jpg';
import bano6 from '../assets/banos/bano6.jpg';
import bano7 from '../assets/banos/bano7.jpg';
import bano8 from '../assets/banos/bano8.jpg';
import bano9 from '../assets/banos/bano9.jpg';
import bano10 from '../assets/banos/bano10.jpg';
import bano11 from '../assets/banos/bano11.jpg';
import walkInShower from '../assets/Remodeling.jpg';
// Floors
import piso1 from '../assets/pisos/piso1.jpg';
import piso2 from '../assets/pisos/piso2.jpg';
import piso3 from '../assets/pisos/piso3.jpg';
import piso4 from '../assets/pisos/piso4.jpg';
import piso5 from '../assets/pisos/piso5.jpg';
import piso6 from '../assets/pisos/piso6.jpg';
import piso7 from '../assets/pisos/piso7.jpg';
import piso8 from '../assets/pisos/piso8.jpg';
import piso9 from '../assets/pisos/piso9.jpg';
import piso10 from '../assets/pisos/piso10.jpg';
import piso11 from '../assets/pisos/piso11.jpg';
import piso12 from '../assets/pisos/piso12.jpg';
import piso13 from '../assets/pisos/piso13.jpg';
import piso14 from '../assets/pisos/piso14.jpg';
import piso15 from '../assets/pisos/piso15.jpg';
import piso16 from '../assets/pisos/piso16.jpg';
import piso17 from '../assets/pisos/piso17.jpg';
// Walls
import pared1 from '../assets/paredes/pared1.jpg';
import pared2 from '../assets/paredes/pared2.jpg';
import pared3 from '../assets/paredes/pared3.jpg';
import pared4 from '../assets/paredes/pared4.jpg';
import pared5 from '../assets/paredes/pared5.jpg';
import pared6 from '../assets/paredes/pared6.jpg';
// Painting
import pintura1 from '../assets/pintura/pintura1.jpg';
import pintura2 from '../assets/pintura/pintura2.jpeg';
import pintura3 from '../assets/pintura/pintura3.jpeg';
import pintura4 from '../assets/pintura/pintura4.jpeg';
import pintura5 from '../assets/pintura/pintura5.jpeg';
import pintura6 from '../assets/pintura/pintura6.jpeg';
// Pressure washing (Instagram reel covers)
import presion1 from '../assets/presion/presion1.jpg';
import presion2 from '../assets/presion/presion2.jpg';
import presion3 from '../assets/presion/presion3.jpg';
import presion4 from '../assets/presion/presion4.jpg';
import presion5 from '../assets/presion/presion5.jpg';
// Doors & trim
import puerta1 from '../assets/puertas/puerta1.jpg';
import moldura1 from '../assets/puertas/moldura1.jpg';
import moldura2 from '../assets/puertas/moldura2.jpg';
import moldura3 from '../assets/puertas/moldura3.jpg';
import moldura4 from '../assets/puertas/moldura4.jpg';
import interiorDoor from '../assets/door.jpg';
import tallBaseboard from '../assets/baseboard.jpg';
// Cleaning (stock, CC0 - see ASSETS.md)
import mopFloor from '../assets/limpieza/mop-hardwood-floor.jpg';
import scrubCounter from '../assets/limpieza/gloved-hand-scrubbing-counter.jpg';
import cleanSink from '../assets/limpieza/cleaning-bathroom-sink.jpg';
// Interior renovations
import interior1 from '../assets/interiores/interior1.jpg';
import interior2 from '../assets/interiores/interior2.jpg';
import interior3 from '../assets/interiores/interior3.jpg';
import kitchenGreatRoom from '../assets/Services.jpg';
import demolicion1 from '../assets/demolicion/demolicion1.jpg';
import demolicion2 from '../assets/demolicion/demolicion2.jpg';

type L = Record<Lang, string>;

export interface Photo {
  img: ImageMetadata;
  title: L;
}

export interface ServiceContent {
  hero: ImageMetadata;
  title: L;
  highlight: L;
  intro: L;
  metaDescription: L;
  features: { title: L; text: L }[];
  photos: Photo[];
  /** Overrides for pages whose photos are illustrative rather than the company's own work. */
  galleryTitle?: L;
  gallerySubtitle?: L;
  workCta?: L;
}

const p = (img: ImageMetadata, en: string, es: string): Photo => ({ img, title: { en, es } });
const f = (enTitle: string, enText: string, esTitle: string, esText: string) => ({
  title: { en: enTitle, es: esTitle },
  text: { en: enText, es: esText },
});

export const serviceContent: Record<string, ServiceContent> = {
  'tile-flooring': {
    hero: piso10,
    title: { en: 'Tile & Flooring', es: 'Pisos y Cerámica' },
    highlight: { en: 'Installed to Last.', es: 'Instalados para Durar.' },
    intro: {
      en: 'Porcelain, ceramic, luxury vinyl, laminate and wood-look floors, installed over a properly prepared subfloor so they look right and stay that way.',
      es: 'Porcelanato, cerámica, vinilo de lujo, laminado y pisos tipo madera, instalados sobre una base bien preparada para que se vean bien y se mantengan así.',
    },
    metaDescription: {
      en: 'Tile, luxury vinyl, laminate and wood-look flooring installation in Sarasota and Southwest Florida. Stairs, backsplashes and subfloor prep. Free estimates.',
      es: 'Instalación de cerámica, porcelanato, vinilo de lujo, laminado y pisos tipo madera en Sarasota y el suroeste de Florida. Escaleras y backsplash. Estimados gratis.',
    },
    features: [
      f('Porcelain & Ceramic Tile', 'Floors, showers and backsplashes laid with leveling systems for flat surfaces and even grout lines.',
        'Porcelanato y Cerámica', 'Pisos, duchas y backsplash instalados con sistemas de nivelación para superficies planas y juntas parejas.'),
      f('Luxury Vinyl & Laminate', 'Waterproof, wood-look planks for kitchens, living areas and bedrooms, over the right underlayment.',
        'Vinilo de Lujo y Laminado', 'Tablones tipo madera y resistentes al agua para cocinas, salas y habitaciones, sobre la base adecuada.'),
      f('Wood-Look Floors', 'The warmth of wood with clean transitions from room to room.',
        'Pisos Tipo Madera', 'La calidez de la madera con transiciones limpias entre ambientes.'),
      f('Stairs', 'Treads, risers and nosings finished to match the rest of your floor.',
        'Escaleras', 'Huellas, contrahuellas y narices de escalón a juego con el resto del piso.'),
      f('Removal & Subfloor Prep', 'We take out the old floor and level the base before anything new goes down.',
        'Retiro y Preparación', 'Retiramos el piso anterior y nivelamos la base antes de instalar el nuevo.'),
      f('Backsplashes & Wall Tile', 'Kitchen backsplashes and feature walls, from mosaics to herringbone patterns.',
        'Backsplash y Revestimientos', 'Backsplash de cocina y paredes decorativas, desde mosaicos hasta patrones en espiga.'),
    ],
    photos: [
      p(piso10, 'Open-Concept Flooring', 'Piso en Espacio Abierto'),
      p(piso7, 'Living Area Flooring', 'Piso de Sala'),
      p(piso5, 'Wood-Look Plank Floors', 'Piso Tipo Madera'),
      p(piso16, 'Staircase Flooring', 'Piso en Escalera'),
      p(piso3, 'Open Kitchen Flooring', 'Piso de Cocina Abierta'),
      p(piso11, 'Great Room Flooring', 'Piso de Sala Principal'),
      p(piso14, 'Laminate over Underlayment', 'Laminado sobre Base Aislante'),
      p(piso2, 'Hallway Flooring', 'Piso de Pasillo'),
      p(piso12, 'Kitchen Flooring', 'Piso de Cocina'),
      p(pared2, 'Kitchen Backsplash', 'Backsplash de Cocina'),
      p(piso6, 'Entryway Flooring', 'Piso de Entrada'),
      p(piso17, 'Stair Treads & Risers', 'Huellas y Contrahuellas'),
      p(piso1, 'Wood-Look Tile in Bathroom', 'Cerámica Tipo Madera en Baño'),
      p(piso8, 'Bedroom Flooring', 'Piso de Habitación'),
      p(pared5, 'Herringbone Wall Tile', 'Azulejo en Espiga'),
      p(piso15, 'Laminate Installation', 'Instalación de Laminado'),
      p(piso4, 'Tile Installation in Progress', 'Instalación de Cerámica en Proceso'),
      p(piso9, 'Tile Leveling System', 'Sistema de Nivelación'),
      p(pared3, 'Backsplash Detail', 'Detalle de Backsplash'),
      p(pared6, 'Wall Tile Leveling', 'Nivelación en Pared'),
    ],
  },

  bathrooms: {
    hero: walkInShower,
    title: { en: 'Bathrooms', es: 'Baños' },
    highlight: { en: 'Built Around You.', es: 'Hechos a Su Medida.' },
    intro: {
      en: 'From a new vanity to a complete tear-out: walk-in showers, tub surrounds and tile work, with proper waterproofing behind every wall.',
      es: 'Desde un tocador nuevo hasta una renovación completa: duchas walk-in, revestimientos de bañera y trabajos en cerámica, con impermeabilización adecuada detrás de cada pared.',
    },
    metaDescription: {
      en: 'Bathroom remodeling in Sarasota and Southwest Florida: walk-in showers, tub surrounds, tile, vanities and waterproofing. Free estimates.',
      es: 'Remodelación de baños en Sarasota y el suroeste de Florida: duchas walk-in, bañeras, cerámica, tocadores e impermeabilización. Estimados gratis.',
    },
    features: [
      f('Walk-in Showers', 'Custom tiled showers with built-in niches and benches.',
        'Duchas Walk-in', 'Duchas en cerámica a medida con nichos y bancos integrados.'),
      f('Tub & Shower Surrounds', 'New tile around tubs and showers, from classic subway to large-format porcelain.',
        'Bañeras y Duchas', 'Cerámica nueva alrededor de bañeras y duchas, desde subway clásico hasta porcelanato de gran formato.'),
      f('Waterproofing', 'Membranes and proper slopes so water ends up in the drain, not in your walls.',
        'Impermeabilización', 'Membranas y pendientes correctas para que el agua vaya al desagüe y no a sus paredes.'),
      f('Vanities & Fixtures', 'Vanities, mirrors, faucets and shower trim installed and aligned.',
        'Tocadores y Grifería', 'Tocadores, espejos, grifos y accesorios de ducha instalados y alineados.'),
      f('Bathroom Floors', 'Water-resistant floors that match the rest of the space.',
        'Pisos de Baño', 'Pisos resistentes al agua que combinan con el resto del espacio.'),
      f('Full Remodels', 'From demolition to final finish, coordinated by one team.',
        'Remodelación Completa', 'Desde la demolición hasta el acabado final, coordinado por un solo equipo.'),
    ],
    photos: [
      p(walkInShower, 'Walk-in Shower', 'Ducha Walk-in'),
      p(bano1, 'Soaking Tub & Shower', 'Bañera y Ducha'),
      p(bano9, 'Marble-Look Shower', 'Ducha Tipo Mármol'),
      p(bano3, 'Shower with Niche & Bench', 'Ducha con Nicho y Banco'),
      p(bano7, 'Herringbone Shower', 'Ducha en Espiga'),
      p(bano8, 'Walk-in Shower with Glass', 'Ducha con Vidrio'),
      p(bano10, 'Rain & Handheld Shower', 'Ducha de Lluvia y de Mano'),
      p(bano6, 'Wood-Look Shower Tile', 'Ducha con Cerámica Tipo Madera'),
      p(bano11, 'Tub Surround', 'Revestimiento de Bañera'),
      p(pared4, 'Subway Tile Shower', 'Ducha con Azulejo Subway'),
      p(bano5, 'Mosaic Shower Wall', 'Pared de Ducha en Mosaico'),
      p(piso13, 'Pebble Shower Floor', 'Piso de Ducha en Piedra'),
      p(bano4, 'Shower Floor Tile', 'Piso de Ducha'),
      p(bano2, 'Full Bathroom Update', 'Renovación Completa de Baño'),
    ],
  },

  painting: {
    hero: pintura6,
    title: { en: 'Painting', es: 'Pintura' },
    highlight: { en: 'Inside and Out.', es: 'Por Dentro y Por Fuera.' },
    intro: {
      en: 'Interior and exterior painting with careful prep (masking, repairs and the right primer) for a clean, long-lasting finish.',
      es: 'Pintura de interiores y exteriores con una preparación cuidadosa (protección, reparaciones y el primer correcto) para un acabado limpio y duradero.',
    },
    metaDescription: {
      en: 'Interior and exterior house painting in Sarasota and Southwest Florida, with full surface prep and a clean job site. Free estimates.',
      es: 'Pintura de casas, interiores y exteriores, en Sarasota y el suroeste de Florida, con preparación completa de superficies y obra limpia. Estimados gratis.',
    },
    features: [
      f('Interior Painting', 'Walls, ceilings, doors and trim with sharp lines and even coverage.',
        'Pintura Interior', 'Paredes, techos, puertas y molduras con líneas definidas y cobertura uniforme.'),
      f('Exterior Painting', 'Stucco, siding and trim protected against the Florida sun and humidity.',
        'Pintura Exterior', 'Estuco, revestimientos y molduras protegidos contra el sol y la humedad de Florida.'),
      f('Surface Prep', 'Washing, patching, sanding and masking before the first coat.',
        'Preparación de Superficies', 'Lavado, resanado, lijado y protección antes de la primera mano.'),
      f('Cabinet Refinishing', 'A fresh color for kitchen and bath cabinets without replacing them.',
        'Renovación de Gabinetes', 'Un color nuevo para gabinetes de cocina y baño sin reemplazarlos.'),
      f('Pool Cages & Lanais', 'Screen enclosure frames and lanai areas prepped and repainted.',
        'Jaulas de Piscina y Lanais', 'Estructuras con malla y áreas de lanai preparadas y repintadas.'),
      f('Clean Job Site', 'Furniture and floors protected, and everything cleaned up when we leave.',
        'Obra Limpia', 'Muebles y pisos protegidos, y todo limpio al terminar.'),
    ],
    photos: [
      p(pintura5, 'Finished Exterior', 'Exterior Terminado'),
      p(pintura6, 'Two-Story Home Exterior', 'Exterior de Casa de Dos Pisos'),
      p(pintura2, 'Exterior Repaint', 'Pintura Exterior'),
      p(pintura1, 'Pool Cage Prep & Painting', 'Preparación y Pintura de Jaula de Piscina'),
      p(pintura3, 'Exterior Walls', 'Paredes Exteriores'),
      p(pintura4, 'Masking & Surface Prep', 'Protección y Preparación'),
      p(pared1, 'Interior Walls', 'Paredes Interiores'),
    ],
  },

  'pressure-washing': {
    hero: pintura5,
    title: { en: 'Pressure Washing', es: 'Lavado a Presión' },
    highlight: { en: 'A Fresh Exterior.', es: 'Un Exterior Renovado.' },
    intro: {
      en: 'Walls, balconies, railings and screened areas cleaned of dirt, mildew and stains, with the pressure adjusted to each surface.',
      es: 'Paredes, balcones, barandas y áreas con malla limpias de suciedad, moho y manchas, con la presión ajustada a cada superficie.',
    },
    metaDescription: {
      en: 'Pressure washing in Sarasota and Southwest Florida: house exteriors, balconies, lanais, driveways and pre-paint washing. Free estimates.',
      es: 'Lavado a presión en Sarasota y el suroeste de Florida: exteriores de casas, balcones, lanais, entradas y lavado antes de pintar. Estimados gratis.',
    },
    features: [
      f('House Exteriors', 'Stucco and siding washed from the ground up to the second story.',
        'Exteriores de Casa', 'Estuco y revestimientos lavados desde el suelo hasta el segundo piso.'),
      f('Balconies & Railings', 'Railings, balcony floors and ceilings cleaned without damage.',
        'Balcones y Barandas', 'Barandas, pisos y techos de balcones limpios sin dañarlos.'),
      f('Lanais & Pool Cages', 'Screened enclosures, pool decks and patios.',
        'Lanais y Jaulas de Piscina', 'Áreas con malla, bordes de piscina y patios.'),
      f('Driveways & Walkways', 'Concrete and pavers free of dirt, oil and mildew.',
        'Entradas y Caminos', 'Concreto y adoquines sin suciedad, aceite ni moho.'),
      f('Pre-Paint Washing', 'The first step of every exterior paint job, so new paint bonds properly.',
        'Lavado Antes de Pintar', 'El primer paso de cada pintura exterior, para que la pintura nueva se adhiera bien.'),
      f('Mildew & Stain Removal', 'Removal of the green and black buildup common in Florida humidity.',
        'Eliminación de Moho y Manchas', 'Eliminamos la acumulación verde y negra típica de la humedad de Florida.'),
    ],
    photos: [
      p(presion1, 'Balcony Wash', 'Lavado de Balcón'),
      p(presion4, 'Pre-Paint Washing', 'Lavado Antes de Pintar'),
      p(presion2, 'Exterior Wall Wash', 'Lavado de Paredes'),
      p(presion5, 'Second-Story Walls', 'Paredes del Segundo Piso'),
      p(presion3, 'Railings & Balconies', 'Barandas y Balcones'),
    ],
  },

  'doors-trim': {
    hero: moldura2,
    title: { en: 'Doors & Trim', es: 'Puertas y Molduras' },
    highlight: { en: 'The Details That Finish a Home.', es: 'Los Detalles que Terminan un Hogar.' },
    intro: {
      en: 'Interior and exterior doors, baseboards, casing and molding installed with tight joints and clean, paint-ready lines.',
      es: 'Puertas interiores y exteriores, zócalos, marcos y molduras instalados con uniones precisas y líneas limpias, listos para pintar.',
    },
    metaDescription: {
      en: 'Door installation, baseboards, quarter round, casing and finish trim in Sarasota and Southwest Florida. Free estimates.',
      es: 'Instalación de puertas, zócalos, cuarto de caña, marcos y molduras en Sarasota y el suroeste de Florida. Estimados gratis.',
    },
    features: [
      f('Interior Doors', 'Pre-hung and slab doors hung plumb, with hardware that closes smoothly.',
        'Puertas Interiores', 'Puertas prearmadas o solo hoja, instaladas a plomo y con herrajes que cierran suavemente.'),
      f('Entry Doors', 'Single and double entry doors that seal well and make an impression.',
        'Puertas de Entrada', 'Puertas de entrada simples y dobles que sellan bien y causan buena impresión.'),
      f('Baseboards', 'Standard and tall baseboards with mitered corners and tight seams.',
        'Zócalos', 'Zócalos estándar y altos con esquinas a inglete y uniones precisas.'),
      f('Quarter Round & Shoe Molding', 'Covers the expansion gap between new floors and baseboards.',
        'Cuarto de Caña', 'Cubre la junta de dilatación entre el piso nuevo y el zócalo.'),
      f('Door & Window Casing', 'Clean frames around doors and windows.',
        'Marcos de Puertas y Ventanas', 'Marcos limpios alrededor de puertas y ventanas.'),
      f('Caps & Custom Trim', 'Half-wall caps, stair trim and other finish carpentry.',
        'Remates y Molduras a Medida', 'Remates de muros bajos, molduras de escalera y otros trabajos de carpintería de terminación.'),
    ],
    photos: [
      p(puerta1, 'Double Entry Door', 'Puerta Doble de Entrada'),
      p(moldura2, 'Baseboards Throughout', 'Zócalos en Toda la Casa'),
      p(moldura3, 'Doors & Casing', 'Puertas y Marcos'),
      p(interiorDoor, 'Interior Door', 'Puerta Interior'),
      p(moldura1, 'Half-Wall Cap', 'Remate de Muro Bajo'),
      p(tallBaseboard, 'Tall Baseboards', 'Zócalos Altos'),
      p(moldura4, 'Quarter Round Installation', 'Instalación de Cuarto de Caña'),
    ],
  },

  'cleaning-services': {
    hero: kitchenGreatRoom,
    title: { en: 'Cleaning Services', es: 'Servicios de Limpieza' },
    highlight: { en: 'Move-In Ready.', es: 'Listo para Habitar.' },
    intro: {
      en: 'Post-construction and deep cleaning that removes dust, debris and residue from every surface, so your space is ready to enjoy.',
      es: 'Limpieza post-construcción y profunda que elimina polvo, escombros y residuos de cada superficie, para que su espacio quede listo para disfrutar.',
    },
    metaDescription: {
      en: 'Post-construction, move-in/move-out and deep cleaning in Sarasota and Southwest Florida. Free estimates.',
      es: 'Limpieza post-construcción, de mudanza y profunda en Sarasota y el suroeste de Florida. Estimados gratis.',
    },
    features: [
      f('Post-Construction Cleaning', 'Fine dust, paint spots and adhesive residue removed after renovation work.',
        'Limpieza Post-Construcción', 'Eliminamos polvo fino, manchas de pintura y residuos de adhesivo después de una obra.'),
      f('Move-In / Move-Out', 'A complete clean before you move in or hand over the keys.',
        'Mudanzas', 'Una limpieza completa antes de mudarse o de entregar las llaves.'),
      f('Kitchens & Bathrooms', 'Countertops, cabinets, fixtures, tile and glass, cleaned in detail.',
        'Cocinas y Baños', 'Encimeras, gabinetes, grifería, cerámica y vidrios limpios al detalle.'),
      f('Floors & Baseboards', 'Vacuumed, mopped and wiped down, corners and trim included.',
        'Pisos y Zócalos', 'Aspirados, trapeados y repasados, incluidas esquinas y molduras.'),
      f('Windows & Glass', 'Interior windows, sills, mirrors and shower glass.',
        'Ventanas y Vidrios', 'Ventanas interiores, alféizares, espejos y vidrios de ducha.'),
      f('Debris Removal', 'Leftover materials and construction debris hauled away.',
        'Retiro de Escombros', 'Retiramos sobrantes de materiales y escombros de la obra.'),
    ],
    photos: [
      p(mopFloor, 'Floor Care', 'Cuidado de Pisos'),
      p(scrubCounter, 'Countertops & Surfaces', 'Encimeras y Superficies'),
      p(cleanSink, 'Bathroom Detailing', 'Detalle de Baños'),
    ],
    galleryTitle: { en: 'Every Surface, Covered', es: 'Cada Superficie, Cubierta' },
    gallerySubtitle: {
      en: 'From floors to fixtures, we leave nothing for you to clean after the work is done.',
      es: 'De los pisos a la grifería, no le dejamos nada por limpiar cuando termina la obra.',
    },
    workCta: { en: 'What We Clean', es: 'Qué Limpiamos' },
  },

  'interior-renovations': {
    hero: interior1,
    title: { en: 'Interior Renovations', es: 'Renovaciones Interiores' },
    highlight: { en: 'One Team, Start to Finish.', es: 'Un Solo Equipo, de Principio a Fin.' },
    intro: {
      en: 'Kitchens, living areas and full interiors updated by one team: demolition, walls, flooring, tile, trim and paint on a single schedule.',
      es: 'Cocinas, salas e interiores completos renovados por un solo equipo: demolición, paredes, pisos, cerámica, molduras y pintura en un mismo cronograma.',
    },
    metaDescription: {
      en: 'Interior renovations in Sarasota and Southwest Florida: kitchens, living areas, demolition, drywall, flooring, trim and paint by one team. Free estimates.',
      es: 'Renovaciones interiores en Sarasota y el suroeste de Florida: cocinas, salas, demolición, drywall, pisos, molduras y pintura con un solo equipo. Estimados gratis.',
    },
    features: [
      f('Interior Demolition', 'Careful tear-out with dust control and debris removal.',
        'Demolición Interior', 'Demolición cuidadosa con control de polvo y retiro de escombros.'),
      f('Drywall & Wall Finishes', 'Wall repairs, new drywall and smooth or textured finishes.',
        'Drywall y Acabados de Pared', 'Reparación de paredes, drywall nuevo y acabados lisos o texturizados.'),
      f('Kitchen Updates', 'Backsplashes, flooring and finishes that refresh the whole room.',
        'Renovación de Cocinas', 'Backsplash, pisos y acabados que renuevan todo el espacio.'),
      f('Flooring Throughout', 'One continuous floor across living areas, bedrooms and halls.',
        'Pisos en Toda la Casa', 'Un piso continuo en salas, habitaciones y pasillos.'),
      f('Trim & Paint', 'Baseboards, doors and fresh paint to tie everything together.',
        'Molduras y Pintura', 'Zócalos, puertas y pintura nueva para unificar todo.'),
      f('One Schedule', 'A single point of contact and a clear timeline from start to finish.',
        'Un Solo Cronograma', 'Un solo contacto y un cronograma claro de principio a fin.'),
    ],
    photos: [
      p(interior1, 'Kitchen Backsplash & Finishes', 'Backsplash y Acabados de Cocina'),
      p(kitchenGreatRoom, 'Kitchen & Great Room', 'Cocina y Sala'),
      p(interior2, 'Kitchen Refresh', 'Renovación de Cocina'),
      p(interior3, 'Open Living Area', 'Área Social Abierta'),
      p(demolicion1, 'Interior Demolition', 'Demolición Interior'),
      p(demolicion2, 'Wall Opening & Prep', 'Apertura y Preparación de Pared'),
    ],
  },
};

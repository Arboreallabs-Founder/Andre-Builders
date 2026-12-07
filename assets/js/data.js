/* André Builders — content, from "BRAND INTRODUCTION.docx".
   Edit this file to change projects, contact details and copy. */
window.AB = (function () {
  'use strict';
  var L = 'assets/img/leena/', I = 'assets/img/';

  var CONTACT = {
    phone: '+91 95453 93876',
    tel: '+919545393876',
    emails: ['info@andrebuilders.in', 'andre@andrebuilders.in'],
    whatsapp: 'https://walink.me/agyaaf',
    instagram: 'https://www.instagram.com/andrebuilders.goa/',
    address: ['Flat No. 403, Fourth Floor', 'Leena Apartments, Chicalim', 'Vasco da Gama, Goa 403711'],
    mapQuery: 'Leena Apartments, Chicalim, Vasco da Gama, Goa 403711'
  };

  /* status: done | live | soon | tbc   ·   vertical: dev (our development) | custom (built for a client) */
  var PROJECTS = [
    {
      id: 'leena', no: '01', name: 'Leena Apartments', place: 'Chicalim', loc: 'Chicalim, Vasco da Gama', status: 'done', vertical: 'dev',
      journey: 'Our first project',
      lede: 'A residential development by André Builders',
      type: 'Residential apartments', homes: '25 homes', cfg: 'Studio, 2 BHK & 3 BHK',
      about: [
        'Leena Apartments is a residential development by André Builders in the well-established residential locality of Chicalim, Vasco da Gama, South Goa.',
        'Developed with a focus on comfortable living and practical layouts, it offers studio, 2 BHK and 3 BHK residences to suit different family sizes and lifestyles. The development comprises 25 residential units, with connectivity to Vasco da Gama and the surrounding areas.'
      ],
      facts: [['Developer', 'André Builders'], ['Location', 'Chicalim, Vasco da Gama, Goa'], ['Project type', 'Residential apartments'], ['Total units', '25'], ['Configurations', 'Studio, 2 BHK and 3 BHK'], ['Status', 'Completed']],
      units: [
        { label: 'Studio', count: '', body: 'A compact, practical home. Typical area approx. 35.0 m².' },
        { label: '2 BHK', count: '', body: 'Room for a family. Typical area approx. 101.5 m².' },
        { label: '3 BHK', count: '', body: 'The largest layout in the building. Typical area approx. 116.4 m².' }
      ],
      unitsNote: 'Areas as printed in the Leena Apartments brochure (approx.).',
      specs: [
        ['Structure', 'RCC framed structure with laterite stone in-fill; external walls of laterite masonry, internal walls of brick.'],
        ['Plaster', 'Internal lime plaster finished with plastic emulsion; external double-coat plaster finished with cement paint / Apex.'],
        ['Flooring', 'Vitrified tiles with matching skirting.'],
        ['Windows', 'Powder-coated aluminium windows with grills.'],
        ['Doors', 'Teak main door with panelled shutter, French polish and brass fittings; sal-wood framed flush internal doors; FRP bathroom doors.'],
        ['Kitchen', 'Granite platform with stainless-steel sink, dado 0.6 m above the counter.'],
        ['Plumbing', 'Concealed PVC lines with hot and cold arrangements.'],
        ['Electrical', 'Concealed conduits with copper wiring and modular switches.'],
        ['Bathrooms', 'Ceramic wall tiles, matching anti-skid floor tiles, European WC with flush tank, wash basin, premium fixtures.'],
        ['Amenities', 'Lift with power back-up, covered stilt parking, overhead water tank and underground sump.']
      ],
      plans: L + 'brochure-plans.jpg',
      nearby: [{ h: 'Convenient access to', items: ['Vasco da Gama city', 'Chicalim Church and the surrounding neighbourhood', 'Dabolim and the airport corridor', 'Local shops and daily necessities', 'Schools and essential services'] }],
      closing: 'A place to call home.',
      hero: L + 'exterior.jpg', render: L + 'render.jpg',
      gallery: [
        { src: L + 'exterior-tall.jpg', cap: 'The finished building' },
        { src: L + 'stilt-parking.jpg', cap: 'Covered stilt parking' },
        { src: L + 'interior-dining.jpg', cap: 'Living and dining' },
        { src: L + 'interior-kitchen.jpg', cap: 'Granite kitchen platform' },
        { src: L + 'interior-bedroom.jpg', cap: 'A furnished bedroom' },
        { src: L + 'interior-bath.jpg', cap: 'Bathroom finishes' },
        { src: L + 'balcony.jpg', cap: 'Balcony over the trees' },
        { src: L + 'night.jpg', cap: 'Lit for the evening' }
      ],
      build: [
        { src: L + 'build-01-slab.jpg', no: '01 · Ground', title: 'Slab and steel', body: 'Reinforcement laid out before the first pour.' },
        { src: L + 'build-02-compaction.jpg', no: '02 · Base', title: 'Compacted, not rushed', body: 'The ground is compacted before anything sits on it.' },
        { src: L + 'build-03-frame.jpg', no: '03 · Frame', title: 'The RCC frame', body: 'Columns, beams and slabs go up floor by floor.' },
        { src: L + 'build-04-laterite.jpg', no: '04 · Walls', title: 'Laterite in-fill', body: 'Goan laterite stone for the external walls.' },
        { src: L + 'build-05-structure.jpg', no: '05 · Height', title: 'Five floors up', body: 'Upper ground plus four floors of homes.' },
        { src: L + 'build-06-stair.jpg', no: '06 · Core', title: 'Stairs cast in place', body: 'The staircase core, before finishing.' },
        { src: L + 'build-07-plaster.jpg', no: '07 · Finish', title: 'Plaster and services', body: 'Concealed plumbing and wiring go in before the paint.' },
        { src: L + 'interior-room.jpg', no: '08 · Keys', title: 'Ready to hand over', body: 'Vitrified floors, teak doors, painted walls.' }
      ],
      sky: { h: 330, w: 130, body: '#E7C15A', side: '#C7A13C' }
    },
    {
      id: 'peter-paul', no: '02', name: 'Peter Paul Enclave', place: 'Alto Dabolim', loc: 'Alto Dabolim', status: 'done', vertical: 'dev',
      journey: 'Our second project',
      lede: 'A residential and commercial development by André Builders',
      type: 'Mixed-use residential & commercial', homes: 'Apartments + shops', cfg: 'Residential apartments and commercial shops',
      about: [
        'Peter Paul Enclave is a residential and commercial development by André Builders in Alto Dabolim, South Goa.',
        'It brings homes and retail together: apartments for individuals and families, and shop spaces where local businesses can serve residents and the surrounding community.'
      ],
      facts: [['Developer', 'André Builders'], ['Location', 'Alto Dabolim, Goa'], ['Project type', 'Mixed-use residential & commercial'], ['Components', 'Residential apartments and commercial shops'], ['Status', 'Completed']],
      units: [
        { label: 'Residential apartments', count: '', body: 'Living spaces for everyday residential needs, within an established neighbourhood in Dabolim.' },
        { label: 'Commercial shops', count: '', body: 'Shop spaces for businesses and retailers serving residents and the surrounding community.' }
      ],
      nearby: [{ h: 'Access to', items: ['Local residential neighbourhoods', 'Nearby educational facilities', 'Shops and everyday conveniences', 'Vasco da Gama and surrounding areas', 'Dabolim and the airport corridor'] }],
      closing: 'Bringing homes and business spaces together.',
      hero: I + 'peter-paul/hero.jpg', render: I + 'peter-paul/render.jpg', plans: I + 'peter-paul/plans.jpg',
      gallery: [
        { src: I + 'peter-paul/front.jpg', cap: 'The finished building' },
        { src: I + 'peter-paul/street.jpg', cap: 'From the road, bougainvillea in bloom' },
        { src: I + 'peter-paul/from-above.jpg', cap: 'The courtyard from above' },
        { src: I + 'peter-paul/courtyard.jpg', cap: 'Paved courtyard and stilt parking' },
        { src: I + 'peter-paul/stair.jpg', cap: 'Wrought-iron stair railings' },
        { src: I + 'peter-paul/door.jpg', cap: 'Teak entrance door, B-302' },
        { src: I + 'peter-paul/nameplate.jpg', cap: 'The azulejo nameplate at the gate' }
      ],
      build: [
        { src: I + 'peter-paul/build-01-start.jpg', no: '01 · Start', title: 'Breaking ground', body: 'A small ceremony on the plot before work begins.' },
        { src: I + 'peter-paul/build-02-columns.jpg', no: '02 · Columns', title: 'Columns and formwork', body: 'Steel and shuttering for the ground-floor columns.' },
        { src: I + 'peter-paul/build-03-frame.jpg', no: '03 · Frame', title: 'The RCC frame', body: 'Beams and slabs rising floor by floor.' },
        { src: I + 'peter-paul/build-04-scaffold.jpg', no: '04 · Walls', title: 'Walls and plaster', body: 'Scaffolding up for the external plaster.' },
        { src: I + 'peter-paul/build-05-balcony.jpg', no: '05 · Detail', title: 'Clay-tile balconies', body: 'Mangalore-tile hoods over the balconies.' },
        { src: I + 'peter-paul/build-06-railing.jpg', no: '06 · Iron', title: 'Railings fixed', body: 'Wrought-iron railings for the stair core.' },
        { src: I + 'peter-paul/build-07-paving.jpg', no: '07 · Finish', title: 'Paving the courtyard', body: 'Interlocking pavers laid before handover.' }
      ],
      sky: { h: 235, w: 115, body: '#D9C3A0', side: '#B39C78' }
    },
    {
      id: 'damien-residency', no: '03', name: 'Damien Residency', place: 'Quelossim', loc: 'Near Finolex Colony, Quelossim', status: 'done', vertical: 'dev',
      journey: 'Our third project',
      lede: 'A residential development by André Builders',
      type: 'Residential apartments', homes: '9 apartments', cfg: '9 apartments',
      about: [
        'Damien Residency is a completed residential development by André Builders near Finolex Colony, opposite the Toyota showroom in Quelossim, South Goa.',
        'Its nine apartments offer the convenience of apartment living in the Quelossim–Verna area, with connectivity across the wider Verna–Cortalim–Dabolim region.'
      ],
      facts: [['Developer', 'André Builders'], ['Location', 'Near Finolex Colony, Quelossim, Goa'], ['Project type', 'Residential apartments'], ['Total apartments', '9'], ['Status', 'Completed']],
      nearby: [{ h: 'Access to', items: ['Verna and its industrial and commercial areas', 'Cortalim and neighbouring localities', 'Dabolim and the airport corridor', 'Vasco da Gama and its urban facilities', 'Local shops and essential services'] }],
      closing: 'Residential living by André Builders.',
      hero: I + 'portfolio/damien-residency.jpg',
      gallery: [
        { src: I + 'damien-residency/front.jpg', cap: 'The finished building' },
        { src: I + 'damien-residency/block.jpg', cap: 'The block from the lane' },
        { src: I + 'damien-residency/living.jpg', cap: 'A living room, ready for keys' },
        { src: I + 'damien-residency/balcony-view.jpg', cap: 'Balcony over the green' },
        { src: I + 'damien-residency/kitchen.jpg', cap: 'Granite kitchen platform' },
        { src: I + 'damien-residency/bath.jpg', cap: 'Bathroom finishes' },
        { src: I + 'damien-residency/view.jpg', cap: 'The view from the top floor' }
      ],
      build: [
        { src: I + 'damien-residency/build-01-walls.jpg', no: '01 · Walls', title: 'Laterite walls', body: 'The frame filled in with Goan laterite.' },
        { src: I + 'damien-residency/build-02-scaffold.jpg', no: '02 · Plaster', title: 'Scaffolding up', body: 'External plaster, floor by floor.' },
        { src: I + 'damien-residency/build-03-finish.jpg', no: '03 · Paint', title: 'Painted and fitted', body: 'The façade finished in cream and red.' },
        { src: I + 'damien-residency/build-04-flooring.jpg', no: '04 · Floors', title: 'Floors going in', body: 'Tiling the apartments.' },
        { src: I + 'damien-residency/build-05-doors.jpg', no: '05 · Doors', title: 'Teak doors', body: 'Panelled doors hung throughout.' },
        { src: I + 'damien-residency/build-06-ready.jpg?v=2', no: '06 · Keys', title: 'Ready to hand over', body: 'Rooms finished, doors hung, balconies open.' }
      ],
      sky: { h: 215, w: 115, body: '#E2D3B8', side: '#C2B192' }
    },
    {
      id: 'damien-apartments', no: '04', name: 'Damien Apartments', place: 'Quelossim', loc: 'Quelossim, Verna', status: 'done', vertical: 'dev',
      lede: 'A residential development by André Builders',
      type: 'Residential apartments', homes: '15 apartments', cfg: '1 BHK & 2 BHK',
      about: [
        'Damien Apartments is a residential development by André Builders in Quelossim, Verna, South Goa.',
        'Its fifteen 1 BHK and 2 BHK apartments cater to individuals, couples and families with different space and lifestyle needs, in an established South Goa locality.'
      ],
      facts: [['Developer', 'André Builders'], ['Location', 'Quelossim, Verna, South Goa'], ['Project type', 'Residential apartments'], ['Total apartments', '15'], ['Configurations', '1 BHK and 2 BHK'], ['Status', 'Completed']],
      units: [
        { label: '1 BHK', count: '', body: 'For individuals, young couples and smaller households.' },
        { label: '2 BHK', count: '', body: 'Separate bedrooms and more flexibility for families.' }
      ],
      nearby: [{ h: 'Access to', items: ['Verna and its industrial and commercial areas', 'Cortalim and neighbouring localities', 'Dabolim and the airport corridor', 'Vasco da Gama', 'Local shops and essential services'] }],
      closing: 'Comfortable living. Thoughtfully developed.',
      hero: I + 'damien-apartments/hero.jpg',
      gallery: [
        { src: I + 'damien-apartments/above.jpg', cap: 'The finished building' },
        { src: I + 'damien-apartments/street.jpg', cap: 'From the road' },
        { src: I + 'damien-apartments/side.jpg', cap: 'The side elevation' },
        { src: I + 'damien-apartments/parking.jpg', cap: 'Covered stilt parking' },
        { src: I + 'damien-apartments/stair.jpg', cap: 'The staircase core' },
        { src: I + 'damien-apartments/kitchen.jpg', cap: 'Kitchen platform and sink' },
        { src: I + 'damien-apartments/nameplate.jpg', cap: 'The azulejo nameplate' }
      ],
      build: [
        { src: I + 'damien-apartments/build-01-footings.jpg', no: '01 · Ground', title: 'Footings', body: 'Excavation and footings on the hillside plot.' },
        { src: I + 'damien-apartments/build-02-columns.jpg', no: '02 · Columns', title: 'Columns and shuttering', body: 'Steel cages and timber formwork.' },
        { src: I + 'damien-apartments/build-03-slab.jpg', no: '03 · Slab', title: 'Pouring the slab', body: 'Concrete placed by hand, crew on deck.' },
        { src: I + 'damien-apartments/build-04-roof.jpg', no: '04 · Roof', title: 'Top slab, curing', body: 'Over the valley, the roof slab cures.' },
        { src: I + 'damien-apartments/build-05-frame.jpg', no: '05 · Frame', title: 'Frame and laterite', body: 'The building takes its full shape.' },
        { src: I + 'damien-apartments/build-06-facade.jpg', no: '06 · Paint', title: 'The façade', body: 'Painted, with grilles on the windows.' },
        { src: I + 'damien-apartments/build-07-paving.jpg', no: '07 · Outside', title: 'Paving', body: 'The driveway cast and paved.' },
        { src: I + 'damien-apartments/build-08-interior.jpg', no: '08 · Keys', title: 'Ready to hand over', body: 'Finished interiors.' }
      ],
      sky: { h: 270, w: 115, body: '#E9D9AE', side: '#C9B886' }
    },
    {
      id: 'pearl', no: '05', name: 'Pearl by André Builders', place: 'Quelossim', loc: 'Quelossim, near Finolex Colony', status: 'done', vertical: 'dev',
      lede: 'A boutique residential development',
      type: 'Residential apartments', homes: '7 apartments', cfg: '4 × 1 BHK · 3 × 2 BHK',
      about: [
        'Pearl is a boutique apartment development by André Builders in Quelossim, Verna, near Finolex Colony, South Goa.',
        'Seven homes — four 1 BHK and three 2 BHK — for individuals, couples and families looking for a home in the Verna area.'
      ],
      facts: [['Developer', 'André Builders'], ['Location', 'Quelossim, Verna, near Finolex Colony'], ['Project type', 'Residential apartments'], ['Total apartments', '7'], ['1 BHK', '4'], ['2 BHK', '3'], ['Status', 'Completed']],
      units: [
        { label: '1 BHK', count: '4 units', body: 'Practical, comfortable homes for individuals, young couples and smaller households.' },
        { label: '2 BHK', count: '3 units', body: 'More room for families who prefer separate bedrooms.' }
      ],
      nearby: [{ h: 'Nearby', items: ['Finolex Colony and the surrounding neighbourhood', 'Verna Industrial Estate', 'Cortalim and neighbouring localities', 'Dabolim and the airport corridor', 'Vasco da Gama', 'Local shops and essential services'] }],
      closing: 'Thoughtfully developed. Designed for comfortable living.',
      hero: I + 'pearl/facade.jpg', render: I + 'pearl/render.jpg', plans: I + 'pearl/plans.jpg', plansCap: 'Typical apartment layout',
      gallery: [
        { src: I + 'pearl/side.jpg', cap: 'Balconies and red accents' },
        { src: I + 'pearl/dusk.jpg', cap: 'Lit at dusk' },
        { src: I + 'pearl/hero.jpg', cap: 'Evening, from the lane' },
        { src: I + 'pearl/lit.jpg', cap: 'Every floor lit, ready for keys' }
      ],
      build: [
        { src: I + 'pearl/build-01-excavation.jpg', no: '01 · Ground', title: 'Excavation', body: 'Cutting into the laterite plot.' },
        { src: I + 'pearl/build-02-footings.jpg', no: '02 · Footings', title: 'Footings and plinth', body: 'Foundations cast below ground.' },
        { src: I + 'pearl/build-03-frame.jpg', no: '03 · Frame', title: 'The RCC frame', body: 'Columns and slabs, floor by floor.' },
        { src: I + 'pearl/build-04-laterite-hd.jpg', no: '04 · Walls', title: 'Laterite in-fill', body: 'Goan laterite for the walls.' },
        { src: I + 'pearl/build-05-plaster.jpg', no: '05 · Plaster', title: 'Plaster and scaffolding', body: 'The façade smoothed and prepared.' },
        { src: I + 'pearl/build-06-finish.jpg', no: '06 · Keys', title: 'Finished', body: 'Painted and handed over.' }
      ],
      sky: { h: 190, w: 110, body: '#C8705F', side: '#A55545' }
    },
    {
      id: 'shursti', no: '06', name: 'Shursti Villa', place: 'Dabolim', loc: 'Dabolim Village', status: 'done', vertical: 'build',
      lede: 'A private bungalow, built by André Builders to the client’s plans',
      type: 'Individual residential bungalow', homes: '1 bungalow', cfg: 'Private client · built to the client’s plans',
      about: [
        'Shursti Villa is a completed bungalow in Dabolim village, South Goa, built by André Builders for a private client.',
        'The client came to us with their plans ready. We took those drawings to a finished home, responsible for the construction and execution of the agreed scope — the same service we offer anyone who brings us their own plans.'
      ],
      facts: [['Builder', 'André Builders'], ['Client', 'Private residential client'], ['Location', 'Dabolim Village, Goa'], ['Project type', 'Individual residential bungalow'], ['Plans', 'Supplied by the client'], ['Our scope', 'Construction and execution'], ['Status', 'Completed']],
      nearby: [{ h: 'Around Dabolim', items: ['Vasco da Gama', 'Chicalim', 'Bogmalo', 'Goa International Airport', 'Commercial, educational and healthcare facilities'] }],
      closing: 'Your plans. Our construction. A finished home.',
      hero: I + 'shursti/hero.jpg', render: I + 'shursti/all/098.jpg', renderLabel: 'Impression',
      gallery: [
        { src: I + 'shursti/front.jpg', cap: 'The finished villa' },
        { src: I + 'shursti/side.jpg', cap: 'Side elevation' },
        { src: I + 'shursti/corner.jpg', cap: 'From the corner' },
        { src: I + 'shursti/entrance.jpg', cap: 'The entrance porch' }
      ],
      build: [
        { src: I + 'shursti/build-01-plot.jpg', no: '01 · Plot', title: 'The plot', body: 'A wooded hillside plot in Dabolim.' },
        { src: I + 'shursti/build-02-foundation.jpg', no: '02 · Ground', title: 'Rubble foundation', body: 'Stone foundations laid on the slope.' },
        { src: I + 'shursti/build-03-slab.jpg', no: '03 · Slab', title: 'Pouring the slab', body: 'Concrete placed over the reinforcement.' },
        { src: I + 'shursti/build-04-steel.jpg', no: '04 · Steel', title: 'Reinforcement', body: 'Steel and conduits for the upper slab.' },
        { src: I + 'shursti/build-05-walls.jpg', no: '05 · Walls', title: 'Laterite walls', body: 'The upper floor walls going up.' },
        { src: I + 'shursti/build-06-structure.jpg', no: '06 · Structure', title: 'Structure complete', body: 'Ready for plaster and finishes.' }
      ],
      sky: { h: 110, w: 120, body: '#F1E7D2', side: '#D6C8AA', roof: '#B4502C' }
    },
    {
      id: 'fortune', no: '07', name: 'Fortune Apartments', place: 'Quelossim', loc: 'Quelossim, near Finolex Colony', status: 'live', vertical: 'dev',
      lede: 'An ongoing residential development by André Builders',
      type: 'Residential apartments', homes: '9 apartments', cfg: '9 × 1 BHK',
      stage: 'Under construction', pct: 50,
      about: [
        'Fortune Apartments is an ongoing development by André Builders in Quelossim, Verna, near Finolex Colony, South Goa.',
        'Nine single-bedroom apartments, planned for individuals, young couples and smaller households who want a practical home in the Quelossim–Verna locality.'
      ],
      facts: [['Developer', 'André Builders'], ['Location', 'Quelossim, Verna, near Finolex Colony'], ['Project type', 'Residential apartments'], ['Total apartments', '9'], ['Configuration', '1 BHK'], ['Status', 'Under construction']],
      units: [{ label: '1 BHK', count: '9 units', body: 'Functional homes for individuals, young couples and smaller families.' }],
      nearby: [{ h: 'Connectivity to', items: ['Finolex Colony and its neighbouring areas', 'Verna Industrial Estate', 'Cortalim and nearby localities', 'Dabolim and the airport corridor', 'Vasco da Gama', 'Local shops and essential services'] }],
      closing: 'Another step forward in creating homes across Goa.',
      hero: I + 'fortune/hero.jpg', plans: I + 'fortune/plans.jpg', plansCap: 'Typical floor plan',
      gallery: [
        { src: I + 'fortune/street.jpg', cap: 'The site from the road' },
        { src: I + 'fortune/frame.jpg', cap: 'Frame and laterite walls' },
        { src: I + 'fortune/tall.jpg', cap: 'Rising floor by floor' },
        { src: I + 'fortune/roof.jpg', cap: 'The roof slab' },
        { src: I + 'fortune/interior.jpg', cap: 'First interiors plastered' }
      ],
      build: [
        { src: I + 'fortune/build-01-clearing.jpg', no: '01 · Plot', title: 'Clearing the plot', body: 'The site marked and cleared.' },
        { src: I + 'fortune/build-02-footing.jpg', no: '02 · Ground', title: 'Footing steel', body: 'Reinforcement for the footings.' },
        { src: I + 'fortune/build-03-foundations.jpg', no: '03 · Foundations', title: 'Foundations', body: 'Footings cast across the plot.' },
        { src: I + 'fortune/build-04-columns.jpg', no: '04 · Columns', title: 'Columns up', body: 'Ground-floor columns and beams.' },
        { src: I + 'fortune/build-05-slab.jpg', no: '05 · Slab', title: 'First slab', body: 'The first-floor slab cast.' },
        { src: I + 'fortune/build-06-walls.jpg', no: '06 · Walls', title: 'Laterite walls', body: 'Walls in, floors above taking shape.' }
      ],
      sky: { h: 200, w: 115, body: '#BDB7AA', side: '#A39D90', slab: '#8E887B', glass: 'rgba(26,25,23,.22)' }
    },
    {
      id: 'camurlim', no: '08', name: 'Camurlim Independent Bungalows', place: 'Camurlim', loc: 'Camurlim Village, near Raia, Salcete', status: 'live', vertical: 'custom',
      lede: 'Custom-designed and built for a client. Portuguese-inspired. Goan charm.',
      type: 'Custom bungalows · designed & built for a client', homes: '2 bungalows', cfg: 'approx. 240 m² built-up each',
      stage: 'Under construction', pct: 25,
      about: [
        'Two independent, standalone bungalows in Camurlim village, near Raia in South Goa, custom-designed and built by André Builders to the client’s requirements — each with approximately 240 m² of built-up area within a 300 m² plot.',
        'We took the brief from the client and handled design and construction together: contemporary comfort with subtle influences of traditional Indo-Portuguese architecture, each home looking out over the surrounding fields.'
      ],
      facts: [['Designed & built by', 'André Builders'], ['Client', 'Private client'], ['Location', 'Camurlim Village, near Raia, Salcete'], ['Type', 'Custom independent bungalows'], ['Bungalows', '2'], ['Built-up area', 'approx. 240 m² each'], ['Plot area', '300 m²'], ['Style', 'Contemporary, Portuguese-inspired'], ['Setting', 'Overlooking the fields'], ['Status', 'Under construction']],
      units: [
        { label: 'Independent homes', count: '2 bungalows', body: 'Each planned as its own residence, with greater privacy and a distinct identity.' },
        { label: 'Goan heritage', count: '', body: 'A contemporary reading of Portuguese-inspired elements — timeless rather than on-trend.' },
        { label: 'Field views', count: '', body: 'An outlook over Camurlim’s open agricultural landscape, away from dense city surroundings.' }
      ],
      nearby: [{ h: 'Camurlim, Salcete', items: ['Raia and Loutolim nearby', 'Traditional village neighbourhoods and green surroundings', 'Towns and commercial areas across Salcete'] }],
      closing: 'Designed around the client’s brief. Built by us, start to finish.',
      hero: I + 'camurlim/build-05-plinth.jpg', plans: I + 'camurlim/plans.jpg', plansCap: 'Ground and first floor plans',
      build: [
        { src: I + 'camurlim/build-01-excavation.jpg', no: '01 · Plot', title: 'Breaking ground', body: 'Excavation on the plot amid the fields.' },
        { src: I + 'camurlim/build-02-trenches.jpg', no: '02 · Ground', title: 'Footing pits', body: 'Pits dug by hand into the red earth.' },
        { src: I + 'camurlim/build-03-footings.jpg', no: '03 · Footings', title: 'Footings cast', body: 'Steel and concrete for each column.' },
        { src: I + 'camurlim/build-04-columns.jpg', no: '04 · Columns', title: 'Column steel', body: 'Starter bars rising from the footings.' },
        { src: I + 'camurlim/build-05-plinth.jpg', no: '05 · Plinth', title: 'Plinth level', body: 'The plinth beams set out across both homes.' }
      ],
      sky: { h: 100, w: 110, body: '#BDB7AA', side: '#A39D90', slab: '#8E887B', glass: 'rgba(26,25,23,.22)', roof: '#8E887B' }
    },
    {
      id: 'landmark', no: '09', name: 'Landmark Apartments', place: 'New Vaddem', loc: 'New Vaddem, Vasco da Gama', status: 'soon', vertical: 'dev',
      lede: 'A new residential address in New Vaddem, Vasco',
      type: 'Residential apartments', homes: '12 apartments', cfg: '12 × 2 BHK',
      stage: 'Upcoming · launch coming soon',
      about: [
        'An upcoming development by André Builders in New Vaddem, Vasco da Gama — immediately next to Mohidin’s Regina on Vaddem Merces Road.',
        'An exclusive collection of just twelve 2 BHK apartments, for families who value location and want schools, hospitals, shopping and transport within easy reach.'
      ],
      facts: [['Developer', 'André Builders'], ['Location', 'New Vaddem, Vasco da Gama, Goa'], ['Landmark', 'Next to Mohidin’s Regina'], ['Project type', 'Residential apartments'], ['Total apartments', '12'], ['Configuration', '2 BHK'], ['Status', 'Upcoming'], ['Launch', 'Coming soon']],
      units: [{ label: '2 BHK', count: '12 units', body: 'Double-bedroom homes for families in an established urban neighbourhood.' }],
      nearby: [
        { h: 'Education', items: ['Vidya Mandir Secondary School', 'Navy Children School', 'Mother of Mercy English High School', 'St. Joseph’s Institute'] },
        { h: 'Healthcare', items: ['Pai Hospital', 'Ayushyaman Clinic', 'ESI Hospital', 'Cottage Hospital', 'Daffodils Multi-Speciality Hospital'] },
        { h: 'Shopping', items: ['Your Choice Mini Superstore', 'Telle Megastores', 'Grand Supermarket', 'Goa Sahakar Bhandar', 'Vasco Municipal Market'] },
        { h: 'Transport', items: ['Vasco da Gama Railway Station', 'Vasco KTC / Kadamba Bus Station', 'Vaddem Merces Road', 'Dabolim Airport via the Vasco–Dabolim corridor'] },
        { h: 'Recreation', items: ['Jogger’s Park', 'Down Mangor Park', 'Children’s Park', 'Vaddem Lake'] }
      ],
      map: '9RRH+PFX, Vaddem Merces Rd, Vasco da Gama, Goa 403802',
      closing: '12 homes. One address. A new landmark in Vasco.',
      sky: { h: 245, w: 120, body: 'rgba(250,248,243,.55)', side: 'rgba(250,248,243,.35)', slab: 'rgba(180,80,44,.45)', glass: 'transparent', edge: '1.5px dashed #B4502C' }
    },
    {
      id: 'savios', no: '10', name: 'Savios Les Dourados', place: 'Sancoale', loc: 'Sancoale, Mormugao', status: 'soon', vertical: 'dev',
      lede: 'A unique blend of homes, villas and commercial spaces',
      type: 'Mixed-use residential & commercial', homes: '6 apartments · 5 villas · 7 shops', cfg: '2 BHK, 1 BHK, row villas, shops',
      stage: 'Upcoming · launch coming soon',
      about: [
        'An upcoming mixed-use development by André Builders in Sancoale, South Goa, bringing apartment living, independent-style villas and commercial convenience together.',
        'Three 2 BHK and three 1 BHK apartments, five row villas overlooking the surrounding fields, and seven shops for local businesses.'
      ],
      facts: [['Developer', 'André Builders'], ['Location', 'Sancoale, South Goa'], ['Project type', 'Mixed-use residential & commercial'], ['2 BHK apartments', '3'], ['1 BHK apartments', '3'], ['Row villas (field views)', '5'], ['Shops', '7'], ['Status', 'Upcoming'], ['Launch', 'Coming soon']],
      units: [
        { label: '2 BHK apartments', count: '3 units', body: 'Extra living space for families.' },
        { label: '1 BHK apartments', count: '3 units', body: 'Practical homes for individuals, couples and smaller households.' },
        { label: 'Row villas', count: '5 units', body: 'Independent-style homes overlooking the fields.' },
        { label: 'Commercial shops', count: '7 units', body: 'For retailers and service providers serving the Sancoale community.' }
      ],
      nearby: [
        { h: 'Education', items: ['St. Joseph Vaz High School', 'Shantadurga High School', 'Bhavan’s School, Upasnagar', 'MES College of Arts & Commerce', 'Agnel Institute of Technology & Design'] },
        { h: 'Healthcare', items: ['Sankalp Hospital', 'Vision Multispeciality Hospital', 'Manipal Hospital', 'SMRC Children’s Hospital'] },
        { h: 'Shopping', items: ['AM PM Superstore', 'Kyras Mini Mart', 'Thana Market'] },
        { h: 'Transport', items: ['Cortalim–Sancoale bus junction', 'Sankval Railway Station', 'Verna Railway Station', 'Goa International Airport, Dabolim'] },
        { h: 'Beaches', items: ['Velsao', 'Cansaulim', 'Hollant', 'Arossim', 'Utorda', 'Bogmalo'] }
      ],
      map: 'Sancoale, Goa',
      closing: 'Homes. Villas. Business spaces. One distinctive address.',
      hero: I + 'savios/hero.jpg',
      sky: { h: 175, w: 120, body: 'rgba(250,248,243,.55)', side: 'rgba(250,248,243,.35)', slab: 'rgba(180,80,44,.45)', glass: 'transparent', edge: '1.5px dashed #B4502C' }
    }
  ];

  var STATUS = {
    done: { label: 'Completed', short: 'Completed', color: '#1A1917', mark: '■' },
    tbc: { label: 'Status to be confirmed', short: '[Status TBC]', color: '#6B665C', mark: '■' },
    live: { label: 'Under construction', short: 'Under construction', color: '#B4502C', mark: '◧' },
    soon: { label: 'Upcoming', short: 'Upcoming', color: '#B4502C', mark: '◌' }
  };

  return { CONTACT: CONTACT, PROJECTS: PROJECTS, STATUS: STATUS };
})();

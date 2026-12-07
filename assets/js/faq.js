/* André Builders — shared FAQ library.
   Each page places <div data-faq="key,key,…" data-faq-title="Heading|serif tail"></div>
   and this file turns it into a questions section. Write each answer once, here. */
(function () {
  'use strict';

  var ul = function (items) { return '<ul>' + items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>'; };
  var p = function (t) { return '<p>' + t + '</p>'; };

  var FAQ = {
    /* ---- Buying an apartment in Goa ---- */
    docs: {
      q: 'What documents should I check before buying an apartment in Goa?',
      a: p('Before purchasing an apartment, it is important to verify the legal ownership of the land and the approvals obtained for the building.') +
        p('Some important documents to check include:') +
        ul(['Sale deed or other ownership documents relating to the land.', 'Form I &amp; XIV, wherever applicable.', 'Sanad, wherever applicable.', 'Legal title report.', 'Approved building plans.', 'Technical clearance and development permissions.', 'Construction licence.', 'Goa RERA registration details, where registration is applicable.', 'Occupancy Certificate (OC) before taking final possession.']) +
        p('We recommend having the property documents independently reviewed by a qualified property lawyer before making a financial commitment.')
    },
    approvals: {
      q: 'How can I verify whether an apartment project is legally approved in Goa?',
      a: p('You should verify whether the project has obtained the necessary permissions from the competent authorities.') +
        p('Depending on the property’s location and applicable regulations, these may include:') +
        ul(['Technical clearance from the Town and Country Planning Department.', 'Approved building plans.', 'Construction licence from the relevant local authority.', 'Other applicable NOCs and permissions.', 'Goa RERA registration, wherever required.']) +
        p('You can also visit the official Goa RERA website to check project registration and review available project disclosures, approvals and progress updates.') +
        p('Never rely solely on a brochure or verbal assurance from a seller.')
    },
    agreement: {
      q: 'What is the difference between an Agreement for Sale and a Deed of Sale?',
      a: p('An Agreement for Sale and a Deed of Sale serve different purposes in a property transaction.') +
        p('<b>Agreement for Sale:</b> This records the agreed terms between the buyer and seller, including the purchase price, payment schedule, obligations and conditions for completing the transaction.') +
        p('<b>Deed of Sale:</b> This is the instrument through which ownership of the property is legally transferred to the buyer, subject to applicable legal and registration requirements.') +
        p('In simple terms, the Agreement for Sale sets the path to the sale, while the registered Deed of Sale legally transfers ownership.') +
        p('Buyers should have both documents reviewed by a property lawyer before signing.')
    },
    costs: {
      q: 'What additional costs should I consider when buying a flat in Goa?',
      a: p('The advertised apartment price may not represent your complete cost of ownership.') +
        p('Depending on the property and transaction, additional expenses may include:') +
        ul(['Stamp duty and registration charges.', 'Applicable GST.', 'Home loan processing and documentation charges.', 'Parking charges, if separately payable.', 'Advance maintenance or society-related charges.', 'Interior work, furniture and appliances.', 'Utility connections and other applicable charges.']) +
        p('Before booking an apartment, ask the builder for a detailed written cost breakup. This helps you understand the complete financial commitment and plan your budget.')
    },
    ready: {
      q: 'Is it better to buy a ready-to-move apartment or an under-construction property?',
      a: p('Both options have their advantages, and the right choice depends on your budget, timeline and requirements.') +
        p('<b>Ready-to-move apartments:</b>') +
        ul(['You can inspect the completed property.', 'You can assess the actual surroundings and common areas.', 'You can plan your move sooner.', 'You can verify the Occupancy Certificate before taking possession.']) +
        p('<b>Under-construction apartments:</b>') +
        ul(['Payments may be linked to construction milestones.', 'You may have more time to plan your finances.', 'You should carefully assess the builder’s track record, project approvals and construction progress.', 'Possession will depend on the agreed timeline and applicable approvals.']) +
        p('Before deciding, compare the total cost, possession timeline, legal documentation and your immediate housing requirements.')
    },
    quality: {
      q: 'How do I check the construction quality of an apartment before buying?',
      a: p('A beautifully finished apartment does not necessarily tell you everything about the quality of construction.') +
        p('Before purchasing, consider checking:') +
        ul(['The builder’s previously completed projects.', 'Structural specifications and construction materials.', 'Quality of plumbing and electrical installations.', 'Waterproofing arrangements in bathrooms, balconies and terraces.', 'Quality of windows, doors, flooring and fittings.', 'Common areas, staircase, lift and parking facilities.']) +
        p('If you are purchasing an under-construction apartment, ask for the construction specifications and approved plans. An independent technical inspection can also help you understand aspects that may not be visible during a normal site visit.')
    },
    location: {
      q: 'What should I consider when choosing the location of an apartment in Goa?',
      a: p('The right location should suit your everyday lifestyle, not just look attractive during a site visit.') +
        p('Consider the following:') +
        ul(['Connectivity to your workplace and major roads.', 'Proximity to schools, hospitals and essential services.', 'Availability of water, electricity and drainage.', 'Road access and traffic conditions.', 'Neighbourhood development and surrounding infrastructure.', 'Distance from family, work and other frequently visited places.']) +
        p('If you are buying for investment, also consider rental demand, resale prospects and the overall suitability of the location for your intended use.') +
        p('A good apartment in the right location can make a significant difference to your long-term satisfaction.')
    },
    nri: {
      q: 'Can an NRI purchase an apartment in Goa without being physically present?',
      a: p('Yes. NRIs and eligible OCI cardholders can generally purchase residential and commercial properties in India, subject to applicable FEMA regulations.') +
        p('Some important considerations include:') +
        ul(['Verifying the property title and approvals.', 'Arranging a suitable Power of Attorney, where required.', 'Completing documentation and registration formalities.', 'Ensuring payments are made through permitted banking channels.', 'Understanding applicable FEMA and tax requirements.', 'Arranging reliable local assistance for site inspections and property-related coordination.']) +
        p('An NRI can use remote communication and digital documentation to coordinate much of the purchase process. However, the legal and registration requirements must still be completed correctly.') +
        p('We recommend obtaining professional advice on FEMA compliance, taxation and documentation before proceeding with the transaction.')
    },

    /* ---- Working with André Builders ---- */
    plot: {
      q: 'Do you build on my own plot?',
      a: p('Yes. Custom bungalow construction on client-owned plots is one of our two core businesses. Share the plot location and size and we’ll start with a conversation and a site visit.')
    },
    scope: {
      q: 'How are scope and payments agreed?',
      a: p('For every project, the scope of work, responsibilities, specifications, timelines and payment milestones are defined and agreed before work begins.')
    },
    returns: {
      q: 'Do you promise investment returns?',
      a: p('No. We tell you about the project, its location, configuration, specifications, approvals and progress — clearly and factually — so you can make your own informed decision.')
    },
    work: {
      q: 'Can I see your completed work?',
      a: p('Yes. Leena Apartments, Peter Paul Enclave, Damien Residency, Damien Apartments, Pearl and Shursti Villa are completed. <a href="contact.html">Ask us to arrange a visit.</a>')
    }
  };

  function render(el) {
    var keys = el.getAttribute('data-faq').split(',').map(function (k) { return k.trim(); }).filter(function (k) { return FAQ[k]; });
    if (!keys.length) return;
    var t = (el.getAttribute('data-faq-title') || 'Questions|, answered plainly.').split('|');
    var more = el.getAttribute('data-faq-more');
    var items = keys.map(function (k, i) {
      return '<details class="faq-i"' + (i === 0 ? ' open' : '') + '><summary><span>' + FAQ[k].q + '</span><i aria-hidden="true"></i></summary><div class="faq-a">' + FAQ[k].a + '</div></details>';
    }).join('');
    var sec = document.createElement('section');
    sec.className = 'bp faq-sec';
    if (el.id) sec.id = el.id;
    sec.innerHTML = '<div class="wrap" style="padding-top:110px;padding-bottom:110px;display:flex;flex-wrap:wrap;gap:56px">' +
      '<div style="flex:1 1 380px;min-width:0"><h2 class="disp" style="margin:0;font-size:clamp(44px,5.2vw,84px)">' + t[0] + (t[1] ? '<span class="ser" style="font-weight:400">' + t[1] + '</span>' : '') + '</h2>' +
      (more ? '<a class="btn btn-o" href="' + more.split('|')[1] + '" style="margin-top:32px;color:#1A1917">' + more.split('|')[0] + ' →</a>' : '') + '</div>' +
      '<div class="faq-list" style="flex:1 1 560px;min-width:0">' + items + '</div></div>';
    el.replaceWith(sec);

    /* Structured data so search engines can show these answers */
    var ld = document.createElement('script');
    ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: keys.map(function (k) {
        var tmp = document.createElement('div'); tmp.innerHTML = FAQ[k].a;
        return { '@type': 'Question', name: FAQ[k].q, acceptedAnswer: { '@type': 'Answer', text: tmp.textContent } };
      })
    });
    document.head.appendChild(ld);
  }

  document.addEventListener('DOMContentLoaded', function () {
    Array.prototype.forEach.call(document.querySelectorAll('[data-faq]'), render);
  });
})();

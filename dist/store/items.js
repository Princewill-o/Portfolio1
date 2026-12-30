/* If you change a price here, change it in Stripe too: each buy link charges its own fixed amount.
   deposit: half now through the buy link, half before launch.
   Everything on the AI Store page. Edit prices, wording and links here.
   buy: a live checkout link. Leave it out and the button opens the request form with the item filled in. */
const SITES='https://packzpackz-';
export const store=[
 {id:'first-paid-job',name:'First Paid Job Kit',price:'£5',art:['£?','#c8f169','#16302b'],text:'Go from no idea to asking real people. 12 services to sell, messages to send, a job tracker and UK tax basics.',buy:'https://buy.stripe.com/7sYfZg2MR31HavDbVcaVa05',more:[SITES+'first-paid-job.static.hf.space/index.html','Free price calculator']},
 {id:'make-it-last',name:'Make It Last planner',price:'£4',art:['£100.15 a week','#1f2a44','#ffe28a'],text:'A student loan budget planner that shows what you can spend each week. For Excel or Google Sheets.',buy:'https://buy.stripe.com/bJebJ0gDHau9eLTbVcaVa04',more:[SITES+'make-it-last.static.hf.space/index.html','Free calculator']},
 {id:'little-parcel',name:'Little Parcel',price:'£3',art:['Tap to unwrap','#1d3a36','#dcae78'],text:'A tiny present they unwrap on their phone, with your own message inside.',open:[SITES+'little-parcel.static.hf.space/index.html','Make a parcel']},
 {id:'tidy-take',name:'Tidy Take video edit',price:'£15',art:['umm, so, uhh','#f5deb8','#b3402a','strike'],text:'One talking video up to 3 minutes. Pauses and umms cut, captions added, sound levelled. Back within 3 days.',buy:'https://buy.stripe.com/cNibJ03QV59PfPX3oGaVa03',more:[SITES+'tidy-take.static.hf.space/index.html','See how it works']},
 {id:'promo-video',name:'Promo video and web banner',price:'£95',art:['New Year, new offer','#5b2bd9','#fff'],text:'A New Year promo video and matching website banner for your business, 48 hours after you send your photos and logo.',buy:'https://buy.stripe.com/aFa14m9bf45LfPXgbsaVa01'},
 {id:'parking-challenge',name:'Parking ticket challenge',price:'£5',art:['Fight it?','#ffd400','#111'],text:'Check for free if your ticket is worth fighting, then have the challenge written for you. England only. Not legal advice.',open:[SITES+'fight-it-or-pay-it.static.hf.space/index.html','Check my ticket']}
];
export const templates=[
 {id:'ada-vale',buy:'https://buy.stripe.com/eVqaEW5Z36dTbzH2kCaVa0l',group:'Modelling',name:'Ada Vale',price:'£25',demo:'/store/demos/ada-vale/',text:'Model portfolio with a printable comp card'},
 {id:'frame-models',buy:'https://buy.stripe.com/00waEW737dGlbzH3oGaVa0m',group:'Modelling',name:'Frame',price:'£35',demo:'/store/demos/frame-models/',text:'Model agency board with search and a shortlist'},
 {id:'kiln',buy:'https://buy.stripe.com/8x2fZg2MR7hXbzHaR8aVa0n',group:'Online stores',name:'Kiln',price:'£35',demo:'/store/demos/kiln/',text:'Full shop page with filters and a basket'},
 {id:'shelf',buy:'https://buy.stripe.com/5kQ6oGafjau9avD4sKaVa0o',group:'Online stores',name:'Shelf',price:'£25',demo:'/store/demos/shelf/',text:'Sell downloads from one link, like a link in bio'},
 {id:'maya-oliver',group:'Business and events',buy:'https://buy.stripe.com/bJe00i0EJ9q533b6ASaVa06',name:'Maya & Oliver',price:'£19',file:'wedding-rsvp',text:'Wedding invitation with an RSVP form'},
 {id:'after-dark',group:'Business and events',buy:'https://buy.stripe.com/00w28q2MReKp33b2kCaVa07',name:'After Dark',price:'£19',file:'landing-pages',text:'Event or launch landing page'},
 {id:'afterlight',group:'Business and events',buy:'https://buy.stripe.com/7sYeVc737gSxbzH9N4aVa08',name:'Afterlight Coffee',price:'£19',file:'visual-branding',text:'Bold brand page with a colour palette'},
 {id:'fieldwork',group:'Business and events',buy:'https://buy.stripe.com/28E5kCdrv9q547fe3kaVa09',name:'Fieldwork',price:'£25',file:'web-design',text:'Studio or portfolio website'},
 {id:'brightline',group:'Business and events',buy:'https://buy.stripe.com/9B63cu1INfOtfPX0cuaVa0a',name:'Brightline',price:'£25',file:'local-seo',text:'Local trade page with an area checker'},
 {id:'morrow-objects',group:'Online stores',buy:'https://buy.stripe.com/28E14m2MRau9avD6ASaVa0b',name:'Morrow Objects',price:'£29',file:'online-shops',text:'Product page with a sample bag'},
 {id:'reform-house',group:'Business and events',buy:'https://buy.stripe.com/eVqaEWdrv8m1fPXgbsaVa0c',name:'Reform House',price:'£29',file:'booking-sites',text:'Studio page with a class timetable'},
 {id:'signalroom',group:'Business and events',buy:'https://buy.stripe.com/14AcN40EJ7hXfPXcZgaVa0d',name:'Signalroom',price:'£29',file:'analytics',text:'Report dashboard with charts'},
 {id:'deskroom',group:'Business and events',buy:'https://buy.stripe.com/dRmcN4evzau9fPXaR8aVa0e',name:'Deskroom',price:'£35',file:'client-portals',text:'Client workspace with approvals'}
];
export const services=[
 {id:'landing-page',buy:'https://buy.stripe.com/bJe9AS3QVgSx6fncZgaVa0i',deposit:'£75',name:'Landing page',price:'£150',text:'One focused page for a launch, campaign or service.',link:['/design/','See examples']},
 {id:'business-website',buy:'https://buy.stripe.com/4gM7sKafjeKp6fncZgaVa0j',deposit:'£175',name:'Business website',price:'£350',text:'Several pages for your services, work and contact details.',link:['/design/','See examples']},
 {id:'custom-website',buy:'https://buy.stripe.com/dRmfZg87bgSx0V3gbsaVa0k',deposit:'£325',name:'Custom website or web app',price:'£650',text:'Custom interactions, client areas, shops and tools.',link:['/design/','See examples']},
 {id:'ai-session',buy:'https://buy.stripe.com/bJebJ0737fOt5bj1gyaVa0f',name:'AI setup session',price:'£49',text:'60 minutes, one to one. We set up AI for one real task in your business.'},
 {id:'quickinterview',name:'QuickInterview applications',price:'From £15',text:'Job applications prepared and submitted for the roles you want.',link:['/quickinterview.html','See packages']},
 {id:'cv-linkedin',buy:'https://buy.stripe.com/28E8wO3QV8m1fPXbVcaVa0g',name:'CV and LinkedIn review',price:'£25',text:'Clearer achievements and a profile that tells your story.'},
 {id:'interview-practice',buy:'https://buy.stripe.com/6oUaEWbjn1XD5bj1gyaVa0h',name:'Interview practice',price:'£30',text:'A 45 minute mock interview with honest feedback.'}
];
export const school=[
 {id:'ai-basics',buy:'https://buy.stripe.com/fZu28q2MRfOtavDgbsaVa0p',name:'AI basics',price:'£35',meta:'60 minutes, one to one',text:'Get comfortable using AI for writing, planning and everyday work. No tech background needed.'},
 {id:'build-with-ai',buy:'https://buy.stripe.com/7sY00igDH9q58nv5wOaVa0q',name:'Build a website with AI',price:'£79',meta:'Two 60 minute lessons, one to one',text:'We build your own site together, so you can change it yourself afterwards.'},
 {id:'team-training',buy:'https://buy.stripe.com/9B628q87bdGlbzH9N4aVa0r',deposit:'£125',name:'Team training',price:'£250',meta:'3 hours online, up to 10 people',text:'Practical AI training built around the work your team really does.'}
];
export const guidance=[
 {id:'ask-me',buy:'https://buy.stripe.com/14A9ASbjneKp6fn9N4aVa0s',name:'Ask me anything',price:'£25',text:'A 30 minute call about your idea, website, app or AI question.'},
 {id:'idea-to-plan',buy:'https://buy.stripe.com/eVq4gybjn6dT0V3cZgaVa0t',name:'Idea to plan',price:'£59',text:'A written plan: who it’s for, what to build first, which tools and likely costs.'},
 {id:'four-weeks',buy:'https://buy.stripe.com/bJe9ASevzau98nv2kCaVa0u',name:'Four weeks of guidance',price:'£89',text:'A 30 minute call every week while you build or launch. One payment, no subscription.'},
 {id:'brand-content',name:'Brand content',price:'From £150',text:'A video showing what your product does, clearly marked as an ad.'},
 {id:'talks',name:'Talks and workshops',price:'From £150',text:'AI, building things and getting started, for schools, churches, teams and events.'}
];
export const made=[
 {name:'PRWL',text:'A detective series in 20 short videos. Every episode is a real build you can read and try.',href:'/prwl/',img:'/prwl/icon.svg',cta:'Watch the series'},
 {name:'Creations',text:'Sermon notes and the Bible in one place. Free on the App Store.',href:'https://apps.apple.com/gb/app/creations/id6840187104',img:'/creations/app-icon.jpg',cta:'Get the app'},
 {name:'IlluminatED',text:'A learning world for UK students, with subject practice and simulated careers.',href:'https://illumed.co.uk',img:'/assets/illumed-logo.webp',cta:'Visit IlluminatED'},
 {name:'QuickInterview',text:'AI-assisted job applications with a real person to talk to.',href:'/quickinterview.html',img:'/assets/quickinterview.svg',cta:'See packages'},
 {name:'Preces',text:'Prayer walks on a map. Track your route, leave prayer points and pray with friends. Coming soon to iPhone.',href:'/apps/preces/',img:'/apps/preces/app-icon.jpg',cta:'About Preces'}
];
/* Only add names you have worked with and may show. To show a logo, save the file the brand gave you in /assets/brands/ and add logo:'/assets/brands/name.svg'. */
export const brands=[
 {name:'Meta'},{name:'Samsung'},{name:'Microsoft'},{name:'Popworks'},{name:'ChatGPT'},{name:'Claude',soon:true}
];

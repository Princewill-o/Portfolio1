/* Everything on the Work with me page. Edit prices, wording and links here.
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
 {id:'maya-oliver',name:'Maya & Oliver',price:'£19',file:'wedding-rsvp',text:'Wedding invitation with an RSVP form'},
 {id:'after-dark',name:'After Dark',price:'£19',file:'landing-pages',text:'Event or launch landing page'},
 {id:'afterlight',name:'Afterlight Coffee',price:'£19',file:'visual-branding',text:'Bold brand page with a colour palette'},
 {id:'fieldwork',name:'Fieldwork',price:'£25',file:'web-design',text:'Studio or portfolio website'},
 {id:'brightline',name:'Brightline',price:'£25',file:'local-seo',text:'Local trade page with an area checker'},
 {id:'morrow-objects',name:'Morrow Objects',price:'£29',file:'online-shops',text:'Product page with a sample bag'},
 {id:'reform-house',name:'Reform House',price:'£29',file:'booking-sites',text:'Studio page with a class timetable'},
 {id:'signalroom',name:'Signalroom',price:'£29',file:'analytics',text:'Report dashboard with charts'},
 {id:'deskroom',name:'Deskroom',price:'£35',file:'client-portals',text:'Client workspace with approvals'}
];
export const services=[
 {id:'landing-page',name:'Landing page',price:'From £150',text:'One focused page for a launch, campaign or service.',link:['/design/','See examples']},
 {id:'business-website',name:'Business website',price:'From £350',text:'Several pages for your services, work and contact details.',link:['/design/','See examples']},
 {id:'custom-website',name:'Custom website or web app',price:'From £650',text:'Custom interactions, client areas, shops and tools.',link:['/design/','See examples']},
 {id:'ai-session',name:'AI setup session',price:'£49',text:'60 minutes, one to one. We set up AI for one real task in your business.'},
 {id:'quickinterview',name:'QuickInterview applications',price:'From £15',text:'Job applications prepared and submitted for the roles you want.',link:['/quickinterview.html','See packages']},
 {id:'cv-linkedin',name:'CV and LinkedIn review',price:'£25',text:'Clearer achievements and a profile that tells your story.'},
 {id:'interview-practice',name:'Interview practice',price:'£30',text:'A 45 minute mock interview with honest feedback.'}
];
export const made=[
 {name:'Creations',text:'Sermon notes and the Bible in one place. Free on the App Store.',href:'https://apps.apple.com/gb/app/creations/id6840187104',img:'/creations/app-icon.jpg',cta:'Get the app'},
 {name:'IlluminatED',text:'A learning world for UK students, with subject practice and simulated careers.',href:'https://illumed.co.uk',img:'/assets/illumed-logo.webp',cta:'Visit IlluminatED'},
 {name:'QuickInterview',text:'AI-assisted job applications with a real person to talk to.',href:'/quickinterview.html',img:'/assets/quickinterview.svg',cta:'See packages'},
 {name:'Preces',text:'Prayer walks on a map. Track your route, leave prayer points and pray with friends. Coming soon to iPhone.',href:'/apps/preces/',img:'/apps/preces/app-icon.jpg',cta:'About Preces'}
];
/* Only add names you have worked with and may show. logo is optional: a path to an image. */
export const brands=[
 {name:'H.AARONS',text:'Fragrance website',font:'serif'},
 {name:'BWFitness',text:'Fitness website',font:'sans'}
];

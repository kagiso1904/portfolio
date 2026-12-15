export type Project={slug:string;title:string;number:string;category:string;subtitle:string;description:string;challenge:string;solution:string;technologies:string[];github?:string;live?:string;accent:string;gallery:string[]}
export type RecordEntry={year:string;title:string;detail:string}
export type Credential={name:string;url:string}
export type Profile={name:string;role:string;location:string;email:string;bio:string;github:string;portrait:string;cv:string;bookingUrl:string;formEndpoint:string;career:RecordEntry[];certificates:Credential[];projects:Project[]}
export const defaultProfile:Profile={
name:'Kagiso Mathabathe',role:'ICT Applications Development Graduate | Aspiring Software Developer',location:'Johannesburg, South Africa',email:'kagisomathabathe56@gmail.com',github:'https://github.com/kagiso1904',bio:'I am a 2026 ICT Applications Development graduate from Walter Sisulu University with academic practical experience in application development, databases, IT support and networking. I am immediately available for internships, graduate programmes, learnerships and junior ICT roles, and willing to relocate across South Africa.',portrait:'',cv:'/Kagiso_Mathabathe_CV.pdf',bookingUrl:'',formEndpoint:'',career:[{"year":"2023–2026","title":"Diploma in ICT Applications Development","detail":"Walter Sisulu University, Buffalo City Campus. Completed all modules."},{"year":"2021–2022","title":"National Senior Certificate","detail":"Gaseitsiwe High School; matric 2021, improvement examination 2022."},{"year":"2023–2026","title":"Academic practical IT experience","detail":"Application development and testing, Windows configuration, database administration, user access, LAN/WAN and troubleshooting."},{"year":"Apr–Nov 2026","title":"Chairperson — WSU Buffalo City Campus Chess Club","detail":"Coordinated tournaments, team activities, Sports Office engagements and annual reporting."},{"year":"Mar–Nov 2026","title":"VarsityVault — Co-developer","detail":"Academic project co-developed with Mantoa Moletsane using Oracle APEX, SQL, relational database design and page layouts."},{"year":"Present","title":"Career objectives","detail":"Immediately available for graduate and junior ICT opportunities; open to relocation."},{"year":"Languages","title":"Communication","detail":"Fluent: English, Setswana, Sepedi. Conversational: Sesotho, isiZulu. Basic: isiXhosa, xiTsonga."},{"year":"Interests","title":"Beyond technology","detail":"Chess, athletics, software development and entrepreneurship."}],certificates:[{name:'Microsoft Digital Literacy — NEMISA / WSU (20 April 2023)',url:''},{name:'Google Cybersecurity Professional Certificate — Google / Coursera (10 June 2025)',url:'https://coursera.org/verify/professional-cert/CWSO984HPERL'},{name:'Coding and Programming — WSU × Samsung (2025) · Python',url:''}],
projects:[
{slug:'transitgo',title:'TransitGo',number:'01',category:'TRANSPORT / ENTERPRISE',subtitle:'Moving people. Connecting systems.',description:'An enterprise transport management and bus booking platform.',challenge:'Bus booking needs clear journeys, reliable seat reservations and helpful operator workflows.',solution:'An integrated platform concept for passenger discovery, booking management, ticket generation and operational reporting.',technologies:['Full-stack','Booking systems','Payments','PostgreSQL'],github:'https://github.com/kagiso1904/transitgo',accent:'#bee6bd',gallery:['Passenger booking','Operator dashboard','Ticket workflow']},
{slug:'varsityvault',title:'VarsityVault',number:'02',category:'EDUCATION / PLATFORM',subtitle:'Built around better student experiences.',description:'A university application portal co-developed by Kagiso Mathabathe and Mantoa Moletsane at WSU, March–November 2026.',challenge:'Academic information and student workflows can become fragmented.',solution:'The original academic project used Oracle APEX and Oracle architecture. Kagiso contributed relational database structures, SQL filtering and page layouts. Co-developer: Mantoa Moletsane.',technologies:['Oracle APEX','SQL','Oracle Database','Relational data modelling'],accent:'#c3b8ed',gallery:['Student workspace','Information architecture','Mobile experience']},
{slug:'kagimatha',title:'KAGIMATHA',number:'03',category:'DIGITAL STUDIO / BUSINESS',subtitle:'Business deserves thoughtful digital design.',description:'A digital studio and professional business website.',challenge:'Businesses need a clear online presence that communicates trust and services.',solution:'A refined service experience designed for discoverability, brand recognition and customer enquiries.',technologies:['Responsive design','Web development','Brand identity'],accent:'#efc1a0',gallery:['Brand direction','Services showcase','Contact experience']}
]}
export const translations={
en:{navAbout:'About',navWork:'Work',navStack:'Stack',navLab:'Lab',navCareer:'Career',navContact:'Contact',navStudio:'Studio',status:'GRADUATE · AVAILABLE FOR OPPORTUNITIES',eyebrow:'DESIGN THINKING × SOFTWARE ENGINEERING',heroA:'Beyond',heroB:'the code.',intro:"I'm Kagiso Mathabathe, an ICT Applications Development graduate and aspiring software developer.",explore:'Explore my work',scroll:'SCROLL TO EXPLORE',aboutK:'01 / THE PERSON',aboutTitle:'Curiosity is my engine.',aboutBody:'I approach software as a way to solve real problems, connect people and make everyday processes simpler.',storyK:'02 / MY PROCESS',workK:'03 / SELECTED WORK',workTitle:'Ideas made tangible.',stackK:'04 / TECHNOLOGY',stackTitle:'Tools are just the beginning.',labK:'05 / ENGINEERING LAB',labTitle:'Think. Test. Iterate.',careerK:'06 / BACKGROUND',careerTitle:'Always learning.',contactK:'07 / NEXT CHAPTER',contactTitle:"Let's make it matter.",contactBody:'Have a project, opportunity or idea? I would love to hear about it.',name:'Your name',email:'Email address',message:'Your idea',send:'Send enquiry',mode:'Recruiter mode',download:'Download CV',book:'Book a conversation',project:'Explore project',theme:'Appearance',language:'Language'},
af:{navAbout:'Oor my',navWork:'Projekte',navStack:'Tegnologie',navLab:'Laboratorium',navCareer:'Loopbaan',navContact:'Kontak',navStudio:'Redigeerder',status:'ONAFHANKLIKE ONTWIKKELAAR',eyebrow:'ONTWERPDENKE × SAGTEWARE-INGENIEURSWESE',heroA:'Meer as',heroB:'net kode.',intro:'Ek is Kagiso Mathabathe. Ek verander ingewikkelde idees in nuttige digitale ervarings.',explore:'Verken my werk',scroll:'ROL OM TE VERKEN',aboutK:'01 / DIE PERSOON',aboutTitle:'Nuuskierigheid dryf my.',aboutBody:'Ek sien sagteware as ’n manier om werklike probleme op te los en mense te verbind.',storyK:'02 / MY PROSES',workK:'03 / PROJEKTE',workTitle:'Idees word werklikheid.',stackK:'04 / TEGNOLOGIE',stackTitle:'Gereedskap is net die begin.',labK:'05 / INGENIEURS-LABORATORIUM',labTitle:'Dink. Toets. Verbeter.',careerK:'06 / AGTERGROND',careerTitle:'Altyd aan die leer.',contactK:'07 / VOLGENDE HOOFSTUK',contactTitle:'Kom ons skep iets.',contactBody:'Het jy ’n projek, geleentheid of idee? Ek hoor graag van jou.',name:'Jou naam',email:'E-posadres',message:'Jou idee',send:'Stuur navraag',mode:'Werwer-aansig',download:'Laai CV af',book:'Bespreek ’n gesprek',project:'Bekyk projek',theme:'Voorkoms',language:'Taal'},
tn:{
  "navAbout": "Ka nna",
  "navWork": "Diporojeke",
  "navStack": "Thekenoloji",
  "navLab": "Laboratori",
  "navCareer": "Tiro",
  "navContact": "Ikgolaganye",
  "navStudio": "Setudio",
  "status": "MOTLHABOLODI YO O IKEMETSENG",
  "eyebrow": "KAKANYO YA MORALO × BOENJENERE JWA SOFOTEWERE",
  "heroA": "Go feta",
  "heroB": "khoutu.",
  "intro": "Ke Kagiso Mathabathe. Ke fetola megopolo e e raraaneng go nna maitemogelo a dijitale a a mosola.",
  "explore": "Sekaseka tiro ya me",
  "scroll": "TSAMAELA KWA TLASE",
  "aboutK": "01 / MOTHO",
  "aboutTitle": "Ke tlhotlhelediwa ke keletso ya go itse.",
  "aboutBody": "Ke dirisa sofotewere go rarabolola mathata le go golaganya batho.",
  "storyK": "02 / MOKGWA WA ME",
  "workK": "03 / DIPOROJEKE",
  "workTitle": "Megopolo e nna nnete.",
  "stackK": "04 / THEKENOLOJI",
  "stackTitle": "Didirisiwa ke tshimologo fela.",
  "labK": "05 / LABORATORI",
  "labTitle": "Akanya. Leka. Tokafatsa.",
  "careerK": "06 / LEMORAGO",
  "careerTitle": "Ke nna ke ithuta.",
  "contactK": "07 / KGAOLO E E LATELANG",
  "contactTitle": "A re dire sengwe se se nang le mosola.",
  "contactBody": "A o na le porojeke, tshono kgotsa mogopolo? Ke rata go utlwa ka wena.",
  "name": "Leina la gago",
  "email": "Aterese ya imeile",
  "message": "Mogopolo wa gago",
  "send": "Romela molaetsa",
  "mode": "Tshedimosetso ya tiro",
  "download": "Itseele CV",
  "book": "Rulaganya puisano",
  "project": "Sekaseka porojeke",
  "theme": "Tebego",
  "language": "Puo"
}
} as const
export type Language=keyof typeof translations
export function validateProfile(raw:unknown):raw is Profile{
if(!raw||typeof raw!=='object')return false
const p=raw as Record<string,unknown>
if(!['name','role','email','bio','github','location','portrait','cv','bookingUrl','formEndpoint'].every(k=>typeof p[k]==='string'))return false
if(!Array.isArray(p.projects)||!Array.isArray(p.career)||!Array.isArray(p.certificates))return false
return p.projects.every(v=>v&&typeof v==='object'&&typeof v.title==='string'&&typeof v.slug==='string'&&Array.isArray(v.technologies)&&Array.isArray(v.gallery))
}
export function loadProfile():Profile{try{const raw=localStorage.getItem('apex-profile');if(raw){const value:unknown=JSON.parse(raw);if(validateProfile(value))return value}}catch{}return defaultProfile}

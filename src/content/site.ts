export const IS_PREVIEW=true;
export const site={name:"Pristine Eye Care",tagline:"Prime sight. Your style.",address:{value:"Plot 12 Timothy Lane, Rumuola, Port Harcourt",confirmed:true},phone:{value:"0808 944 2646",intl:"2348089442646",confirmed:true},email:{value:"pristineeyecare@gmail.com",confirmed:true},instagram:{value:"@pristine_eyecare",confirmed:true},hours:{value:"Mon–Fri 7am–6pm · Sat 7am–4:30pm · Sun 12–4pm",confirmed:true},mapUrl:"https://www.google.com/maps/search/?api=1&query=Pristine+Eye+Care+Plot+12+Timothy+Lane+Rumuola+Port+Harcourt"};
export const services=[
{slug:"eye-exam",name:"Comprehensive eye examination",line:"Computerized examination — vision, eye pressure, retina and front-of-eye check.",price:null,confirmed:true},
{slug:"glaucoma",name:"Glaucoma screening & management",line:"Pressure checks, optic nerve assessment and monitoring.",price:null,confirmed:true},
{slug:"diagnostics",name:"Diagnostic imaging",line:"In-clinic retina and pressure diagnostics.",price:null,confirmed:true},
{slug:"contact-lenses",name:"Contact lenses",line:"Fitting, trial and cosmetic lenses.",price:null,confirmed:true},
{slug:"dispensing",name:"Optical dispensing",line:"Frames, lenses, fitting and follow-up.",price:null,confirmed:true}];
export const reviews={rating:4.9,count:269,ratingConfirmed:true,source:"Google Places record fetched 21 Sep 2026 via Ranked; verify on publish day",sourceUrl:"https://www.google.com/maps/search/?api=1&query=Pristine+Eye+Care+Port+Harcourt",items:[
{name:"Jeoung An",initial:"J",rating:5,relativeDate:"4 months ago",quote:"A very beautiful place. My first visit and I was well attended to. I met my name sake and she treated me very well.",confirmed:true},
{name:"Femi O.",initial:"F",rating:5,relativeDate:"6 months ago",quote:"The optometrist I met was very thorough! The service is fast and reliable. I will recommend Pristine Eye Care any day.",confirmed:true},
{name:"Edwin C.",initial:"E",rating:5,relativeDate:"11 months ago",quote:"I visited Pristine Eye care on the recommendation of a friend to review my lenses. I can attest to their professionalism. I recommend Pristine Eye care for regular eye care. Give them a visit. You'd be glad you did.",confirmed:true},
{name:"Seun P.",initial:"S",rating:5,relativeDate:"1 year ago",quote:"Its my first time here. The wait time to access care is close to zero ( little or no wait time). The staff are helpful and kind. My new prescription was ready in less than a week. Overall, I like the care I received here and will definitely come back.",confirmed:true}]};
export const about={plea:{value:"Clinical partner for World Sight Day outreach. In 2024, 428 people received eye care through the outreach, with free two-month follow-up in partnership with Pristine Eye Care.",confirmed:true,source:"pleafoundation.org"},staff:{value:"11–50 staff",confirmed:false},team:{confirmed:false,items:[]}};
export const wa=(msg:string)=>`https://wa.me/${site.phone.intl}?text=${encodeURIComponent(msg)}`;

export const facts={computerizedExams:{value:"Center for computerized eye examinations",confirmed:true,source:"Instagram @pristine_eyecare bio, checked 19 Dec 2026"},designerEyewear:{value:"Home of designer eyewear",confirmed:true,source:"Instagram bio"},blueLenses:{value:"Blue lenses for computer use",confirmed:true,source:"Instagram bio"},paediatric:{value:"Paediatric patients welcome",confirmed:true,source:"Instagram Children's Day post"},worldSightDay2026:{value:"Three-day World Sight Day 2026 outreach",confirmed:true,source:"Instagram posts Oct 2026"},bookingLink:{value:"https://care.ecmsapx.com/appointment/D1PW2O",confirmed:true,source:"Instagram bio link"}};
export const media={
footerTerrain:{src:"/images/footer-terrain.png",placeholder:false},
framesStack:{src:"/images/frames-stack.png",placeholder:false},
lensPrism:{src:"/images/lens-prism.png",placeholder:false},
trialLens:{src:"/images/trial-lens.png",placeholder:false},
storeWall:{src:"/images/store-wall.png",placeholder:true,note:"Art-directed store placeholder until owner supplies real photos"},
paperLensBg:{src:"/images/paper-lens-bg.png",placeholder:false}};

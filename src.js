import React from 'react';
import { createRoot } from 'react-dom/client';
import { createApp, h, ref, computed } from 'vue';
import { saveReservationRequest } from './supabaseClient.js';
import './src.css';

const e = React.createElement;
const phone = '+919119525552';
const maps = 'https://www.google.com/maps/search/?api=1&query=Siolim+Deck+Family+Restaurant+and+Bar+Siolim+Goa';
const pics = {
  hero: 'https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?auto=format&fit=crop&w=2200&q=90',
  thali: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=85',
  seafood: 'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=1000&q=85',
  tandoori: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=1000&q=85',
  dining: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=85',
  fish: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=85',
  crab: 'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=85',
  chonak: '/images/chonak-fish-thali.jpg',
  rechadoCrab: '/images/crabs-rechado.jpg',
  chickenTandoori: '/images/chicken-tandoori.jpg',
  prawnsRawa: '/images/prawns-rawa-fry.webp',
  squidRecheado: '/images/recheado-squid.jpg',
  garlicPrawns: '/images/butter-garlic-prawns.jpg',
  aboutFish: '/images/siolim-fried-fish.webp',
  aboutDrink: '/images/siolim-cocktail.jpg',
  experienceDining: '/images/experience-dining.webp',
  gallery: ['/images/gallery-restaurant-1.avif','/images/gallery-restaurant-2.webp','/images/gallery-feature-wall.webp','/images/gallery-evening-entrance.webp','/images/gallery-restaurant-5.jpg']
};


function LegacyMenuWidget(){
  React.useEffect(()=>{
    const app=createApp({setup(){const active=ref('Goan');const categories={Goan:[['Chicken Cafreal','₹160*'],['Chicken Vindaloo','₹180*'],['Chicken Xacuti','₹200*'],['Prawns Balchao','₹290*'],['Veg Xacuti','₹170*'],['Fish Thali','₹160*']],Thalis:[['Veg Thali','₹150*'],['Fish Thali','₹160*'],['Chicken Thali','₹260*'],['Special Fish Thali','Ask for price'],['Kingfish Thali','Ask for price'],['Chonak Thali','Ask for price']],Tandoor:[['Tandoori Chicken','₹200 / ₹240*'],['Chicken Tikka','₹210*'],['Chicken Reshmi Kebab','₹230*'],['Chicken Malai Kebab','₹240*'],['Chicken Pahadi Kebab','₹260*'],['Butter Garlic Naan','Ask for price']],Chinese:[['Chicken Lollipop','₹170 / ₹180*'],['Veg Crispy','₹150*'],['Chicken Chilli','₹200*'],['Prawns Hot Garlic','₹290*'],['Chicken Fried Rice','₹190 / ₹200*'],['Veg Noodles','₹160 / ₹180*']],Rice:[['Steamed Rice','₹70*'],['Jeera Rice','₹90*'],['Veg Biryani','₹170*'],['Chicken Biryani','₹230*'],['Prawns Biryani','₹300*'],['Mutton Biryani','₹320*']]};const items=computed(()=>categories[active.value]);return()=>h('div',{class:'vue-menu'},[h('div',{class:'filterbar'},Object.keys(categories).map(c=>h('button',{class:active.value===c?'active':'',onClick:()=>active.value=c},c))),h('div',{class:'menu-items'},items.value.map(i=>h('div',{class:'menu-item'},[h('span',i[0]),h('span',i[1])]))),h('div',{class:'notice'},'* Prices transcribed from menu photographs uploaded in 2024; current prices may differ. Seafood prices marked “Ask for price” are market dependent. Please call to confirm availability.')])}});app.mount(document.getElementById('vue-menu'));return()=>app.unmount()},[]);return e('div',{id:'vue-menu'});
}
function MenuWidget(){
  React.useEffect(()=>{
    const app=createApp({setup(){
      const active=ref('Soups');
      const categories={
        'Soups':[['Sweet Corn Soup','110 / 120'],['Hot & Sour Soup','110 / 120'],['Manchow Soup','110 / 120'],['Noodles Soup','90 / 100'],['Cream of Seafood Soup','170'],['Cream of Tomato Soup','120'],['Cream of Mushroom Soup','120'],['Crab Soup','150'],['Spinach Soup','100'],['Siolim Deck Special Soup','170']],
        'Veg starters':[['Greek Salad','160'],['Caesar Salad','190'],['Russian Salad','170'],['Mix Seafood Salad','300'],['Mix Green Salad','90'],['Beetroot Cabbage Salad','100'],['Sun Shine Salad','200'],['Kimchi Salad','90'],['Healthy Salad','180'],['Chicken Tikka Salad','270'],['Chef Special Salad','260'],['Peanut Masala','70'],['Green Peas Fry','80'],['French Fry','90'],['Veg Spring Roll','170'],['Mushroom Salt & Pepper','150'],['Veg Hara Bhara Kabab','150'],['Paneer Crispy','190'],['Veg Crispy','150'],['Cheese Corn Ball','200']],
        'Non-veg starters':[['Chicken Crispy','200'],['Chicken Lollipop Dry / Toss','170 / 180'],['Chicken Cheese Croquette','250'],['Pepper Chicken','220'],['Chicken Spring Roll','230'],['Chicken 65','180'],['Chicken Rawa / Tawa Fry','200'],['Chicken Liver Dry Fry','160']],
        'Chinese':[['Veg Manchurian Dry / Gravy','170 / 180'],['Paneer Manchurian Dry / Gravy','190 / 200'],['Mushroom Manchurian Dry / Gravy','190 / 200'],['Baby Corn Manchurian Dry / Gravy','190 / 200'],['Chicken Chilli','200'],['Chicken Manchurian','200'],['Chicken Hot Garlic','220'],['Prawns Hot Garlic','290'],['Veg Noodles','160 / 180'],['Chicken Noodles','190 / 200'],['Mix Noodles','210 / 220'],['Prawns Noodles','200 / 210'],['Veg Fried Rice','160 / 170'],['Chicken Fried Rice','190 / 200'],['Prawns Fried Rice','200 / 210'],['Mix Fried Rice','210 / 220']],
        'Tandoori':[['Tandoori Chicken','200 / 240'],['Chicken Tikka','210'],['Chicken Reshmi Kebab','230'],['Chicken Malai Kebab','240'],['Chicken Pahadi Kebab','260'],['Chicken Angara Kebab','230'],['Chicken Banjara Kebab','240'],['Lasooni Murgh Tikka','250']],
        'Goan':[['Veg Xacuti','170'],['Mushroom Xacuti','180'],['Chicken Cafreal','160'],['Chicken Vindaloo','180'],['Chicken Xacuti','200'],['Chicken Sukha','170'],['Chicken Chilly Fry','200'],['Prawns Balchao','290'],['Prawns Chilly Fry','290'],['Prawns Xacuti','290'],['Squid dishes',null],['Crab dishes',null],['Shark dishes',null]],
        'Fish & thalis':[['Veg Thali','150'],['Fish Thali','160'],['Chicken Thali','260'],['Special Fish Thali',null],['Kingfish / Chonak / Prawns / Pomfret / Oysters curry',null]],
        'Indian veg':[['Dal Fry','150'],['Dal Tadka','160'],['Palak Paneer','190'],['Mutter Paneer','180'],['Mushroom Masala','180'],['Paneer Butter Masala','190'],['Paneer Tikka Masala','190'],['Jeera Aloo','160'],['Veg Hyderabadi','170'],['Aloo Gobi','160'],['Paneer Bhurji','170'],['Veg Kadhai','170'],['Veg Handi','170']],
        'Indian non-veg':[['Koyla Chicken','210'],['Methi Chicken','220'],['Punjabi Chicken Curry','220'],['Chicken Chatpata','230'],['Chicken Tikka Masala','230'],['Butter Chicken','230'],['Chicken Do Pyaza','210'],['Chicken Patiala','240'],['Chicken Handi','210'],['Chicken Kadhai','210'],['Chicken Kolhapuri','210'],['Chicken Saag Wala','220'],['Chicken Dhaba Wala','240'],['Mutton Masala','350'],['Mutton Rara Masala','380'],['Mutton Rogan Josh','350']],
        'Rice & biryani':[['Steamed Rice','70'],['Jeera Rice','90'],['Veg Pulao','140'],['Green Peas Pulao','140'],['Veg Biryani','170'],['Paneer Pulao','150'],['Paneer Biryani','190'],['Lemon Rice','90'],['Cashew Pulao','120'],['Chicken Biryani','230'],['Chicken Pulao','150'],['Mutton Biryani','320'],['Fish Biryani','150'],['Prawns Biryani','300'],['Prawns Pulao','300']],
        'Desserts':[['Gulab Jamun','50'],['Caramel Pudding','90'],['Gajar Ka Halwa','90'],['Ice Cream',null]],
        'Other':[['Pasta · vegetarian','260'],['Pasta · non-vegetarian','280'],['Pasta · seafood','300'],['Chicken White Pasta','350'],['Chicken Tikka Pasta','310'],['Mashed Potato Butter & Cheese','190'],['Plain Curd','60'],['Pineapple Raita','100'],['Mix Raita','80'],['Aloo Mint Raita','90']]
      };
      const items=computed(()=>categories[active.value]);
      const days=[['Monday','Closed','Closed'],['Tuesday','12–3:30 PM','7–11:30 PM'],['Wednesday','12–3:30 PM','7–11:30 PM'],['Thursday','12–3:30 PM','7–11:30 PM'],['Friday','12–3:30 PM','7–11:30 PM'],['Saturday','12–3:30 PM','7–11:30 PM'],['Sunday','12–3:30 PM','7–11:30 PM']];
      return()=>h('div',{class:'menu-side-layout'},[
        h('div',{class:'menu-browser'},[
          h('div',{class:'filterbar'},Object.keys(categories).map(c=>h('button',{key:c,class:active.value===c?'active':'',onClick:()=>active.value=c},c))),
          h('div',{class:'menu-items'},items.value.map(i=>h('div',{key:i[0],class:'menu-item'},[h('span',i[0]),h('span',i[1]===null?'Ask for price':'₹'+i[1])]))),
          h('div',{class:'notice'},'Prices transcribed from menu photographs uploaded in 2024; these are historical listed prices, not confirmed current prices. Seafood prices marked “Ask for price” vary with availability. Please call to confirm.')
        ]),
        h('aside',{class:'hours-panel'},[
          h('div',{class:'eyebrow'},'Plan your visit'),h('h4','Opening hours'),
          h('div',{class:'hours-scroll'},h('table',{class:'hours-table'},[
            h('thead',null,h('tr',null,[h('th','Day'),h('th','Lunch'),h('th','Dinner')])),
            h('tbody',null,days.map(d=>h('tr',{key:d[0]},d.map((v,index)=>h('td',{key:index},v)))))
          ])),
          h('p',{class:'notice'},'Hours reported by one listing. Platforms differ; please call to confirm before visiting.'),
          h('a',{class:'btn',href:`tel:${phone}`},'Call to confirm')
        ])
      ]);
    }});
    app.mount(document.getElementById('vue-menu'));
    return()=>app.unmount();
  },[]);
  return e('div',{id:'vue-menu'});
}
function ReservationSection(){
  const [status,setStatus]=React.useState('');
  const [isError,setIsError]=React.useState(false);
  const [submitting,setSubmitting]=React.useState(false);
  const [whatsappLink,setWhatsappLink]=React.useState('');
  const localDate=new Date();localDate.setMinutes(localDate.getMinutes()-localDate.getTimezoneOffset());
  const today=localDate.toISOString().slice(0,10);
  const submitRequest=async event=>{
    event.preventDefault();
    const form=event.currentTarget;
    const data=new FormData(form);
    const fullName=String(data.get('name')||'').trim();
    const guestPhone=String(data.get('guestPhone')||'').trim();
    const reservationDate=String(data.get('date')||'').trim();
    const preferredTime=String(data.get('time')||'').trim();
    const guests=String(data.get('guests')||'').trim();
    const seatingPreference=String(data.get('seating')||'').trim()||'No preference';
    const specialRequests=String(data.get('notes')||'').trim();
    if(!fullName||guestPhone.length<5){
      setIsError(true);
      setStatus('Please enter your name and a valid phone number.');
      return;
    }
    const details=[
      'Hello Siolim Deck, I would like to request a table.',
      `Name: ${fullName}`,
      `Phone: ${guestPhone}`,
      `Date: ${reservationDate}`,
      `Preferred time: ${preferredTime}`,
      `Guests: ${guests}`,
      `Seating preference: ${seatingPreference}`,
      `Special requests: ${specialRequests||'None'}`
    ].join('\n');
    const fallbackLink=`https://wa.me/919119525552?text=${encodeURIComponent(details)}`;
    setWhatsappLink(fallbackLink);
    setSubmitting(true);
    setIsError(false);
    setStatus('Saving your reservation request...');
    try{
      const {error,unavailable}=await saveReservationRequest({
        full_name:fullName,
        phone:guestPhone,
        reservation_date:reservationDate,
        preferred_time:preferredTime,
        guests,
        seating_preference:seatingPreference,
        special_requests:specialRequests||null,
        status:'pending',
        source:'website'
      });
      if(error){
        console.error('Failed to save reservation request:',error);
        setIsError(true);
        setStatus(unavailable
          ? 'Supabase is not configured, so your request was not saved. Use the WhatsApp link below or call the restaurant.'
          : 'We could not save your request. It was not submitted. Use the WhatsApp link below or call the restaurant.');
        return;
      }
      form.reset();
      setStatus('Your reservation request was saved. This is not a confirmed booking; wait for the restaurant to reply or send the request by WhatsApp.');
    }catch(error){
      console.error('Unexpected reservation submission error:',error);
      setIsError(true);
      setStatus('We could not save your request. It was not submitted. Use the WhatsApp link below or call the restaurant.');
    }finally{
      setSubmitting(false);
    }
  };
  const timeOptions=(values)=>values.map(t=>e('option',{key:t,value:t},t));
  return e('section',{className:'section reservation',id:'reserve'},e('div',{className:'wrap'},
    e('div',{className:'reserve-heading'},e('div',{className:'eyebrow'},'Save your seat'),e('h2',{className:'reserve-title'},'Table reservation request'),e('p',{className:'reserve-intro'},'Planning lunch, dinner or a gathering in Siolim? Send us your preferred details and we’ll confirm directly.' )),
    e('div',{className:'reservation-card'},
      e('div',{className:'booking-policy'},e('span',{className:'policy-mark'},'ⓘ'),e('span',null,e('strong',null,'Booking policy: '),'Requests are saved when the online reservation service is available. If it is unavailable, this form provides a WhatsApp fallback. Reservations are confirmed only after direct reply. No advance payment is requested here.')),
      e('form',{className:'reserve-form',onSubmit:submitRequest},
        e('div',{className:'reserve-grid'},
          e('label',{className:'reserve-field'},e('span',null,'Full name *'),e('input',{name:'name',type:'text',placeholder:'e.g. Maya Sharma',autoComplete:'name',maxLength:200,required:true})),
          e('label',{className:'reserve-field'},e('span',null,'Phone number *'),e('input',{name:'guestPhone',type:'tel',placeholder:'+91 98765 43210',autoComplete:'tel',maxLength:40,required:true})),
          e('label',{className:'reserve-field'},e('span',null,'Reservation date *'),e('input',{name:'date',type:'date',min:today,required:true})),
          e('label',{className:'reserve-field'},e('span',null,'Preferred time *'),e('select',{name:'time',defaultValue:'',required:true},e('option',{value:'',disabled:true},'Select a time'),e('optgroup',{label:'Lunch'},timeOptions(['12:00 PM','12:30 PM','1:00 PM','1:30 PM','2:00 PM','2:30 PM','3:00 PM','3:30 PM'])),e('optgroup',{label:'Dinner'},timeOptions(['7:00 PM','7:30 PM','8:00 PM','8:30 PM','9:00 PM','9:30 PM','10:00 PM','10:30 PM','11:00 PM','11:30 PM'])))),
          e('label',{className:'reserve-field'},e('span',null,'Number of guests *'),e('select',{name:'guests',defaultValue:'',required:true},e('option',{value:'',disabled:true},'Select guests'),Array.from({length:12},(_,i)=>e('option',{key:i+1,value:String(i+1)},`${i+1} ${i===0?'Guest':'Guests'}`)),e('option',{value:'13+'},'13+ Guests (please call)'))),
          e('label',{className:'reserve-field'},e('span',null,'Seating preference'),e('select',{name:'seating',defaultValue:''},e('option',{value:''},'No preference'),e('option',{value:'AC seating requested'},'AC seating requested'),e('option',{value:'Non-AC seating requested'},'Non-AC seating requested'),e('option',{value:'Outdoor seating requested'},'Outdoor seating requested'))),
          e('label',{className:'reserve-field full'},e('span',null,'Special requests or dietary notes (optional)'),e('textarea',{name:'notes',maxLength:2000,placeholder:'Birthday celebration, dietary preferences, accessibility needs...'}))
        ),
        e('div',{className:'reserve-actions'},e('button',{className:'btn primary reserve-submit',type:'submit',disabled:submitting},submitting?'Submitting...':'➤  Submit reservation request'),e('a',{className:'btn whatsapp-btn',href:'https://wa.me/919119525552',target:'_blank',rel:'noopener noreferrer'},'▢  Book direct on WhatsApp')),
        e('p',{className:`reserve-status${isError?' error':''}`,'aria-live':'polite'},status,whatsappLink?e('a',{className:'reserve-status-link',href:whatsappLink,target:'_blank',rel:'noopener noreferrer'},'Also send via WhatsApp ↗'):null)
      ),
      e('p',{className:'reservation-footnote'},'Opening hours and seating options vary by listing. Please wait for direct confirmation from the restaurant before travelling.')
    )
  ));
}
function App(){
  const [menu,setMenu]=React.useState(false);
  const [isMobileHero,setIsMobileHero]=React.useState(()=>typeof window!=='undefined'&&window.matchMedia('(max-width: 720px)').matches);
  const heroVideoRef=React.useRef(null);
  React.useEffect(()=>{
    const mq=window.matchMedia('(max-width: 720px)');
    const syncViewport=()=>setIsMobileHero(mq.matches);
    syncViewport();
    mq.addEventListener('change',syncViewport);
    return()=>mq.removeEventListener('change',syncViewport);
  },[]);
  React.useEffect(()=>{
    const video=heroVideoRef.current;
    if(!video)return;
    video.defaultMuted=true;
    video.muted=true;
    video.setAttribute('muted','');
    video.setAttribute('playsinline','');
    video.setAttribute('webkit-playsinline','');
    const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
    const tryPlay=()=>{
      if(motion.matches){
        video.pause();
        return;
      }
      if(video.paused){
        const p=video.play();
        if(p&&typeof p.catch==='function')p.catch(()=>{});
      }
    };
    const onFirstInteraction=()=>{
      tryPlay();
      if(!video.paused){
        window.removeEventListener('touchstart',onFirstInteraction);
        window.removeEventListener('pointerdown',onFirstInteraction);
      }
    };
    const onVisibility=()=>{if(!document.hidden)tryPlay();};
    tryPlay();
    video.addEventListener('loadedmetadata',tryPlay);
    video.addEventListener('canplay',tryPlay);
    motion.addEventListener('change',tryPlay);
    document.addEventListener('visibilitychange',onVisibility);
    window.addEventListener('touchstart',onFirstInteraction,{passive:true});
    window.addEventListener('pointerdown',onFirstInteraction,{passive:true});
    return()=>{
      video.removeEventListener('loadedmetadata',tryPlay);
      video.removeEventListener('canplay',tryPlay);
      motion.removeEventListener('change',tryPlay);
      document.removeEventListener('visibilitychange',onVisibility);
      window.removeEventListener('touchstart',onFirstInteraction);
      window.removeEventListener('pointerdown',onFirstInteraction);
      video.pause();
    };
  },[isMobileHero]);
  return e(React.Fragment,null,
 e('header',{className:'topbar'},e('div',{className:'wrap nav'},e('a',{className:'brand',href:'#home'},e('b',null,'✧'),'SIOLIM DECK'),e('nav',{className:`links ${menu?'open':''}`},[['Home','#home'],['Our story','#story'],['Experience','#experience'],['Menu','#menu'],['Gallery','#gallery'],['Reserve','#reserve'],['Visit','#visit']].map(x=>e('a',{key:x[1],href:x[1],onClick:()=>setMenu(false)},x[0]))),e('div',{className:'nav-actions'},e('a',{className:'nav-phone',href:`tel:${phone}`},'☎  +91 91195 25552'),e('a',{className:'btn primary',href:'#reserve'},'Book a table'),e('button',{className:'mobile-toggle','aria-label':'Toggle navigation',onClick:()=>setMenu(!menu)},menu?'×':'☰')))),
 e('main',null,
 e(ReservationSection),
 e('section',{className:'hero',id:'home'},e('video',{ref:heroVideoRef,className:'hero-video',src:isMobileHero?'/videos/chonak-fish-thali-mobile.mp4':'/videos/chonak-fish-thali.mp4',poster:'/videos/chonak-fish-thali-poster.webp',autoPlay:true,muted:true,loop:true,playsInline:true,preload:'auto',disablePictureInPicture:true,'aria-hidden':'true'}),e('div',{className:'wrap'},e('div',{className:'hero-copy'},e('div',{className:'eyebrow'},'Family restaurant & bar  ·  Siolim, Goa'),e('h1',{className:'heading hero-title'},e('span',null,'Siolim'),e('span',{className:'gold'},'Deck')),e('p',{className:'sub'},'A table for every craving. Discover the soulful flavours of Goan seafood, generous thalis and easy family dining in the heart of Siolim.'),e('div',{className:'hero-buttons'},e('a',{className:'btn primary',href:'#menu'},'Explore the menu  ↗'),e('a',{className:'btn',href:maps,target:'_blank',rel:'noreferrer'},'Get directions')) ,e('div',{className:'hero-meta'},e('span',null,e('i',null,'✦'),' Goan seafood'),e('span',null,e('i',null,'✦'),' Family dining'),e('span',null,e('i',null,'✦'),' Full bar')))),e('div',{className:'scrollmark'},'SCROLL TO DISCOVER')),
 e('section',{className:'qualities'},e('div',{className:'wrap quality-grid'},[['✧','Local Goan flavours','Seafood and recipes inspired by the coast.'],['◈','Made for sharing','Comfortable dining for families and groups.'],['✦','A full bar','Settle in for a drink with your meal.'],['⌖','In Siolim','Find us on Old Ferry Road.']].map(q=>e('div',{className:'quality',key:q[1]},e('div',{className:'icon'},q[0]),e('h3',null,q[1]),e('p',null,q[2]))))),
 e('section',{className:'section',id:'story'},e('div',{className:'wrap about-grid'},e('div',null,e('div',{className:'eyebrow'},'A taste of the coast'),e('h2',{className:'heading'},'Good food brings us ',e('span',{className:'gold'},'together.')),e('p',{className:'sub'},'At Siolim Deck, the table is the heart of the day. Come by for a Goan fish thali, gather over a tandoori favourite, or make an evening of it with friends and family.'),e('p',{className:'sub'},'Rooted in Siolim and shaped by the flavours people come back for, our menu brings seafood, Indian classics and Chinese favourites together under one roof.'),e('div',{className:'about-stats'},e('div',null,e('strong',null,'4.1'),e('span',null,'Google snapshot*')),e('div',null,e('strong',null,'Goan'),e('span',null,'Coastal favourites')),e('div',null,e('strong',null,'Family'),e('span',null,'At our heart'))),e('a',{className:'btn',href:'#visit'},'Come visit us  ↗')),e('div',{className:'photo-stack'},e('img',{className:'main',src:pics.aboutFish,alt:'Siolim Deck fish fry platter',loading:'lazy'}),e('img',{className:'small',src:pics.aboutDrink,alt:'A fresh drink at Siolim Deck',loading:'lazy'}),e('div',{className:'stamp'},'A little taste\nof Goa')))),
 e('section',{className:'section menu-section',id:'menu'},e('div',{className:'wrap'},e('div',{className:'section-head'},e('div',null,e('div',{className:'eyebrow'},'Customer-recommended highlights'),e('h2',{className:'heading'},'Best dishes & ',e('span',{className:'gold'},'signature food'))),e('p',{className:'sub'},'Research-backed favourites from customer recommendations, photos and menu listings. These are signature candidates, not an officially confirmed signature menu.')),e('div',{className:'dish-grid'},[[pics.chonak,'Chonak Fish Thali','Signature candidate','Frequently associated with customer photos; Tripadvisor has a dedicated Chonak thali photo. Price and availability are not verified.'],[pics.rechadoCrab,'Crabs Rechado','Seafood highlight','Appears in Tripadvisor’s customer photo collection. Please confirm current availability.'],[pics.chickenTandoori,'Chicken Tandoori','Tandoor favourite','Recommended in reviews; a customer photo was titled “Best Chicken Tandoori Ever.”'],[pics.prawnsRawa,'Prawns Rawa Fry','Seafood highlight','A Goan seafood preparation worth asking about. Current availability and price are not verified.'],[pics.squidRecheado,'Recheado Squid','Seafood highlight','Mentioned as a notable seafood recommendation; please confirm directly.'],[pics.garlicPrawns,'Butter Garlic Prawns','Seafood highlight','A menu and recommendation candidate. Please confirm current availability and price.']].map(d=>e('article',{className:'dish',key:d[1]},e('div',{className:'dish-image'},e('img',{src:d[0],alt:d[1],loading:'lazy'})),e('div',{className:'dish-info'},e('div',{className:'tag'},d[2]),e('h3',null,d[1]),e('p',null,d[3]))))),e('p',{className:'notice'},'Photos supplied for these signature highlights. Please confirm current dish availability and pricing with the restaurant.'),e('div',{className:'menu-panel'},e('div',{className:'eyebrow'},'Full menu'),e('h3',null,'Browse the menu'),e('p',null,'Prices transcribed from photographed menu cards uploaded in 2024; current prices may differ. Call to confirm.'),e(MenuWidget)),e('div',{style:{textAlign:'center',marginTop:28}},e('a',{className:'btn primary',href:`tel:${phone}`},'Call to check today’s menu')))),
 e('section',{className:'section',id:'experience'},e('div',{className:'wrap experience'},e('div',null,e('div',{className:'eyebrow'},'Make an occasion of it'),e('h2',{className:'heading'},'Easy evenings. ',e('span',{className:'gold'},'Long lunches.')),e('p',{className:'sub'},'Drop in for a relaxed meal or bring everyone together for a celebration. Dine-in, takeaway and delivery options are listed across restaurant platforms; please call to confirm what is available today.'),e('div',{className:'experience-list'},[['01','Family tables','A welcoming spot for meals together.'],['02','Group gatherings','Call ahead for larger parties.'],['03','A full bar','Beer, cocktails and more.'],['04','Take it along','Ask us about takeaway.']].map(x=>e('div',{className:'exp-item',key:x[0]},e('b',null,x[0],'  ',x[1]),e('p',null,x[2])))),e('div',{style:{marginTop:28}},e('a',{className:'btn',href:`tel:${phone}`},'Plan your visit'))),e('img',{src:pics.experienceDining,alt:'Siolim Deck dining room with group tables',loading:'lazy'}))),
 e('section',{className:'section review'},e('div',{className:'wrap'},e('div',{className:'eyebrow'},'From the table'),e('div',{className:'stars'},'★★★★★'),e('blockquote',null,'“Had the best thali ever. Even the chicken thali was so good. The curry that came with the chicken thali was mind blowing.”'),e('cite',null,'Guest review · reproduced on Restaurant Guru'),e('p',{className:'notice'},'Google rating shown in a prior listing snapshot: 4.1/5. Ratings and review counts change over time.'))),
 e('section',{className:'section',id:'gallery'},e('div',{className:'wrap'},e('div',{className:'eyebrow'},'A seat at our table'),e('h2',{className:'heading'},'A little look ',e('span',{className:'gold'},'around.')),e('p',{className:'sub'},'A glimpse of Siolim Deck, from its evening exterior and entrance to the details and dining room.'),e('div',{className:'gallery'},pics.gallery.map((src,i)=>e('img',{key:src,src,alt:['Siolim Deck restaurant photo','Siolim Deck exterior at dusk','Siolim Deck interior wall art','Siolim Deck evening entrance','Siolim Deck dining room'][i],loading:'lazy'}))))),
 e('section',{className:'section location',id:'visit'},e('div',{className:'wrap location-grid'},e('div',null,e('div',{className:'eyebrow'},'Find your way to us'),e('h2',{className:'heading'},'Your table is ',e('span',{className:'gold'},'waiting.')),e('p',{className:'sub'},'Come hungry. Leave happy. We recommend calling ahead to confirm today’s hours, menu and seating.'),e('div',{className:'contact-line'},e('span',null,'Address'),e('strong',null,'Old Ferry Road, Siolim, Goa 403517')),e('div',{className:'contact-line'},e('span',null,'Call us'),e('a',{href:`tel:${phone}`},'+91 91195 25552')),e('div',{className:'contact-line'},e('span',null,'Also listed'),e('a',{href:'tel:+919370976865'},'+91 93709 76865')),e('p',{className:'hours-note'},'Hours reported by one listing: Tuesday–Sunday, 12:00–3:30 PM and 7:00–11:30 PM; Monday closed. Listings differ, so please confirm by phone.'),e('p',{className:'hours-note'},'Email and Instagram details are third-party listings and have not been independently verified.'),e('div',{style:{marginTop:24,display:'flex',gap:10,flexWrap:'wrap'}},e('a',{className:'btn primary',href:`tel:${phone}`},'Call the restaurant'),e('a',{className:'btn',href:maps,target:'_blank',rel:'noreferrer'},'Open in maps'))),e('div',{className:'map-card'},e('a',{className:'btn primary',href:maps,target:'_blank',rel:'noreferrer'},'↗  Get directions'))))),
 e('footer',{className:'footer'},e('div',{className:'wrap footer-row'},e('div',null,e('a',{className:'brand',href:'#home'},e('b',null,'✧'),'SIOLIM DECK'),e('p',null,'Family Restaurant & Bar · Siolim, Goa')),e('p',null,'Seafood · Goan · Indian · Chinese · Bar'),e('p',null,'© ',new Date().getFullYear(),' Siolim Deck.'))),
 e('div',{className:'mobile-cta'},e('a',{href:`tel:${phone}`},'Call to book'),e('a',{href:maps,target:'_blank',rel:'noreferrer'},'Directions'))
 );}

createRoot(document.getElementById('root')).render(e(App));

import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Sprout, Languages, Bluetooth, BluetoothConnected, WifiOff, FlaskConical,
  Droplets, Thermometer, Zap, Leaf, History, MapPin, Mic, Volume2, Search,
  Save, BarChart3, ChevronRight, AlertTriangle, Wheat, X, MessageCircle,
  Send, Bot, User, Lightbulb, CalendarDays, CloudSun, BookOpen, Menu,
  ArrowUpRight, CheckCircle2, Activity, Tractor, Download, Plus, Sparkles,
  Gauge, ShieldCheck, Clock3, Settings2, HelpCircle, Phone, Sun, Wind
} from 'lucide-react';
import './style.css';
import Gate from './Login.jsx';

const LANGUAGES = [
  ['English','English','en-IN'], ['ಕನ್ನಡ','Kannada','kn-IN'], ['हिन्दी','Hindi','hi-IN'],
  ['తెలుగు','Telugu','te-IN'], ['தமிழ்','Tamil','ta-IN'], ['മലയാളം','Malayalam','ml-IN'],
  ['मराठी','Marathi','mr-IN'], ['বাংলা','Bengali','bn-IN'], ['ગુજરાતી','Gujarati','gu-IN'],
  ['ਪੰਜਾਬੀ','Punjabi','pa-IN'], ['ଓଡ଼ିଆ','Odia','or-IN'], ['অসমীয়া','Assamese','as-IN']
];

const translations = {
  English:{choose:'Choose your language',continue:'Continue',dashboard:'Dashboard',soil:'Soil check',fertilizer:'Fertilizer guide',crops:'Crop planner',irrigation:'Water & irrigation',fields:'My fields',diary:'Field diary',learn:'Learning centre',voice:'Voice assistant',device:'Device connection',connected:'Connected',disconnected:'Not connected',scan:'Find device',demo:'Continue with sample data',welcome:'Good morning, farmer!',welcomeSub:'A simple companion for healthier soil and better crop decisions.',soilHealth:'Soil health overview',ph:'Soil pH',ec:'EC / salt level',moisture:'Soil moisture',temperature:'Temperature',analyze:'Get soil advice',save:'Save reading',fertHint:'Compare common fertilizers and understand what each one does.',assistant:'Ask BHAGYA',assistantHint:'Ask about soil, crops, water or fertilizers…',send:'Send',sample:'Example data',readings:'Recent readings',noEmpty:'Sample information is shown until you add your own farm data.',advice:'Suggested next steps',zone:'Field name',help:'How can I help today?',listening:'Listening…',readAloud:'Read aloud',demoTag:'DEMO EXAMPLE',chatWelcome:'Namaste! I am your BHAGYA farm guide. Ask me about soil readings, fertilizer roles, crop planning or irrigation.',cropTip:'Crop suggestions are examples. Confirm season, variety and local suitability with your agriculture officer.',fertWarning:'Fertilizer choice and quantity depend on crop, soil-test results and local recommendations. These cards explain general nutrient roles, not a prescription.',soilTip:'These are example readings for exploring the app. Replace them with readings from your own field.',irrigationTip:'Use soil moisture, crop stage and local weather together. Do not irrigate from this demo value alone.'},
  'ಕನ್ನಡ':{choose:'ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',continue:'ಮುಂದುವರಿಸಿ',dashboard:'ಮುಖಪುಟ',soil:'ಮಣ್ಣಿನ ಪರೀಕ್ಷೆ',fertilizer:'ಗೊಬ್ಬರ ಮಾರ್ಗದರ್ಶಿ',crops:'ಬೆಳೆ ಯೋಜನೆ',irrigation:'ನೀರು ಮತ್ತು ನೀರಾವರಿ',fields:'ನನ್ನ ಹೊಲಗಳು',diary:'ಹೊಲದ ದಿನಚರಿ',learn:'ಕಲಿಕಾ ಕೇಂದ್ರ',voice:'ಧ್ವನಿ ಸಹಾಯಕ',device:'ಸಾಧನ ಸಂಪರ್ಕ',connected:'ಸಂಪರ್ಕಗೊಂಡಿದೆ',disconnected:'ಸಂಪರ್ಕಗೊಂಡಿಲ್ಲ',scan:'ಸಾಧನ ಹುಡುಕಿ',demo:'ಮಾದರಿ ಮಾಹಿತಿಯೊಂದಿಗೆ ಮುಂದುವರಿಸಿ',welcome:'ನಮಸ್ಕಾರ ರೈತರೇ!',welcomeSub:'ಆರೋಗ್ಯಕರ ಮಣ್ಣು ಮತ್ತು ಉತ್ತಮ ಬೆಳೆ ನಿರ್ಧಾರಗಳಿಗೆ ಸರಳ ಸಹಾಯಕ.',soilHealth:'ಮಣ್ಣಿನ ಆರೋಗ್ಯ',ph:'ಮಣ್ಣಿನ pH',ec:'EC / ಉಪ್ಪಿನ ಮಟ್ಟ',moisture:'ಮಣ್ಣಿನ ತೇವಾಂಶ',temperature:'ತಾಪಮಾನ',analyze:'ಮಣ್ಣಿನ ಸಲಹೆ ಪಡೆಯಿರಿ',save:'ಅಳತೆ ಉಳಿಸಿ',assistant:'ಭಾಗ್ಯನನ್ನು ಕೇಳಿ',assistantHint:'ಮಣ್ಣು, ಬೆಳೆ, ನೀರು ಅಥವಾ ಗೊಬ್ಬರದ ಬಗ್ಗೆ ಕೇಳಿ…',send:'ಕಳುಹಿಸಿ',sample:'ಮಾದರಿ ಮಾಹಿತಿ',readings:'ಇತ್ತೀಚಿನ ಅಳತೆಗಳು',noEmpty:'ನಿಮ್ಮ ಹೊಲದ ಮಾಹಿತಿ ಸೇರಿಸುವವರೆಗೆ ಮಾದರಿ ಮಾಹಿತಿ ತೋರಿಸಲಾಗುತ್ತದೆ.',advice:'ಮುಂದಿನ ಸಲಹೆಗಳು',zone:'ಹೊಲದ ಹೆಸರು',help:'ಇಂದು ನಾನು ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?',listening:'ಕೇಳುತ್ತಿದೆ…',readAloud:'ಧ್ವನಿಯಾಗಿ ಕೇಳಿ',demoTag:'ಮಾದರಿ ಉದಾಹರಣೆ',chatWelcome:'ನಮಸ್ಕಾರ! ನಾನು ಭಾಗ್ಯ ಕೃಷಿ ಸಹಾಯಕ. ಮಣ್ಣು, ಗೊಬ್ಬರ, ಬೆಳೆ ಅಥವಾ ನೀರಾವರಿ ಬಗ್ಗೆ ಕೇಳಿ.',cropTip:'ಬೆಳೆ ಸಲಹೆಗಳು ಉದಾಹರಣೆ ಮಾತ್ರ. ಸ್ಥಳೀಯ ಕೃಷಿ ಅಧಿಕಾರಿಯಿಂದ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',fertWarning:'ಗೊಬ್ಬರದ ಆಯ್ಕೆ ಮತ್ತು ಪ್ರಮಾಣವು ಬೆಳೆ, ಮಣ್ಣಿನ ಪರೀಕ್ಷೆ ಮತ್ತು ಸ್ಥಳೀಯ ಸಲಹೆಯ ಮೇಲೆ ಅವಲಂಬಿತವಾಗಿದೆ.',soilTip:'ಇವು ಆ್ಯಪ್ ಪರಿಚಯಕ್ಕಾಗಿ ಮಾದರಿ ಅಳತೆಗಳು. ನಿಮ್ಮ ಹೊಲದ ನಿಜವಾದ ಅಳತೆಗಳನ್ನು ಬಳಸಿ.',irrigationTip:'ಮಣ್ಣಿನ ತೇವಾಂಶ, ಬೆಳೆ ಹಂತ ಮತ್ತು ಸ್ಥಳೀಯ ಹವಾಮಾನವನ್ನು ಒಟ್ಟಿಗೆ ಪರಿಗಣಿಸಿ.'},
  'हिन्दी':{choose:'अपनी भाषा चुनें',continue:'आगे बढ़ें',dashboard:'डैशबोर्ड',soil:'मिट्टी जांच',fertilizer:'उर्वरक मार्गदर्शिका',crops:'फसल योजना',irrigation:'पानी और सिंचाई',fields:'मेरे खेत',diary:'खेत डायरी',learn:'सीखने का केंद्र',voice:'वॉइस सहायक',device:'डिवाइस कनेक्शन',connected:'कनेक्टेड',disconnected:'कनेक्ट नहीं है',scan:'डिवाइस खोजें',demo:'उदाहरण डेटा के साथ आगे बढ़ें',welcome:'नमस्कार किसान मित्र!',welcomeSub:'स्वस्थ मिट्टी और बेहतर खेती के फैसलों के लिए सरल साथी।',soilHealth:'मिट्टी का स्वास्थ्य',ph:'मिट्टी का pH',ec:'EC / लवण स्तर',moisture:'मिट्टी की नमी',temperature:'तापमान',analyze:'मिट्टी की सलाह लें',save:'रीडिंग सेव करें',assistant:'भाग्य से पूछें',assistantHint:'मिट्टी, फसल, पानी या उर्वरक के बारे में पूछें…',send:'भेजें',sample:'उदाहरण डेटा',readings:'हाल की रीडिंग',noEmpty:'आपके खेत का डेटा जोड़ने तक उदाहरण जानकारी दिखाई जाएगी।',advice:'अगले सुझाव',zone:'खेत का नाम',help:'आज मैं आपकी कैसे मदद करूँ?',listening:'सुन रहा है…',readAloud:'आवाज़ में सुनें',demoTag:'डेमो उदाहरण',chatWelcome:'नमस्ते! मैं भाग्य खेती सहायक हूँ। मिट्टी, उर्वरक, फसल या सिंचाई के बारे में पूछें।',cropTip:'फसल सुझाव उदाहरण हैं। स्थानीय कृषि अधिकारी से पुष्टि करें।',fertWarning:'उर्वरक का चुनाव और मात्रा फसल, मिट्टी जांच और स्थानीय सलाह पर निर्भर है।',soilTip:'ये ऐप समझने के लिए उदाहरण रीडिंग हैं। अपने खेत की रीडिंग भरें।',irrigationTip:'मिट्टी की नमी, फसल की अवस्था और स्थानीय मौसम को साथ में देखें।'}
};
const ferts = {
  'Urea':{emoji:'🟡',role:'Nitrogen',use:'Supports leafy and vegetative growth.',detail:'High nitrogen content; does not provide phosphorus or potassium.'},
  'DAP':{emoji:'🟠',role:'Nitrogen + phosphorus',use:'Often considered when phosphorus is required.',detail:'Check soil-test need; avoid applying by habit alone.'},
  'MOP (Potash)':{emoji:'🧂',role:'Potassium',use:'Supports water regulation and crop quality.',detail:'Check crop sensitivity to chloride and soil potassium status.'},
  'SSP':{emoji:'⚪',role:'Phosphorus + calcium + sulfur',use:'Can supply phosphorus, calcium and sulfur.',detail:'Suitability depends on crop requirement and soil report.'},
  'Compost':{emoji:'🍂',role:'Organic matter',use:'Improves soil structure and biological activity.',detail:'Nutrient content varies with source and maturity.'},
  'Vermicompost':{emoji:'🪱',role:'Organic amendment',use:'Adds organic matter and variable nutrients.',detail:'Use well-prepared material; nutrient content is not standard.'},
  'Neem cake':{emoji:'🌰',role:'Organic amendment',use:'Can contribute nutrients and organic matter.',detail:'Composition varies; follow local guidance.'}
};
const cropExamples = [
  {name:'Finger millet (Ragi)',emoji:'🌾',season:'Kharif / locally suitable season',duration:'Approx. 100–120 days',note:'A familiar millet option in parts of southern India. Select a locally recommended variety.'},
  {name:'Groundnut',emoji:'🥜',season:'Season depends on rainfall and irrigation',duration:'Approx. 100–120 days',note:'Check drainage, sowing window and seed variety with local agriculture guidance.'},
  {name:'Paddy',emoji:'🌱',season:'Based on local water availability',duration:'Approx. 110–150 days',note:'Needs suitable water management and a variety matched to the season.'},
  {name:'Maize',emoji:'🌽',season:'Season and variety vary by region',duration:'Approx. 90–120 days',note:'Plan nutrients and irrigation by growth stage; avoid waterlogging.'}
];
const sampleHistory = [
  {zone:'North Field',ph:6.4,ec:0.8,moisture:38,temp:28,date:'Today · Sample'},
  {zone:'Kitchen Garden',ph:6.8,ec:1.1,moisture:46,temp:27,date:'Yesterday · Sample'},
  {zone:'South Field',ph:5.9,ec:0.7,moisture:31,temp:29,date:'2 days ago · Sample'}
];
const sampleFields = [
  {name:'North Field',area:'1.5 acres',crop:'Ragi',status:'Needs moisture check',color:'gold'},
  {name:'Kitchen Garden',area:'0.2 acres',crop:'Vegetables',status:'Looking good',color:'green'},
  {name:'South Field',area:'2 acres',crop:'Groundnut',status:'Sample field',color:'blue'}
];

function App(){
  const [lang,setLang]=useState(localStorage.getItem('bhagya-lang')||'');
  const [page,setPage]=useState('dashboard');
  const [connected,setConnected]=useState(false);
  const [deviceName,setDeviceName]=useState('');
  const [scanning,setScanning]=useState(false);
  const [readings,setReadings]=useState(()=>JSON.parse(localStorage.getItem('bhagya-readings')||'[]'));
  const [zone,setZone]=useState('North Field');
  const [ph,setPh]=useState(6.4),[ec,setEc]=useState(.8),[moisture,setMoisture]=useState(38),[temp,setTemp]=useState(28);
  const [advice,setAdvice]=useState([]);
  const [fertA,setFertA]=useState('Urea'),[fertB,setFertB]=useState('DAP');
  const [chatOpen,setChatOpen]=useState(false),[chatInput,setChatInput]=useState('');
  const [messages,setMessages]=useState([]);
  const [listening,setListening]=useState(false);
  const [fieldName,setFieldName]=useState(''),[fieldCrop,setFieldCrop]=useState('Ragi');
  const [fields,setFields]=useState(sampleFields);
  const [diary,setDiary]=useState([{title:'Check soil moisture',body:'Example reminder: inspect the North Field before irrigation.',date:'Today'},{title:'Observe crop leaves',body:'Look for yellowing, spots or unusual growth.',date:'Tomorrow'}]);
  const [diaryText,setDiaryText]=useState('');
  const [mobileMenu,setMobileMenu]=useState(false);
  const [showExample,setShowExample]=useState(true);
  const t=(k)=>translations[lang]?.[k]||translations.English[k]||k;
  const currentTitle = ({dashboard:t('dashboard'),soil:t('soil'),fertilizer:t('fertilizer'),crops:t('crops'),irrigation:t('irrigation'),fields:t('fields'),diary:t('diary'),learn:t('learn'),device:t('device')})[page]||t('dashboard');
  const displayedReadings=readings.length?readings:sampleHistory;
  const latest=displayedReadings[0];

  useEffect(()=>{localStorage.setItem('bhagya-readings',JSON.stringify(readings))},[readings]);
  useEffect(()=>{if(chatOpen&&messages.length===0)setMessages([{from:'bot',text:t('chatWelcome')}])},[chatOpen,lang]);
  function chooseLang(v){setLang(v);localStorage.setItem('bhagya-lang',v)}
  async function scanBLE(){
    if(!navigator.bluetooth){alert('Bluetooth scanning is unavailable in this browser. Try Chrome or Edge on localhost/HTTPS, or use sample mode.');return}
    setScanning(true);
    try{const d=await navigator.bluetooth.requestDevice({acceptAllDevices:true});setDeviceName(d.name||'BHAGYA BLE device');await d.gatt.connect();setConnected(true);d.addEventListener('gattserverdisconnected',()=>setConnected(false))}
    catch(e){if(e.name!=='NotFoundError')alert('Could not connect: '+e.message)}
    finally{setScanning(false)}
  }
  function analyze(){
    const a=[];
    a.push(ph<5.5?'The example pH is on the acidic side. Confirm with a soil test before considering lime.':ph>7.5?'The example pH is on the alkaline side. Ask for soil-test-based micronutrient advice.':'This pH value is within a broad range suitable for many crops.');
    a.push(ec>2?'EC is elevated in this screening. Check salinity and irrigation water quality.':'This EC value does not suggest high salinity in this simple screening.');
    a.push(moisture<25?'Moisture is low. Check root-zone moisture and irrigation timing.':moisture>75?'Moisture is high. Check drainage and avoid waterlogging.':'Moisture is in a moderate example range.');
    setAdvice(a);
  }
  function saveReading(){setReadings([{zone:zone.trim()||'My Field',ph,ec,moisture,temp,date:new Date().toLocaleString()},...readings]);setShowExample(false)}
  function loadExample(){setPh(6.4);setEc(.8);setMoisture(38);setTemp(28);setZone('North Field');setAdvice([])}
  function assistantReply(q){
    const s=q.toLowerCase();
    if(/ph|acid|alkali|ಮಣ್ಣು|पीएच/.test(s))return `Your displayed example pH is ${latest?.ph??ph}. A pH reading alone cannot decide fertilizer or lime needs. Confirm with a representative soil test.`;
    if(/moist|water|irrigat|ನೀರು|सिंचाई/.test(s))return `The displayed example soil moisture is ${latest?.moisture??moisture}%. Check moisture near the crop root zone and consider crop stage, soil texture and recent rain before irrigating.`;
    if(/urea|dap|fertili|ಗೊಬ್ಬರ|उर्वरक/.test(s))return 'Urea mainly supplies nitrogen; DAP supplies nitrogen and phosphorus; MOP supplies potassium. The right choice and dose depend on crop demand and soil-test results.';
    if(/crop|ಬೆಳೆ|फसल|ragi|millet/.test(s))return 'The Crop Planner includes example options such as ragi, groundnut, paddy and maize. Check sowing season, water availability and local variety advice before choosing.';
    if(/device|bluetooth|sensor/.test(s))return 'Open Device Connection to scan for a supported Bluetooth device. This prototype can show connection status; sensor data decoding needs your device service UUID, characteristic UUID and data format.';
    if(/weather|rain|ಮಳೆ|बारिश/.test(s))return 'I do not have live local weather in this prototype. Please check your local forecast before irrigation or spraying.';
    return 'I can guide you through soil pH, moisture, fertilizer roles, crop planning, irrigation and device connection. Try asking: “What does pH 6.4 mean?”';
  }
  function sendChat(text=chatInput){
    const q=text.trim();if(!q)return;
    const a=assistantReply(q);
    setMessages(m=>[...m,{from:'user',text:q},{from:'bot',text:a}]);setChatInput('');
  }
  function voiceChat(){
    const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(!SR){sendChat('How can I understand my soil readings?');return}
    const rec=new SR();const locale=LANGUAGES.find(x=>x[0]===lang)?.[2]||'en-IN';rec.lang=locale;rec.interimResults=false;
    rec.onstart=()=>setListening(true);rec.onend=()=>setListening(false);
    rec.onresult=e=>sendChat(e.results[0][0].transcript);
    rec.onerror=()=>setListening(false);rec.start();
  }
  function speak(text){const u=new SpeechSynthesisUtterance(text);u.lang=LANGUAGES.find(x=>x[0]===lang)?.[2]||'en-IN';speechSynthesis.cancel();speechSynthesis.speak(u)}
  function addField(){if(!fieldName.trim())return;setFields(f=>[...f,{name:fieldName.trim(),area:'Area not added',crop:fieldCrop,status:'New field',color:'green'}]);setFieldName('')}
  function addDiary(){if(!diaryText.trim())return;setDiary(d=>[{title:'Farm note',body:diaryText,date:'Just now'},...d]);setDiaryText('')}

  if(!lang)return <main className="language-screen"><div className="language-panel"><div className="logo-orb"><Sprout size={38}/></div><div className="overline">BHAGYA · FARM COMPANION</div><h1>Grow with confidence.</h1><p className="subhead">{t('choose')} — choose the language you are most comfortable with.</p><div className="language-grid">{LANGUAGES.map(([native,name])=><button key={native} className="language-tile" onClick={()=>chooseLang(native)}><span className="native-language">{native}</span><span className="language-name">{name}</span><ChevronRight size={17}/></button>)}</div><div className="language-foot"><ShieldCheck size={15}/> Simple, visual and farmer-friendly</div></div><div className="language-art"><div className="art-sun"/><div className="art-copy"><span>BETTER SOIL. BETTER TOMORROW.</span><h2>Small steps.<br/>Healthier harvests.</h2><p>Understand your soil, compare options and keep your farm notes in one place.</p></div><div className="art-leaves">🌿</div></div></main>;

  const navGroups=[
    {label:'YOUR FARM',items:[['dashboard',BarChart3,t('dashboard')],['soil',FlaskConical,t('soil')],['fields',MapPin,t('fields')],['diary',BookOpen,t('diary')]]},
    {label:'MAKE DECISIONS',items:[['fertilizer',Leaf,t('fertilizer')],['crops',Wheat,t('crops')],['irrigation',Droplets,t('irrigation')],['learn',Lightbulb,t('learn')]]}
  ];
  const contextualSuggestions={
    dashboard:['Explain my soil readings','What should I check today?'],
    soil:['What does pH 6.4 mean?','How can I improve soil health?'],
    fertilizer:['Urea or DAP: what is the difference?','Why is a soil test important?'],
    crops:['Is ragi a suitable example crop?','What should I consider before sowing?'],
    irrigation:['When should I check soil moisture?','How can I avoid overwatering?'],
    fields:['How do I organise field zones?','What should I record for each field?'],
    diary:['What should I write in my farm diary?','Give me a field inspection checklist.'],
    learn:['Explain NPK in simple words','What is soil pH?']
  };
  const pageIntro={
    dashboard:'A quick look at your farm and the next useful action.',
    soil:'Enter or explore readings. Example values are clearly marked.',
    fertilizer:'Understand the role of common nutrient sources before making a decision.',
    crops:'Explore crop examples and the questions to check before sowing.',
    irrigation:'Simple checks to help avoid overwatering and water stress.',
    fields:'Keep your plots organised and track what is happening in each field.',
    diary:'Record observations, reminders and small changes in your farm.',
    learn:'Short, practical explanations for everyday farm decisions.'
  };
  return <div className="app-shell">
    <aside className={`sidebar ${mobileMenu?'mobile-open':''}`}>
      <div className="brand-row"><div className="brand-icon"><Sprout/></div><div><b>BHAGYA</b><small>FARM COMPANION</small></div><button className="close-mobile" onClick={()=>setMobileMenu(false)}><X/></button></div>
      <div className="farm-chip"><div className="farm-avatar">🌱</div><div><b>My Farm</b><small>Personal farm space</small></div><ChevronRight size={15}/></div>
      {navGroups.map(g=><div className="nav-group" key={g.label}><div className="nav-label">{g.label}</div>{g.items.map(([id,Icon,label])=><button key={id} className={`nav-item ${page===id?'active':''}`} onClick={()=>{setPage(id);setMobileMenu(false)}}><Icon size={18}/><span>{label}</span>{page===id&&<span className="active-dot"/>}</button>)}</div>)}
      <div className="sidebar-bottom"><button className="device-link" onClick={()=>{setPage('device');setMobileMenu(false)}}><Bluetooth size={17}/><span>Device connection</span><span className={`tiny-dot ${connected?'connected':''}`}/></button><div className="profile-mini"><div className="profile-avatar">F</div><div><b>Farmer account</b><small>Local demo profile</small></div><button onClick={()=>chooseLang('')} title="Change language"><Languages size={17}/></button></div></div>
    </aside>
    <main className="main-area">
      <header className="topbar"><div className="heading-wrap"><button className="menu-toggle" onClick={()=>setMobileMenu(true)}><Menu/></button><div><div className="breadcrumb">BHAGYA <span>/</span> {currentTitle.toUpperCase()}</div><h1>{page=== 'dashboard'?t('welcome'):currentTitle}</h1><p>{pageIntro[page]||'Connect your device or explore the app in sample mode.'}</p></div></div><div className="top-actions"><div className={`connection-pill ${connected?'is-connected':''}`}><span className="tiny-dot"/>{connected?t('connected'):t('disconnected')}</div><select className="language-select" value={lang} onChange={e=>chooseLang(e.target.value)} aria-label="Select language">{LANGUAGES.map(([native,name])=><option value={native} key={native}>{native} · {name}</option>)}</select><button className="avatar-button" onClick={()=>chooseLang('')}>F</button></div></header>
      <div className="content">
        {page==='dashboard'&&<div className="dashboard-view">
          <section className="hero-card"><div className="hero-copy"><div className="hero-tag"><Sparkles size={14}/> YOUR FARM, YOUR PROGRESS</div><h2>{t('welcome')}</h2><p>{t('welcomeSub')}</p><div className="hero-actions"><button className="button-primary" onClick={()=>setPage('soil')}>Check my soil <ArrowUpRight size={16}/></button><button className="button-light" onClick={()=>setChatOpen(true)}><MessageCircle size={16}/> Ask assistant</button></div></div><div className="hero-illustration"><div className="sun-disc"/><div className="hill hill-back"/><div className="hill hill-front"/><div className="plant plant-one">🌱</div><div className="plant plant-two">🌿</div></div></section>
          <div className="section-title-row"><div><div className="overline">FARM SNAPSHOT</div><h2>{t('soilHealth')}</h2></div><span className="sample-label"><span className="sample-dot"/>{readings.length?'YOUR SAVED DATA':'SAMPLE DATA'}</span></div>
          <div className="stat-grid">{[[FlaskConical,t('ph'),latest.ph,'pH','Within example range','mint'],[Zap,t('ec'),latest.ec,'mS/cm','Example salinity reading','peach'],[Droplets,t('moisture'),latest.moisture,'%','Check root-zone moisture','blue'],[Thermometer,t('temperature'),latest.temp,'°C','Example temperature','gold']].map(([Icon,label,value,unit,caption,color])=><div className="stat-card" key={label}><div className={`stat-icon ${color}`}><Icon size={19}/></div><div className="stat-label">{label}</div><div className="stat-value">{value}<small>{unit}</small></div><div className="stat-caption">{caption}</div></div>)}</div>
          <div className="dashboard-columns"><section className="surface-card"><div className="card-heading"><div><h3>{t('readings')}</h3><p>Recent activity from your fields</p></div><button className="subtle-link" onClick={()=>setPage('diary')}>View diary <ChevronRight size={15}/></button></div>{displayedReadings.slice(0,3).map((r,i)=><div className="activity-row" key={i}><div className="activity-icon"><Activity size={17}/></div><div className="activity-main"><b>{r.zone}</b><small>{r.date}</small></div><div className="activity-data"><b>{r.ph} pH</b><small>{r.moisture}% moisture</small></div></div>)}{!readings.length&&<div className="inline-note"><Lightbulb size={15}/>{t('noEmpty')}</div>}</section><section className="surface-card next-card"><div className="card-heading"><div><h3>{t('advice')}</h3><p>Useful actions to explore</p></div><div className="sparkle-icon"><Sparkles size={17}/></div></div><button className="next-action" onClick={()=>{setPage('soil');analyze()}}><span className="action-icon green"><FlaskConical/></span><span><b>Review soil readings</b><small>Understand pH, EC and moisture</small></span><ChevronRight/></button><button className="next-action" onClick={()=>setPage('fertilizer')}><span className="action-icon orange"><Leaf/></span><span><b>Compare fertilizers</b><small>Learn about nutrient roles</small></span><ChevronRight/></button><button className="next-action" onClick={()=>setPage('irrigation')}><span className="action-icon blue"><Droplets/></span><span><b>Check irrigation tips</b><small>Plan around soil moisture</small></span><ChevronRight/></button></section></div>
          <div className="notice-card"><ShieldCheck size={19}/><div><b>Use sample data as a learning example</b><p>Replace sample values with your own measurements. This app does not diagnose soil nutrients or provide a guaranteed fertilizer dose.</p></div></div>
        </div>}

        {page==='soil'&&<div className="page-grid"><section className="surface-card large-card"><div className="card-heading"><div><h3>Soil reading panel</h3><p>Adjust values to explore how the advice changes.</p></div><span className="sample-label">{readings.length?'EDIT READING':'EXAMPLE'}</span></div><label className="form-label">{t('zone')}<input value={zone} onChange={e=>setZone(e.target.value)} placeholder="e.g. North Field"/></label><div className="slider-list">{[[FlaskConical,t('ph'),ph,'pH',3,10,setPh], [Zap,t('ec'),ec,'mS/cm',0,8,setEc],[Droplets,t('moisture'),moisture,'%',0,100,setMoisture],[Thermometer,t('temperature'),temp,'°C',0,60,setTemp]].map(([Icon,label,value,unit,min,max,set])=><div className="slider-card" key={label}><div className="slider-head"><span className="slider-icon"><Icon size={18}/></span><b>{label}</b><strong>{value} <small>{unit}</small></strong></div><input type="range" min={min} max={max} step={0.1} value={value} onChange={e=>set(Number(e.target.value))}/><div className="slider-scale"><span>{min}</span><span>{max}</span></div></div>)}</div><div className="button-row"><button className="button-light" onClick={loadExample}>Load example values</button><button className="button-primary" onClick={analyze}>Get soil advice <Sparkles size={16}/></button><button className="button-outline" onClick={saveReading}><Save size={16}/> Save reading</button></div>{advice.length>0&&<div className="advice-panel"><h4><Sparkles size={17}/> {t('advice')}</h4>{advice.map((x,i)=><p key={i}>• {x}</p>)}</div>}</section><aside className="side-stack"><div className="tip-card"><div className="tip-icon"><Lightbulb/></div><span className="overline">GOOD TO KNOW</span><h3>Soil is more than just pH.</h3><p>Texture, organic matter, nutrients, drainage and water quality also influence crop growth.</p></div><div className="surface-card"><h3>Reading example</h3><div className="example-row"><span>pH</span><b>6.4</b><em>Sample</em></div><div className="example-row"><span>EC</span><b>0.8 mS/cm</b><em>Sample</em></div><div className="example-row"><span>Moisture</span><b>38%</b><em>Sample</em></div><p className="fine-print">{t('soilTip')}</p></div></aside></div>}

        {page==='fertilizer'&&<><div className="section-title-row"><div><div className="overline">NUTRIENT GUIDE</div><h2>Know what you apply</h2><p className="muted-copy">{t('fertHint')}</p></div></div><section className="surface-card compare-card"><div className="compare-heading"><div><h3>Compare two options</h3><p>Choose any two to compare their typical nutrient role.</p></div><div className="compare-icon"><ScaleIcon/></div></div><div className="compare-selects"><label className="form-label">Option A<select value={fertA} onChange={e=>setFertA(e.target.value)}>{Object.keys(ferts).map(f=><option key={f}>{f}</option>)}</select></label><label className="form-label">Option B<select value={fertB} onChange={e=>setFertB(e.target.value)}>{Object.keys(ferts).map(f=><option key={f}>{f}</option>)}</select></label></div><div className="fert-compare-grid">{[fertA,fertB].map((f,i)=><article className="fertilizer-card" key={i}><div className="fert-emoji">{ferts[f].emoji}</div><span className="fert-role">{ferts[f].role}</span><h3>{f}</h3><p>{ferts[f].use}</p><div className="fert-detail">{ferts[f].detail}</div></article>)}</div></section><div className="fert-library"><div className="section-title-row"><div><h2>Fertilizer library</h2><p className="muted-copy">Browse common options</p></div></div><div className="library-grid">{Object.entries(ferts).map(([name,f])=><article className="library-card" key={name}><span>{f.emoji}</span><div><b>{name}</b><small>{f.role}</small></div><button onClick={()=>{setFertA(name);setPage('fertilizer')}}><ArrowUpRight size={16}/></button></article>)}</div></div><div className="notice-card warning"><AlertTriangle/><div><b>Important farming note</b><p>{t('fertWarning')}</p></div></div></>}

        {page==='crops'&&<><div className="section-title-row"><div><div className="overline">PLAN YOUR SEASON</div><h2>Crop ideas to explore</h2><p className="muted-copy">Examples only — check local season and variety guidance before sowing.</p></div></div><div className="crop-cards">{cropExamples.map((c,i)=><article className="crop-option" key={c.name}><div className={`crop-visual crop-${i}`}>{c.emoji}<span>EXAMPLE CROP</span></div><div className="crop-content"><h3>{c.name}</h3><div className="crop-meta"><span><CalendarDays size={14}/>{c.duration}</span><span><Sun size={14}/>{c.season}</span></div><p>{c.note}</p><button className="subtle-link" onClick={()=>sendChat(`What should I consider before growing ${c.name}?`)}>Ask assistant about this crop <ArrowUpRight size={14}/></button></div></article>)}</div><div className="notice-card"><Lightbulb/><div><b>Before selecting a crop</b><p>Consider rainfall, irrigation access, soil type, sowing window, seed availability, market access and advice from your local agriculture department.</p></div></div></>}

        {page==='irrigation'&&<div className="page-grid"><section className="surface-card large-card"><div className="card-heading"><div><div className="overline">WATER SMART</div><h3>Simple irrigation planner</h3><p>Use these checks before watering your field.</p></div><div className="weather-icon"><CloudSun size={28}/></div></div><div className="moisture-meter"><div><span>Example soil moisture</span><b>{moisture}%</b></div><div className="meter-track"><div style={{width:`${moisture}%`}}/></div><small>Demo value only · enter your own reading in Soil Check</small></div><div className="checklist"><h3>Before you irrigate</h3>{['Check moisture in the crop root zone, not just the surface.','Consider crop stage and the type of soil.','Check recent rainfall and the local forecast.','Look for waterlogging or blocked drainage.','Avoid fixed schedules when field conditions have changed.'].map((x,i)=><div className="check-row" key={i}><CheckCircle2/><span>{x}</span></div>)}</div></section><aside className="side-stack"><div className="tip-card blue-tip"><div className="tip-icon"><Droplets/></div><span className="overline">WATER WISE</span><h3>Small checks can save water.</h3><p>Walk through the field and check more than one spot. Soil can dry unevenly.</p></div><div className="surface-card"><h3>Need help?</h3><p className="muted-copy">Ask BHAGYA to explain moisture readings or create a simple field checklist.</p><button className="button-primary full-button" onClick={()=>setChatOpen(true)}><MessageCircle size={16}/> Ask assistant</button></div></aside></div>}

        {page==='fields'&&<><div className="section-title-row"><div><div className="overline">YOUR LAND</div><h2>Field spaces</h2><p className="muted-copy">Organise plots and keep a simple note of what is growing.</p></div><button className="button-primary" onClick={()=>document.getElementById('new-field')?.focus()}><Plus size={16}/> Add field</button></div><div className="add-field surface-card"><input id="new-field" value={fieldName} onChange={e=>setFieldName(e.target.value)} placeholder="Enter a field name"/><select value={fieldCrop} onChange={e=>setFieldCrop(e.target.value)}>{['Ragi','Groundnut','Paddy','Maize','Vegetables','Other'].map(x=><option key={x}>{x}</option>)}</select><button className="button-primary" onClick={addField}>Add field</button></div><div className="field-grid">{fields.map((f,i)=><article className="field-card" key={i}><div className="field-card-top"><div className="field-map-icon"><MapPin/></div><span className={`field-status ${f.color}`}>{f.status}</span></div><h3>{f.name}</h3><div className="field-details"><span><Tractor size={15}/>{f.area}</span><span><Sprout size={15}/>{f.crop}</span></div><button className="subtle-link" onClick={()=>{setZone(f.name);setPage('soil')}}>Add soil reading <ArrowUpRight size={14}/></button></article>)}</div><p className="fine-print">Pre-filled fields are examples. Edit or add your own field names.</p></>}

        {page==='diary'&&<><div className="section-title-row"><div><div className="overline">FARM JOURNAL</div><h2>Notes from your field</h2><p className="muted-copy">Record observations, tasks and reminders.</p></div></div><section className="surface-card diary-compose"><label className="form-label">Add a farm note<textarea rows="3" value={diaryText} onChange={e=>setDiaryText(e.target.value)} placeholder="Example: Checked the North Field after rain. Soil is moist near the roots."/></label><button className="button-primary" onClick={addDiary}><Plus size={16}/> Save note</button></section><div className="diary-list">{diary.map((d,i)=><article className="diary-entry" key={i}><div className="diary-date"><CalendarDays size={17}/><span>{d.date}</span></div><div><h3>{d.title}</h3><p>{d.body}</p></div><BookOpen className="diary-mark"/></article>)}</div><div className="inline-note"><Lightbulb size={16}/> Example reminders are shown to help you get started. Add your own notes above.</div></>}

        {page==='learn'&&<><div className="section-title-row"><div><div className="overline">FARM KNOW-HOW</div><h2>Learn in a few minutes</h2><p className="muted-copy">Short guides for everyday farm decisions.</p></div></div><div className="learn-grid">{[{icon:'🧪',title:'Understanding soil pH',desc:'pH describes how acidic or alkaline soil is. It affects nutrient availability.',ask:'Explain soil pH in simple words.'},{icon:'🌿',title:'NPK basics',desc:'Nitrogen, phosphorus and potassium have different roles in plant growth.',ask:'Explain NPK and what each nutrient does.'},{icon:'💧',title:'Soil moisture',desc:'Moisture varies by soil type, depth, crop stage and recent rainfall.',ask:'How do I check soil moisture in my field?'},{icon:'🍂',title:'Organic matter',desc:'Organic matter supports soil structure, water holding and soil life.',ask:'How can I improve organic matter in soil?'},{icon:'🧑‍🌾',title:'Reading fertilizer labels',desc:'Check nutrient percentages, crop directions, batch details and application guidance.',ask:'How do I read a fertilizer label?'},{icon:'🌾',title:'Plan before sowing',desc:'Match crop and variety to season, rainfall, water and local recommendations.',ask:'What should I check before sowing a crop?'}].map((x,i)=><article className="learn-card" key={x.title}><div className="learn-emoji">{x.icon}</div><h3>{x.title}</h3><p>{x.desc}</p><button className="subtle-link" onClick={()=>{setChatOpen(true);sendChat(x.ask)}}>Ask BHAGYA <ArrowUpRight size={14}/></button></article>)}</div></>}

        {page==='device'&&<div className="device-layout"><section className="surface-card device-panel"><div className="device-hero-icon"><Bluetooth size={34}/></div><div className="overline">HARDWARE SETUP</div><h2>{t('device')}</h2><p className="muted-copy">Connect a supported Bluetooth Low Energy device, or continue with the example data in the app.</p><div className={`device-status ${connected?'connected':''}`}>{connected?<BluetoothConnected/>:<WifiOff/>}{connected?t('connected'):t('disconnected')}</div>{deviceName&&<p><b>{deviceName}</b></p>}<button className="button-primary full-button" onClick={scanBLE} disabled={scanning}><Search size={16}/>{scanning?'Searching…':t('scan')}</button><button className="button-light full-button" onClick={()=>setPage('dashboard')}>{t('demo')}</button></section><aside className="side-stack"><div className="notice-card"><AlertTriangle/><div><b>Sensor integration note</b><p>This demo can request a Bluetooth connection. To display live sensor values, the device's BLE service UUID, characteristic UUID, payload format and calibration are needed.</p></div></div><div className="surface-card"><h3>Connection checklist</h3>{['Turn on the device','Enable Bluetooth on your computer or phone','Use Chrome or Edge on localhost or HTTPS','Allow the browser Bluetooth permission'].map(x=><div className="check-row" key={x}><CheckCircle2/><span>{x}</span></div>)}</div></aside></div>}
      </div>
    </main>
    <button className={`assistant-fab ${chatOpen?'is-open':''}`} onClick={()=>setChatOpen(!chatOpen)} aria-label="Open BHAGYA assistant">{chatOpen?<X/>:<><MessageCircle/><span>Ask BHAGYA</span><i/></>}</button>
    {chatOpen&&<section className="chat-panel"><div className="chat-header"><div className="bot-avatar"><Bot/></div><div><b>BHAGYA Assistant</b><small><span className="online-dot"/> Ready to help · {currentTitle}</small></div><button onClick={()=>setChatOpen(false)}><X/></button></div><div className="chat-context"><Sparkles size={14}/> {page==='dashboard'?'Your farm overview':`Help with ${currentTitle.toLowerCase()}`}</div><div className="chat-messages">{messages.map((m,i)=><div className={`chat-line ${m.from}`} key={i}><div className="message-avatar">{m.from==='bot'?<Bot size={15}/>:<User size={15}/>}</div><div className="message-bubble">{m.text}{m.from==='bot'&&<button className="speak-message" onClick={()=>speak(m.text)}><Volume2 size={13}/>{t('readAloud')}</button>}</div></div>)}</div><div className="suggestion-chips">{(contextualSuggestions[page]||contextualSuggestions.dashboard).map(s=><button key={s} onClick={()=>sendChat(s)}>{s}</button>)}</div><form className="chat-compose" onSubmit={e=>{e.preventDefault();sendChat()}}><button type="button" className={`mic-button ${listening?'recording':''}`} onClick={voiceChat} title="Speak"><Mic size={17}/></button><input value={chatInput} onChange={e=>setChatInput(e.target.value)} placeholder={t('assistantHint')}/><button type="submit" className="send-button" aria-label="Send"><Send size={17}/></button></form><div className="chat-disclaimer">AI-style demo guide · Verify important farm decisions locally</div></section>}
  </div>;
}
function ScaleIcon(){return <Activity size={20}/>}
createRoot(document.getElementById('root')).render(<Gate><App/></Gate>);

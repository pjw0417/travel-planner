// Five-day Christmas itinerary. Reuses every place from the original plan.
const CHRISTMAS_HOTEL={name:'Royalton New York',address:'44 W 44th St, New York, NY 10036',lat:40.7554,lon:-73.9828};
const CHRISTMAS_KO_DAYS=[
 ['도착과 미드타운','오후 2시 13분 JFK 공항 도착. 수하물을 찾고 로열턴 뉴욕 호텔까지 이동할 시간을 넉넉히 잡으세요.'],
 ['항구와 로어맨해튼','자유의 여신상 페리와 다운타운 쇼핑은 크리스마스 전에 계획했습니다. 페리를 미리 예약하세요.'],
 ['박물관과 5번가','일정이 빡빡합니다. 가장 가고 싶은 박물관과 매장을 우선하고 크리스마스이브 영업시간을 확인하세요.'],
 ['크리스마스 동네 산책','야외 명소와 동네 산책 위주입니다. 실내 장소의 휴일 영업 여부를 확인하세요.'],
 ['소호와 귀국','쇼핑과 식사 후 짐을 찾아 오후 8시 59분 귀국 항공편을 위해 공항으로 이동하세요.']
];
const CHRISTMAS_KO_STOPS={
 'JFK arrival':['JFK 공항 도착','오후 2시 13분 JFK 공항 도착. 입국 심사, 수하물 찾기, 호텔 이동 시간을 넉넉히 잡으세요.'],
 'Hotel arrival & check-in':['호텔 도착 및 체크인','로열턴 호텔 체크인은 오후 3시부터 가능합니다.'],
 'Hotel / collect luggage':['호텔에서 짐 찾기','짐을 찾아 JFK 공항으로 이동하세요. 연휴 교통 혼잡을 고려해 여유 있게 출발하세요.'],
 'JFK return flight':['JFK 출발 귀국 항공편','귀국 항공편은 오후 8시 59분에 출발합니다.']
};
const CHRISTMAS_GROUPS=[
 ['Grand Central Terminal','Shake Shack at Grand Central','Magnolia Bakery at Grand Central','SUMMIT One Vanderbilt','Rockefeller Christmas Tree'],
 ['The Battery / ferry terminal','Statue City Cruises ferry','Statue of Liberty / Liberty Island','Charging Bull','Wall Street','Printemps New York','9/11 Memorial','Oculus','Century 21','Dover Street Market New York','Lysée','Peter Luger Steak House'],
 ['Blue Bottle Coffee at Hudson Yards','Chelsea Market','Museum of Modern Art (MoMA)','Louis Vuitton 57th Street','Tiffany & Co. The Landmark','The Plaza Hotel','Ralph Lauren Men’s Flagship','Ralph Lauren Women’s & Home','Ralph’s Coffee, Madison Avenue','Madison Avenue stroll','Guggenheim Museum','The Metropolitan Museum of Art','Whitney Museum of American Art'],
 ['Hudson Yards & Vessel','Little Island','DUMBO / Washington Street'],
 ['Black Seed Bagels','Apollo Bagels','Supreme','Aimé Leon Dore','Buck Mason Nolita','Lombardi’s Pizza','Stüssy','Prada Broadway Epicenter','SoHo free shopping','A Pasta Bar','RAKU SOHO','KITH Manhattan','LOS TACOS No.1']
];
function christmasTrip(){
 const source=revisedInitial.days.flatMap(day=>day.stops);
 const byName=new Map(source.map(stop=>[stop.name,stop]));
 const hotelStop=(name,time,note)=>({id:crypto.randomUUID(),name,time,lat:CHRISTMAS_HOTEL.lat,lon:CHRISTMAS_HOTEL.lon,address:CHRISTMAS_HOTEL.address,note,image:'',visited:false});
 const days=CHRISTMAS_GROUPS.map((names,i)=>({title:['Arrival & Midtown','Harbor & Lower Manhattan','Museums & Fifth Avenue','Christmas neighborhoods','SoHo & departure'][i],titleKo:CHRISTMAS_KO_DAYS[i][0],note:['JFK arrival at 2:13 PM. Allow time for bags and travel to the Royalton.','Ferry and downtown shops are scheduled before Christmas Day. Book the ferry in advance.','A full day: prioritize your favorite museums and shops; confirm Christmas Eve hours.','Outdoor sights and neighborhood walks; indoor holiday availability needs checking.','Shop and eat before collecting bags for your 8:59 PM flight.'][i],noteKo:CHRISTMAS_KO_DAYS[i][1],tips:[],tipsKo:[],stops:names.map(name=>{const stop=structuredClone(byName.get(name));stop.visited=false;stop.time='Flexible';stop.timeKo='시간 조정 가능';stop.note=(stop.note?stop.note+' ':'')+'Check holiday hours and reservations before visiting.';stop.noteKo=(stop.noteKo?stop.noteKo+' ':'')+'방문 전 휴일 영업시간과 예약 여부를 확인하세요.';return stop})}));
 days[0].stops.unshift(hotelStop('JFK arrival','14:13','Flight arrives at JFK at 2:13 PM. Allow time for immigration, bags, and travel.'));
 days[0].stops.splice(1,0,hotelStop('Hotel arrival & check-in','After JFK transfer','Royalton check-in starts at 3 PM.'));
 days[4].stops.push(hotelStop('Hotel / collect luggage','17:00','Collect bags and head to JFK. Allow extra time for holiday traffic.'));
 days[4].stops.push({id:crypto.randomUUID(),name:'JFK return flight',time:'20:59',lat:40.6413,lon:-73.7781,note:'Return flight departs at 8:59 PM.',image:'',visited:false});
 for(const day of days)for(const stop of day.stops){const translated=CHRISTMAS_KO_STOPS[stop.name];if(translated){stop.nameKo=translated[0];stop.noteKo=translated[1];if(stop.time==='After JFK transfer')stop.timeKo='JFK 공항에서 이동 후'}}
 return {id:crypto.randomUUID(),name:'New York · Christmas',nameKo:'뉴욕 · 크리스마스',start:'2026-12-22',end:'2026-12-26',hotel:{...CHRISTMAS_HOTEL,nameKo:'로열턴 뉴욕'},days,christmasRevision:3};
}
// Only confirmed published hours produce an open/closed label. Others stay unverified.
const VISIT_HOURS={
 'Hershey’s Chocolate World Times Square':{label:'10 AM–12 AM',source:'https://hersheystreats.com/chocolate-world-times-square/'},
 'Museum of Modern Art (MoMA)':{byDate:{'2026-12-24':'10:30 AM–3 PM','2026-12-25':null,'2026-12-26':'9:30 AM–7 PM','2026-12-31':'9:30 AM–7 PM','2027-01-01':'9:30 AM–8:30 PM'},label:'10:30 AM–5:30 PM',source:'https://www.moma.org/visit/'},
 'Whitney Museum of American Art':{byDate:{'2026-12-22':'10:30 AM–6 PM','2026-12-24':'10:30 AM–5 PM','2026-12-25':null,'2026-12-31':'10:30 AM–5 PM'},label:'10:30 AM–6 PM',source:'https://whitney.org/visit'},
 'The Metropolitan Museum of Art':{byDate:{'2026-12-23':null,'2026-12-25':null,'2027-01-01':null,'2027-01-02':'10 AM–9 PM'},label:'10 AM–5 PM',source:'https://www.metmuseum.org/plan-your-visit'},
 'Guggenheim Museum':{byDate:{'2026-12-24':'10:30 AM–4 PM','2026-12-25':null,'2026-12-26':'9:30 AM–6:30 PM'},label:'10:30 AM–5:30 PM',source:'https://www.guggenheim.org/plan-your-visit'},
 'Chelsea Market':{byDate:{'2026-12-25':null,'2026-12-31':'7 AM–10 PM','2027-01-01':'7 AM–10 PM'},label:'7 AM–10 PM',source:'https://www.chelseamarket.com/visit'},
 'Little Island':{label:'6 AM–9 PM',source:'https://littleisland.org/rules-faq/'},
 'Black Seed Bagels':{byDate:{'2026-12-24':'7 AM–2 PM','2026-12-25':null},label:'7 AM–4 PM',source:'https://www.blackseedbagels.com/nolita-bagel-coffee-shop/'},
 'KITH Manhattan':{label:'11 AM–9 PM',source:'https://kith.com/pages/kith-manhattan'},
 'Aimé Leon Dore':{label:'11 AM–7 PM',source:'https://www.aimeleondore.com/pages/store-new-york'},
 'Blue Bottle Coffee at Hudson Yards':{label:'7 AM–8 PM',source:'https://bluebottlecoffee.com/cafes/hudson-yards'},
 'Printemps New York':{label:'10 AM–7 PM',source:'https://us.printemps.com/visit/faqs'},
 'Statue City Cruises ferry':{byDate:{'2026-12-25':null},source:'https://statuecitycruises.com/plan-your-visit/schedule/'},
 'Statue of Liberty / Liberty Island':{byDate:{'2026-12-25':null},source:'https://statuecitycruises.com/plan-your-visit/schedule/'}
};
// Regular schedules are used only on non-holiday dates. Holiday hours require a dated source.
Object.assign(VISIT_HOURS,{
 'Grand Central Terminal':{label:'5:15 AM–2 AM',source:'https://grandcentralterminal.com/visit/'},
 'Shake Shack at Grand Central':{label:'7:30 AM–1 AM',source:'https://shakeshack.com/location/grand-central-terminal'},
 'Magnolia Bakery at Grand Central':{label:'8 AM–9 PM',source:'https://www.magnoliabakery.com/blogs/stores/grand-central-terminal'},
 'SUMMIT One Vanderbilt':{label:'8 AM–12 AM',source:'https://info.summitov.com/faq/What-are-SUMMIT-One-Vanderbilts-Hours-of-Operation/'},
 'Louis Vuitton 57th Street':{byDate:{'2026-12-25':null},label:'10 AM–9 PM',source:'https://us.louisvuitton.com/eng-us/point-of-sale/usa/louis-vuitton-new-york-5th-avenue'},
 'Ralph Lauren Men’s Flagship':{weekly:['12 PM–6 PM','10 AM–6 PM','10 AM–6 PM','10 AM–6 PM','10 AM–6 PM','10 AM–7 PM','10 AM–7 PM'],source:'https://www.ralphlauren.com/locations/US/New%2520York/820'},
 'Ralph Lauren Women’s & Home':{weekly:['12 PM–6 PM','10 AM–6 PM','10 AM–6 PM','11 AM–6 PM','10 AM–6 PM','10 AM–7 PM','10 AM–7 PM'],source:'https://www.ralphlauren.com/locations/US/New%20York/8088'},
 'Dover Street Market New York':{weekly:['12 PM–6 PM','11 AM–6 PM','11 AM–6 PM','11 AM–6 PM','11 AM–7 PM','11 AM–7 PM','11 AM–7 PM'],source:'https://newyork.doverstreetmarket.com/pages/locations'},
 'KITH Manhattan':{weekly:['11 AM–8 PM','11 AM–9 PM','11 AM–9 PM','11 AM–9 PM','11 AM–9 PM','11 AM–9 PM','11 AM–9 PM'],source:'https://kith.com/pages/kith-manhattan'},
 'Aimé Leon Dore':{weekly:['12 PM–7 PM','11 AM–7 PM','11 AM–7 PM','11 AM–7 PM','11 AM–7 PM','11 AM–7 PM','11 AM–7 PM'],source:'https://www.aimeleondore.com/pages/store-new-york'},
 'Black Seed Bagels':{byDate:{'2026-12-24':'7 AM–2 PM','2026-12-25':null},label:'7 AM–4 PM',source:'https://www.blackseedbagels.com/nolita-bagel-coffee-shop/'},
 'Printemps New York':{label:'10 AM–7 PM',source:'https://us.printemps.com/visit/faqs'},
 'Blue Bottle Coffee at Hudson Yards':{weekly:['7 AM–8 PM','7 AM–8 PM','7 AM–8 PM','7 AM–8 PM','7 AM–8 PM','7 AM–8 PM','8 AM–7 PM'],source:'https://bluebottlecoffee.com/cafes/hudson-yards'},
 'Buck Mason Nolita':{weekly:['11 AM–6 PM','11 AM–7 PM','11 AM–7 PM','11 AM–7 PM','11 AM–7 PM','11 AM–7 PM','10 AM–7 PM'],source:'https://www.buckmason.com/pages/buck-mason-new-york-nolita'},
 'Stüssy':{weekly:['12 PM–6 PM','11 AM–7 PM','11 AM–7 PM','11 AM–7 PM','11 AM–7 PM','11 AM–7 PM','11 AM–7 PM'],source:'https://www.stussy.com/blogs/chapters/stussy-new-york'},
 'Prada Broadway Epicenter':{weekly:['12 PM–6 PM','11 AM–7 PM','11 AM–7 PM','11 AM–7 PM','11 AM–7 PM','11 AM–7 PM','11 AM–7 PM'],source:'https://www.prada.com/ch/en/store-locator/united-states/prada_new_york_broadway/s306.html'},
 'Apollo Bagels':{label:'7 AM–5 PM',source:'https://apollobagels.com/locations'},
 'RAKU SOHO':{weekly:['11:30 AM–9:30 PM','5 PM–9:30 PM','12 PM–9:30 PM','12 PM–9:30 PM','12 PM–9:30 PM','12 PM–10 PM','11:30 AM–10 PM'],source:'https://www.rakunyc.com/'},
 'LOS TACOS No.1':{weekly:['11 AM–10 PM','11 AM–11 PM','11 AM–11 PM','11 AM–11 PM','11 AM–11 PM','11 AM–11 PM','11 AM–11 PM'],source:'https://www.lostacos1.com/location/noho/'},
 'Century 21':{weekly:['11 AM–9 PM','9 AM–9 PM','9 AM–9 PM','9 AM–9 PM','9 AM–9 PM','9 AM–9 PM','9 AM–9 PM'],byDate:{'2026-12-22':'9 AM–10 PM','2026-12-23':'9 AM–10 PM','2026-12-24':'9 AM–6 PM','2026-12-25':null,'2026-12-26':'9 AM–10 PM','2026-12-31':'9 AM–7 PM','2027-01-01':'10 AM–9 PM'},source:'https://c21stores.com/pages/contact'},
 'Lombardi’s Pizza':{weekly:['11:30 AM–10 PM','11:30 AM–10 PM','11:30 AM–10 PM','11:30 AM–10 PM','11:30 AM–10 PM','11:30 AM–12 AM','11:30 AM–12 AM'],source:'https://www.firstpizza.com/contact-us'},
 'Hudson Yards & Vessel':{weekly:['9 AM–7 PM','11 AM–7 PM','11 AM–7 PM','11 AM–8 PM','11 AM–8 PM','9 AM–8 PM','9 AM–8 PM'],byDate:{'2026-12-23':'11 AM–9 PM','2026-12-24':'11 AM–9 PM','2026-12-25':'11 AM–9 PM','2026-12-26':'11 AM–9 PM','2026-12-31':'11 AM–9 PM','2027-01-01':'11 AM–9 PM'},source:'https://www.vesselnyc.com/'},
  'Tiffany & Co. The Landmark':{weekly:['11 AM–8 PM','10 AM–9 PM','10 AM–9 PM','10 AM–9 PM','10 AM–6 PM','10 AM–8 PM','10 AM–8 PM'],source:'https://www.tiffany.com/stores/en/united-states/new-york-the-landmark-fifth-avenue-1'},
 'Supreme':{weekly:['12 PM–6 PM','11 AM–7 PM','11 AM–7 PM','11 AM–7 PM','11 AM–7 PM','11 AM–7 PM','11 AM–7 PM'],source:'https://supreme.com/stores?name=Supreme&store_id=4'},
 'Lysée':{weekly:['11 AM–7 PM','11 AM–6 PM','11 AM–6 PM','11 AM–6 PM','11 AM–6 PM','11 AM–8 PM','11 AM–8 PM'],source:'https://www.lyseenyc.com/faq'}
});
const HOLIDAY_DATES=new Set(['2026-12-24','2026-12-25','2026-12-31','2027-01-01']);
const koreanTime=value=>value.replace(/(\d{1,2})(?::(\d{2}))? (AM|PM)/g,(_,hour,minute,period)=>`${period==='AM'?'오전':'오후'} ${hour}시${minute?` ${minute}분`:''}`);
function stopHours(stop,visitDate,lang='en'){
 const ko=lang==='ko',info=VISIT_HOURS[stop.name];
 const unknown={kind:'unknown',text:ko?'영업시간 확인 필요':'Hours not confirmed',source:null};
 if(!info)return unknown;
 const hasSpecific=Object.prototype.hasOwnProperty.call(info.byDate||{},visitDate);
 if(hasSpecific&&info.byDate[visitDate]===null)return {kind:'closed',text:ko?'오늘 휴무':'Closed today',source:info.source};
 const weekday=new Date(visitDate+'T12:00:00').getDay();
 const hours=hasSpecific?info.byDate[visitDate]:info.weekly?.[weekday]??info.label;
 if(!hours)return {...unknown,source:info.source};
 if(HOLIDAY_DATES.has(visitDate)&&!hasSpecific)return {kind:'unknown',text:ko?`공휴일 영업 미확인 · 일반 ${koreanTime(hours)}`:`Holiday hours unconfirmed · usually ${hours}`,source:info.source};
 const [from,to]=hours.split('–');
 if(!to)return {kind:'unknown',text:ko?`영업시간 ${hours} · 확인 필요`:`Hours ${hours} · check schedule`,source:info.source};
 return {kind:'open',text:ko?`오늘 영업 ${koreanTime(from)}부터 ${koreanTime(to)}까지`:`Open today from ${from} to ${to}`,source:info.source};
}

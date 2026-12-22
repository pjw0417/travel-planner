// Five-day Christmas itinerary. Reuses every place from the original plan.
const CHRISTMAS_HOTEL={name:'Royalton New York',address:'44 W 44th St, New York, NY 10036',lat:40.7554,lon:-73.9828};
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
 const days=CHRISTMAS_GROUPS.map((names,i)=>({title:['Arrival & Midtown','Harbor & Lower Manhattan','Museums & Fifth Avenue','Christmas neighborhoods','SoHo & departure'][i],note:['JFK arrival at 2:13 PM. Allow time for bags and travel to the Royalton.','Ferry and downtown shops are scheduled before Christmas Day. Book the ferry in advance.','A full day: prioritize your favorite museums and shops; confirm Christmas Eve hours.','Outdoor sights and neighborhood walks; indoor holiday availability needs checking.','Shop and eat before collecting bags for your 8:59 PM flight.'][i],tips:[],stops:names.map(name=>{const stop=structuredClone(byName.get(name));stop.visited=false;stop.time='Flexible';stop.note=(stop.note?stop.note+' ':'')+'Check holiday hours and reservations before visiting.';return stop})}));
 days[0].stops.unshift(hotelStop('JFK arrival','14:13','Flight arrives at JFK at 2:13 PM. Allow time for immigration, bags, and travel.'));
 days[0].stops.splice(1,0,hotelStop('Hotel arrival & check-in','After JFK transfer','Royalton check-in starts at 3 PM.'));
 days[4].stops.push(hotelStop('Hotel / collect luggage','17:00','Collect bags and head to JFK. Allow extra time for holiday traffic.'));
 days[4].stops.push({id:crypto.randomUUID(),name:'JFK return flight',time:'20:59',lat:40.6413,lon:-73.7781,note:'Return flight departs at 8:59 PM.',image:'',visited:false});
 return {id:crypto.randomUUID(),name:'New York · Christmas',start:'2026-12-22',end:'2026-12-26',hotel:structuredClone(CHRISTMAS_HOTEL),days,christmasRevision:2};
}
// Only confirmed published hours produce an open/closed label. Others stay unverified.
const VISIT_HOURS={
 'Museum of Modern Art (MoMA)':{byDate:{'2026-12-24':'10:30 AM–3 PM','2026-12-25':null,'2026-12-26':'9:30 AM–7 PM','2026-12-31':'9:30 AM–7 PM','2027-01-01':'9:30 AM–8:30 PM'},label:'10:30 AM–5:30 PM',source:'https://www.moma.org/visit/'},
 'Whitney Museum of American Art':{byDate:{'2026-12-22':'10:30 AM–6 PM','2026-12-24':'10:30 AM–5 PM','2026-12-25':null,'2026-12-31':'10:30 AM–5 PM'},label:'10:30 AM–6 PM',source:'https://whitney.org/visit'},
 'The Metropolitan Museum of Art':{byDate:{'2026-12-23':null,'2026-12-25':null,'2027-01-01':null,'2027-01-02':'10 AM–9 PM'},label:'10 AM–5 PM',source:'https://www.metmuseum.org/plan-your-visit'},
 'Guggenheim Museum':{byDate:{'2026-12-24':'10:30 AM–4 PM','2026-12-25':null,'2026-12-26':'9:30 AM–6:30 PM'},source:'https://www.guggenheim.org/plan-your-visit'},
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
function stopHours(stop,visitDate){
 const info=VISIT_HOURS[stop.name];
 if(!info)return {label:'Hours unverified',status:'Check hours',source:null};
 const specific=info.byDate?.[visitDate];
 if(specific===null)return {label:'Closed on this date',status:'Closed',source:info.source};
 const label=specific||info.label;
 return {label:label||'Hours vary; check schedule',status:specific?'Published hours':label?'Regular hours; holiday unconfirmed':'Check hours',source:info.source};
}

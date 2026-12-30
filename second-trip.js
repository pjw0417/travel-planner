// December 31, 2026 – January 5, 2027. Existing trips remain in browser storage.
const secondSource=new Map(revisedInitial.days.flatMap(day=>day.stops).map(stop=>[stop.name,stop]));
const S=(name,time,note='',address='')=>{const p=structuredClone(secondSource.get(name));p.id=crypto.randomUUID();p.time=time;p.note=note||p.note;p.address=address||p.address;return p};
const N=(name,nameKo,time,lat,lon,note,noteKo,address='')=>R(name,nameKo,time,lat,lon,note,noteKo,address);
const D=(title,titleKo,note,noteKo,tips,tipsKo,stops)=>({title,titleKo,note,noteKo,tips,tipsKo,stops});
const secondTrip={revision:19,start:'2026-12-31',end:'2027-01-05',hotel:structuredClone(revisedInitial.hotel),days:[
D('Arrival & Times Square','도착과 타임스스퀘어','JFK arrival, hotel luggage drop, then the New Year’s Eve ball drop.','JFK 도착, 호텔에 짐을 맡긴 뒤 타임스스퀘어 볼 드롭 관람.',[
'Flight lands at JFK at 10:32 AM. Allow roughly 1.5–2 hours for arrival formalities and the trip to the hotel; timing is an estimate.',
'Leave all luggage at the hotel counter. Eat and use a restroom before entering the public viewing area.',
'NYC lists public viewer entrances at W 45th, 49th, 52nd, and 56th Streets from 6th or 8th Avenue, opening at 3 PM. Enter as early as practical; expect to remain until midnight.',
'Public viewing has no restrooms or reentry. Follow NYPD instructions and check the event rules before leaving the hotel.'
],[
'오전 10:32 JFK 도착. 입국 절차와 호텔 이동에 약 1.5~2시간을 예상하세요.',
'호텔 카운터에 짐을 맡기고 입장 전에 식사와 화장실을 마치세요.',
'뉴욕시 안내에 따르면 45·49·52·56번가의 6번 또는 8번 애비뉴 쪽 입구가 오후 3시에 열립니다. 가능한 일찍 입장하세요.',
'일반 관람구역에는 화장실과 재입장이 없습니다. 현장 경찰 지시와 행사 규정을 확인하세요.'
],[
{...N('JFK arrival','JFK 도착','10:32',40.6413,-73.7781,'Flight lands at JFK.','JFK 도착.'),travelMode:'transit'},
{...S('Hotel arrival & check-in','12:30–13:30','Leave luggage with the hotel counter; check-in may be later.'),travelMode:'transit'},
N('Times Square public ball-drop viewing','타임스스퀘어 일반 볼 드롭 관람','14:00–00:15',40.758,-73.9855,'Queue at an official entrance; public viewing opens at 3 PM. Stay for the midnight ball drop.','공식 입구에서 대기. 일반 관람구역은 오후 3시 개방, 자정 볼 드롭까지 머무르기.')
]),
D('Midtown to Sushiichi','미드타운에서 스시이치까지','A slower January 1 through Midtown, ending near the 7 PM dinner.','1월 1일은 미드타운을 여유롭게 둘러보고 오후 7시 저녁 식사 근처에서 마무리.',[
'Sleep in after the ball drop. Museum and store holiday hours may differ; confirm before booking.',
'Route: Joe’s Pizza Broadway for lunch → MoMA → Fifth Avenue → Ralph Lauren on Madison Avenue → Rockefeller → Sushiichi. Allow 20–25 minutes from Louis Vuitton to Ralph Lauren and leave a dinner travel buffer.',
'Sushiichi dinner is planned for 7 PM at 640 10th Ave.'
],[
'볼 드롭 다음 날이므로 늦게 시작하세요. 미술관과 매장 신정 영업시간을 확인하세요.',
'동선: 조스 피자 브로드웨이 점심 → MoMA → 5번가 → 매디슨 애비뉴 랄프 로렌 → 록펠러 → 스시이치. 이동 시간을 넉넉히 잡으세요.',
'오후 7시 스시이치 저녁 식사. 주소: 640 10th Ave.'
],[
N('Joe’s Pizza Broadway','조스 피자 브로드웨이','11:30–12:10',40.7547,-73.9876,'Priority lunch stop.','우선 방문할 점심 피자 가게.','1435 Broadway, New York, NY 10018'),
S('Museum of Modern Art (MoMA)','12:30–14:30','Main museum visit; confirm New Year’s Day hours.'),
S('Tiffany & Co. The Landmark','14:45–15:15','Browse if open on New Year’s Day.'),
S('Louis Vuitton 57th Street','15:20–15:50','Browse if open on New Year’s Day.'),
S('Ralph Lauren Men’s Flagship','16:15–16:45','Shop the Madison Avenue flagship; confirm New Year’s Day hours.'),
S('Ralph Lauren Women’s & Home','16:50–17:20','Shop the nearby women’s and home flagship; confirm holiday hours.'),
S('Rockefeller Christmas Tree','17:45–18:00','Photos on the way west.'),
N('Hershey’s Chocolate World Times Square','허쉬 초콜릿 월드 타임스스퀘어','18:05–18:30',40.7593,-73.9843,'Browse the chocolate shop after Rockefeller; confirm New Year’s Day hours and leave time to reach dinner.','록펠러 방문 후 초콜릿 매장을 둘러보세요. 신정 영업시간을 확인하고 저녁 식사 이동 시간을 남기세요.','20 Times Square, 701 7th Ave, New York, NY 10036'),
N('Sushiichi dinner','스시이치 저녁 식사','19:00',40.7616441,-73.9936575,'Planned dinner at 7 PM.','오후 7시 예정된 저녁 식사.','640 10th Ave, New York, NY 10036')
]),
D('Guggenheim & Lower Manhattan','구겐하임과 로어맨해튼','Guggenheim first, Financial District shopping, then a Statue of Liberty view and SeaGlass Carousel at The Battery.','구겐하임 방문 후 금융가 쇼핑, 배터리 파크에서 자유의 여신상 조망과 시글라스 회전목마.',[
'Start at the Guggenheim at its usual 10:30 AM opening; confirm January 2 hours and allow about 45–60 minutes to reach Lower Manhattan afterward.',
'Visit Century 21 before the 9/11 Memorial and Oculus. After shopping, walk south to The Battery for the Statue of Liberty view and SeaGlass Carousel, then head north again.',
'The Statue of Liberty is viewed from shore; there is no cruise or Liberty Island visit. Waterfront views may be affected by construction.',
'SeaGlass Carousel is planned within the stated Saturday 11 AM–6 PM hours; check its day-of operating status.'
],[
'구겐하임의 일반 개장 시간인 오전 10:30에 시작하세요. 1월 2일 운영 시간을 확인하고 로어맨해튼 이동에 45~60분을 잡으세요.',
'센추리 21 쇼핑 후 배터리 파크에서 자유의 여신상을 보고 시글라스 회전목마를 탄 뒤 9/11 메모리얼과 오큘러스로 이동합니다.',
'자유의 여신상은 육지에서 조망합니다. 크루즈나 리버티섬 방문은 없습니다. 공사로 전망이 달라질 수 있습니다.',
'시글라스 회전목마는 토요일 오전 11시~오후 6시 운영 시간 안에 계획했습니다. 당일 운영 여부를 확인하세요.'
],[
{...S('Guggenheim Museum','10:30–12:00','First stop of the day; confirm January 2 opening hours.'),travelMode:'transit'},
{...S('Charging Bull','13:00–13:15'),travelMode:'transit'},S('Wall Street','13:15–13:35'),S('Printemps New York','13:40–14:25'),
S('Century 21','14:35–15:45','Shopping before walking south to The Battery.'),
N('Statue of Liberty view from The Battery','배터리 파크 자유의 여신상 조망','16:05–16:20',40.70246,-74.01681,'View the statue across the harbor from the waterfront; no cruise or island visit. Check for construction blocking the view.','해안가에서 항구 건너 자유의 여신상을 보세요. 크루즈나 섬 방문은 없으며 공사로 시야가 가려질 수 있습니다.','The Battery waterfront, New York, NY 10004'),
N('SeaGlass Carousel','시글라스 회전목마','16:25–16:50',40.7036,-74.0161,'A short walk from the waterfront view; allow time to return north afterward.','해안 전망 지점에서 가까우며 이후 북쪽으로 다시 이동하세요.','17 State St, New York, NY 10004'),
S('9/11 Memorial','17:15–17:40'),S('Oculus','17:40–18:00')
]),
D('SoHo, Carlotto & holiday tree','소호, 카를로토와 크리스마스트리','A full SoHo shopping day, 6 PM dinner near Union Square, then the Washington Square Park tree after dark.','소호 쇼핑 후 유니언스퀘어 근처 오후 6시 저녁 식사, 밤에는 워싱턴 스퀘어 파크 트리.',[
'Keep most of the day free for shops. Work south from Nolita through Broadway, Mercer, Greene, and Wooster.',
'Leave SoHo by about 5:15 PM for Carlotto; allow around 25–35 minutes by subway or taxi, plus a buffer.',
'Carlotto dinner is planned for 6 PM at 100 E 19th St.',
'After dinner, head south to Washington Square Park for the lit tree; confirm it is still on display January 3.'
],[
'놀리타에서 소호의 브로드웨이, 머서, 그린, 우스터 거리로 남하하며 쇼핑 시간을 넉넉히 두세요.',
'오후 5:15쯤 소호에서 카를로토로 출발하고 이동 여유를 두세요.',
'오후 6시 카를로토 저녁 식사. 주소: 100 E 19th St.',
'저녁 식사 후 워싱턴 스퀘어 파크 트리를 보러 남쪽으로 이동하세요. 1월 3일 전시 여부를 확인하세요.'
],[
S('Black Seed Bagels','09:30–10:00','Optional breakfast if desired; Apollo is scheduled in Williamsburg.'),
S('Aimé Leon Dore','10:15–11:00','Browse Nolita; confirm any timed entry.'),S('Buck Mason Nolita','11:00–11:30'),
S('Supreme','11:35–12:05'),S('Lombardi’s Pizza','12:15–13:00','Lunch; flexible timing.'),
S('Prada Broadway Epicenter','13:10–13:45'),S('Stüssy','13:45–14:15'),S('KITH Manhattan','14:15–14:45'),
S('SoHo free shopping','14:45–17:10','Long open block across Mercer, Greene, Wooster, and Broadway. Include breaks as needed.'),
N('Carlotto dinner','카를로토 저녁 식사','18:00',40.7374367,-73.9876492,'Planned dinner at 6 PM.','오후 6시 예정된 저녁 식사.','100 E 19th St, New York, NY 10003'),
N('Washington Square Park Christmas Tree','워싱턴 스퀘어 파크 크리스마스트리','19:45–20:15',40.7314,-73.9972,'See the tree under the arch after dinner, if it is still on display.','저녁 식사 후 아치 아래 트리를 보세요. 1월 3일 전시 여부를 확인하세요.','Washington Square Park, New York, NY 10012')
]),
D('Brooklyn & SUMMIT','브루클린과 서밋','DUMBO and Williamsburg shopping, then the booked 8 PM SUMMIT visit.','덤보와 윌리엄스버그 쇼핑 후 오후 8시 예약된 서밋 방문.',[
'Take the subway or ferry to DUMBO. Walk Washington Street → waterfront → Brooklyn Bridge Park.',
'Travel from DUMBO to Williamsburg by ferry or subway; budget around 30–45 minutes including waits.',
'Use the afternoon for Williamsburg shops. Apollo Bagels at 133 N 7th St is a required stop; confirm Monday holiday hours.',
'SUMMIT One Vanderbilt is booked for 8 PM. Eat before leaving Williamsburg; allow about 45–60 minutes to reach Midtown and arrive before your entry time.'
],[
'지하철이나 페리로 덤보에 가서 워싱턴 스트리트 → 강변 → 브루클린 브리지 파크로 걸으세요.',
'덤보에서 윌리엄스버그까지 대기 포함 약 30~45분을 잡으세요.',
'오후는 윌리엄스버그 쇼핑에 사용하세요. N 7th St의 아폴로 베이글 방문.',
'서밋 원 밴더빌트 오후 8시 예약. 윌리엄스버그에서 저녁을 먹고 미드타운까지 45~60분 이동 시간을 잡으세요.'
],[
S('DUMBO / Washington Street','09:30–10:00','Manhattan Bridge photos.'),
N('DUMBO waterfront & Brooklyn Bridge Park','덤보 강변과 브루클린 브리지 파크','10:00–11:45',40.7024,-73.995,'Walk the waterfront and browse nearby shops.','강변을 걷고 주변 상점을 둘러보세요.'),
{...N('Apollo Bagels Williamsburg','아폴로 베이글 윌리엄스버그','12:30–13:00',40.7179,-73.958,'Priority bagel stop on N 7th Street after arriving from DUMBO.','덤보에서 이동한 뒤 N 7th Street의 우선 방문 베이글 가게.','133 N 7th St, Brooklyn, NY 11249'),travelMode:'transit'},
N('Williamsburg free shopping','윌리엄스버그 자유 쇼핑','13:00–18:30',40.7179,-73.9595,'Unhurried shopping around Bedford Avenue and N 6th–N 8th Streets; eat before leaving for SUMMIT.','베드퍼드 애비뉴와 N 6~8번가에서 쇼핑하고 서밋으로 가기 전에 저녁 식사.'),
{...S('SUMMIT One Vanderbilt','20:00–21:30','Booked entry at 8 PM. Travel from Williamsburg and arrive a little early.'),travelMode:'transit'}
]),
D('Easy departure day','여유로운 출발일','Stay near the hotel, collect luggage, then take the train via Jamaica to JFK.','호텔 근처에서 가볍게 시간을 보내고 짐을 찾아 자메이카역 경유 JFK로 이동.',[
'Check out and leave bags with the hotel. Keep the morning flexible; no cross-city sightseeing.',
'Collect bags before leaving for Penn Station. Take LIRR to Jamaica, then AirTrain to your JFK terminal.',
'JFK flight departs at 6:55 PM, but boarding and checked-bag deadlines are earlier. Aim to reach the terminal by about 2:55 PM; leave the hotel around 1 PM and check the day’s train schedules and your airline’s bag-drop cutoff.'
],[
'체크아웃 후 호텔에 짐을 맡기고 오전은 가볍게 보내세요.',
'짐을 찾은 뒤 펜역에서 LIRR로 자메이카역까지, 이어 에어트레인으로 JFK 터미널까지 이동하세요.',
'JFK 항공편은 오후 6:55 출발이지만 탑승과 위탁 수하물 마감은 더 이릅니다. 오후 2:55쯤 터미널 도착을 목표로 오후 1시쯤 호텔을 떠나세요. 열차 시간과 항공사 수하물 마감 시간을 확인하세요.'
],[
S('Hotel checkout / luggage storage','09:30','Check out and leave bags with the hotel counter.'),
S('Chelsea Market','10:00–11:30','Breakfast or early lunch and a relaxed browse before returning for luggage.'),
S('Hotel / collect luggage','12:00–13:00','Pick up all bags and walk to Penn Station by 1 PM.'),
{...N('Penn Station → Jamaica → JFK','펜역 → 자메이카역 → JFK','13:00–14:55',40.7506,-73.9935,'LIRR from Penn Station to Jamaica; transfer to JFK AirTrain. Allow for queues, waits, and the walk to bag drop.','펜역에서 LIRR로 자메이카역, JFK 에어트레인으로 환승. 줄과 대기, 수하물 카운터까지 이동 시간 포함.','Penn Station, New York, NY 10119'),travelMode:'transit'},
N('JFK flight departure','JFK 항공편 출발','18:55',40.6413,-73.7781,'Flight departs at 6:55 PM.','오후 6:55 항공편 출발.')
])
]};
// These are alternatives within the relevant neighborhood, not extra timed stops.
secondTrip.days[0].optionalStops=[
S('Whitney Museum of American Art','Optional · before Times Square','Choose one museum only if you reach the hotel early. Confirm December 31 hours, allow travel back to Midtown, and leave enough time to enter the ball-drop viewing area.'),
S('The Metropolitan Museum of Art','Optional · before Times Square','Upper East Side detour. A short visit would be possible only with an early hotel arrival; confirm holiday hours and allow travel to Times Square before viewing fills.')
];
secondTrip.days[1].optionalStops=[
S('The Metropolitan Museum of Art','Optional · Upper East Side detour','Allow several hours and leave enough time to reach the 7 PM dinner.')
];
secondTrip.days[3].optionalStops=[
S('RAKU SOHO','Optional · SoHo meal','Nearby udon option if you want to replace lunch or another meal.'),
S('A Pasta Bar','Optional · SoHo meal','Nearby pasta option; reserve if choosing it instead of another meal.'),
S('Dover Street Market New York','Optional · near Carlotto','Fashion stop on Lexington Avenue near the dinner area; check Sunday hours.')
];
secondTrip.days[4].optionalStops=[];
secondTrip.days[5].optionalStops=[
S('Whitney Museum of American Art','Optional · morning alternative','Requires a longer excursion; choose this instead of other browsing and leave promptly for luggage pickup.')
];

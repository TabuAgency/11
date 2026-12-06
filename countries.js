/* Страны по частям света. Код — международный (ISO), по нему же
   берутся названия на английском и грузинском. Русские названия — как в списке. */
const CONTINENTS = [
  ['europe', {ru:'Европа', en:'Europe', ka:'ევროპა'},
   'AT:Австрия,AL:Албания,AD:Андорра,BY:Беларусь,BE:Бельгия,BG:Болгария,BA:Босния и Герцеговина,VA:Ватикан,GB:Великобритания,HU:Венгрия,DE:Германия,GR:Греция,DK:Дания,IE:Ирландия,IS:Исландия,ES:Испания,IT:Италия,LV:Латвия,LT:Литва,LI:Лихтенштейн,LU:Люксембург,MT:Мальта,MD:Молдова,MC:Монако,NL:Нидерланды,NO:Норвегия,PL:Польша,PT:Португалия,RU:Россия,RO:Румыния,SM:Сан-Марино,MK:Северная Македония,RS:Сербия,SK:Словакия,SI:Словения,UA:Украина,FI:Финляндия,FR:Франция,HR:Хорватия,ME:Черногория,CZ:Чехия,CH:Швейцария,SE:Швеция,EE:Эстония'],
  ['asia', {ru:'Азия', en:'Asia', ka:'აზია'},
   'AZ:Азербайджан,AM:Армения,AF:Афганистан,BD:Бангладеш,BH:Бахрейн,BN:Бруней,BT:Бутан,TL:Восточный Тимор,VN:Вьетнам,GE:Грузия,IL:Израиль,IN:Индия,ID:Индонезия,JO:Иордания,IQ:Ирак,IR:Иран,YE:Йемен,KZ:Казахстан,KH:Камбоджа,QA:Катар,CY:Кипр,CN:Китай,KP:КНДР (Северная Корея),KW:Кувейт,KG:Кыргызстан,LA:Лаос,LB:Ливан,MY:Малайзия,MV:Мальдивы,MN:Монголия,MM:Мьянма,NP:Непал,AE:ОАЭ,OM:Оман,PK:Пакистан,PS:Палестина,KR:Южная Корея,SA:Саудовская Аравия,SG:Сингапур,SY:Сирия,TJ:Таджикистан,TH:Таиланд,TM:Туркменистан,TR:Турция,UZ:Узбекистан,PH:Филиппины,LK:Шри-Ланка,JP:Япония'],
  ['africa', {ru:'Африка', en:'Africa', ka:'აფრიკა'},
   'DZ:Алжир,AO:Ангола,BJ:Бенин,BW:Ботсвана,BF:Буркина-Фасо,BI:Бурунди,GA:Габон,GM:Гамбия,GH:Гана,GN:Гвинея,GW:Гвинея-Бисау,DJ:Джибути,EG:Египет,ZM:Замбия,ZW:Зимбабве,CV:Кабо-Верде,CM:Камерун,KE:Кения,KM:Коморы,CG:Республика Конго,CD:ДР Конго,CI:Кот-д’Ивуар,LS:Лесото,LR:Либерия,LY:Ливия,MU:Маврикий,MR:Мавритания,MG:Мадагаскар,MW:Малави,ML:Мали,MA:Марокко,MZ:Мозамбик,NA:Намибия,NE:Нигер,NG:Нигерия,RW:Руанда,ST:Сан-Томе и Принсипи,SC:Сейшельские Острова,SN:Сенегал,SO:Сомали,SD:Судан,SL:Сьерра-Леоне,TZ:Танзания,TG:Того,TN:Тунис,UG:Уганда,CF:ЦАР,TD:Чад,GQ:Экваториальная Гвинея,ER:Эритрея,SZ:Эсватини,ET:Эфиопия,ZA:ЮАР,SS:Южный Судан'],
  ['namerica', {ru:'Северная и Центральная Америка', en:'North & Central America', ka:'ჩრდილოეთი და ცენტრალური ამერიკა'},
   'AG:Антигуа и Барбуда,BS:Багамские Острова,BB:Барбадос,BZ:Белиз,HT:Гаити,GT:Гватемала,HN:Гондурас,GD:Гренада,DM:Доминика,DO:Доминиканская Республика,CA:Канада,CR:Коста-Рика,CU:Куба,MX:Мексика,NI:Никарагуа,PA:Панама,SV:Сальвадор,VC:Сент-Винсент и Гренадины,KN:Сент-Китс и Невис,LC:Сент-Люсия,US:США,TT:Тринидад и Тобаго,JM:Ямайка'],
  ['samerica', {ru:'Южная Америка', en:'South America', ka:'სამხრეთი ამერიკა'},
   'AR:Аргентина,BO:Боливия,BR:Бразилия,VE:Венесуэла,GY:Гайана,CO:Колумбия,PY:Парагвай,PE:Перу,SR:Суринам,UY:Уругвай,CL:Чили,EC:Эквадор'],
  ['oceania', {ru:'Австралия и Океания', en:'Australia & Oceania', ka:'ავსტრალია და ოკეანეთი'},
   'AU:Австралия,VU:Вануату,KI:Кирибати,MH:Маршалловы Острова,FM:Микронезия,NR:Науру,NZ:Новая Зеландия,PW:Палау,PG:Папуа — Новая Гвинея,WS:Самоа,SB:Соломоновы Острова,TO:Тонга,TV:Тувалу,FJ:Фиджи'],
].map(([id, name, list]) => ({id, name, countries: list.split(',').map(x => { const [code, ru] = x.split(':'); return {code, ru}; })}));

const COUNTRY_RU = Object.fromEntries(CONTINENTS.flatMap(c => c.countries.map(x => [x.code, x.ru])));
const DEFAULT_COUNTRY = 'DE';
const LEGAL_COUNTRIES = ['DE','AT','CH','NL','BE','GR','NZ'];
// крупные города — подставляются, когда админ добавляет страну (список городов потом можно менять в кабинете)
const DEFAULT_CITIES = {
  DE:['Берлин','Мюнхен','Гамбург','Франкфурт','Кёльн','Дюссельдорф','Штутгарт','Лейпциг','Дрезден','Ганновер','Нюрнберг','Бремен'],
  AT:['Вена','Зальцбург','Грац','Линц','Инсбрук'],
  CH:['Цюрих','Женева','Базель','Берн','Лозанна','Лугано'],
  NL:['Амстердам','Роттердам','Гаага','Утрехт','Эйндховен'],
  BE:['Брюссель','Антверпен','Гент','Брюгге','Льеж'],
  GR:['Афины','Салоники','Ираклион','Родос','Миконос'],
  NZ:['Окленд','Веллингтон','Крайстчерч','Куинстаун']
};
// города страны: список из кабинета, а если его ещё нет — города по умолчанию
function countryCities(code, siteCountries){
  const c = (siteCountries || []).find(x => x && x.code === code);
  return (c && Array.isArray(c.cities)) ? c.cities : (DEFAULT_CITIES[code] || []);
}   // где размещение анкет легально
const _dn = {};
const KA_FIX = { GE:'საქართველო' };
function countryName(code, lang){
  if (!code) return '';
  if (!lang || lang === 'ru') return COUNTRY_RU[code] || code;
  if (lang === 'ka' && KA_FIX[code]) return KA_FIX[code];
  try {
    // если в браузере нет грузинских названий — показываем английские, а не русские
    const loc = Intl.DisplayNames.supportedLocalesOf([lang]).length ? lang : 'en';
    _dn[loc] = _dn[loc] || new Intl.DisplayNames([loc], {type:'region'}); return _dn[loc].of(code) || COUNTRY_RU[code] || code; }
  catch(e){ return COUNTRY_RU[code] || code; }
}

/* Города и районы Грузии — подсказки при заполнении анкеты (можно вписать и свой вариант) */
const GE_PLACES = {
  'Тбилиси': ['Мтацминда','Сололаки','Старый Тбилиси','Абанотубани','Авлабари','Вакэ','Багеби','Сабуртало','Дигоми','Дидубе','Чугурети','Марджанишвили','Крцаниси','Ортачала','Исани','Самгори','Варкетили','Надзаладеви','Глдани','Цхнети','Окрокана'],
  'Батуми': ['Старый город','Новый бульвар','Руставели','Химшиашвили','Агмашенебели','Багратиони','Аэропорт','Джавахишвили','Тамар','Кахаберский','Махинджаури','Гонио'],
  'Кутаиси': ['Центр','Белый мост','Сапичхия','Автозаводская','Ниношвили'],
  'Рустави': ['Старый Рустави','Новый Рустави'],
  'Кобулети': ['Центр','Цихисдзири','Чакви'],
  'Гудаури': [], 'Бакуриани': [], 'Боржоми': [], 'Мцхета': [], 'Сигнахи': [], 'Телави': [], 'Гори': [], 'Зугдиди': [], 'Поти': [],
  'Анаклия': [], 'Уреки': [], 'Шекветили': [], 'Местиа': [], 'Ахалцихе': [], 'Ахалкалаки': [], 'Марнеули': [], 'Хашури': [], 'Озургети': [],
  'Самтредиа': [], 'Зестафони': [], 'Сенаки': [], 'Цхалтубо': [], 'Чиатура': [], 'Казбеги': []
};
/* datalist-ы для полей «Город» и «Район»: <input list="geCities"> и <input list="geDistricts"> */
/* extra — города и районы, которые уже вписаны в анкеты (новые попадают в подсказки автоматически):
   {cities: {город_маленькими: 'Город'}, dist: {город_маленькими: ['Район', ...]}} */
function placesFrom(profiles, country){
  const ex = {cities:{}, dist:{}};
  (profiles || []).forEach(p => {
    if ((p.country || 'GE') !== (country || 'GE')) return;
    const c = String(p.city || '').trim(), d = String(p.district || '').trim(); if (!c) return;
    const k = c.toLowerCase(); ex.cities[k] = ex.cities[k] || c;
    if (d){ const arr = ex.dist[k] = ex.dist[k] || []; if (!arr.some(x => x.toLowerCase() === d.toLowerCase())) arr.push(d); }
  });
  return ex;
}
function placeLists(country, city, extra){
  extra = extra || {cities:{}, dist:{}};
  const ck = String(city || '').trim().toLowerCase(), cities = {}, dist = {};
  if (country === 'GE') Object.keys(GE_PLACES).forEach(c => cities[c.toLowerCase()] = c);
  Object.entries(extra.cities || {}).forEach(([k, c]) => cities[k] = cities[k] || c);
  const key = Object.keys(GE_PLACES).find(c => c.toLowerCase() === ck);
  if (country === 'GE' && key) GE_PLACES[key].forEach(d => dist[d.toLowerCase()] = d);
  ((extra.dist || {})[ck] || []).forEach(d => dist[d.toLowerCase()] = dist[d.toLowerCase()] || d);
  const sort = o => Object.values(o).sort((a, b) => a.localeCompare(b, 'ru'));
  return {cities: sort(cities), districts: sort(dist)};
}
function placesDatalists(country, city, extra){
  const {cities, districts} = placeLists(country, city, extra);
  const opt = v => `<option value="${String(v).replace(/"/g,'&quot;')}"></option>`;
  return `<datalist id="geCities">${cities.map(opt).join('')}</datalist><datalist id="geDistricts">${districts.map(opt).join('')}</datalist>`;
}

/* Названия городов и районов на английском и грузинском */
const PLACE_TR = Object.fromEntries(`Тбилиси|Tbilisi|თბილისი;Батуми|Batumi|ბათუმი;Кутаиси|Kutaisi|ქუთაისი;Рустави|Rustavi|რუსთავი;Кобулети|Kobuleti|ქობულეთი;
Гудаури|Gudauri|გუდაური;Бакуриани|Bakuriani|ბაკურიანი;Боржоми|Borjomi|ბორჯომი;Мцхета|Mtskheta|მცხეთა;Сигнахи|Sighnaghi|სიღნაღი;Телави|Telavi|თელავი;
Гори|Gori|გორი;Зугдиди|Zugdidi|ზუგდიდი;Поти|Poti|ფოთი;Анаклия|Anaklia|ანაკლია;Уреки|Ureki|ურეკი;Шекветили|Shekvetili|შეკვეთილი;Местиа|Mestia|მესტია;
Ахалцихе|Akhaltsikhe|ახალციხე;Ахалкалаки|Akhalkalaki|ახალქალაქი;Марнеули|Marneuli|მარნეული;Хашури|Khashuri|ხაშური;Озургети|Ozurgeti|ოზურგეთი;
Самтредиа|Samtredia|სამტრედია;Зестафони|Zestaponi|ზესტაფონი;Сенаки|Senaki|სენაკი;Цхалтубо|Tskaltubo|წყალტუბო;Чиатура|Chiatura|ჭიათურა;Казбеги|Kazbegi|ყაზბეგი;
Мтацминда|Mtatsminda|მთაწმინდა;Сололаки|Sololaki|სოლოლაკი;Старый Тбилиси|Old Tbilisi|ძველი თბილისი;Абанотубани|Abanotubani|აბანოთუბანი;Авлабари|Avlabari|ავლაბარი;
Вакэ|Vake|ვაკე;Багеби|Bagebi|ბაგები;Сабуртало|Saburtalo|საბურთალო;Дигоми|Digomi|დიღომი;Дидубе|Didube|დიდუბე;Чугурети|Chughureti|ჩუღურეთი;
Марджанишвили|Marjanishvili|მარჯანიშვილი;Крцаниси|Krtsanisi|კრწანისი;Ортачала|Ortachala|ორთაჭალა;Исани|Isani|ისანი;Самгори|Samgori|სამგორი;
Варкетили|Varketili|ვარკეთილი;Надзаладеви|Nadzaladevi|ნაძალადევი;Глдани|Gldani|გლდანი;Цхнети|Tskhneti|წყნეთი;Окрокана|Okrokana|ოქროყანა;
Старый город|Old Town|ძველი ქალაქი;Новый бульвар|New Boulevard|ახალი ბულვარი;Руставели|Rustaveli|რუსთაველი;Химшиашвили|Khimshiashvili|ხიმშიაშვილი;
Агмашенебели|Aghmashenebeli|აღმაშენებელი;Багратиони|Bagrationi|ბაგრატიონი;Аэропорт|Airport|აეროპორტი;Джавахишвили|Javakhishvili|ჯავახიშვილი;Тамар|Tamar|თამარი;
Кахаберский|Kakhaberi|კახაბერი;Махинджаури|Makhinjauri|მახინჯაური;Гонио|Gonio|გონიო;Центр|Center|ცენტრი;Белый мост|White Bridge|თეთრი ხიდი;
Сапичхия|Sapichkhia|საფიჩხია;Автозаводская|Avtokarkhana|ავტოქარხანა;Ниношвили|Ninoshvili|ნინოშვილი;Старый Рустави|Old Rustavi|ძველი რუსთავი;
Новый Рустави|New Rustavi|ახალი რუსთავი;Цихисдзири|Tsikhisdziri|ციხისძირი;Чакви|Chakvi|ჩაქვი;Берлин|Berlin|ბერლინი;Мюнхен|Munich|მიუნხენი;Гамбург|Hamburg|ჰამბურგი;Франкфурт|Frankfurt|ფრანკფურტი;Кёльн|Cologne|კიოლნი;Кельн|Cologne|კიოლნი;Дюссельдорф|Düsseldorf|დიუსელდორფი;Штутгарт|Stuttgart|შტუტგარტი;Лейпциг|Leipzig|ლაიფციგი;Дрезден|Dresden|დრეზდენი;Ганновер|Hanover|ჰანოვერი;Нюрнберг|Nuremberg|ნიურნბერგი;Бремен|Bremen|ბრემენი;Вена|Vienna|ვენა;Зальцбург|Salzburg|ზალცბურგი;Грац|Graz|გრაცი;Линц|Linz|ლინცი;Инсбрук|Innsbruck|ინსბრუკი;Цюрих|Zurich|ციურიხი;Женева|Geneva|ჟენევა;Базель|Basel|ბაზელი;Берн|Bern|ბერნი;Лозанна|Lausanne|ლოზანა;Лугано|Lugano|ლუგანო;Амстердам|Amsterdam|ამსტერდამი;Роттердам|Rotterdam|როტერდამი;Гаага|The Hague|ჰააგა;Утрехт|Utrecht|უტრეხტი;Эйндховен|Eindhoven|ეინდჰოვენი;Брюссель|Brussels|ბრიუსელი;Антверпен|Antwerp|ანტვერპენი;Гент|Ghent|გენტი;Брюгге|Bruges|ბრიუგე;Льеж|Liège|ლიეჟი;Афины|Athens|ათენი;Салоники|Thessaloniki|სალონიკი;Ираклион|Heraklion|ჰერაკლიონი;Родос|Rhodes|როდოსი;Миконос|Mykonos|მიკონოსი;Окленд|Auckland|ოკლენდი;Веллингтон|Wellington|ველინგტონი;Крайстчерч|Christchurch|კრაისტჩერჩი;Куинстаун|Queenstown|ქუინსთაუნი`
  .split(';').map(x => { const [ru, en, ka] = x.trim().split('|'); return [ru.toLowerCase(), {ru, en, ka}]; }));
/* перевод города/района: известное название → на нужном языке, иначе как вписано */
function placeName(name, lang){
  const v = String(name || '').trim(), t = PLACE_TR[v.replace(/\s+/g,' ').toLowerCase()];
  return (t && t[lang]) || v;
}

/* Характеристики анкеты (для анкеты и детального поиска): код | RU | EN | KA */
const ATTRS = Object.fromEntries(Object.entries({
  nation: `ge|Грузинская|Georgian|ქართული;ru|Русская|Russian|რუსული;ua|Украинская|Ukrainian|უკრაინული;am|Армянская|Armenian|სომხური;az|Азербайджанская|Azerbaijani|აზერბაიჯანული;
kz|Казахская|Kazakh|ყაზახური;uz|Узбекская|Uzbek|უზბეკური;tr|Турецкая|Turkish|თურქული;eu|Европейская|European|ევროპული;as|Азиатская|Asian|აზიური;
la|Латиноамериканская|Latin American|ლათინოამერიკული;af|Африканская|African|აფრიკული;mx|Смешанная|Mixed|შერეული;ot|Другая|Other|სხვა`,
  hair: `bl|Блонд|Blonde|ქერა;lb|Русые|Light brown|ღია წაბლისფერი;br|Каштановые|Brown|წაბლისფერი;dk|Тёмные|Dark|მუქი;bk|Чёрные|Black|შავი;rd|Рыжие|Red|წითელი;cl|Цветные|Colored|ფერადი`,
  breast: `1|1|1|1;2|2|2|2;3|3|3|3;4|4|4|4;5|5|5|5;6|6+|6+|6+`
}).map(([k, v]) => [k, v.split(';').map(x => { const [code, ru, en, ka] = x.trim().split('|'); return {code, ru, en, ka}; })]));
const attrName = (k, code, lang) => { const a = (ATTRS[k] || []).find(x => x.code === code); return a ? (a[lang] || a.ru) : ''; };

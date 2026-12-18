/* APOCALYPSE - Front-end demo logic
   All data is stored in this browser with localStorage.
   This file mirrors the main C++ project rules; it does not connect to C++ or a server. */

const STORAGE_KEY = 'apocalypse_demo_state_v2';
const districtSeed = [
  { id: 1, name: 'Residential Area', population: 500, damage: 0, road: 'Open', building: 'Good' },
  { id: 2, name: 'Commercial Area', population: 250, damage: 0, road: 'Open', building: 'Good' },
  { id: 3, name: 'Industrial Area', population: 180, damage: 0, road: 'Open', building: 'Good' },
  { id: 4, name: 'Agricultural Area', population: 120, damage: 0, road: 'Open', building: 'Good' },
  { id: 5, name: 'Transportation Area', population: 90, damage: 0, road: 'Open', building: 'Good' },
  { id: 6, name: 'Public Services Area', population: 160, damage: 0, road: 'Open', building: 'Good' }
];
const facilitySeed = ['Hospital', 'Power Station', 'Water Station', 'Fire Station', 'Shelter'];
const teamSeed = [
  { id: 1, name: 'Rescue Team 1', specialty: 'General Rescue', available: true, districtId: null },
  { id: 2, name: 'Fire Team', specialty: 'Firefighting', available: true, districtId: null },
  { id: 3, name: 'Medical Team', specialty: 'Medical Support', available: true, districtId: null }
];
const resourceSeed = [
  { id: 1, name: 'Food', available: 500, consumed: 0, minimum: 50 },
  { id: 2, name: 'Water', available: 500, consumed: 0, minimum: 50 },
  { id: 3, name: 'Medical Kits', available: 100, consumed: 0, minimum: 10 },
  { id: 4, name: 'Fuel', available: 200, consumed: 0, minimum: 20 }
];

const translations = {
  en: {
    brandSub:'Emergency Control',workspace:'WORKSPACE',overview:'Overview',disasters:'Disasters',districts:'Districts',rescue:'Rescue & Missions',resources:'Resources',evacuation:'Evacuation',reports:'Reports',systemOnline:'System Demo Active',controlCenter:'EMERGENCY RESPONSE PLATFORM',controlTitle:'Disaster Control Center',liveDemo:'LIVE DEMO',overviewEyebrow:'SITUATION ROOM / 01',welcomeTitle:'Emergency overview',welcomeText:'Monitor incidents, coordinate response teams, and manage critical resources.',newIncident:'Register an incident',totalIncidents:'Total incidents',recordedIncidents:'Recorded in this session',affectedDistricts:'Affected districts',ofSixAreas:'Out of 6 operational areas',activeMissions:'Active missions',teamsInField:'Response teams in the field',availableResources:'Available resources',resourceUnits:'Total available units',recentIncidents:'Recent incidents',incidentSubtitle:'Latest registered emergency events',viewAll:'View all →',responseStatus:'Response status',responseSubtitle:'Rescue team availability',teams:'TEAMS',districtSnapshot:'District snapshot',districtSubtitle:'Damage level across the city',details:'Details →',activityLog:'Activity log',activitySubtitle:'Recent system actions',disasterEyebrow:'INCIDENT MANAGEMENT / 02',disasterTitle:'Disaster management',disasterIntro:'Register an earthquake, flood, or fire and calculate its estimated impact.',registerDisaster:'Register new incident',registerHint:'Complete the fields to add an incident to the system.',newRecord:'NEW RECORD',disasterType:'Disaster type',earthquake:'Earthquake',flood:'Flood',fire:'Fire',targetDistrict:'Target district',severity:'Severity',low:'Low',medium:'Medium',high:'High',critical:'Critical',addIncident:'＋ Add incident',incidentRegistry:'Incident registry',allIncidents:'All incidents recorded in this demo',districtEyebrow:'CITY MONITORING / 03',districtTitle:'Districts & infrastructure',districtIntro:'Track damage and population across six geographic areas, with critical facilities listed separately.',rescueEyebrow:'FIELD OPERATIONS / 04',rescueTitle:'Rescue teams & missions',rescueIntro:'Assign available teams to incidents and track mission progress.',createMission:'Create a mission',missionHint:'Choose an incident, team, and target district.',linkedIncident:'Linked incident',rescueTeam:'Rescue team',missionDistrict:'Target district',createMissionButton:'Create mission',teamRoster:'Team roster',teamRosterHint:'Current availability of response teams',missionBoard:'Mission board',missionBoardHint:'Complete or close active missions',resourceEyebrow:'SUPPLY & LOGISTICS / 05',resourceTitle:'Resource management',resourceIntro:'Monitor stock levels, add supplies, and record resource usage.',updateStock:'Update stock',stockHint:'Add new units or use existing supplies.',resource:'Resource',quantity:'Quantity',food:'Food',water:'Water',medicalKits:'Medical Kits',fuel:'Fuel',addStock:'＋ Add stock',useStock:'− Use stock',stockAlerts:'Stock alerts',stockAlertsHint:'Resources at or below minimum level',inventory:'Inventory overview',inventoryHint:'Available and consumed quantities',evacuationEyebrow:'CIVILIAN SAFETY / 06',evacuationTitle:'Evacuation management',evacuationIntro:'Move people from affected districts to a safe destination and check shelter capacity.',newEvacuation:'Create evacuation record',evacuationHint:'The system calculates completed or partial evacuation.',sourceDistrict:'Source district',destinationShelter:'Destination area',peopleCount:'People to evacuate',shelterCapacity:'Available shelter capacity',processEvacuation:'Process evacuation →',safetyFirst:'Safety comes first',safetyText:'Evacuation records show how many people were moved successfully and how many still need a safe place.',peopleMoved:'People moved',pendingPeople:'Still waiting',evacuationHistory:'Evacuation history',evacuationHistoryHint:'All evacuation records',reportsEyebrow:'SYSTEM INSIGHTS / 07',reportsTitle:'Reports & statistics',reportsIntro:'A live summary of incidents, district damage, resources, and evacuation.',resetDemo:'Reset demo data',damageReport:'District damage report',damageReportHint:'Current estimated damage percentages',disasterBreakdown:'Incident breakdown',breakdownHint:'Incidents by disaster type',frontendNote:'Front-end demonstration · Local browser data',incidents:'Incidents',district:'District',damage:'Damage',status:'Status',date:'Date',actions:'Actions',noIncidents:'No incidents registered yet.',noMissions:'No missions created yet.',noEvacuations:'No evacuation records yet.',noAlerts:'All resources are above their minimum levels.',id:'ID',location:'Location',type:'Type',team:'Team',mission:'Mission',specialty:'Specialty',available:'Available',busy:'Busy',active:'Active',completed:'Completed',failed:'Failed',partial:'Partial',population:'Population',roadStatus:'Road status',buildingStatus:'Building status',open:'Open',good:'Good',lowRisk:'Low',mediumRisk:'Medium',highRisk:'High',criticalRisk:'Critical',addSuccess:'Incident registered successfully.',missionSuccess:'Mission created successfully.',resourceAdded:'Stock added successfully.',resourceUsed:'Resource usage recorded.',notEnough:'Not enough stock available.',evacSuccess:'Evacuation completed successfully.',evacPartial:'Partial evacuation: shelter capacity reached.',evacFailed:'Evacuation could not be completed.',teamUnavailable:'No available team matches this mission.',selectIncident:'Register an incident first.',resetConfirm:'Reset all demo data and start over?',resetDone:'Demo data has been reset.',finish:'Complete',fail:'Fail',noTeam:'No team',used:'Used',remaining:'Remaining',units:'units',minimum:'Minimum',consumed:'Consumed',people:'people',noDamage:'No damage',rescueType:'Response type',missionType:'Mission type',residential:'Residential Area',commercial:'Commercial Area',industrial:'Industrial Area',agricultural:'Agricultural Area',transportation:'Transportation Area',publicServices:'Public Services Area',facilitiesTitle:'Critical facilities',facilitiesHint:'Important services located inside the geographic areas',hospital:'Hospital',power:'Power Station',waterStation:'Water Station',fireStation:'Fire Station',shelter:'Shelter',earthquakeType:'Earthquake',floodType:'Flood',fireType:'Fire',foodResource:'Food',waterResource:'Water',medicalResource:'Medical Kits',fuelResource:'Fuel',evacuationId:'Evacuation',evacuated:'Evacuated',requested:'Requested'
  },
  ar: {
    brandSub:'مركز الطوارئ',workspace:'القائمة الرئيسية',overview:'نظرة عامة',disasters:'الكوارث',districts:'المناطق',rescue:'الإنقاذ والمهام',resources:'الموارد',evacuation:'الإخلاء',reports:'التقارير',systemOnline:'النظام التجريبي يعمل',controlCenter:'منصة الاستجابة للطوارئ',controlTitle:'مركز إدارة الكوارث',liveDemo:'عرض تجريبي مباشر',overviewEyebrow:'غرفة العمليات / 01',welcomeTitle:'نظرة عامة على الطوارئ',welcomeText:'تابعي الكوارث، ونسّقي فرق الاستجابة، وأديري الموارد المهمة.',newIncident:'تسجيل كارثة',totalIncidents:'إجمالي الكوارث',recordedIncidents:'المسجلة في هذه الجلسة',affectedDistricts:'المناطق المتضررة',ofSixAreas:'من إجمالي 6 مناطق',activeMissions:'المهام النشطة',teamsInField:'فرق الاستجابة في الميدان',availableResources:'الموارد المتاحة',resourceUnits:'إجمالي الوحدات المتاحة',recentIncidents:'أحدث الكوارث',incidentSubtitle:'آخر الأحداث المسجلة',viewAll:'عرض الكل ←',responseStatus:'حالة الاستجابة',responseSubtitle:'مدى توافر فرق الإنقاذ',teams:'الفرق',districtSnapshot:'ملخص المناطق',districtSubtitle:'مستوى الضرر في المدينة',details:'التفاصيل ←',activityLog:'سجل النشاط',activitySubtitle:'آخر عمليات النظام',disasterEyebrow:'إدارة الحوادث / 02',disasterTitle:'إدارة الكوارث',disasterIntro:'سجّلي زلزالًا أو فيضانًا أو حريقًا واحسبي مستوى الضرر التقديري.',registerDisaster:'تسجيل كارثة جديدة',registerHint:'املئي البيانات لإضافة كارثة إلى النظام.',newRecord:'سجل جديد',disasterType:'نوع الكارثة',earthquake:'زلزال',flood:'فيضان',fire:'حريق',targetDistrict:'المنطقة المستهدفة',severity:'درجة الخطورة',low:'منخفضة',medium:'متوسطة',high:'عالية',critical:'حرجة',addIncident:'＋ تسجيل الكارثة',incidentRegistry:'سجل الكوارث',allIncidents:'كل الكوارث المسجلة في النظام التجريبي',districtEyebrow:'مراقبة المدينة / 03',districtTitle:'المناطق والبنية التحتية',districtIntro:'تابعي الضرر وعدد السكان في ست مناطق جغرافية، مع عرض المنشآت الحيوية بشكل منفصل.',rescueEyebrow:'العمليات الميدانية / 04',rescueTitle:'فرق الإنقاذ والمهام',rescueIntro:'وزّعي الفرق المتاحة على الكوارث وتابعي حالة المهام.',createMission:'إنشاء مهمة',missionHint:'اختاري الكارثة والفريق والمنطقة المستهدفة.',linkedIncident:'الكارثة المرتبطة',rescueTeam:'فريق الإنقاذ',missionDistrict:'المنطقة المستهدفة',createMissionButton:'إنشاء المهمة',teamRoster:'قائمة الفرق',teamRosterHint:'حالة توافر فرق الاستجابة',missionBoard:'لوحة المهام',missionBoardHint:'إنهاء المهام النشطة أو إغلاقها',resourceEyebrow:'الإمداد واللوجستيات / 05',resourceTitle:'إدارة الموارد',resourceIntro:'تابعي المخزون وأضيفي الإمدادات وسجّلي الكميات المستخدمة.',updateStock:'تحديث المخزون',stockHint:'أضيفي كميات جديدة أو استخدمي الموارد الموجودة.',resource:'المورد',quantity:'الكمية',food:'طعام',water:'مياه',medicalKits:'حقائب طبية',fuel:'وقود',addStock:'＋ إضافة للمخزون',useStock:'− استخدام كمية',stockAlerts:'تنبيهات المخزون',stockAlertsHint:'الموارد التي وصلت للحد الأدنى أو أقل',inventory:'نظرة عامة على المخزون',inventoryHint:'الكميات المتاحة والمستخدمة',evacuationEyebrow:'سلامة السكان / 06',evacuationTitle:'إدارة الإخلاء',evacuationIntro:'انقلي السكان من المناطق المتضررة إلى مكان آمن وتحققي من سعة المأوى.',newEvacuation:'تسجيل عملية إخلاء',evacuationHint:'يحسب النظام الإخلاء الكامل أو الجزئي.',sourceDistrict:'المنطقة المصدر',destinationShelter:'منطقة الوصول الآمنة',peopleCount:'عدد الأشخاص المطلوب إخلاؤهم',shelterCapacity:'السعة المتاحة في المأوى',processEvacuation:'تنفيذ الإخلاء ←',safetyFirst:'سلامة السكان أولًا',safetyText:'توضح سجلات الإخلاء عدد الأشخاص الذين تم نقلهم بنجاح وعدد الأشخاص الذين ما زالوا بحاجة إلى مكان آمن.',peopleMoved:'الأشخاص الذين تم نقلهم',pendingPeople:'الأشخاص المتبقون',evacuationHistory:'سجل عمليات الإخلاء',evacuationHistoryHint:'كل عمليات الإخلاء المسجلة',reportsEyebrow:'إحصائيات النظام / 07',reportsTitle:'التقارير والإحصائيات',reportsIntro:'ملخص مباشر للكوارث وأضرار المناطق والموارد وعمليات الإخلاء.',resetDemo:'إعادة ضبط البيانات',damageReport:'تقرير أضرار المناطق',damageReportHint:'نسب الضرر التقديرية الحالية',disasterBreakdown:'توزيع الكوارث',breakdownHint:'الكوارث حسب النوع',frontendNote:'واجهة أمامية تجريبية · البيانات محفوظة محليًا',incidents:'الكوارث',district:'المنطقة',damage:'الضرر',status:'الحالة',date:'التاريخ',actions:'الإجراءات',noIncidents:'لا توجد كوارث مسجلة حتى الآن.',noMissions:'لم يتم إنشاء مهام حتى الآن.',noEvacuations:'لا توجد عمليات إخلاء مسجلة.',noAlerts:'كل الموارد أعلى من الحد الأدنى.',id:'الرقم',location:'الموقع',type:'النوع',team:'الفريق',mission:'المهمة',specialty:'التخصص',available:'متاح',busy:'مشغول',active:'نشطة',completed:'مكتملة',failed:'فشلت',partial:'جزئية',population:'عدد السكان',roadStatus:'حالة الطريق',buildingStatus:'حالة المباني',open:'مفتوح',good:'جيدة',lowRisk:'منخفض',mediumRisk:'متوسط',highRisk:'مرتفع',criticalRisk:'حرج',addSuccess:'تم تسجيل الكارثة بنجاح.',missionSuccess:'تم إنشاء المهمة بنجاح.',resourceAdded:'تمت إضافة المخزون بنجاح.',resourceUsed:'تم تسجيل استخدام المورد.',notEnough:'الكمية المتاحة من المورد غير كافية.',evacSuccess:'تم الإخلاء بنجاح.',evacPartial:'إخلاء جزئي: تم الوصول إلى سعة المأوى.',evacFailed:'تعذر تنفيذ الإخلاء.',teamUnavailable:'لا يوجد فريق متاح يناسب هذه المهمة.',selectIncident:'سجّلي كارثة أولًا.',resetConfirm:'هل تريدين إعادة ضبط كل البيانات التجريبية؟',resetDone:'تمت إعادة ضبط البيانات التجريبية.',finish:'إنهاء',fail:'إنهاء بالفشل',noTeam:'لا يوجد فريق',used:'المستخدم',remaining:'المتبقي',units:'وحدة',minimum:'الحد الأدنى',consumed:'المستهلك',people:'شخص',noDamage:'لا يوجد ضرر',rescueType:'نوع الاستجابة',missionType:'نوع المهمة',residential:'المنطقة السكنية',commercial:'المنطقة التجارية',industrial:'المنطقة الصناعية',agricultural:'المنطقة الزراعية',transportation:'منطقة النقل والمواصلات',publicServices:'منطقة الخدمات العامة',facilitiesTitle:'المنشآت الحيوية',facilitiesHint:'الخدمات المهمة الموجودة داخل المناطق الجغرافية',hospital:'المستشفى',power:'محطة الكهرباء',waterStation:'محطة المياه',fireStation:'محطة الإطفاء',shelter:'المأوى',earthquakeType:'زلزال',floodType:'فيضان',fireType:'حريق',foodResource:'طعام',waterResource:'مياه',medicalResource:'حقائب طبية',fuelResource:'وقود',evacuationId:'عملية إخلاء',evacuated:'تم إخلاء',requested:'المطلوب'
  }
};

function freshState() {
  return { districts: districtSeed.map(x => ({...x})), facilities: facilitySeed.map(name => ({name})), teams: teamSeed.map(x => ({...x})), resources: resourceSeed.map(x => ({...x})), disasters: [], missions: [], evacuations: [], activity: [] };
}
function loadState() {
  try { const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)); if (saved && saved.districts && saved.teams && saved.resources) return saved; } catch (error) { console.warn('Could not load demo data', error); }
  return freshState();
}
let state = loadState();
if (!state.facilities) state.facilities = facilitySeed.map(name => ({name}));
let language = localStorage.getItem('apocalypse_language') || 'en';
let toastTimer;
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));
const t = (key) => translations[language][key] || translations.en[key] || key;
const districtNames = { 'Residential Area':'residential', 'Commercial Area':'commercial', 'Industrial Area':'industrial', 'Agricultural Area':'agricultural', 'Transportation Area':'transportation', 'Public Services Area':'publicServices' };
const typeNames = { Earthquake:'earthquakeType', Flood:'floodType', Fire:'fireType' };
const resourceNames = { Food:'foodResource', Water:'waterResource', 'Medical Kits':'medicalResource', Fuel:'fuelResource' };
const severityNames = { Low:'low', Medium:'medium', High:'high', Critical:'critical' };

function saveState() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
function escapeHTML(value) { return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char])); }
function showToast(message) { const toast = $('#toast'); toast.textContent = message; toast.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2800); }
function addActivity(message) { state.activity.unshift({ message, time: new Date().toLocaleString(language === 'ar' ? 'ar-EG' : 'en-US') }); state.activity = state.activity.slice(0, 8); }
function getDistrict(id) { return state.districts.find(item => item.id === Number(id)); }
function labelDistrict(name) { return t(districtNames[name] || name); }
function labelType(type) { return t(typeNames[type] || type); }
function labelResource(name) { return t(resourceNames[name] || name); }
function severityPoints(severity) { return ({Low:10, Medium:25, High:50, Critical:75})[severity] || 10; }
function calculateDamage(type, severity) { const multiplier = ({Earthquake:1.5, Fire:1.2, Flood:1.1})[type] || 1; return severityPoints(severity) * multiplier; }
function dangerLevel(damage) { if (damage < 25) return 'Low'; if (damage < 50) return 'Medium'; if (damage < 75) return 'High'; return 'Critical'; }
function pill(status) { const key = String(status).toLowerCase(); return `<span class="pill ${escapeHTML(key)}">${escapeHTML(t(key) || status)}</span>`; }
function empty(message) { return `<div class="empty-state">${escapeHTML(message)}</div>`; }
function formatDate(value) { return new Date(value).toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US', {month:'short', day:'numeric', year:'numeric'}); }
function optionsForDistricts(select, includeAll = false) {
  const current = select.value;
  select.innerHTML = (includeAll ? `<option value="">${language === 'ar' ? 'كل المناطق' : 'All districts'}</option>` : '') + state.districts.map(d => `<option value="${d.id}">${escapeHTML(labelDistrict(d.name))}</option>`).join('');
  if (current && state.districts.some(d => d.id === Number(current))) select.value = current;
}
function refreshSelects() {
  ['#disasterDistrict','#missionDistrict','#sourceDistrict','#destinationShelter'].forEach(selector => optionsForDistricts($(selector)));
  const disasterSelect = $('#missionDisaster');
  const oldDisaster = disasterSelect.value;
  disasterSelect.innerHTML = state.disasters.length ? state.disasters.map(d => `<option value="${d.id}">#${d.id} · ${labelType(d.type)} — ${labelDistrict(getDistrict(d.districtId)?.name || '')}</option>`).join('') : `<option value="">${t('selectIncident')}</option>`;
  if (oldDisaster) disasterSelect.value = oldDisaster;
  const teamSelect = $('#missionTeam');
  const oldTeam = teamSelect.value;
  const freeTeams = state.teams.filter(team => team.available);
  teamSelect.innerHTML = freeTeams.length ? freeTeams.map(team => `<option value="${team.id}">${escapeHTML(team.name)} — ${escapeHTML(team.specialty)}</option>`).join('') : `<option value="">${t('teamUnavailable')}</option>`;
  if (oldTeam && freeTeams.some(team => team.id === Number(oldTeam))) teamSelect.value = oldTeam;
}
function applyLanguage() {
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  $$('[data-i18n]').forEach(element => { const key = element.dataset.i18n; if (translations[language][key]) element.textContent = translations[language][key]; });
  $('#languageLabel').textContent = language === 'en' ? 'العربية' : 'English';
  $('#languageToggle').setAttribute('aria-label', language === 'en' ? 'Switch to Arabic' : 'Switch to English');
  refreshSelects();
  renderAll();
}
function navigate(page) {
  $$('.page').forEach(section => section.classList.toggle('active', section.id === `page-${page}`));
  $$('.nav-link').forEach(button => button.classList.toggle('active', button.dataset.page === page));
  $('#sidebar').classList.remove('open');
  window.scrollTo({top:0, behavior:'smooth'});
}

function renderOverview() {
  const affected = state.districts.filter(d => d.damage > 0).length;
  const activeMissions = state.missions.filter(m => m.status === 'Active').length;
  $('#metricIncidents').textContent = state.disasters.length;
  $('#metricDistricts').textContent = affected;
  $('#metricMissions').textContent = activeMissions;
  $('#metricResources').textContent = state.resources.reduce((sum, item) => sum + item.available, 0).toLocaleString();
  $('#disasterNavCount').textContent = state.disasters.length;
  $('#recentIncidents').innerHTML = state.disasters.length ? `<table><thead><tr><th>${t('incidents')}</th><th>${t('district')}</th><th>${t('severity')}</th><th>${t('damage')}</th></tr></thead><tbody>${state.disasters.slice(-5).reverse().map(d => `<tr><td><span class="type-mark">${d.type === 'Fire' ? '♨' : d.type === 'Flood' ? '≈' : '⌁'}</span><strong>${labelType(d.type)}</strong></td><td>${labelDistrict(getDistrict(d.districtId)?.name || '')}</td><td>${pill(d.severity)}</td><td>${d.damage.toFixed(1)}%</td></tr>`).join('')}</tbody></table>` : empty(t('noIncidents'));
  $('#teamOverview').innerHTML = state.teams.map(team => `<div class="team-line"><div class="team-avatar">${team.name.split(' ').map(x=>x[0]).slice(0,2).join('')}</div><div class="team-info"><strong>${escapeHTML(team.name)}</strong><small>${escapeHTML(team.specialty)}</small></div>${pill(team.available ? 'Available' : 'Busy')}</div>`).join('');
  $('#districtSnapshot').innerHTML = state.districts.map(d => `<div><div class="district-line-top"><span>${labelDistrict(d.name)}</span><strong>${d.damage.toFixed(1)}%</strong></div><div class="progress-track"><div class="progress-fill ${d.damage >= 50 ? 'danger' : d.damage >= 25 ? 'warning' : ''}" style="width:${Math.min(100,d.damage)}%"></div></div></div>`).join('');
  $('#activityLog').innerHTML = state.activity.length ? state.activity.slice(0,5).map(item => `<div class="activity-item"><i class="activity-bullet"></i><div>${escapeHTML(item.message)}<small>${escapeHTML(item.time)}</small></div></div>`).join('') : empty(language === 'ar' ? 'لا توجد أنشطة بعد.' : 'No activity recorded yet.');
}
function renderDisasters() {
  $('#incidentCount').textContent = state.disasters.length;
  $('#disasterTable').innerHTML = state.disasters.length ? `<table><thead><tr><th>${t('id')}</th><th>${t('type')}</th><th>${t('district')}</th><th>${t('severity')}</th><th>${t('damage')}</th><th>${t('date')}</th></tr></thead><tbody>${state.disasters.map(d => `<tr><td>#${d.id}</td><td><strong>${labelType(d.type)}</strong></td><td>${labelDistrict(getDistrict(d.districtId)?.name || '')}</td><td>${pill(d.severity)}</td><td>${d.damage.toFixed(1)}%</td><td>${formatDate(d.date)}</td></tr>`).join('')}</tbody></table>` : empty(t('noIncidents'));
}
function renderDistricts() {
  const symbols = ['⌂','✚','ϟ','≈','♨','⌂'];
  $('#districtCards').innerHTML = state.districts.map((d,index) => `<article class="district-card"><div class="district-card-top"><span class="district-symbol">${symbols[index]}</span>${pill(dangerLevel(d.damage))}</div><h3>${labelDistrict(d.name)}</h3><p>${language === 'ar' ? 'معرّف المنطقة' : 'District ID'}: #${d.id}</p><div class="district-data"><span>${t('damage')}</span><strong>${d.damage.toFixed(1)}%</strong></div><div class="progress-track"><div class="progress-fill ${d.damage >= 50 ? 'danger' : d.damage >= 25 ? 'warning' : ''}" style="width:${Math.min(100,d.damage)}%"></div></div><div class="district-status"><span>${t('population')}: <strong>${d.population}</strong></span><span>${t('roadStatus')}: ${t(d.road.toLowerCase()) || d.road}</span></div><div class="district-status"><span>${t('buildingStatus')}: ${t(d.building.toLowerCase()) || d.building}</span><strong>${d.damage === 0 ? t('noDamage') : `${d.damage.toFixed(1)}%`}</strong></div></article>`).join('');
  $('#facilityCards').innerHTML = facilitySeed.map((name,index) => `<article class="facility-card"><span class="facility-symbol">${['✚','ϟ','≈','♨','⌂'][index]}</span><strong>${t(({Hospital:'hospital','Power Station':'power','Water Station':'waterStation','Fire Station':'fireStation',Shelter:'shelter'})[name])}</strong><small>${language === 'ar' ? 'منشأة حيوية' : 'Critical facility'}</small></article>`).join('');
}
function renderRescue() {
  $('#teamRoster').innerHTML = state.teams.map(team => `<div class="team-line"><div class="team-avatar">${team.id}</div><div class="team-info"><strong>${escapeHTML(team.name)}</strong><small>${escapeHTML(team.specialty)}${team.districtId ? ` · ${labelDistrict(getDistrict(team.districtId)?.name || '')}` : ''}</small></div>${pill(team.available ? 'Available' : 'Busy')}</div>`).join('');
  $('#missionCount').textContent = state.missions.length;
  $('#missionTable').innerHTML = state.missions.length ? `<table><thead><tr><th>${t('id')}</th><th>${t('missionType')}</th><th>${t('district')}</th><th>${t('team')}</th><th>${t('status')}</th><th>${t('actions')}</th></tr></thead><tbody>${state.missions.map(m => `<tr><td>#${m.id}</td><td><strong>${escapeHTML(m.type)}</strong></td><td>${labelDistrict(getDistrict(m.districtId)?.name || '')}</td><td>${escapeHTML(state.teams.find(x=>x.id===m.teamId)?.name || t('noTeam'))}</td><td>${pill(m.status)}</td><td>${m.status === 'Active' ? `<button class="action-button" data-mission-action="complete" data-id="${m.id}">${t('finish')}</button><button class="action-button danger" data-mission-action="fail" data-id="${m.id}">${t('fail')}</button>` : '—'}</td></tr>`).join('')}</tbody></table>` : empty(t('noMissions'));
}
function renderResources() {
  const total = state.resources.reduce((sum, item) => sum + item.available, 0);
  $('#resourceSummary').innerHTML = state.resources.map(item => `<div class="resource-mini"><span>${labelResource(item.name)}</span><strong>${item.available.toLocaleString()}</strong><small>${t('minimum')}: ${item.minimum} ${t('units')}</small></div>`).join('');
  $('#stockAlerts').innerHTML = state.resources.map(item => item.available <= item.minimum ? `<div class="alert-item">⚠ ${labelResource(item.name)} — ${language === 'ar' ? 'المتاح' : 'Available'}: ${item.available} ${t('units')} (${t('minimum')}: ${item.minimum})</div>` : `<div class="alert-item safe">✓ ${labelResource(item.name)} — ${language === 'ar' ? 'المخزون آمن' : 'Stock level is healthy'}</div>`).join('') || empty(t('noAlerts'));
  $('#resourceTable').innerHTML = `<table><thead><tr><th>${t('resource')}</th><th>${t('remaining')}</th><th>${t('consumed')}</th><th>${t('minimum')}</th><th>${t('status')}</th></tr></thead><tbody>${state.resources.map(item => `<tr><td><strong>${labelResource(item.name)}</strong></td><td>${item.available}</td><td>${item.consumed}</td><td>${item.minimum}</td><td>${pill(item.available <= item.minimum ? 'Critical' : 'Available')}</td></tr>`).join('')}</tbody></table>`;
}
function renderEvacuation() {
  const moved = state.evacuations.reduce((sum,item) => sum + item.evacuated, 0);
  const waiting = state.evacuations.reduce((sum,item) => sum + Math.max(0,item.requested-item.evacuated), 0);
  $('#peopleMoved').textContent = moved.toLocaleString();
  $('#peopleWaiting').textContent = waiting.toLocaleString();
  $('#evacuationTable').innerHTML = state.evacuations.length ? `<table><thead><tr><th>${t('id')}</th><th>${t('sourceDistrict')}</th><th>${t('destinationShelter')}</th><th>${t('evacuated')}</th><th>${t('requested')}</th><th>${t('status')}</th></tr></thead><tbody>${state.evacuations.map(item => `<tr><td>#${item.id}</td><td>${labelDistrict(getDistrict(item.sourceId)?.name || '')}</td><td>${labelDistrict(getDistrict(item.destinationId)?.name || '')}</td><td>${item.evacuated}</td><td>${item.requested}</td><td>${pill(item.status)}</td></tr>`).join('')}</tbody></table>` : empty(t('noEvacuations'));
}
function renderReports() {
  const totalDamage = state.districts.reduce((sum,d)=>sum+d.damage,0);
  const moved = state.evacuations.reduce((sum,item)=>sum+item.evacuated,0);
  const active = state.missions.filter(m=>m.status==='Active').length;
  $('#reportMetrics').innerHTML = `<article class="metric-card"><div class="metric-top">${t('incidents')}</div><strong>${state.disasters.length}</strong><small>${t('recordedIncidents')}</small></article><article class="metric-card"><div class="metric-top">${t('activeMissions')}</div><strong>${active}</strong><small>${t('teamsInField')}</small></article><article class="metric-card"><div class="metric-top">${t('damage')}</div><strong>${totalDamage.toFixed(1)}%</strong><small>${language==='ar'?'مجموع نسب الضرر بالمناطق':'Sum of district damage percentages'}</small></article><article class="metric-card"><div class="metric-top">${t('peopleMoved')}</div><strong>${moved}</strong><small>${t('people')}</small></article>`;
  $('#damageReport').innerHTML = state.districts.map(d => `<div class="bar-list-row"><div class="district-line-top"><span>${labelDistrict(d.name)}</span><strong>${d.damage.toFixed(1)}%</strong></div><div class="progress-track"><div class="progress-fill ${d.damage>=50?'danger':d.damage>=25?'warning':''}" style="width:${Math.min(100,d.damage)}%"></div></div></div>`).join('');
  $('#disasterBreakdown').innerHTML = ['Earthquake','Flood','Fire'].map(type => { const count=state.disasters.filter(d=>d.type===type).length; const pct=state.disasters.length ? count/state.disasters.length*100 : 0; return `<div class="bar-list-row"><div class="district-line-top"><span>${labelType(type)}</span><strong>${count}</strong></div><div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div></div>`; }).join('');
}
function renderAll() { renderOverview(); renderDisasters(); renderDistricts(); renderRescue(); renderResources(); renderEvacuation(); renderReports(); refreshSelects(); }

$('#sideNav').addEventListener('click', event => { const button = event.target.closest('[data-page]'); if (button) navigate(button.dataset.page); });
document.addEventListener('click', event => { const go = event.target.closest('[data-go]'); if (go) navigate(go.dataset.go); });
$('#menuToggle').addEventListener('click', () => $('#sidebar').classList.toggle('open'));
$('#languageToggle').addEventListener('click', () => { language = language === 'en' ? 'ar' : 'en'; localStorage.setItem('apocalypse_language', language); applyLanguage(); });

$('#disasterForm').addEventListener('submit', event => {
  event.preventDefault();
  const type = $('#disasterType').value;
  const districtId = Number($('#disasterDistrict').value);
  const severity = $('#disasterSeverity').value;
  const district = getDistrict(districtId);
  if (!district) return;
  const damage = calculateDamage(type, severity);
  district.damage = Math.min(100, district.damage + damage);
  if (severity === 'High' || severity === 'Critical') district.building = 'Damaged';
  if (type === 'Flood' && severity !== 'Low') district.road = 'Affected';
  const id = state.disasters.length ? Math.max(...state.disasters.map(d=>d.id))+1 : 1;
  state.disasters.push({id,type,districtId,severity,damage,date:new Date().toISOString()});
  addActivity(`${labelType(type)} ${language==='ar'?'في':'in'} ${labelDistrict(district.name)} · ${damage.toFixed(1)}%`);
  saveState(); renderAll(); event.target.reset(); showToast(t('addSuccess'));
});

$('#missionForm').addEventListener('submit', event => {
  event.preventDefault();
  const disasterId = Number($('#missionDisaster').value);
  const teamId = Number($('#missionTeam').value);
  const districtId = Number($('#missionDistrict').value);
  const disaster = state.disasters.find(d=>d.id===disasterId);
  const team = state.teams.find(x=>x.id===teamId);
  if (!disaster) return showToast(t('selectIncident'));
  if (!team || !team.available) return showToast(t('teamUnavailable'));
  const missionType = disaster.type === 'Fire' ? 'Firefighting' : disaster.type === 'Earthquake' ? 'Search & Rescue' : 'Flood Rescue';
  const id = state.missions.length ? Math.max(...state.missions.map(m=>m.id))+1 : 1;
  state.missions.push({id,disasterId,teamId,districtId,type:missionType,status:'Active'});
  team.available = false; team.districtId = districtId;
  addActivity(`${language==='ar'?'تم إنشاء مهمة':'Mission created'} #${id} · ${team.name}`);
  saveState(); renderAll(); showToast(t('missionSuccess'));
});

$('#missionTable').addEventListener('click', event => {
  const button = event.target.closest('[data-mission-action]');
  if (!button) return;
  const mission = state.missions.find(m=>m.id===Number(button.dataset.id));
  if (!mission || mission.status !== 'Active') return;
  const team = state.teams.find(x=>x.id===mission.teamId);
  if (button.dataset.missionAction === 'complete') {
    mission.status = 'Completed';
    const district = getDistrict(mission.districtId);
    if (district) district.damage = Math.max(0, district.damage - 10);
  } else mission.status = 'Failed';
  if (team) { team.available = true; team.districtId = null; }
  addActivity(`${language==='ar'?'تم تحديث حالة المهمة':'Mission status updated'} #${mission.id} · ${mission.status}`);
  saveState(); renderAll();
});

$('#resourceForm').addEventListener('submit', event => {
  event.preventDefault();
  const resource = state.resources.find(item=>item.name===$('#resourceName').value);
  const amount = Number($('#resourceQuantity').value);
  if (!resource || !Number.isInteger(amount) || amount <= 0) return;
  resource.available += amount;
  addActivity(`${language==='ar'?'إضافة':'Added'} ${amount} · ${labelResource(resource.name)}`);
  saveState(); renderAll(); showToast(t('resourceAdded'));
});
$('#useResource').addEventListener('click', () => {
  const resource = state.resources.find(item=>item.name===$('#resourceName').value);
  const amount = Number($('#resourceQuantity').value);
  if (!resource || !Number.isInteger(amount) || amount <= 0) return;
  if (resource.available < amount) return showToast(t('notEnough'));
  resource.available -= amount; resource.consumed += amount;
  addActivity(`${language==='ar'?'استخدام':'Used'} ${amount} · ${labelResource(resource.name)}`);
  saveState(); renderAll(); showToast(t('resourceUsed'));
});

$('#evacuationForm').addEventListener('submit', event => {
  event.preventDefault();
  const sourceId=Number($('#sourceDistrict').value), destinationId=Number($('#destinationShelter').value);
  const requested=Number($('#peopleCount').value), capacity=Number($('#shelterCapacity').value);
  if (!Number.isInteger(requested) || !Number.isInteger(capacity) || requested<=0 || capacity<=0) return showToast(t('evacFailed'));
  const evacuated=Math.min(requested,capacity);
  const status=evacuated===requested?'Completed':evacuated>0?'Partial':'Failed';
  const id=state.evacuations.length?Math.max(...state.evacuations.map(x=>x.id))+1:1;
  state.evacuations.push({id,sourceId,destinationId,requested,capacity,evacuated,status,date:new Date().toISOString()});
  addActivity(`${language==='ar'?'إخلاء':'Evacuation'} · ${evacuated}/${requested} ${t('people')}`);
  saveState(); renderAll();
  showToast(status==='Completed'?t('evacSuccess'):status==='Partial'?t('evacPartial'):t('evacFailed'));
});

$('#resetDemo').addEventListener('click', () => {
  if (!window.confirm(t('resetConfirm'))) return;
  state=freshState(); saveState(); renderAll(); showToast(t('resetDone'));
});

applyLanguage();

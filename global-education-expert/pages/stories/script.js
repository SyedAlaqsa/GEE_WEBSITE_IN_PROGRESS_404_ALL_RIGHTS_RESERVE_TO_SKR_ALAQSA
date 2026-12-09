import { escapeHtml, initEnhancements, initSiteShell } from '../../shared/site-shell.js';

const TESTIMONIALS = [
  {
    id: 'story-samad',
    name: 'Md. Abdus Samad',
    origin: 'Bangladesh',
    destId: 'europe',
    destLabel: 'Europe (Erasmus Mundus)',
    uni: 'Three Partner European Universities',
    program: 'Software Engineers For Green Deal (SE4GD)',
    level: "Postgraduate (Master's)",
    intake: 'Erasmus Mundus Scholar',
    metric: 'Erasmus Mundus Joint Master Scholarship Secured',
    quote:
      'Global Education Expert made my dream of studying at three prestigious European universities a reality. Their support in securing the Erasmus Mundus scholarship for Software Engineers For Green Deal was invaluable.',
    img: 'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256247/gee/testimonials/md-abdus-samad.png',
  },
  {
    id: 'story-kawsar',
    name: 'Mohammed Kawsar',
    origin: 'Bangladesh',
    destId: 'usa',
    destLabel: 'United States',
    uni: 'Duquesne University (Palumbo-Donahue School of Business)',
    program: 'MS in Analytics & Information Management',
    level: "Postgraduate (Master's)",
    intake: 'Verified Alumni',
    metric: 'Admitted to Duquesne University Business School (USA)',
    quote:
      'The team at Global Education Expert was instrumental in my successful admission to Duquesne University. Their personalized approach and in-depth knowledge made the process stress-free.',
    img: 'https://res.cloudinary.com/dlocn6rzb/image/upload/c_crop,x_17,y_24,w_172,h_172/r_max/w_420,h_420,c_scale/v1794988593/gee/success-stories/story-33.png',
  },
  {
    id: 'story-sadat',
    name: 'Syed Nazmus Sadat',
    origin: 'Bangladesh',
    destId: 'uk',
    destLabel: 'United Kingdom',
    uni: 'Edinburgh Napier University',
    program: 'MSc in Computing',
    level: "Postgraduate (Master's)",
    intake: 'Verified Alumni',
    metric: 'Enrolled in MSc Computing at Edinburgh Napier (UK)',
    quote:
      'Global Education Expert played a crucial role in helping me gain admission to one of the UK’s leading universities. Their tailored guidance ensured my successful enrollment in MSc Computing at Edinburgh Napier University.',
    img: 'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256249/gee/testimonials/syed-nazmus-sadat.png',
  },
  {
    id: 'story-syful',
    name: 'Syful Islam',
    origin: 'Bangladesh',
    destId: 'europe',
    destLabel: 'Europe (Germany)',
    uni: 'Berlin School of Business and Innovation (BSBI)',
    program: 'Masters in Business Administration (MBA)',
    level: "Postgraduate (Master's)",
    intake: 'Verified Alumni',
    metric: 'MBA Admission & Relocation to Berlin, Germany',
    quote:
      'The team at Global Education Expert was exceptional in helping me navigate the complex application process. I am now pursuing my MBA at BSBI in Berlin, all thanks to their expert advice and dedication.',
    img: 'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256248/gee/testimonials/syful-islam.png',
  },
  {
    id: 'story-fabiha',
    name: 'Fabiha Bushra',
    origin: 'Bangladesh',
    destId: 'global',
    destLabel: 'Rest of the World (Russia)',
    uni: 'Rostov State Medical University',
    program: 'MBBS (General Medicine)',
    level: "Undergraduate (Bachelor's)",
    intake: 'Verified Alumni',
    metric: 'Full Admission & Visa Support for Medical Study Abroad',
    quote:
      'Global Education Expert is a company which helps foreign students to get admission in universities abroad. They are extremely helpful and informative. They guided & supported me for my education in Russia.',
    img: 'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256246/gee/testimonials/fabiha-bushra.jpg',
  },
];

// [id, name, program, university, country, region, scholarship, cloudinaryVersion]
const RAW_GALLERY = [
  [1, 'Writban Alim Gohon', 'MSc in Computer Science', 'University of Glasgow', 'UK', 'uk', '', 'v1794988560'],
  [2, 'Ramim Haque', 'Certificate in Business', 'SEGi University & Colleges', 'Malaysia', 'malaysia', '20% Scholarship', 'v1794988561'],
  [3, 'Anika Sultana', 'American Degree Transfer Program', 'INTI International University', 'Malaysia', 'malaysia', '20% Scholarship', 'v1794988562'],
  [4, 'Diprajit Das', 'Bachelors of Business Management', 'Trent University', 'Canada', 'canada', '', 'v1794988563'],
  [5, 'Pragga Das', 'MS in Marketing Analytics', 'Pace University', 'USA', 'usa', '25% Scholarship', 'v1794988564'],
  [6, 'Nusrat Jahan', 'BBA – Business Analytics', 'Western Michigan University', 'USA', 'usa', '', 'v1794988565'],
  [7, 'Maxine Hypatia Meera', 'Bachelors in Psychology', 'The University of Southern Mississippi', 'USA', 'usa', '100% Scholarship', 'v1794988566'],
  [8, 'Ali Raiyan Surman', 'Bachelors in Computer Science', 'RMIT University', 'Australia', 'australia', '20% Scholarship', 'v1794988567'],
  [9, 'Jyoto Barua', 'Bachelors in Accounting', 'University of Tasmania', 'Australia', 'australia', '15% Scholarship', 'v1794988567'],
  [10, 'Md. Iftekharul Islam', 'Bachelor of Accounting', 'Swinburne University of Technology', 'Australia', 'australia', '', 'v1794988568'],
  [11, 'Syful Islam', 'Masters in Business Administration', 'Berlin School of Business and Innovation (BSBI)', 'Germany', 'europe', '', 'v1794988570'],
  [12, 'Asef Sajjad Abir', 'MS in Industrial & Manufacturing Engineering', 'North Dakota State University (NDSU)', 'USA', 'usa', '100% Scholarship', 'v1794988570'],
  [13, 'Jarin Bushra', 'Masters in Cybersecurity', 'Asia Pacific University of Technology & Innovation (APU)', 'Malaysia', 'malaysia', '', 'v1794988571'],
  [14, 'Tanjila Akhter', 'Bachelors in Computer Science', 'SEGi University & Colleges', 'Malaysia', 'malaysia', '30% Scholarship', 'v1794988572'],
  [15, 'Md. Abdus Samad', 'Software Engineers For Green Deal (SE4GD)', 'Erasmus Mundus Consortium', 'Italy / Europe', 'europe', '100% Scholarship', 'v1794988573'],
  [16, 'Mohammed Hossain Toha', 'Foundation – ICT', 'Murdoch University', 'Australia', 'australia', '25% Scholarship', 'v1794988574'],
  [17, 'Ashfaq Ahmed', 'MSc in Engineering Management', 'Central Michigan University (CMU)', 'USA', 'usa', '', 'v1794988576'],
  [18, 'Jakob Schriebel', 'MSc in Behavioural Economics', 'City, University of London', 'UK', 'uk', '', 'v1794988577'],
  [19, 'Waziha Zarin Subah', 'Bachelor of Business Administration (BBA)', "Taylor's University", 'Malaysia', 'malaysia', '', 'v1794988578'],
  [20, 'Mohammad Talha', 'BSc in Computer Science', 'SEGi University & Colleges', 'Malaysia', 'malaysia', '20% Scholarship', 'v1794988579'],
  [21, 'Jabur Bin Quassar', 'Foundation Program', 'Sunway University', 'Malaysia', 'malaysia', '', 'v1794988580'],
  [22, 'Mohammed Tahin', 'Foundation Program', 'Sunway University', 'Malaysia', 'malaysia', '', 'v1794988581'],
  [23, 'Araf Rahman', 'BSc in Computer Science', 'Duquesne University', 'USA', 'usa', '45% Scholarship', 'v1794988582'],
  [24, 'Ragib Alam', 'Master of Laws (LLM)', 'SOAS, University of London', 'UK', 'uk', '', 'v1794988583'],
  [25, 'Omar Faruque Chowdhury', 'BSc in Biochemistry', 'SUNY Oswego', 'USA', 'usa', '25% Scholarship', 'v1794988585'],
  [26, 'Sujana Islam', 'BSc in Computer Science', 'University of Manitoba', 'Canada', 'canada', '', 'v1794988586'],
  [27, 'Abrar Shahriar Rafi', 'BSc in Computer Science', 'Illinois Institute of Technology', 'USA', 'usa', '100% Scholarship', 'v1794988587'],
  [28, 'Faiyaz Khandaker', 'Foundation – ICT', 'Murdoch University', 'Australia', 'australia', '25% Scholarship', 'v1794988588'],
  [29, 'Mashiur Rahman Wazid', 'Foundation – ICT', 'Murdoch University', 'Australia', 'australia', '25% Scholarship', 'v1794988589'],
  [30, 'Raisa Sultana', 'Masters in Architecture', 'University of Tasmania', 'Australia', 'australia', '', 'v1794988590'],
  [31, 'Faris Afsan Alam', 'Foundation – Business', 'RMIT University', 'Australia', 'australia', '20% Scholarship', 'v1794988590'],
  [32, 'Ahrar Hossain', 'BSc in Computer Science', 'RMIT University', 'Australia', 'australia', '20% Scholarship + 1 Year Paid Co-op', 'v1794988591'],
  [33, 'Mohammed Kawsar', 'MS in Analytics & Information Management', 'Duquesne University', 'USA', 'usa', '', 'v1794988593'],
  [34, 'Mohammad Kawsar Hasan Bhuyan', 'Bachelor of I.T. Systems & Project Management', 'Britts Imperial University College', 'UAE', 'global', '50% Scholarship', 'v1794988594'],
  [35, 'Umme Habiba', 'BSc in Mechanical Engineering', 'University of South Florida', 'USA', 'usa', '40% Scholarship', 'v1794988595'],
  [36, 'Ayman Sajjad Akash', 'MSc in Industrial Engineering', 'Youngstown State University', 'USA', 'usa', '', 'v1794988596'],
  [37, 'Syed Muhammed Saqif', 'BSc in Computer Science', 'University of Waterloo', 'Canada', 'canada', '', 'v1793256350'],
  [38, 'Nurrun Nessa Nuri', 'MBA in Business Analytics', 'Midwestern State University (MSU)', 'USA', 'usa', '33% Scholarship', 'v1793256351'],
  [39, 'Sanjana Chowdhury', 'MSc in Economics', 'University of Essex', 'UK', 'uk', '£5,000 Scholarship', 'v1793256352'],
  [40, 'Safat Al Fahim', 'BSc in Industrial Engineering', 'Jacobs University', 'Germany', 'europe', '80% Scholarship', 'v1793256353'],
  [41, 'Shaheen Ahmed', 'BSc Engineering', 'SUNY Oswego', 'USA', 'usa', '86% Scholarship', 'v1793256354'],
  [42, 'Ayman Mobashir Nabil', 'BSc Engineering', 'Swinburne University of Technology', 'Australia', 'australia', '75% Scholarship', 'v1793256354'],
  [43, 'Ahnaf Hossain', 'BSc Engineering', 'Swinburne University of Technology', 'Australia', 'australia', '50% Scholarship', 'v1793256355'],
  [44, 'Sapthak Mohajon Turjya', 'Engineering', 'KIIT University', 'India', 'global', '100% Scholarship', 'v1793256356'],
  [45, 'Sumaya Mahajabin', 'BSc in Electrical Engineering', 'Minnesota State University, Mankato', 'USA', 'usa', '', 'v1793256357'],
  [46, 'Priontu Chowdhury', 'BSc in Electrical & Computer Engineering', 'Jacobs University', 'Germany', 'europe', '80% Scholarship', 'v1793256358'],
  [47, 'Fabiha Bushra', 'MBBS (General Medicine)', 'Rostov State Medical University', 'Russia', 'global', '100% Scholarship', 'v1793256359'],
  [48, 'Sakhina Khan Pathan', 'MBBS (General Medicine)', 'Rostov State Medical University', 'Russia', 'global', '100% Scholarship', 'v1793256360'],
  [49, 'Suraiya Khanam Niven', 'MBBS (General Medicine)', 'Rostov State Medical University', 'Russia', 'global', '100% Scholarship', 'v1793256361'],
  [50, 'Md. Abu Talha', 'MBBS (General Medicine)', 'Rostov State Medical University', 'Russia', 'global', '100% Scholarship', 'v1793256361'],
  [51, 'Alina Boiko', 'Intensive ELC', 'David Game College', 'UK', 'uk', '', 'v1793256362'],
  [52, 'Safwan Mahbub', 'Bachelor of Business Administration (BBA)', 'Capilano University', 'Canada', 'canada', '', 'v1793256363'],
  [53, 'Monjo Thoya', 'Foundation – Engineering', 'David Game College', 'UK', 'uk', '', 'v1793256364'],
  [54, 'Andalib Chowdhury', 'Intensive Law', 'David Game College', 'UK', 'uk', '', 'v1793256365'],
  [55, 'Syed Nazmus Sadat', 'MSc in Computing', 'Edinburgh Napier University', 'UK (Scotland)', 'uk', '', 'v1793256366'],
  [56, 'Sadaf Dilshad', 'BSc in Management Information Systems (MIS)', 'Rowan University', 'USA', 'usa', '33% Scholarship', 'v1793256367'],
  [57, 'Sazzad Mahmud Ekram', 'BSc in Electrical & Electronic Engineering (EEE)', 'Tiangong University', 'China', 'global', '100% Scholarship', 'v1793256368'],
  [58, 'Abrar Shahriyar Raiyan', 'Advanced College Diploma in Computer Engineering Technology', 'Seneca Polytechnic', 'Canada', 'canada', '', 'v1793256369'],
  [59, 'Ahanaf Rafid', 'BSc in Computer Engineering', 'Southern New Hampshire University (SNHU)', 'USA', 'usa', '', 'v1793256370'],
  [60, 'Anika Bushra Khan', 'BA in Labour Studies', 'University of Manitoba', 'Canada', 'canada', '', 'v1793256371'],
  [61, 'Shoumik Dey', 'BSc in Mechanical Engineering', 'The University of Sydney', 'Australia', 'australia', '', 'v1793256371'],
  [62, 'Yalid Husain', 'Foundation in Business', 'David Game College', 'UK', 'uk', '', 'v1794987803'],
  [63, 'Nishat Tasnim', 'BSc Chemical Engineering', 'RMIT University', 'Australia', 'australia', '20% Scholarship', 'v1794987805'],
  [64, 'Nazmul Islam Nahid', 'Bachelors of Business Management', 'University of Wolverhampton', 'UK', 'uk', '20% Scholarship', 'v1794987806'],
  [65, 'Nazifa Sultana', 'BA Business Management', 'UOW Malaysia', 'Malaysia', 'malaysia', '', 'v1794987807'],
  [66, 'Musabbir Ahmed Ramim', 'Bachelors of Mechanical Engineering', 'Swinburne University of Technology', 'Australia', 'australia', '30% Scholarship', 'v1794987808'],
  [67, 'Muntasir Pasha', 'BSc Mechatronics', 'Sunway University', 'Malaysia', 'malaysia', '40% Scholarship', 'v1794987809'],
  [68, 'Muhammed Minhaz', 'Bachelor of Information Technology (IT)', 'Murdoch University', 'Australia', 'australia', '20% Scholarship', 'v1794987810'],
  [69, 'Mohammed Hasan', 'Diploma + Bachelors in IT', 'University of Wollongong Australia', 'Australia', 'australia', '20% Scholarship', 'v1794987811'],
  [70, 'Mohammed Abdullah', 'Bachelor of Information Systems', 'UOW Malaysia', 'Malaysia', 'malaysia', '', 'v1794987812'],
  [71, 'Miftahul Jannat Ashra', 'Bachelor of Nursing', 'UOW Malaysia', 'Malaysia', 'malaysia', '25% Scholarship', 'v1794987814'],
  [72, 'MD Rahatuzzaman Risat', 'Bachelor of International Business', 'SEGi University & Colleges', 'Malaysia', 'malaysia', '20% Scholarship', 'v1794987815'],
  [73, 'Urmee Helal', 'Masters of Business Analytics', 'Wichita State University (WSU)', 'USA', 'usa', '45% Scholarship', 'v1794987816'],
  [74, 'MD Ariful Islam Chowdhury', 'Bachelors of Community Service', 'Stanley College', 'Australia', 'australia', '', 'v1794987817'],
  [75, 'Matthias Jaidl', 'MSc Behavioural Economics', 'City, University of London', 'UK', 'uk', '', 'v1794987818'],
  [76, 'Faisol Anowar', 'Diploma in Mechanical Engineering', 'SEGi University & Colleges', 'Malaysia', 'malaysia', '', 'v1794987820'],
  [77, 'Faiaz Hussain Mahim', 'Bachelors of Computer Science', 'RMIT University', 'Australia', 'australia', '20% Scholarship', 'v1794987821'],
  [78, 'Fabiha Tahnim Raina', 'Foundation in Business', 'David Game College', 'UK', 'uk', '', 'v1794987822'],
  [79, 'Ayaan Selim', 'Foundation in Arts', 'SEGi University & Colleges', 'Malaysia', 'malaysia', '50% Scholarship', 'v1794987824'],
  [80, 'Amdadul Hoque Sarjel', 'Masters in Computer Science', 'UK University Placement', 'UK', 'uk', '20% Scholarship', 'v1794987825'],
  [81, 'Al Mohaimen Takee', 'Foundation in Science', 'SEGi University & Colleges', 'Malaysia', 'malaysia', '', 'v1794987826'],
  [82, 'Ahona Dutta', 'BSc Medical Imaging', 'Queensland University of Technology (QUT)', 'Australia', 'australia', '30% Scholarship', 'v1794987827'],
  [83, 'Afrida Ahmed', 'Bachelor of Business Analytics', 'Sunway University', 'Malaysia', 'malaysia', '', 'v1794987828'],
  [84, 'Towhid Afridy', 'MRes Engineering', 'ALFA University College', 'Malaysia', 'malaysia', '45% Scholarship', 'v1794987829'],
  [85, 'Abdullah Walid', 'BSc Mechanical Engineering', 'MILA University', 'Malaysia', 'malaysia', '30% Scholarship', 'v1794987830'],
  [86, 'Dip Dibyo Joy Saha', 'MSc in International Economy and Business', 'University of Debrecen', 'Hungary', 'europe', '', 'v1794987831'],
  [88, 'Priyota Chhoa', 'Diploma in Hotel Management', 'SEGi University & Colleges', 'Malaysia', 'malaysia', '', 'v1794987833'],
  [89, 'Md. Abu Talha', 'MBBS (General Medicine)', 'Rostov State Medical University', 'Russia', 'global', '', 'v1794987834'],
  [90, 'Alina Boiko', 'Intensive ELC', 'David Game College', 'UK', 'uk', '', 'v1794987835'],
  [91, 'Safwan Mahbub', 'Bachelor of Business Administration (BBA)', 'Capilano University', 'Canada', 'canada', '', 'v1794987836'],
  [92, 'Tasmia Rahim', 'BSc Electrical Engineering', 'University of Central Lancashire (UCLan Cyprus)', 'Cyprus', 'europe', '50% Scholarship', 'v1794987837'],
  [93, 'Sherantha Calvin Wikramasinghe', 'Bachelor of Computer Science', 'Swinburne University of Technology', 'Australia', 'australia', '30% Scholarship', 'v1794987839'],
  [94, 'Sajedatunnesa', 'Masters in Medical Biotechnology', 'University of Wollongong Australia', 'Australia', 'australia', '25% Scholarship', 'v1794987841'],
  [95, 'Sadman Arefin', 'Certificate in Business', 'INTI International University & Colleges', 'Malaysia', 'malaysia', '', 'v1794987842'],
  [96, 'Rikta Chakraborty', 'Master of Business Administration (MBA)', 'GBS Malta', 'Malta', 'europe', '50% Scholarship', 'v1794987844'],
  [97, 'Rafi Sarkar', 'BA Business Management', 'SEGi University & Colleges', 'Malaysia', 'malaysia', '20% Scholarship', 'v1794987845'],
];

const GALLERY = RAW_GALLERY.map(([id, studentName, program, university, country, region, scholarship, ver]) => ({
  id,
  studentName,
  program,
  university,
  country,
  region,
  scholarship,
  image: `https://res.cloudinary.com/dlocn6rzb/image/upload/${ver}/gee/success-stories/story-${id}.png`,
}));

const STORY_FILTERS = [
  { id: 'all', label: 'All Outcomes' },
  { id: 'australia', label: 'Australia' },
  { id: 'malaysia', label: 'Malaysia' },
  { id: 'usa', label: 'USA' },
  { id: 'uk', label: 'UK' },
  { id: 'canada', label: 'Canada' },
  { id: 'europe', label: 'Europe' },
  { id: 'global', label: 'Russia & Global' },
];

const PAGE_SIZE = 12;

function renderStories() {
  let regionFilter = 'all';
  let searchQuery = '';
  let scholarshipsOnly = false;
  let galleryPage = 1;
  let lightboxIdx = null;
  let activeFilteredPosters = GALLERY;

  const heroMount = document.getElementById('str-hero-mount');
  const bodyMount = document.getElementById('str-body-mount');
  const lbMount = document.getElementById('str-lightbox-mount');
  const totalSch = GALLERY.filter((p) => Boolean(p.scholarship)).length;

  function paintHero() {
    heroMount.innerHTML = `
      <p class="nos-kicker">[ SUCCESS STORIES // ALUMNI ARCHIVE ]</p>
      <h1 class="nos-page-title">Verified admissions, Erasmus Mundus awards, and placements.</h1>
      <p class="nos-lead">
        Explore real student placement milestones, university scholarships, and alumni testimonials from Global Education Expert across Australia, Malaysia, the US, UK, Canada, Europe, and global medical programs.
      </p>

      <div class="str-kpi-grid">
        <div data-lantern-info="true" class="nos-card" style="padding:1rem 1.25rem">
          <p class="kpi-glow-num font-ndot tabular-nums" style="font-size:1.6rem"><span class="counter" data-value="500+" data-immediate="true">500+</span></p>
          <p class="font-mono" style="font-size:0.72rem;color:var(--nos-text-muted);margin-top:0.25rem">STUDENTS PLACED</p>
        </div>
        <div data-lantern-info="true" class="nos-card" style="padding:1rem 1.25rem">
          <p class="kpi-glow-num font-ndot tabular-nums" style="font-size:1.6rem;color:var(--nos-accent)"><span class="counter" data-value="${GALLERY.length}" data-immediate="true">${GALLERY.length}</span></p>
          <p class="font-mono" style="font-size:0.72rem;color:var(--nos-text-muted);margin-top:0.25rem">DOCUMENTED PLACEMENTS</p>
        </div>
        <div data-lantern-info="true" class="nos-card str-kpi-span-2" style="padding:1rem 1.25rem">
          <p class="kpi-glow-num font-ndot tabular-nums" style="font-size:1.6rem"><span class="counter" data-value="${totalSch}" data-immediate="true">${totalSch}</span></p>
          <p class="font-mono" style="font-size:0.72rem;color:var(--nos-text-muted);margin-top:0.25rem">SCHOLARSHIP RECIPIENTS</p>
        </div>
      </div>

      <div class="str-pill-group" role="group" aria-label="Filter stories by destination">
        ${STORY_FILTERS.map(
          (t) => `<button type="button" data-streg="${t.id}" class="str-pill-btn ${t.id === regionFilter ? 'is-active' : ''}">${escapeHtml(t.label)}</button>`
        ).join('')}
      </div>

      <div class="str-search-row">
        <div style="width:100%;max-width:26rem">
          <input id="str-search-input" type="search" value="${escapeHtml(searchQuery)}" placeholder="Search student, university, degree, or country..." class="nos-input" style="border-radius:9999px" />
        </div>
        <button type="button" id="str-sch-toggle" class="nos-btn nos-btn-sm ${scholarshipsOnly ? 'nos-btn-red' : 'nos-btn-secondary'}">
          Scholarships Only (${totalSch})
        </button>
      </div>
    `;

    heroMount.querySelectorAll('[data-streg]').forEach((btn) =>
      btn.addEventListener('click', () => {
        regionFilter = btn.dataset.streg;
        galleryPage = 1;
        paintHero();
        paintBody();
      })
    );
    document.getElementById('str-search-input').addEventListener('input', (e) => {
      searchQuery = e.target.value;
      galleryPage = 1;
      const pos = e.target.selectionStart;
      paintBody();
      e.target.focus();
      e.target.setSelectionRange(pos, pos);
    });
    document.getElementById('str-sch-toggle').addEventListener('click', () => {
      scholarshipsOnly = !scholarshipsOnly;
      galleryPage = 1;
      paintHero();
      paintBody();
    });
  }

  function paintLightbox() {
    if (lightboxIdx === null || !activeFilteredPosters[lightboxIdx]) {
      lbMount.innerHTML = '';
      return;
    }
    const p = activeFilteredPosters[lightboxIdx];
    lbMount.innerHTML = `
      <div class="str-lightbox-backdrop" id="str-lb-backdrop" role="dialog" aria-modal="true">
        <div class="nos-card str-lightbox-dialog" id="str-lb-box">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:1rem;padding:1rem 1.25rem;border-bottom:1px dashed var(--nos-border)">
            <div>
              <p class="font-ndot" style="font-size:1.1rem">${escapeHtml(p.studentName)}</p>
              <p style="font-size:0.78rem;color:var(--nos-text-secondary);margin-top:2px">
                ${escapeHtml(p.program)} · <strong style="color:var(--nos-accent)">${escapeHtml(p.university)}</strong> (${escapeHtml(p.country)})
              </p>
              ${p.scholarship ? `<span class="str-sch-badge" style="margin-top:0.4rem">${escapeHtml(p.scholarship)}</span>` : ''}
            </div>
            <button type="button" id="str-lb-close" class="nos-btn nos-btn-sm nos-btn-secondary" style="border-radius:9999px">&times;</button>
          </div>
          <div class="str-lightbox-media">
            <img src="${p.image}" data-lantern-picture="true" alt="${escapeHtml(p.studentName)}" />
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding:0.75rem 1.25rem;border-top:1px dashed var(--nos-border)">
            <button type="button" id="str-lb-prev" class="nos-btn nos-btn-sm nos-btn-secondary">&lsaquo; Previous</button>
            <span class="font-mono tabular-nums" style="font-size:0.75rem;color:var(--nos-text-muted)">${lightboxIdx + 1} / ${activeFilteredPosters.length}</span>
            <button type="button" id="str-lb-next" class="nos-btn nos-btn-sm nos-btn-secondary">Next &rsaquo;</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('str-lb-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'str-lb-backdrop') {
        lightboxIdx = null;
        paintLightbox();
      }
    });
    document.getElementById('str-lb-close').addEventListener('click', () => {
      lightboxIdx = null;
      paintLightbox();
    });
    document.getElementById('str-lb-prev').addEventListener('click', () => {
      lightboxIdx = (lightboxIdx - 1 + activeFilteredPosters.length) % activeFilteredPosters.length;
      paintLightbox();
    });
    document.getElementById('str-lb-next').addEventListener('click', () => {
      lightboxIdx = (lightboxIdx + 1) % activeFilteredPosters.length;
      paintLightbox();
    });
  }

  function paintBody() {
    const q = searchQuery.trim().toLowerCase();
    const stories = TESTIMONIALS.filter((s) => {
      const rOk = regionFilter === 'all' || s.destId === regionFilter;
      const qOk =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.uni.toLowerCase().includes(q) ||
        s.program.toLowerCase().includes(q) ||
        s.destLabel.toLowerCase().includes(q);
      const sOk = !scholarshipsOnly || s.metric.toLowerCase().includes('scholarship');
      return rOk && qOk && sOk;
    });

    activeFilteredPosters = GALLERY.filter((p) => {
      const rOk = regionFilter === 'all' || p.region === regionFilter;
      const sOk = !scholarshipsOnly || Boolean(p.scholarship);
      const qOk =
        !q ||
        p.studentName.toLowerCase().includes(q) ||
        p.university.toLowerCase().includes(q) ||
        p.program.toLowerCase().includes(q) ||
        p.country.toLowerCase().includes(q) ||
        p.scholarship.toLowerCase().includes(q);
      return rOk && sOk && qOk;
    });

    const totalPages = Math.max(1, Math.ceil(activeFilteredPosters.length / PAGE_SIZE));
    const safePage = Math.min(galleryPage, totalPages);
    const start = (safePage - 1) * PAGE_SIZE;
    const slice = activeFilteredPosters.slice(start, start + PAGE_SIZE);

    bodyMount.innerHTML = `
      ${
        stories.length > 0
          ? `<div style="margin-bottom:3.5rem">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:0.5rem;margin-bottom:1.75rem">
                <div>
                  <p class="nos-kicker">[ ALUMNI VOICES ]</p>
                  <h2 class="nos-section-title">Verified Student Testimonials</h2>
                </div>
                <span class="font-mono" style="font-size:0.75rem;color:var(--nos-text-muted)">Showing ${stories.length} of ${TESTIMONIALS.length}</span>
              </div>
              <div class="str-grid-3">
                ${stories
                  .map(
                    (s) => `
                  <article data-lantern-info="true" class="nos-card spotlight-card" style="overflow:hidden;display:flex;flex-direction:column;justify-content:space-between">
                    <div class="spotlight-glow" aria-hidden="true"></div>
                    <div class="spotlight-inner" style="display:flex;flex-direction:column;justify-content:space-between">
                      <div>
                        <div class="str-portrait-box">
                          <img src="${s.img}" data-lantern-picture="true" class="${s.img.includes('/r_max/') ? 'is-circular' : ''}" alt="${escapeHtml(s.name)}" loading="lazy" />
                        </div>
                        <div style="padding:1.25rem 1.35rem 0">
                          <p class="font-mono" style="font-size:0.72rem;color:var(--nos-accent);font-weight:600">${escapeHtml(s.destLabel)} · ${escapeHtml(s.level)}</p>
                          <p style="margin-top:0.35rem;font-weight:700;font-size:0.875rem">${escapeHtml(s.metric)}</p>
                          <blockquote style="margin-top:0.7rem;font-size:0.875rem;line-height:1.6;color:var(--nos-text-secondary)">“${escapeHtml(s.quote)}”</blockquote>
                        </div>
                      </div>
                      <div style="margin-top:1.25rem;padding:0.9rem 1.35rem;border-top:1px dashed var(--nos-border)">
                        <p style="font-weight:700">${escapeHtml(s.name)}</p>
                        <p style="font-size:0.75rem;color:var(--nos-text-secondary)">Origin: ${escapeHtml(s.origin)} · ${escapeHtml(s.uni)}</p>
                        <p class="font-mono" style="font-size:0.72rem;color:var(--nos-text-muted);margin-top:2px">${escapeHtml(s.program)}</p>
                      </div>
                    </div>
                  </article>`
                  )
                  .join('')}
              </div>
            </div>`
          : ''
      }

      <div style="${stories.length > 0 ? 'border-top:1px dashed var(--nos-border);padding-top:3rem' : ''}">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:1rem">
          <div>
            <p class="nos-kicker">[ PLACEMENT ARCHIVE ]</p>
            <h2 class="nos-section-title">Visa, Scholarship &amp; University Admissions</h2>
          </div>
          <p class="font-mono tabular-nums" style="font-size:0.75rem;color:var(--nos-text-muted)">
            ${activeFilteredPosters.length === 0 ? '0 matching placements' : `${start + 1}–${Math.min(start + PAGE_SIZE, activeFilteredPosters.length)} of ${activeFilteredPosters.length}`}
          </p>
        </div>

        ${
          slice.length === 0
            ? `<div class="nos-card" style="margin-top:2rem;padding:3rem;text-align:center">
                <p style="font-size:0.875rem;color:var(--nos-text-secondary)">No student placement records match your current filter.</p>
                <button type="button" id="str-reset-btn" class="nos-btn nos-btn-sm nos-btn-primary" style="margin-top:1rem">Reset Filters</button>
              </div>`
            : `<div class="str-grid-3" style="margin-top:2rem">
                ${slice
                  .map(
                    (p, idx) => `
                  <article data-lantern-info="true" class="nos-card spotlight-card" style="overflow:hidden;display:flex;flex-direction:column;justify-content:space-between">
                    <div class="spotlight-glow" aria-hidden="true"></div>
                    <div class="spotlight-inner" style="display:flex;flex-direction:column;justify-content:space-between">
                      <button type="button" data-open-lb="${start + idx}" class="str-poster-btn">
                        <img src="${p.image}" data-lantern-picture="true" alt="${escapeHtml(p.studentName)} — ${escapeHtml(p.university)}" loading="lazy" />
                        <span class="str-expand-chip">[+] Expand</span>
                      </button>
                      <div style="padding:1rem;border-top:1px dashed var(--nos-border);flex:1">
                        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.4rem">
                          <span class="font-mono" style="font-size:0.72rem;font-weight:700;color:var(--nos-accent);text-transform:uppercase">${escapeHtml(p.country)}</span>
                          ${p.scholarship ? `<span class="str-sch-badge">${escapeHtml(p.scholarship)}</span>` : ''}
                        </div>
                        <h3 style="margin-top:0.5rem;font-weight:700">${escapeHtml(p.studentName)}</h3>
                        <p style="margin-top:0.2rem;font-size:0.78rem;font-weight:500;color:var(--nos-text-secondary)">${escapeHtml(p.university)}</p>
                        <p class="font-mono" style="margin-top:0.25rem;font-size:0.72rem;color:var(--nos-text-muted)">${escapeHtml(p.program)}</p>
                      </div>
                    </div>
                  </article>`
                  )
                  .join('')}
              </div>`
        }

        ${
          totalPages > 1
            ? `<div class="nos-card" style="margin-top:2rem;padding:1rem 1.25rem;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.75rem">
                <button type="button" id="gal-prev" class="nos-btn nos-btn-sm nos-btn-secondary" ${safePage <= 1 ? 'disabled' : ''}>&lsaquo; Previous</button>
                <div style="display:flex;flex-wrap:wrap;gap:0.35rem">
                  ${Array.from({ length: totalPages }, (_, i) => i + 1)
                    .map(
                      (n) => `<button type="button" data-gal-page="${n}" class="nos-btn nos-btn-sm ${
                        n === safePage ? 'nos-btn-red' : 'nos-btn-secondary'
                      }" style="min-width:2.3rem;padding:0.2rem 0.6rem">${n}</button>`
                    )
                    .join('')}
                </div>
                <button type="button" id="gal-next" class="nos-btn nos-btn-sm nos-btn-secondary" ${safePage >= totalPages ? 'disabled' : ''}>Next &rsaquo;</button>
              </div>`
            : ''
        }
      </div>

      <div data-lantern-info="true" class="nos-card" style="margin-top:3.5rem;padding:clamp(1.5rem,3vw,2.25rem);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1.5rem">
        <div>
          <h2 class="font-ndot" style="font-size:1.35rem">Start building your own admission case</h2>
          <p style="margin-top:0.4rem;font-size:0.875rem;color:var(--nos-text-secondary)">
            Share your target degree and preferred country in a free 30-minute consultation session.
          </p>
        </div>
        <a href="../contact/index.html" class="nos-btn nos-btn-red">Book Free Consultation &rarr;</a>
      </div>
    `;

    bodyMount.querySelectorAll('[data-open-lb]').forEach((btn) =>
      btn.addEventListener('click', () => {
        lightboxIdx = Number(btn.dataset.openLb);
        paintLightbox();
      })
    );
    bodyMount.querySelectorAll('[data-gal-page]').forEach((btn) =>
      btn.addEventListener('click', () => {
        galleryPage = Number(btn.dataset.galPage);
        paintBody();
      })
    );
    document.getElementById('gal-prev')?.addEventListener('click', () => {
      galleryPage = Math.max(1, galleryPage - 1);
      paintBody();
    });
    document.getElementById('gal-next')?.addEventListener('click', () => {
      galleryPage = Math.min(totalPages, galleryPage + 1);
      paintBody();
    });
    document.getElementById('str-reset-btn')?.addEventListener('click', () => {
      regionFilter = 'all';
      searchQuery = '';
      scholarshipsOnly = false;
      galleryPage = 1;
      paintHero();
      paintBody();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (lightboxIdx === null) return;
    if (e.key === 'Escape') {
      lightboxIdx = null;
      paintLightbox();
    } else if (e.key === 'ArrowRight') {
      lightboxIdx = (lightboxIdx + 1) % activeFilteredPosters.length;
      paintLightbox();
    } else if (e.key === 'ArrowLeft') {
      lightboxIdx = (lightboxIdx - 1 + activeFilteredPosters.length) % activeFilteredPosters.length;
      paintLightbox();
    }
  });

  paintHero();
  paintBody();
}

initSiteShell();
renderStories();
initEnhancements();
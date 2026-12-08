/* ------------------------------------------------------------------
   EDIT THIS PART. One entry per required section (one row each).
   - evidence[].src : path to your picture, for example "images/grades-1.png".
                      Leave it as "" and the tile shows an empty frame.
   - evidence[].caption : the text shown under the enlarged picture.
   - write : your reflection, one string per paragraph. It shows as a red tile only
             in rows that have showReflection: true (currently Personal narrative).
   ------------------------------------------------------------------ */
const INTRO = {
  title: "About me",
  paragraphs: [
    "I am Kim Allen B. Garbin, a BTLED ICT student at the Polytechnic University of the Philippines.",
    "This portfolio follows my time at PUP, from my application to my present. Each row is one part of that story, with a reflection and the pictures that prove it."
  ]
};

/* Your profile. It shows as the small picture at the top right and opens
   as a larger card when clicked.
   - photo   : your picture, for example "images/profile.jpg".
               If the file is missing, your initials are shown instead.
   - details : add or remove lines. Each line is [label, value]. */
const PROFILE = {
  name: "Kim Allen B. Garbin",
  program: "Bachelor of Technology and Livelihood Education, major in ICT (BTLED ICT)",
  photo: "images/profile.png",
  details: [
    ["University", "Polytechnic University of the Philippines"],
    ["Program", "BTLED ICT"],
    ["Year level", "3rd Year"],
    ["Student number", "2024-12119-MN-0"],
    ["Email", "kagarbin09@gmail.com"],
    ["Address", "Batasan Hills, Quezon City"],
    ["Interests", "Movies, Music, and Poetry"]
  ]
};

const SECTIONS = [
  { id: "application", title: "Application", needs: "PUP application",
    prompts: ["When and why did you decide to apply to PUP?", "Which program did you choose, and what made you pick it?", "How did you feel when the result came out?"],
    write: ["I applied to PUP because I wanted a university that was affordable and respected for its technology programs. I filled in the online form during my senior high school break and double-checked every field twice.",
            "When the admission result appeared, I read my name three times before I believed it. I called my parents before I even closed the page."],
    evidence: [{ label: "PUP Entrance Test ePermit", caption: "My PUP entrance examination e-permit, which served as my pass to take the exam and one of the first steps toward my college journey.", src: "images/application-1.jpg" },
			   { label: "PUP Entrance Exam", caption: "Waiting in line for my PUP entrance exam. I felt nervous and excited, hoping to pass and become part of the PUP community..", src: "images/application-2.png" }] },

  { id: "enrollment", title: "Enrollment", needs: "Registration form, certificate of registration",
    prompts: ["What steps did you follow to enroll?", "What was confusing, and how did you solve it?", "What did you learn from your first enrollment?"],
    write: ["Enrollment meant gathering documents, waiting in lines and learning which office handled which requirement. I kept a checklist on my phone, which saved me from a second trip.",
            "Seeing my name on the certificate of registration made the whole thing feel real."],
    evidence: [{ label: "Certificate of Registration", caption: "My Certificate of Registration (COR), showing my official enrollment at PUP and the start of my journey as a BTLEd-ICT student.", src: "images/enrollment-1.jpg" },
               { label: "My I.D", caption: "Getting my very first PUP ID! A simple but memorable moment that made me feel proud to be part of the PUP communit", src: "images/enrollment-2.jpg" }] },

  { id: "classes", title: "Classes", needs: "Projects, presentations, activities",
    prompts: ["Which class taught you the most, and why?", "Describe one project or presentation you worked hard on.", "What skill from class do you use outside school?"],
    write: ["My web development class changed how I think about software. Our group built a records system for a health center, and I learned that listening to users matters more than clever code.",
            "Presenting it to the class taught me to explain technical work in plain words."],
    evidence: [{ label: "PATHFIT 1 Finals", caption: "Our group joined the obstacle race during our PATHFIT class and proudly won as champions! It was a fun and memorable experience that showed the importance of teamwork, cooperation, and determination.", src: "images/classes-1.jpg" },
               { label: "Cafe 965 Documentary", caption: "Our group interviewed the owner of Cafe 965 and got the chance to try some of their menu items. It was a fun and meaningful experience where we learned more about the business while enjoying their food.", src: "images/classes-2.jpg" },
			   { label: "Building 'Bahay ni Kuya Alkansya'", caption: "Working together with my classmates to build the “Bahay ni Kuya Alkansya” at PUP. It was a fun experience that taught us the value of teamwork, creativity, and cooperation.", src: "images/classes-3.jpg" },
			   { label: "Bahay ni Kuya Alkansya", caption: "After all the hard work, creativity, and effort, we’re happy to see our project come to life. Every detail was made with dedication and teamwork. ", src: "images/classes-4.jpg" },
			   { label: "ICT Demo", caption: "Together with Marco, we demonstrated the proper disassembly and assembly of a PC, showcasing our knowledge of computer hardware, its components, and how to put everything back together. A hands-on experience that turned our ICT lessons into practical skills.", src: "images/classes-5.jpg" }] },
			   
  { id: "cocurricular", title: "Co-curricular", needs: "Seminars, workshops, academic events",
    prompts: ["Which seminar or workshop did you attend?", "What new idea or skill did you take from it?", "How did it connect to what you study in class?"],
    write: ["I attended a workshop on user interface design organized by our college. It showed me how real teams test their screens before building them, and I started doing the same for my class projects."],
    evidence: [{ label: "Powerhouse Momentum", caption: "Our Powerhouse Moment was a blast! We enjoyed the retro theme, shared smiles, and made memories together. A simple but unforgettable event.", src: "images/co-1.jpg" },
               { label: "HeartH Beat", caption: "A day filled with fun, love, and care for our planet. More than just an event, it reminded us that taking care of the Earth starts with us. ", src: "images/co-2.jpg" },
               { label: "TLExhibit", caption: "The TLE Exhibit became even more memorable with these fun shots from Pitik Studio Co. Just friends, smiles, and moments worth keeping. ", src: "images/co-3.jpg" }] },

  { id: "extracurricular", title: "Extra-curricular", needs: "Organization activities, sports, personal involvement",
    prompts: ["Which organization, sport or group are you part of?", "What is your role, and what have you done?", "What has it taught you about teamwork or leadership?"],
    write: ["I joined a student organization for IT majors and helped run its peer tutoring sessions. Teaching others forced me to understand topics properly, and it gave me friends across year levels."],
    evidence: [{ label: "Swimming", caption: "One of the fun and memorable moments during our PATHFIT class was having a swimming activity with my friends. It was a great time to enjoy, bond, and learn together while practicing our swimming skills.", src: "images/ex-1.jpg" },
               { label: "Badminton", caption: "One of the enjoyable activities in our PATHFIT class was playing badminton with my classmates and friends. It was a great opportunity to have fun, stay active, and improve our skills while learning the basics of the game. ", src: "images/ex-2.jpg" },
               { label: "Date with N", caption: "Sometimes, all you need is a simple date, good conversations, shared laughter, and someone to make ordinary moments feel special. It's always nice to take a break from busy days and create memories together", src: "images/ex-3.jpg" }] },

  { id: "university-life", title: "University life", needs: "Campus pictures, classmates, memorable experiences",
    prompts: ["What place on campus do you remember most?", "Who are the classmates that shaped your experience?", "What memory would you keep if you could keep only one?"],
    write: ["My favourite spot is the walkway outside our building at the end of the day, where classmates share snacks and complain about deadlines together. Those unplanned conversations are what I will remember longest."],
    evidence: [{ label: "First Step", caption: "My first step into the Polytechnic University of the Philippines was the start of a new journey filled with dreams, challenges, and opportunities. Walking through its gates, I knew I was taking one step closer to the future I have always wanted. There may be struggles along the way, but every experience will be part of my growth.", src: "images/universitylife-3.jpg" },
			   { label: "First Meeting", caption: "First meeting as classmates was the start of a new chapter filled with new faces, introductions, and shared experiences. At first, we were strangers, still getting to know one another, but little did we know that we would soon share memories, challenges, and laughter together.", src: "images/universitylife-2.jpg" },
			   { label: "Year-end Party", caption: "Our year-end party was a fun way to celebrate everything we shared throughout the year. It was a time to relax, enjoy, laugh, and create more memories with our classmates and friends.", src: "images/universitylife-1.jpg" },
               { label: "Presidential Cars Museum", caption: "Visiting the Presidential Car Museum was a great experience and a chance to see the cars used by the past Philippine presidents. It was interesting to learn more about their history and the stories behind each vehicle. More than just seeing classic cars, it was also an opportunity to appreciate a part of our country's history and culture.", src: "images/universitylife-4.jpg" },
               { label: "Exchange Gifts Starlink Edition", caption: "Sharing gifts with my friends made the day even more special. It wasn't about how big or expensive the gifts were, but the thought and effort behind each one. It's always nice to share laughter, surprises, and simple moments with people who make college life more fun and memorable. ", src: "images/universitylife-5.jpg" }] },

  { id: "grades", title: "Grades", needs: "Grades",
    prompts: ["How do you feel about your grades so far?", "Which subject was hardest, and what helped you improve?", "What study habit changed your results the most?"],
    write: ["My grades are not perfect, and the one I am proudest of is the subject I nearly gave up on. What helped was studying in short sessions with a classmate and rewriting my notes the night before each quiz."],
    evidence: [{ label: "BTLED 1-3 | 1st Sem", caption: "Achieving a 1.08 GWA during my first semester is something I am truly grateful for. Behind this achievement were countless hours of studying, sacrifices, challenges, and moments of doubt. It wasn't always easy, but every effort was worth it.", src: "images/grades-1.jpg" },
			   { label: "BTLED 1-3 | 2nd Sem", caption: "Grateful to finish my second semester with a 1.39 GWA. It may not have been an easy journey, but every challenge, late-night study session, and effort taught me something along the way.", src: "images/grades-2.jpg" },
			   { label: "BTLED 2-3 | 1st Sem", caption: "Ending my first semester with a 1.25 GWA is something I am truly proud of. It wasn't always easy, but every late-night study session, challenge, and effort was worth it. This achievement reminds me that progress doesn't always have to be perfect, as long as I continue to learn, improve, and give my best. ", src: "images/grades-3.jpg" },
               { label: "BTLED 2-3 | 2nd Sem", caption: "Grateful to finish my second semester with a 1.38 GWA. It may have come with challenges, sleepless nights, and moments of doubt, but every effort was part of the journey. ", src: "images/grades-4.jpg" }] },

  { id: "professor", title: "Professor role model", needs: "Picture, personal reflection",
    prompts: ["Who is the professor, and what do they teach?", "What did they do that made a difference to you?", "What do you want to carry into your own career from them?"],
    write: ["One of my professors never gave answers right away. She asked what I had already tried, then waited. It was frustrating at first, but it taught me how to debug a problem and, later, how to think.",
            "I want to treat future teammates the same way: help them find the answer instead of handing it over."],
    evidence: [{ label: "sir. Marion", caption: "He has a way of making every lesson interesting and enjoyable. More than just teaching us theories and concepts, he allows us to experience learning through actual activities and hands-on experiences. Because of him, I learned not only to understand things but also how to do them in real life.", src: "images/professor.jpg" }] },

  { id: "narrative", title: "Personal narrative", needs: "Your own experiences and reflections", showReflection: true,
    prompts: ["Kimmi"],
    write: ["My journey as a teacher education student at the Polytechnic University of the Philippines (PUP), taking Bachelor of Technology and Livelihood Education major in Information and Communication Technology (BTLEd-ICT), has been a journey of adjustments, discoveries, challenges, and personal growth.",
			"To be honest, BTLEd-ICT was not my first choice when I entered college. My original choices were Bachelor of Science in Information Technology (BSIT) and Bachelor of Science in Computer Science (BSCS) because I was more interested in computers, programming, and technology. When I found myself taking BTLEd-ICT instead, it was difficult for me to adjust at first. I was not sure what to expect, and I had to accept that the path I was taking was different from what I originally planned. I needed time to understand the program, its purpose, and the kind of future it could offer me.",
			    "As time passed, I slowly began to understand and appreciate the program. I realized that BTLEd-ICT was not only about learning technology but also about learning how to share that knowledge with others. I started to see the connection between my interest in ICT and the teaching profession. What once felt unfamiliar gradually became something I could understand and enjoy. I learned that sometimes, the path we did not originally choose can still lead us to meaningful opportunities.",
				"My college experience has also introduced me to new people, friendships, and learning experiences. Meeting my classmates, working on group activities, participating in discussions, and completing different academic requirements have become part of my journey. There were times when I felt tired and overwhelmed because of deadlines and responsibilities, but these experiences taught me how to manage my time, become more responsible, and work with other people. I also learned to become more confident in expressing my ideas and sharing what I know.",
				"Throughout the program, I have gained knowledge and skills in both technology and education. I learned that being a future teacher is not simply about standing in front of a class and discussing a lesson. It requires patience, understanding, preparation, and dedication. A teacher must know how to communicate with students, adjust to their different learning needs, and make lessons easier to understand. These realizations helped me see the importance of the profession I am preparing for.",
				"I am also grateful for the achievements I have received during my college journey. Every good grade and completed requirement reminds me that my efforts are not wasted. However, I have also learned that college is not only about getting high grades. It is about gaining knowledge, developing skills, making mistakes, and learning from every experience. More importantly, it is about becoming a better version of myself.",
				"Looking back, I can say that I have come a long way from the student who once struggled to adjust to a program that was not part of my original plan. I may not have started college with BTLEd-ICT in mind, but I am slowly finding my place in it. I have learned to appreciate the opportunities it gives me and understand how my interest in technology can become part of my future as an educator.",
				"As I continue my journey at PUP, I know that there are still many things I need to learn and improve. There will be more challenges, responsibilities, and lessons along the way. But this time, I am more open to the possibilities that this path can bring. My goal is to become an ICT teacher who not only shares knowledge but also inspires students to explore, learn, and believe in their abilities.",
				"This journey taught me that not everything will happen according to our plans, and that is okay. Sometimes, we just need to give ourselves time to adjust, understand, and appreciate where we are. I may have started on a different path than the one I imagined, but I am proud of how far I have come, and I look forward to the person and educator I am still becoming.",
				],
    evidence: [{ label: "My own experience", caption: "A photo that tells my story.",  src: "images/experience.jpg" }] }
	
	
];

/* ------------------------------------------------------------------
   Everything below builds the page. You do not need to edit it.
   ------------------------------------------------------------------ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const hue = (si) => (si * 41 + 205) % 360;
const initials = (name) => { const w = name.split(/\s+/).filter(Boolean); return ((w[0] || "")[0] + (w.length > 1 ? w[w.length - 1][0] : "")).toUpperCase(); };
const avatarHtml = () => PROFILE.photo
  ? `<img data-avatar src="${esc(PROFILE.photo)}" alt="${esc(PROFILE.name)}">`
  : `<span aria-hidden="true">${esc(initials(PROFILE.name))}</span>`;
/* If the profile picture file is missing, show the initials instead */
document.addEventListener("error", (e) => {
  const img = e.target;
  if (img && img.tagName === "IMG" && img.hasAttribute("data-avatar")) {
    const s = document.createElement("span");
    s.setAttribute("aria-hidden", "true");
    s.textContent = initials(PROFILE.name);
    img.replaceWith(s);
  }
}, true);

/* Items of a row: the reflection tile first, then the pictures */
function itemsFor(si) {
  const s = SECTIONS[si];
  return (s.showReflection ? [{ kind: "text" }] : []).concat(s.evidence.map((e, i) => ({
    kind: e.src ? "image" : "empty", label: e.label, caption: e.caption, src: e.src, hint: "images/" + s.id + "-" + (i + 1) + ".png"
  })));
}

function tileHtml(si, ii, it) {
  const s = SECTIONS[si];
  const data = `data-s="${si}" data-i="${ii}"`;
  if (it.kind === "text") {
    return `<button type="button" class="card text" ${data} style="--h:${hue(si)}" aria-label="Read my reflection on ${esc(s.title)}">
      <span class="label">My reflection</span><span class="hint">${esc(s.write[0].slice(0, 80))}&hellip;</span></button>`;
  }
  if (it.kind === "image") {
    return `<button type="button" class="card" ${data} aria-label="Enlarge: ${esc(it.label)}">
      <img src="${esc(it.src)}" alt="${esc(it.label)}: ${esc(it.caption)}" loading="lazy"><span class="label">${esc(it.label)}</span></button>`;
  }
  return `<button type="button" class="card empty" ${data} style="--h:${hue(si)}" aria-label="${esc(it.label)}, empty slot">
    <span class="label">${esc(it.label)}</span><span class="hint">${esc(it.hint)}</span></button>`;
}

function renderRows() {
  $("#nav").innerHTML = SECTIONS.map((s) => `<a href="#${s.id}" data-sec="${s.id}">${esc(s.title)}</a>`).join("");
  $("#rows").innerHTML = SECTIONS.map((s, si) => `
    <section class="row" id="${s.id}" aria-labelledby="${s.id}-h">
      <div class="row-head"><h2 id="${s.id}-h">${esc(s.title)}</h2><span class="row-needs">${esc(s.needs)}</span></div>
      <div class="row-wrap" data-start="1">
        <button type="button" class="arrow l" aria-label="Scroll ${esc(s.title)} left">&lsaquo;</button>
        <ul class="track">${itemsFor(si).map((it, ii) => `<li>${tileHtml(si, ii, it)}</li>`).join("")}</ul>
        <button type="button" class="arrow r" aria-label="Scroll ${esc(s.title)} right">&rsaquo;</button>
      </div>
    </section>`).join("");

  const slots = SECTIONS.reduce((n, s) => n + s.evidence.length, 0);
  const filled = SECTIONS.reduce((n, s) => n + s.evidence.filter((e) => e.src).length, 0);
  $("#statLine").textContent = filled + " of " + slots + " pictures added";

  $$(".row-wrap").forEach((wrap) => {
    const track = $(".track", wrap);
    const upd = () => {
      wrap.dataset.start = track.scrollLeft <= 4 ? "1" : "0";
      wrap.dataset.end = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4 ? "1" : "0";
    };
    track.addEventListener("scroll", upd, { passive: true });
    window.addEventListener("resize", upd);
    upd();
    $(".arrow.l", wrap).addEventListener("click", () => track.scrollBy({ left: -track.clientWidth * 0.85, behavior: reduceMotion() ? "auto" : "smooth" }));
    $(".arrow.r", wrap).addEventListener("click", () => track.scrollBy({ left: track.clientWidth * 0.85, behavior: reduceMotion() ? "auto" : "smooth" }));
  });
}

/* Modal */
const modal = { el: null, si: -1, ii: 0, opener: null };
function showItem() {
  const m = $("#modal");
  const media = $("#mMedia"), kick = $("#mKicker"), title = $("#mTitle"), cap = $("#mCap"), text = $("#mText"), nav = $("#mNav");
  media.hidden = true; media.innerHTML = ""; text.innerHTML = ""; cap.textContent = ""; cap.hidden = false;

  if (modal.si === -2) {                       // profile card
    kick.textContent = "Profile";
    title.textContent = PROFILE.name;
    cap.textContent = PROFILE.program;
    media.hidden = false;
    media.innerHTML = `<div class="m-ph profile-bg"><div class="m-avatar">${avatarHtml()}</div></div>`;
    text.innerHTML = `<dl class="info">${PROFILE.details.map((d) => `<div><dt>${esc(d[0])}</dt><dd>${esc(d[1])}</dd></div>`).join("")}</dl>`;
    nav.hidden = true;
    return;
  }
  if (modal.si === -1) {                       // intro
    kick.textContent = "About";
    title.textContent = INTRO.title;
    cap.hidden = true;
    text.innerHTML = INTRO.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("");
    nav.hidden = true;
    return;
  }
  const s = SECTIONS[modal.si], items = itemsFor(modal.si), it = items[modal.ii];
  nav.hidden = false;
  kick.textContent = s.title;
  if (it.kind === "text") {
    title.textContent = "My reflection";
    cap.hidden = true;
    text.innerHTML = s.write.map((p) => `<p>${esc(p)}</p>`).join("") +
      `<h4>------</h4><ul>${s.prompts.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>`;
  } else {
    media.hidden = false;
    title.textContent = it.label;
    cap.textContent = it.caption;
    if (it.kind === "image") {
      media.innerHTML = `<img src="${esc(it.src)}" alt="${esc(it.label)}: ${esc(it.caption)}">`;
    } else {
      media.innerHTML = `<div class="m-ph" style="--h:${hue(modal.si)}"><b>${esc(it.label)}</b><span>Empty slot. Add your picture as ${esc(it.hint)}, then set its src in script.js.</span></div>`;
    }
  }
  $("#mPos").textContent = (modal.ii + 1) + " / " + items.length;
  $("#mPrev").disabled = modal.ii === 0;
  $("#mNext").disabled = modal.ii === items.length - 1;
}
function openModal(si, ii, opener) {
  modal.si = si; modal.ii = ii; modal.opener = opener || null;
  showItem();
  $("#modal").hidden = false;
  document.documentElement.style.overflow = "hidden";
  $("#mClose").focus();
}
function closeModal() {
  $("#modal").hidden = true;
  document.documentElement.style.overflow = "";
  if (modal.opener) modal.opener.focus();
}
function step(d) {
  if (modal.si < 0) return;
  const n = itemsFor(modal.si).length;
  const next = modal.ii + d;
  if (next < 0 || next >= n) return;
  modal.ii = next;
  showItem();
}
function setupModal() {
  document.addEventListener("click", (e) => {
    const c = e.target.closest(".card");
    if (c) { openModal(Number(c.dataset.s), Number(c.dataset.i), c); return; }
    if (e.target.id === "modal") closeModal();
  });
  $("#moreInfo").addEventListener("click", (e) => openModal(-1, 0, e.currentTarget));
  $("#mClose").addEventListener("click", closeModal);
  $("#mPrev").addEventListener("click", () => step(-1));
  $("#mNext").addEventListener("click", () => step(1));
  document.addEventListener("keydown", (e) => {
    if ($("#modal").hidden) return;
    if (e.key === "Escape") closeModal();
    else if (e.key === "ArrowLeft") step(-1);
    else if (e.key === "ArrowRight") step(1);
    else if (e.key === "Tab") {
      const f = ["#mClose", "#mPrev", "#mNext"].map((s) => $(s)).filter((b) => b && !b.disabled && b.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
}

/* Top bar background and active section */
function setupScroll() {
  const bar = $("#topBar"), nav = $("#nav");
  const links = $$("#nav a");
  const secs = links.map((a) => document.getElementById(a.dataset.sec));
  let ticking = false;
  function update() {
    ticking = false;
    bar.classList.toggle("solid", window.scrollY > 40);
    const y = window.scrollY + window.innerHeight * 0.35;
    let cur = null;
    secs.forEach((s) => { if (s.offsetTop <= y) cur = s.id; });
    links.forEach((a) => {
      const on = a.dataset.sec === cur;
      a.classList.toggle("on", on);
      if (on) nav.scrollLeft = Math.max(0, a.offsetLeft - nav.clientWidth / 3);
    });
  }
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}

function setupProfile() {
  const btn = $("#profileBtn");
  btn.innerHTML = avatarHtml();
  btn.setAttribute("aria-label", "Open profile of " + PROFILE.name);
  btn.addEventListener("click", () => openModal(-2, 0, btn));
}

renderRows();
setupProfile();
setupModal();
setupScroll();

/* ------------------------------------------------------------
   YOUR STUFF GOES HERE. This is the only file you need to edit.
   Put your pictures in a folder called "art", then add their names below.
   ------------------------------------------------------------ */
const ME = {
  name: "Léa",
  hello: "Hi, I'm Léa!",
  about: ["I'm an Honours Cognitive Science student at McGill with a concentration in computer science. I like questions that sit between how people think and how machines behave, and I'm also interested in law, especially where it meets technology."],
  // the character sheet in About me. stats go up to 10 (11 is a joke)
  sheet: {
    now: ["Class", "Cognitive science student"],
    next: ["Next class", "Hopefully law school or research"],
    from: ["Places I've lived", "France, China and Canada"],
    speaks: ["Speaks", "French, English and Chinese"],
    stats: [["Creativity", 10], ["Logic and maths", 10], ["Perfectionism", 11], ["Waking up early", 1], ["Typing without typos", 0]],
    log: [
      ["Main quest: law", "I'd love to work in criminal law or tech law. Ace Attorney got me hooked as a kid, and it stuck because I can't let unfair things slide. Next step: the LSAT."],
      ["Always making something", "A drawing, a game, an app, or a whole town. I'm just as happy with a sketchbook as with a good logic or maths problem."],
      ["Certified cat person", "I have two cats. You're playing as one of them: meet Chopper."],
      ["Favourite game", "I'm obsessed with the Resident Evil series, and nothing beats the original Resident Evil 4."],
      ["Music taste: all over the place", "Pierce the Veil, System of a Down, Daft Punk, Radiohead and Lana Del Rey. No, they don't go together. Yes, I love them all."],
    ],
    // the first column of the serious side. The longer lists are in facts below it
    school: [
      ["McGill University, Montreal", "Honours Cognitive Science, with a concentration in computer science. Graduating in 2028."],
      ["French high school in Beijing", "Lycée Français International de Pékin, with specialties in maths and physics-chemistry."],
    ],
  },
  facts: [
    ["Education", "McGill University, Montreal. Bachelor of Arts and Science, Honours Cognitive Science, computer science concentration. Graduating in 2028."],
    ["High school", "Lycée Français International de Pékin (LFIP), Beijing. French high school, with specialties in maths and physics-chemistry."],
    ["Courses", "Artificial Intelligence, Data Structures and Algorithms, Discrete Mathematics, Probability, Linear Algebra, Calculus I to III, Cognition, Behavioral Neuroscience and Introduction to Neuroscience."],
    ["Languages", "Fluent in French, English and Chinese."],
    ["Interests", "AI evaluation research, AI ethics, human cognition and how it connects to technology and computers, and law, especially tech law and criminal law. Outside of school, my number one hobby is art, especially game art."],
  ],
  // The Skills page in About me.
  skills: [
    ["Code", "Python, Java, C, C++, JavaScript, SQL and Bash."],
    ["AI and data", "Claude API, MediaPipe, OpenCV, scikit-learn, Pandas, NumPy and MySQL."],
    ["Research", "Experimental design, user studies, usability testing, participant coordination and data collection."],
    ["Robotics", "LiDAR, Raspberry Pi, ESP32 and PlatformIO."],
    ["Web and design", "HTML, HTML Canvas, CSS, FastAPI, Firebase, Figma, Canva, interface design, Git and Linux."],
    ["Art", "Procreate and Photoshop."],
  ],
  contact: "I'm looking for research and tech roles in human-computer interaction, human-robot interaction and AI.",
  email: "leahe1129@gmail.com",
  links: [                         // name, address
    ["LinkedIn", "https://www.linkedin.com/in/lea-he05/"],
    ["GitHub", "https://github.com/leahe05"],
  ],
};
// The museum and the art tab. The first one gets the big frame in the pink room.
// Each picture is there twice: art/name.webp is the big one, art/name-small.webp is for the frames and the list.
// say: what the animals in the museum say when they look at it. {c} turns into their own little catchphrase.
const ART = [
  { title: "Ranni", made: "Elden Ring fan art", note: "My big piece for now.", img: "art/ranni.webp", say: "She looks so mysterious. I wonder what she's thinking about {c}." },
  { title: "Fluttershy", made: "My Little Pony fan art", note: "", img: "art/fluttershy.webp", say: "Aww, look at all the butterflies! She looks so gentle {c}." },
  { title: "Fluttershy as a human", made: "Work in progress", note: "", img: "art/fluttershy-human.webp", say: "Her outfit is so elegant. Do you think that bag would suit me {c}?" },
  { title: "Gwen", made: "League of Legends fan art, work in progress", note: "", img: "art/gwen.webp", say: "I love her curls! They look so bouncy {c}." },
  { title: "Leon", made: "Resident Evil fan art", note: "", img: "art/sketch.webp", say: "Oh, that's Leon! He's Léa's husband. They're so cute together {c}." },
  { title: "Leon in a suit", made: "Resident Evil fan art", note: "", img: "art/sketch-suit.webp", say: "Leon looks so handsome in his suit. That's from his wedding with Léa {c}!" },
];
// The workshop. The first five each get an easel.
const PROJECTS = [
  { title: "MinimEyes", text: "An AI agent that speaks first, for patients who can only move their eyes.", icon: "pics/i_minimeyes.webp", pics: ["pics/minimeyes.webp", "pics/nurse.webp"], caption: "What the patient sees, and what the nurse sees.",
    parts: [
      ["The problem", "Some patients with ALS or locked-in syndrome can only move their eyes. If they're too warm at 2 AM, they can't tell anyone. They wait for someone to notice."],
      ["How it works", "The agent notices things like the time, the room temperature and whether the patient is awake, then asks one useful question: “You seem to be awake. Too warm?” The patient answers by looking left, center or right and raising their eyebrows at an ordinary webcam. If they say yes, it turns on the real fan or lamp, checks if that helped, and calls the nurse if it didn't."],
      ["What makes it different", "It's proactive. Instead of waiting for the patient to ask, the agent speaks first. It also learns their routines, and needs no special eye-tracking hardware."],
      ["My part", "The agent, the gaze classification and the patient screen. We were a team of 4 and built it in under 48 hours at McGill CodeJam 16."],
    ], made: "Python, JavaScript, Claude API, MediaPipe, k-nearest neighbors",
    links: [["Watch the demo video", "https://www.youtube.com/watch?v=xO-heRdDVAc"], ["GitHub", "https://github.com/leahe05/MinimEyes"]] },
  { title: "LSAT journal", text: "I'm going to take the LSAT, the law school admission test, so I made my own wrong answer journal for it, with a Chrome extension. Click the cat on a question you missed, and it lands in your journal already typed out.", pics: ["pics/lsat-desk.webp", "pics/lsat-clip.webp"], icon: "pics/i_lsat.webp", caption: "The desk is the home page: every object opens something. The other picture is the extension, clipping a made-up question.",
    parts: [
      ["The problem", "Keeping a journal of your wrong answers helps you see what you keep getting wrong. But it's tedious: you type out the whole question and its choices by hand, then figure out which question type it is. It takes so long that you stop doing it."],
      ["How it works", "Send it a screenshot and the app does the boring part. It reads the question, types it out with the choices and finds the question type. You only check for typos, mark the right answer, and write why you missed it and what to remember."],
      ["The Chrome extension", "Taking screenshots was still annoying, so I made an extension. On a practice question, you click the cat and it takes the picture. If the question is too long for your screen, it zooms out until everything fits, then puts your zoom back. If there are menus or comments in the way, you draw a box around the part you want. It only takes a picture when you ask it to."],
      ["What makes it different", "It's built around the journal, and everything else comes from it. Practice tests are made from the questions you missed, your notes stay hidden until you finish, and stats show which question types you miss the most. A missed question comes back after 1 day, then 3, 7, 14, 30 and 60 days."],
      ["Planning the week", "Retests that are due can go on your week by themselves, and the planner can sync with Google Calendar."],
    ], made: "HTML, CSS, JavaScript, Chrome extension, Firebase, Google Calendar, Tesseract for reading screenshots",
    links: [["Open the app", "https://leahe05.github.io/LSAT-wrong-answer-journal/"], ["Watch the demo", "https://leahe05.github.io/LSAT-wrong-answer-journal/video/demo.mp4"], ["GitHub", "https://github.com/leahe05/LSAT-wrong-answer-journal"]] },
  { title: "Drip Advisor", text: "A Chrome extension that shows how sustainable a fashion brand is while you shop.", icon: "pics/i_drip.webp", pics: ["pics/dripadvisor.webp"],
    parts: [
      ["The problem", "Sustainability ratings exist, but they're spread over different websites. Nobody stops in the middle of shopping to look them up."],
      ["How it works", "Open it on a brand's website and it shows the score. If the brand isn't in our database yet, it scrapes the Good On You rating and the B Corp page, then saves them for next time."],
      ["What makes it different", "The rating comes to you, right where you're about to buy."],
      ["My part", "I helped build the web scraping, designed the interface in Figma and built it in HTML, CSS and JavaScript. We tested it on 10+ websites."],
    ], made: "Python, BeautifulSoup, FastAPI, JavaScript, Figma",
    links: [["GitHub", "https://github.com/liabrahami/drip-advisor"]] },
  { title: "Yelp dataset analysis", text: "A Python pipeline that takes a linked sample of about 150,000 rows from Yelp's open dataset and loads it into MySQL: 1,000 businesses across 5 tables, ready to explore with SQL.", pics: ["pics/yelp.webp"],
    parts: [], made: "Python, SQL, MySQL", links: [["GitHub", "https://github.com/leahe05/Yelp-SQL"]] },
  { title: "Goblet Gobblers AI", text: "An AI that plays Goblet Gobblers, a bit like tic-tac-toe where big pieces can swallow small ones. It never lost a game to any of the course's four bots.", icon: "pics/i_gobblers.webp", pics: ["pics/gobblers1.webp", "pics/gobblers2.webp"], caption: "A real game against the course's alpha-beta bot. Our AI is blue. In the second picture, it has just won with four down the last column.",
    parts: [
      ["The game", "Two players, a 4 by 4 board, and pieces in three sizes. You win with four in a row. A bigger piece can cover a smaller one, and you can move pieces that are already on the board. The catch: lift the wrong piece and you might uncover your opponent's winning line."],
      ["How it works", "The AI imagines its moves, the other player's replies, its own replies to those, and so on. There are about 44 moves to choose from each turn, so it can't check everything. It skips the branches a good opponent would never allow, tries the most promising moves first and remembers positions it has already seen. That lets it look about 5 moves ahead in 1.7 seconds, when the limit is 2."],
      ["The results", "Random and greedy bots: 30 wins out of 30 each.", "The course's MCTS bot: 26 wins and 4 draws.", "The course's alpha-beta bot: 16 wins and 14 draws.", "It also beat us when we played against it."],
      ["What I learned", "Test every idea, even the ones that sound smart. We tried 15 changes in controlled games and only kept 5. The rest made it slower or worse, or changed nothing."],
      ["My part", "I wrote all the code, except the first version of the function that scores a position, which I then reworked. It was a team project, for COMP 424, Artificial Intelligence, at McGill in Fall 2026."],
    ], made: "Python, NumPy, minimax with alpha-beta pruning", links: [] },
];
// My first portfolio, which I don't use anymore. It hides in the workshop: one of the canvases in the corner is not like the others.
const CLOSET = "https://leahe05.github.io/Lea-s-Closet/";
// The school. spot: which thing in the classroom it belongs to.
const EXPERIENCE = [
  { spot: "board", title: "Does repeating something make AI overuse it?", when: "My own study, planned for Winter 2027 with Prof. Joseph Vybihal", short: "My AI memory study",
    parts: [
      ["The problem", "Chatbots like ChatGPT, Claude and Gemini now save details about you and carry them into new conversations. That helps when the detail matters: if you're vegetarian, you want dinner ideas without meat. But the same detail can also show up where it has no place. You ask for help with a Python error, and the answer brings up your diet.", "Researchers call this over-personalization. Recent benchmarks show that it happens, but not why some details get overused while others are left alone. That's the gap I want to study."],
      ["Research question", "Does the number of times a user mentions a personal detail predict how often an AI model brings it up when it is not relevant?"],
      ["How I'll test it", "I'll build the memory myself, so I control exactly what each model knows about a made-up user. Then I'll ask questions where the detail shouldn't matter, and count how often it comes up anyway."],
      ["What I'll change", "How often: the detail comes up in 1, 3, 5 or 10 past conversations.", "Which model: Anthropic, OpenAI, Google and Microsoft.", "How long ago: 0, 5 or 20 conversations back, if I have time."],
      ["My hypothesis", "My prediction comes from ACT-R, a theory of human memory: things you meet more often come to mind more easily. So I expect overuse to go up with repetition, then level off. I expect it in every model, but not equally."],
      ["Where it stands", "No results yet. The proposal is written and the study starts in Winter 2027."],
    ], made: "Python, experimental design, ACT-R, logistic regression" },
  { spot: "robot", title: "R1D4, a robot that finds its way", when: "Prometheus Lab, McGill, August to December 2026, with Prof. Joseph Vybihal", short: "R1D4, the robot",
    pics: ["pics/map.webp", "pics/mapcode.webp"], caption: "Our abstract map. White is free, red is a wall, and the blue arrow is the robot. Next to it, the same room as the robot sends it.",
    parts: [
      ["The problem", "A robot can only be useful in a building if it knows where it is, what's around it and how to get through a door. R1D4 had a camera and a LiDAR sensor, but no lasting map of the room it was in."],
      ["How it works", "The robot scans the room, and the scan becomes a map made of squares: free space, wall, door or unknown. The room stays still and the robot moves around in it, like on a floor plan. Each square is then saved as a single character, so the whole map is small enough to send to a server quickly."],
      ["My part", "I worked on localization. I started the abstract map and built a demo to show how it should behave. I tested how the map reacts when the robot moves, set up how it sends and receives data, and made sure movement commands get through. I also helped with navigation, like finding open directions with LiDAR and approaching doors."],
      ["Where it ended", "The demo works. In basic tests, the robot found a door, drove toward it and stopped in time. Its wheels still drift, so it can miss the door and the map slips when it turns. That's for the next team to fix."],
    ], made: "Python, LiDAR, PyGame, Raspberry Pi, ESP32" },
  { spot: "shelf", title: "ShelfScout: navigation for blind users", when: "Shared Reality Lab, McGill, since August 2026", short: "ShelfScout",
    parts: [
      ["The project", "ShelfScout is an assistive navigation system for blind and visually impaired people. The details aren't public yet, so I'll keep it short."],
      ["My part", "I've run about 20 research sessions so far. I guide participants through the study, collect the data, and report what's confusing or hard to use so the team can improve it. I also coordinate the French-speaking participants on my own."],
    ], made: "User studies, usability testing, data collection" },
  { spot: "computer", title: "Care Through Tech", when: "VP Events and Logistics, McGill chapter, since September 2026", short: "Care Through Tech",
    parts: [
      ["The mission", "Care Through Tech is a Canadian nonprofit that works to close the digital divide. It gets refurbished devices to people living in shelters, so they can reach health care, support and the people they know."],
      ["My role", "I come up with events and I make them happen, from the first idea to the day itself. In Fall 2026, I organized our thrift fundraiser, with all proceeds going to Care Through Tech. I also coordinate workshops with community shelters so more people can learn to use technology."],
    ], links: [["Visit Care Through Tech", "https://carethroughtech.ca/"]] },
  { spot: "globe", title: "McGill Ventures", when: "Events Associate, since September 2026", short: "McGill Ventures",
    parts: [
      ["The mission", "McGill Ventures is McGill's student-run venture capital and startup club. It helps students get into venture and startups, and gives student founders hands-on support."],
      ["My role", "I co-plan events and come up with ideas for them. I also help secure sponsors, venues, catering, VCs and founders."],
      ["Events I helped with", "Demo Day 2026: our flagship fall event at Espace CDPQ, with startup pitches and a panel. It sold out, with over 150 people.", "Financing Innovation, with PolyFinances: a networking night and fireside chat with Harley Finkelstein, President of Shopify. More than 250 people came.", "Smaller events: info sessions and co-working sessions during the semester."],
    ], links: [["Visit McGill Ventures", "https://www.mcgillvc.ca/"]] },
  { spot: "trophy", title: "Awards and hackathons", when: "", short: "Awards and hackathons",
    parts: [
      ["Chemistry Olympiads", "2nd place among French international schools in the AEFE network, 2023."],
      ["Hackathons", "McGill CodeJam 16, McGill Game Jam 2026 and McGill CodeJam 15."],
    ] },
];
// The cinema. These roll on the big screen. what, who, address
const CREDITS = [
  ["A town by", "Léa", ""],
  ["Starring", "Chopper, Léa's cat", ""],
  ["Town, houses and furniture", "Cozy Town and Cozy Interior by Shubibubi", "https://shubibubi.itch.io/"],
  ["Animals, fish and feelings", "Sprout Lands by Cup Nooble", "https://cupnooble.itch.io/"],
  ["Music", "Etirwer by Kistol", "https://opengameart.org/comment/25040"],
  ["Music box", "It's not Undertale by PaulinusDavis", "https://opengameart.org/node/126759"],
  ["Footsteps", "Minetest Game, CC BY-SA 3.0", "https://github.com/luanti-org/minetest_game"],
  ["Skill logos", "Devicon and Simple Icons", "https://devicon.dev/"],
  ["Letters", "Redaction, Atkinson Hyperlegible and Varela Round", "https://fonts.google.com/"],
  ["", "Thank you for visiting!", ""],
];

// Your CV, for the little page on Chopper's photo in About me. To update it, replace the file. Leave "" to take the page away.
const CV = "cv/Lea_He_CV.pdf";

// The guestbook's Firebase project. These two are public, like in every Firebase site: the rules in Firestore protect the notes.
// Everyone sees a new note right away. To hide one, open it in Firestore (collection "notes") and change "shown" to false, or delete it.
// Leave project empty to get the notes by email instead.
const GUESTBOOK = { project: "lea-s-closet", key: "AIzaSyBTvH47oPDu77z9VZhzBU1AATrf3o4dD8k" };

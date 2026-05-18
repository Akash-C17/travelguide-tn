import tourImg01 from "../images/tour-img01.jpg";
import tourImg02 from "../images/tour-img02.jpg";
import tourImg03 from "../images/tour-img03.jpg";
import tourImg04 from "../images/tour-img04.jpg";
import tourImg05 from "../images/tour-img05.jpg";
import tourImg07 from "../images/tour-img07.jpg";
import blogImg01 from "../images/blog-img01.jpg";

const blogs = [
  {
    _id: "01",
    id: "01",
    title: "Decoding Madurai's Meenakshi Amman Temple Gopurams",
    category: "Temple Guide",
    content: `Rising above the ancient city of Madurai, the Meenakshi Amman Temple is a living marvel of Dravidian architecture and unbroken cultural devotion. Spanning 14 acres along the southern bank of the Vaigai River, the complex is guarded by fourteen soaring gopurams adorned with thousands of vibrantly painted stucco figures depicting deities, celestial dancers, and mythic tales.

    Inside the temple walls, visitors step into the serene Potramarai Kulam (Golden Lotus Tank), historically a meeting place for Sangam-era Tamil poets to test literary works. Beyond it lies the Aayiram Kaal Mandapam, the famed Thousand Pillar Hall built in the 16th century, whose 985 intricately carved granite columns include musical pillars that resonate with classical Carnatic notes when tapped.

    Guide Tip: Arrive before 6:00 AM for the morning Palliarai procession or stay until 9:00 PM to witness the nightly temple ceremony, and dress modestly in traditional attire or covered shoulders and knees.`,
    author: "Arjun Sundaram",
    date: "2026-04-12",
    createdAt: "2026-04-12T08:00:00Z",
    photo: tourImg01,
    comments: [
      {
        username: "Divya Narayanan",
        comment: "The tip about the 6 AM procession and musical pillars was super helpful on our Madurai trip!",
        createdAt: "2026-04-18T10:15:00Z",
      },
      {
        username: "Suresh Babu",
        comment: "Best architectural breakdown of the Nayak-era gopurams.",
        createdAt: "2026-04-22T14:40:00Z",
      },
    ],
    featured: true,
  },
  {
    _id: "02",
    id: "02",
    title: "Great Living Chola Temples: Thanjavur's Granite Marvel",
    category: "UNESCO Heritage",
    content: `Completed in 1010 CE under Emperor Raja Raja Chola I, the Brihadeeswarar Temple (Peruvudaiyar Kovil) in Thanjavur stands as one of the greatest engineering triumphs of medieval Asia. Its 216-foot hollow granite vimana rises cleanly into the sky without a drop of mortar, topped by a single octagonal stone shikhara weighing roughly 80 tons.

    Surrounding the courtyard are royal Tamil inscriptions chronicling Chola temple administration, bronze casting guilds, musicians, and land grants—making the granite walls a literal stone archive of 11th-century Tamil society. Look closely inside the ambulatory corridor to spot rare Chola-era murals hidden beneath later Nayak frescoes.

    Guide Tip: Visit in the late afternoon when low golden sunlight sets the sandstone-toned granite glowing against clear delta skies, and pair your visit with Darasuram's Airavatesvara Temple nearby.`,
    author: "Dr. Malathi Rajagopal",
    date: "2026-04-06",
    createdAt: "2026-04-06T09:30:00Z",
    photo: tourImg02,
    comments: [
      {
        username: "Prakash Velu",
        comment: "Pairing Thanjavur with Airavatesvara at Darasuram was the best decision!",
        createdAt: "2026-04-14T17:20:00Z",
      },
    ],
    featured: true,
  },
  {
    _id: "03",
    id: "03",
    title: "Mahabalipuram Monument Circuit: From Shore Temple to Pancha Rathas",
    category: "Monuments",
    content: `Just an hour south of Chennai along the scenic East Coast Road lies Mamallapuram, the bustling 7th-century port city of the Pallava dynasty. Here, master sculptors experimented with rock-cut architecture, transitioning from cave mandapams to monolithic chariots and freestanding structural temples.

    Begin at sunrise at the Shore Temple, where twin shrines to Shiva and Vishnu face the waves of the Bay of Bengal. Continue inland to the world's largest open-air bas-relief, the Descent of the Ganges, carved across two massive boulders, before walking around Krishna's Butterball and the five monolithic Pancha Rathas.

    Guide Tip: Buy a single ASI composite ticket at the Shore Temple gate so you can enter Pancha Rathas without waiting in a second queue.`,
    author: "Karthikeyan P.",
    date: "2026-03-28",
    createdAt: "2026-03-28T07:45:00Z",
    photo: tourImg03,
    comments: [
      {
        username: "Elena Mathew",
        comment: "Sunrise light on the Shore Temple waves is truly unforgettable.",
        createdAt: "2026-04-03T11:05:00Z",
      },
    ],
    featured: true,
  },
  {
    _id: "04",
    id: "04",
    title: "Kanyakumari Memorials: Where Three Oceans Meet",
    category: "Memorials",
    content: `At the tip of the Indian subcontinent, Kanyakumari offers a rare geographic and cultural spectacle: watching the sun rise and set over the confluence of the Bay of Bengal, the Indian Ocean, and the Arabian Sea. Just 500 meters offshore stand two monumental granite tributes on twin rocky islets.

    The Vivekananda Rock Memorial, built in 1970, blends Chola, Pallava, and Belur architectural styles on the rock where Swami Vivekananda attained deep spiritual clarity in 1892. Beside it rises the 133-foot Thiruvalluvar Statue—its 38-foot pedestal representing the 38 chapters of Virtue (Aram) and 95-foot statue representing Wealth and Love in the Thirukkural.

    Guide Tip: Back on the mainland, step inside the Gandhi Memorial Mandapam, designed so sunlight falls directly on the central urn pedestal every October 2nd.`,
    author: "Meenakshi Sundaresan",
    date: "2026-03-19",
    createdAt: "2026-03-19T12:00:00Z",
    photo: tourImg04,
    comments: [],
    featured: false,
  },
  {
    _id: "05",
    id: "05",
    title: "Sacred Island of Rameswaram & the Ghost Town of Dhanushkodi",
    category: "Pilgrimage & Heritage",
    content: `Linked to mainland Tamil Nadu by the dramatic Pamban Bridge, Rameswaram Island is home to the Ramanathaswamy Temple, celebrated across India for its awe-inspiring 1,212-pillar third corridor—the longest temple corridor in the world. Its painted ceilings and perspective alignments create a mesmerizing sense of infinity.

    Beyond the temple gates, drive down the narrow sandbar flanked by calm Gulf of Mannar waters on one side and turbulent Bay of Bengal surf on the other until you reach Dhanushkodi, the atmospheric coastal town reshaped by the 1964 cyclone.

    Guide Tip: Start at Agni Theertham early morning before entering the temple corridors, and plan Dhanushkodi before 4:30 PM when coastal entry closes.`,
    author: "Vigneshwaran S.",
    date: "2026-03-10",
    createdAt: "2026-03-10T10:15:00Z",
    photo: tourImg05,
    comments: [],
    featured: false,
  },
  {
    _id: "06",
    id: "06",
    title: "Chennai's Literary & Historic Memorials: Valluvar Kottam to Marina",
    category: "Memorials",
    content: `Chennai is far more than a bustling coastal metropolis—it preserves monumental tributes to Tamil philosophy, statecraft, and classical arts. At the heart of Nungambakkam rises Valluvar Kottam, a majestic 39-meter stone chariot modeled on the grand temple car of Thiruvarur. Inside its auditorium, all 1,330 couplets of the Thirukkural are carved onto granite pillars.

    Pair Valluvar Kottam with a breezy late-afternoon heritage drive down Marina Beach past the Victory War Memorial, Anna Memorial, MGR Memorial, and the historic Fort St. George museum complex.

    Guide Tip: Combine this memorial trail with an evening filter coffee and temple walk in nearby Mylapore.`,
    author: "Sandhya Venkat",
    date: "2026-02-25",
    createdAt: "2026-02-25T16:20:00Z",
    photo: tourImg07,
    comments: [
      {
        username: "Rohan Deshmukh",
        comment: "Seeing all 1,330 Thirukkural couplets inscribed inside Valluvar Kottam was inspiring.",
        createdAt: "2026-03-04T09:10:00Z",
      },
    ],
    featured: false,
  },
  {
    _id: "07",
    id: "07",
    title: "Chettinad Heritage Mansions & Athangudi Craft Trail",
    category: "Heritage Monuments",
    content: `Tucked away in Sivaganga district between Madurai and Thanjavur lies Chettinad, famed for its palatial 19th-century heritage mansions built with Burma teak, Italian marble, Belgian glass, and intricate lime-plaster work. Villages like Kanadukathan and Karaikudi preserve entire streets of grand courtyard homes.

    Nearby in Athangudi, traditional artisans still hand-craft vibrant geometric floor tiles using local sand, white cement, and natural oxides pressed onto glass frames and sun-cured in rural courtyards.

    Guide Tip: Book a guided heritage lunch inside a restored Chettinad mansion to savor authentic pepper chicken, kavuni arisi, and freshly ground spices.`,
    author: "Nandini Chettiar",
    date: "2026-02-14",
    createdAt: "2026-02-14T11:30:00Z",
    photo: blogImg01,
    comments: [],
    featured: false,
  },
];

export default blogs;

/* =====================================================================
   SITE FILE  -  shared by every page (menu, logo, project list, search)
   =====================================================================
   This is the only file to edit when you add a project:
   copy one { ... } block in "projects" (or "commercial"), paste it below, change the values.
   The tables on the Work page and the search in the menu update by themselves.

   Rules:
     - Keep the quotation marks "like this" and the commas at line ends.
     - Links are written relative to the site root and end in the file name,
       e.g. "work/gmr/index.html" (so they also work when you open the files
       straight from your computer).
   ===================================================================== */
const SITE = {

  navSearch: false,                      // the search in the menu. true = shown (worth it once the lists grow)
  title: "PANG",                                     // small title next to the logo, top left on every page

  logo: { src: "", alt: "Home", mark: "globe" },

  discogs: "https://www.discogs.com/artist/7284073-Francisco-Ant%C3%A3o",
                                         // Discogs credits page. The Discography page links to it,
                                         // unless a release has its own "discogs" address below
                                         // empty src = the drawn mark: "globe", "registration" or "lens"
                                         // or a small square SVG/PNG with transparent background, e.g. "id/logo.svg"

  /* ---- MENU:  [ "text", "link" ]  ----------------------------------- */
  /* a third part makes a sub-list that folds open under that line:      */
  /*   "projects"          = the project list below                      */
  /*   [ ["text","link"] ] = a list written here                         */
  /* with link "" the line only opens the sub-list; with a link (e.g.    */
  /* "work/index.html") the text opens that page and the small arrow opens the list */
  menu: [],                              // empty: no sections in the bar (the landing sheet holds everything).
                                         // To bring them back: ["Discography", "discography/index.html"], ["Work", "work/index.html"], ["About", "about/index.html"]

  /* ---- PROJECTS: one block per project page -------------------------- */
  /* Feeds the first table on the Work page and the search in the menu.    */
  /* The table lists them in this order (first here = top row).            */
  /*   title, artist, role, year : shown in the table                      */
  /*   all of them, plus format and premiere : the sheet under the image   */
  /*   id      : a short name; with it the project opens in full in the    */
  /*             middle of the sheet (credits, presentations, text, images) */
  /*   credits, presentations, text, images : the full view (optional)    */
  /*   link    : an outside page instead, if ever needed ("" = none)       */
  /*   image   : preview image on the Work page, relative to the site root */
  /*   keywords: extra words for the search only (not shown)               */
  /* A project without a page yet: leave link "" (listed, not clickable).  */
  projects: [
    {
      title: "Agora baixou o sol", artist: "Luísa Saraiva", role: "Sound direction", format: "Dance", year: "2026",
      premiere: "Radial System, Berlin (DE)",
      link: "",
      id: "agora-baixou-o-sol",          // opens in the middle of the sheet; also the address: index.html#agora-baixou-o-sol
      credits: [
        ["Choreography and performance", "Luísa Saraiva"],
        ["Lighting design", "Letícia Scrkycky"],
        ["Instrument", "Inês Tartaruga Água"],
        ["Costume design", "Isabelle Lange"],
        ["Dramaturgical support", "Bibi Dória"],
        ["Production", ["Bactéria Associação Cultural", "parasites projects"]],
        ["Co-production", ["DDD – Festival Dias da Dança", "PACT Zollverein"]],
        ["Duration", "60 min"],
        ["Photo", "Dinis Santos"]
      ],
      presentations: [
        ["May 2026", "Radial System, Berlin (DE), premiere"],
        ["Apr 2026", "Festival DDD, Porto (PT), pre-premiere"],
        ["Oct 2026", "Teatro do Bairro Alto, Lisboa (PT)"]
      ],
      text: [
        "A solo by Luísa Saraiva. The title comes from a traditional song from the northwest of Portugal, sung at the end of the working day. The piece works with loss, time and ageing, and with dance as a means of belonging, resistance and pleasure.",
        "Sound direction covers the composition, a multichannel soundscape built from original music and field recordings, and its implementation in each venue.",
        "Copper props on stage act as resonating bodies, driven by the sound system. Three dubplates were composed, mixed and mastered for the piece and enter the stage as objects.",
        "The sound is performed live. Material is triggered and moved through the speaker system in response to the performer's movement, so the position and density of the sound follow the choreography as it unfolds."
      ],
      images: ["work/agora-baixou-o-sol/imgs/01.jpg"],   // the first is the main one; add more and they show as thumbnails
      image: "work/agora-baixou-o-sol/imgs/cover.jpg",
      keywords: "agora solo ddd radial teatro bairro alto"
    },
    {
      title: "RedSkyFalls", artist: "Alexandre Estrela", role: "AV implementation", format: "Installation", year: "2026",
      premiere: "Portugal Pavilion, Venice Biennale",
      link: "",
      id: "redskyfalls",
      credits: [
        ["Artist", "Alexandre Estrela"],
        ["Curators", "Ana Baliza, Ricardo Nicolau"],
        ["Commissioner", ["Américo Rodrigues", "Direção-Geral das Artes (DGARTES)"]],
        ["Exhibition", ["61st International Art Exhibition", "La Biennale di Venezia"]],
        ["Venue", ["Portugal Pavilion, Fondaco Marcello", "Venice (IT)"]],
        ["Support", "Fundação EDP"]
      ],
      presentations: [
        ["Apr–May 2026", "Installation"],
        ["9 May–22 Nov 2026", "Exhibition"]
      ],
      text: [
        "RedSkyFalls is Alexandre Estrela's installation for the Portugal Pavilion at the 61st Venice Biennale. It works as a cybernetic system that reacts in real time, through sound and image, to seismic activity around the planet.",
        "Implementation of the multichannel AV systems in the pavilion, during the installation period from April to May 2026."
      ],
      images: ["work/redskyfalls/imgs/01.jpg"],
      imageFit: "contain",               // a poster: shown whole, not cropped to the frame
      image: "work/redskyfalls/imgs/cover.jpg",
      keywords: "red sky falls venice biennale portugal pavilion fondaco marcello"
    },
    {
      title: "Bocarra", artist: "Luísa Saraiva", role: "Sound direction", format: "Dance", year: "2024",
      premiere: "",
      link: "",
      image: "",
      keywords: "pact zollverein alkantara ddd manufacture"
    },
    {
      title: "Tirana", artist: "Luísa Saraiva", role: "Sound dramaturgy", format: "Performance", year: "2022",
      premiere: "",
      link: "",
      image: "",
      keywords: "serralves museu como performance"
    },
    {
      title: "Lago Libidinal", artist: "Jonathan Saldanha", role: "Sound design, Software Dev", format: "Stage", year: "2022",
      premiere: "Rivoli, Teatro Municipal do Porto (PT)",
      link: "",
      id: "lago-libidinal",
      credits: [
        ["Direction, music", "Jonathan Saldanha"],
        ["Dramaturgy", ["Catarina Miranda, Lendl Barcelos", "Francisco Antão, Letícia Skrycky", "Jonathan Saldanha"]],
        ["Choreography direction", "Catarina Miranda"],
        ["Sound design, software development", "Francisco Antão"],
        ["Lighting design", "Letícia Skrycky"],
        ["Multichannel sound system", "José Arantes"],
        ["Production", "SOOPA"],
        ["Co-production", ["Teatro Municipal do Porto", "Centro Cultural de Belém"]],
        ["Photo", "Pedro Sardinha, Sara Sofia de Melo"]
      ],
      presentations: [
        ["Jun 2022", "Rivoli, Porto (PT), premiere"],
        ["Jul 2022", "CCB, Lisboa (PT)"],
        ["Aug 2021–May 2022", "Index Festival, Scale Travels, INL & gnration, Braga (PT)"]
      ],
      text: [
        "A stage installation and concert by Jonathan Saldanha. The stage is a vivarium for humans and sound, built around the fluorescent surface of a toxic lake inhabited by microscopic systems: bacteria, fungi, interdependent networks.",
        "The lake runs as a network. Data on lithium extraction and financial markets is processed by a fungus-inspired model, and its state drives the light, sound and colour acting on the audience.",
        "Work covers sound design, software development and dramaturgy. For Scale Travels, at INL and gnration, it extended to 3D modelling and video. Sound is diffused through a multichannel system around the room."
      ],
      images: ["work/lago-libidinal/imgs/01.jpg", "work/lago-libidinal/imgs/02.jpg", "work/lago-libidinal/imgs/03.jpg", "work/lago-libidinal/imgs/04.jpg", "work/lago-libidinal/imgs/05.jpg"],   // 01–02 Pedro Sardinha, 03–04 Sara Sofia de Melo, 05 behind the scenes
      image: "work/lago-libidinal/imgs/01.jpg",
      keywords: "scale travels index ccb rivoli soopa"
    },
    {
      title: "Waters’ Witness", artist: "Tarek Atoui", role: "Commission", format: "Exhibition", year: "2022",
      premiere: "Fundação de Serralves, Porto (PT)",
      link: "",
      id: "waters-witness",
      images: ["work/waters-witness/imgs/01.jpg"],
      image: "work/waters-witness/imgs/01.jpg",
      keywords: "tarek atoui serralves mariana sardon activation"
    },
    {
      title: "Lithium Faust", artist: "Jonathan Saldanha", role: "Sound design", format: "Stage", year: "2021",
      premiere: "Teatro Campo Alegre, Porto (PT)",
      link: "",
      id: "lithium-faust",
      credits: [
        ["Direction", "Jonathan Saldanha"],
        ["Lighting design", "Letícia Skrycky"],
        ["Sound design", ["José Arantes", "Francisco Antão"]],
        ["3D image", "AALTAR System"],
        ["Additional dramaturgy", "Catarina Miranda"],
        ["Production", "SOOPA"],
        ["Co-production", "Teatro Municipal do Porto"]
      ],
      presentations: [
        ["Jun 2021", "Teatro Campo Alegre, Porto (PT)"]
      ],
      text: [
        "A stage piece by Jonathan Saldanha with no performers. The black box is the protagonist: a mechanism that runs light, multichannel sound and smoke, and sets the normally hidden stage machinery in motion.",
        "The structure draws on satellite constellations and vertical architectures. The stage works as one organism, and perception is split between its moving parts.",
        "Work covers multichannel sound design for the piece, alongside José Arantes."
      ],
      images: [],
      image: "",
      keywords: "tmp"
    },
    {
      title: "Mercúrio Vermelho", artist: "Jonathan Saldanha", role: "Sound design", format: "AV installation", year: "2020",
      premiere: "Rivoli, Teatro Municipal do Porto (PT)",
      link: "",
      id: "mercurio-vermelho",
      credits: [
        ["Direction, music, dramaturgy", "Jonathan Saldanha"],
        ["Dramaturgy, text", "Godofredo Pereira"],
        ["Oracle", "Biga Yut"],
        ["Camera", "Mantas Kvedaravicius"],
        ["Lighting design", "Letícia Skrycky"],
        ["CGI", "AALTAR System"],
        ["Spatial dramaturgy", "Catarina Miranda"],
        ["Sound design", ["José Arantes", "Francisco Antão"]],
        ["Production", "SOOPA"],
        ["Co-production", "Teatro Municipal do Porto"]
      ],
      presentations: [
        ["Dec 2020", "Rivoli, Porto (PT), premiere"]
      ],
      text: [
        "An oracular monodrama by Jonathan Saldanha, filmed in Kampala during the 2020 lockdown. A synthetic voice speaks a monologue from an LED wall, as a figure that witnesses the extraction of precious metals.",
        "Robotic lights, a CGI landscape and a multichannel sound system mix fact, myth and conspiracy theory into a forensic reconstruction of a red mercury deal. The script was written with Godofredo Pereira.",
        "Work covers the synthetic voice, from the transcription of the script to the modelling of the artificial voice-over, and additional sound design."
      ],
      video: "https://player.vimeo.com/video/502383856?h=b9cc570476",   // opens in the viewer, after the images
      images: ["work/mercurio-vermelho/imgs/01.jpg", "work/mercurio-vermelho/imgs/02.jpg"],   // 02: behind the scenes, the oracle rig
      image: "work/mercurio-vermelho/imgs/01.jpg",
      keywords: "tmp voice rivoli kampala red mercury"
    },
    {
      title: "Work", artist: "Diogo Tudela ++", role: "Co-author", format: "Sound piece", year: "2023",
      premiere: "Fundação de Serralves, Porto (PT)",
      link: "",
      id: "work-diogo-tudela",
      images: ["work/work/imgs/01.jpg"],
      image: "work/work/imgs/01.jpg",
      keywords: "serralves"
    },
    {
      title: "Untitled", artist: "Berru", role: "Co-author", format: "Residency", year: "2020",
      premiere: "",
      link: "",
      image: "",
      keywords: "artworks no entulho"
    }
  ],

  /* ---- COMMERCIAL: one block per job, for the Commercial table --------- */
  /* Shown under the projects on the Work page, with its own heading.      */
  /*   title, client, role, year : shown in the table                      */
  /*   client : who hired you (a studio, an agency)                        */
  /*   brand  : the end client, who the work is for in the end; "" when it */
  /*            is the client itself. Shown small under the client         */
  /*            ("for ...") and as "End client" in the panel               */
  /*   format, premiere, link, image, keywords : as for projects           */
  /* [] hides the Commercial table.                                        */
  commercialHeading: "Commercial",
  commercial: [
    {
      title: "Clinical Research", client: "Mulligan Studio", brand: "Boehringer Ingelheim", role: "OST & sound design", format: "Informational video", year: "2025",
      premiere: "",
      link: "",
      image: "",
      keywords: "boehringer mulligan film soundtrack"
    },
    {
      title: "Fora de Jogo SS23", client: "Fora de Jogo", brand: "ModaLisboa", role: "Sound commission", format: "Fashion show", year: "2023",
      premiere: "",
      link: "",
      id: "fora-de-jogo-ss23",
      video: "https://www.youtube-nocookie.com/embed/UodpmmxJxmo",
      image: "",
      keywords: "moda lisboa fashion runway"
    },
    {
      title: "Fora de Jogo SS22", client: "Fora de Jogo", brand: "ModaLisboa", role: "Sound commission", format: "Fashion show", year: "2022",
      premiere: "",
      link: "",
      image: "",
      keywords: "moda lisboa fashion runway"
    }
  ],

  /* ---- RELEASES: one line per record, for the Discography page --------- */
  /* Listed in this order (first here = top row).                          */
  /*   artist, title, role, year : shown in the list                       */
  /*   all of them, plus format and label : the sheet under the cover      */
  /*   cover : square image, relative to the site root, e.g.               */
  /*           "discography/covers/spin.jpg". "" = dotted placeholder      */
  /*   discogs : the release's own Discogs page, e.g.                      */
  /*             "https://www.discogs.com/release/123456-Artist-Title".    */
  /*             "" = the link goes to the Discogs credits page above      */
  releases: [
    { artist: "Spitbender", title: "Spin", role: "Author, producer", format: "Vinyl, 12\" LP", label: "Perf", year: "2026", cover: "discography/covers/spin.jpg", discogs: "" },
    { artist: "Trasgo", title: "Trasgo", role: "Producer, recording, mixing", format: "CD, LP", label: "Not on label", year: "2026", cover: "discography/covers/trasgo.jpg", discogs: "" },
    { artist: "António Feiteira", title: "Performing the Heimlich on an Ouroboros", role: "Co-producer, mixing", format: "K7, EP", label: "Eastern Nurseries", year: "2025", cover: "discography/covers/AF.jpg", discogs: "" },
    { artist: "Amuleto Apotropaico", title: "Amuleto Apotropaico", role: "Co-producer, mixing", format: "Vinyl, 12\" LP", label: "Perf", year: "2025", cover: "discography/covers/Amuleto.jpg", discogs: "" },
    { artist: "Ramrife", title: "Desterrado", role: "Mastering", format: "CD-R, LP", label: "Khthon", year: "2025", cover: "discography/covers/ramrife_cover.jpg", discogs: "" },
    { artist: "HHY & The Macumbas", title: "Bom Sangue Mau", role: "Ft.", format: "Vinyl, LP", label: "Horror Vector", year: "2024", cover: "discography/covers/Macumbas.jpg", discogs: "" },
    { artist: "VOLSK", title: "Scorpio Rising", role: "Author, producer", format: "CD, EP", label: "Capital Decay", year: "2019", cover: "discography/covers/ScorpioRising.jpg", discogs: "" },
    { artist: "VSO/VOLSK", title: "Spiral System", role: "Co-author, producer", format: "Digital, single", label: "Mera", year: "2020", cover: "discography/covers/Spyral.jpg", discogs: "" },
    { artist: "VSO/VOLSK", title: "Sacred Bonfire", role: "Co-author, producer", format: "Digital, V/A", label: "Arena Spa x FTP", year: "2020", cover: "discography/covers/STT.jpg", discogs: "" },
    { artist: "VSO/VOLSK", title: "Acid Reign", role: "Co-author, producer", format: "Digital, EP", label: "Mera", year: "2020", cover: "discography/covers/AcidReign.jpg", discogs: "" },
    { artist: "Julius Gabriel", title: "Aetherhallen", role: "Mixing", format: "Digital, EP", label: "Lovers & Lollipops", year: "2019", cover: "discography/covers/Julius.jpg", discogs: "" }
  ],

  /* ---- CV: for the landing sheet. Newest first within each group -------- */
  /* each row: [ year, work, venue, role ]; a value written [ "line", "second line" ] */
  /* gets a quieter second line (month, author, city, details)                      */
  cv: [
    {
      heading: "Stage and dance",
      rows: [
        [["2026", "Oct"], ["Agora baixou o sol", "Luísa Saraiva"], ["Teatro do Bairro Alto", "Lisboa (PT)"], ["Sound direction", "OST, sound design, spatial-audio implementation"]],
        [["2026", "May"], ["Agora baixou o sol", "Luísa Saraiva"], ["Radial System", "Berlin (DE), premiere"], ["Sound direction", "OST, sound design, spatial-audio implementation"]],
        [["2026", "Apr"], ["Agora baixou o sol", "Luísa Saraiva"], ["Festival DDD", "Porto (PT), pre-premiere"], ["Sound direction", "OST, sound design, spatial-audio implementation"]],
        [["2025", "Nov"], ["Bocarra", "Luísa Saraiva"], ["Alkantara Festival", "CCB, Lisboa (PT)"], ["Sound direction", "OST, sound design, spatial-audio implementation"]],
        ["2024", ["Bocarra", "Luísa Saraiva"], ["PACT Zollverein", "Essen (DE)"], ["Sound direction", "OST, sound design, spatial-audio implementation"]],
        ["2024", ["Bocarra", "Luísa Saraiva"], ["La Manufacture CDCN", "Bordeaux (FR)"], ["Sound direction", "OST, sound design, spatial-audio implementation"]],
        [["2024", "Jul"], ["Bocarra", "Luísa Saraiva"], ["Teatro Rosalía de Castro", "A Coruña (ES)"], ["Research", "Residency"]],
        [["2024", "Apr"], ["Bocarra", "Luísa Saraiva"], ["Festival DDD", "Porto (PT)"], ["Sound direction", "OST, sound design, spatial-audio implementation"]],
        ["2022", ["Tirana", "Luísa Saraiva"], ["Museu como Performance", "Serralves, Porto (PT)"], ["Sound dramaturgy", "Consultant"]],
        ["2022", ["Lago Libidinal", "Jonathan Saldanha"], ["CCB", "Lisboa (PT)"], ["Sound design & software development", "Dramaturgy, software development"]],
        ["2022", ["Lago Libidinal", "Jonathan Saldanha"], ["Rivoli, TMP", "Porto (PT)"], ["Sound design & software development", "Dramaturgy, software development"]],
        [["2021–22", "Aug–May"], ["Lago Libidinal / Scale Travels", "Jonathan Saldanha"], ["Index Festival", "Scale Travels, INL & gnration, Braga (PT)"], ["Sound design & software development", "Software development, 3D modelling and video creation"]],
        ["2021–22", ["Lago Libidinal", "Jonathan Saldanha"], ["SOOPA", "Porto (PT)"], ["Research", "Dramaturgy, software development"]],
        ["2021", ["Lithium Faust", "Jonathan Saldanha"], ["TMP", "Porto (PT)"], ["Sound design", "Multichannel sound design for a stage piece"]],
        ["2021", ["Uber Alles", "Carlos Mesquita"], ["BoCA Biennial", "MAAT, Lisboa (PT)"], ["Sound design", "OST"]],
        ["2020", ["Mercúrio Vermelho", "Jonathan Saldanha"], ["TMP", "Porto (PT)"], ["Sound design", "Script transcription, artificial voice-over modelling"]]
      ]
    },
    {
      heading: "Exhibitions and commissions",
      rows: [
        [["2026", "Apr–May"], ["RedSkyFalls", "Alexandre Estrela"], ["Venice Biennale", "61st International Art Exhibition, Venice (IT)"], ["AV installation", "Multichannel AV implementation"]],
        [["2023", "Dec"], ["Work", "Co-creation, Diogo Tudela ++"], ["Fundação de Serralves", "Porto (PT)"], ["Co-author", "Sound piece. Created by Diogo Tudela with Dinis Duarte, Juan Toboso, Marcelo Reis, Maria Coutinho, Ricardo Jacinto"]],
        ["2022", ["Waters’ Witness", "Tarek Atoui"], ["Fundação de Serralves", "Porto (PT)"], ["Commission", "Activation of the exhibition, performed live with Mariana Sardon"]],
        ["2022", ["W&T Soundsystem", "Co-creation with Sérgio Coutinho"], ["Festival Walk&Talk", "São Miguel, Azores (PT)"], ["Commission / engineering", "Custom sound system: design, build and implementation"]],
        ["2020", ["Untitled", "Berru"], ["Artworks — No Entulho", "Residency, Porto (PT)"], ["Co-author", "Dramaturgy, sound consultancy, electroacoustic instrument design"]]
      ]
    },
    {
      heading: "Own work and co-creation",
      rows: [
        [["2023", "Feb"], ["Permafrost", "Creation, with Diogo Oliveira"], ["Escola das Artes, UCP", "Porto (PT)"], ["Live AV", "AV installation, live show"]],
        ["2022", ["C-Pentane", "Creation"], ["Berliner Festspiele, MaerzMusik", "Silent Green, Berlin (DE)"], ["Commission", "Sound piece, live presentation"]],
        [["2022", "Oct"], ["Adamastora", "Creation, with Mauro Ventura"], ["Fabbrica del Vapore", "Milan (IT)"], ["OST", "Programmed by Hyper Objects. AV installation"]],
        [["2022", "Aug"], ["Permafrost", "Creation, with Diogo Oliveira"], ["PAF", "Saint-Erme (FR)"], ["Show, lecture", "PAF Summer School programme. AV installation"]],
        ["2019", ["Máxima Intrínseca", "Co-creation with Mariana Vilanova"], ["Planetário do Porto", "Porto (PT)"], ["Live AV", "Live show"]]
      ]
    }
  ],

  /* ---- CONTACT: one line per way to reach you, at the top of the About page */
  /* Listed in this order (first here = top row).                          */
  /*   channel : what it is (Email, Discogs, Bandcamp, Instagram ...)       */
  /*   value   : what is shown (the address, a name, a handle)              */
  /*   link    : for email the address itself (mailto: is added);           */
  /*             for the rest a web address. "" = shown, not linked         */
  /*   note    : optional short line under the details                      */
  contact: [
    { channel: "Email",   value: "pang@email.com", link: "pang@email.com", note: "" }
  ]
};

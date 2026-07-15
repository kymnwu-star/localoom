export type Locale = "ko" | "en" | "es";

export type Edition = {
  id: string;
  category: string;
  image: string;
  location: string;
  relatedPlaces: string[];
  title: Record<Locale, string>;
  dek: Record<Locale, string>;
  excerpt: Record<Locale, string>;
  quote: Record<Locale, string>;
};

export type EventItem = {
  id: string;
  month: string;
  period: string;
  place: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
};

export type Collection = {
  id: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
};

export type ExploreItem = {
  id: string;
  neighborhood: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
};

export const editions: Edition[] = [
  {
    id: "stairs-of-choryang",
    category: "Place",
    image:
      "https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=1600&q=82",
    location: "Choryang, Dong-gu",
    relatedPlaces: ["Choryang Ibagu-gil", "168 Stairs", "Old hillside homes"],
    title: {
      ko: "초량의 계단은 어디로 이어지는가",
      en: "Where the Stairs of Choryang Lead",
      es: "A donde llevan las escaleras de Choryang"
    },
    dek: {
      ko: "바다를 등지고 산으로 올라가는 오래된 동네의 속도.",
      en: "A hillside neighborhood moving at its own quiet pace.",
      es: "Un barrio de ladera que avanza a su propio ritmo."
    },
    excerpt: {
      ko: "초량의 계단은 목적지보다 경사를 먼저 말한다. 점심 무렵의 햇빛은 낡은 난간에 머물고, 작은 가게들은 간판보다 오래된 목소리로 길을 붙잡는다.",
      en: "In Choryang, the stairs speak before the destination does. Noon light rests on old railings, while small shops hold the street with voices older than their signs.",
      es: "En Choryang, las escaleras hablan antes que el destino. La luz del mediodia descansa sobre barandas antiguas, mientras pequenas tiendas sostienen la calle con voces mas viejas que sus letreros."
    },
    quote: {
      ko: "여긴 빨리 지나가면 아무것도 안 보여요. 조금 늦게 걸어야 보여요.",
      en: "If you pass too quickly, you see nothing here. You have to walk a little slower.",
      es: "Si pasas demasiado rapido, no ves nada aqui. Hay que caminar un poco mas despacio."
    }
  },
  {
    id: "market-sound",
    category: "People",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=82",
    location: "Bupyeong Kkangtong Market",
    relatedPlaces: ["Bupyeong Market", "Nampo-dong", "Old food stalls"],
    title: {
      ko: "시장은 소리로 기억된다",
      en: "A Market Remembered by Sound",
      es: "Un mercado que se recuerda por sus sonidos"
    },
    dek: {
      ko: "부평깡통시장 새벽, 손보다 먼저 움직이는 말들.",
      en: "At dawn in Bupyeong Market, words move before hands.",
      es: "Al amanecer en Bupyeong, las palabras se mueven antes que las manos."
    },
    excerpt: {
      ko: "시장에는 가격표보다 먼저 들리는 리듬이 있다. 손님을 부르는 소리, 철판 위에서 튀는 기름, 물건을 정리하는 상인의 짧은 숨이 하루를 연다.",
      en: "A market has a rhythm that arrives before the price tags: voices calling, oil snapping on steel, the short breath of merchants arranging the day.",
      es: "Un mercado tiene un ritmo que llega antes que los precios: voces que llaman, aceite sobre hierro, la respiracion breve de quienes ordenan el dia."
    },
    quote: {
      ko: "매일 같은 자리인데, 매일 다른 얼굴이 와요.",
      en: "It is the same spot every day, but different faces keep arriving.",
      es: "Es el mismo lugar cada dia, pero siempre llegan rostros distintos."
    }
  },
  {
    id: "blue-hour-bookshop",
    category: "Places",
    image:
      "https://images.unsplash.com/photo-1526243741027-444d633d7365?auto=format&fit=crop&w=1600&q=82",
    location: "Jeonpo, Busanjin-gu",
    relatedPlaces: ["Jeonpo cafe street", "Independent bookshops", "Small studios"],
    title: {
      ko: "전포의 푸른 시간, 작은 서점",
      en: "A Small Bookshop in Jeonpo's Blue Hour",
      es: "Una pequena libreria en la hora azul de Jeonpo"
    },
    dek: {
      ko: "커피와 책 사이에서 도시의 취향이 천천히 바뀐다.",
      en: "Between coffee and books, a city's taste changes slowly.",
      es: "Entre cafe y libros, el gusto de una ciudad cambia lentamente."
    },
    excerpt: {
      ko: "해가 내려앉으면 전포의 창문은 조금씩 파랗게 변한다. 좁은 서가 사이에는 부산을 떠나지 않기로 한 사람들의 취향과 문장이 쌓인다.",
      en: "When the sun lowers, Jeonpo's windows turn blue by degrees. Between narrow shelves, the tastes and sentences of people who chose to stay in Busan gather.",
      es: "Cuando baja el sol, las ventanas de Jeonpo se vuelven azules poco a poco. Entre estantes estrechos se reunen los gustos y frases de quienes eligieron quedarse en Busan."
    },
    quote: {
      ko: "이 동네는 빠르게 변하지만, 어떤 마음은 오래 남아요.",
      en: "This neighborhood changes quickly, but some feelings stay for a long time.",
      es: "Este barrio cambia rapido, pero algunas emociones permanecen mucho tiempo."
    }
  }
];

export const events: EventItem[] = [
  {
    id: "sea-art",
    month: "07",
    period: "Jul 12 - Aug 18",
    place: "Dadaepo",
    title: { ko: "바다 옆 공공미술 산책", en: "Public Art Walk by the Sea", es: "Paseo de arte publico junto al mar" },
    description: {
      ko: "다대포의 저녁빛과 함께 천천히 보는 야외 전시.",
      en: "An outdoor exhibition best read slowly with Dadaepo's evening light.",
      es: "Una exposicion al aire libre para mirar despacio con la luz de Dadaepo."
    }
  },
  {
    id: "old-signs",
    month: "08",
    period: "Aug 3 - Aug 25",
    place: "Nampo-dong",
    title: { ko: "오래된 간판 기록전", en: "Archive of Old Signs", es: "Archivo de letreros antiguos" },
    description: {
      ko: "남포동 골목에 남아 있는 글자와 색을 모은 작은 기록.",
      en: "A small archive of letters and colors still living in Nampo's alleys.",
      es: "Un pequeno archivo de letras y colores que aun viven en los callejones de Nampo."
    }
  },
  {
    id: "market-night",
    month: "09",
    period: "Sep 6 - Sep 8",
    place: "Gukje Market",
    title: { ko: "시장의 밤", en: "Night of the Market", es: "La noche del mercado" },
    description: {
      ko: "상인들의 이야기를 따라 걷는 사흘간의 야간 프로그램.",
      en: "Three nights of walking through stories told by market keepers.",
      es: "Tres noches para caminar siguiendo las historias de quienes sostienen el mercado."
    }
  }
];

export const collections: Collection[] = [
  {
    id: "stairs",
    title: { ko: "부산의 계단", en: "Stairs of Busan", es: "Escaleras de Busan" },
    description: {
      ko: "산복도로와 바다 사이, 매일의 오르내림을 기록한다.",
      en: "A record of daily ascent between hillside roads and the sea.",
      es: "Un registro de ascensos diarios entre las laderas y el mar."
    }
  },
  {
    id: "signs",
    title: { ko: "오래된 간판", en: "Old Signs", es: "Letreros antiguos" },
    description: {
      ko: "시간이 남긴 글자, 색, 업종의 표정을 모은다.",
      en: "Letters, colors, and trades shaped by time.",
      es: "Letras, colores y oficios moldeados por el tiempo."
    }
  },
  {
    id: "windows",
    title: { ko: "부산의 창문", en: "Windows of Busan", es: "Ventanas de Busan" },
    description: {
      ko: "집과 가게, 골목이 바깥을 바라보는 방식.",
      en: "How homes, shops, and alleys look outward.",
      es: "Como casas, tiendas y callejones miran hacia afuera."
    }
  },
  {
    id: "market-sounds",
    title: { ko: "시장의 소리", en: "Market Sounds", es: "Sonidos del mercado" },
    description: {
      ko: "도시의 하루를 여는 목소리와 리듬.",
      en: "Voices and rhythms that open the city's day.",
      es: "Voces y ritmos que abren el dia de la ciudad."
    }
  }
];

export const categories = ["Place", "People", "Brands", "Events", "Places", "Collections"];

export const exploreItems: Record<string, ExploreItem[]> = {
  Place: [
    {
      id: "ami-dong-stone-steps",
      neighborhood: "Ami-dong",
      title: { ko: "아미동 비석문화마을의 돌계단", en: "Stone Steps of Ami-dong", es: "Escaleras de piedra de Ami-dong" },
      description: {
        ko: "산복도로 아래, 집과 집 사이를 조용히 이어주는 좁은 계단길.",
        en: "A narrow stairway quietly connecting homes below the hillside road.",
        es: "Una escalera estrecha que conecta en silencio las casas bajo la carretera de ladera."
      }
    },
    {
      id: "mangmi-printing-alley",
      neighborhood: "Mangmi-dong",
      title: { ko: "망미동 인쇄 골목", en: "Mangmi Printing Alley", es: "Callejon de imprentas de Mangmi" },
      description: {
        ko: "작은 공방과 오래된 작업장이 낮은 소리로 이어지는 골목.",
        en: "A low-voiced alley of small studios and long-running workshops.",
        es: "Un callejon de voz baja con pequenos talleres y estudios de larga vida."
      }
    }
  ],
  People: [
    {
      id: "jagalchi-early-seller",
      neighborhood: "Jagalchi",
      title: { ko: "자갈치 새벽을 여는 상인", en: "The Seller Who Opens Jagalchi", es: "La vendedora que abre Jagalchi" },
      description: {
        ko: "첫 배가 들어온 뒤, 손님보다 먼저 하루를 정리하는 사람.",
        en: "A person arranging the day before the first customers arrive.",
        es: "Una persona que ordena el dia antes de que lleguen los primeros clientes."
      }
    },
    {
      id: "yeongdo-repairman",
      neighborhood: "Yeongdo",
      title: { ko: "영도 수리공의 오후", en: "An Afternoon with a Yeongdo Repairman", es: "Una tarde con un reparador de Yeongdo" },
      description: {
        ko: "낡은 부품을 버리지 않고 다시 움직이게 만드는 손.",
        en: "Hands that bring old parts back into motion instead of discarding them.",
        es: "Manos que devuelven movimiento a piezas antiguas en vez de desecharlas."
      }
    }
  ],
  Brands: [
    {
      id: "jeonpo-roastery",
      neighborhood: "Jeonpo",
      title: { ko: "전포의 작은 로스터리", en: "A Small Roastery in Jeonpo", es: "Una pequena tostadora en Jeonpo" },
      description: {
        ko: "동네의 속도에 맞춰 원두와 손님을 기억하는 가게.",
        en: "A shop that remembers beans and guests at the neighborhood's pace.",
        es: "Una tienda que recuerda granos y clientes al ritmo del barrio."
      }
    },
    {
      id: "nampo-stationery",
      neighborhood: "Nampo-dong",
      title: { ko: "남포동 오래된 문구점", en: "An Old Stationery Shop in Nampo", es: "Una papeleria antigua en Nampo" },
      description: {
        ko: "새 물건보다 오래 머문 물건의 표정이 먼저 보이는 곳.",
        en: "A place where long-kept objects speak before new things do.",
        es: "Un lugar donde los objetos que llevan tiempo hablan antes que las novedades."
      }
    }
  ],
  Events: [
    {
      id: "dadaepo-sunset-walk",
      neighborhood: "Dadaepo",
      title: { ko: "다대포 노을 산책", en: "Dadaepo Sunset Walk", es: "Paseo al atardecer en Dadaepo" },
      description: {
        ko: "해가 낮아지는 시간에 맞춰 바다와 사람을 천천히 보는 저녁.",
        en: "An evening for watching the sea and people as the sun lowers.",
        es: "Una tarde para mirar despacio el mar y la gente mientras baja el sol."
      }
    },
    {
      id: "bosu-book-night",
      neighborhood: "Bosu-dong",
      title: { ko: "보수동 책방 밤", en: "Bosu Bookshop Night", es: "Noche de librerias en Bosu" },
      description: {
        ko: "헌책방 불빛 아래에서 작은 낭독과 대화가 이어지는 밤.",
        en: "A night of small readings and conversation under used-bookstore lights.",
        es: "Una noche de pequenas lecturas y conversaciones bajo luces de librerias usadas."
      }
    }
  ],
  Places: [
    {
      id: "huinnyeoul-window",
      neighborhood: "Huinnyeoul",
      title: { ko: "흰여울길의 바다 창문", en: "A Sea Window in Huinnyeoul", es: "Una ventana al mar en Huinnyeoul" },
      description: {
        ko: "집과 골목 사이로 바다가 잠깐 프레임이 되는 자리.",
        en: "A spot where the sea is briefly framed between homes and alleys.",
        es: "Un lugar donde el mar queda enmarcado por un instante entre casas y callejones."
      }
    },
    {
      id: "choryang-old-cafe",
      neighborhood: "Choryang",
      title: { ko: "초량의 오래된 다방", en: "An Old Cafe in Choryang", es: "Un cafe antiguo en Choryang" },
      description: {
        ko: "시간을 새로 꾸미지 않고 그대로 두는 작은 공간.",
        en: "A small room that leaves time as it is.",
        es: "Un pequeno espacio que deja el tiempo tal como es."
      }
    }
  ],
  Collections: [
    {
      id: "busan-windows",
      neighborhood: "Archive",
      title: { ko: "부산의 창문", en: "Windows of Busan", es: "Ventanas de Busan" },
      description: {
        ko: "가게, 집, 여관의 창문이 도시를 바라보는 방식.",
        en: "How shop, home, and inn windows look at the city.",
        es: "Como las ventanas de tiendas, casas y posadas miran la ciudad."
      }
    },
    {
      id: "old-sign-typography",
      neighborhood: "Archive",
      title: { ko: "오래된 간판의 글자", en: "Letters on Old Signs", es: "Letras en letreros antiguos" },
      description: {
        ko: "손글씨와 플라스틱 입체 글자에 남은 부산의 표정.",
        en: "Busan's expression held in hand lettering and plastic dimensional type.",
        es: "La expresion de Busan en letras pintadas a mano y tipografia plastica."
      }
    }
  ]
};

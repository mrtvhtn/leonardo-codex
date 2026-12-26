var PAINTINGS = [
  { title: 'La Gioconda (Мона Лиза)', year: '1503–1519', museum: '🏛 Лувр, Париж (Франция)',
    img: 'https://wikimedia.org',
    it: 'Un sorriso che vive tra luce e ombra, dipinto con velature sottili come il respiro dell’anima.',
    ru: 'Улыбка, живущая на грани света и тени, написанная тончайшими лессировками, словно дыхание души.',
    secret: 'Музейный факт: Леонардо писал портрет Лизы дель Джокондо на доске из тополя почти 16 лет, накладывая до 30 полупрозрачных слоёв краски толщиной в несколько микрон (техника сфумато).' },
  { title: 'L’Ultima Cena (Тайная вечеря)', year: '1495–1498', museum: '🏛 Трапезная Санта-Мария-делле-Грацие, Милан',
    img: 'https://wikimedia.org',
    it: '«Uno di voi mi tradirà» : dodici anime reagiscono come onde mosse da una sola parola.',
    ru: '«Один из вас предаст Меня»: двенадцать душ откликаются, словно волны, поднятые одним-единственным словом.',
    secret: 'Музейный факт: Вместо классической фрески по сырой штукатурке Леонардо экспериментировал с темперой и маслом по сухой стене, чтобы добиться глубины цвета, как в станковой живописи.' },
  { title: 'La Dama con l’ermellino (Дама с горностаем)', year: '1489–1490', museum: '🏛 Музей Чарторыйских, Краков (Польша)',
    img: 'https://wikimedia.org',
    it: 'La grazia silenziosa di Cecilia Gallerani e il simbolo bianco della purezza tra le sue mani.',
    ru: 'Тихое изящество Чечилии Галлерани и белый символ чистоты и благородства в её руках.',
    secret: 'Музейный факт: Горностай на картине — одновременно герб миланского герцога Лодовико Сфорца и игра слов с фамилией модели (по-гречески горностай — «гале»).' },
  { title: 'La Vergine delle Rocce (Мадонна в скалах)', year: '1483–1486', museum: '🏛 Лувр (Париж) и Национальная галерея (Лондон)',
    img: 'https://wikimedia.org',
    it: 'Nel mistero delle grotte, la luce divina accarezza i volti immersi nella natura primordiale.',
    ru: 'В таинственном полумраке гротов небесный свет касается лиц, погружённых в первозданную природу.',
    secret: 'Музейный факт: Существуют две авторские версии картины — более ранняя в Париже и вторая в Лондоне, где Леонардо смягчил жесты и усилил золотистое сияние.' },
  { title: 'Salvator Mundi (Спаситель Мира)', year: 'ок. 1500', museum: '🏛 Частное собрание / Лувр Абу-Даби',
    img: 'https://wikimedia.org',
    it: 'La mano che benedice e la sfera di cristallo che racchiude l’armonia dell’intero cosmo.',
    ru: 'Благословляющая десница и хрустальная сфера, заключающая в себе гармонию всего космоса.',
    secret: 'Музейный факт: В хрустальной державе в левой руке Христа Леонардо с оптической точностью изобразил три крошечных включения, напоминающие воздушные пузырьки в горном хрустале.' }
];

var FABLES = [
  { title: 'Камень, недовольный уединением (Il sasso scontento della solitudine)',
    it: 'Una grossa pietra, stanca di giacere solitaria tra l’erba e i fiori su una collina, rotolò giù fino alla strada maestra, dove fu calpestata senza tregua dagli zoccoli dei cavalli e dalle ruote dei carri.',
    ru: 'Большой камень, уставший лежать в тихом уединении среди трав и цветов на холме, скатился вниз на большую дорогу — и там его без устали топтали копыта коней и давили колёса повозок.',
    moral: 'Мысль Леонардо: Кто покидает светлое уединение духа ради суеты толпы, обрекает себя на чужие удары.' },
  { title: 'Лилия и течение реки (Il giglio e la corrente del fiume)',
    it: 'Un candido giglio spuntò sulla riva del Ticino e si innamorò della corrente limpida. Ma più l’acqua scorreva veloce, più il fiore si chinava, finché l’onda non lo portò via con sé.',
    ru: 'Белоснежная лилия расцвела на берегу реки Тичино и полюбила её прозрачный поток. Но чем быстрее бежала вода, тем ниже склонялся цветок, пока волна не унесла его с собой.',
    moral: 'Мысль Леонардо: Не отдавай своё сердце тому, что стремительно уносится мимо и не знает постоянства.' },
  { title: 'Бумага и чернила (La carta e l’inchiostro)',
    it: 'Un foglio di carta candida si lamentò vedendosi macchiato dall’inchiostro nero. «Non piangere — rispose l’inchiostro — prima eri solo carta vuota, ora custodisci il pensiero immortale».',
    ru: 'Белоснежный лист бумаги возроптал, увидев, что его покрывают чёрными чернилами. «Не печалься, — ответили чернила, — прежде ты был лишь пустым листом, а теперь хранишь бессмертную мысль».',
    moral: 'Мысль Леонардо: Испытания и следы пера превращают пустоту в смысл и вечность.' },
  { title: 'Снежный ком (La palla di neve)',
    it: 'Una piccola palla di neve, rotolando giù dalla cima del monte, cresceva a ogni giro diventando gigantesca, finché il sole di primavera non la sciolse tutta in un soffio.',
    ru: 'Маленький снежный ком, катясь вниз с вершины горы, с каждым оборотом рос и становился огромным, пока весеннее солнце не растопило его без остатка.',
    moral: 'Мысль Леонардо: Ложное величие, набранное в падении вниз, исчезает при первом луче истинного света.' }
];

var MY_MUSIC = [
  { title: 'Marta Vakhtina — Камень, недовольный уединением (2026)', url: 'https://yandex.ru' },
  { title: 'Marta Vakhtina — Лилия и течение реки (2026)', url: 'https://yandex.ru' },
  { title: 'Marta Vakhtina — Бумага и чернила (2026)', url: 'https://yandex.ru' },
  { title: 'Marta Vakhtina — Снежный ком (2026)', url: 'https://yandex.ru' }
];

var PAINTINGS = [
  { title: 'La Gioconda (Мона Лиза)', year: '1503–1519', museum: '🏛 Лувр, Париж (Франция)',
    it: 'Un sorriso che vive tra luce e ombra, dipinto con velature sottili come il respiro dell’anima.',
    ru: 'Улыбка, живущая на грани света и тени, написанная тончайшими лессировками, словно дыхание души.',
    secret: 'Музейный факт: Леонардо писал портрет Лизы дель Джокондо на доске из тополя почти 16 лет, накладывая до 30 полупрозрачных слоёв краски толщиной в несколько микрон (техника сфумато).' },
  { title: 'L’Ultima Cena (Тайная вечеря)', year: '1495–1498', museum: '🏛 Трапезная Санта-Мария-делле-Грацие, Милан',
    it: '«Uno di voi mi tradirà» : dodici anime reagiscono come onde mosse da una sola parola.',
    ru: '«Один из вас предаст Меня»: двенадцать душ откликаются, словно волны, поднятые одним-единственным словом.',
    secret: 'Музейный факт: Вместо классической фрески по сырой штукатурке Леонардо экспериментировал с темперой и маслом по сухой стене, чтобы добиться глубины цвета, как в станковой живописи.' },
  { title: 'La Dama con l’ermellino (Дама с горностаем)', year: '1489–1490', museum: '🏛 Музей Чарторыйских, Краков (Польша)',
    it: 'La grazia silenziosa di Cecilia Gallerani e il simbolo bianco della purezza tra le sue mani.',
    ru: 'Тихое изящество Чечилии Галлерани и белый символ чистоты и благородства в её руках.',
    secret: 'Музейный факт: Горностай на картине — одновременно герб миланского герцога Лодовико Сфорца и игра слов с фамилией модели (по-гречески горностай — «гале»).' },
  { title: 'La Vergine delle Rocce (Мадонна в скалах)', year: '1483–1486', museum: '🏛 Лувр (Париж) и Национальная галерея (Лондон)',
    it: 'Nel mistero delle grotte, la luce divina accarezza i volti immersi nella natura primordiale.',
    ru: 'В таинственном полумраке гротов небесный свет касается лиц, погружённых в первозданную природу.',
    secret: 'Музейный факт: Существуют две авторские версии картины — более ранняя в Париже и вторая в Лондоне, где Леонардо смягчил жесты и усилил золотистое сияние.' },
  { title: 'Salvator Mundi (Спаситель Мира)', year: 'ок. 1500', museum: '🏛 Частное собрание / Лувр Абу-Даби',
    it: 'La mano che benedice e la sfera di cristallo che racchiude l’armonia dell’intero cosmo.',
    ru: 'Благословляющая десница и хрустальная сфера, заключающая в себе гармонию всего космоса.',
    secret: 'Музейный факт: В хрустальной державе в левой руке Христа Леонардо с оптической точностью изобразил три крошечных включения, напоминающие воздушные пузырьки в горном хрустале.' }
];

var FABLES = [
  { title: 'Притча о Капле воды и Море (La goccia d’acqua)',
    it: 'Una piccola goccia d’acqua si lamentava di essere insignificante. Il mare la accolse nel suo seno, e la goccia divenne immensa come l’oceano stesso.',
    ru: 'Маленькая капля воды жаловалась, что она ничтожна и незаметна. Тогда море приняло её в своё лоно — и капля стала столь же бескрайней, как сам океан.',
    moral: 'Мысль Леонардо: Соединяясь с великой идеей и красотой, человек сам обретает её масштаб.' },
  { title: 'Притча о Кедре и Скромности (Il cedro superbo)',
    it: 'Un cedro superbo volle essere tagliato per divenire albero di una grande nave, ma la tempesta lo spezzò. Solo ciò che cresce con misura resiste al vento.',
    ru: 'Гордый кедр пожелал, чтобы его срубили ради мачты огромного корабля, но буря сломала его. Лишь то, что растёт в гармонии и мере, выдерживает любой ветер.',
    moral: 'Мысль Леонардо: Истинная сила — не в гордыне, а в глубоких корнях.' },
  { title: 'Притча о Бабочке и Огне (La farfalla e il lume)',
    it: 'Attratta dalla luce, la farfalla volò troppo vicino alla fiamma e comprese che la vera luce non brucia, ma illumina il cammino.',
    ru: 'Привлечённая сиянием, бабочка подлетела слишком близко к пламени и поняла, что истинный свет не обжигает, а озаряет путь.',
    moral: 'Мысль Леонардо: Мудрость в том, чтобы нести свет, не сгорая в суете.' },
  { title: 'Притча о Каменщике и Своде (La pietra dell’arco)',
    it: 'Ogni pietra dell’arco sostiene l’altra : se una sola si ritira, tutto il ponte crolla. Così è l’amicizia tra gli spiriti liberi.',
    ru: 'Каждый камень арки поддерживает соседний: стоит отступить одному — рухнет весь мост. Такова же дружба между свободными душами.',
    moral: 'Мысль Леонардо: Гармония держится на взаимной опоре и верности.' }
];

var MY_MUSIC = [
  { title: 'Композиция I • К Притче о Капле воды и Море', url: 'https://music.yandex.ru/album/45670275', note: 'Слушать на Яндекс.Музыке (Альбом 45670275)' },
  { title: 'Композиция II • К Притче о Кедре и Гармонии', url: 'https://music.yandex.ru/album/45610011', note: 'Слушать на Яндекс.Музыке (Альбом 45610011)' },
  { title: 'Композиция III • К Притче о Бабочке и Свете', url: 'https://music.yandex.ru/album/45639483', note: 'Слушать на Яндекс.Музыке (Альбом 45639483)' },
  { title: 'Композиция IV • К Притче о Своде и Дружбе', url: 'https://music.yandex.ru/album/45640592', note: 'Слушать на Яндекс.Музыке (Альбом 45640592)' }
];


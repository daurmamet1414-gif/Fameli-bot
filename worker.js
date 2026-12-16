const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const CUSTOM_COMPLIMENTS = [
  "Жан, ты моё самое любимое чудо на свете 💖",
  "Солнце, с тобой каждый день становится лучше, чем вчера ✨",
  "Ты самая красивая, когда улыбаешься. А улыбаешься ты всегда 😊",
  "Спасибо, что ты рядом. Ты моя опора 🤗",
  "Я тебя очень люблю, Жан. Просто за то, что ты есть ❤️",
  "За то, что ты бываешь весёлой и серьёзной — и в каждой из этих тебя я вижу тебя настоящую.",
  "За то, что ты прекрасна в любом состоянии: злая, смеющаяся, сонная. Но особенно — только проснувшаяся.",
  "За глаза. В них можно утонуть — и не захотеть выбираться.",
  "За улыбку, после которой день становится добрее.",
  "За твой сложный характер. Я его понимаю — и именно за это люблю.",
  "За то, что рядом с тобой я могу быть собой. И хочу быть лучше.",
  "Солнце, ты делаешь этот мир ярче одним своим присутствием.",
  "Жан, твоя стройная, хрупкая фигура — это одно, но сколько же силы в тебе живёт!",
  "Твои глаза — это отдельная вселенная, в которой я готов жить вечно.",
  "За ту лёгкость, с которой ты идёшь по жизни. У тебя это получается идеально.",
  "Жан, ты умеешь вдохновлять без слов, просто находясь рядом.",
  "Солнце, я обожаю твой смех. Он лучше любой музыки.",
  "Ты моя самая любимая причина просыпаться утром.",
  "В твоих объятиях я чувствую себя дома.",
  "Жан, ты не просто красивая, ты притягиваешь взгляд своей энергетикой.",
  "За то, как ты заботишься о нас. Твоя любовь бесценна.",
  "Каждый день с тобой — это маленькое приключение.",
  "Солнце, ты даже в обычных домашних делах выглядишь как королева.",
  "Твоя нежность сводит меня с ума.",
  "Жан, ты моя главная мотивация двигаться вперёд.",
  "За то, что ты умеешь слушать и слышать меня.",
  "Твои волосы пахнут домом и счастьем.",
  "Ты — мой самый близкий человек и лучший друг.",
  "Солнце, с тобой даже молчать уютно.",
  "За твою искренность. Ты никогда не играешь чужую роль.",
  "Жан, ты мой личный антидепрессант.",
  "Твоя улыбка лечит любые раны.",
  "Солнце, ты самое лучшее, что случилось со мной в жизни.",
  "За то, как ты морщишь нос, когда злишься. Это мило.",
  "Я люблю смотреть, как ты чем-то увлечена. В этот момент ты особенно прекрасна.",
  "Жан, ты мой самый родной человек на планете.",
  "За твои объятия, в которых можно спрятаться от всего мира.",
  "Ты умеешь создавать уют из ничего. Это талант.",
  "Солнце, твоя интуиция меня всегда поражала.",
  "Я люблю твой взгляд, когда ты смотришь на меня.",
  "Жан, ты — воплощение красоты и мудрости.",
  "За твоё умение прощать.",
  "За то, как ты встречаешь меня с работы. Это бесценно.",
  "Ты делаешь меня счастливым каждый день.",
  "Солнце, даже когда ты ворчишь, ты очаровательна.",
  "Твоё сердце — самое доброе на свете.",
  "Жан, ты моя путеводная звезда.",
  "Я обожаю в тебе всё: от кончиков пальцев до мыслей.",
  "Ты моя самая сладкая привычка.",
  "Солнце, без тебя мой мир был бы черно-белым.",
  "Ты сильная. И это вдохновляет меня.",
  "Жан, ты мой самый любимый человек.",
  "За то, что выбрала меня. Я стараюсь быть достойным.",
  "Твой внутренний свет освещает всё вокруг.",
  "Солнце, я люблю тебя больше, чем вчера, но меньше, чем завтра."
];

const MOVIES = {
  comedy: ["Иван Васильевич меняет профессию", "Один дома", "Мальчишник в Вегасе", "Тутси", "Джентльмены удачи"],
  horror: ["Заклятие", "Сияние", "Оно", "Тихое место", "Астрал"],
  romance: ["Дневник памяти", "До встречи с тобой", "Ла-Ла Ленд", "Гордость и предубеждение", "Титаник"],
  action: ["Джон Уик", "Форсаж", "Мстители", "Гладиатор", "Терминатор 2"]
};

const SERIES = {
  comedy: ["Друзья", "Теория Большого взрыва", "Клиника", "Офис"],
  detective: ["Шерлок", "Настоящий детектив", "Декстер", "Менталист"],
  fantasy: ["Игра Престолов", "Ведьмак", "Властелин колец: Кольца власти", "Пацаны"],
  drama: ["Во все тяжкие", "Острые козырьки", "Корона", "Ходячие мертвецы"]
};

const NIGHT_QUESTIONS = [
  "О чем ты мечтала в детстве, но уже забыла?",
  "За что ты полюбила меня в первый месяц знакомства?",
  "Куда бы ты хотела сбежать на выходные, если бы у нас были деньги?",
  "Какое твое самое яркое воспоминание за этот год?",
  "Что бы ты хотела изменить в нашем доме?",
  "За что ты сегодня себе сказала 'спасибо'?",
  "Какой фильм тебе хочется пересмотреть прямо сейчас?"
];

const DIARY_FOLDERS = {
  work: '💼 Работа',
  personal: '🎯 Личное',
  emotions: '💭 Эмоции',
  together: '🤝 Всё вместе',
  about: '❓ О чём-то',
  general: '🌐 Общее'
};

const DIARY_ICONS = {
  work: '💼',
  personal: '🎯',
  emotions: '💭',
  together: '🤝',
  about: '❓',
  general: '🌐'
};

const diaryOwnerId = (env, owner) => owner === 'diar' ? String(env.HUSBAND_ID) : String(env.WIFE_ID);
const diaryOwnerLabel = (owner) => owner === 'diar' ? 'Дияр' : 'Катя';

async function api(env, method, payload) {
  try {
    const r = await fetch('https://api.telegram.org/bot' + env.BOT_TOKEN + '/' + method, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    return await r.json();
  } catch (e) {
    return { ok: false, error: String(e) };
  }
}

const sendMsg = (env, chatId, text, kb) => api(env, 'sendMessage', Object.assign({
  chat_id: chatId,
  text: text,
  parse_mode: 'HTML',
  disable_web_page_preview: true
}, kb ? { reply_markup: kb } : {}));

const sendPhoto = (env, chatId, photoId, caption, kb) => api(env, 'sendPhoto', Object.assign({
  chat_id: chatId,
  photo: photoId,
  caption: caption,
  parse_mode: 'HTML'
}, kb ? { reply_markup: kb } : {}));

const sendVoice = (env, chatId, voiceId, caption, kb) => api(env, 'sendVoice', Object.assign({
  chat_id: chatId,
  voice: voiceId
}, caption ? { caption: caption, parse_mode: 'HTML' } : {}, kb ? { reply_markup: kb } : {}));

const sendVideoNote = (env, chatId, videoId) => api(env, 'sendVideoNote', {
  chat_id: chatId,
  video_note: videoId
});

const editMsg = (env, chatId, mid, text, kb) => api(env, 'editMessageText', Object.assign({
  chat_id: chatId,
  message_id: mid,
  text: text,
  parse_mode: 'HTML',
  disable_web_page_preview: true
}, kb ? { reply_markup: kb } : {}));

const answerCb = (env, id, text) => api(env, 'answerCallbackQuery', Object.assign({
  callback_query_id: id
}, text ? { text: text } : {}));

const kvGetJSON = async (env, k, def) => {
  const v = await env.FAMILY_BOT_KV.get(k);
  if (v === null || v === '') return def;
  try { return JSON.parse(v); } catch { return def; }
};

const kvSet = (env, k, v) => env.FAMILY_BOT_KV.put(k, typeof v === 'string' ? v : JSON.stringify(v));
const kvDel = (env, k) => env.FAMILY_BOT_KV.delete(k);

const getState = (env, uid) => env.FAMILY_BOT_KV.get('state:' + uid);
const setState = (env, uid, s) => env.FAMILY_BOT_KV.put('state:' + uid, s);
const clearState = (env, uid) => env.FAMILY_BOT_KV.delete('state:' + uid);

async function getTz(env) {
  const v = await env.FAMILY_BOT_KV.get('settings:tz');
  return v === null || v === '' ? 3 : Number(v);
}

function localNow(tz) {
  const d = new Date(Date.now() + tz * 3600 * 1000);
  const y = d.getUTCFullYear();
  const mo = String(d.getUTCMonth() + 1).padStart(2, '0');
  const da = String(d.getUTCDate()).padStart(2, '0');
  return {
    y: y,
    mo: d.getUTCMonth() + 1,
    da: d.getUTCDate(),
    hh: d.getUTCHours(),
    mm: d.getUTCMinutes(),
    dow: d.getUTCDay(),
    iso: y + '-' + mo + '-' + da
  };
}

const mainKB = {
  keyboard: [
    [{ text: '😌 Жан' }, { text: '📓 Дневник' }],
    [{ text: '📝 Заметки' }, { text: '💌 Комплименты' }],
    [{ text: '😊 Настроение' }, { text: '🛒 Покупки' }],
    [{ text: '📊 Планы' }, { text: '✨ Хочу сегодня' }],
    [{ text: '📋 Задачи' }, { text: '💼 Работа' }],
    [{ text: '📸 Копилка' }, { text: '👶 Дети' }],
    [{ text: '⚙️ Настройки' }, { text: '🤖 Спросить ИИ' }]
  ],
  resize_keyboard: true
};

const KB = {
  cancel: { inline_keyboard: [[{ text: '❌ Отмена', callback_data: 'cancel' }]] },
  children: { inline_keyboard: [
    [{ text: '👧 Милана', callback_data: 'ch:Милана' }, { text: '👦 Айсана', callback_data: 'ch:Айсана' }],
    [{ text: '🔙 В меню', callback_data: 'm_main' }]
  ]},
  child_menu: (name) => ({ inline_keyboard: [
    [{ text: '🎂 Важные даты', callback_data: 'ch:' + name + ':dates' }],
    [{ text: '📋 Списки', callback_data: 'ch:' + name + ':lists' }],
    [{ text: '📝 Заметки', callback_data: 'ch:' + name + ':notes' }],
    [{ text: '🔙 Назад', callback_data: 'm_children' }]
  ]}),
  settings: { inline_keyboard: [
    [{ text: '🕐 Часовой пояс', callback_data: 'set_tz' }],
    [{ text: '🆔 Мои ID', callback_data: 'set_ids' }],
    [{ text: '🔄 Отменить действие', callback_data: 'set_cancel_state' }],
    [{ text: '🧹 Очистить данные', callback_data: 'set_clear' }],
    [{ text: '🔙 В меню', callback_data: 'm_main' }]
  ]},
  wishes: { inline_keyboard: [
    [{ text: '🎬 Фильм', callback_data: 'wish:movie' }, { text: '📺 Сериал', callback_data: 'wish:series' }],
    [{ text: '🍲 Ужин', callback_data: 'wish:food' }, { text: '🚶 Погулять', callback_data: 'wish:walk' }],
    [{ text: '✍️ Свой вариант', callback_data: 'wish:custom' }],
    [{ text: '🔙 В меню', callback_data: 'm_main' }]
  ]},
  wish_genres_movie: { inline_keyboard: [
    [{ text: '😂 Комедия', callback_data: 'wish_g:movie:comedy' }, { text: '😱 Ужасы', callback_data: 'wish_g:movie:horror' }],
    [{ text: '❤️ Мелодрама', callback_data: 'wish_g:movie:romance' }, { text: '🍿 Боевик', callback_data: 'wish_g:movie:action' }],
    [{ text: '🔙 Назад', callback_data: 'm_wishes' }]
  ]},
  wish_genres_series: { inline_keyboard: [
    [{ text: '😂 Комедия', callback_data: 'wish_g:series:comedy' }, { text: '🕵️ Детектив', callback_data: 'wish_g:series:detective' }],
    [{ text: '🧙 Фэнтези', callback_data: 'wish_g:series:fantasy' }, { text: '💼 Драма', callback_data: 'wish_g:series:drama' }],
    [{ text: '🔙 Назад', callback_data: 'm_wishes' }]
  ]},
  mood: { inline_keyboard: [
    [{ text: '🥰 Влюблена', callback_data: 'mood:love' }, { text: '😍 Счастлива', callback_data: 'mood:happy' }],
    [{ text: '😊 Отлично', callback_data: 'mood:great' }, { text: '😌 Спокойна', callback_data: 'mood:calm' }],
    [{ text: '🙂 Хорошо', callback_data: 'mood:good' }, { text: '😐 Норм', callback_data: 'mood:ok' }],
    [{ text: '😔 Грустно', callback_data: 'mood:sad' }, { text: '😴 Устала', callback_data: 'mood:tired' }],
    [{ text: '😡 Злюсь', callback_data: 'mood:angry' }, { text: '🤒 Болею', callback_data: 'mood:sick' }],
    [{ text: '🔙 В меню', callback_data: 'm_main' }]
  ]},
  work: { inline_keyboard: [
    [{ text: '⏰ Напоминание', callback_data: 'work:remind' }],
    [{ text: '🤝 Встреча', callback_data: 'work:meeting' }],
    [{ text: '📁 Загрузить файл', callback_data: 'work:file' }],
    [{ text: '🔙 В меню', callback_data: 'm_main' }]
  ]},
  tasks_assign: { inline_keyboard: [
    [{ text: '👤 На себя', callback_data: 'task_assign:self' }],
    [{ text: '👥 На партнёра', callback_data: 'task_assign:partner' }],
    [{ text: '🤝 На двоих', callback_data: 'task_assign:both' }],
    [{ text: '❌ Отмена', callback_data: 'cancel' }]
  ]}
};

async function showMain(env, chatId, uid) {
  if (uid) await clearState(env, uid);
  await sendMsg(env, chatId, '🏠 <b>Главное меню</b>\nПользуйтесь кнопками внизу 👇', mainKB);
}

async function sendConfirmJan(env, chatId, label) {
  const kb = { inline_keyboard: [
    [{ text: '🔓 Без пароля', callback_data: 'jan_save:open' }, { text: '🔒 С паролем', callback_data: 'jan_save:lock' }],
    [{ text: '❌ Отмена', callback_data: 'jan_save:cancel' }]
  ]};
  return sendMsg(env, chatId, '🎙 Название: <b>' + esc(label) + '</b>\n\nКак сохранить?', kb);
}

async function showJanMenu(env, chatId, mid, uid) {
  const items = await kvGetJSON(env, 'jan_audio', []);
  const isHusband = String(uid) === String(env.HUSBAND_ID);
  let text, kb;

  if (!items.length) {
    text = isHusband
      ? '😌 <b>Аудио для Жан</b>\n\nПока пусто. Запиши голосовое — я сохраню как кнопку.\n\n<i>Можно сразу с подписью — она станет названием.</i>'
      : '😌 <b>Жан</b>\n\nПока пусто. Скоро тут появятся сообщения ❤️';
    kb = { inline_keyboard: [[{ text: '🔙 В меню', callback_data: 'm_main' }]] };
  } else {
    const rows = items.map((it, i) => {
      const label = (it.label || 'Без названия').slice(0, 25);
      const locked = !!it.locked;
      const requested = !!it.requested;
      if (isHusband) {
        const playBtn = { text: '🎧 ' + label, callback_data: 'jan_play:' + i };
        const lockBtn = { text: locked ? (requested ? '⏳' : '🔒') : '🔓', callback_data: 'jan_toggle:' + i };
        const delBtn = { text: '🗑', callback_data: 'jan_del:' + i };
        return [playBtn, lockBtn, delBtn];
      }
      const playBtn = { text: (locked ? '🔒 ' : '🎧 ') + label, callback_data: 'jan_play:' + i };
      return [playBtn];
    });
    rows.push([{ text: '🔙 В меню', callback_data: 'm_main' }]);
    const lockedCount = items.filter(x => x.locked).length;
    const pendingCount = items.filter(x => x.requested).length;
    text = isHusband
      ? '😌 <b>Аудио для Жан</b>\n\nВсего: <b>' + items.length + '</b> | Закрыто: <b>' + lockedCount + '</b>' + (pendingCount ? ' | Ждут запроса: <b>' + pendingCount + '</b>' : '') + '\n\nЧтобы добавить — пришли голосовое (можно с подписью).\n🔒 — закрыть/открыть, 🗑 — удалить, ⏳ — Жан просит открыть.'
      : '😌 <b>Сообщения от мужа</b>\n\nНажми, чтобы послушать:';
    kb = { inline_keyboard: rows };
  }

  if (mid) await editMsg(env, chatId, mid, text, kb);
  else await sendMsg(env, chatId, text, kb);
}

async function showDiaryMenu(env, chatId, mid) {
  const kb = { inline_keyboard: [
    [{ text: '👨 Дияр', callback_data: 'd_open:diar' }, { text: '👩 Катя', callback_data: 'd_open:katya' }],
    [{ text: '🔙 В меню', callback_data: 'm_main' }]
  ]};
  const text = '📓 <b>Дневник</b>\n\nЧей дневник открыть?';
  if (mid) await editMsg(env, chatId, mid, text, kb);
  else await sendMsg(env, chatId, text, kb);
}

async function showDiaryOwner(env, chatId, mid, uid, owner) {
  const isOwn = String(uid) === diaryOwnerId(env, owner);
  const label = diaryOwnerLabel(owner);
  const rows = [];
  if (isOwn) rows.push([{ text: '➕ Создать', callback_data: 'd_create' }, { text: '👁 Посмотреть', callback_data: 'd_view:' + owner }]);
  else rows.push([{ text: '👁 Посмотреть', callback_data: 'd_view:' + owner }]);
  rows.push([{ text: '🔙 Назад', callback_data: 'd_menu' }]);
  const text = '📓 <b>Дневник: ' + label + '</b>' + (isOwn ? '' : '\n\n<i>Это чужой дневник — доступны только видимые записи.</i>');
  if (mid) await editMsg(env, chatId, mid, text, { inline_keyboard: rows });
  else await sendMsg(env, chatId, text, { inline_keyboard: rows });
}

async function showDiaryFilters(env, chatId, mid, owner) {
  const kb = { inline_keyboard: [
    [{ text: '📋 Все записи', callback_data: 'd_filter:all:' + owner }],
    [{ text: '📁 По папке', callback_data: 'd_filter:folder:' + owner }],
    [{ text: '📅 По периоду', callback_data: 'd_filter:period:' + owner }],
    [{ text: '🔙 Назад', callback_data: 'd_open:' + owner }]
  ]};
  const text = '👁 <b>Просмотр — ' + diaryOwnerLabel(owner) + '</b>\n\nЧто показать?';
  if (mid) await editMsg(env, chatId, mid, text, kb);
  else await sendMsg(env, chatId, text, kb);
}

async function showDiaryFolderPicker(env, chatId, mid) {
  const rows = [];
  const keys = Object.keys(DIARY_FOLDERS);
  for (let i = 0; i < keys.length; i += 2) {
    rows.push(keys.slice(i, i + 2).map(k => ({ text: DIARY_FOLDERS[k], callback_data: 'd_folder:' + k })));
  }
  rows.push([{ text: '❌ Отмена', callback_data: 'd_cancel' }]);
  await editMsg(env, chatId, mid, '📁 <b>Выбери папку:</b>', { inline_keyboard: rows });
}

async function showDiaryVisPicker(env, chatId, mid, folder) {
  const kb = { inline_keyboard: [
    [{ text: '👥 Видимо всем', callback_data: 'd_vis:all:' + folder }],
    [{ text: '🔒 Только мне', callback_data: 'd_vis:self:' + folder }],
    [{ text: '❌ Отмена', callback_data: 'd_cancel' }]
  ]};
  await editMsg(env, chatId, mid, '📁 ' + (DIARY_FOLDERS[folder] || '') + '\n\n👁 <b>Кто увидит запись?</b>', kb);
}

async function showDiaryFolderFilter(env, chatId, mid, owner) {
  const rows = [];
  const keys = Object.keys(DIARY_FOLDERS);
  for (let i = 0; i < keys.length; i += 2) {
    rows.push(keys.slice(i, i + 2).map(k => ({ text: DIARY_FOLDERS[k], callback_data: 'd_ff:' + k + ':' + owner })));
  }
  rows.push([{ text: '🔙 Назад', callback_data: 'd_view:' + owner }]);
  await editMsg(env, chatId, mid, '📁 <b>Папка — ' + diaryOwnerLabel(owner) + '</b>', { inline_keyboard: rows });
}

async function showDiaryPeriodFilter(env, chatId, mid, owner) {
  const kb = { inline_keyboard: [
    [{ text: '7 дней', callback_data: 'd_fp:7:' + owner }, { text: '30 дней', callback_data: 'd_fp:30:' + owner }],
    [{ text: 'Этот месяц', callback_data: 'd_fp:month:' + owner }, { text: 'Всё время', callback_data: 'd_fp:all:' + owner }],
    [{ text: '🔙 Назад', callback_data: 'd_view:' + owner }]
  ]};
  await editMsg(env, chatId, mid, '📅 <b>Период — ' + diaryOwnerLabel(owner) + '</b>', kb);
}

async function showDiaryEntries(env, chatId, mid, uid, owner, filter, value) {
  const ownerId = diaryOwnerId(env, owner);
  const isOwn = String(uid) === ownerId;
  let items = await kvGetJSON(env, 'diary:' + ownerId, []);

  if (!isOwn) items = items.filter(e => e.vis === 'all');
  if (filter === 'folder' && value) items = items.filter(e => e.folder === value);
  if (filter === 'period' && value) {
    const tz = await getTz(env);
    const now = localNow(tz);
    if (value === 'month') {
      const monthStart = now.iso.slice(0, 7) + '-01';
      items = items.filter(e => e.date >= monthStart);
    } else if (value !== 'all') {
      const d = new Date(Date.now() + tz * 3600 * 1000);
      d.setUTCDate(d.getUTCDate() - Number(value));
      const cutoffIso = d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0');
      items = items.filter(e => e.date >= cutoffIso);
    }
  }
  items = items.slice().sort((a, b) => (b.id || 0) - (a.id || 0)).slice(0, 20);

  const rows = items.map(e => {
    const icon = e.type === 'text' ? '📝' : e.type === 'voice' ? '🎤' : '📹';
    const fIcon = DIARY_ICONS[e.folder] || '📁';
    const lock = e.vis === 'self' ? ' 🔒' : '';
    const dd = e.date.slice(8, 10) + '.' + e.date.slice(5, 7);
    return [{ text: icon + ' ' + dd + ' • ' + fIcon + lock, callback_data: 'd_entry:' + owner + ':' + e.id }];
  });
  if (!rows.length) rows.push([{ text: '📭 Пусто', callback_data: 'd_view:' + owner }]);
  rows.push([{ text: '🔙 Назад', callback_data: 'd_view:' + owner }]);

  let header = '📋 <b>Записи — ' + diaryOwnerLabel(owner) + '</b>';
  if (filter === 'folder' && value) header += '\n📁 ' + (DIARY_FOLDERS[value] || value);
  if (filter === 'period' && value) header += '\n📅 ' + (value === 'all' ? 'Всё время' : value === 'month' ? 'Этот месяц' : value + ' дн.');
  header += '\n\nВсего показано: <b>' + items.length + '</b>';

  if (mid) await editMsg(env, chatId, mid, header, { inline_keyboard: rows });
  else await sendMsg(env, chatId, header, { inline_keyboard: rows });
}

async function showDiaryEntry(env, chatId, mid, uid, owner, entryId) {
  const ownerId = diaryOwnerId(env, owner);
  const isOwn = String(uid) === ownerId;
  const all = await kvGetJSON(env, 'diary:' + ownerId, []);
  const e = all.find(x => String(x.id) === String(entryId));
  if (!e) return editMsg(env, chatId, mid, '⚠️ Запись не найдена.', { inline_keyboard: [[{ text: '🔙 Назад', callback_data: 'd_view:' + owner }]] });
  if (!isOwn && e.vis !== 'all') return editMsg(env, chatId, mid, '🔒 Эта запись приватная.', { inline_keyboard: [[{ text: '🔙 Назад', callback_data: 'd_view:' + owner }]] });

  const header = '📅 <b>' + e.date + '</b> | ' + (DIARY_FOLDERS[e.folder] || '📁') + '\n' + (e.vis === 'self' ? '🔒 Только я' : '👥 Видимо всем');
  const rows = [];
  if (isOwn) rows.push([{ text: '🗑 Удалить', callback_data: 'd_del:' + owner + ':' + e.id }]);
  rows.push([{ text: '🔙 Назад', callback_data: 'd_view:' + owner }]);

  if (e.type === 'text') {
    await editMsg(env, chatId, mid, header + '\n\n' + esc(e.content), { inline_keyboard: rows });
  } else if (e.type === 'voice') {
    await editMsg(env, chatId, mid, header + '\n\n🎤 Голосовая запись — ниже 👇', { inline_keyboard: rows });
    await sendVoice(env, chatId, e.content, e.date + ' • ' + (DIARY_FOLDERS[e.folder] || ''));
  } else if (e.type === 'video') {
    await editMsg(env, chatId, mid, header + '\n\n📹 Кружок — ниже 👇', { inline_keyboard: rows });
    await sendVideoNote(env, chatId, e.content);
  }
}

async function showChildren(env, chatId, mid) {
  if (mid) await editMsg(env, chatId, mid, '👶 <b>Выберите ребёнка:</b>', KB.children);
  else await sendMsg(env, chatId, '👶 <b>Выберите ребёнка:</b>', KB.children);
}

async function showChildData(env, chatId, mid, name, type) {
  const key = 'child:' + name + ':' + type;
  const items = await kvGetJSON(env, key, []);
  let title = '';
  let body = '';
  let rows = [];

  if (type === 'dates') {
    title = '🎂 <b>Даты — ' + name + '</b>';
    body = items.length ? items.map((d, i) => (i + 1) + '. ' + esc(d.title) + ' — <b>' + d.date + '</b> (' + d.author + ')').join('\n') : 'Пока пусто.';
    rows.push([{ text: '➕ Добавить дату', callback_data: 'ch_add:' + name + ':dates' }]);
    if (items.length) rows.push([{ text: '🗑 Удалить последнюю', callback_data: 'ch_pop:' + name + ':dates' }]);
  } else if (type === 'lists') {
    title = '📋 <b>Списки — ' + name + '</b>';
    body = items.length ? items.map(it => (it.done ? '✅' : '⬜') + ' ' + esc(it.text) + ' (' + it.author + ')').join('\n') : 'Пока пусто.';
    items.forEach((it, i) => {
      rows.push([
        { text: (it.done ? '✅' : '⬜') + ' ' + it.text.slice(0, 20), callback_data: 'ch_t:' + name + ':lists:' + i },
        { text: '🗑', callback_data: 'ch_d:' + name + ':lists:' + i }
      ]);
    });
    rows.push([{ text: '➕ Добавить пункт', callback_data: 'ch_add:' + name + ':lists' }]);
  } else if (type === 'notes') {
    title = '📝 <b>Заметки — ' + name + '</b>';
    body = items.length ? items.map((n, i) => (i + 1) + '. ' + esc(n.text) + '\n<i>' + n.date + ' — ' + n.author + '</i>').join('\n\n') : 'Пока пусто.';
    rows.push([{ text: '➕ Добавить заметку', callback_data: 'ch_add:' + name + ':notes' }]);
    if (items.length) rows.push([{ text: '🗑 Удалить последнюю', callback_data: 'ch_pop:' + name + ':notes' }]);
  }
  rows.push([{ text: '🔙 Назад', callback_data: 'ch:' + name }]);
  const text = title + '\n\n' + body;
  if (mid) await editMsg(env, chatId, mid, text, { inline_keyboard: rows });
  else await sendMsg(env, chatId, text, { inline_keyboard: rows });
}

async function showSettings(env, chatId, mid, note) {
  const tz = await getTz(env);
  const text = '⚙️ <b>Настройки</b>\n\n🕐 Часовой пояс: <b>UTC' + (tz >= 0 ? '+' : '') + tz + '</b>' + (note ? '\n\n' + note : '');
  if (mid) await editMsg(env, chatId, mid, text, KB.settings);
  else await sendMsg(env, chatId, text, KB.settings);
}

async function showTz(env, chatId, mid) {
  const tz = await getTz(env);
  const vals = [-8, -5, -3, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12];
  const rows = [];
  for (let i = 0; i < vals.length; i += 4) {
    rows.push(vals.slice(i, i + 4).map(v => ({
      text: (v === tz ? '✅ ' : '') + 'UTC' + (v >= 0 ? '+' : '') + v,
      callback_data: 'tz:' + v
    })));
  }
  rows.push([{ text: '🔙 Назад', callback_data: 'm_settings' }]);
  await editMsg(env, chatId, mid, '🕐 <b>Часовой пояс</b>\nСейчас: <b>UTC' + (tz >= 0 ? '+' : '') + tz + '</b>', { inline_keyboard: rows });
}

async function showIds(env, chatId, mid, uid) {
  const text = '🆔 <b>Ваши ID</b>\n\nВаш: <code>' + uid + '</code>\nЖена: <code>' + (env.WIFE_ID || '—') + '</code>\nМуж: <code>' + (env.HUSBAND_ID || '—') + '</code>';
  await editMsg(env, chatId, mid, text, { inline_keyboard: [[{ text: '🔙 Назад', callback_data: 'm_settings' }]] });
}

async function showClear(env, chatId, mid) {
  await editMsg(env, chatId, mid, '🧹 <b>Очистка данных</b>\n\nУдалить ВСЕ данные? (дневник не тронется)', {
    inline_keyboard: [
      [{ text: '🗑 Да, удалить', callback_data: 'set_clear_yes' }],
      [{ text: '🔙 Отмена', callback_data: 'm_settings' }]
    ]
  });
}

async function showNotes(env, chatId, mid) {
  const items = await kvGetJSON(env, 'notes', []);
  const body = items.length ? items.slice(-20).map(n => '• ' + esc(n.text) + ' <i>(' + n.author + ')</i>').join('\n') : 'Пока пусто.';
  const kb = { inline_keyboard: [
    [{ text: '➕ Добавить', callback_data: 'notes_add' }],
    ...(items.length ? [[{ text: '🗑 Удалить последнюю', callback_data: 'notes_pop' }]] : []),
    [{ text: '🔙 В меню', callback_data: 'm_main' }]
  ]};
  if (mid) await editMsg(env, chatId, mid, '📝 <b>Заметки</b>\n\n' + body, kb);
  else await sendMsg(env, chatId, '📝 <b>Заметки</b>\n\n' + body, kb);
}

async function showCompliments(env, chatId, mid) {
  const kb = { inline_keyboard: [
    [{ text: '💌 Получить комплимент', callback_data: 'comp_rand' }],
    [{ text: '🔙 В меню', callback_data: 'm_main' }]
  ]};
  if (mid) await editMsg(env, chatId, mid, '💌 <b>Комплименты</b>\n\nНажми кнопку, чтобы прочитать.', kb);
  else await sendMsg(env, chatId, '💌 <b>Комплименты</b>\n\nНажми кнопку, чтобы прочитать.', kb);
}

async function showMood(env, chatId, mid) {
  if (mid) await editMsg(env, chatId, mid, '😊 <b>Как ты себя чувствуешь?</b>', KB.mood);
  else await sendMsg(env, chatId, '😊 <b>Как ты себя чувствуешь?</b>', KB.mood);
}

async function showWishes(env, chatId, mid) {
  if (mid) await editMsg(env, chatId, mid, '✨ <b>Чего хочешь?</b>', KB.wishes);
  else await sendMsg(env, chatId, '✨ <b>Чего хочешь?</b>', KB.wishes);
}

async function showWork(env, chatId, mid) {
  if (mid) await editMsg(env, chatId, mid, '💼 <b>Рабочий раздел</b>\nВыбери действие:', KB.work);
  else await sendMsg(env, chatId, '💼 <b>Рабочий раздел</b>\nВыбери действие:', KB.work);
}

async function showPlans(env, chatId, mid) {
  const items = await kvGetJSON(env, 'plans', []);
  const body = items.length ? items.map(it => (it.done ? '✅' : '⬜') + ' ' + esc(it.text)).join('\n') : 'Пока пусто.';
  const rows = items.map((it, i) => [
    { text: (it.done ? '✅' : '⬜') + ' ' + it.text.slice(0, 20), callback_data: 'plan_t:' + i },
    { text: '🗑', callback_data: 'plan_d:' + i }
  ]);
  rows.push([{ text: '➕ Добавить план', callback_data: 'plan_add' }], [{ text: '🔙 В меню', callback_data: 'm_main' }]);
  const kb = { inline_keyboard: rows };
  const text = '📊 <b>Финансовые планы / Цели</b>\n\n' + body;
  if (mid) await editMsg(env, chatId, mid, text, kb);
  else await sendMsg(env, chatId, text, kb);
}

async function showMemory(env, chatId, mid) {
  const items = await kvGetJSON(env, 'memories', []);
  const kb = { inline_keyboard: [
    [{ text: '📸 Добавить воспоминание', callback_data: 'mem_add' }],
    [{ text: '🎲 Случайное фото', callback_data: 'mem_rand' }],
    [{ text: '🔙 В меню', callback_data: 'm_main' }]
  ]};
  const text = '📸 <b>Копилка воспоминаний</b>\n\nСохранено моментов: <b>' + items.length + '</b>';
  if (mid) await editMsg(env, chatId, mid, text, kb);
  else await sendMsg(env, chatId, text, kb);
}

async function showTasks(env, chatId, mid) {
  const items = await kvGetJSON(env, 'tasks', []);
  const body = items.length ? items.map(t => {
    const who = t.assignee === 'self'
      ? (t.creator === String(env.WIFE_ID) ? 'Жан' : 'Муж')
      : t.assignee === 'partner'
        ? (t.creator === String(env.WIFE_ID) ? 'Муж' : 'Жан')
        : 'Оба';
    return (t.done ? '✅' : '⬜') + ' ' + esc(t.text) + ' [' + who + ']';
  }).join('\n') : 'Пока пусто.';
  const rows = items.map((it, i) => [
    { text: (it.done ? '✅' : '⬜') + ' ' + it.text.slice(0, 18), callback_data: 'task_t:' + i },
    { text: '🗑', callback_data: 'task_d:' + i }
  ]);
  rows.push([{ text: '➕ Добавить задачу', callback_data: 'task_add' }], [{ text: '🔙 В меню', callback_data: 'm_main' }]);
  if (mid) await editMsg(env, chatId, mid, '📋 <b>Задачи</b>\n\n' + body, { inline_keyboard: rows });
  else await sendMsg(env, chatId, '📋 <b>Задачи</b>\n\n' + body, { inline_keyboard: rows });
}

async function handleCallback(env, cb) {
  const uid = cb.from.id;
  const chatId = cb.message.chat.id;
  const mid = cb.message.message_id;
  const data = cb.data || '';
  await answerCb(env, cb.id);

  if (data === 'cancel' || data === 'm_main') {
    await env.FAMILY_BOT_KV.delete('temp_diary:' + uid);
    return showMain(env, chatId, uid);
  }
  if (data === 'd_cancel') {
    await env.FAMILY_BOT_KV.delete('temp_diary:' + uid);
    await clearState(env, uid);
    return showMain(env, chatId, uid);
  }
  if (data.startsWith('m_')) await clearState(env, uid);

  switch (data) {
    case 'm_notes': return showNotes(env, chatId, mid);
    case 'm_compliments': return showCompliments(env, chatId, mid);
    case 'm_mood': return showMood(env, chatId, mid);
    case 'm_shopping': return renderCheck(env, chatId, mid, 'shopping', '🛒 <b>Покупки</b>', 'shop', 'm_main');
    case 'm_plans': return showPlans(env, chatId, mid);
    case 'm_wishes': return showWishes(env, chatId, mid);
    case 'm_work': return showWork(env, chatId, mid);
    case 'm_memory': return showMemory(env, chatId, mid);
    case 'm_children': return showChildren(env, chatId, mid);
    case 'm_settings': return showSettings(env, chatId, mid);
    case 'm_tasks': return showTasks(env, chatId, mid);

    case 'set_tz': return showTz(env, chatId, mid);
    case 'set_ids': return showIds(env, chatId, mid, uid);
    case 'set_clear': return showClear(env, chatId, mid);
    case 'set_cancel_state':
      await clearState(env, uid);
      return showSettings(env, chatId, mid, '✅ Действие отменено.');
    case 'set_clear_yes': {
      const keys = ['notes', 'compliments', 'shopping', 'plans', 'wishes', 'work', 'tasks', 'memories', 'work_reminders', 'work_meetings'];
      for (const k of keys) await kvDel(env, k);
      for (const child of ['Милана', 'Айсана']) {
        await kvDel(env, 'child:' + child + ':dates');
        await kvDel(env, 'child:' + child + ':lists');
        await kvDel(env, 'child:' + child + ':notes');
      }
      return showSettings(env, chatId, mid, '✅ Все данные очищены (дневник сохранён)');
    }

    case 'notes_add':
      await setState(env, uid, 'note_text');
      return editMsg(env, chatId, mid, 'Введите текст:', KB.cancel);
    case 'notes_pop': {
      const arr = await kvGetJSON(env, 'notes', []);
      arr.pop();
      await kvSet(env, 'notes', arr);
      return showNotes(env, chatId, mid);
    }
    case 'comp_rand': {
      const comp = CUSTOM_COMPLIMENTS[Math.floor(Math.random() * CUSTOM_COMPLIMENTS.length)];
      return editMsg(env, chatId, mid, '💌 ' + esc(comp), {
        inline_keyboard: [
          [{ text: '🔁 Ещё', callback_data: 'comp_rand' }],
          [{ text: '🔙 Назад', callback_data: 'm_compliments' }]
        ]
      });
    }
    case 'shop_add':
      await setState(env, uid, 'shop_text');
      return editMsg(env, chatId, mid, 'Что купить?', KB.cancel);
    case 'plan_add':
      await setState(env, uid, 'plan_text');
      return editMsg(env, chatId, mid, 'Введите план (например, Оплатить кредит):', KB.cancel);

    case 'mem_add':
      await setState(env, uid, 'mem_wait_photo');
      return editMsg(env, chatId, mid, '📸 Отправьте мне фотографию и добавьте к ней подпись (текст) в одном сообщении.', KB.cancel);
    case 'mem_rand': {
      const items = await kvGetJSON(env, 'memories', []);
      if (!items.length) return editMsg(env, chatId, mid, 'Копилка пуста.', { inline_keyboard: [[{ text: '🔙 Назад', callback_data: 'm_memory' }]] });
      const pick = items[Math.floor(Math.random() * items.length)];
      await sendPhoto(env, chatId, pick.file_id, '📸 <i>' + pick.date + ' — ' + pick.author + '</i>\n\n' + esc(pick.caption));
      return editMsg(env, chatId, mid, 'Вот ваше случайное воспоминание! 👆', { inline_keyboard: [[{ text: '🔙 Назад', callback_data: 'm_memory' }]] });
    }

    case 'wish:movie': return editMsg(env, chatId, mid, 'Выбери жанр фильма:', KB.wish_genres_movie);
    case 'wish:series': return editMsg(env, chatId, mid, 'Выбери жанр сериала:', KB.wish_genres_series);
    case 'wish:food':
      await setState(env, uid, 'wish_do:Ужин');
      return editMsg(env, chatId, mid, 'Напиши, что хочешь на ужин (например: Суши, Пицца, Паста):', KB.cancel);
    case 'wish:walk':
      await setState(env, uid, 'wish_do:Погулять');
      return editMsg(env, chatId, mid, 'Куда пойдем? (например: В парк, В кино, Просто проветриться):', KB.cancel);
    case 'wish:custom':
      await setState(env, uid, 'wish_do:Свой вариант');
      return editMsg(env, chatId, mid, 'Напиши, чего бы тебе хотелось сегодня:', KB.cancel);

    case 'work:remind':
      await setState(env, uid, 'work_remind');
      return editMsg(env, chatId, mid, 'О чем напомнить?', KB.cancel);
    case 'work:meeting':
      await setState(env, uid, 'work_meeting');
      return editMsg(env, chatId, mid, 'Введи данные встречи (Время | Место | Кто):', KB.cancel);
    case 'work:file':
      await clearState(env, uid);
      return editMsg(env, chatId, mid, '📁 Просто отправь мне документ в чат, и я его сохраню в разделе "Работа".', KB.cancel);

    case 'task_add':
      await setState(env, uid, 'task_text');
      return editMsg(env, chatId, mid, 'Введите задачу:', KB.cancel);
    case 'task_assign:self':
    case 'task_assign:partner':
    case 'task_assign:both': {
      const assignee = data.split(':')[1];
      const text = await env.FAMILY_BOT_KV.get('temp_task:' + uid);
      if (text) {
        const arr = await kvGetJSON(env, 'tasks', []);
        arr.push({ text: text, assignee: assignee, done: false, creator: String(uid) });
        await kvSet(env, 'tasks', arr);
        await env.FAMILY_BOT_KV.delete('temp_task:' + uid);
      }
      await clearState(env, uid);
      return showTasks(env, chatId, mid);
    }
    default: break;
  }

  if (data === 'd_menu') return showDiaryMenu(env, chatId, mid);
  if (data.startsWith('d_open:')) return showDiaryOwner(env, chatId, mid, uid, data.split(':')[1]);
  if (data === 'd_create') {
    await env.FAMILY_BOT_KV.delete('temp_diary:' + uid);
    return showDiaryFolderPicker(env, chatId, mid);
  }
  if (data.startsWith('d_folder:')) {
    const folder = data.split(':')[1];
    await env.FAMILY_BOT_KV.put('temp_diary:' + uid, JSON.stringify({ folder: folder }));
    return showDiaryVisPicker(env, chatId, mid, folder);
  }
  if (data.startsWith('d_vis:')) {
    const parts = data.split(':');
    const vis = parts[1];
    const folder = parts[2];
    await env.FAMILY_BOT_KV.put('temp_diary:' + uid, JSON.stringify({ folder: folder, vis: vis }));
    await setState(env, uid, 'diary_content');
    return editMsg(env, chatId, mid, '📓 <b>Новая запись</b>\n\n📁 ' + DIARY_FOLDERS[folder] + '\n👁 ' + (vis === 'all' ? 'Видимо всем' : 'Только мне') + '\n\nОтправь текст, голосовое или кружок 👇', KB.cancel);
  }
  if (data.startsWith('d_view:')) return showDiaryFilters(env, chatId, mid, data.split(':')[1]);
  if (data.startsWith('d_filter:')) {
    const parts = data.split(':');
    const kind = parts[1];
    const owner = parts[2];
    if (kind === 'all') return showDiaryEntries(env, chatId, mid, uid, owner, null, null);
    if (kind === 'folder') return showDiaryFolderFilter(env, chatId, mid, owner);
    if (kind === 'period') return showDiaryPeriodFilter(env, chatId, mid, owner);
  }
  if (data.startsWith('d_ff:')) {
    const parts = data.split(':');
    return showDiaryEntries(env, chatId, mid, uid, parts[2], 'folder', parts[1]);
  }
  if (data.startsWith('d_fp:')) {
    const parts = data.split(':');
    return showDiaryEntries(env, chatId, mid, uid, parts[2], 'period', parts[1]);
  }
  if (data.startsWith('d_entry:')) {
    const parts = data.split(':');
    return showDiaryEntry(env, chatId, mid, uid, parts[1], parts[2]);
  }
  if (data.startsWith('d_del:')) {
    const parts = data.split(':');
    const owner = parts[1];
    const entryId = parts[2];
    if (String(uid) !== diaryOwnerId(env, owner)) return;
    const ownerId = diaryOwnerId(env, owner);
    const arr = await kvGetJSON(env, 'diary:' + ownerId, []);
    const newArr = arr.filter(e => String(e.id) !== String(entryId));
    await kvSet(env, 'diary:' + ownerId, newArr);
    return editMsg(env, chatId, mid, '🗑 Запись удалена.', { inline_keyboard: [[{ text: '🔙 К дневнику', callback_data: 'd_open:' + owner }]] });
  }

  if (data.startsWith('jan_save:')) {
    if (String(uid) !== String(env.HUSBAND_ID)) return;
    const mode = data.split(':')[1];
    if (mode === 'cancel') {
      await env.FAMILY_BOT_KV.delete('temp_jan_voice:' + uid);
      await clearState(env, uid);
      return editMsg(env, chatId, mid, '❌ Отменено.', { inline_keyboard: [[{ text: '🔙 В меню', callback_data: 'm_main' }]] });
    }
    const raw = await env.FAMILY_BOT_KV.get('temp_jan_voice:' + uid);
    if (!raw) return editMsg(env, chatId, mid, '⚠️ Данные потерялись, пришли голосовое заново.', { inline_keyboard: [[{ text: '🔙 В меню', callback_data: 'm_main' }]] });
    const t = JSON.parse(raw);
    const items = await kvGetJSON(env, 'jan_audio', []);
    items.push({ label: t.label || 'Без названия', file_id: t.file_id, locked: mode === 'lock', requested: false });
    await kvSet(env, 'jan_audio', items);
    await env.FAMILY_BOT_KV.delete('temp_jan_voice:' + uid);
    await clearState(env, uid);
    await editMsg(env, chatId, mid, '✅ Сохранено «' + esc(t.label) + '» ' + (mode === 'lock' ? '🔒 (с паролем)' : '🔓 (без пароля)'), { inline_keyboard: [[{ text: '🔙 В меню', callback_data: 'm_main' }]] });
    return showJanMenu(env, chatId, null, uid);
  }

  if (data.startsWith('jan_toggle:')) {
    if (String(uid) !== String(env.HUSBAND_ID)) return;
    const idx = Number(data.split(':')[1]);
    const items = await kvGetJSON(env, 'jan_audio', []);
    if (items[idx]) {
      items[idx].locked = !items[idx].locked;
      if (!items[idx].locked) items[idx].requested = false;
      await kvSet(env, 'jan_audio', items);
    }
    return showJanMenu(env, chatId, mid, uid);
  }

  if (data.startsWith('jan_play:')) {
    const idx = Number(data.split(':')[1]);
    const items = await kvGetJSON(env, 'jan_audio', []);
    const item = items[idx];
    if (!item) return sendMsg(env, chatId, '⚠️ Запись не найдена.');
    if (item.locked) {
      const isHusband = String(uid) === String(env.HUSBAND_ID);
      if (isHusband) return sendVoice(env, chatId, item.file_id);
      if (!item.requested) {
        item.requested = true;
        await kvSet(env, 'jan_audio', items);
        if (env.HUSBAND_ID) {
          const kb = { inline_keyboard: [
            [{ text: '✅ Открыть', callback_data: 'jan_unlock:' + idx }],
            [{ text: '🔒 Пусть подождёт', callback_data: 'jan_deny:' + idx }]
          ]};
          await sendMsg(env, env.HUSBAND_ID, '⏳ <b>Жан просит открыть:</b> «' + esc(item.label) + '»\n\nОткрыть доступ?', kb);
        }
        return sendMsg(env, chatId, '🔒 «' + esc(item.label) + '» пока закрыто.\n\n⏳ Запрос отправлен. Скоро муж откроет 🤍', mainKB);
      }
      return sendMsg(env, chatId, '⏳ Запрос уже отправлен. Подожди немного 🤍', mainKB);
    }
    return sendVoice(env, chatId, item.file_id);
  }

  if (data.startsWith('jan_unlock:')) {
    if (String(uid) !== String(env.HUSBAND_ID)) return;
    const idx = Number(data.split(':')[1]);
    const items = await kvGetJSON(env, 'jan_audio', []);
    if (items[idx]) {
      items[idx].locked = false;
      items[idx].requested = false;
      await kvSet(env, 'jan_audio', items);
    }
    return editMsg(env, chatId, mid, '✅ Открыто — «' + esc(items[idx] ? items[idx].label : '') + '». Жан может слушать.');
  }

  if (data.startsWith('jan_deny:')) {
    if (String(uid) !== String(env.HUSBAND_ID)) return;
    const idx = Number(data.split(':')[1]);
    const items = await kvGetJSON(env, 'jan_audio', []);
    if (items[idx]) {
      items[idx].requested = false;
      await kvSet(env, 'jan_audio', items);
    }
    return editMsg(env, chatId, mid, '🔒 Оставлено закрытым. Жан может запросить снова.');
  }

  if (data.startsWith('jan_del:')) {
    if (String(uid) !== String(env.HUSBAND_ID)) return;
    const idx = Number(data.split(':')[1]);
    const items = await kvGetJSON(env, 'jan_audio', []);
    if (items[idx]) {
      items.splice(idx, 1);
      await kvSet(env, 'jan_audio', items);
    }
    return showJanMenu(env, chatId, mid, uid);
  }

  if (data.startsWith('tz:')) {
    const tzVal = data.split(':')[1];
    await kvSet(env, 'settings:tz', tzVal);
    return showSettings(env, chatId, mid, '✅ Пояс: UTC' + (Number(tzVal) >= 0 ? '+' : '') + tzVal);
  }

  if (data.startsWith('mood:')) {
    const mood = data.split(':')[1];
    const responses = {
      love: "🥰 Жан, я тоже безумно тебя люблю! Ты мое всё.",
      happy: "😍 Солнце, твоя улыбка делает этот мир намного лучше!",
      great: "😊 Отлично! Пусть этот день принесет только радость.",
      calm: "😌 Спокойствие — это прекрасно. Отдыхай, солнце.",
      good: "🙂 Хорошо, что тебе хорошо! Обнимаю.",
      ok: "😐 Норм? Если что, я рядом. Может, обниму?",
      sad: "😔 Жан, не грусти. Я всегда рядом и готов поддержать. Хочешь поговорить об этом?",
      tired: "😴 Ты сегодня много сделала, солнце. Отдохни, а я постараюсь взять всё на себя.",
      angry: "😡 Кто тебя обидел? Я готов выслушать и поддержать. Выпусти пар.",
      sick: "🤒 Бедная моя... Поправляйся, солнце. Нужно что-то купить? Чем помочь?"
    };
    const reply = responses[mood] || "Я рядом.";
    await editMsg(env, chatId, mid, 'Твое настроение: <b>' + mood + '</b>\n\n' + reply, { inline_keyboard: [[{ text: '🔙 В меню', callback_data: 'm_main' }]] });
    if (String(uid) === String(env.WIFE_ID) && env.HUSBAND_ID) {
      const husbandMsg = '⚠️ <b>Жан отметила настроение:</b> ' + mood + '\n\n' + (mood === 'tired' || mood === 'sad' ? 'Ей сейчас нужна поддержка. Может, обнимешь или закажешь вкусняшку?' : 'Всё хорошо!');
      await sendMsg(env, env.HUSBAND_ID, husbandMsg);
    }
    return;
  }

  if (data.startsWith('wish_g:')) {
    const parts = data.split(':');
    const type = parts[1];
    const genre = parts[2];
    const list = type === 'movie' ? MOVIES[genre] : SERIES[genre];
    if (!list) return;
    const item = list[Math.floor(Math.random() * list.length)];
    await env.FAMILY_BOT_KV.put('wish_pending:' + uid, JSON.stringify({ type: type, genre: genre, item: item }));
    const typeName = type === 'movie' ? 'Фильм' : 'Сериал';
    return editMsg(env, chatId, mid, '🎬 <b>Предложение:</b>\nПосмотреть ' + typeName.toLowerCase() + ' «' + item + '»?\n\nЖанр: ' + genre, {
      inline_keyboard: [
        [{ text: '✅ Смотрим!', callback_data: 'wish_final:' + type }],
        [{ text: '🎲 Давай другой', callback_data: 'wish_g:' + type + ':' + genre }],
        [{ text: '🔙 Назад', callback_data: 'm_wishes' }]
      ]
    });
  }

  if (data.startsWith('wish_final:')) {
    const type = data.split(':')[1];
    const pendingStr = await env.FAMILY_BOT_KV.get('wish_pending:' + uid);
    if (!pendingStr) return editMsg(env, chatId, mid, 'Ошибка. Попробуйте заново.', { inline_keyboard: [[{ text: '🔙 В меню', callback_data: 'm_main' }]] });
    const parsed = JSON.parse(pendingStr);
    const textW = 'Посмотреть ' + (type === 'movie' ? 'фильм' : 'сериал') + ' «' + parsed.item + '»';
    await clearState(env, uid);
    await env.FAMILY_BOT_KV.delete('wish_pending:' + uid);
    await editMsg(env, chatId, mid, 'Ты предложил: <b>' + textW + '</b>. Ждем ответа!', { inline_keyboard: [[{ text: '🔙 В меню', callback_data: 'm_main' }]] });
    const partnerId = String(uid) === String(env.WIFE_ID) ? env.HUSBAND_ID : env.WIFE_ID;
    if (partnerId) {
      const kb = { inline_keyboard: [
        [{ text: '✅ Я за! Давай сделаем это!', callback_data: 'wish_resp:yes' }],
        [{ text: '🤔 Я подумаю.', callback_data: 'wish_resp:no' }]
      ]};
      await sendMsg(env, partnerId, '✨ <b>Предложение на сегодня:</b>\n' + textW + '\n\nЧто скажешь?', kb);
    }
    return;
  }

  if (data.startsWith('wish_resp:')) {
    const ans = data.split(':')[1];
    const respText = ans === 'yes' ? '✅ Я за! Давай сделаем это!' : '🤔 Я подумаю.';
    return editMsg(env, chatId, mid, 'Твой ответ: <b>' + respText + '</b>');
  }

  if (data.startsWith('ch:')) {
    const parts = data.split(':');
    const name = parts[1];
    if (parts.length === 2) return editMsg(env, chatId, mid, '👶 <b>Раздел: ' + name + '</b>', KB.child_menu(name));
    return showChildData(env, chatId, mid, name, parts[2]);
  }
  if (data.startsWith('ch_add:')) {
    const parts = data.split(':');
    const name = parts[1];
    const type = parts[2];
    await setState(env, uid, 'ch_text:' + name + ':' + type);
    const prompt = type === 'dates' ? 'Формат: <b>Название | ГГГГ-ММ-ДД</b>' : type === 'lists' ? 'Введите пункт списка:' : 'Введите заметку:';
    return editMsg(env, chatId, mid, prompt, KB.cancel);
  }
  if (data.startsWith('ch_pop:')) {
    const parts = data.split(':');
    const name = parts[1];
    const type = parts[2];
    const arr = await kvGetJSON(env, 'child:' + name + ':' + type, []);
    arr.pop();
    await kvSet(env, 'child:' + name + ':' + type, arr);
    return showChildData(env, chatId, mid, name, type);
  }

  if (data.startsWith('plan_t:') || data.startsWith('plan_d:')) {
    const i = Number(data.split(':')[1]);
    const arr = await kvGetJSON(env, 'plans', []);
    if (arr[i]) {
      if (data.startsWith('plan_t:')) arr[i].done = !arr[i].done;
      else arr.splice(i, 1);
      await kvSet(env, 'plans', arr);
    }
    return showPlans(env, chatId, mid);
  }

  if (data.startsWith('task_t:') || data.startsWith('task_d:')) {
    const i = Number(data.split(':')[1]);
    const arr = await kvGetJSON(env, 'tasks', []);
    if (arr[i]) {
      if (data.startsWith('task_t:')) arr[i].done = !arr[i].done;
      else arr.splice(i, 1);
      await kvSet(env, 'tasks', arr);
    }
    return showTasks(env, chatId, mid);
  }

  if (data.startsWith('shop_')) {
    const i = Number(data.split(':')[1]);
    const arr = await kvGetJSON(env, 'shopping', []);
    if (arr[i]) {
      if (data.startsWith('shop_t:')) arr[i].done = !arr[i].done;
      else arr.splice(i, 1);
      await kvSet(env, 'shopping', arr);
    }
    return renderCheck(env, chatId, mid, 'shopping', '🛒 <b>Покупки</b>', 'shop', 'm_main');
  }

  await sendMsg(env, chatId, 'Кнопка устарела. /start', mainKB);
}

async function renderCheck(env, chatId, mid, key, title, prefix, back) {
  const items = await kvGetJSON(env, key, []);
  const body = items.length ? items.map(it => (it.done ? '✅' : '⬜') + ' ' + esc(it.text) + ' <i>(' + it.author + ')</i>').join('\n') : 'Пока пусто.';
  const rows = items.map((it, i) => [
    { text: (it.done ? '✅' : '⬜') + ' ' + it.text.slice(0, 20), callback_data: prefix + '_t:' + i },
    { text: '🗑', callback_data: prefix + '_d:' + i }
  ]);
  rows.push([{ text: '➕ Добавить', callback_data: prefix + '_add' }], [{ text: '🔙 В меню', callback_data: back }]);
  if (mid) await editMsg(env, chatId, mid, title + '\n\n' + body, { inline_keyboard: rows });
  else await sendMsg(env, chatId, title + '\n\n' + body, { inline_keyboard: rows });
}

async function askAI(env, userText) {
  if (!env.AI) return "⚠️ Ошибка: ИИ не подключен в настройках Cloudflare.";
  try {
    const response = await env.AI.run('@cf/meta/llama-3.1-8b-instruct', {
      messages: [
        { role: "system", content: "Ты умный, краткий и заботливый семейный помощник. Отвечай по делу, дружелюбно и без лишней воды." },
        { role: "user", content: userText }
      ]
    });
    return response.response || "Не удалось получить ответ.";
  } catch (e) {
    console.error("AI Error:", e);
    return '❌ Ошибка ИИ: ' + (e.message || 'попробуй позже');
  }
}

async function handleMessage(env, msg) {
  const uid = msg.from.id;
  const chatId = msg.chat.id;
  const state = await getState(env, uid);
  const author = String(uid) === String(env.WIFE_ID) ? 'Жан' : 'Муж';
  const tz = await getTz(env);
  const now = localNow(tz);

  if (state === 'diary_content') {
    const tempRaw = await env.FAMILY_BOT_KV.get('temp_diary:' + uid);
    const temp = tempRaw ? JSON.parse(tempRaw) : { folder: 'general', vis: 'self' };
    let dtype = null;
    let content = null;

    if (msg.voice) {
      dtype = 'voice';
      content = msg.voice.file_id;
    } else if (msg.video_note) {
      dtype = 'video';
      content = msg.video_note.file_id;
    } else if (msg.text && msg.text.trim()) {
      dtype = 'text';
      content = msg.text.trim();
    }

    if (dtype) {
      const ownerId = String(uid);
      const arr = await kvGetJSON(env, 'diary:' + ownerId, []);
      arr.push({
        id: Date.now(),
        type: dtype,
        content: content,
        folder: temp.folder || 'general',
        vis: temp.vis || 'self',
        date: now.iso
      });
      await kvSet(env, 'diary:' + ownerId, arr);
      await env.FAMILY_BOT_KV.delete('temp_diary:' + uid);
      await clearState(env, uid);
      await sendMsg(env, chatId, '✅ Запись сохранена в дневник (' + now.iso + ').', mainKB);
      const ownerKey = String(uid) === String(env.HUSBAND_ID) ? 'diar' : 'katya';
      return showDiaryOwner(env, chatId, null, uid, ownerKey);
    }
    return sendMsg(env, chatId, 'Отправь текст, голосовое или кружок (или нажми Отмена).', KB.cancel);
  }

  if (msg.voice) {
    if (String(uid) === String(env.HUSBAND_ID) && !state) {
      const fileId = msg.voice.file_id;
      const caption = (msg.caption || '').trim();
      await env.FAMILY_BOT_KV.put('temp_jan_voice:' + uid, JSON.stringify({ file_id: fileId, label: caption || null }));
      if (caption) {
        await setState(env, uid, 'jan_confirm');
        return sendConfirmJan(env, chatId, caption.slice(0, 50));
      } else {
        await setState(env, uid, 'jan_wait_label');
        return sendMsg(env, chatId, '🎙 Голосовое получено! Пришли подпись (название кнопки).\n\n<i>Совет: в следующий раз добавь подпись прямо к голосовому.</i>', KB.cancel);
      }
    }
    return sendMsg(env, chatId, '⚠️ Голосовые сейчас не принимаю. Выбери пункт в меню 👇', mainKB);
  }

  if (msg.photo && state === 'mem_wait_photo') {
    const photoId = msg.photo[msg.photo.length - 1].file_id;
    const caption = msg.caption || 'Без подписи';
    const arr = await kvGetJSON(env, 'memories', []);
    arr.push({ file_id: photoId, caption: caption, date: now.iso, author: author });
    await kvSet(env, 'memories', arr);
    await clearState(env, uid);
    await sendMsg(env, chatId, '✅ Воспоминание сохранено в копилку!', mainKB);
    return showMemory(env, chatId, null);
  }

  if (msg.document) {
    await sendMsg(env, chatId, '📁 Файл <b>' + esc(msg.document.file_name) + '</b> получен! Я его сохранил.', mainKB);
    return;
  }

  const text = (msg.text || '').trim();
  if (!text) return;

  if (text === '/start' || text === '/menu' || text === '/cancel' || text === '🏠 В меню') return showMain(env, chatId, uid);
  if (text === '😌 Жан') { await clearState(env, uid); return showJanMenu(env, chatId, null, uid); }
  if (text === '📓 Дневник') { await clearState(env, uid); return showDiaryMenu(env, chatId, null); }
  if (text === '📝 Заметки') { await clearState(env, uid); return showNotes(env, chatId, null); }
  if (text === '💌 Комплименты') { await clearState(env, uid); return showCompliments(env, chatId, null); }
  if (text === '😊 Настроение') { await clearState(env, uid); return showMood(env, chatId, null); }
  if (text === '🛒 Покупки') { await clearState(env, uid); return renderCheck(env, chatId, null, 'shopping', '🛒 <b>Покупки</b>', 'shop', 'm_main'); }
  if (text === '📊 Планы') { await clearState(env, uid); return showPlans(env, chatId, null); }
  if (text === '✨ Хочу сегодня') { await clearState(env, uid); return showWishes(env, chatId, null); }
  if (text === '📋 Задачи') { await clearState(env, uid); return showTasks(env, chatId, null); }
  if (text === '💼 Работа') { await clearState(env, uid); return showWork(env, chatId, null); }
  if (text === '📸 Копилка') { await clearState(env, uid); return showMemory(env, chatId, null); }
  if (text === '👶 Дети') { await clearState(env, uid); return showChildren(env, chatId, null); }
  if (text === '⚙️ Настройки') { await clearState(env, uid); return showSettings(env, chatId, null); }

  if (text === '🤖 Спросить ИИ') {
    await setState(env, uid, 'ai_chat');
    return sendMsg(env, chatId, '🤖 <b>Я слушаю!</b> Задай свой вопрос текстом.\n\nДля выхода просто нажми любую кнопку меню.', mainKB);
  }

  if (!state) return sendMsg(env, chatId, 'Выберите пункт в меню 👇', mainKB);

  if (state.startsWith('ch_text:')) {
    const parts = state.split(':');
    const name = parts[1];
    const type = parts[2];
    const key = 'child:' + name + ':' + type;
    const arr = await kvGetJSON(env, key, []);

    if (type === 'dates') {
      const dParts = text.split('|').map(s => s.trim());
      if (dParts.length < 2 || !/^\d{4}-\d{2}-\d{2}$/.test(dParts[1])) {
        return sendMsg(env, chatId, '⚠️ Неверный формат. Нужно: <b>Название | ГГГГ-ММ-ДД</b>', KB.cancel);
      }
      arr.push({ title: dParts[0], date: dParts[1], author: author });
      arr.sort((a, b) => a.date.localeCompare(b.date));
    } else if (type === 'lists') {
      arr.push({ text: text, done: false, author: author });
    } else if (type === 'notes') {
      arr.push({ text: text, date: now.iso, author: author });
    }
    await kvSet(env, key, arr);
    await clearState(env, uid);
    await sendMsg(env, chatId, '✅ Сохранено.');
    return showChildData(env, chatId, null, name, type);
  }

  switch (state) {
    case 'ai_chat': {
      await sendMsg(env, chatId, '⏳ <i>Думаю...</i>', mainKB);
      const aiReply = await askAI(env, text);
      return sendMsg(env, chatId, aiReply, mainKB);
    }
    case 'jan_wait_label': {
      const raw = await env.FAMILY_BOT_KV.get('temp_jan_voice:' + uid);
      if (!raw) {
        await clearState(env, uid);
        return sendMsg(env, chatId, '⚠️ Голосовое не найдено, попробуй прислать заново.', mainKB);
      }
      const t = JSON.parse(raw);
      t.label = text.slice(0, 50) || 'Без названия';
      await env.FAMILY_BOT_KV.put('temp_jan_voice:' + uid, JSON.stringify(t));
      await setState(env, uid, 'jan_confirm');
      return sendConfirmJan(env, chatId, t.label);
    }
    case 'note_text': {
      const arr = await kvGetJSON(env, 'notes', []);
      arr.push({ text: text, date: now.iso, author: author });
      await kvSet(env, 'notes', arr);
      await clearState(env, uid);
      await sendMsg(env, chatId, '✅ Сохранено.');
      return showNotes(env, chatId, null);
    }
    case 'shop_text': {
      const arr = await kvGetJSON(env, 'shopping', []);
      arr.push({ text: text, done: false, author: author });
      await kvSet(env, 'shopping', arr);
      await clearState(env, uid);
      await sendMsg(env, chatId, '✅ Добавлено.');
      return renderCheck(env, chatId, null, 'shopping', '🛒 <b>Покупки</b>', 'shop', 'm_main');
    }
    case 'plan_text': {
      const arr = await kvGetJSON(env, 'plans', []);
      arr.push({ text: text, done: false });
      await kvSet(env, 'plans', arr);
      await clearState(env, uid);
      await sendMsg(env, chatId, '✅ План добавлен.');
      return showPlans(env, chatId, null);
    }
    case 'wish_do:Ужин':
    case 'wish_do:Погулять':
    case 'wish_do:Свой вариант': {
      const action = state.split(':')[1];
      await clearState(env, uid);
      await sendMsg(env, chatId, 'Ты предложил: <b>' + action + '</b> — <i>' + esc(text) + '</i>. Ждем ответа!', mainKB);
      const partnerId = String(uid) === String(env.WIFE_ID) ? env.HUSBAND_ID : env.WIFE_ID;
      if (partnerId) {
        const kb = { inline_keyboard: [
          [{ text: '✅ Я за! Давай сделаем это!', callback_data: 'wish_resp:yes' }],
          [{ text: '🤔 Я подумаю.', callback_data: 'wish_resp:no' }]
        ]};
        await sendMsg(env, partnerId, '✨ <b>Предложение (' + action + '):</b>\n' + esc(text) + '\n\nЧто скажешь?', kb);
      }
      return;
    }
    case 'work_remind': {
      const arr = await kvGetJSON(env, 'work_reminders', []);
      arr.push({ text: text, date: now.iso, author: author });
      await kvSet(env, 'work_reminders', arr);
      await clearState(env, uid);
      await sendMsg(env, chatId, '✅ Напоминание сохранено!', mainKB);
      return showWork(env, chatId, null);
    }
    case 'work_meeting': {
      const arr = await kvGetJSON(env, 'work_meetings', []);
      arr.push({ text: text, date: now.iso, author: author });
      await kvSet(env, 'work_meetings', arr);
      await clearState(env, uid);
      await sendMsg(env, chatId, '✅ Встреча записана!', mainKB);
      return showWork(env, chatId, null);
    }
    case 'task_text': {
      await env.FAMILY_BOT_KV.put('temp_task:' + uid, text);
      await setState(env, uid, 'task_assign');
      return sendMsg(env, chatId, 'Кому назначить задачу:\n<i>«' + esc(text) + '»</i>?', KB.tasks_assign);
    }
    default:
      await clearState(env, uid);
      return sendMsg(env, chatId, 'Состояние сброшено.', mainKB);
  }
}

export default {
  async fetch(request, env, ctx) {
    if (request.method !== 'POST') return new Response('OK');
    let update;
    try { update = await request.json(); } catch { return new Response('OK'); }
    try {
      if (update.message) await handleMessage(env, update.message);
      else if (update.callback_query) await handleCallback(env, update.callback_query);
    } catch (e) {
      console.error(e);
    }
    return new Response('OK');
  },
  async scheduled(event, env, ctx) {
    try { await cronJob(env); } catch (e) { console.error(e); }
  }
};

const MORNING_QUOTES = [
  "Жан, хорошего дня! Помни: ты способна свернуть горы, а я всегда рядом для поддержки.",
  "Жан, хорошего дня! Помни: твоя улыбка делает этот мир (и мой особенно) намного лучше.",
  "Жан, хорошего дня! Помни: ты самая красивая и умная, пусть сегодня всё складывается легко.",
  "Жан, хорошего дня! Помни: я тобой бесконечно горжусь, иди к своим целям смело.",
  "Жан, хорошего дня! Помни: даже если день суетной, вечером тебя ждет мой крепкий обнимашка.",
  "Жан, хорошего дня! Помни: ты — моя главная мотивация и самый близкий человек.",
  "Жан, хорошего дня! Помни: всё получится, шаг за шагом. Ты справишься с любыми задачами.",
  "Жан, хорошего дня! Помни: твоя энергия заразительна, делись ей с миром сегодня."
];

const WEEKEND_WISHES = [
  "Солнце, хорошего дня! Надеюсь, ты отдохнёшь и наберёшься сил. Ты заслуживаешь лучшего отдыха.",
  "Солнце, хорошего дня! Надеюсь, ты отдохнёшь, выспишься и посвятишь этот день только себе.",
  "Солнце, хорошего дня! Надеюсь, ты отдохнёшь от суеты. Пусть выходные будут ленивыми и уютными.",
  "Солнце, хорошего дня! Надеюсь, ты отдохнёшь, а все заботы подождут до понедельника.",
  "Солнце, хорошего дня! Надеюсь, ты отдохнёшь в своё удовольствие, а я помогу с делами."
];

async function getWeatherUlanUde() {
  try {
    const lat = 51.8333;
    const lon = 107.6000;
    const url = 'https://api.open-meteo.com/v1/forecast?latitude=' + lat + '&longitude=' + lon + '&current=temperature_2m,weather_code&timezone=Asia/Irkutsk';
    const response = await fetch(url);
    const data = await response.json();
    if (!data.current) return '';

    const temp = data.current.temperature_2m;
    const code = data.current.weather_code;

    let desc = '';
    let care = '';
    if (code === 0) desc = 'ясно';
    else if (code === 1 || code === 2) desc = 'переменная облачность';
    else if (code === 3) desc = 'пасмурно';
    else if (code === 45 || code === 48) desc = 'туман';
    else if (code >= 51 && code <= 67) desc = 'дождь';
    else if (code >= 71 && code <= 77) desc = 'снег';
    else if (code >= 80 && code <= 82) desc = 'ливень';
    else if (code >= 85 && code <= 86) desc = 'снегопад';
    else if (code >= 95) desc = 'гроза';
    else desc = 'облачно';

    if (temp <= -25) care = 'На улице лютый мороз! Одевайся как капуста, не забудь шарф, шапку и варежки.';
    else if (temp <= -15) care = 'Сильный мороз. Оденься максимально тепло, солнце!';
    else if (temp < 0) care = 'На улице минус. Шапка и перчатки обязательны, не хочу, чтобы ты замерзла.';
    else if (temp < 10) care = 'Прохладно. Куртка не помешает.';
    else if (temp < 20) care = 'Погода отличная, но лучше взять с собой ветровку.';
    else care = 'На улице тепло, одевайся по погоде!';

    if (desc.includes('снег') || desc.includes('снегопад')) care = 'Идет снег! Будь осторожна на дорогах, обувайся теплее. ' + care;
    else if (desc.includes('дождь') || desc.includes('ливень')) care = 'Ожидается дождь. Не забудь зонт! ' + care;
    else if (desc.includes('ясно') && temp > 0) care = 'Солнечно! Отличный день, чтобы зарядиться позитивом. ' + care;

    return '\n\n🌤 <b>Погода в Улан-Удэ:</b> ' + temp + '°C, ' + desc + '.\n💬 <i>' + care + '</i>';
  } catch (e) {
    return '';
  }
}

async function cronJob(env) {
  const tz = await getTz(env);
  const now = localNow(tz);
  const currentHour = now.hh;
  const dayOfWeek = now.dow;

  const isWeekday = dayOfWeek >= 1 && dayOfWeek <= 5;
  const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

  if (isWeekday && currentHour === 9) {
    const flagKey = 'cron:morning:' + now.iso;
    if (!(await env.FAMILY_BOT_KV.get(flagKey))) {
      const quote = MORNING_QUOTES[Math.floor(Math.random() * MORNING_QUOTES.length)];
      const weather = await getWeatherUlanUde();
      if (env.WIFE_ID) await sendMsg(env, env.WIFE_ID, quote + weather);
      await env.FAMILY_BOT_KV.put(flagKey, '1', { expirationTtl: 86400 });
    }
  }

  if (isWeekend && currentHour === 12) {
    const flagKey = 'cron:weekend:' + now.iso;
    if (!(await env.FAMILY_BOT_KV.get(flagKey))) {
      const wish = WEEKEND_WISHES[Math.floor(Math.random() * WEEKEND_WISHES.length)];
      const weather = await getWeatherUlanUde();
      if (env.WIFE_ID) await sendMsg(env, env.WIFE_ID, wish + weather);
      await env.FAMILY_BOT_KV.put(flagKey, '1', { expirationTtl: 86400 });
    }
  }

  if (currentHour === 21) {
    const flagNight = 'cron:night:' + now.iso;
    if (!(await env.FAMILY_BOT_KV.get(flagNight))) {
      const q = NIGHT_QUESTIONS[Math.floor(Math.random() * NIGHT_QUESTIONS.length)];
      const text = '🌙 <b>Вопрос на ночь:</b>\n\n' + q;
      if (env.WIFE_ID) await sendMsg(env, env.WIFE_ID, text);
      if (env.HUSBAND_ID) await sendMsg(env, env.HUSBAND_ID, text);
      await env.FAMILY_BOT_KV.put(flagNight, '1', { expirationTtl: 86400 });
    }
  }

  if (currentHour === 9) {
    const flagDaily = 'cron:daily:' + now.iso;
    if (!(await env.FAMILY_BOT_KV.get(flagDaily))) {
      const lines = [];
      for (const child of ['Милана', 'Айсана']) {
        const dates = await kvGetJSON(env, 'child:' + child + ':dates', []);
        for (const d of dates) {
          if (d.date.slice(5) === now.iso.slice(5)) lines.push('🎂 Сегодня (' + child + '): <b>' + esc(d.title) + '</b>');
        }
      }
      if (lines.length) {
        const text = '☀️ <b>Доброе утро!</b>\n\n' + lines.join('\n');
        if (env.WIFE_ID) await sendMsg(env, env.WIFE_ID, text);
        if (env.HUSBAND_ID) await sendMsg(env, env.HUSBAND_ID, text);
      }
      await env.FAMILY_BOT_KV.put(flagDaily, '1', { expirationTtl: 86400 });
    }
  }
}

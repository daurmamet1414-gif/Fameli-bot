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
  "О чем ты мечтала в детстве, но уже забыла?", "За что ты полюбила меня в первый месяц знакомства?",
  "Куда бы ты хотела сбежать на выходные, если бы у нас были деньги?", "Какое твое самое яркое воспоминание за этот год?",
  "Что бы ты хотела изменить в нашем доме?", "За что ты сегодня себе сказала 'спасибо'?", "Какой фильм тебе хочется пересмотреть прямо сейчас?"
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
  work: '💼', personal: '🎯', emotions: '💭', together: '🤝', about: '❓', general: '🌐'
};

const diaryOwnerId = (env, owner) => owner === 'diar' ? String(env.HUSBAND_ID) : String(env.WIFE_ID);
const diaryOwnerLabel = (owner) => owner === 'diar' ? 'Дияр' : 'Катя';

async function api(env, method, payload) {
  try {
    const r = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload)
    });
    return await r.json();
  } catch (e) { return { ok: false, error: String(e) }; }
}

const sendMsg = (env, chatId, text, kb) => api(env, 'sendMessage', {
  chat_id: chatId, text, parse_mode: 'HTML', disable_web_page_preview: true, ...(kb ? { reply_markup: kb } : {})
});

const sendPhoto = (env, chatId, photoId, caption, kb) => api(env, 'sendPhoto', {
  chat_id: chatId, photo: photoId, caption, parse_mode: 'HTML', ...(kb ? { reply_markup: kb } : {})
});

const sendVoice = (env, chatId, voiceId, caption, kb) => api(env, 'sendVoice', {
  chat_id: chatId, voice: voiceId, ...(caption ? { caption, parse_mode: 'HTML' } : {}), ...(kb ? { reply_markup: kb } : {})
});

const sendVideoNote = (env, chatId, videoId) => api(env, 'sendVideoNote', {
  chat_id: chatId, video_note: videoId
});

const editMsg = (env, chatId, mid, text, kb) => api(env, 'editMessageText', {
  chat_id: chatId, message_id: mid, text, parse_mode: 'HTML', disable_web_page_preview: true, ...(kb ? { reply_markup: kb } : {})
});

const answerCb = (env, id, text) => api(env, 'answerCallbackQuery', {
  callback_query_id: id, ...(text ? { text } : {})
});

const kvGetJSON = async (env, k, def) => {
  const v = await env.FAMILY_BOT_KV.get(k);
  if (v === null || v === '') return def;
  try { return JSON.parse(v); } catch { return def; }
};
const kvSet = (env, k, v) => env.FAMILY_BOT_KV.put(k, typeof v === 'string' ? v : JSON.stringify(v));
const kvDel = (env, k) => env.FAMILY_BOT_KV.delete(k);

const getState = (env, uid) => env.FAMILY_BOT_KV.get(`state:${uid}`);
const setState = (env, uid, s) => env.FAMILY_BOT_KV.put(`state:${uid}`, s);
const clearState = (env, uid) => env.FAMILY_BOT_KV.delete(`state:${uid}`);

async function getTz(env) {
  const v = await env.FAMILY_BOT_KV.get('settings:tz');
  return v === null || v === '' ? 3 : Number(v);
}
function localNow(tz) {
  const d = new Date(Date.now() + tz * 3600 * 1000);
  return {
    y: d.getUTCFullYear(), mo: d.getUTCMonth() + 1, da: d.getUTCDate(),
    hh: d.getUTCHours(), mm: d.getUTCMinutes(), dow: d.getUTCDay(),
    iso: `${d.getUTCFullYear()}-${String(d.getUTCMonth()+1).padStart(2,'0')}-${String(d.getUTCDate()).padStart(2,'0')}`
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
    [{ text: '🎂 Важные даты', callback_data: `ch:${name}:dates` }],
    [{ text: '📋 Списки', callback_data: `ch:${name}:lists` }],
    [{ text: '📝 Заметки', callback_data: `ch:${name}:notes` }],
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
  return sendMsg(env, chatId, `🎙 Название: <b>${esc(label)}</b>\n\nКак сохранить?`, kb);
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
        const playBtn = { text: `🎧 ${label}`, callback_data: `jan_play:${i}` };
        const lockBtn = { text: locked ? (requested ? '⏳' : '🔒') : '🔓', callback_data: `jan_toggle:${i}` };
        const delBtn = { text: '🗑', callback_data: `jan_del:${i}` };
        return [playBtn, lockBtn, delBtn];
      }
      const playBtn = { text: `${locked ? '🔒' : '🎧'} ${label}`, callback_data: `jan_play:${i}` };
      return [playBtn];
    });
    rows.push([{ text: '🔙 В меню', callback_data: 'm_main' }]);
    const lockedCount = items.filter(x => x.locked).length;
    const pendingCount = items.filter(x => x.requested).length;
    text = isHusband
      ? `😌 <b>Аудио для Жан</b>\n\nВсего: <b>${items.length}</b> | Закрыто: <b>${lockedCount}</b>${pendingCount ? ` | Ждут запроса: <b>${pendingCount}</b>` : ''}\n\nЧтобы добавить — пришли голосовое (можно с подписью).\n🔒 — закрыть/открыть, 🗑 — удалить, ⏳ — Жан просит открыть.`
      : '😌 <b>Сообщения от мужа</b>\n\nНажми, чтобы послушать:';
    kb = { inline_keyboard: rows };
  }

  if (mid) await editMsg(env, chatId, mid, text, kb);
  else await sendMsg(env, chatId, text, kb);
}

// ============ ДНЕВНИК ============
async function showDiaryMenu(env, chatId, mid) {
  const kb = { inline_keyboard: [
    [{ text: '👨 Дияр', callback_data: 'd_open:diar' }, { text: '👩 Катя', callback_data: 'd_open:katya' }],
    [{ text: '🔙 В меню', callback_data: 'm_main' }]
  ]};
  const text = '📓 <b>Дневник</b>\n\nЧей дневник открыть?';
  if (mid) await editMsg(env, chatId, mid, text, kb); else await sendMsg(env, chatId, text, kb);
}

async function showDiaryOwner(env, chatId, mid, uid, owner) {
  const isOwn = String(uid) === diaryOwnerId(env, owner);
  const label = diaryOwnerLabel(owner);
  const rows = [];
  if (isOwn) rows.push([{ text: '➕ Создать', callback_data: 'd_create' }, { text: '👁 Посмотреть', callback_data: `d_view:${owner}` }]);
  else rows.push([{ text: '👁 Посмотреть', callback_data: `d_view:${owner}` }]);
  rows.push([{ text: '🔙 Назад', callback_data: 'd_menu' }]);
  const text = `📓 <b>Дневник: ${label}</b>${isOwn ? '' : '\n\n<i>Это чужой дневник — доступны только видимые записи.</i>'}`;
  if (mid) await editMsg(env, chatId, mid, text, { inline_keyboard: rows }); else await sendMsg(env, chatId, text, { inline_keyboard: rows });
}

async function showDiaryFilters(env, chatId, mid, owner) {
  const kb = { inline_keyboard: [
    [{ text: '📋 Все записи', callback_data: `d_filter:all:${owner}` }],
    [{ text: '📁 По папке', callback_data: `d_filter:folder:${owner}` }],
    [{ text: '📅 По периоду', callback_data: `d_filter:period:${owner}` }],
    [{ text: '🔙 Назад', callback_data: `d_open:${owner}` }]
  ]};
  const text = `👁 <b>Просмотр — ${diaryOwnerLabel(owner)}</b>\n\nЧто показать?`;
  if (mid) await editMsg(env, chatId, mid, text, kb); else await sendMsg(env, chatId, text, kb);
}

async function showDiaryFolderPicker(env, chatId, mid) {
  const rows = [];
  const keys = Object.keys(DIARY_FOLDERS);
  for (let i = 0; i < keys.length; i += 2) {
    rows.push(keys.slice(i, i + 2).map(k => ({ text: DIARY_FOLDERS[k], callback_data: `d_folder:${k}` })));
  }
  rows.push([{ text: '❌ Отмена', callback_data: 'd_cancel' }]);
  await editMsg(env, chatId, mid, '📁 <b>Выбери папку:</b>', { inline_keyboard: rows });
}

async function showDiaryVisPicker(env, chatId, mid, folder) {
  const kb = { inline_keyboard: [
    [{ text: '👥 Видимо всем', callback_data: `d_vis:all:${folder}` }],
    [{ text: '🔒 Только мне', callback_data: `d_vis:self:${folder}` }],
    [{ text: '❌ Отмена', callback_data: 'd_cancel' }]
  ]};
  await editMsg(env, chatId, mid, `📁 ${DIARY_FOLDERS[folder] || ''}\n\n👁 <b>Кто увидит запись?</b>`, kb);
}

async function showDiaryFolderFilter(env, chatId, mid, owner) {
  const rows = [];
  const keys = Object.keys(DIARY_FOLDERS);
  for (let i = 0; i < keys.length; i += 2) {
    rows.push(keys.slice(i, i + 2).map(k => ({ text: DIARY_FOLDERS[k], callback_data: `d_ff:${k}:${owner}` })));
  }
  rows.push([{ text: '🔙 Назад', callback_data: `d_view:${owner}` }]);
  await editMsg(env, chatId, mid, `📁 <b>Папка — ${diaryOwnerLabel(owner)}</b>`, { inline_keyboard: rows });
}

async function showDiaryPeriodFilter(env, chatId, mid, owner) {
  const kb = { inline_keyboard: [
    [{ text: '7 дней', callback_data: `d_fp:7:${owner}` }, { text: '30 дней', callback_data: `d_fp:30:${owner}` }],
    [{ text: 'Этот месяц', callback_data: `d_fp:month:${owner}` }, { text: 'Всё время', callback_data: `d_fp:all:${owner}` }],
    [{ text: '🔙 Назад', callback_data: `d_view:${owner}` }]
  ]};
  await editMsg(env, chatId, mid, `📅 <b>Период — ${diaryOwnerLabel(owner)}</b>`, kb);
}

async function showDiaryEntries(env, chatId, mid, uid, owner, filter, value) {
  const ownerId = diaryOwnerId(env, owner);
  const isOwn = String(uid) === ownerId;
  let items = await kvGetJSON(env, `diary:${ownerId}`, []);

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
      const cutoffIso = `${d.getUTCFullYear()}-${String(d.getUTCMonth()+1).padStart(2,'0')}-${String(d.getUTCDate()).padStart(2,'0')}`;
      items = items.filter(e => e.date >= cutoffIso);
    }
  }
  items = items.slice().sort((a, b) => (b.id || 0) - (a.id || 0)).slice(0, 20);

  const rows = items.map(e => {
    const icon = e.type === 'text' ? '📝' : e.type === 'voice' ? '🎤' : '📹';
    const fIcon = DIARY_ICONS[e.folder] || '📁';
    const lock = e.vis === 'self' ? '🔒' : '';
    const dd = e.date.slice(8, 10) + '.' + e.date.slice(5, 7);
    return [{ text: `${icon} ${dd} • ${fIcon}${lock}`, callback_data: `d_entry:${owner}:${e.id}` }];
  });
  if (!rows.length) rows.push([{ text: '📭 Пусто', callback_data: `d_view:${owner}` }]);
  rows.push([{ text: '🔙 Назад', callback_data: `d_view:${owner}` }]);

  let header = `📋 <b>Записи — ${diaryOwnerLabel(owner)}</b>`;
  if (filter === 'folder' && value) header += `\n📁 ${DIARY_FOLDERS[value] || value}`;
  if (filter === 'period' && value) header += `\n📅 ${value === 'all' ? 'Всё время' : value === 'month' ? 'Этот месяц' : `${value} дн.`}`;
  header += `\n\nВсего показано: <b>${items.length}</b>`;

  if (mid) await editMsg(env, chatId, mid, header, { inline_keyboard: rows });
  else await sendMsg(env, chatId, header, { inline_keyboard: rows });
}

async function showDiaryEntry(env, chatId, mid, uid, owner, entryId) {
  const ownerId = diaryOwnerId(env, owner);
  const isOwn = String(uid) === ownerId;
  const all = await kvGetJSON(env, `diary:${ownerId}`, []);
  const e = all.find(x => String(x.id) === String(entryId));
  if (!e) return editMsg(env, chatId, mid, '⚠️ Запись не найдена.', { inline_keyboard: [[{ text: '🔙 Назад', callback_data: `d_view:${owner}` }]] });
  if (!isOwn && e.vis !== 'all') return editMsg(env, chatId, mid, '🔒 Эта запись приватная.', { inline_keyboard: [[{ text: '🔙 Назад', callback_data: `d_view:${owner}` }]] });

  const header = `📅 <b>${e.date}</b> | ${DIARY_FOLDERS[e.folder] || '📁'}\n${e.vis === 'self' ? '🔒 Только я' : '👥 Видимо всем'}`;
  const rows = [];
  if (isOwn) rows.push([{ text: '🗑 Удалить', callback_data: `d_del:${owner}:${e.id}` }]);
  rows.push([{ text: '🔙 Назад', callback_data: `d_view:${owner}` }]);

  if (e.type === 'text') {
    await editMsg(env, chatId, mid, `${header}\n\n${esc(e.content)}`, { inline_keyboard: rows });
  } else if (e.type === 'voice') {
    await editMsg(env, chatId, mid, `${header}\n\n🎤 Голосовая запись — ниже 👇`, { inline_keyboard: rows });
    await sendVoice(env, chatId, e.content, `${e.date} • ${DIARY_FOLDERS[e.folder] || ''}`);
  } else if (e.type === 'video') {
    await editMsg(env, chatId, mid, `${header}\n\n📹 Кружок — ниже 👇`, { inline_keyboard: rows });
    await sendVideoNote(env, chatId, e.content);
  }
}
// ============ /ДНЕВНИК ============

async function showChildren(env, chatId, mid) {
  if (mid) await editMsg(env, chatId, mid, '👶 <b>Выберите ребёнка:</b>', KB.children);
  else await sendMsg(env, chatId, '👶 <b>Выберите ребёнка:</b>', KB.children);
}

async function showChildData(env, chatId, mid, name, type) {
  const key = `child:${name}:${type}`;
  const items = await kvGetJSON(env, key, []);
  let title = ''; let body = ''; let rows = [];

  if (type === 'dates') {
    title = `🎂 <b>Даты — ${name}</b>`;
    body = items.length ? items.map((d, i) => `${i + 1}. ${esc(d.title)} — <b>${d.date}</b> (${d.author})`).join('\n') : 'Пока пусто.';
    rows.push([{ text: '➕ Добавить дату', callback_data: `ch_add:${name}:dates` }]);
    if (items.length) rows.push([{ text: '🗑 Удалить последнюю', callback_data: `ch_pop:${name}:dates` }]);
  } else if (type === 'lists') {
    title = `📋 <b>Списки — ${name}</b>`;
    body = items.length ? items.map(it => `${it.done ? '✅' : '⬜'} ${esc(it.text)} (${it.author})`).join('\n') : 'Пока пусто.';
    items.forEach((it, i) => {
      rows.push([
        { text: `${it.done ? '✅' : '⬜'} ${it.text.slice(0, 20)}`, callback_data: `ch_t:${name}:lists:${i}` },
        { text: '🗑', callback_data: `ch_d:${name}:lists:${i}` }
      ]);
    });
    rows.push([{ text: '➕ Добавить пункт', callback_data: `ch_add:${name}:lists` }]);
  } else if (type === 'notes') {
    title = `📝 <b>Заметки — ${name}</b>`;
    body = items.length ? items.map((n, i) => `${i + 1}. ${esc(n.text)}\n<i>${n.date} — ${n.author}</i>`).join('\n\n') : 'Пока пусто.';
    rows.push([{ text: '➕ Добавить заметку', callback_data: `ch_add:${name}:notes` }]);
    if (items.length) rows.push([{ text: '🗑 Удалить последнюю', callback_data: `ch_pop:${name}:notes` }]);
  }
  rows.push([{ text: '🔙 Назад', callback_data: `ch:${name}` }]);
  const text = `${title}\n\n${body}`;
  if (mid) await editMsg(env, chatId, mid, text, { inline_keyboard: rows }); else await sendMsg(env, chatId, text, { inline_keyboard: rows });
}

async function showSettings(env, chatId, mid, note) {
  const tz = await getTz(env);
  const text = `⚙️ <b>Настройки</b>\n\n🕐 Часовой пояс: <b>UTC${tz >= 0 ? '+' : ''}${tz}</b>${note ? '\n\n' + note : ''}`;
  if (mid) await editMsg(env, chatId, mid, text, KB.settings); else await sendMsg(env, chatId, text, KB.settings);
}

async function showTz(env, chatId, mid) {
  const tz = await getTz(env);
  const vals = [-8, -5, -3, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12];
  const rows = [];
  for (let i = 0; i < vals.length; i += 4) {
    rows.push(vals.slice(i, i + 4).map(v => ({ text: (v === tz ? '✅ ' : '') + `UTC${v >= 0 ? '+' : ''}${v}`, callback_data: `tz:${v}` })));
  }
  rows.push([{ text: '🔙 Назад', callback_data: 'm_settings' }]);
  await editMsg(env, chatId, mid, `🕐 <b>Часовой пояс</b>\nСейчас: <b>UTC${tz >= 0 ? '+' : ''}${tz}</b>`, { inline_keyboard: rows });
}

async function showIds(env, chatId, mid, uid) {
  const text = `🆔 <b>Ваши ID</b>\n\nВаш: <code>${uid}</code>\nЖена: <code>${env.WIFE_ID || '—'}</code>\nМуж: <code>${env.HUSBAND_ID || '—'}</code>`;
  await editMsg(env, chatId, mid, text, { inline_keyboard: [[{ text: '🔙 Назад', callback_data: 'm_settings' }]] });
}

async function showClear(env, chatId, mid) {
  await editMsg(env, chatId, mid, '🧹 <b>Очистка данных</b>\n\nУдалить ВСЕ данные? (дневник не тронется)', { inline_keyboard: [
    [{ text: '🗑 Да, удалить', callback_data: 'set_clear_yes' }], [{ text: '🔙 Отмена', callback_data: 'm_settings' }]
  ]});
}

async function showNotes(env, chatId, mid) {
  const items = await kvGetJSON(env, 'notes', []);
  const body = items.length ? items.slice(-20).map(n => `• ${esc(n.text)} <i>(${n.author})</i>`).join('\n') : 'Пока пусто.';
  const kb = { inline_keyboard: [
    [{ text: '➕ Добавить', callback_data: 'notes_add' }],
    ...(items.length ? [[{ text: '🗑 Удалить последнюю', callback_data: 'notes_pop' }]] : []),
    [{ text: '🔙 В меню', callback_data: 'm_main' }]
  ]};
  if (mid) await editMsg(env, chatId, mid, `📝 <b>Заметки</b>\n\n${body}`, kb); else await sendMsg(env, chatId, `📝 <b>Заметки</b>\n\n${body}`, kb);
}

async function showCompliments(env, chatId, mid) {
  const kb = { inline_keyboard: [
    [{ text: '💌 Получить комплимент', callback_data: 'comp_rand' }],
    [{ text: '🔙 В меню', callback_data: 'm_main' }]
  ]};
  if (mid) await editMsg(env, chatId, mid, '💌 <b>Комплименты</b>\n\nНажми кнопку, чтобы прочитать.', kb); else await sendMsg(env, chatId, '💌 <b>Комплименты</b>', kb);
}

async function showMood(env, chatId, mid) {
  if (mid) await editMsg(env, chatId, mid, '😊 <b>Как ты себя чувствуешь?</b>', KB.mood); else await sendMsg(env, chatId, '😊 <b>Как ты себя чувствуешь?</b>', KB.mood);
}

async function showWishes(env, chatId, mid) {
  if (mid) await editMsg(env, chatId, mid, '✨ <b>Чего хочешь?</b>', KB.wishes); else await sendMsg(env, chatId, '✨ <b>Чего хочешь?</b>', KB.wishes);
}

async function showWork(env, chatId, mid) {
  if (mid) await editMsg(env, chatId, mid, '💼 <b>Рабочий раздел</b>\nВыбери действие:', KB.work); else await sendMsg(env, chatId, '💼 <b>Рабочий раздел</b>', KB.work);
}

async function showPlans(env, chatId, mid) {
  const items = await kvGetJSON(env, 'plans', []);
  const body = items.length ? items.map(it => `${it.done ? '✅' : '⬜'} ${esc(it.text)}`).join('\n') : 'Пока пусто.';
  const rows = items.map((it, i) => [
    { text: `${it.done ? '✅' : '⬜'} ${it.text.slice(0, 20)}`, callback_data: `plan_t:${i}` },
    { text: '🗑', callback_data: `plan_d:${i}` }
  ]);
  rows.push([{ text: '➕ Добавить план', callback_data: 'plan_add' }], [{ text: '🔙 В меню', callback_data: 'm_main' }]);
  const kb = { inline_keyboard: rows };
  const text = `📊 <b>Финансовые планы / Цели</b>\n\n${body}`;
  if (mid) await editMsg(env, chatId, mid, text, kb); else await sendMsg(env, chatId, text, kb);
}

async function showMemory(env, chatId, mid) {
  const items = await kvGetJSON(env, 'memories', []);
  const kb = { inline_keyboard: [
    [{ text: '📸 Добавить воспоминание', callback_data: 'mem_add' }],
    [{ text: '🎲 Случайное фото', callback_data: 'mem_rand' }],
    [{ text: '🔙 В меню', callback_data: 'm_main' }]
  ]};
  const text = `📸 <b>Копилка воспоминаний</b>\n\nСохранено моментов: <b>${items.length}</b>`;
  if (mid) await editMsg(env, chatId, mid, text, kb); else await sendMsg(env, chatId, text, kb);
}

async function showTasks(env, chatId, mid) {
  const items = await kvGetJSON(env, 'tasks', []);
  const body = items.length ? items.map(t => {
    const who = t.assignee === 'self' ? (t.creator === String(env.WIFE_ID) ? 'Жан' : 'Муж') : t.assignee === 'partner' ? (t.creator === String(env.WIFE_ID) ? 'Муж' : 'Жан') : 'Оба';
    return `${t.done ? '✅' : '⬜'} ${esc(t.text)} [${who}]`;
  }).join('\n') : 'Пока пусто.';
  const rows = items.map((it, i) => [
    { text: `${it.done ? '✅' : '⬜'} ${it.text.slice(0, 18)}`, callback_data: `task_t:${i}` },
    { text: '🗑', callback_data: `task_d:${i}` }
  ]);
  rows.push([{ text: '➕ Добавить задачу', callback_data: 'task_add' }], [{ text: '🔙 В меню', callback_data: 'm_main' }]);
  if (mid) await editMsg(env, chatId, mid, `📋 <b>Задачи</b>\n\n${body}`, { inline_keyboard: rows }); else await sendMsg(env, chatId, `📋 <b>Задачи</b>\n\n${body}`, { inline_keyboard: rows });
}

async function handleCallback(env, cb) {
  const uid = cb.from.id; const chatId = cb.message.chat.id; const mid = cb.message.message_id;
  const data = cb.data || ''; await answerCb(env, cb.id);

  if (data === 'cancel' || data === 'm_main') {
    await env.FAMILY_BOT_KV.delete(`temp_diary:${uid}`);
    return showMain(env, chatId, uid);
  }
  if (data === 'd_cancel') {
    await env.FAMILY_BOT_KV.delete(`temp_diary:${uid}`);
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
    case 'set_cancel_state': { await clearState(env, uid); return showSettings(env, chatId, mid, '✅ Действие отменено.'); }
    case 'set_clear_yes': {
      const keys = ['notes','compliments','shopping','plans','wishes','work','tasks','memories','work_reminders','work_meetings'];
      for (const k of keys) await kvDel(env, k);
      for (const child of ['Милана', 'Айсана']) {
        await kvDel(env, `child:${child}:dates`); await kvDel(env, `child:${child}:lists`); await kvDel(env, `child:${child}:notes`);
      }
      return showSettings(env, chatId, mid, '✅ Все данные очищены (дневник сохранён)');
    }

    case 'notes_add': await setState(env, uid, 'note_text'); return editMsg(env, chatId, mid, 'Введите текст:', KB.cancel);
    case 'notes_pop': { const arr = await kvGetJSON(env, 'notes', []); arr.pop(); await kvSet(env, 'notes', arr); return showNotes(env, chatId, mid); }
    case 'comp_rand': return editMsg(env, chatId, mid, `💌 ${esc(CUSTOM_COMPLIMENTS[Math.floor(Math.random() * CUSTOM_COMPLIMENTS.length)])}`, { inline_keyboard: [[{ text: '🔁 Ещё', callback_data: 'comp_rand' }], [{ text: '🔙 Назад', callback_data: 'm_compliments' }]] });
    case 'shop_add': await setState(env, uid, 'shop_text'); return editMsg(env, chatId, mid, 'Что купить?', KB.cancel);

    case 'plan_add': await setState(env, uid, 'plan_text'); return editMsg(env, chatId, mid, 'Введите план (например, Оплатить кредит):', KB.cancel);

    case 'mem_add':
      await setState(env, uid, 'mem_wait_photo');
      return editMsg(env, chatId, mid, '📸 Отправьте мне фотографию и добавьте к ней подпись (текст) в одном сообщении.', KB.cancel);
    case 'mem_rand': {
      const items = await kvGetJSON(env, 'memories', []);
      if (!items.length) return editMsg(env, chatId, mid, 'Копилка пуста.', { inline_keyboard: [[{ text: '🔙 Назад', callback_data: 'm_memory' }]] });
      const pick = items[Math.floor(Math.random() * items.length)];
      await sendPhoto(env, chatId, pick.file_id, `📸 <i>${pick.date} — ${pick.author}</i>\n\n${esc(pick.caption)}`);
      return editMsg(env, chatId, mid, 'Вот ваше случайное воспоминание! 👆', { inline_keyboard: [[{ text: '🔙 Назад', callback_data: 'm_memory' }]] });
    }

    case 'wish:movie': return editMsg(env, chatId, mid, 'Выбери жанр фильма:', KB.wish_genres_movie);
    case 'wish:series': return editMsg(env, chatId, mid, 'Выбери жанр сериала:', KB.wish_genres_series);
    case 'wish:food': await setState(env, uid, 'wish_do:Ужин'); return editMsg(env, chatId, mid, 'Напиши, что хочешь на ужин (например: Суши, Пицца, Паста):', KB.cancel);
    case 'wish:walk': await setState(env, uid, 'wish_do:Погулять'); return editMsg(env, chatId, mid, 'Куда пойдем? (например: В парк, В кино, Просто проветриться):', KB.cancel);
    case 'wish:custom': await setState(env, uid, 'wish_do:Свой вариант'); return editMsg(env, chatId, mid, 'Напиши, чего бы тебе хотелось сегодня:', KB.cancel);

    case 'work:remind': await setState(env, uid, 'work_remind'); return editMsg(env, chatId, mid, 'О чем напомнить?', KB.cancel);
    case 'work:meeting': await setState(env, uid, 'work_meeting'); return editMsg(env, chatId, mid, 'Введи данные встречи (Время | Место | Кто):', KB.cancel);
    case 'work:file': await clearState(env, uid); return editMsg(env, chatId, mid, '📁 Просто отправь мне документ в чат, и я его сохраню в разделе "Работа".', KB.cancel);

    case 'task_add': await setState(env, uid, 'task_text'); return editMsg(env, chatId, mid, 'Введите задачу:', KB.cancel);
    case 'task_assign:self': case 'task_assign:partner': case 'task_assign:both': {
      const assignee = data.split(':')[1];
      const text = await env.FAMILY_BOT_KV.get(`temp_task:${uid}`);
      if (text) {
        const arr = await kvGetJSON(env, 'tasks', []);
        arr.push({ text, assignee, done: false, creator: String(uid) });
        await kvSet(env, 'tasks', arr);
        await env.FAMILY_BOT_KV.delete(`temp_task:${uid}`);
      }
      await clearState(env, uid);
      return showTasks(env, chatId, mid);
    }
    default: break;
  }

  // ===== ДНЕВНИК callbacks =====
  if (data === 'd_menu') return showDiaryMenu(env, chatId, mid);
  if (data.startsWith('d_open:')) return showDiaryOwner(env, chatId, mid, uid, data.split(':')[1]);
  if (data === 'd_create') {
    await env.FAMILY_BOT_KV.delete(`temp_diary:${uid}`);
    return showDiaryFolderPicker(env, chatId, mid);
  }
  if (data.startsWith('d_folder:')) {
    const folder = data.split(':')[1];
    await env.FAMILY_BOT_KV.put(`temp_diary:${uid}`, JSON.stringify({ folder }));
    return showDiaryVisPicker(env, chatId, mid, folder);
  }
  if (data.startsWith('d_vis:')) {
    const [, vis, folder] = data.split(':');
    await env.FAMILY_BOT_KV.put(`temp_diary:${uid}`, JSON.stringify({ folder, vis }));
    await setState(env, uid, 'diary_content');
    return editMsg(env, chatId, mid, `📓 <b>Новая запись</b>\n\n📁 ${DIARY_FOLDERS[folder]}\n👁 ${vis === 'all' ? 'Видимо всем' : 'Только мне'}\n\nОтправь текст, голосовое или кружок 👇`, KB.cancel);
  }
  if (data.startsWith('d_view:')) return showDiaryFilters(env, chatId, mid, data.split(':')[1]);
  if (data.startsWith('d_filter:')) {
    const [, kind, owner] = data.split(':');
    if (kind === 'all') return showDiaryEntries(env, chatId, mid, uid, owner, null, null);
    if (kind === 'folder') return showDiaryFolderFilter(env, chatId, mid, owner);
    if (kind === 'period') return showDiaryPeriodFilter(env, chatId, mid, owner);
  }
  if (data.startsWith('d_ff:')) {
    const [, folder, owner] = data.split(':');
    return showDiaryEntries(env, chatId, mid, uid, owner, 'folder', folder);
  }
  if (data.startsWith('d_fp:')) {
    const [, period, owner] = data.split(':');
    return showDiaryEntries(env, chatId, mid, uid, owner, 'period', period);
  }
  if (data.startsWith('d_entry:')) {
    const [, owner, entryId] = data.split(':');
    return showDiaryEntry(env, chatId, mid, uid, owner, entryId);
  }
  if (data.startsWith('d_del:')) {
    const [, owner, entryId] = data.split(':');
    if (String(uid) !== diaryOwnerId(env, owner)) return;
    const ownerId = diaryOwnerId(env, owner);
    const arr = await kvGetJSON(env, `diary:${ownerId}`, []);
    const newArr = arr.filter(e => String(e.id) !== String(entryId));
    await kvSet(env, `diary:${ownerId}`, newArr);
    return editMsg(env, chatId, mid, '🗑 Запись удалена.', { inline_keyboard: [[{ text: '🔙 К дневнику', callback_data: `d_open:${owner}` }]] });
  }

  // ===== АУДИО ДЛЯ ЖАН callbacks =====
  if (data.startsWith('jan_save:')) {
    if (String(uid) !== String(env.HUSBAND_ID)) return;
    const mode = data.split(':')[1];
    if (mode === 'cancel') {
      await env.FAMILY_BOT_KV.delete(`temp_jan_voice:${uid}`);
      await clearState(env, uid);
      return editMsg(env, chatId, mid, '❌ Отменено.', { inline_keyboard: [[{ text: '🔙 В меню', callback_data: 'm_main' }]] });
    }
    const raw = await env.FAMILY_BOT_KV.get(`temp_jan_voice:${uid}`);
    if (!raw) return editMsg(env, chatId, mid, '⚠️ Данные потерялись, пришли голосовое заново.', { inline_keyboard: [[{ text: '🔙 В меню', callback_data: 'm_main' }]] });
    const t = JSON.parse(raw);
    const items = await kvGetJSON(env, 'jan_audio', []);
    items.push({ label: t.label || 'Без названия', file_id: t.file_id, locked: mode === 'lock', requested: false });
    await kvSet(env, 'jan_audio', items);
    await env.FAMILY_BOT_KV.delete(`temp_jan_voice:${uid}`);
    await clearState(env, uid);
    await editMsg(env, chatId, mid, `✅ Сохранено «${esc(t.label)}» ${mode === 'lock' ? '🔒 (с паролем)' : '🔓 (без пароля)'}`, { inline_keyboard: [[{ text: '🔙 В меню', callback_data: 'm_main' }]] });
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
            [{ text: '✅ Открыть', callback_data: `jan_unlock:${idx}` }],
            [{ text: '🔒 Пусть подождёт', callback_data: `jan_deny:${idx}` }]
          ]};
          await sendMsg(env, env.HUSBAND_ID, `⏳ <b>Жан просит открыть:</b> «${esc(item.label)}»\n\nОткрыть доступ?

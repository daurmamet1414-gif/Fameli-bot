// worker.js — Семейный бот «Ибрагимовы»
// Cloudflare Workers + KV (FAMILY_BOT_KV) + Workers AI (AI)

const TG_API = 'https://api.telegram.org';

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (request.method === 'GET') {
      return new Response('Family Bot is running ✅', { status: 200 });
    }
    if (request.method === 'POST') {
      try {
        const update = await request.json();
        ctx.waitUntil(handleUpdate(env, update));
        return new Response('OK', { status: 200 });
      } catch (e) {
        return new Response('Error: ' + e.message, { status: 200 });
      }
    }
    return new Response('Method Not Allowed', { status: 405 });
  },

  async scheduled(event, env, ctx) {
    ctx.waitUntil(handleCron(env, event));
  }
};

// ==================== БАЗА / ХЕЛПЕРЫ ====================

function HUSBAND_ID(env) { return String(env.HUSBAND_ID || '8295311876'); }
function WIFE_ID(env) { return String(env.WIFE_ID || '376542850'); }

function nowUlanBator() {
  const d = new Date(Date.now() + 8 * 3600 * 1000);
  return d.toISOString().replace('T', ' ').slice(0, 16);
}

function todayStr() {
  return new Date(Date.now() + 8 * 3600 * 1000).toISOString().slice(0, 10);
}

async function tg(env, method, payload) {
  const res = await fetch(`${TG_API}/bot${env.BOT_TOKEN}/${method}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return res.json();
}

async function sendMsg(env, chatId, text, replyMarkup) {
  const payload = { chat_id: chatId, text, parse_mode: 'HTML' };
  if (replyMarkup) payload.reply_markup = replyMarkup;
  return tg(env, 'sendMessage', payload);
}

async function editMsg(env, chatId, messageId, text, replyMarkup) {
  const payload = { chat_id: chatId, message_id: messageId, text, parse_mode: 'HTML' };
  if (replyMarkup) payload.reply_markup = replyMarkup;
  return tg(env, 'editMessageText', payload);
}

async function sendVoice(env, chatId, fileId, caption) {
  const payload = { chat_id: chatId, voice: fileId };
  if (caption) payload.caption = caption;
  return tg(env, 'sendVoice', payload);
}

async function sendVideoNote(env, chatId, fileId) {
  return tg(env, 'sendVideoNote', { chat_id: chatId, video_note: fileId });
}

async function answerCb(env, cbId, text) {
  return tg(env, 'answerCallbackQuery', { callback_query_id: cbId, text: text || '' });
}

async function kvGet(env, key) {
  return await env.FAMILY_BOT_KV.get(key);
}

async function kvSet(env, key, val) {
  return await env.FAMILY_BOT_KV.put(key, val);
}

async function kvGetJSON(env, key, def) {
  const raw = await env.FAMILY_BOT_KV.get(key);
  if (!raw) return def;
  try { return JSON.parse(raw); } catch { return def; }
}

async function kvSetJSON(env, key, obj) {
  return await env.FAMILY_BOT_KV.put(key, JSON.stringify(obj));
}

async function setState(env, uid, obj) {
  await kvSetJSON(env, `state:${uid}`, obj || {});
}

async function getState(env, uid) {
  return await kvGetJSON(env, `state:${uid}`, null);
}

async function clearState(env, uid) {
  await env.FAMILY_BOT_KV.delete(`state:${uid}`);
}

// ==================== КЛАВИАТУРЫ ====================

function mainReplyKeyboard() {
  return {
    keyboard: [
      [{ text: '📝 Заметки' }, { text: '💖 Комплимент' }],
      [{ text: '😊 Настроение' }, { text: '🛒 Покупки' }],
      [{ text: '📅 Планы' }, { text: '✅ Задачи' }],
      [{ text: '🎬 Хочу сегодня' }, { text: '💼 Работа' }],
      [{ text: '📸 Копилка фото' }, { text: '👧 Дети' }],
      [{ text: '😌 Жан' }, { text: '📓 Дневник' }],
      [{ text: '🤖 Спросить ИИ' }, { text: '⚙️ Настройки' }]
    ],
    resize_keyboard: true,
    is_persistent: true
  };
}

function cancelInline(prefix) {
  return { inline_keyboard: [[{ text: '❌ Отмена', callback_data: (prefix || 'cancel') }]] };
}

// ==================== 56 КОМПЛИМЕНТОВ ====================

const COMPLIMENTS = [
  'Ты самое красивое, что случилось со мной в жизни 💖',
  'Твоя улыбка освещает весь Улан-Удэ ☀️',
  'С тобой даже обычный день становится праздником ✨',
  'Ты умеешь делать уют из ничего 🏡',
  'Твои глаза — моё любимое место на земле 👀',
  'Я до сих пор влюбляюсь в тебя заново каждый день 💘',
  'Ты самая заботливая мама на свете 👩‍👧‍👧',
  'Твоё терпение и мудрость — мой пример 🌿',
  'Спасибо, что ты рядом. Это главное 🙏',
  'Ты делаешь нашу семью настоящей 💞',
  'Твой смех — лучший звук для меня 🎵',
  'Ты красива без макияжа, без фильтров, всегда 💎',
  'У тебя золотые руки и доброе сердце 💛',
  'Я горжусь тобой каждый день 🏆',
  'Ты умеешь вдохновлять, даже когда устала 🌟',
  'С тобой мне спокойно и тепло 🤗',
  'Ты моя опора и мой дом 🏠',
  'Каждый твой день — это подвиг, и я это вижу 💪',
  'Ты самая лучшая жена и мама ❤️',
  'Твоя нежность лечит любые раны 🩹',
  'Я люблю в тебе всё, даже когда ты ворчишь 😄',
  'Ты умеешь превращать мечты в планы 📋',
  'Твоя сила меня восхищает 🔥',
  'Ты как солнце — с тобой светло и радостно 🌞',
  'Спасибо, что выбрала меня тогда и выбираешь сейчас 💍',
  'Ты самая стильная девушка в моей жизни 👗',
  'Твой голос — моя любимая мелодия 🎶',
  'Ты умеешь слушать так, как никто другой 👂',
  'У тебя самое доброе сердце на планете 🌍',
  'Я счастлив, что дети похожи на тебя 👧👧',
  'Ты мой самый близкий человек навсегда 🤍',
  'Каждая минута с тобой — подарок 🎁',
  'Ты умеешь находить красоту в мелочах 🌸',
  'Мне нравится, как ты заботишься о нас 🥰',
  'Ты стойкая, как скала, и мягкая, как облако ☁️',
  'Твоя улыбка — мой личный антидепрессант 💊',
  'Ты делаешь меня лучше каждый день 📈',
  'Я люблю твои руки, твой взгляд и твои мысли 💭',
  'Ты — сердце нашей семьи ❤️',
  'С тобой я чувствую себя дома, где бы мы ни были 🧭',
  'Ты самая умная и находчивая 💡',
  'Твоя забота — это настоящее золото 🥇',
  'Я люблю слушать твои истории 🗣️',
  'Ты умеешь мечтать так, что хочется лететь 🚀',
  'Ты мой самый любимый человек 👩‍❤️‍👨',
  'Спасибо за каждый приготовленный ужин и каждое объятие 🍲',
  'Ты прекрасна в любое время суток 🌙',
  'Я восхищаюсь твоей выдержкой 🧘‍♀️',
  'Ты умеешь любить по-настоящему 💗',
  'Твоя вера в меня даёт мне крылья 🦋',
  'Ты мой самый ценный человек 💎',
  'Я люблю твой характер, твой смех и твою душу 🌹',
  'Ты делаешь мир добрее просто тем, что ты есть 🌷',
  'Мне повезло с тобой больше, чем кому-либо 🤞',
  'Ты моя Вселенная 🌌',
  'Я тебя люблю. Всегда и сильно ❤️'
];

function pickComplement() {
  return COMPLIMENTS[Math.floor(Math.random() * COMPLIMENTS.length)];
}

// ==================== ОСНОВНОЙ ОБРАБОТЧИК ====================

async function handleUpdate(env, update) {
  if (update.callback_query) {
    await handleCallback(env, update.callback_query);
    return;
  }
  if (update.message) {
    await handleMessage(env, update.message);
    return;
  }
}

async function handleMessage(env, msg) {
  const chatId = msg.chat.id;
  const uid = String(msg.from.id);
  const text = msg.text || '';
  const hid = HUSBAND_ID(env);
  const wid = WIFE_ID(env);

  if (uid !== hid && uid !== wid) {
    await sendMsg(env, chatId, '⛔ Доступ только для членов семьи.');
    return;
  }

  // Команда /start
  if (text === '/start' || text === '/menu') {
    await clearState(env, uid);
    await sendMsg(
      env,
      chatId,
      '👋 <b>Ибрагимовы бот</b> на связи!\nВыбери раздел в меню ниже 👇',
      mainReplyKeyboard()
    );
    return;
  }

  // Проверка состояния (FSM)
  const st = await getState(env, uid);
  if (st && st.action) {
    const handled = await handleStateMessage(env, msg, st, uid, chatId, text);
    if (handled) return;
  }

  // Обработка Reply-кнопок
  switch (text) {
    case '📝 Заметки':
      await openNotes(env, chatId);
      return;
    case '💖 Комплимент':
      await sendMsg(env, chatId, pickComplement(), {
        inline_keyboard: [[{ text: '✨ Ещё комплимент', callback_data: 'comp_more' }]]
      });
      return;
    case '😊 Настроение':
      await openMood(env, chatId);
      return;
    case '🛒 Покупки':
      await openShopping(env, chatId);
      return;
    case '📅 Планы':
      await openPlans(env, chatId);
      return;
    case '✅ Задачи':
      await openTasks(env, chatId);
      return;
    case '🎬 Хочу сегодня':
      await openWantToday(env, chatId);
      return;
    case '💼 Работа':
      await openWork(env, chatId);
      return;
    case '📸 Копилка фото':
      await openPhotoBox(env, chatId);
      return;
    case '👧 Дети':
      await openChildren(env, chatId);
      return;
    case '😌 Жан':
      await openJanAudio(env, uid, chatId);
      return;
    case '📓 Дневник':
      await openDiaryEntry(env, chatId);
      return;
    case '🤖 Спросить ИИ':
      await setState(env, uid, { action: 'ai_question' });
      await sendMsg(env, chatId, '🤖 Напиши свой вопрос для ИИ:', cancelInline('cancel'));
      return;
    case '⚙️ Настройки':
      await openSettings(env, uid, chatId);
      return;
  }

  // Голосовое от мужа вне состояния — проверяем, для «😌 Жан»
  if (uid === hid && msg.voice) {
    await handleHusbandVoice(env, msg, chatId);
    return;
  }

  // Если просто фото вне состояния
  if (msg.photo) {
    await sendMsg(env, chatId, 'Чтобы сохранить фото в копилку, нажми «📸 Копилка фото» → «📸 Добавить фото».');
    return;
  }

  await sendMsg(env, chatId, 'Выбери раздел в меню ниже 👇', mainReplyKeyboard());
}

// ==================== FSM СОСТОЯНИЯ ====================

async function handleStateMessage(env, msg, st, uid, chatId, text) {
  const action = st.action;

  if (action === 'note_add') {
    if (!text) return false;
    const notes = await kvGetJSON(env, 'notes', []);
    notes.push({ id: Date.now(), text, author: uid, date: nowUlanBator() });
    await kvSetJSON(env, 'notes', notes);
    await clearState(env, uid);
    await sendMsg(env, chatId, '📝 Заметка сохранена!', mainReplyKeyboard());
    return true;
  }

  if (action === 'shop_add') {
    if (!text) return false;
    const arr = await kvGetJSON(env, 'shopping', []);
    arr.push({ id: Date.now(), text, done: false, author: uid });
    await kvSetJSON(env, 'shopping', arr);
    await clearState(env, uid);
    await sendMsg(env, chatId, '🛒 Добавлено в список покупок!');
    await openShopping(env, chatId);
    return true;
  }

  if (action === 'plan_add') {
    if (!text) return false;
    const arr = await kvGetJSON(env, 'plans', []);
    arr.push({ id: Date.now(), text, author: uid, date: nowUlanBator() });
    await kvSetJSON(env, 'plans', arr);
    await clearState(env, uid);
    await sendMsg(env, chatId, '📅 План добавлен!');
    await openPlans(env, chatId);
    return true;
  }

  if (action === 'task_add') {
    if (!text) return false;
    const target = st.target || 'me';
    const arr = await kvGetJSON(env, 'tasks', []);
    arr.push({ id: Date.now(), text, target, done: false, author: uid });
    await kvSetJSON(env, 'tasks', arr);
    await clearState(env, uid);
    await sendMsg(env, chatId, '✅ Задача добавлена!');
    const partnerId = uid === HUSBAND_ID(env) ? WIFE_ID(env) : HUSBAND_ID(env);
    if (target === 'partner' || target === 'both') {
      await sendMsg(env, partnerId, `📌 Новая задача от партнёра:\n<b>${escapeHtml(text)}</b>`);
    }
    await openTasks(env, chatId);
    return true;
  }

  if (action === 'want_custom') {
    if (!text) return false;
    await kvSetJSON(env, 'want_today', {
      uid,
      text,
      date: todayStr(),
      by: uid
    });
    await clearState(env, uid);
    await sendMsg(env, chatId, `🎬 Записано желание на сегодня: <b>${escapeHtml(text)}</b>`);
    const partnerId = uid === HUSBAND_ID(env) ? WIFE_ID(env) : HUSBAND_ID(env);
    await sendMsg(env, partnerId, `✨ Партнёр хочет сегодня: <b>${escapeHtml(text)}</b>`);
    return true;
  }

  if (action === 'work_add') {
    if (!text) return false;
    const arr = await kvGetJSON(env, 'work', []);
    arr.push({ id: Date.now(), text, author: uid, date: nowUlanBator() });
    await kvSetJSON(env, 'work', arr);
    await clearState(env, uid);
    await sendMsg(env, chatId, '💼 Рабочая запись сохранена!');
    return true;
  }

  if (action === 'photo_add') {
    if (!msg.photo || !msg.photo.length) {
      await sendMsg(env, chatId, 'Отправь именно фото 📸');
      return true;
    }
    const fileId = msg.photo[msg.photo.length - 1].file_id;
    const arr = await kvGetJSON(env, 'photo_box', []);
    arr.push({
      id: Date.now(),
      file_id: fileId,
      caption: msg.caption || '',
      author: uid,
      date: nowUlanBator()
    });
    await kvSetJSON(env, 'photo_box', arr);
    await clearState(env, uid);
    await sendMsg(env, chatId, `📸 Фото сохранено в копилку! Всего: ${arr.length}`, mainReplyKeyboard());
    return true;
  }

  if (action === 'child_add') {
    if (!text) return true;
    const { name, type } = st;
    const key = `child:${name}:${type}`;
    const arr = await kvGetJSON(env, key, []);
    arr.push({ id: Date.now(), text, date: nowUlanBator() });
    await kvSetJSON(env, key, arr);
    await clearState(env, uid);
    await sendMsg(env, chatId, `👧 Сохранено для ${name} (${typeLabel(type)}).`);
    await showChildData(env, chatId, name, type);
    return true;
  }

  if (action === 'jan_wait_label') {
    if (!text) {
      await sendMsg(env, chatId, 'Напиши название для голосового текстом.');
      return true;
    }
    await setState(env, uid, {
      action: 'jan_confirm',
      file_id: st.file_id,
      label: text
    });
    await sendMsg(env, chatId, `Название: <b>${escapeHtml(text)}</b>\nКак сохранить?`, {
      inline_keyboard: [[
        { text: '🔓 Без пароля', callback_data: 'jan_save:0' },
        { text: '🔒 С паролем', callback_data: 'jan_save:1' }
      ], [
        { text: '❌ Отмена', callback_data: 'jan_cancel' }
      ]]
    });
    return true;
  }

  if (action === 'diary_wait_content') {
    const owner = uid;
    const folder = st.folder || 'Личное';
    const vis = st.vis || 'all';
    let type = null;
    let content = null;

    if (msg.text) {
      type = 'text';
      content = msg.text;
    } else if (msg.voice) {
      type = 'voice';
      content = msg.voice.file_id;
    } else if (msg.video_note) {
      type = 'video';
      content = msg.video_note.file_id;
    }

    if (!type) {
      await sendMsg(env, chatId, 'Отправь текст, голосовое или кружок 📓');
      return true;
    }

    const key = `diary:${owner}`;
    const arr = await kvGetJSON(env, key, []);
    const entry = {
      id: Date.now(),
      type,
      content,
      folder,
      vis,
      date: nowUlanBator()
    };
    arr.push(entry);
    await kvSetJSON(env, key, arr);
    await clearState(env, uid);

    await sendMsg(env, chatId, `📓 Запись добавлена!\nПапка: <b>${escapeHtml(folder)}</b>\nВидимость: <b>${vis === 'all' ? '👥 Всем' : '🔒 Только мне'}</b>\nДата: ${entry.date}`, {
      inline_keyboard: [[
        { text: '👁 Посмотреть дневник', callback_data: `diary_list:all:all:${owner}` },
        { text: '📓 В меню', callback_data: 'diary_root' }
      ]]
    });
    return true;
  }

  if (action === 'ai_question') {
    if (!text) return true;
    await clearState(env, uid);
    await sendMsg(env, chatId, '⏳ Думаю над ответом...');
    try {
      const res = await env.AI.run('@cf/meta/llama-3.1-8b-instruct', {
        messages: [
          { role: 'system', content: 'Ты полезный семейный ассистент. Отвечай кратко и по-русски.' },
          { role: 'user', content: text }
        ]
      });
      const ans = res && res.response ? res.response : 'Не удалось получить ответ.';
      await sendMsg(env, chatId, `🤖 <b>Ответ ИИ:</b>\n${escapeHtml(String(ans))}`);
    } catch (e) {
      await sendMsg(env, chatId, `⚠️ Ошибка ИИ: ${escapeHtml(e.message || String(e))}`);
    }
    return true;
  }

  return false;
}

// ==================== РАЗДЕЛЫ МЕНЮ ====================

async function openNotes(env, chatId) {
  const notes = await kvGetJSON(env, 'notes', []);
  let out = '📝 <b>Заметки семьи:</b>\n\n';
  if (!notes.length) {
    out += 'Пока пусто.';
  } else {
    notes.slice(-15).reverse().forEach((n, i) => {
      out += `${i + 1}. ${escapeHtml(n.text)} <i>(${n.date || ''})</i>\n`;
    });
  }
  await sendMsg(env, chatId, out, {
    inline_keyboard: [
      [{ text: '➕ Добавить заметку', callback_data: 'note_add' }],
      [{ text: '🧹 Очистить все', callback_data: 'note_clear' }]
    ]
  });
}

async function openMood(env, chatId) {
  await sendMsg(env, chatId, '😊 <b>Как ты себя чувствуешь?</b>', {
    inline_keyboard: [
      [{ text: '😊 Отлично', callback_data: 'mood:Отлично' }, { text: '🙂 Хорошо', callback_data: 'mood:Хорошо' }],
      [{ text: '😐 Нормально', callback_data: 'mood:Нормально' }, { text: '😔 Грустно', callback_data: 'mood:Грустно' }],
      [{ text: '😴 Устала', callback_data: 'mood:Устала' }, { text: '😠 Злится', callback_data: 'mood:Злится' }]
    ]
  });
}

async function openShopping(env, chatId) {
  const arr = await kvGetJSON(env, 'shopping', []);
  let out = '🛒 <b>Список покупок:</b>\n\n';
  if (!arr.length) {
    out += 'Список пуст.';
  } else {
    arr.forEach((it, idx) => {
      out += `${idx + 1}. ${it.done ? '✅' : '⬜'} ${escapeHtml(it.text)}\n`;
    });
  }
  const rows = [];
  if (arr.length) {
    rows.push(arr.slice(0, 10).map((it, idx) => ({
      text: `${it.done ? '✅' : '⬜'} ${it.text.slice(0, 20)}`,
      callback_data: `shop_tog:${it.id}`
    })));
  }
  rows.push([{ text: '➕ Добавить', callback_data: 'shop_add' }]);
  if (arr.length) rows.push([{ text: '🧹 Очистить выполненные', callback_data: 'shop_clear_done' }]);
  await sendMsg(env, chatId, out, { inline_keyboard: rows });
}

async function openPlans(env, chatId) {
  const arr = await kvGetJSON(env, 'plans', []);
  let out = '📅 <b>Планы:</b>\n\n';
  if (!arr.length) out += 'Планов пока нет.';
  else arr.forEach((p, i) => { out += `${i + 1}. ${escapeHtml(p.text)} <i>(${p.date || ''})</i>\n`; });
  await sendMsg(env, chatId, out, {
    inline_keyboard: [[{ text: '➕ Добавить план', callback_data: 'plan_add' }]]
  });
}

async function openTasks(env, chatId) {
  const arr = await kvGetJSON(env, 'tasks', []);
  let out = '✅ <b>Задачи:</b>\n\n';
  if (!arr.length) out += 'Задач пока нет.';
  else {
    arr.forEach((t, i) => {
      const who = t.target === 'me' ? '👤 Себе' : t.target === 'partner' ? '🤝 Партнёру' : '👨‍👩‍👧 Вместе';
      out += `${i + 1}. ${t.done ? '✅' : '⬜'} ${escapeHtml(t.text)} <i>[${who}]</i>\n`;
    });
  }
  await sendMsg(env, chatId, out, {
    inline_keyboard: [
      [{ text: '➕ На себя', callback_data: 'task_tgt:me' }, { text: '➕ Партнёру', callback_data: 'task_tgt:partner' }],
      [{ text: '➕ На двоих', callback_data: 'task_tgt:both' }]
    ]
  });
}

async function openWantToday(env, chatId) {
  await sendMsg(env, chatId, '🎬 <b>Чего хочешь сегодня?</b>', {
    inline_keyboard: [
      [{ text: '🎬 Фильм', callback_data: 'want:Фильм' }, { text: '📺 Сериал', callback_data: 'want:Сериал' }],
      [{ text: '🍽 Ужин', callback_data: 'want:Ужин' }, { text: '🚶 Погулка', callback_data: 'want:Погулка' }],
      [{ text: '✍️ Свой вариант', callback_data: 'want_custom' }]
    ]
  });
}

async function openWork(env, chatId) {
  const arr = await kvGetJSON(env, 'work', []);
  let out = '💼 <b>Рабочие заметки:</b>\n\n';
  if (!arr.length) out += 'Пока пусто.';
  else arr.slice(-10).reverse().forEach((w, i) => { out += `${i + 1}. ${escapeHtml(w.text)} <i>(${w.date || ''})</i>\n`; });
  await sendMsg(env, chatId, out, {
    inline_keyboard: [[{ text: '➕ Добавить', callback_data: 'work_add' }]]
  });
}

async function openPhotoBox(env, chatId) {
  const arr = await kvGetJSON(env, 'photo_box', []);
  await sendMsg(env, chatId, `📸 <b>Копилка фото</b>\nСохранено кадров: <b>${arr.length}</b>`, {
    inline_keyboard: [
      [{ text: '📸 Добавить фото', callback_data: 'photo_add' }],
      [{ text: '🎲 Случайное фото', callback_data: 'photo_rand' }]
    ]
  });
}

async function openChildren(env, chatId) {
  await sendMsg(env, chatId, '👧 <b>Дети:</b>', {
    inline_keyboard: [
      [{ text: '👧 Милана (11)', callback_data: 'ch:Милана' }],
      [{ text: '👧 Айсана (7)', callback_data: 'ch:Айсана' }]
    ]
  });
}

function typeLabel(type) {
  if (type === 'dates') return '📅 Даты';
  if (type === 'lists') return '📋 Списки';
  return '📝 Заметки';
}

async function showChildData(env, chatId, name, type, mid) {
  const key = `child:${name}:${type}`;
  const arr = await kvGetJSON(env, key, []);
  let out = `👧 <b>${name} — ${typeLabel(type)}</b>\n\n`;
  if (!arr.length) out += 'Пока пусто.';
  else arr.forEach((it, i) => {
    const txt = typeof it === 'string' ? it : it.text;
    out += `${i + 1}. ${escapeHtml(txt)}\n`;
  });

  const kb = {
    inline_keyboard: [
      [{ text: '➕ Добавить', callback_data: `ch_add:${name}:${type}` }, { text: '➖ Удалить посл.', callback_data: `ch_pop:${name}:${type}` }],
      [{ text: '📅 Даты', callback_data: `ch:${name}:dates` }, { text: '📋 Списки', callback_data: `ch:${name}:lists` }],
      [{ text: '📝 Заметки', callback_data: `ch:${name}:notes` }, { text: '⬅️ К детям', callback_data: 'ch_root' }]
    ]
  };

  if (mid) await editMsg(env, chatId, mid, out, kb);
  else await sendMsg(env, chatId, out, kb);
}

async function openSettings(env, uid, chatId) {
  const text = `⚙️ <b>Настройки</b>\n\n` +
    `👨 Дияр ID: <code>${HUSBAND_ID(env)}</code>\n` +
    `👩 Жан/Катя ID: <code>${WIFE_ID(env)}</code>\n` +
    `🌍 Часовой пояс: Улан-Удэ (UTC+8)\n` +
    `🕒 Сейчас: ${nowUlanBator()}`;
  await sendMsg(env, chatId, text, {
    inline_keyboard: [
      [{ text: '❌ Отмена действия', callback_data: 'cancel' }],
      [{ text: '🧹 Очистить покупки', callback_data: 'clear:shopping' }, { text: '🧹 Очистить заметки', callback_data: 'clear:notes' }],
      [{ text: '🗑 Очистить всё', callback_data: 'clear:all' }]
    ]
  });
}

// ==================== ФИЧА 1: «😌 ЖАН» АУДИО ====================

async function handleHusbandVoice(env, msg, chatId) {
  const uid = String(msg.from.id);
  const fileId = msg.voice.file_id;
  const caption = (msg.caption || '').trim();

  if (caption) {
    await setState(env, uid, { action: 'jan_confirm', file_id: fileId, label: caption });
    await sendMsg(env, chatId, `Название: <b>${escapeHtml(caption)}</b>\nКак сохранить?`, {
      inline_keyboard: [[
        { text: '🔓 Без пароля', callback_data: 'jan_save:0' },
        { text: '🔒 С паролем', callback_data: 'jan_save:1' }
      ], [
        { text: '❌ Отмена', callback_data: 'jan_cancel' }
      ]]
    });
  } else {
    await setState(env, uid, { action: 'jan_wait_label', file_id: fileId });
    await sendMsg(env, chatId, '🎤 Голосовое получено! Напиши название для него текстом:');
  }
}

async function openJanAudio(env, uid, chatId) {
  const hid = HUSBAND_ID(env);
  const wid = WIFE_ID(env);
  const arr = await kvGetJSON(env, 'jan_audio', []);

  if (uid === hid) {
    let out = '😌 <b>Аудио для Жан</b>\n\nОтправь голосовое (с подписью или без), чтобы добавить.\n\n';
    if (!arr.length) out += 'Список пока пуст.';
    else arr.forEach((a, i) => {
      out += `${i + 1}. ${a.locked ? '🔒' : '🔓'} <b>${escapeHtml(a.label)}</b>\n`;
    });
    const rows = arr.map((a, i) => ([
      { text: `🎧 ${a.label.slice(0, 18)}`, callback_data: `jan_play:${i}` },
      { text: a.locked ? '🔒' : '🔓', callback_data: `jan_tog:${i}` },
      { text: '🗑', callback_data: `jan_del:${i}` }
    ]));
    await sendMsg(env, chatId, out, rows.length ? { inline_keyboard: rows } : undefined);
  } else if (uid === wid) {
    let out = '😌 <b>Аудио от Дияра</b>\n\n';
    if (!arr.length) out += 'Пока ничего нет.';
    else out += 'Нажми на название, чтобы послушать:';
    const rows = arr.map((a, i) => ([{
      text: `${a.locked ? '🔒' : '🎧'} ${a.label}`,
      callback_data: a.locked ? `jan_req:${i}` : `jan_play:${i}`
    }]));
    await sendMsg(env, chatId, out, rows.length ? { inline_keyboard: rows } : undefined);
  }
}

// ==================== ФИЧА 2: ДНЕВНИК ====================

async function openDiaryEntry(env, chatId) {
  await sendMsg(env, chatId, '📓 <b>Чей дневник открыть?</b>', {
    inline_keyboard: [
      [{ text: '👨 Дияр', callback_data: `diary_pick:${HUSBAND_ID(env)}` }],
      [{ text: '👩 Катя', callback_data: `diary_pick:${WIFE_ID(env)}` }]
    ]
  });
}

async function openDiaryOwnerMenu(env, chatId, viewerId, ownerId, mid) {
  const isOwner = String(viewerId) === String(ownerId);
  const ownerName = String(ownerId) === HUSBAND_ID(env) ? 'Дияр' : 'Катя';
  const text = `📓 <b>Дневник: ${ownerName}</b>\n\n` +
    (isOwner ? 'Ты можешь создать новую запись или посмотреть свои.' : 'Можно только смотреть открытые записи.');
  const kb = {
    inline_keyboard: [
      ...(isOwner ? [[{ text: '➕ Создать', callback_data: `diary_new:${ownerId}` }]] : []),
      [{ text: '👁 Посмотреть', callback_data: `diary_filter:${ownerId}` }],
      [{ text: '⬅️ Назад', callback_data: 'diary_root' }]
    ]
  };
  if (mid) await editMsg(env, chatId, mid, text, kb);
  else await sendMsg(env, chatId, text, kb);
}

async function showDiaryList(env, chatId, viewerId, ownerId, folderFilter, periodFilter, mid) {
  const isOwner = String(viewerId) === String(ownerId);
  const arr = await kvGetJSON(env, `diary:${ownerId}`, []);
  let list = arr.slice();

  if (!isOwner) list = list.filter(x => x.vis === 'all');
  if (folderFilter && folderFilter !== 'all') list = list.filter(x => x.folder === folderFilter);

  if (periodFilter && periodFilter !== 'all') {
    const now = Date.now();
    let ms = null;
    if (periodFilter === '7d') ms = 7 * 86400 * 1000;
    if (periodFilter === '30d') ms = 30 * 86400 * 1000;
    if (periodFilter === 'month') {
      const d = new Date(Date.now() + 8 * 3600 * 1000);
      const first = new Date(d.getFullYear(), d.getMonth(), 1).getTime() - 8 * 3600 * 1000;
      list = list.filter(x => {
        const t = new Date(x.date.replace(' ', 'T') + ':00+08:00').getTime();
        return t >= first;
      });
      ms = null;
    }
    if (ms) {
      list = list.filter(x => {
        const t = new Date(x.date.replace(' ', 'T') + ':00+08:00').getTime();
        return (now - t) <= ms;
      });
    }
  }

  if (mid) await editMsg(env, chatId, mid, `📓 Найдено записей: <b>${list.length}</b>`, {
    inline_keyboard: [[{ text: '⬅️ К фильтрам', callback_data: `diary_filter:${ownerId}` }]]
  });
  else await sendMsg(env, chatId, `📓 Найдено записей: <b>${list.length}</b>`);

  if (!list.length) {
    await sendMsg(env, chatId, 'Записей по этому фильтру нет.');
    return;
  }

  for (const e of list.slice(-20)) {
    const head = `📓 <b>${escapeHtml(e.folder)}</b> · ${e.date} · ${e.vis === 'all' ? '👥' : '🔒'}`;
    if (e.type === 'text') {
      await sendMsg(env, chatId, `${head}\n\n${escapeHtml(e.content)}`);
    } else if (e.type === 'voice') {
      await sendMsg(env, chatId, head);
      await sendVoice(env, chatId, e.content);
    } else if (e.type === 'video') {
      await sendMsg(env, chatId, head);
      await sendVideoNote(env, chatId, e.content);
    }
  }
}

// ==================== CALLBACK QUERIES ====================

async function handleCallback(env, cb) {
  const uid = String(cb.from.id);
  const chatId = cb.message.chat.id;
  const mid = cb.message.message_id;
  const data = cb.data || '';

  await answerCb(env, cb.id);

  if (data === 'cancel' || data === 'jan_cancel') {
    await clearState(env, uid);
    await editMsg(env, chatId, mid, '❌ Действие отменено.');
    return;
  }

  if (data === 'comp_more') {
    await editMsg(env, chatId, mid, pickComplement(), {
      inline_keyboard: [[{ text: '✨ Ещё комплимент', callback_data: 'comp_more' }]]
    });
    return;
  }

  // Заметки
  if (data === 'note_add') {
    await setState(env, uid, { action: 'note_add' });
    await sendMsg(env, chatId, 'Напиши текст заметки:', cancelInline('cancel'));
    return;
  }
  if (data === 'note_clear') {
    await kvSetJSON(env, 'notes', []);
    await editMsg(env, chatId, mid, '🧹 Заметки очищены.');
    return;
  }

  // Настроение
  if (data.startsWith('mood:')) {
    const mood = data.split(':')[1];
    await kvSetJSON(env, `mood:${uid}`, { mood, date: nowUlanBator() });
    await editMsg(env, chatId, mid, `😊 Настроение сохранено: <b>${escapeHtml(mood)}</b>`);
    if (['Грустно', 'Устала', 'Злится'].includes(mood)) {
      const hid = HUSBAND_ID(env);
      if (uid !== hid) {
        await sendMsg(env, hid, `⚠️ Жан отметила настроение: <b>${escapeHtml(mood)}</b>`, {
          inline_keyboard: [[{ text: '💖 Поддержать', callback_data: 'mood_support' }]]
        });
      }
    }
    return;
  }
  if (data === 'mood_support') {
    await sendMsg(env, WIFE_ID(env), '💖 Дияр передаёт тебе поддержку и обнимает!');
    await editMsg(env, chatId, mid, '💖 Поддержка отправлена Жан.');
    return;
  }

  // Покупки
  if (data === 'shop_add') {
    await setState(env, uid, { action: 'shop_add' });
    await sendMsg(env, chatId, 'Напиши, что купить:', cancelInline('cancel'));
    return;
  }
  if (data.startsWith('shop_tog:')) {
    const id = Number(data.split(':')[1]);
    const arr = await kvGetJSON(env, 'shopping', []);
    const it = arr.find(x => x.id === id);
    if (it) it.done = !it.done;
    await kvSetJSON(env, 'shopping', arr);
    await openShopping(env, chatId);
    return;
  }
  if (data === 'shop_clear_done') {
    const arr = await kvGetJSON(env, 'shopping', []);
    const left = arr.filter(x => !x.done);
    await kvSetJSON(env, 'shopping', left);
    await openShopping(env, chatId);
    return;
  }

  // Планы
  if (data === 'plan_add') {
    await setState(env, uid, { action: 'plan_add' });
    await sendMsg(env, chatId, 'Напиши план:', cancelInline('cancel'));
    return;
  }

  // Задачи
  if (data.startsWith('task_tgt:')) {
    const target = data.split(':')[1];
    await setState(env, uid, { action: 'task_add', target });
    await sendMsg(env, chatId, 'Напиши текст задачи:', cancelInline('cancel'));
    return;
  }

  // Хочу сегодня
  if (data.startsWith('want:')) {
    const what = data.split(':')[1];
    await kvSetJSON(env, 'want_today', { uid, text: what, date: todayStr(), by: uid });
    await editMsg(env, chatId, mid, `🎬 На сегодня записано: <b>${escapeHtml(what)}</b>`);
    const partnerId = uid === HUSBAND_ID(env) ? WIFE_ID(env) : HUSBAND_ID(env);
    await sendMsg(env, partnerId, `✨ Партнёр хочет сегодня: <b>${escapeHtml(what)}</b>`);
    return;
  }
  if (data === 'want_custom') {
    await setState(env, uid, { action: 'want_custom' });
    await sendMsg(env, chatId, 'Напиши свой вариант:', cancelInline('cancel'));
    return;
  }

  // Работа
  if (data === 'work_add') {
    await setState(env, uid, { action: 'work_add' });
    await sendMsg(env, chatId, 'Напиши рабочую заметку:', cancelInline('cancel'));
    return;
  }

  // Копилка фото
  if (data === 'photo_add') {
    await setState(env, uid, { action: 'photo_add' });
    await sendMsg(env, chatId, 'Отправь фото 📸 (можно с подписью):', cancelInline('cancel'));
    return;
  }
  if (data === 'photo_rand') {
    const arr = await kvGetJSON(env, 'photo_box', []);
    if (!arr.length) {
      await sendMsg(env, chatId, 'Копилка пока пуста.');
      return;
    }
    const pick = arr[Math.floor(Math.random() * arr.length)];
    await tg(env, 'sendPhoto', {
      chat_id: chatId,
      photo: pick.file_id,
      caption: pick.caption || `📸 ${pick.date}`
    });
    return;
  }

  // Дети
  if (data === 'ch_root') {
    await editMsg(env, chatId, mid, '👧 <b>Дети:</b>', {
      inline_keyboard: [
        [{ text: '👧 Милана (11)', callback_data: 'ch:Милана' }],
        [{ text: '👧 Айсана (7)', callback_data: 'ch:Айсана' }]
      ]
    });
    return;
  }
  if (data.startsWith('ch:')) {
    const parts = data.split(':');
    const name = parts[1];
    if (parts.length === 2) {
      await editMsg(env, chatId, mid, `👧 <b>${name}</b>\nВыбери раздел:`, {
        inline_keyboard: [
          [{ text: '📅 Даты', callback_data: `ch:${name}:dates` }],
          [{ text: '📋 Списки', callback_data: `ch:${name}:lists` }],
          [{ text: '📝 Заметки', callback_data: `ch:${name}:notes` }],
          [{ text: '⬅️ К детям', callback_data: 'ch_root' }]
        ]
      });
      return;
    }
    const type = parts[2];
    await showChildData(env, chatId, name, type, mid);
    return;
  }
  if (data.startsWith('ch_add:')) {
    const [, name, type] = data.split(':');
    await setState(env, uid, { action: 'child_add', name, type });
    await sendMsg(env, chatId, `Напиши запись для ${name} (${typeLabel(type)}):`, cancelInline('cancel'));
    return;
  }
  if (data.startsWith('ch_pop:')) {
    const [, name, type] = data.split(':');
    const key = `child:${name}:${type}`;
    const arr = await kvGetJSON(env, key, []);
    arr.pop();
    await kvSetJSON(env, key, arr);
    await showChildData(env, chatId, name, type, mid);
    return;
  }

  // Жан аудио
  if (data.startsWith('jan_save:')) {
    const locked = data.split(':')[1] === '1';
    const st = await getState(env, uid);
    if (!st || st.action !== 'jan_confirm' || !st.file_id) {
      await editMsg(env, chatId, mid, '⚠️ Голосовое уже устарело. Отправь заново.');
      return;
    }
    const arr = await kvGetJSON(env, 'jan_audio', []);
    arr.push({ label: st.label, file_id: st.file_id, locked, requested: false });
    await kvSetJSON(env, 'jan_audio', arr);
    await clearState(env, uid);
    await editMsg(env, chatId, mid, `✅ Сохранено: <b>${escapeHtml(st.label)}</b> (${locked ? '🔒 С паролем' : '🔓 Без пароля'})`);
    return;
  }
  if (data.startsWith('jan_tog:')) {
    const i = Number(data.split(':')[1]);
    const arr = await kvGetJSON(env, 'jan_audio', []);
    if (arr[i]) {
      arr[i].locked = !arr[i].locked;
      arr[i].requested = false;
      await kvSetJSON(env, 'jan_audio', arr);
    }
    await editMsg(env, chatId, mid, '🔁 Статус изменён. Нажми «😌 Жан» ещё раз.');
    return;
  }
  if (data.startsWith('jan_del:')) {
    const i = Number(data.split(':')[1]);
    const arr = await kvGetJSON(env, 'jan_audio', []);
    if (arr[i]) arr.splice(i, 1);
    await kvSetJSON(env, 'jan_audio', arr);
    await editMsg(env, chatId, mid, '🗑 Удалено. Нажми «😌 Жан» ещё раз.');
    return;
  }
  if (data.startsWith('jan_play:')) {
    const i = Number(data.split(':')[1]);
    const arr = await kvGetJSON(env, 'jan_audio', []);
    const item = arr[i];
    if (!item) return;
    const isHusband = uid === HUSBAND_ID(env);
    if (!isHusband && item.locked) {
      await sendMsg(env, chatId, '🔒 Это аудио под паролем. Нажми на него в меню «😌 Жан».');
      return;
    }
    await sendVoice(env, chatId, item.file_id, `🎧 ${item.label}`);
    return;
  }
  if (data.startsWith('jan_req:')) {
    const i = Number(data.split(':')[1]);
    const arr = await kvGetJSON(env, 'jan_audio', []);
    const item = arr[i];
    if (!item) return;
    if (item.requested) {
      await sendMsg(env, chatId, '⏳ Запрос уже отправлен. Ждём ответа Дияра.');
      return;
    }
    item.requested = true;
    await kvSetJSON(env, 'jan_audio', arr);
    await sendMsg(env, chatId, '⏳ Запрос отправлен Дияру.');
    await sendMsg(env, HUSBAND_ID(env), `🔔 Жан просит открыть аудио: <b>${escapeHtml(item.label)}</b>`, {
      inline_keyboard: [[
        { text: '✅ Открыть', callback_data: `jan_unlock:${i}` },
        { text: '🔒 Пусть подождёт', callback_data: `jan_deny:${i}` }
      ]]
    });
    return;
  }
  if (data.startsWith('jan_unlock:')) {
    const i = Number(data.split(':')[1]);
    const arr = await kvGetJSON(env, 'jan_audio', []);
    if (arr[i]) {
      arr[i].locked = false;
      arr[i].requested = false;
      await kvSetJSON(env, 'jan_audio', arr);
      await editMsg(env, chatId, mid, `✅ Открыто для Жан: <b>${escapeHtml(arr[i].label)}</b>`);
      await sendMsg(env, WIFE_ID(env), `🔓 Дияр открыл доступ к аудио «${escapeHtml(arr[i].label)}»! Нажми «😌 Жан» и слушай.`);
    }
    return;
  }
  if (data.startsWith('jan_deny:')) {
    const i = Number(data.split(':')[1]);
    const arr = await kvGetJSON(env, 'jan_audio', []);
    if (arr[i]) {
      arr[i].requested = false;
      await kvSetJSON(env, 'jan_audio', arr);
      await editMsg(env, chatId, mid, `🔒 Отклонено: <b>${escapeHtml(arr[i].label)}</b> (пусть подождёт)`);
    }
    return;
  }

  // Дневник
  if (data === 'diary_root') {
    await editMsg(env, chatId, mid, '📓 <b>Чей дневник открыть?</b>', {
      inline_keyboard: [
        [{ text: '👨 Дияр', callback_data: `diary_pick:${HUSBAND_ID(env)}` }],
        [{ text: '👩 Катя', callback_data: `diary_pick:${WIFE_ID(env)}` }]
      ]
    });
    return;
  }
  if (data.startsWith('diary_pick:')) {
    const ownerId = data.split(':')[1];
    await openDiaryOwnerMenu(env, chatId, uid, ownerId, mid);
    return;
  }
  if (data.startsWith('diary_new:')) {
    const ownerId = data.split(':')[1];
    if (String(uid) !== String(ownerId)) {
      await sendMsg(env, chatId, '⛔ Создавать записи можно только в своём дневнике.');
      return;
    }
    await editMsg(env, chatId, mid, '📁 <b>Выбери папку:</b>', {
      inline_keyboard: [
        [{ text: '💼 Работа', callback_data: `dfolder:Работа:${ownerId}` }, { text: '🎯 Личное', callback_data: `dfolder:Личное:${ownerId}` }],
        [{ text: '💭 Эмоции', callback_data: `dfolder:Эмоции:${ownerId}` }, { text: '🤝 Всё вместе', callback_data: `dfolder:Всё вместе:${ownerId}` }],
        [{ text: '❓ О чём-то', callback_data: `dfolder:О чём-то:${ownerId}` }, { text: '🌐 Общее', callback_data: `dfolder:Общее:${ownerId}` }],
        [{ text: '⬅️ Назад', callback_data: `diary_pick:${ownerId}` }]
      ]
    });
    return;
  }
  if (data.startsWith('dfolder:')) {
    const parts = data.split(':');
    const folder = parts[1];
    const ownerId = parts[2];
    await editMsg(env, chatId, mid, `Папка: <b>${escapeHtml(folder)}</b>\nВыбери видимость:`, {
      inline_keyboard: [
        [{ text: '👥 Видимо всем', callback_data: `dvis:all:${folder}:${ownerId}` }],
        [{ text: '🔒 Только мне', callback_data: `dvis:self:${folder}:${ownerId}` }]
      ]
    });
    return;
  }
  if (data.startsWith('dvis:')) {
    const parts = data.split(':');
    const vis = parts[1];
    const folder = parts[2];
    const ownerId = parts[3];
    await setState(env, uid, { action: 'diary_wait_content', folder, vis });
    await editMsg(env, chatId, mid, `📓 Папка: <b>${escapeHtml(folder)}</b>\nВидимость: <b>${vis === 'all' ? '👥 Всем' : '🔒 Только мне'}</b>\n\nОтправь текст, голосовое или кружок:`, cancelInline('cancel'));
    return;
  }
  if (data.startsWith('diary_filter:')) {
    const ownerId = data.split(':')[1];
    await editMsg(env, chatId, mid, '👁 <b>Фильтр записей:</b>', {
      inline_keyboard: [
        [{ text: '📚 Все записи', callback_data: `diary_list:all:all:${ownerId}` }],
        [{ text: '📁 По папке', callback_data: `diary_folders:${ownerId}` }],
        [{ text: '📅 За 7 дней', callback_data: `diary_list:all:7d:${ownerId}` }, { text: '📅 За 30 дней', callback_data: `diary_list:all:30d:${ownerId}` }],
        [{ text: '🗓 Этот месяц', callback_data: `diary_list:all:month:${ownerId}` }],
        [{ text: '⬅️ Назад', callback_data: `diary_pick:${ownerId}` }]
      ]
    });
    return;
  }
  if (data.startsWith('diary_folders:')) {
    const ownerId = data.split(':')[1];
    const folders = ['Работа', 'Личное', 'Эмоции', 'Всё вместе', 'О чём-то', 'Общее'];
    const rows = folders.map(f => ([{ text: f, callback_data: `diary_list:${f}:all:${ownerId}` }]));
    rows.push([{ text: '⬅️ Назад', callback_data: `diary_filter:${ownerId}` }]);
    await editMsg(env, chatId, mid, '📁 <b>Выбери папку для просмотра:</b>', { inline_keyboard: rows });
    return;
  }
  if (data.startsWith('diary_list:')) {
    const parts = data.split(':');
    const folderFilter = parts[1];
    const periodFilter = parts[2];
    const ownerId = parts[3];
    await showDiaryList(env, chatId, uid, ownerId, folderFilter, periodFilter, mid);
    return;
  }

  // Очистка
  if (data.startsWith('clear:')) {
    const what = data.split(':')[1];
    if (what === 'all') {
      await kvSetJSON(env, 'notes', []);
      await kvSetJSON(env, 'shopping', []);
      await kvSetJSON(env, 'plans', []);
      await kvSetJSON(env, 'tasks', []);
      await kvSetJSON(env, 'work', []);
      await editMsg(env, chatId, mid, '🗑 Все списки очищены (дневник и аудио сохранены).');
    } else {
      await kvSetJSON(env, what, []);
      await editMsg(env, chatId, mid, `🧹 Очищено: ${what}`);
    }
    return;
  }
}

// ==================== CRON ====================

async function handleCron(env, event) {
  const hid = HUSBAND_ID(env);
  const wid = WIFE_ID(env);
  const now = new Date(Date.now() + 8 * 3600 * 1000);
  const day = now.getUTCDay(); // 0 вс, 6 сб
  const hour = now.getUTCHours();
  const isWeekend = day === 0 || day === 6;

  // 9:00 будни (01:00 UTC) — цитата + погода + проверка дат детей
  if (hour === 1 && !isWeekend) {
    const weather = await getWeather();
    const quote = 'Доброе утро! Пусть день будет спокойным и тёплым ☀️';
    for (const id of [hid, wid]) {
      await sendMsg(env, id, `☀️ <b>Доброе утро!</b>\n${quote}\n\n🌤 Улан-Удэ: ${weather}`);
    }
    await checkKidsDates(env);
  }

  // 12:00 выходные (04:00 UTC)
  if (hour === 4 && isWeekend) {
    const weather = await getWeather();
    const wish = 'Хороших выходных! Отдохните и побудьте вместе 💛';
    for (const id of [hid, wid]) {
      await sendMsg(env, id, `🌤 <b>Выходные!</b>\n${wish}\n\nПогода в Улан-Удэ: ${weather}`);
    }
  }

  // 21:00 (13:00 UTC) — вопрос на ночь обоим
  if (hour === 13) {
    const q = '🌙 <b>Вопрос на ночь:</b> Что сегодня тебя порадовало?';
    for (const id of [hid, wid]) {
      await sendMsg(env, id, q);
    }
  }
}

async function getWeather() {
  try {
    const res = await fetch('https://api.open-meteo.com/v1/forecast?latitude=51.8335&longitude=107.5833&current_weather=true');
    const data = await res.json();
    if (data && data.current_weather) {
      const t = Math.round(data.current_weather.temperature);
      const w = data.current_weather.windspeed;
      return `${t}°C, ветер ${w} км/ч`;
    }
  } catch {}
  return 'данные недоступны';
}

async function checkKidsDates(env) {
  const today = todayStr();
  for (const name of ['Милана', 'Айсана']) {
    const arr = await kvGetJSON(env, `child:${name}:dates`, []);
    for (const it of arr) {
      const t = typeof it === 'string' ? it : it.text;
      if (t && t.includes(today)) {
        await sendMsg(env, HUSBAND_ID(env), `📅 Сегодня важная дата у ${name}: ${escapeHtml(t)}`);
        await sendMsg(env, WIFE_ID(env), `📅 Сегодня важная дата у ${name}: ${escapeHtml(t)}`);
      }
    }
  }
}

// ==================== УТИЛИТЫ ====================

function escapeHtml(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

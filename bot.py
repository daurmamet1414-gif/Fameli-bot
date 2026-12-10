import asyncio
import logging
import os
from datetime import datetime, timedelta
from functools import wraps
from pathlib import Path

import aiosqlite
from aiogram import Bot, Dispatcher, F, Router
from aiogram.client.session.aiohttp import AiohttpSession
from aiogram.filters import CommandStart
from aiogram.fsm.context import FSMContext
from aiogram.fsm.state import State, StatesGroup
from aiogram.types import (
    CallbackQuery, InlineKeyboardButton, InlineKeyboardMarkup,
    KeyboardButton, Message, ReplyKeyboardMarkup,
)

# ═══════════ CONFIG ═══════════
TOKEN = os.getenv("BOT_TOKEN", "")
WIFE_ID = int(os.getenv("WIFE_ID", "0"))
HUSBAND_ID = int(os.getenv("HUSBAND_ID", "0"))
API_BASE = os.getenv("TELEGRAM_API_BASE") # Наш мост Cloudflare
DB_PATH = Path("bot.db")

def is_wife(uid): return uid == WIFE_ID
def is_allowed(uid): return uid in (WIFE_ID, HUSBAND_ID)

def parse_when(s: str):
    s = s.strip()
    for fmt in ("%d.%m %H:%M", "%d.%m.%Y %H:%M"):
        try:
            dt = datetime.strptime(s, fmt)
            if fmt == "%d.%m %H:%M":
                dt = dt.replace(year=datetime.now().year)
                if dt < datetime.now():
                    dt = dt.replace(year=dt.year + 1)
            return dt
        except ValueError:
            pass
    try:
        t = datetime.strptime(s, "%H:%M").time()
        dt = datetime.combine(datetime.now().date(), t)
        if dt < datetime.now():
            dt += timedelta(days=1)
        return dt
    except ValueError:
        return None

# ═══════════ DB ═══════════
SCHEMA = """
CREATE TABLE IF NOT EXISTS notes (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER, title TEXT, body TEXT, is_pinned INTEGER DEFAULT 0, created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS reminders (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER, scope TEXT, child_name TEXT, text TEXT, remind_at TEXT, sent INTEGER DEFAULT 0);
CREATE TABLE IF NOT EXISTS compliments (id INTEGER PRIMARY KEY AUTOINCREMENT, category TEXT, text TEXT UNIQUE);
CREATE TABLE IF NOT EXISTS compliment_log (user_id INTEGER, compliment_id INTEGER, sent_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS child_schedule (id INTEGER PRIMARY KEY AUTOINCREMENT, child_name TEXT, weekday INTEGER, time TEXT, activity TEXT);
CREATE TABLE IF NOT EXISTS child_notes (id INTEGER PRIMARY KEY AUTOINCREMENT, child_name TEXT, category TEXT, body TEXT, created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS work_bookmarks (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT, url TEXT);
CREATE TABLE IF NOT EXISTS work_templates (id INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT, title TEXT, body TEXT);
CREATE TABLE IF NOT EXISTS work_contacts (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, info TEXT);
CREATE TABLE IF NOT EXISTS shopping (id INTEGER PRIMARY KEY AUTOINCREMENT, text TEXT, done INTEGER DEFAULT 0, created_by INTEGER);
CREATE TABLE IF NOT EXISTS wants (id INTEGER PRIMARY KEY AUTOINCREMENT, chat_id INTEGER, proposer_id INTEGER, proposer_name TEXT, option TEXT, status TEXT DEFAULT 'pending', accepted_by INTEGER, accepted_name TEXT, created_at TEXT DEFAULT CURRENT_TIMESTAMP);
"""

COMPLIMENTS = [
    ("нежный", "Ты — самое тёплое, что случилось в моей жизни ❤️"), ("нежный", "Твоя улыбка делает день лучше."),
    ("нежный", "Ты заслуживаешь цветов просто так."), ("нежный", "Твой смех — мой любимый звук."),
    ("нежный", "Ты — мой дом."), ("нежный", "Спасибо, что ты есть."), ("нежный", "Ты умеешь делать мир мягче."),
    ("нежный", "Твои объятия — лучшее место на земле."), ("мотивирующий", "Ты справляешься лучше, чем тебе кажется."),
    ("мотивирующий", "Ты умеешь доводить до конца."), ("мотивирующий", "Ты сильнее, чем вчера."),
    ("мотивирующий", "Твой профессионализм заметен."), ("мотивирующий", "Ты учишься быстрее многих."),
    ("мотивирующий", "Ты умеешь держать фокус."), ("мотивирующий", "Ты — пример спокойной силы."),
    ("мотивирующий", "Ты отлично сочетаешь работу и семью."), ("с юмором", "Твой список дел боится тебя."),
    ("с юмором", "Ты — версия 2.0 обычного человека."), ("с юмором", "Ты — доказательство, что супергерои не носят плащи."),
    ("с юмором", "Ты умеешь жонглировать делами, как циркач."), ("с юмором", "Ты — человек-дедлайн."),
    ("с юмором", "Твой календарь — отдельный вид искусства."), ("с юмором", "Ты как швейцарский нож: всё есть, всё работает."),
    ("с юмором", "Ты справляешься с детьми, работой и мной. Это подвиг."), ("профессиональный", "Твой подход к работе вызывает уважение."),
    ("профессиональный", "Ты умеешь держать стандарт."), ("профессиональный", "Твой опыт говорит за тебя."),
    ("профессиональный", "Ты спокойна под давлением."), ("профессиональный", "Ты — тот сотрудник, на которого можно положиться."),
    ("профессиональный", "Твоя системность впечатляет."), ("профессиональный", "Ты ценный специалист."),
    ("профессиональный", "Ты — сильный игрок в команде."),
]

async def init_db():
    async with aiosqlite.connect(DB_PATH) as db:
        await db.executescript(SCHEMA)
        await db.executemany("INSERT OR IGNORE INTO compliments(category, text) VALUES (?, ?)", COMPLIMENTS)
        await db.commit()

# ═══════════ ACCESS ═══════════
def wife_only(fn):
    @wraps(fn)
    async def wrapper(event, *args, **kwargs):
        if not is_wife(event.from_user.id):
            if isinstance(event, CallbackQuery): await event.answer("Нет доступа", show_alert=True)
            else: await event.answer("Нет доступа.")
            return
        return await fn(event, *args, **kwargs)
    return wrapper

# ═══════════ KEYBOARDS ═══════════
def main_menu(wife: bool):
    rows = [[KeyboardButton(text="📝 Заметки"), KeyboardButton(text="💐 Комплимент")]]
    if wife: rows.append([KeyboardButton(text="💼 Работа")])
    rows += [[KeyboardButton(text="👶 Дети"), KeyboardButton(text="🛒 Покупки")],
             [KeyboardButton(text="💡 Хочу сегодня"), KeyboardButton(text="⚙️ Настройки")]]
    return ReplyKeyboardMarkup(keyboard=rows, resize_keyboard=True)

def children_menu():
    return ReplyKeyboardMarkup(keyboard=[[KeyboardButton(text="Айсана (7)"), KeyboardButton(text="Милана (11)")], [KeyboardButton(text="↩️ В меню")]], resize_keyboard=True)

def child_menu():
    return ReplyKeyboardMarkup(keyboard=[[KeyboardButton(text="📅 Расписание"), KeyboardButton(text="⏰ Напоминание")], [KeyboardButton(text="🎂 Важные даты"), KeyboardButton(text="📋 Списки")], [KeyboardButton(text="📝 Заметки о ребёнке")], [KeyboardButton(text="⬅️ К детям")]], resize_keyboard=True)

def work_menu():
    return ReplyKeyboardMarkup(keyboard=[[KeyboardButton(text="🔗 Ссылки"), KeyboardButton(text="📋 Шаблоны")], [KeyboardButton(text="📌 Чек-листы"), KeyboardButton(text="📇 Контакты")], [KeyboardButton(text="⏰ Рабочее напоминание")], [KeyboardButton(text="↩️ В меню")]], resize_keyboard=True)

# ═══════════ FSM ═══════════
class NoteSG(StatesGroup): title = State(); body = State()
class ChildSG(StatesGroup): sched_day = State(); sched_time = State(); sched_act = State(); note_body = State(); rem_text = State(); rem_when = State()
class WorkSG(StatesGroup): link_title = State(); link_url = State(); phrase_title = State(); phrase_body = State(); check_title = State(); check_body = State(); contact_name = State(); contact_info = State(); rem_text = State(); rem_when = State()
class ShopSG(StatesGroup): text = State()

WEEK = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"]
WANT_OPTIONS = {"movie": "🎬 Фильм", "cook": "🍳 Ужин", "create": "🎨 Придумать", "walk": "🚶 Погулять", "lazy": "🛋️ Полежать"}

router = Router()

# ═══════════ HANDLERS ═══════════
@router.message(CommandStart())
async def cmd_start(msg: Message, state: FSMContext):
    if not is_allowed(msg.from_user.id): return await msg.answer("Доступ закрыт.")
    await state.clear()
    name = "солнце" if is_wife(msg.from_user.id) else "друг"
    await msg.answer(f"Привет, {name}! Выбирай раздел 👇", reply_markup=main_menu(is_wife(msg.from_user.id)))

@router.message(F.text == "📝 Заметки")
async def notes_menu(msg: Message, state: FSMContext):
    if not is_allowed(msg.from_user.id): return
    await state.clear()
    kb = InlineKeyboardMarkup(inline_keyboard=[[InlineKeyboardButton(text="➕ Новая", callback_data="note:new")], [InlineKeyboardButton(text="📋 Список", callback_data="note:list")]])
    await msg.answer("📝 Заметки:", reply_markup=kb)

@router.callback_query(F.data == "note:new")
async def note_new(cb: CallbackQuery, state: FSMContext):
    await state.set_state(NoteSG.title); await cb.message.answer("Заголовок:"); await cb.answer()

@router.message(NoteSG.title)
async def note_title(msg: Message, state: FSMContext):
    await state.update_data(title=msg.text.strip()[:120]); await state.set_state(NoteSG.body); await msg.answer("Текст (или «-»):")

@router.message(NoteSG.body)
async def note_body(msg: Message, state: FSMContext):
    d = await state.get_data(); body = "" if msg.text.strip() == "-" else msg.text.strip()
    async with aiosqlite.connect(DB_PATH) as db:
        await db.execute("INSERT INTO notes(user_id, title, body) VALUES (?, ?, ?)", (msg.from_user.id, d["title"], body)); await db.commit()
    await state.clear(); await msg.answer("✅ Сохранено.", reply_markup=main_menu(is_wife(msg.from_user.id)))

@router.callback_query(F.data == "note:list")
async def note_list(cb: CallbackQuery):
    async with aiosqlite.connect(DB_PATH) as db:
        cur = await db.execute("SELECT id, title FROM notes WHERE user_id=? ORDER BY is_pinned DESC, id DESC", (cb.from_user.id,)); rows = await cur.fetchall()
    if not rows: return await cb.message.answer("Пусто.")
    text = "\n".join(f"#{i} — {t}" for i, t in rows)
    btns = [[InlineKeyboardButton(text=f"🗑 #{i}", callback_data=f"note:del:{i}")] for i, _ in rows]
    await cb.message.answer(text, reply_markup=InlineKeyboardMarkup(inline_keyboard=btns)); await cb.answer()

@router.callback_query(F.data.startswith("note:del:"))
async def note_del(cb: CallbackQuery):
    nid = int(cb.data.split(":")[2])
    async with aiosqlite.connect(DB_PATH) as db: await db.execute("DELETE FROM notes WHERE id=? AND user_id=?", (nid, cb.from_user.id)); await db.commit()
    await cb.answer("Удалено"); await cb.message.answer("🗑 Удалено.")

@router.message(F.text == "💐 Комплимент")
@wife_only
async def compliment(msg: Message):
    async with aiosqlite.connect(DB_PATH) as db:
        cur = await db.execute("SELECT id, text FROM compliments WHERE id NOT IN (SELECT compliment_id FROM compliment_log WHERE user_id=? AND sent_at > datetime('now','-30 day')) ORDER BY RANDOM() LIMIT 1", (msg.from_user.id,))
        row = await cur.fetchone()
        if not row: cur = await db.execute("SELECT id, text FROM compliments ORDER BY RANDOM() LIMIT 1"); row = await cur.fetchone()
        await db.execute("INSERT INTO compliment_log(user_id, compliment_id) VALUES (?, ?)", (msg.from_user.id, row[0])); await db.commit()
    await msg.answer(f"💐 {row[1]}")

@router.message(F.text == "👶 Дети")
async def children_handler(msg: Message, state: FSMContext):
    if not is_allowed(msg.from_user.id): return
    await state.clear(); await msg.answer("Выбери ребёнка 👇", reply_markup=children_menu())

@router.message(F.text.in_({"Айсана (7)", "Милана (11)"}))
async def child_selected(msg: Message, state: FSMContext):
    if not is_allowed(msg.from_user.id): return
    child = "Айсана" if "Айсана" in msg.text else "Милана"
    await state.update_data(child=child); await msg.answer(f"👧 {child}:", reply_markup=child_menu())

@router.message(F.text == "⬅️ К детям")
async def back_children(msg: Message, state: FSMContext): await state.clear(); await msg.answer("Дети 👇", reply_markup=children_menu())

@router.message(F.text == "↩️ В меню")
async def back_main(msg: Message, state: FSMContext): await state.clear(); await msg.answer("Меню 👇", reply_markup=main_menu(is_wife(msg.from_user.id)))

@router.message(F.text == "📅 Расписание")
async def sched_start(msg: Message, state: FSMContext):
    if not (await state.get_data()).get("child"): return await msg.answer("Выбери ребёнка.")
    await state.set_state(ChildSG.sched_day); await msg.answer("День (Пн-Вс):")

@router.message(ChildSG.sched_day)
async def sched_day(msg: Message, state: FSMContext):
    day = msg.text.strip()[:2].capitalize()
    if day not in WEEK: return await msg.answer("Пн, Вт, Ср...")
    await state.update_data(weekday=WEEK.index(day)); await state.set_state(ChildSG.sched_time); await msg.answer("Время (15:30 или -):")

@router.message(ChildSG.sched_time)
async def sched_time(msg: Message, state: FSMContext): await state.update_data(time="" if msg.text.strip() == "-" else msg.text.strip()); await state.set_state(ChildSG.sched_act); await msg.answer("Занятие:")

@router.message(ChildSG.sched_act)
async def sched_act(msg: Message, state: FSMContext):
    d = await state.get_data()
    async with aiosqlite.connect(DB_PATH) as db: await db.execute("INSERT INTO child_schedule(child_name, weekday, time, activity) VALUES (?,?,?,?)", (d["child"], d["weekday"], d["time"], msg.text.strip())); await db.commit()
    await state.set_state(None); await msg.answer("✅ Добавлено.", reply_markup=child_menu())

@router.message(F.text.in_({"🎂 Важные даты", "📋 Списки", "📝 Заметки о ребёнке"}))
async def child_note_start(msg: Message, state: FSMContext):
    if not (await state.get_data()).get("child"): return await msg.answer("Выбери ребёнка.")
    cat = {"🎂 Важные даты": "дата", "📋 Списки": "список", "📝 Заметки о ребёнке": "заметка"}[msg.text]
    await state.update_data(cat=cat); await state.set_state(ChildSG.note_body); await msg.answer("Текст:")

@router.message(ChildSG.note_body)
async def child_note_save(msg: Message, state: FSMContext):
    d = await state.get_data()
    async with aiosqlite.connect(DB_PATH) as db: await db.execute("INSERT INTO child_notes(child_name, category, body) VALUES (?,?,?)", (d["child"], d["cat"], msg.text.strip())); await db.commit()
    await state.set_state(None); await msg.answer("✅ Сохранено.", reply_markup=child_menu())

@router.message(F.text == "⏰ Напоминание")
async def child_rem_start(msg: Message, state: FSMContext):
    if not (await state.get_data()).get("child"): return await msg.answer("Выбери ребёнка.")
    await state.set_state(ChildSG.rem_text); await msg.answer("О чём напомнить?")

@router.message(ChildSG.rem_text)
async def child_rem_text(msg: Message, state: FSMContext): await state.update_data(rem_text=msg.text.strip()); await state.set_state(ChildSG.rem_when); await msg.answer("Когда? (ЧЧ:ММ или ДД.ММ ЧЧ:ММ)")

@router.message(ChildSG.rem_when)
async def child_rem_when(msg: Message, state: FSMContext):
    dt = parse_when(msg.text)
    if not dt: return await msg.answer("Формат: 18:30 или 25.12 09:00")
    d = await state.get_data()
    async with aiosqlite.connect(DB_PATH) as db: await db.execute("INSERT INTO reminders(user_id, scope, child_name, text, remind_at) VALUES (?,?,?,?,?)", (msg.from_user.id, "child", d["child"], d["rem_text"], dt.strftime("%Y-%m-%d %H:%M:%S"))); await db.commit()
    await state.set_state(None); await msg.answer(f"⏰ Напомню {dt.strftime('%d.%m %H:%M')}.", reply_markup=child_menu())

@router.message(F.text == "💼 Работа")
@wife_only
async def work_menu_handler(msg: Message, state: FSMContext): await state.clear(); await msg.answer("💼 Работа:", reply_markup=work_menu())

@router.message(F.text == "🔗 Ссылки")
@wife_only
async def work_links(msg: Message, state: FSMContext): await state.set_state(WorkSG.link_title); await msg.answer("Название:")

@router.message(WorkSG.link_title)
async def link_title(msg: Message, state: FSMContext): await state.update_data(link_title=msg.text.strip()); await state.set_state(WorkSG.link_url); await msg.answer("URL:")

@router.message(WorkSG.link_url)
async def link_url(msg: Message, state: FSMContext):
    d = await state.get_data()
    async with aiosqlite.connect(DB_PATH) as db: await db.execute("INSERT INTO work_bookmarks(title, url) VALUES (?,?)", (d["link_title"], msg.text.strip())); await db.commit()
    await state.set_state(None); await msg.answer("✅ Сохранено.", reply_markup=work_menu())

@router.message(F.text == "📋 Шаблоны")
@wife_only
async def work_phrases(msg: Message, state: FSMContext): await state.set_state(WorkSG.phrase_title); await msg.answer("Заголовок:")

@router.message(WorkSG.phrase_title)
async def phrase_title(msg: Message, state: FSMContext): await state.update_data(phrase_title=msg.text.strip()); await state.set_state(WorkSG.phrase_body); await msg.answer("Текст:")

@router.message(WorkSG.phrase_body)
async def phrase_body(msg: Message, state: FSMContext):
    d = await state.get_data()
    async with aiosqlite.connect(DB_PATH) as db: await db.execute("INSERT INTO work_templates(kind, title, body) VALUES ('phrase',?,?)", (d["phrase_title"], msg.text.strip())); await db.commit()
    await state.set_state(None); await msg.answer("✅ Сохранено.", reply_markup=work_menu())

@router.message(F.text == "📌 Чек-листы")
@wife_only
async def work_checks(msg: Message, state: FSMContext): await state.set_state(WorkSG.check_title); await msg.answer("Название:")

@router.message(WorkSG.check_title)
async def check_title(msg: Message, state: FSMContext): await state.update_data(check_title=msg.text.strip()); await state.set_state(WorkSG.check_body); await msg.answer("Пункты:")

@router.message(WorkSG.check_body)
async def check_body(msg: Message, state: FSMContext):
    d = await state.get_data()
    async with aiosqlite.connect(DB_PATH) as db: await db.execute("INSERT INTO work_templates(kind, title, body) VALUES ('checklist',?,?)", (d["check_title"], msg.text.strip())); await db.commit()
    await state.set_state(None); await msg.answer("✅ Сохранено.", reply_markup=work_menu())

@router.message(F.text == "📇 Контакты")
@wife_only
async def work_contacts(msg: Message, state: FSMContext): await state.set_state(WorkSG.contact_name); await msg.answer("Имя:")

@router.message(WorkSG.contact_name)
async def contact_name(msg: Message, state: FSMContext): await state.update_data(contact_name=msg.text.strip()); await state.set_state(WorkSG.contact_info); await msg.answer("Инфо:")

@router.message(WorkSG.contact_info)
async def contact_info(msg: Message, state: FSMContext):
    d = await state.get_data()
    async with aiosqlite.connect(DB_PATH) as db: await db.execute("INSERT INTO work_contacts(name, info) VALUES (?,?)", (d["contact_name"], msg.text.strip())); await db.commit()
    await state.set_state(None); await msg.answer("✅ Сохранено.", reply_markup=work_menu())

@router.message(F.text == "⏰ Рабочее напоминание")
@wife_only
async def work_rem(msg: Message, state: FSMContext): await state.set_state(WorkSG.rem_text); await msg.answer("Текст:")

@router.message(WorkSG.rem_text)
async def work_rem_text(msg: Message, state: FSMContext): await state.update_data(rem_text=msg.text.strip()); await state.set_state(WorkSG.rem_when); await msg.answer("Когда? (ЧЧ:ММ или ДД.ММ ЧЧ:ММ)")

@router.message(WorkSG.rem_when)
async def work_rem_when(msg: Message, state: FSMContext):
    dt = parse_when(msg.text)
    if not dt: return await msg.answer("Формат: 18:30 или 25.12 09:00")
    d = await state.get_data()
    async with aiosqlite.connect(DB_PATH) as db: await db.execute("INSERT INTO reminders(user_id, scope, text, remind_at) VALUES (?, 'work',?,?)", (msg.from_user.id, d["rem_text"], dt.strftime("%Y-%m-%d %H:%M:%S"))); await db.commit()
    await state.set_state(None); await msg.answer(f"⏰ Напомню {dt.strftime('%d.%m %H:%M')}.", reply_markup=work_menu())

async def show_shopping(bot, chat_id):
    async with aiosqlite.connect(DB_PATH) as db:
        cur = await db.execute("SELECT id, text, done FROM shopping ORDER BY done, id"); rows = await cur.fetchall()
    if not rows: return await bot.send_message(chat_id, "Список пуст.")
    text = "🛒 Список:\n" + "\n".join(f"{'✅' if d else '▫️'} {t}" for _, t, d in rows)
    btns = [[InlineKeyboardButton(text=f"{'↩️' if d else '✅'} {t[:25]}", callback_data=f"shop:tg:{i}")] for i, t, d in rows]
    btns.append([InlineKeyboardButton(text="➕ Добавить", callback_data="shop:add"), InlineKeyboardButton(text="🧹 Очистить", callback_data="shop:clear")])
    await bot.send_message(chat_id, text, reply_markup=InlineKeyboardMarkup(inline_keyboard=btns))

@router.message(F.text == "🛒 Покупки")
async def shop_menu(msg: Message, state: FSMContext):
    if not is_allowed(msg.from_user.id): return
    await state.clear(); await show_shopping(msg.bot, msg.chat.id)

@router.callback_query(F.data == "shop:add")
async def shop_add(cb: CallbackQuery, state: FSMContext): await state.set_state(ShopSG.text); await cb.message.answer("Что добавить?"); await cb.answer()

@router.message(ShopSG.text)
async def shop_save(msg: Message, state: FSMContext):
    async with aiosqlite.connect(DB_PATH) as db: await db.execute("INSERT INTO shopping(text, created_by) VALUES (?,?)", (msg.text.strip(), msg.from_user.id)); await db.commit()
    await state.clear(); await show_shopping(msg.bot, msg.chat.id)

@router.callback_query(F.data.startswith("shop:tg:"))
async def shop_toggle(cb: CallbackQuery):
    iid = int(cb.data.split(":")[2])
    async with aiosqlite.connect(DB_PATH) as db: await db.execute("UPDATE shopping SET done = 1 - done WHERE id=?", (iid,)); await db.commit()
    await cb.answer("Готово")
    try: await cb.message.delete()
    except: pass
    await show_shopping(cb.bot, cb.message.chat.id)

@router.callback_query(F.data == "shop:clear")
async def shop_clear(cb: CallbackQuery):
    async with aiosqlite.connect(DB_PATH) as db: await db.execute("DELETE FROM shopping WHERE done=1"); await db.commit()
    await cb.answer("Очищено")
    try: await cb.message.delete()
    except: pass
    await show_shopping(cb.bot, cb.message.chat.id)

@router.message(F.text == "💡 Хочу сегодня")
async def want_start(msg: Message):
    if not is_allowed(msg.from_user.id): return
    kb = InlineKeyboardMarkup(inline_keyboard=[[InlineKeyboardButton(text=label, callback_data=f"want:{k}")] for k, label in WANT_OPTIONS.items()])
    await msg.answer("Чего хочешь?", reply_markup=kb)

@router.callback_query(F.data.startswith("want:"))
async def want_choose(cb: CallbackQuery):
    key = cb.data.split(":")[1]; label = WANT_OPTIONS.get(key)
    if not label: return await cb.answer("Ошибка", show_alert=True)
    async with aiosqlite.connect(DB_PATH) as db:
        cur = await db.execute("INSERT INTO wants(chat_id, proposer_id, proposer_name, option) VALUES (?,?,?,?)", (cb.message.chat.id, cb.from_user.id, cb.from_user.full_name, key)); wid = cur.lastrowid; await db.commit()
    await cb.message.edit_text(f"💡 {cb.from_user.full_name}: {label}\n\nКто за?", reply_markup=InlineKeyboardMarkup(inline_keyboard=[[InlineKeyboardButton(text="✅ Я в деле", callback_data=f"want_accept:{wid}")]]))
    await cb.answer()

@router.callback_query(F.data.startswith("want_accept:"))
async def want_accept(cb: CallbackQuery):
    wid = int(cb.data.split(":")[1])
    async with aiosqlite.connect(DB_PATH) as db:
        cur = await db.execute("SELECT proposer_id, proposer_name, option, status FROM wants WHERE id=?", (wid,)); row = await cur.fetchone()
        if not row: return await cb.answer("Неактуально", show_alert=True)
        pid, pname, opt, status = row
        if status != "pending": return await cb.answer("Уже принято ✅", show_alert=True)
        if cb.from_user.id == pid: return await cb.answer("Это твоё предложение 😊", show_alert=True)
        await db.execute("UPDATE wants SET status='accepted', accepted_by=?, accepted_name=? WHERE id=?", (cb.from_user.id, cb.from_user.full_name, wid)); await db.commit()
    await cb.message.edit_text(f"🎉 Договорились!\n\n{WANT_OPTIONS.get(opt, opt)}\n👤 {pname} + 👤 {cb.from_user.full_name}")
    await cb.answer("Принято!")

@router.message(F.text == "⚙️ Настройки")
async def settings(msg: Message): await msg.answer("⚙️ Настройки скоро.")

async def reminder_loop(bot):
    while True:
        try:
            now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
            async with aiosqlite.connect(DB_PATH) as db:
                cur = await db.execute("SELECT id, user_id, scope, child_name, text FROM reminders WHERE sent=0 AND remind_at<=?", (now,))
                rows = await cur.fetchall()
                for rid, uid, scope, child, text in rows:
                    prefix = {"work": "💼 ", "child": f"👧 {child}: "}.get(scope, "")
                    try: await bot.send_message(uid, f"⏰ {prefix}{text}")
                    except Exception: pass
                    await db.execute("UPDATE reminders SET sent=1 WHERE id=?", (rid,))
                await db.commit()
        except Exception as e: logging.error(f"loop: {e}")
        await asyncio.sleep(30)

async def main():
    logging.basicConfig(level=logging.INFO)
    if not TOKEN: return print("ERROR: BOT_TOKEN empty")
    await init_db()
    
    session = AiohttpSession(api=API_BASE) if API_BASE else None
    bot = Bot(TOKEN, session=session)
    dp = Dispatcher(); dp.include_router(router)
    asyncio.create_task(reminder_loop(bot))
    print("Bot started ✅")
    await dp.start_polling(bot)

if __name__ == "__main__":
    asyncio.run(main())

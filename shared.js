/* ── LingoPair — Shared App Shell ────────────────────────────────────────────
   Orden de carga en cada página:
     1. <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
     2. <script src="shared.js"></script>
     3. Script específico de la página
   NO incluir supabase-config.js junto con shared.js (duplicaría el cliente).
   ─────────────────────────────────────────────────────────────────────────── */

// ── Supabase client (singleton) ───────────────────────────────────────────
;(function initSupabase() {
  if (window.supabaseClient) return;
  if (typeof supabase === 'undefined') {
    console.error('[LP] supabase-js no cargado. Añade el CDN antes de shared.js.');
    return;
  }
  window.supabaseClient = supabase.createClient(
    'https://kzwptgbhcddebxdfnsqx.supabase.co',
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt6d3B0Z2JoY2RkZWJ4ZGZuc3F4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM4Mjk0NzksImV4cCI6MjA4OTQwNTQ3OX0.9ulqg6eSaH2ONzn4yD3wi6ymQ-aShjx_7nMJuOt3Rps'
  );
})();

// ── Logout global ─────────────────────────────────────────────────────────
window.logout = async function () {
  await window.supabaseClient.auth.signOut();
  window.location.href = 'register.html';
};

// ── Namespace LP ──────────────────────────────────────────────────────────
window.LP = window.LP || {};
window.LP.lang = localStorage.getItem('lp_lang') || 'en';

// ── Banderas ──────────────────────────────────────────────────────────────
const LP_LANG_FLAGS = {
  en:'🇺🇸', es:'🇪🇸', ca:'🏴', fr:'🇫🇷', de:'🇩🇪',
  it:'🇮🇹', pt:'🇧🇷', ru:'🇷🇺', zh:'🇨🇳', ja:'🇯🇵', ar:'🇸🇦', id:'🇮🇩'
};

// ── Diccionario completo ──────────────────────────────────────────────────
// Cubre las claves de los tres HTML: nav_*, dash_*, search_*, msg_*
// También las claves cortas (dashboard, find, messages...) usadas en search y messages
const LP_I18N = {
  en: {
    // Nav (claves cortas usadas en search.html y messages.html)
    dashboard:'Dashboard', find:'Find Partners', messages:'Messages',
    profile:'My Profile', settings:'Settings', logout:'Log out', upgrade:'Upgrade',
    // Nav (claves con prefijo nav_ usadas en dashboard.html)
    nav_dashboard:'Dashboard', nav_find:'Find Partners', nav_messages:'Messages',
    nav_profile:'My Profile', nav_settings:'Settings', nav_logout:'Log out', nav_upgrade:'Upgrade',
    // Dashboard
    dash_title:'Your dashboard',
    dash_streak_label:'Day streak', dash_streak_start:'Start practicing!',
    dash_upgrade_h:'Unlock unlimited practice',
    dash_upgrade_p:'Upgrade to Premium for unlimited messages, HD video, and AI correction.',
    dash_upgrade_btn:'Upgrade — €9/mo →',
    dash_stat_msgs:'Messages sent', dash_stat_convs:'Conversations',
    dash_stat_langs:'Languages learning', dash_stat_members:'Members on LingoPair',
    dash_recent_convs:'Recent conversations', dash_view_all:'View all →',
    dash_langs_title:"Languages you're learning", dash_edit:'Edit →',
    dash_goals_title:"Today's goals", dash_goals_progress:'0 / 3 done',
    dash_goal_1:'Send a message to a partner', dash_goal_2:'Find a new language partner',
    dash_goal_3:'Complete your profile', dash_daily_xp:'Daily XP',
    dash_activity_title:'Recent activity',
    dash_people_title:'People to connect with', dash_see_all:'See all →',
    // Search
    search_title:'Find Partners', search_filters:'Filters',
    search_country:'Country', search_any_country:'Any country',
    search_speaks:'Speaks', search_any_lang:'Any language',
    search_plan:'Plan', search_any_plan:'Any plan',
    search_apply:'Apply filters',
    search_showing:'Showing', search_partners:'partners',
    search_loading:'Loading partners...',
    search_placeholder:'Search by name, country, bio...',
    search_maybe_later:'Maybe later', search_modal_send_hi:'👋 Send Hi!',
    // Messages
    msg_title:'Messages',
    msg_conversations:'Conversations',
    msg_select:'Select a conversation',
    msg_select_sub:'Or find new language partners',
    msg_find_cta:'Find partners →',
  },
  es: {
    dashboard:'Panel', find:'Buscar compañeros', messages:'Mensajes',
    profile:'Mi Perfil', settings:'Ajustes', logout:'Cerrar sesión', upgrade:'Mejorar',
    nav_dashboard:'Panel', nav_find:'Buscar compañeros', nav_messages:'Mensajes',
    nav_profile:'Mi Perfil', nav_settings:'Ajustes', nav_logout:'Cerrar sesión', nav_upgrade:'Mejorar',
    dash_title:'Tu panel',
    dash_streak_label:'Racha de días', dash_streak_start:'¡Empieza a practicar!',
    dash_upgrade_h:'Desbloquea práctica ilimitada',
    dash_upgrade_p:'Mejora a Premium para mensajes ilimitados, vídeo HD y corrección con IA.',
    dash_upgrade_btn:'Mejorar — €9/mes →',
    dash_stat_msgs:'Mensajes enviados', dash_stat_convs:'Conversaciones',
    dash_stat_langs:'Idiomas aprendiendo', dash_stat_members:'Miembros en LingoPair',
    dash_recent_convs:'Conversaciones recientes', dash_view_all:'Ver todas →',
    dash_langs_title:'Idiomas que estás aprendiendo', dash_edit:'Editar →',
    dash_goals_title:'Objetivos de hoy', dash_goals_progress:'0 / 3 hechos',
    dash_goal_1:'Envía un mensaje a un compañero', dash_goal_2:'Encuentra un nuevo compañero',
    dash_goal_3:'Completa tu perfil', dash_daily_xp:'XP diario',
    dash_activity_title:'Actividad reciente',
    dash_people_title:'Personas para conectar', dash_see_all:'Ver todos →',
    search_title:'Buscar compañeros', search_filters:'Filtros',
    search_country:'País', search_any_country:'Cualquier país',
    search_speaks:'Habla', search_any_lang:'Cualquier idioma',
    search_plan:'Plan', search_any_plan:'Cualquier plan',
    search_apply:'Aplicar filtros',
    search_showing:'Mostrando', search_partners:'compañeros',
    search_loading:'Cargando compañeros...',
    search_placeholder:'Buscar por nombre, país, bio...',
    search_maybe_later:'Quizás luego', search_modal_send_hi:'👋 ¡Hola!',
    msg_title:'Mensajes',
    msg_conversations:'Conversaciones',
    msg_select:'Selecciona una conversación',
    msg_select_sub:'O busca nuevos compañeros de idiomas',
    msg_find_cta:'Buscar compañeros →',
  },
  ca: {
    dashboard:'Tauler', find:'Buscar companys', messages:'Missatges',
    profile:'El meu perfil', settings:'Ajustos', logout:'Tancar sessió', upgrade:'Millora',
    nav_dashboard:'Tauler', nav_find:'Buscar companys', nav_messages:'Missatges',
    nav_profile:'El meu perfil', nav_settings:'Ajustos', nav_logout:'Tancar sessió', nav_upgrade:'Millora',
    dash_title:'El teu tauler',
    dash_streak_label:'Dies seguits', dash_streak_start:'Comença a practicar!',
    dash_upgrade_h:'Desbloqueja pràctica il·limitada',
    dash_upgrade_p:'Millora a Premium per missatges il·limitats, vídeo HD i correcció amb IA.',
    dash_upgrade_btn:'Millora — €9/mes →',
    dash_stat_msgs:'Missatges enviats', dash_stat_convs:'Converses',
    dash_stat_langs:'Idiomes aprenent', dash_stat_members:'Membres a LingoPair',
    dash_recent_convs:'Converses recents', dash_view_all:'Veure-les totes →',
    dash_langs_title:"Idiomes que estàs aprenent", dash_edit:'Editar →',
    dash_goals_title:'Objectius d\'avui', dash_goals_progress:'0 / 3 fets',
    dash_goal_1:'Envia un missatge a un company', dash_goal_2:'Troba un nou company',
    dash_goal_3:'Completa el teu perfil', dash_daily_xp:'XP diari',
    dash_activity_title:'Activitat recent',
    dash_people_title:'Persones per connectar', dash_see_all:'Veure tots →',
    search_title:'Buscar companys', search_filters:'Filtres',
    search_country:'País', search_any_country:'Qualsevol país',
    search_speaks:'Parla', search_any_lang:'Qualsevol idioma',
    search_plan:'Pla', search_any_plan:'Qualsevol pla',
    search_apply:'Aplicar filtres',
    search_showing:'Mostrant', search_partners:'companys',
    search_loading:'Carregant companys...',
    search_placeholder:'Cercar per nom, país, bio...',
    search_maybe_later:'Potser més tard', search_modal_send_hi:'👋 Hola!',
    msg_title:'Missatges',
    msg_conversations:'Converses',
    msg_select:'Selecciona una conversa',
    msg_select_sub:'O busca nous companys d\'idiomes',
    msg_find_cta:'Buscar companys →',
  },
  fr: {
    dashboard:'Tableau de bord', find:'Trouver des partenaires', messages:'Messages',
    profile:'Mon Profil', settings:'Paramètres', logout:'Déconnexion', upgrade:'Upgrade',
    nav_dashboard:'Tableau de bord', nav_find:'Trouver des partenaires', nav_messages:'Messages',
    nav_profile:'Mon Profil', nav_settings:'Paramètres', nav_logout:'Déconnexion', nav_upgrade:'Upgrade',
    dash_title:'Votre tableau de bord',
    dash_streak_label:'Jours consécutifs', dash_streak_start:'Commencez à pratiquer!',
    dash_upgrade_h:'Débloquez la pratique illimitée',
    dash_upgrade_p:'Passez à Premium pour des messages illimités, vidéo HD et correction IA.',
    dash_upgrade_btn:'Upgrade — €9/mois →',
    dash_stat_msgs:'Messages envoyés', dash_stat_convs:'Conversations',
    dash_stat_langs:'Langues en cours', dash_stat_members:'Membres sur LingoPair',
    dash_recent_convs:'Conversations récentes', dash_view_all:'Voir tout →',
    dash_langs_title:'Langues que vous apprenez', dash_edit:'Modifier →',
    dash_goals_title:"Objectifs d'aujourd'hui", dash_goals_progress:'0 / 3 faits',
    dash_goal_1:'Envoyer un message', dash_goal_2:'Trouver un partenaire',
    dash_goal_3:'Compléter le profil', dash_daily_xp:'XP du jour',
    dash_activity_title:'Activité récente',
    dash_people_title:'Personnes à connecter', dash_see_all:'Voir tout →',
    search_title:'Trouver des partenaires', search_filters:'Filtres',
    search_country:'Pays', search_any_country:'Tous les pays',
    search_speaks:'Parle', search_any_lang:'Toutes les langues',
    search_plan:'Plan', search_any_plan:'Tous les plans',
    search_apply:'Appliquer',
    search_showing:'Affichage de', search_partners:'partenaires',
    search_loading:'Chargement...',
    search_placeholder:'Rechercher par nom, pays, bio...',
    search_maybe_later:'Peut-être plus tard', search_modal_send_hi:'👋 Salut!',
    msg_title:'Messages',
    msg_conversations:'Conversations',
    msg_select:'Sélectionnez une conversation',
    msg_select_sub:'Ou trouvez de nouveaux partenaires',
    msg_find_cta:'Trouver des partenaires →',
  },
  de: {
    dashboard:'Dashboard', find:'Partner finden', messages:'Nachrichten',
    profile:'Mein Profil', settings:'Einstellungen', logout:'Abmelden', upgrade:'Upgrade',
    nav_dashboard:'Dashboard', nav_find:'Partner finden', nav_messages:'Nachrichten',
    nav_profile:'Mein Profil', nav_settings:'Einstellungen', nav_logout:'Abmelden', nav_upgrade:'Upgrade',
    dash_title:'Ihr Dashboard',
    dash_streak_label:'Tages-Streak', dash_streak_start:'Fangen Sie an zu üben!',
    dash_upgrade_h:'Unbegrenzte Praxis freischalten',
    dash_upgrade_p:'Upgrade für unbegrenzte Nachrichten, HD-Video und KI-Korrektur.',
    dash_upgrade_btn:'Upgrade — €9/Monat →',
    dash_stat_msgs:'Gesendete Nachrichten', dash_stat_convs:'Gespräche',
    dash_stat_langs:'Sprachen lernen', dash_stat_members:'Mitglieder auf LingoPair',
    dash_recent_convs:'Aktuelle Gespräche', dash_view_all:'Alle anzeigen →',
    dash_langs_title:'Sprachen die Sie lernen', dash_edit:'Bearbeiten →',
    dash_goals_title:'Heutige Ziele', dash_goals_progress:'0 / 3 erledigt',
    dash_goal_1:'Nachricht senden', dash_goal_2:'Partner finden',
    dash_goal_3:'Profil vervollständigen', dash_daily_xp:'Tages-XP',
    dash_activity_title:'Letzte Aktivität',
    dash_people_title:'Personen zum Verbinden', dash_see_all:'Alle sehen →',
    search_title:'Partner finden', search_filters:'Filter',
    search_country:'Land', search_any_country:'Alle Länder',
    search_speaks:'Spricht', search_any_lang:'Alle Sprachen',
    search_plan:'Plan', search_any_plan:'Alle Pläne',
    search_apply:'Anwenden',
    search_showing:'Zeige', search_partners:'Partner',
    search_loading:'Lade Partner...', search_placeholder:'Suche nach Name, Land, Bio...',
    search_maybe_later:'Vielleicht später', search_modal_send_hi:'👋 Hallo!',
    msg_title:'Nachrichten', msg_conversations:'Gespräche',
    msg_select:'Gespräch auswählen', msg_select_sub:'Oder Partner finden',
    msg_find_cta:'Partner finden →',
  },
  it: {
    dashboard:'Dashboard', find:'Trova partner', messages:'Messaggi',
    profile:'Il mio profilo', settings:'Impostazioni', logout:'Esci', upgrade:'Upgrade',
    nav_dashboard:'Dashboard', nav_find:'Trova partner', nav_messages:'Messaggi',
    nav_profile:'Il mio profilo', nav_settings:'Impostazioni', nav_logout:'Esci', nav_upgrade:'Upgrade',
    dash_title:'Il tuo pannello', dash_streak_label:'Giorni di fila', dash_streak_start:'Inizia a praticare!',
    dash_upgrade_h:'Sblocca la pratica illimitata', dash_upgrade_p:'Passa a Premium per messaggi illimitati.',
    dash_upgrade_btn:'Upgrade — €9/mese →',
    dash_stat_msgs:'Messaggi inviati', dash_stat_convs:'Conversazioni',
    dash_stat_langs:'Lingue in corso', dash_stat_members:'Membri su LingoPair',
    dash_recent_convs:'Conversazioni recenti', dash_view_all:'Vedi tutto →',
    dash_langs_title:'Lingue che stai imparando', dash_edit:'Modifica →',
    dash_goals_title:'Obiettivi di oggi', dash_goals_progress:'0 / 3 fatti',
    dash_goal_1:'Invia un messaggio', dash_goal_2:'Trova un partner',
    dash_goal_3:'Completa il profilo', dash_daily_xp:'XP giornaliero',
    dash_activity_title:'Attività recente', dash_people_title:'Persone da connettere', dash_see_all:'Vedi tutto →',
    search_title:'Trova partner', search_filters:'Filtri', search_country:'Paese', search_any_country:'Tutti i paesi',
    search_speaks:'Parla', search_any_lang:'Tutte le lingue', search_plan:'Piano', search_any_plan:'Tutti i piani',
    search_apply:'Applica', search_showing:'Mostrando', search_partners:'partner',
    search_loading:'Caricamento...', search_placeholder:'Cerca per nome, paese, bio...',
    search_maybe_later:'Forse dopo', search_modal_send_hi:'👋 Ciao!',
    msg_title:'Messaggi', msg_conversations:'Conversazioni',
    msg_select:'Seleziona una conversazione', msg_select_sub:'O trova nuovi partner', msg_find_cta:'Trova partner →',
  },
  pt: {
    dashboard:'Painel', find:'Encontrar parceiros', messages:'Mensagens',
    profile:'Meu Perfil', settings:'Configurações', logout:'Sair', upgrade:'Upgrade',
    nav_dashboard:'Painel', nav_find:'Encontrar parceiros', nav_messages:'Mensagens',
    nav_profile:'Meu Perfil', nav_settings:'Configurações', nav_logout:'Sair', nav_upgrade:'Upgrade',
    dash_title:'Seu painel', dash_streak_label:'Dias seguidos', dash_streak_start:'Comece a praticar!',
    dash_upgrade_h:'Desbloqueie a prática ilimitada', dash_upgrade_p:'Upgrade para mensagens ilimitadas.',
    dash_upgrade_btn:'Upgrade — €9/mês →',
    dash_stat_msgs:'Mensagens enviadas', dash_stat_convs:'Conversas',
    dash_stat_langs:'Idiomas aprendendo', dash_stat_members:'Membros no LingoPair',
    dash_recent_convs:'Conversas recentes', dash_view_all:'Ver tudo →',
    dash_langs_title:'Idiomas que você está aprendendo', dash_edit:'Editar →',
    dash_goals_title:'Metas de hoje', dash_goals_progress:'0 / 3 feitas',
    dash_goal_1:'Envie uma mensagem', dash_goal_2:'Encontre um parceiro',
    dash_goal_3:'Complete seu perfil', dash_daily_xp:'XP diário',
    dash_activity_title:'Atividade recente', dash_people_title:'Pessoas para conectar', dash_see_all:'Ver todos →',
    search_title:'Encontrar parceiros', search_filters:'Filtros', search_country:'País', search_any_country:'Qualquer país',
    search_speaks:'Fala', search_any_lang:'Qualquer idioma', search_plan:'Plano', search_any_plan:'Qualquer plano',
    search_apply:'Aplicar', search_showing:'Mostrando', search_partners:'parceiros',
    search_loading:'Carregando...', search_placeholder:'Buscar por nome, país, bio...',
    search_maybe_later:'Talvez depois', search_modal_send_hi:'👋 Oi!',
    msg_title:'Mensagens', msg_conversations:'Conversas',
    msg_select:'Selecione uma conversa', msg_select_sub:'Ou encontre novos parceiros', msg_find_cta:'Encontrar parceiros →',
  },
  ru: {
    dashboard:'Главная', find:'Найти партнёров', messages:'Сообщения',
    profile:'Мой профиль', settings:'Настройки', logout:'Выйти', upgrade:'Upgrade',
    nav_dashboard:'Главная', nav_find:'Найти партнёров', nav_messages:'Сообщения',
    nav_profile:'Мой профиль', nav_settings:'Настройки', nav_logout:'Выйти', nav_upgrade:'Upgrade',
    dash_title:'Ваша панель', dash_streak_label:'Дней подряд', dash_streak_start:'Начните практиковаться!',
    dash_upgrade_h:'Разблокируйте безлимитную практику', dash_upgrade_p:'Обновитесь для безлимитных сообщений.',
    dash_upgrade_btn:'Upgrade — €9/мес →',
    dash_stat_msgs:'Отправленные сообщения', dash_stat_convs:'Разговоры',
    dash_stat_langs:'Изучаемые языки', dash_stat_members:'Участников в LingoPair',
    dash_recent_convs:'Последние разговоры', dash_view_all:'Все →',
    dash_langs_title:'Языки которые вы изучаете', dash_edit:'Изменить →',
    dash_goals_title:'Цели на сегодня', dash_goals_progress:'0 / 3 готово',
    dash_goal_1:'Отправить сообщение', dash_goal_2:'Найти партнёра',
    dash_goal_3:'Заполнить профиль', dash_daily_xp:'XP за день',
    dash_activity_title:'Последняя активность', dash_people_title:'Люди для общения', dash_see_all:'Все →',
    search_title:'Найти партнёров', search_filters:'Фильтры', search_country:'Страна', search_any_country:'Любая страна',
    search_speaks:'Говорит', search_any_lang:'Любой язык', search_plan:'План', search_any_plan:'Любой план',
    search_apply:'Применить', search_showing:'Показано', search_partners:'партнёров',
    search_loading:'Загрузка...', search_placeholder:'Поиск по имени, стране, bio...',
    search_maybe_later:'Может позже', search_modal_send_hi:'👋 Привет!',
    msg_title:'Сообщения', msg_conversations:'Разговоры',
    msg_select:'Выберите разговор', msg_select_sub:'Или найдите новых партнёров', msg_find_cta:'Найти партнёров →',
  },
  zh: {
    dashboard:'仪表板', find:'寻找伙伴', messages:'消息',
    profile:'我的资料', settings:'设置', logout:'退出', upgrade:'升级',
    nav_dashboard:'仪表板', nav_find:'寻找伙伴', nav_messages:'消息',
    nav_profile:'我的资料', nav_settings:'设置', nav_logout:'退出', nav_upgrade:'升级',
    dash_title:'您的仪表板', dash_streak_label:'连续天数', dash_streak_start:'开始练习！',
    dash_upgrade_h:'解锁无限练习', dash_upgrade_p:'升级获得无限消息。',
    dash_upgrade_btn:'升级 — €9/月 →',
    dash_stat_msgs:'发送的消息', dash_stat_convs:'对话',
    dash_stat_langs:'正在学习的语言', dash_stat_members:'LingoPair成员',
    dash_recent_convs:'最近对话', dash_view_all:'查看全部 →',
    dash_langs_title:'您正在学习的语言', dash_edit:'编辑 →',
    dash_goals_title:'今日目标', dash_goals_progress:'0 / 3 完成',
    dash_goal_1:'给伙伴发消息', dash_goal_2:'找新伙伴',
    dash_goal_3:'完善资料', dash_daily_xp:'每日XP',
    dash_activity_title:'最近活动', dash_people_title:'可以联系的人', dash_see_all:'查看全部 →',
    search_title:'寻找伙伴', search_filters:'筛选', search_country:'国家', search_any_country:'任何国家',
    search_speaks:'说', search_any_lang:'任何语言', search_plan:'计划', search_any_plan:'任何计划',
    search_apply:'应用', search_showing:'显示', search_partners:'个伙伴',
    search_loading:'加载中...', search_placeholder:'按姓名、国家、简介搜索...',
    search_maybe_later:'也许以后', search_modal_send_hi:'👋 你好！',
    msg_title:'消息', msg_conversations:'对话',
    msg_select:'选择对话', msg_select_sub:'或寻找新伙伴', msg_find_cta:'寻找伙伴 →',
  },
  ja: {
    dashboard:'ダッシュボード', find:'パートナーを探す', messages:'メッセージ',
    profile:'プロフィール', settings:'設定', logout:'サインアウト', upgrade:'アップグレード',
    nav_dashboard:'ダッシュボード', nav_find:'パートナーを探す', nav_messages:'メッセージ',
    nav_profile:'プロフィール', nav_settings:'設定', nav_logout:'サインアウト', nav_upgrade:'アップグレード',
    dash_title:'ダッシュボード', dash_streak_label:'連続日数', dash_streak_start:'練習を始めましょう！',
    dash_upgrade_h:'無制限の練習を解放', dash_upgrade_p:'プレミアムにアップグレード。',
    dash_upgrade_btn:'アップグレード — €9/月 →',
    dash_stat_msgs:'送信メッセージ', dash_stat_convs:'会話',
    dash_stat_langs:'学習中の言語', dash_stat_members:'LingoPairのメンバー',
    dash_recent_convs:'最近の会話', dash_view_all:'全て見る →',
    dash_langs_title:'学習中の言語', dash_edit:'編集 →',
    dash_goals_title:'今日の目標', dash_goals_progress:'0 / 3 完了',
    dash_goal_1:'パートナーにメッセージを送る', dash_goal_2:'新しいパートナーを探す',
    dash_goal_3:'プロフィールを完成させる', dash_daily_xp:'デイリーXP',
    dash_activity_title:'最近のアクティビティ', dash_people_title:'つながる人', dash_see_all:'全て見る →',
    search_title:'パートナーを探す', search_filters:'フィルター', search_country:'国', search_any_country:'全ての国',
    search_speaks:'話す', search_any_lang:'全ての言語', search_plan:'プラン', search_any_plan:'全てのプラン',
    search_apply:'適用', search_showing:'表示中', search_partners:'人のパートナー',
    search_loading:'読み込み中...', search_placeholder:'名前、国、プロフィールで検索...',
    search_maybe_later:'また今度', search_modal_send_hi:'👋 こんにちは！',
    msg_title:'メッセージ', msg_conversations:'会話',
    msg_select:'会話を選択', msg_select_sub:'または新しいパートナーを探す', msg_find_cta:'パートナーを探す →',
  },
  ar: {
    dashboard:'لوحة التحكم', find:'إيجاد شركاء', messages:'الرسائل',
    profile:'ملفي', settings:'الإعدادات', logout:'خروج', upgrade:'ترقية',
    nav_dashboard:'لوحة التحكم', nav_find:'إيجاد شركاء', nav_messages:'الرسائل',
    nav_profile:'ملفي', nav_settings:'الإعدادات', nav_logout:'خروج', nav_upgrade:'ترقية',
    dash_title:'لوحة التحكم', dash_streak_label:'أيام متتالية', dash_streak_start:'ابدأ التدريب!',
    dash_upgrade_h:'افتح التدريب غير المحدود', dash_upgrade_p:'قم بالترقية للحصول على رسائل غير محدودة.',
    dash_upgrade_btn:'ترقية — €9/شهر →',
    dash_stat_msgs:'الرسائل المرسلة', dash_stat_convs:'المحادثات',
    dash_stat_langs:'اللغات قيد التعلم', dash_stat_members:'أعضاء LingoPair',
    dash_recent_convs:'المحادثات الأخيرة', dash_view_all:'عرض الكل →',
    dash_langs_title:'اللغات التي تتعلمها', dash_edit:'تعديل →',
    dash_goals_title:'أهداف اليوم', dash_goals_progress:'0 / 3 مكتمل',
    dash_goal_1:'أرسل رسالة لشريك', dash_goal_2:'ابحث عن شريك',
    dash_goal_3:'أكمل ملفك', dash_daily_xp:'XP اليومي',
    dash_activity_title:'النشاط الأخير', dash_people_title:'أشخاص للتواصل', dash_see_all:'عرض الكل →',
    search_title:'إيجاد شركاء', search_filters:'فلاتر', search_country:'البلد', search_any_country:'أي بلد',
    search_speaks:'يتحدث', search_any_lang:'أي لغة', search_plan:'الخطة', search_any_plan:'أي خطة',
    search_apply:'تطبيق', search_showing:'عرض', search_partners:'شركاء',
    search_loading:'جارٍ التحميل...', search_placeholder:'البحث بالاسم أو البلد أو السيرة...',
    search_maybe_later:'ربما لاحقاً', search_modal_send_hi:'👋 مرحباً!',
    msg_title:'الرسائل', msg_conversations:'المحادثات',
    msg_select:'اختر محادثة', msg_select_sub:'أو ابحث عن شركاء جدد', msg_find_cta:'إيجاد شركاء →',
  },
  id: {
    dashboard:'Dasbor', find:'Cari mitra', messages:'Pesan',
    profile:'Profil Saya', settings:'Pengaturan', logout:'Keluar', upgrade:'Upgrade',
    nav_dashboard:'Dasbor', nav_find:'Cari mitra', nav_messages:'Pesan',
    nav_profile:'Profil Saya', nav_settings:'Pengaturan', nav_logout:'Keluar', nav_upgrade:'Upgrade',
    dash_title:'Dasbor Anda', dash_streak_label:'Hari berturut-turut', dash_streak_start:'Mulai berlatih!',
    dash_upgrade_h:'Buka latihan tak terbatas', dash_upgrade_p:'Upgrade untuk pesan tak terbatas.',
    dash_upgrade_btn:'Upgrade — €9/bln →',
    dash_stat_msgs:'Pesan terkirim', dash_stat_convs:'Percakapan',
    dash_stat_langs:'Bahasa yang dipelajari', dash_stat_members:'Anggota di LingoPair',
    dash_recent_convs:'Percakapan terbaru', dash_view_all:'Lihat semua →',
    dash_langs_title:'Bahasa yang Anda pelajari', dash_edit:'Edit →',
    dash_goals_title:'Target hari ini', dash_goals_progress:'0 / 3 selesai',
    dash_goal_1:'Kirim pesan ke mitra', dash_goal_2:'Temukan mitra baru',
    dash_goal_3:'Lengkapi profil', dash_daily_xp:'XP harian',
    dash_activity_title:'Aktivitas terbaru', dash_people_title:'Orang untuk dihubungi', dash_see_all:'Lihat semua →',
    search_title:'Cari mitra', search_filters:'Filter', search_country:'Negara', search_any_country:'Semua negara',
    search_speaks:'Berbicara', search_any_lang:'Semua bahasa', search_plan:'Paket', search_any_plan:'Semua paket',
    search_apply:'Terapkan', search_showing:'Menampilkan', search_partners:'mitra',
    search_loading:'Memuat...', search_placeholder:'Cari berdasarkan nama, negara, bio...',
    search_maybe_later:'Mungkin nanti', search_modal_send_hi:'👋 Hai!',
    msg_title:'Pesan', msg_conversations:'Percakapan',
    msg_select:'Pilih percakapan', msg_select_sub:'Atau temukan mitra baru', msg_find_cta:'Cari mitra →',
  },
};

// ── API de traducción ─────────────────────────────────────────────────────
window.LP.t = function (key) {
  return LP_I18N[window.LP.lang]?.[key] || LP_I18N['en']?.[key] || key;
};

window.LP.addStrings = function (dict) {
  Object.keys(dict).forEach(lang => {
    LP_I18N[lang] = Object.assign(LP_I18N[lang] || {}, dict[lang]);
  });
};

// ── Selector de idioma ────────────────────────────────────────────────────
window.LP.setLang = function (l) {
  window.LP.lang = l;
  localStorage.setItem('lp_lang', l);
  const btn = document.getElementById('lang-btn');
  if (btn) btn.textContent = LP_LANG_FLAGS[l] || '🌐';
  document.getElementById('lang-dropdown')?.classList.remove('open');
  _applyAllTranslations();
  document.dispatchEvent(new CustomEvent('lp:langchange', { detail: l }));
};

window.setLang            = window.LP.setLang;
window.toggleLangDropdown = function () {
  document.getElementById('lang-dropdown')?.classList.toggle('open');
};

document.addEventListener('click', function (e) {
  if (!e.target.closest('.lang-selector'))
    document.getElementById('lang-dropdown')?.classList.remove('open');
});

function _applyAllTranslations() {
  const l = window.LP.lang;

  // data-i18n → textContent, preservando hijos no-texto (ej. .nav-badge)
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const text = window.LP.t(el.getAttribute('data-i18n'));
    Array.from(el.childNodes)
      .filter(n => n.nodeType === Node.TEXT_NODE)
      .forEach(n => el.removeChild(n));
    el.insertBefore(document.createTextNode(text), el.firstChild);
  });

  // data-i18n-title → texto del topbar-title u otro elemento de solo texto
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const text = window.LP.t(el.getAttribute('data-i18n-title'));
    if (text) el.textContent = text;
  });

  // data-i18n-placeholder → placeholder de inputs/textareas
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const text = window.LP.t(el.getAttribute('data-i18n-placeholder'));
    if (text) el.placeholder = text;
  });

  document.documentElement.lang = l;
  document.documentElement.dir  = l === 'ar' ? 'rtl' : 'ltr';
}

// ── Sidebar — perfil de usuario ───────────────────────────────────────────
window.LP.renderSidebarUser = function (profile, email) {
  const displayName = profile?.first_name || profile?.username
    || (email ? email.split('@')[0] : 'User');
  const plan = (profile?.plan || 'free').trim().toLowerCase();

  const nameEl        = document.getElementById('sidebar-name');
  const planEl        = document.getElementById('sidebar-plan');
  const sidebarAvatar = document.getElementById('sidebar-avatar');
  const topbarAvatar  = document.getElementById('topbar-avatar');

  if (nameEl) nameEl.textContent = displayName;
  if (planEl) planEl.textContent =
    plan === 'premium' ? '⭐ Premium' :
    plan === 'teacher' ? '🎓 Teacher' : 'Free plan';

  function setAvatar(el, photoUrl, emoji) {
    if (!el) return;
    if (photoUrl) {
      el.innerHTML = `<img src="${photoUrl}" alt="avatar" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">`;
    } else {
      el.textContent = emoji || '🧑';
    }
  }

  setAvatar(sidebarAvatar, profile?.photo_url, profile?.avatar_emoji);
  setAvatar(topbarAvatar,  profile?.photo_url, profile?.avatar_emoji);

  window.LP.currentProfile = profile;
  window.LP.currentPlan    = plan;
};

// ── Badge de mensajes no leídos ───────────────────────────────────────────
window.LP.updateUnreadBadge = async function (userId) {
  const badge = document.getElementById('msg-badge');
  if (!badge || !userId) return;
  try {
    const { data: convs } = await window.supabaseClient
      .from('conversations').select('id')
      .or(`user_a.eq.${userId},user_b.eq.${userId}`);
    if (!convs?.length) { _setBadge(badge, 0); return; }

    const { data: msgs } = await window.supabaseClient
      .from('messages')
      .select('conversation_id, sender_id, created_at')
      .in('conversation_id', convs.map(c => c.id))
      .order('created_at', { ascending: false });

    const latest = {};
    for (const m of (msgs || []))
      if (!latest[m.conversation_id]) latest[m.conversation_id] = m;

    _setBadge(badge, Object.values(latest).filter(m => m.sender_id !== userId).length);
  } catch (e) { console.warn('[LP] updateUnreadBadge:', e); }
};

function _setBadge(badge, count) {
  badge.textContent   = count > 0 ? count : '';
  badge.style.display = count > 0 ? 'inline-block' : 'none';
  badge.classList.toggle('visible', count > 0);
}

// ── Mobile sidebar ────────────────────────────────────────────────────────
window.LP.initMobileSidebar = function () {
  const sidebar   = document.querySelector('.sidebar');
  const overlay   = document.querySelector('.sidebar-overlay');
  const hamburger = document.querySelector('.hamburger');
  if (!sidebar) return;

  const open  = () => { sidebar.classList.add('open');    overlay?.classList.add('open');    document.body.style.overflow = 'hidden'; };
  const close = () => { sidebar.classList.remove('open'); overlay?.classList.remove('open'); document.body.style.overflow = '';       };

  hamburger?.addEventListener('click', open);
  overlay?.addEventListener('click', close);
  document.querySelectorAll('.nav-item').forEach(i =>
    i.addEventListener('click', () => { if (window.innerWidth <= 900) close(); })
  );
};

// ── Utilidades globales ───────────────────────────────────────────────────
window.LP.escapeHtml = function (str) {
  return String(str ?? '')
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;').replace(/'/g,'&#039;');
};

window.LP.timeAgo = function (dateStr) {
  const diff = Math.floor((Date.now() - new Date(dateStr)) / 1000);
  if (diff < 60)    return 'just now';
  if (diff < 3600)  return Math.floor(diff / 60)    + 'm ago';
  if (diff < 86400) return Math.floor(diff / 3600)  + 'h ago';
  return                    Math.floor(diff / 86400) + 'd ago';
};

window.LP.parseLangs = function (native_lang) {
  try { return native_lang ? JSON.parse(native_lang) : []; }
  catch (e) { return []; }
};

// ── Init al cargar el DOM ─────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function () {
  const btn = document.getElementById('lang-btn');
  if (btn) btn.textContent = LP_LANG_FLAGS[window.LP.lang] || '🌐';
  _applyAllTranslations();
  window.LP.initMobileSidebar();
});

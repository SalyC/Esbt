import type { Problem, Training, Method, Rule, Exercise } from './types'

export const problems: Problem[] = [
  { code: 'P001', description: 'Низкая мотивация', symptoms: ['апатия', 'снижение KPI'], recommendedCategories: ['мотивация', 'лидерство'], criticality: 8 },
  { code: 'P002', description: 'Внутренние конфликты', symptoms: ['ссоры', 'снижение коммуникации'], recommendedCategories: ['командообразование', 'коммуникации', 'конфликтология'], criticality: 9 },
  { code: 'P003', description: 'Низкая вовлечённость', symptoms: ['отсутствие инициативы', 'текучка'], recommendedCategories: ['лидерство', 'коммуникации', 'мотивация'], criticality: 7 },
  { code: 'P004', description: 'Проблемы с продажами', symptoms: ['падение выручки', 'низкая конверсия'], recommendedCategories: ['продажи', 'переговоры'], criticality: 9 },
  { code: 'P005', description: 'Высокая текучка', symptoms: ['увольнения'], recommendedCategories: ['управление', 'лидерство', 'мотивация'], criticality: 8 },
  { code: 'P006', description: 'Низкая скорость разработки', symptoms: ['срыв сроков'], recommendedCategories: ['agile', 'управление'], criticality: 8 },
  { code: 'P007', description: 'Плохая коммуникация', symptoms: ['недопонимание'], recommendedCategories: ['коммуникации', 'командообразование'], criticality: 7 },
  { code: 'P008', description: 'Нехватка лидерства', symptoms: ['отсутствие направления'], recommendedCategories: ['лидерство'], criticality: 8 },
  { code: 'P009', description: 'Сопротивление изменениям', symptoms: ['консерватизм', 'стресс'], recommendedCategories: ['стратегия', 'адаптивность'], criticality: 7 },
  { code: 'P010', description: 'Неэффективные совещания', symptoms: ['затянутые встречи'], recommendedCategories: ['управление', 'коммуникации'], criticality: 5 },
  { code: 'P011', description: 'Низкая клиентоориентированность', symptoms: ['жалобы клиентов'], recommendedCategories: ['клиентоориентированность', 'продажи'], criticality: 8 },
  { code: 'P012', description: 'Отсутствие стратегического видения', symptoms: ['нет целей'], recommendedCategories: ['стратегия'], criticality: 9 },
  { code: 'P013', description: 'Эмоциональное выгорание', symptoms: ['усталость', 'апатия'], recommendedCategories: ['адаптивность', 'эмоциональный интеллект'], criticality: 9 },
  { code: 'P014', description: 'Слабая генерация идей', symptoms: ['стагнация'], recommendedCategories: ['инновации', 'креативность'], criticality: 6 },
  { code: 'P015', description: 'Неэффективные переговоры', symptoms: ['проигрыш тендеров'], recommendedCategories: ['переговоры', 'продажи'], criticality: 8 },
  { code: 'P016', description: 'Плохая обратная связь', symptoms: ['недопонимание KPI'], recommendedCategories: ['коммуникации', 'лидерство'], criticality: 6 },
  { code: 'P017', description: 'Хаос в управлении проектами', symptoms: ['срыв планов'], recommendedCategories: ['управление', 'agile'], criticality: 8 },
  { code: 'P018', description: 'Неубедительные презентации', symptoms: ['незаинтересованность аудитории'], recommendedCategories: ['презентации', 'коммуникации'], criticality: 5 },
  { code: 'P019', description: 'Плохая работа с возражениями', symptoms: ['потеря клиентов'], recommendedCategories: ['продажи', 'клиентоориентированность'], criticality: 7 },
  { code: 'P020', description: 'Низкая адаптивность к изменениям', symptoms: ['стресс команды'], recommendedCategories: ['адаптивность', 'лидерство'], criticality: 8 },
]

export const trainings: Training[] = [
  // Командообразование
  { title: 'Team Building Pro (офлайн)', category: 'командообразование', duration: 8, cost: 80, targetAudience: 'команда', format: ['offline'], competencies: ['доверие', 'сплочение'], requirements: '' },
  { title: 'Онлайн-тимбилдинг', category: 'командообразование', duration: 4, cost: 40, targetAudience: 'команда', format: ['online'], competencies: ['коммуникации', 'удалённая работа'], requirements: '' },
  { title: 'Квест сплочения', category: 'командообразование', duration: 6, cost: 60, targetAudience: 'смешанная', format: ['offline'], competencies: ['решение проблем', 'взаимодействие'], requirements: 'помещение' },
  { title: 'Верёвочный курс', category: 'командообразование', duration: 8, cost: 90, targetAudience: 'команда', format: ['offline'], competencies: ['доверие', 'поддержка'], requirements: 'открытое пространство' },
  // Лидерство
  { title: 'Лидерство в масштабе', category: 'лидерство', duration: 16, cost: 120, targetAudience: 'руководители', format: ['offline', 'hybrid'], competencies: ['стратегическое мышление', 'влияние'], requirements: '' },
  { title: 'Эмоциональное лидерство', category: 'лидерство', duration: 8, cost: 80, targetAudience: 'руководители', format: ['offline', 'online'], competencies: ['эмоциональный интеллект', 'эмпатия'], requirements: '' },
  { title: 'Ситуационное руководство', category: 'лидерство', duration: 12, cost: 100, targetAudience: 'менеджеры среднего звена', format: ['offline'], competencies: ['гибкость стилей', 'оценка сотрудников'], requirements: '' },
  { title: 'Лидер как коуч', category: 'лидерство', duration: 8, cost: 90, targetAudience: 'руководители', format: ['online', 'hybrid'], competencies: ['коучинг', 'развитие других'], requirements: '' },
  // Agile
  { title: 'Agile-трансформация', category: 'agile', duration: 16, cost: 150, targetAudience: 'IT команда', format: ['offline', 'online'], competencies: ['Scrum', 'Kanban'], requirements: 'Опыт в IT' },
  { title: 'Scrum Master Advanced', category: 'agile', duration: 24, cost: 200, targetAudience: 'IT специалисты', format: ['offline'], competencies: ['фасилитация', 'эффективность команды'], requirements: 'Базовый Scrum' },
  { title: 'Agile для не IT', category: 'agile', duration: 8, cost: 70, targetAudience: 'смешанная', format: ['offline', 'online'], competencies: ['гибкие подходы', 'адаптация'], requirements: '' },
  { title: 'Управление продуктом по Agile', category: 'agile', duration: 12, cost: 130, targetAudience: 'менеджеры продуктов', format: ['hybrid'], competencies: ['backlog', 'приоритеты'], requirements: '' },
  // Продажи
  { title: 'Мастерство продаж', category: 'продажи', duration: 12, cost: 90, targetAudience: 'отдел продаж', format: ['offline', 'online'], competencies: ['переговоры', 'закрытие сделок'], requirements: '' },
  { title: 'Холодные продажи', category: 'продажи', duration: 8, cost: 75, targetAudience: 'менеджеры по продажам', format: ['offline'], competencies: ['телефонные переговоры', 'уверенность'], requirements: '' },
  { title: 'Продажи в B2B', category: 'продажи', duration: 16, cost: 140, targetAudience: 'руководители продаж', format: ['offline'], competencies: ['стратегия продаж', 'ключевые клиенты'], requirements: '' },
  { title: 'Переговоры о цене', category: 'продажи', duration: 4, cost: 50, targetAudience: 'опытные продавцы', format: ['online'], competencies: ['аргументация', 'работа с возражениями'], requirements: '' },
  // Коммуникации
  { title: 'Эффективные коммуникации', category: 'коммуникации', duration: 8, cost: 70, targetAudience: 'все сотрудники', format: ['offline', 'online'], competencies: ['активное слушание', 'обратная связь'], requirements: '' },
  { title: 'Кросс-функциональное общение', category: 'коммуникации', duration: 6, cost: 65, targetAudience: 'смешанная', format: ['offline'], competencies: ['межотделовое взаимодействие', 'конфликты'], requirements: '' },
  { title: 'Мастерство публичных выступлений', category: 'коммуникации', duration: 12, cost: 110, targetAudience: 'руководители', format: ['offline', 'hybrid'], competencies: ['риторика', 'презентации'], requirements: 'проектор' },
  { title: 'Письменная деловая коммуникация', category: 'коммуникации', duration: 4, cost: 40, targetAudience: 'все сотрудники', format: ['online'], competencies: ['email', 'отчёты'], requirements: '' },
  // Стратегия
  { title: 'Стратегическое мышление', category: 'стратегия', duration: 16, cost: 150, targetAudience: 'топ-менеджмент', format: ['offline'], competencies: ['SWOT', 'стратегическое планирование'], requirements: '' },
  { title: 'Бизнес-планирование', category: 'стратегия', duration: 12, cost: 120, targetAudience: 'руководители', format: ['offline', 'online'], competencies: ['бизнес-модели', 'KPI'], requirements: '' },
  { title: 'Управление изменениями', category: 'стратегия', duration: 8, cost: 100, targetAudience: 'менеджеры среднего звена', format: ['offline', 'hybrid'], competencies: ['внедрение изменений', 'коммуникации'], requirements: '' },
  // Управление
  { title: 'Тайм-менеджмент 2.0', category: 'управление', duration: 4, cost: 45, targetAudience: 'все сотрудники', format: ['online', 'hybrid'], competencies: ['приоритеты', 'планирование'], requirements: '' },
  { title: 'Управление проектами', category: 'управление', duration: 16, cost: 130, targetAudience: 'менеджеры проектов', format: ['offline'], competencies: ['PMBOK', 'Agile'], requirements: '' },
  { title: 'Основы менеджмента', category: 'управление', duration: 12, cost: 90, targetAudience: 'линейные менеджеры', format: ['offline'], competencies: ['контроль', 'делегирование'], requirements: '' },
  { title: 'Эффективные совещания', category: 'управление', duration: 4, cost: 40, targetAudience: 'руководители', format: ['online', 'hybrid'], competencies: ['фасилитация', 'регламент'], requirements: '' },
  // Адаптивность
  { title: 'Адаптивность и стрессоустойчивость', category: 'адаптивность', duration: 8, cost: 80, targetAudience: 'все сотрудники', format: ['offline', 'online'], competencies: ['управление стрессом', 'гибкость'], requirements: '' },
  { title: 'Resilience: как восстанавливаться', category: 'адаптивность', duration: 6, cost: 70, targetAudience: 'руководители', format: ['hybrid'], competencies: ['эмоциональный баланс', 'ресурсность'], requirements: '' },
  // Мотивация
  { title: 'Мотивация команды', category: 'мотивация', duration: 4, cost: 50, targetAudience: 'менеджеры', format: ['online', 'offline'], competencies: ['нематериальная мотивация', 'обратная связь'], requirements: '' },
  { title: 'Вовлечённость сотрудников', category: 'мотивация', duration: 8, cost: 80, targetAudience: 'HR, руководители', format: ['offline'], competencies: ['опросы', 'программы признания'], requirements: '' },
  // Переговоры
  { title: 'Навыки переговоров', category: 'переговоры', duration: 12, cost: 100, targetAudience: 'менеджеры по продажам, закупкам', format: ['offline', 'online'], competencies: ['стратегии переговоров', 'манипуляции'], requirements: '' },
  { title: 'Жёсткие переговоры', category: 'переговоры', duration: 8, cost: 90, targetAudience: 'руководители', format: ['offline'], competencies: ['конфликтные ситуации', 'давление'], requirements: '' },
  // Клиентоориентированность
  { title: 'Клиентоориентированность', category: 'клиентоориентированность', duration: 8, cost: 70, targetAudience: 'все сотрудники', format: ['online', 'hybrid'], competencies: ['стандарты сервиса', 'эмпатия'], requirements: '' },
  { title: 'Работа с претензиями', category: 'клиентоориентированность', duration: 4, cost: 50, targetAudience: 'отдел поддержки', format: ['online'], competencies: ['решение конфликтов', 'лояльность'], requirements: '' },
  // Инновации
  { title: 'ТРИЗ и креативное мышление', category: 'инновации', duration: 8, cost: 90, targetAudience: 'инженеры, разработчики', format: ['offline'], competencies: ['творчество', 'решение задач'], requirements: '' },
  { title: 'Дизайн-мышление', category: 'инновации', duration: 12, cost: 110, targetAudience: 'смешанная', format: ['offline', 'hybrid'], competencies: ['прототипирование', 'эмпатия'], requirements: '' },
  // Эмоциональный интеллект
  { title: 'Эмоциональный интеллект', category: 'эмоциональный интеллект', duration: 8, cost: 80, targetAudience: 'все сотрудники', format: ['offline', 'online'], competencies: ['самоосознанность', 'эмпатия'], requirements: '' },
  { title: 'Управление конфликтами', category: 'конфликтология', duration: 8, cost: 85, targetAudience: 'руководители', format: ['offline', 'hybrid'], competencies: ['медиация', 'переговоры'], requirements: '' },
  // Управление (дополнительные)
  { title: 'Наставничество', category: 'управление', duration: 8, cost: 70, targetAudience: 'опытные сотрудники', format: ['offline'], competencies: ['передача знаний', 'обратная связь'], requirements: '' },
  { title: 'Делегирование и контроль', category: 'управление', duration: 4, cost: 50, targetAudience: 'менеджеры', format: ['online', 'hybrid'], competencies: ['распределение задач', 'отчётность'], requirements: '' },
  // Продажи (доп)
  { title: 'Продажи на выставках', category: 'продажи', duration: 4, cost: 60, targetAudience: 'менеджеры по продажам', format: ['offline'], competencies: ['стендовая работа', 'сбор контактов'], requirements: '' },
  // Коммуникации (доп)
  { title: 'Цифровой этикет', category: 'коммуникации', duration: 4, cost: 40, targetAudience: 'все сотрудники', format: ['online'], competencies: ['мессенджеры', 'письма'], requirements: '' },
  // Стратегия (доп)
  { title: 'Безопасность для руководителей', category: 'стратегия', duration: 8, cost: 120, targetAudience: 'топ-менеджмент', format: ['offline'], competencies: ['управление рисками', 'кризис'], requirements: '' },
  // Agile (доп)
  { title: 'Agile Retrospective', category: 'agile', duration: 4, cost: 50, targetAudience: 'IT команда', format: ['online'], competencies: ['ретро', 'улучшения'], requirements: '' },
  { title: 'Владелец продукта', category: 'agile', duration: 8, cost: 110, targetAudience: 'менеджеры продуктов', format: ['offline', 'hybrid'], competencies: ['стратегия продукта', 'backlog'], requirements: '' },
  // Презентации
  { title: 'Эффективная презентация', category: 'презентации', duration: 8, cost: 90, targetAudience: 'все сотрудники', format: ['offline', 'online'], competencies: ['PowerPoint', 'выступления'], requirements: 'ноутбук' },
  { title: 'Питчинг стартапа', category: 'презентации', duration: 4, cost: 70, targetAudience: 'основатели, менеджеры', format: ['offline'], competencies: ['сторителлинг', 'инвесторы'], requirements: '' },
]

export const methods: Method[] = [
  { name: 'Верёвочный курс', type: 'активность', usedInTrainings: ['Team Building Pro (офлайн)'], effectiveForProblems: ['P002'], avgTime: 120 },
  { name: 'Ролевая игра «Конфликт»', type: 'ролевая игра', usedInTrainings: ['Team Building Pro (офлайн)'], effectiveForProblems: ['P002'], avgTime: 60 },
  { name: 'Мастермайнд-сессия', type: 'групповое обсуждение', usedInTrainings: ['Лидерство в масштабе'], effectiveForProblems: ['P001', 'P003'], avgTime: 90 },
  { name: 'Мини-лекция + кейсы', type: 'мини-лекция', usedInTrainings: ['Онлайн-тимбилдинг', 'Мастерство продаж'], effectiveForProblems: ['P007'], avgTime: 45 },
  { name: 'Мозговой штурм', type: 'групповое обсуждение', usedInTrainings: ['Инновации', 'Дизайн-мышление'], effectiveForProblems: ['P014'], avgTime: 60 },
  { name: 'Ролевая игра «Продажи»', type: 'ролевая игра', usedInTrainings: ['Мастерство продаж', 'Холодные продажи'], effectiveForProblems: ['P004'], avgTime: 90 },
  { name: 'Анализ кейсов', type: 'кейс-метод', usedInTrainings: ['Лидерство в масштабе', 'Управление проектами'], effectiveForProblems: ['P012', 'P017'], avgTime: 75 },
  { name: 'Дебаты', type: 'ролевая игра', usedInTrainings: ['Дебаты топ-менеджеров', 'Мастерство публичных выступлений'], effectiveForProblems: ['P008'], avgTime: 60 },
  { name: 'Тайм-менеджмент практикум', type: 'тренинг', usedInTrainings: ['Тайм-менеджмент 2.0'], effectiveForProblems: ['P010'], avgTime: 120 },
  { name: 'Стресс-тест', type: 'тестирование', usedInTrainings: ['Адаптивность и стрессоустойчивость'], effectiveForProblems: ['P013'], avgTime: 30 },
  { name: 'Коучинговые диалоги', type: 'коучинг', usedInTrainings: ['Лидер как коуч'], effectiveForProblems: ['P003'], avgTime: 60 },
  { name: 'Ассессмент-центр', type: 'оценка', usedInTrainings: ['Ситуационное руководство'], effectiveForProblems: ['P005'], avgTime: 240 },
  { name: 'Имитационная игра', type: 'деловая игра', usedInTrainings: ['Продажи в B2B'], effectiveForProblems: ['P004'], avgTime: 180 },
  { name: 'Обратная связь 360', type: 'анкетирование', usedInTrainings: ['Эмоциональное лидерство', 'Эмоциональный интеллект'], effectiveForProblems: ['P016'], avgTime: 90 },
  { name: 'Метод «6 шляп»', type: 'групповое обсуждение', usedInTrainings: ['Креативное мышление'], effectiveForProblems: ['P014'], avgTime: 90 },
  { name: 'Agile-игры', type: 'деловая игра', usedInTrainings: ['Agile-трансформация'], effectiveForProblems: ['P006'], avgTime: 120 },
  { name: 'Питч-сессия', type: 'презентация', usedInTrainings: ['Питчинг стартапа', 'Эффективная презентация'], effectiveForProblems: ['P018'], avgTime: 30 },
  { name: 'Клиентские кейсы', type: 'кейс-метод', usedInTrainings: ['Клиентоориентированность', 'Работа с претензиями'], effectiveForProblems: ['P011'], avgTime: 60 },
  { name: 'Стратегическая сессия', type: 'модерация', usedInTrainings: ['Стратегическое мышление', 'Бизнес-планирование'], effectiveForProblems: ['P012'], avgTime: 240 },
  { name: 'Тренинг переговоров', type: 'ролевая игра', usedInTrainings: ['Навыки переговоров', 'Жёсткие переговоры'], effectiveForProblems: ['P015'], avgTime: 120 },
  { name: 'Упражнение «Конфликтный треугольник»', type: 'деловая игра', usedInTrainings: ['Управление конфликтами'], effectiveForProblems: ['P002', 'P020'], avgTime: 90 },
  { name: 'Медитация и релаксация', type: 'практика', usedInTrainings: ['Resilience'], effectiveForProblems: ['P013'], avgTime: 30 },
  { name: 'Работа с возражениями', type: 'тренинг', usedInTrainings: ['Переговоры о цене', 'Мастерство продаж'], effectiveForProblems: ['P019'], avgTime: 60 },
  { name: 'Совещание по правилам', type: 'фасилитация', usedInTrainings: ['Эффективные совещания'], effectiveForProblems: ['P010'], avgTime: 45 },
  { name: 'Матрица Эйзенхауэра', type: 'практикум', usedInTrainings: ['Тайм-менеджмент 2.0'], effectiveForProblems: ['P010'], avgTime: 30 },
  { name: 'Игра «Башня»', type: 'деловая игра', usedInTrainings: ['Квест сплочения', 'Верёвочный курс'], effectiveForProblems: ['P002'], avgTime: 90 },
  { name: 'Onboarding-тренинг', type: 'семинар', usedInTrainings: ['Основы менеджмента'], effectiveForProblems: ['P005'], avgTime: 120 },
  { name: 'Digital-детокс', type: 'практика', usedInTrainings: ['Цифровой этикет'], effectiveForProblems: ['P007'], avgTime: 30 },
  { name: 'Форсайт-сессия', type: 'модерация', usedInTrainings: ['Стратегическое мышление'], effectiveForProblems: ['P012'], avgTime: 180 },
  { name: 'Ретроспектива', type: 'фасилитация', usedInTrainings: ['Agile Retrospective'], effectiveForProblems: ['P006'], avgTime: 90 },
  { name: 'Оценка 180/360', type: 'анкетирование', usedInTrainings: ['Наставничество', 'Лидерство в масштабе'], effectiveForProblems: ['P016'], avgTime: 120 },
  { name: 'Разбор полётов', type: 'кейс-метод', usedInTrainings: ['Управление проектами'], effectiveForProblems: ['P017'], avgTime: 60 },
  { name: 'Индивидуальный коучинг', type: 'коучинг', usedInTrainings: ['Лидер как коуч', 'Эмоциональный интеллект'], effectiveForProblems: ['P008'], avgTime: 60 },
  { name: 'Групповая дискуссия', type: 'групповое обсуждение', usedInTrainings: ['Кросс-функциональное общение'], effectiveForProblems: ['P007'], avgTime: 45 },
  { name: 'Бизнес-симуляция', type: 'деловая игра', usedInTrainings: ['Бизнес-планирование'], effectiveForProblems: ['P012'], avgTime: 240 },
]

export const rules: Rule[] = [
  // Диагностика
  { id: 'R01', condition: f => f.type === 'team' && (f.problems as string[])?.includes('P002'), conclusion: { recommendedCategory: 'командообразование' }, cf: 0.9, description: 'Команда + конфликты → командообразование' },
  { id: 'R02', condition: f => f.industry === 'IT' && f.stage === 'growth' && (f.problems as string[])?.includes('P006'), conclusion: { recommendedCategory: 'agile' }, cf: 0.85 },
  { id: 'R03', condition: f => f.type === 'managers' && (f.problems as string[])?.includes('P003'), conclusion: { recommendedCategory: 'лидерство' }, cf: 0.8 },
  { id: 'R04', condition: f => !f.prevTraining && (f.problems as string[])?.includes('P001'), conclusion: { recommendedCategory: 'мотивация' }, cf: 0.75 },
  { id: 'R14', condition: f => (f.problems as string[])?.includes('P009'), conclusion: { recommendedCategory: 'стратегия' }, cf: 0.85 },
  { id: 'R15', condition: f => (f.problems as string[])?.includes('P010'), conclusion: { recommendedCategory: 'управление' }, cf: 0.8 },
  { id: 'R16', condition: f => f.industry === 'services' && (f.problems as string[])?.includes('P011'), conclusion: { recommendedCategory: 'клиентоориентированность' }, cf: 0.9 },
  { id: 'R17', condition: f => f.stage === 'crisis' && (f.problems as string[])?.includes('P013'), conclusion: { recommendedCategory: 'адаптивность' }, cf: 0.9 },
  { id: 'R18', condition: f => f.industry === 'production' && (f.problems as string[])?.includes('P014'), conclusion: { recommendedCategory: 'инновации' }, cf: 0.7 },
  { id: 'R19', condition: f => f.type === 'managers' && (f.problems as string[])?.includes('P015'), conclusion: { recommendedCategory: 'переговоры' }, cf: 0.85 },
  { id: 'R20', condition: f => (f.problems as string[])?.includes('P018'), conclusion: { recommendedCategory: 'презентации' }, cf: 0.8 },

  // Выбор тренинга
  { id: 'R05', condition: f => f.recommendedCategory === 'командообразование' && (f.budget as number) >= 50 && (f.time as number) >= 8, conclusion: { trainingTitle: 'Team Building Pro (офлайн)' }, cf: 0.9 },
  { id: 'R06', condition: f => f.recommendedCategory === 'командообразование' && (f.time as number) <= 8 && f.format === 'online', conclusion: { trainingTitle: 'Онлайн-тимбилдинг' }, cf: 0.8 },
  { id: 'R07', condition: f => f.recommendedCategory === 'лидерство' && f.type === 'managers' && (f.size as number) >= 50, conclusion: { trainingTitle: 'Лидерство в масштабе' }, cf: 0.85 },
  { id: 'R08', condition: f => f.recommendedCategory === 'agile' && f.industry === 'IT' && (f.time as number) >= 16, conclusion: { trainingTitle: 'Agile-трансформация' }, cf: 0.9 },
  { id: 'R21', condition: f => f.recommendedCategory === 'мотивация' && !f.prevTraining, conclusion: { trainingTitle: 'Мотивация команды' }, cf: 0.85 },
  { id: 'R22', condition: f => f.recommendedCategory === 'стратегия' && f.type === 'company', conclusion: { trainingTitle: 'Стратегическое мышление' }, cf: 0.85 },
  { id: 'R23', condition: f => f.recommendedCategory === 'управление' && (f.time as number) <= 4, conclusion: { trainingTitle: 'Тайм-менеджмент 2.0' }, cf: 0.9 },
  { id: 'R24', condition: f => f.recommendedCategory === 'адаптивность', conclusion: { trainingTitle: 'Адаптивность и стрессоустойчивость' }, cf: 0.8 },
  { id: 'R25', condition: f => f.recommendedCategory === 'клиентоориентированность', conclusion: { trainingTitle: 'Клиентоориентированность' }, cf: 0.8 },
  { id: 'R26', condition: f => f.recommendedCategory === 'инновации' && f.industry === 'IT', conclusion: { trainingTitle: 'Дизайн-мышление' }, cf: 0.8 },
  { id: 'R27', condition: f => f.recommendedCategory === 'переговоры' && (f.budget as number) >= 100, conclusion: { trainingTitle: 'Навыки переговоров' }, cf: 0.85 },
  { id: 'R28', condition: f => f.recommendedCategory === 'презентации' && f.type === 'managers', conclusion: { trainingTitle: 'Эффективная презентация' }, cf: 0.85 },
  { id: 'R29', condition: f => f.recommendedCategory === 'продажи' && f.type === 'managers', conclusion: { trainingTitle: 'Продажи в B2B' }, cf: 0.9 },
  { id: 'R30', condition: f => f.recommendedCategory === 'командообразование' && f.format === 'online', conclusion: { trainingTitle: 'Онлайн-тимбилдинг' }, cf: 0.85 },
  { id: 'R31', condition: f => f.recommendedCategory === 'agile' && f.industry !== 'IT', conclusion: { trainingTitle: 'Agile для не IT' }, cf: 0.8 },
  { id: 'R32', condition: f => f.recommendedCategory === 'лидерство' && f.type === 'team', conclusion: { trainingTitle: 'Ситуационное руководство' }, cf: 0.8 },
  { id: 'R33', condition: f => f.recommendedCategory === 'коммуникации' && f.format === 'online', conclusion: { trainingTitle: 'Письменная деловая коммуникация' }, cf: 0.75 },

  // Рекомендация методик
  { id: 'R09', condition: f => f.trainingTitle === 'Team Building Pro (офлайн)', conclusion: { methods: ['Верёвочный курс', 'Ролевая игра «Конфликт»'] }, cf: 0.8 },
  { id: 'R10', condition: f => (f.problems as string[])?.includes('P001') && !f.prevTraining, conclusion: { methods: ['Мастермайнд-сессия'] }, cf: 0.75 },
  { id: 'R11', condition: f => f.recommendedCategory === 'управление' && (f.time as number) <= 4, conclusion: { methods: ['Тайм-менеджмент практикум'] }, cf: 0.85 },
  { id: 'R34', condition: f => f.trainingTitle === 'Адаптивность и стрессоустойчивость', conclusion: { methods: ['Стресс-тест'] }, cf: 0.8 },
  { id: 'R35', condition: f => f.trainingTitle === 'Лидерство в масштабе', conclusion: { methods: ['Анализ кейсов'] }, cf: 0.8 },
  { id: 'R36', condition: f => f.trainingTitle === 'Эмоциональный интеллект', conclusion: { methods: ['Обратная связь 360'] }, cf: 0.7 },

  // Планирование
  { id: 'R12', condition: f => (f.time as number) < 4, conclusion: { planFormat: 'микрообучение' }, cf: 1.0 },
  { id: 'R13', condition: f => (f.budget as number) < 50 && (f.size as number) > 100, conclusion: { planFormat: 'подготовка внутреннего тренера' }, cf: 0.8 },
]

export const exercisesDB: Exercise[] = [
  // Оставляем без изменений (17 упражнений из предыдущего ответа)
  { id: 1, name: "«Квадрат обратной связи»", desc: "Участники дают структурированную обратную связь по принципу «плюс/минус/интересно». Развивает открытость.", goals: ["communication"], levels: ["junior","middle","mixed"], formats: ["offline","online","hybrid"], duration: "medium", keywords: ["обратная связь","доверие","анализ"] },
  { id: 2, name: "«Групповой рисунок будущего»", desc: "Команда создает общий образ идеального взаимодействия. Укрепляет видение и сплочение.", goals: ["team_building","creativity"], levels: ["junior","middle","mixed","senior"], formats: ["offline","hybrid"], duration: "long", keywords: ["творчество","доверие","сплочение"] },
  { id: 3, name: "«Айсберг лидерства»", desc: "Анализ видимого и невидимого в управлении. Кейсы на осознание стилей лидерства.", goals: ["leadership"], levels: ["middle","senior"], formats: ["offline","online","hybrid"], duration: "medium", keywords: ["лидерство","решения","анализ"] },
  { id: 4, name: "«Продажи без скрипта: диалог-импровизация»", desc: "Ролевая игра на активное слушание и аргументацию. Для тренировки гибкости.", goals: ["sales","communication"], levels: ["junior","middle"], formats: ["offline","online"], duration: "medium", keywords: ["продажи","переговоры","гибкость"] },
  { id: 5, name: "«Конфликтный треугольник»", desc: "Разбор реальных кейсов конфликтов по модели Карпмана + поиск выхода.", goals: ["conflict","communication"], levels: ["middle","senior","mixed"], formats: ["offline","online"], duration: "long", keywords: ["конфликт","эмоции","решения"] },
  { id: 6, name: "«Энерджайзер: Слепой квадрат»", desc: "Динамичное упражнение на координацию и доверие. Поднимает энергию группы.", goals: ["team_building"], levels: ["junior","middle","mixed"], formats: ["offline"], duration: "short", keywords: ["энергия","доверие","команда"] },
  { id: 7, name: "«Мозговой штурм с ролями»", desc: "Генерация идей с закреплёнными ролями (критик, генератор, реалист). Креативность.", goals: ["creativity","problem_solving"], levels: ["junior","middle","mixed","senior"], formats: ["offline","online","hybrid"], duration: "medium", keywords: ["креативность","решения","идеи"] },
  { id: 8, name: "«Слепой наставник»", desc: "Парное упражнение: один с закрытыми глазами выполняет задание под руководством второго. Развивает доверие и коммуникацию.", goals: ["team_building","communication"], levels: ["junior","middle"], formats: ["offline"], duration: "short", keywords: ["доверие","координация"] },
  { id: 9, name: "«Дебаты топ-менеджеров»", desc: "Структурированные дебаты на стратегическую тему. Развивает аргументацию и лидерскую позицию.", goals: ["leadership","communication"], levels: ["senior","middle"], formats: ["offline","online"], duration: "long", keywords: ["стратегия","аргументация","лидерство"] },
  { id: 10, name: "«Круг комплиментов и признания»", desc: "Каждый участник получает искреннюю обратную связь от коллег. Укрепляет психологическую безопасность.", goals: ["team_building","communication"], levels: ["junior","middle","mixed","senior"], formats: ["offline","hybrid"], duration: "medium", keywords: ["обратная связь","доверие","атмосфера"] },
  { id: 11, name: "«Онлайн-квиз по бизнес-кейсам»", desc: "Интерактивная викторина через Miro или опросники. Быстрая актуализация знаний.", goals: ["sales","problem_solving"], levels: ["junior","middle"], formats: ["online","hybrid"], duration: "short", keywords: ["быстро","знания","игра"] },
  { id: 12, name: "«Ретроспектива по Старт-Стоп-Континью»", desc: "Фасилитация итогов тренинга, сбор обратной связи и планов.", goals: ["communication","team_building"], levels: ["junior","middle","senior"], formats: ["offline","online","hybrid"], duration: "medium", keywords: ["анализ","обратная связь","результаты"] },
  { id: 13, name: "«Построй башню за 20 мин»", desc: "Командное задание на ограниченных ресурсах. Выявляет лидеров и стратегии.", goals: ["team_building","leadership"], levels: ["junior","middle","mixed"], formats: ["offline"], duration: "medium", keywords: ["сотрудничество","лидерство","решения"] },
  { id: 14, name: "«Переговоры с драконом»", desc: "Ролевая игра с жёсткими условиями, тренировка тактик влияния.", goals: ["sales","conflict"], levels: ["middle","senior"], formats: ["offline","online"], duration: "long", keywords: ["переговоры","давление","конфликт"] },
  { id: 15, name: "«Check-in по настроению + цели дня»", desc: "Краткое упражнение в начале дня. Синхронизирует группу.", goals: ["team_building","communication"], levels: ["junior","middle","senior","mixed"], formats: ["offline","online","hybrid"], duration: "short", keywords: ["энергия","вовлечение","старт"] },
  { id: 16, name: "«Метод шести шляп де Боно»", desc: "Коллективный анализ проблемы с 6 разных ракурсов. Мощный инструмент для решений.", goals: ["creativity","problem_solving"], levels: ["middle","senior","mixed"], formats: ["offline","online","hybrid"], duration: "long", keywords: ["анализ","решения","креативность"] },
  { id: 17, name: "«Бинго активностей»", desc: "Игровая разминка для знакомства и энергии", goals: ["team_building"], levels: ["junior","mixed"], formats: ["offline"], duration: "short", keywords: ["энергия","знакомство"] },
]
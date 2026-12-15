'use client';
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const PitchDeck = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "YAUCTOR.AI",
      subtitle: "Платформа для моделирования жизненных решений",
      content: (
        <div className="text-center space-y-6">
          <div className="text-6xl mb-8">🎯</div>
          <p className="text-xl text-gray-600">Цифровой двойник для принятия осознанных решений о будущем</p>
          <p className="text-lg text-gray-500 mt-4">Если ИИ учится понимать человека,<br/>у человека должен быть ИИ, который помогает понять самого себя</p>
        </div>
      )
    },
    {
      title: "ПРОБЛЕМА",
      subtitle: "Утрата субъектности в эпоху алгоритмов",
      content: (
        <div className="space-y-4">
          <div className="bg-red-50 p-4 rounded-lg">
            <h3 className="font-semibold text-lg mb-2">🎲 Выбор вслепую</h3>
            <p className="text-gray-700">Важные решения о карьере и жизни без возможности увидеть последствия</p>
          </div>
          <div className="bg-red-50 p-4 rounded-lg">
            <h3 className="font-semibold text-lg mb-2">😰 Парализующий страх</h3>
            <p className="text-gray-700">Боязнь "потратить жизнь не туда" блокирует решения</p>
          </div>
          <div className="bg-red-50 p-4 rounded-lg">
            <h3 className="font-semibold text-lg mb-2">🤖 Жизнь по рекомендациям</h3>
            <p className="text-gray-700">Алгоритмы формируют поведение, человек теряет свой путь</p>
          </div>
        </div>
      )
    },
    {
      title: "РЕШЕНИЕ",
      subtitle: "Цифровой двойник + Симуляция путей",
      content: (
        <div className="space-y-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-semibold text-lg mb-2">🧬 Динамический аватар</h3>
            <p className="text-gray-700">Модель личности, эволюционирующая с пользователем</p>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-semibold text-lg mb-2">🔮 Симуляция "что если"</h3>
            <p className="text-gray-700">Моделирование нескольких жизненных траекторий параллельно</p>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-semibold text-lg mb-2">💡 Explainable AI</h3>
            <p className="text-gray-700">Каждый вывод объясняется. Показываем компромиссы, не советуем</p>
          </div>
        </div>
      )
    },
    {
      title: "КАК РАБОТАЕТ",
      subtitle: "Пример: Смена карьеры",
      content: (
        <div className="space-y-3">
          <div className="border-l-4 border-purple-500 pl-4 py-2">
            <p className="font-semibold">Вопрос:</p>
            <p className="text-gray-600 italic">"Что если я перейду в стартап?"</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-green-50 p-3 rounded">
              <p className="font-semibold text-sm mb-2">📈 Переход в стартап</p>
              <ul className="text-xs space-y-1">
                <li>• Резкий рост навыков</li>
                <li>• Риск выгорания 6-12 мес</li>
                <li>• Доход -20-30%</li>
                <li>• Влияние на продукт</li>
              </ul>
            </div>
            <div className="bg-orange-50 p-3 rounded">
              <p className="font-semibold text-sm mb-2">📊 Остаться</p>
              <ul className="text-xs space-y-1">
                <li>• Стабильность</li>
                <li>• Комфортный ритм</li>
                <li>• Замедление роста</li>
                <li>• Застой через 2-3 года</li>
              </ul>
            </div>
          </div>
          <p className="text-sm text-gray-600 bg-yellow-50 p-3 rounded">💬 Система показывает компромиссы, а не "правильный" выбор</p>
        </div>
      )
    },
    {
      title: "АУДИТОРИЯ",
      subtitle: "TAM: $50B+ (EdTech + Career + Wellness)",
      content: (
        <div className="space-y-3">
          <div className="bg-purple-50 p-3 rounded">
            <div className="flex justify-between mb-1">
              <h3 className="font-semibold">🎓 12-15 лет</h3>
              <span className="text-xs bg-purple-200 px-2 py-1 rounded">~500M</span>
            </div>
            <p className="text-sm">Формирование идентичности без давления</p>
          </div>
          <div className="bg-blue-50 p-3 rounded">
            <div className="flex justify-between mb-1">
              <h3 className="font-semibold">🎯 16-20 лет</h3>
              <span className="text-xs bg-blue-200 px-2 py-1 rounded">~400M</span>
            </div>
            <p className="text-sm">Выбор образования и карьеры</p>
          </div>
          <div className="bg-green-50 p-3 rounded">
            <div className="flex justify-between mb-1">
              <h3 className="font-semibold">💼 21-35 лет</h3>
              <span className="text-xs bg-green-200 px-2 py-1 rounded">~1.2B</span>
            </div>
            <p className="text-sm">Переосмысление и смена пути</p>
          </div>
        </div>
      )
    },
    {
      title: "КОНКУРЕНТЫ",
      subtitle: "Уникальное позиционирование",
      content: (
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="bg-gray-100 p-2 rounded">
              <p className="font-semibold">MBTI</p>
              <p className="text-gray-600">Статичные тесты</p>
            </div>
            <div className="bg-gray-100 p-2 rounded">
              <p className="font-semibold">Коучинг</p>
              <p className="text-gray-600">Общие советы</p>
            </div>
            <div className="bg-gray-100 p-2 rounded">
              <p className="font-semibold">Career</p>
              <p className="text-gray-600">Списки вакансий</p>
            </div>
          </div>
          <div className="bg-gradient-to-r from-purple-100 to-blue-100 p-4 rounded border-2 border-purple-300">
            <h3 className="font-bold text-lg mb-2">🚀 YAUCTOR.AI</h3>
            <p className="text-sm mb-2">Единственная платформа моделирования жизненных траекторий</p>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div>✅ Динамичность</div>
              <div>✅ Симуляции</div>
              <div>✅ Объяснения</div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "БИЗНЕС-МОДЕЛЬ",
      subtitle: "Freemium + B2B",
      content: (
        <div className="space-y-2">
          <div className="border-2 p-2 rounded">
            <h3 className="font-semibold text-sm">🆓 Free</h3>
            <p className="text-xs">Аватар + 3 симуляции/мес</p>
          </div>
          <div className="border-2 border-blue-400 p-2 rounded bg-blue-50">
            <h3 className="font-semibold text-sm">💎 Premium $9.99/мес</h3>
            <p className="text-xs">Безлимит симуляций + история</p>
          </div>
          <div className="border-2 border-purple-400 p-2 rounded bg-purple-50">
            <h3 className="font-semibold text-sm">👑 Pro $19.99/мес</h3>
            <p className="text-xs">Био + психо уровни + экспорт</p>
          </div>
          <div className="bg-green-50 p-2 rounded border">
            <h3 className="font-semibold text-sm">🏢 B2B</h3>
            <p className="text-xs">Школы, университеты, HR ($5-50K/год)</p>
          </div>
        </div>
      )
    },
    {
      title: "ROADMAP",
      subtitle: "Путь к 1M пользователей",
      content: (
        <div className="space-y-2">
          <div className="border-l-4 border-green-500 pl-3 py-2 bg-green-50">
            <h3 className="font-semibold text-sm">Фаза 1: MVP (6м)</h3>
            <p className="text-xs">iOS/Android • 10K users • 40% retention</p>
          </div>
          <div className="border-l-4 border-blue-500 pl-3 py-2 bg-blue-50">
            <h3 className="font-semibold text-sm">Фаза 2: Расширение (12м)</h3>
            <p className="text-xs">Психо+био • Web • 100K users • 30% Premium</p>
          </div>
          <div className="border-l-4 border-purple-500 pl-3 py-2 bg-purple-50">
            <h3 className="font-semibold text-sm">Фаза 3: Платформа (24м)</h3>
            <p className="text-xs">B2B API • Desktop • 1M+ users • 3 региона</p>
          </div>
        </div>
      )
    },
    {
      title: "ФИНАНСЫ",
      subtitle: "Путь к $10M ARR",
      content: (
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2 text-center text-sm">
            <div className="bg-green-50 p-2 rounded">
              <div className="font-bold text-green-600">Год 1</div>
              <div className="text-xs mt-1">10K users</div>
              <div className="font-bold mt-1">$240K</div>
            </div>
            <div className="bg-blue-50 p-2 rounded">
              <div className="font-bold text-blue-600">Год 2</div>
              <div className="text-xs mt-1">100K users</div>
              <div className="font-bold mt-1">$3.6M</div>
            </div>
            <div className="bg-purple-50 p-2 rounded">
              <div className="font-bold text-purple-600">Год 3</div>
              <div className="text-xs mt-1">1M users</div>
              <div className="font-bold mt-1">$10M+</div>
            </div>
          </div>
          <div className="bg-gray-100 p-3 rounded">
            <h3 className="font-semibold text-sm mb-2">Unit Economics</h3>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>ARPU: <strong>$120/год</strong></div>
              <div>CAC: <strong>$15-25</strong></div>
              <div>LTV: <strong>$300-500</strong></div>
              <div>LTV/CAC: <strong className="text-green-600">12-20x</strong></div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "КОМАНДА",
      subtitle: "AI • Psychology • Product",
      content: (
        <div className="space-y-3">
          <div className="bg-purple-50 p-3 rounded border-2 border-purple-200">
            <h3 className="font-semibold">👤 Founder / CEO</h3>
            <p className="text-sm text-gray-600 mt-1">AI/ML • Product • UX</p>
          </div>
          <div className="bg-blue-50 p-3 rounded border-2 border-blue-200">
            <h3 className="font-semibold">👤 Co-Founder / CTO</h3>
            <p className="text-sm text-gray-600 mt-1">Backend • AI • Масштабирование</p>
          </div>
          <div className="bg-green-50 p-3 rounded border-2 border-green-200">
            <h3 className="font-semibold">👤 Advisors</h3>
            <p className="text-sm text-gray-600 mt-1">Психологи • EdTech • AI researchers</p>
          </div>
        </div>
      )
    },
    {
      title: "ИНВЕСТИЦИИ",
      subtitle: "Seed Round",
      content: (
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-purple-100 to-blue-100 p-6 rounded border-2 border-purple-300 text-center">
            <div className="text-4xl font-bold text-purple-600">$1.5-2M</div>
            <div className="text-gray-600 mt-1">Seed Round</div>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Продукт (MVP + Фаза 1)</span>
              <strong>40%</strong>
            </div>
            <div className="flex justify-between">
              <span>AI/ML инфраструктура</span>
              <strong>20%</strong>
            </div>
            <div className="flex justify-between">
              <span>Команда</span>
              <strong>25%</strong>
            </div>
            <div className="flex justify-between">
              <span>Marketing</span>
              <strong>15%</strong>
            </div>
          </div>
          <div className="bg-green-50 p-3 rounded text-sm">
            <strong>🎯 Через 18 мес:</strong> 50-100K users • 25-30% Premium • PMF
          </div>
        </div>
      )
    },
    {
      title: "МИССИЯ",
      subtitle: "Почему это важно сейчас",
      content: (
        <div className="text-center space-y-6">
          <div className="text-5xl">🌟</div>
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-6 rounded">
            <p className="text-lg text-gray-700 mb-3">В эпоху алгоритмов</p>
            <p className="text-xl font-semibold text-purple-600 mb-3">Yauctor.ai возвращает субъектность</p>
            <p className="text-gray-600">Инструмент для осознанного выбора,<br/>а не оптимизация под внешние критерии</p>
          </div>
          <div className="p-4 bg-yellow-50 rounded border-2 border-yellow-300">
            <p className="font-bold text-gray-800">Платформа для тех, кто хочет выбирать,<br/>а не быть выбранным</p>
          </div>
        </div>
      )
    },
    {
      title: "КОНТАКТЫ",
      subtitle: "Давайте обсудим",
      content: (
        <div className="text-center space-y-6">
          <div className="text-6xl">📧</div>
          <div className="space-y-3">
            <div className="bg-purple-50 p-3 rounded">
              <p className="text-sm text-gray-600">Email</p>
              <p className="font-semibold">team@yauctor.ai</p>
            </div>
            <div className="bg-blue-50 p-3 rounded">
              <p className="text-sm text-gray-600">Website</p>
              <p className="font-semibold">www.yauctor.ai</p>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t-2">
            <p className="text-2xl font-bold text-purple-600">YAUCTOR.AI</p>
            <p className="text-gray-600 italic mt-2">Моделируй. Выбирай. Живи осознанно.</p>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="w-full h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 flex flex-col">
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-3xl bg-white rounded-xl shadow-2xl p-8">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-800">{slides[currentSlide].title}</h1>
            <p className="text-lg text-gray-500 mt-1">{slides[currentSlide].subtitle}</p>
          </div>
          <div className="min-h-[400px]">{slides[currentSlide].content}</div>
          <div className="absolute bottom-4 right-4 text-sm text-gray-400">
            {currentSlide + 1} / {slides.length}
          </div>
        </div>
      </div>
      <div className="flex justify-between items-center px-6 py-4 bg-white border-t">
        <button
          onClick={() => setCurrentSlide(prev => prev - 1)}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50"
          disabled={currentSlide === 0}
        >
          <ChevronLeft size={20} />
          Назад
        </button>
        <div className="flex gap-1">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`w-2 h-2 rounded-full transition ${i === currentSlide ? 'bg-purple-600 w-6' : 'bg-gray-300'}`}
            />
          ))}
        </div>
        <button
          onClick={() => setCurrentSlide(prev => prev + 1)}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50"
          disabled={currentSlide === slides.length - 1}
        >
          Вперёд
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default PitchDeck;
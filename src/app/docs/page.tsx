"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Cpu, Brain, Users, Sparkles, Shield, Zap, Target } from "lucide-react";

export default function DocumentationPage() {
  const [activeSection, setActiveSection] = useState("overview");

  const sections = [
    { id: "overview", label: "Обзор", icon: <BookOpen size={16} /> },
    { id: "avatar", label: "Цифровой Аватар", icon: <Cpu size={16} /> },
    { id: "simulations", label: "Симуляции", icon: <Brain size={16} /> },
    { id: "audience", label: "Аудитория", icon: <Users size={16} /> },
    { id: "technology", label: "Технологии", icon: <Zap size={16} /> },
    { id: "philosophy", label: "Философия", icon: <Sparkles size={16} /> },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0a", color: "#fff" }}>
      <style>{`
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: #1a1a1a;
        }
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #8b5cf6, #7c3aed);
          border-radius: 4px;
        }
        * {
          scrollbar-width: thin;
          scrollbar-color: #8b5cf6 #1a1a1a;
        }
      `}</style>

      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          padding: "32px 40px",
          background: "rgba(10, 10, 10, 0.9)",
          backdropFilter: "blur(10px)",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
          position: "sticky",
          top: 0,
          zIndex: 100,
        }}
      >
        <div style={{ maxWidth: "1400px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ width: "32px", height: "32px", background: "linear-gradient(135deg, #8b5cf6, #ec4899)", borderRadius: "8px" }} />
            <h1 style={{ fontSize: "24px", fontWeight: "700", background: "linear-gradient(135deg, #fff, #a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Yauctor.ai
            </h1>
            <span style={{ padding: "4px 12px", background: "rgba(139, 92, 246, 0.1)", borderRadius: "20px", fontSize: "12px", fontWeight: "500", color: "#a78bfa", border: "1px solid rgba(139, 92, 246, 0.3)" }}>
              Документация
            </span>
          </div>
          
          <div style={{ display: "flex", gap: "16px" }}>
            <button style={{ padding: "8px 20px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", fontSize: "14px", color: "#fff", cursor: "pointer" }}>
              API Reference
            </button>
            <button style={{ padding: "8px 20px", background: "linear-gradient(135deg, #8b5cf6, #7c3aed)", border: "none", borderRadius: "8px", fontSize: "14px", color: "#fff", fontWeight: "500", cursor: "pointer" }}>
              Начать
            </button>
          </div>
        </div>
      </motion.header>

      <div style={{ display: "flex", maxWidth: "1400px", margin: "0 auto", padding: "40px" }}>
        {/* Sidebar Navigation */}
        <motion.aside
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{ width: "260px", flexShrink: 0, paddingRight: "40px" }}
        >
          <nav style={{ position: "sticky", top: "120px" }}>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {sections.map((section) => (
                <li key={section.id} style={{ marginBottom: "8px" }}>
                  <button
                    onClick={() => setActiveSection(section.id)}
                    style={{
                      width: "100%",
                      textAlign: "left",
                      padding: "12px 16px",
                      background: activeSection === section.id ? "rgba(139, 92, 246, 0.15)" : "transparent",
                      border: "none",
                      borderRadius: "8px",
                      color: activeSection === section.id ? "#a78bfa" : "rgba(255,255,255,0.7)",
                      fontSize: "14px",
                      fontWeight: "500",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      transition: "all 0.2s",
                    }}
                  >
                    {section.icon}
                    {section.label}
                  </button>
                </li>
              ))}
            </ul>

            <div style={{ marginTop: "40px", padding: "20px", background: "rgba(139, 92, 246, 0.05)", borderRadius: "12px", border: "1px solid rgba(139, 92, 246, 0.1)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
                <Shield size={16} color="#a78bfa" />
                <span style={{ fontSize: "13px", fontWeight: "600", color: "#a78bfa" }}>Безопасность</span>
              </div>
              <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", lineHeight: 1.5 }}>
                Все данные шифруются и хранятся локально. Мы не передаем информацию третьим лицам.
              </p>
            </div>
          </nav>
        </motion.aside>

        {/* Main Content */}
        <main style={{ flex: 1, maxWidth: "800px" }}>
          {/* Overview Section */}
          {activeSection === "overview" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
                <div style={{ padding: "8px", background: "rgba(139, 92, 246, 0.1)", borderRadius: "8px" }}>
                  <BookOpen size={24} color="#a78bfa" />
                </div>
                <h1 style={{ fontSize: "32px", fontWeight: "700" }}>Обзор платформы</h1>
              </div>

              <p style={{ fontSize: "18px", lineHeight: 1.7, color: "rgba(255,255,255,0.8)", marginBottom: "32px" }}>
                <strong>Yauctor.ai</strong> — это интеллектуальная платформа для создания цифрового двойника человека и моделирования альтернативных жизненных сценариев. 
                Мы помогаем принимать решения осознанно, понимая долгосрочные последствия каждого выбора.
              </p>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px", marginBottom: "48px" }}>
                <div style={{ padding: "24px", background: "rgba(255,255,255,0.03)", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.05)" }}>
                  <Target size={24} color="#8b5cf6" style={{ marginBottom: "16px" }} />
                  <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "8px" }}>Миссия</h3>
                  <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.6)" }}>
                    Вернуть человеку субъектность в эпоху алгоритмов и ИИ
                  </p>
                </div>

                <div style={{ padding: "24px", background: "rgba(255,255,255,0.03)", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.05)" }}>
                  <Brain size={24} color="#8b5cf6" style={{ marginBottom: "16px" }} />
                  <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "8px" }}>Подход</h3>
                  <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.6)" }}>
                    Динамическое моделирование вместо статичных оценок
                  </p>
                </div>
              </div>

              <div style={{ background: "rgba(139, 92, 246, 0.05)", padding: "24px", borderRadius: "12px", marginBottom: "40px" }}>
                <h3 style={{ fontSize: "16px", fontWeight: "600", color: "#a78bfa", marginBottom: "16px" }}>Ключевая идея</h3>
                <p style={{ fontSize: "16px", lineHeight: 1.7, fontStyle: "italic", color: "rgba(255,255,255,0.8)" }}>
                  "Если ИИ учится понимать человека, у человека должен быть ИИ, который помогает понять самого себя"
                </p>
              </div>
            </motion.div>
          )}

          {/* Avatar Section */}
          {activeSection === "avatar" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 style={{ fontSize: "32px", fontWeight: "700", marginBottom: "24px" }}>Цифровой Аватар</h1>
              
              <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "32px", padding: "20px", background: "rgba(139, 92, 246, 0.05)", borderRadius: "12px" }}>
                <div style={{ width: "60px", height: "60px", background: "linear-gradient(135deg, #8b5cf6, #ec4899)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Cpu size={28} color="#fff" />
                </div>
                <div>
                  <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "4px" }}>Динамическая модель</h3>
                  <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.6)" }}>
                    Аватар эволюционирует вместе с вами, а не фиксирует вас в рамках
                  </p>
                </div>
              </div>

              <div style={{ marginBottom: "32px" }}>
                <h3 style={{ fontSize: "20px", fontWeight: "600", marginBottom: "16px" }}>Что отражает аватар</h3>
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {[
                    "Текущее психологическое состояние",
                    "Приоритеты и ценности на данный момент",
                    "Паттерны принятия решений",
                    "Энергетические ритмы и восстановление",
                    "Контекст жизненной ситуации",
                  ].map((item, i) => (
                    <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "12px", marginBottom: "12px" }}>
                      <div style={{ width: "20px", height: "20px", background: "rgba(139, 92, 246, 0.2)", borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <div style={{ width: "6px", height: "6px", background: "#8b5cf6", borderRadius: "50%" }} />
                      </div>
                      <span style={{ fontSize: "16px", color: "rgba(255,255,255,0.8)" }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}

          {/* Simulations Section */}
          {activeSection === "simulations" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 style={{ fontSize: "32px", fontWeight: "700", marginBottom: "24px" }}>Симуляции жизненных путей</h1>
              
              <div style={{ background: "linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(236, 72, 153, 0.1))", padding: "24px", borderRadius: "12px", marginBottom: "32px" }}>
                <h3 style={{ fontSize: "20px", fontWeight: "600", marginBottom: "16px" }}>Формат "Что если..."</h3>
                <p style={{ fontSize: "16px", lineHeight: 1.7, color: "rgba(255,255,255,0.8)" }}>
                  Моделируйте альтернативные сценарии и сравнивайте их последствия во времени
                </p>
              </div>

              <div style={{ display: "grid", gap: "20px", marginBottom: "40px" }}>
                {[
                  {
                    title: "Образовательные траектории",
                    description: "Сравните разные направления обучения с учетом продолжительности, нагрузки и перспектив",
                    color: "#8b5cf6"
                  },
                  {
                    title: "Профессиональные переходы",
                    description: "Моделируйте переход в стартап, смену компании или полную смену сферы деятельности",
                    color: "#ec4899"
                  },
                  {
                    title: "Жизненные решения",
                    description: "Анализируйте долгосрочные последствия ключевых жизненных выборов",
                    color: "#10b981"
                  }
                ].map((sim, i) => (
                  <div key={i} style={{ padding: "20px", background: "rgba(255,255,255,0.03)", borderRadius: "12px", borderLeft: `4px solid ${sim.color}`, border: "1px solid rgba(255,255,255,0.05)" }}>
                    <h4 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "8px" }}>{sim.title}</h4>
                    <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.6)" }}>{sim.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Add other sections similarly... */}

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            style={{ marginTop: "60px", padding: "24px", background: "rgba(139, 92, 246, 0.05)", borderRadius: "12px", border: "1px solid rgba(139, 92, 246, 0.1)" }}
          >
            <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "16px" }}>Быстрые ссылки</h3>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <a href="#" style={{ padding: "8px 16px", background: "rgba(139, 92, 246, 0.1)", borderRadius: "6px", fontSize: "14px", color: "#a78bfa", textDecoration: "none" }}>
                Руководство по началу работы
              </a>
              <a href="#" style={{ padding: "8px 16px", background: "rgba(139, 92, 246, 0.1)", borderRadius: "6px", fontSize: "14px", color: "#a78bfa", textDecoration: "none" }}>
                FAQ
              </a>
              <a href="#" style={{ padding: "8px 16px", background: "rgba(139, 92, 246, 0.1)", borderRadius: "6px", fontSize: "14px", color: "#a78bfa", textDecoration: "none" }}>
                Конфиденциальность
              </a>
            </div>
          </motion.div>
        </main>
      </div>

      {/* Footer */}
      <footer style={{ padding: "40px", borderTop: "1px solid rgba(255,255,255,0.05)", marginTop: "60px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.4)", marginBottom: "8px" }}>
            © 2024 Yauctor.ai. Все права защищены.
          </p>
          <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.3)" }}>
            Это не медицинский или терапевтический продукт. Yauctor.ai — инструмент для самопознания и моделирования решений.
          </p>
        </div>
      </footer>
    </div>
  );
}
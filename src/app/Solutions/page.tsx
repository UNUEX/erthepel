"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";

const SolutionsPage = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const solutions = [
    {
      title: "Возвращаем субъектность в эпоху ИИ",
      description: "В мире, где алгоритмы формируют наше поведение, Yauctor.ai возвращает вам право исследовать себя и принимать осознанные решения, а не следовать рекомендациям.",
      gradient: "linear-gradient(135deg, #8b5cf6, #2563eb)",
    },
    {
      title: "Моделируем жизненные пути",
      description: "Симулируем альтернативные сценарии развития событий, показывая долгосрочные последствия выбора в карьере, образовании и личной жизни.",
      gradient: "linear-gradient(135deg, #2563eb, #06b6d4)",
    },
    {
      title: "Для всех этапов самоопределения",
      description: "Подростки 12-15 лет, молодые взрослые 16-20 лет, профессионалы 21-35 лет — платформа растёт вместе с пользователем.",
      gradient: "linear-gradient(135deg, #10b981, #047857)",
    },
    {
      title: "Explainable AI — прозрачная логика",
      description: "Каждый вывод системы объясняется и обосновывается. Вы видите не просто результат, а причинно-следственные связи.",
      gradient: "linear-gradient(135deg, #f97316, #ef4444)",
    },
    {
      title: "Динамический цифровой аватар",
      description: "Не статичный профиль, а живая модель, которая эволюционирует вместе с вами и отражает ваше текущее состояние.",
      gradient: "linear-gradient(135deg, #4f46e5, #8b5cf6)",
    },
    {
      title: "Без оценок, давления и советов",
      description: "Мы не говорим, что правильно. Мы показываем компромиссы каждого выбора и оставляем решение за вами.",
      gradient: "linear-gradient(135deg, #ec4899, #e11d48)",
    }
  ];

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#000", color: "#fff", overflow: "hidden", position: "relative" }}>
      {/* Анимированный фон с частицами */}
      <div style={{ position: "fixed", inset: 0, zIndex: 0 }}>
        <div style={{ 
          position: "absolute", 
          inset: 0, 
          background: "linear-gradient(135deg, #111827 0%, #000 50%, #111827 100%)" 
        }} />
        <div 
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.3,
            backgroundImage: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(139, 92, 246, 0.15) 0%, transparent 50%)`,
          }}
        />
        <div style={{ position: "absolute", inset: 0, opacity: 0.2 }}>
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${Math.random() * 3 + 1}px`,
                height: `${Math.random() * 3 + 1}px`,
                backgroundColor: "#8b5cf6",
                borderRadius: "50%",
                animation: `pulse ${Math.random() * 3 + 2}s infinite alternate`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Header - Исправленный */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        style={{
          background: "#000",
          padding: "32px 40px",
          position: "sticky",
          top: 0,
          zIndex: 100,
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto", textAlign: "center" }}>
          <nav style={{ display: "flex", gap: "60px", justifyContent: "center", alignItems: "center" }}>
            {["Products", "Solutions", "Features", "Pricing", "API", "Docs"].map((item) => (
              <Link 
                key={item} 
                href={
                  item === "Products" ? "/products" :
                  item === "Features" ? "/Features" :
                  item === "Pricing" ? "/Pricing" :
                  item === "Solutions" ? "/Solutions" :
                  item === "Docs" ? "/docs" :
                  "/"
                }
                style={{ textDecoration: "none" }}
              >
                <motion.div
                  whileHover={{ scale: 1.08, color: "#a78bfa" }}
                  transition={{ type: "spring", stiffness: 400 }}
                  style={{
                    fontSize: "15px",
                    color: "#fff",
                    fontWeight: "400",
                    opacity: 0.85,
                    cursor: "pointer",
                  }}
                >
                  {item}
                </motion.div>
              </Link>
            ))}
          </nav>
        </div>
      </motion.header>
      {/* Hero Section */}
      <section style={{ position: "relative", paddingTop: "128px", paddingBottom: "80px", padding: "0 24px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ textAlign: "center" }}
          >
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 16px",
              borderRadius: "9999px",
              backgroundColor: "rgba(255, 255, 255, 0.1)",
              backdropFilter: "blur(8px)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              marginBottom: "32px",
            }}>
              <span>✦</span>
              <span style={{ fontSize: "14px", fontWeight: 500 }}>Решение для цифровой идентичности</span>
            </div>
            
            <h1 style={{
              fontSize: "clamp(36px, 8vw, 72px)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              marginBottom: "24px",
            }}>
              Что решает <span style={{
                background: "linear-gradient(90deg, #8b5cf6, #3b82f6, #06b6d4)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>Yauctor.ai</span>
            </h1>
            
            <p style={{
              fontSize: "clamp(18px, 2vw, 24px)",
              color: "rgba(209, 213, 219, 1)",
              maxWidth: "768px",
              margin: "0 auto 48px",
              lineHeight: 1.6,
            }}>
              Платформа для создания цифрового двойника человека и симуляции альтернативных жизненных сценариев.
              Мы не даём советов — мы моделируем последствия.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px", alignItems: "center", justifyContent: "center" }}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  padding: "16px 32px",
                  borderRadius: "16px",
                  background: "linear-gradient(135deg, #8b5cf6, #2563eb)",
                  color: "#fff",
                  fontSize: "18px",
                  fontWeight: 600,
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  boxShadow: "0 8px 32px rgba(139, 92, 246, 0.3)",
                }}
              >
                Начать моделирование
                <span style={{ transition: "transform 0.2s" }}>→</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  padding: "16px 32px",
                  borderRadius: "16px",
                  backgroundColor: "rgba(255, 255, 255, 0.05)",
                  backdropFilter: "blur(8px)",
                  color: "#fff",
                  fontSize: "18px",
                  fontWeight: 600,
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  cursor: "pointer",
                }}
              >
                Смотреть демо
              </motion.button>
            </div>
          </motion.div>

          {/* Floating Elements */}
          <div style={{
            position: "absolute",
            top: "25%",
            left: "40px",
            width: "288px",
            height: "288px",
            backgroundColor: "rgba(139, 92, 246, 0.1)",
            borderRadius: "50%",
            filter: "blur(64px)",
          }} />
          <div style={{
            position: "absolute",
            top: "50%",
            right: "40px",
            width: "384px",
            height: "384px",
            backgroundColor: "rgba(59, 130, 246, 0.1)",
            borderRadius: "50%",
            filter: "blur(64px)",
          }} />
        </div>
      </section>

      {/* Solutions Grid */}
      <section style={{ position: "relative", padding: "80px 24px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "32px",
            }}
          >
            {solutions.map((solution, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                style={{ position: "relative" }}
              >
                {/* Карточка */}
                <div style={{
                  position: "relative",
                  height: "100%",
                  padding: "32px",
                  borderRadius: "24px",
                  background: "linear-gradient(135deg, rgba(31, 41, 55, 0.5), rgba(31, 41, 55, 0.2))",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  backdropFilter: "blur(8px)",
                  overflow: "hidden",
                }}>
                  {/* Градиентный фон */}
                  <div style={{
                    position: "absolute",
                    inset: 0,
                    background: solution.gradient,
                    opacity: 0,
                    transition: "opacity 0.5s",
                  }} />
                  
                  {/* Иконка */}
                  <div style={{
                    position: "relative",
                    zIndex: 10,
                    marginBottom: "24px",
                    width: "64px",
                    height: "64px",
                    borderRadius: "16px",
                    background: solution.gradient,
                    padding: "16px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}>
                    <div style={{ color: "#fff", fontSize: "24px" }}>✦</div>
                  </div>
                  
                  {/* Контент */}
                  <h3 style={{
                    position: "relative",
                    zIndex: 10,
                    fontSize: "24px",
                    fontWeight: 700,
                    marginBottom: "16px",
                    color: "#fff",
                  }}>
                    {solution.title}
                  </h3>
                  <p style={{
                    position: "relative",
                    zIndex: 10,
                    color: "rgba(156, 163, 175, 1)",
                    lineHeight: 1.6,
                  }}>
                    {solution.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Feature Showcase */}
      <section style={{ position: "relative", padding: "128px 24px", overflow: "hidden" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "64px",
            alignItems: "center",
          }}>
            {/* Левая колонка */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              style={{ position: "relative" }}
            >
              <div style={{
                position: "absolute",
                top: "-40px",
                left: "-40px",
                width: "320px",
                height: "320px",
                backgroundColor: "rgba(139, 92, 246, 0.2)",
                borderRadius: "50%",
                filter: "blur(64px)",
              }} />
              
              <div style={{ position: "relative", zIndex: 10 }}>
                <div style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "8px 16px",
                  borderRadius: "9999px",
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                  backdropFilter: "blur(8px)",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  marginBottom: "24px",
                }}>
                  <span>⚡</span>
                  <span style={{ fontSize: "14px", fontWeight: 500 }}>Платформа нового поколения</span>
                </div>
                
                <h2 style={{
                  fontSize: "clamp(36px, 5vw, 48px)",
                  fontWeight: 700,
                  marginBottom: "24px",
                }}>
                  Навигация в собственной жизни
                </h2>
                
                <p style={{
                  fontSize: "20px",
                  color: "rgba(209, 213, 219, 1)",
                  marginBottom: "32px",
                  lineHeight: 1.6,
                }}>
                  Yauctor.ai — это когнитивный инструмент, который позволяет оставаться архитектором своего пути в эпоху, когда этот путь всё чаще формируется внешними силами.
                </p>
                
                <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginBottom: "40px" }}>
                  {["Динамическая модель личности", "Симуляция жизненных сценариев", "Объяснимый ИИ", "Персональная аналитика"].map((tag, i) => (
                    <span
                      key={i}
                      style={{
                        padding: "8px 16px",
                        borderRadius: "9999px",
                        backgroundColor: "rgba(255, 255, 255, 0.05)",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        fontSize: "14px",
                        fontWeight: 500,
                        backdropFilter: "blur(8px)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                      padding: "12px 32px",
                      borderRadius: "12px",
                      background: "linear-gradient(135deg, #8b5cf6, #2563eb)",
                      color: "#fff",
                      fontSize: "16px",
                      fontWeight: 600,
                      border: "none",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    Explore Now
                    <span>→</span>
                  </motion.button>
                  <span style={{ fontSize: "14px", color: "rgba(156, 163, 175, 1)" }}>
                    Создавайте, моделируйте, понимайте
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ position: "relative", padding: "128px 24px" }}>
        <div style={{ maxWidth: "1024px", margin: "0 auto", textAlign: "center" }}>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div style={{
              position: "absolute",
              top: "-80px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "384px",
              height: "384px",
              backgroundColor: "rgba(139, 92, 246, 0.1)",
              borderRadius: "50%",
              filter: "blur(64px)",
            }} />
            
            <h2 style={{
              fontSize: "clamp(36px, 5vw, 60px)",
              fontWeight: 700,
              marginBottom: "24px",
              position: "relative",
              zIndex: 10,
            }}>
              Готовы исследовать <span style={{
                background: "linear-gradient(90deg, #a78bfa, #06b6d4)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>возможные версии себя</span>?
            </h2>
            
            <p style={{
              fontSize: "20px",
              color: "rgba(209, 213, 219, 1)",
              marginBottom: "48px",
              maxWidth: "768px",
              margin: "0 auto 48px",
              lineHeight: 1.6,
            }}>
              Начните с создания своего цифрового аватара и смоделируйте первый сценарий уже сегодня.
            </p>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", alignItems: "center", justifyContent: "center" }}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  padding: "20px 40px",
                  borderRadius: "16px",
                  background: "linear-gradient(135deg, #8b5cf6, #2563eb)",
                  color: "#fff",
                  fontSize: "18px",
                  fontWeight: 600,
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  boxShadow: "0 20px 60px rgba(139, 92, 246, 0.3)",
                }}
              >
                <span>✦</span>
                Начать моделирование бесплатно
                <span style={{ transition: "transform 0.2s" }}>→</span>
              </motion.button>
              
              <Link 
                href="/demo" 
                style={{
                  padding: "20px 40px",
                  borderRadius: "16px",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  backgroundColor: "rgba(255, 255, 255, 0.05)",
                  backdropFilter: "blur(8px)",
                  color: "#fff",
                  fontSize: "18px",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                Посмотреть кейсы
              </Link>
            </div>
            
            <p style={{ fontSize: "14px", color: "rgba(107, 114, 128, 1)", marginTop: "32px" }}>
              Первые 14 дней бесплатно • Без кредитной карты
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ position: "relative", borderTop: "1px solid rgba(255, 255, 255, 0.1)", padding: "48px 24px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "32px", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #8b5cf6, #2563eb)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}>
                <span style={{ color: "#fff", fontSize: "16px" }}>✦</span>
              </div>
              <div>
                <span style={{ fontSize: "20px", fontWeight: 700 }}>Yauctor.ai</span>
                <p style={{ fontSize: "14px", color: "rgba(107, 114, 128, 1)" }}>Платформа для навигации в жизни</p>
              </div>
            </div>
            
            <div style={{ display: "flex", flexWrap: "wrap", gap: "32px", justifyContent: "center" }}>
              {["Privacy", "Terms", "Contact", "Careers", "Docs"].map((item) => (
                <a
                  key={item}
                  href="#"
                  style={{
                    color: "rgba(156, 163, 175, 1)",
                    fontSize: "14px",
                    fontWeight: 500,
                    textDecoration: "none",
                  }}
                >
                  {item}
                </a>
              ))}
            </div>
            
            <p style={{ fontSize: "14px", color: "rgba(107, 114, 128, 1)" }}>
              © {new Date().getFullYear()} Yauctor.ai. Все права защищены.
            </p>
          </div>
        </div>
      </footer>

      {/* Интерактивный курсор эффект */}
      <div 
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "384px",
          height: "384px",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 0,
          transform: `translate(${mousePosition.x - 192}px, ${mousePosition.y - 192}px)`,
          background: "radial-gradient(circle, rgba(139, 92, 246, 0.08) 0%, transparent 70%)",
          transition: "transform 0.1s ease-out",
        }}
      />
    </div>
  );
};

export default SolutionsPage;
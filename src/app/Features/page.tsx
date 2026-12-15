// app/features/page.tsx
"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export default function FeaturesPage() {
  const [activeFeature, setActiveFeature] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const features = [
    {
      id: 0,
      title: "AI Assistant",
      subtitle: "Интеллектуальный помощник",
      description: "Персональный AI-помощник Yauctor, который анализирует ваши симуляции, дает рекомендации и помогает принимать осознанные решения. Интегрирован с системой симуляции жизни для точного анализа сценариев.",
      image: "/img/4.png",
      screenshot: "/img/4.png",
      color: "#8B5CF6",
      points: [
        "Анализ симуляций в реальном времени",
        "Персонализированные рекомендации",
        "Ответы на вопросы о симуляциях",
        "Прогнозирование результатов"
      ]
    },
    {
      id: 1,
      title: "Life Dashboard",
      subtitle: "Панель управления жизнью",
      description: "Централизованная панель управления, где вы видите всю информацию о вашем прогрессе. Отслеживайте цели, ежедневные задачи и важные события в одном месте.",
      image: "/img/2.png",
      screenshot: "/img/2.png",
      color: "#10B981",
      points: [
        "Обзор текущего состояния",
        "Ежедневные размышления",
        "Фокус задачи дня",
        "Таймлайн и планирование"
      ]
    },
    {
      id: 2,
      title: "Home",
      subtitle: "Контроль над жизнью",
      description: "Мощный инструмент для симуляции различных жизненных сценариев. Используйте AI-рекомендации для моделирования решений и просмотра возможных результатов.",
      image: "/img/1.png",
      screenshot: "/img/3.png",
      color: "#3B82F6",
      points: [
        "AI-симуляции жизненных сценариев",
        "Прогресс целей 85%+",
        "Запуск 12+ симуляций",
        "Инструменты жизненного моделирования"
      ]
    },
    {
      id: 3,
      title: "Journey Tracking",
      subtitle: "Отслеживание пути",
      description: "Визуализация вашего личного развития и прогресса. Определите текущую фазу роста, отслеживайте изменения в продуктивности и энергии.",
      image: "/img/3.png",
      screenshot: "/img/3.png",
      color: "#F59E0B",
      points: [
        "Определение текущей фазы роста",
        "Мониторинг продуктивности +23%",
        "Тренды энергии и фокуса",
        "Временные линии и переломные моменты"
      ]
    },
    {
      id: 4,
      title: "Profile",
      subtitle: "Профиль",
      description: "Создайте свой AI-аватар для глубоких симуляций. Чем полнее профиль, тем точнее моделирование. Отслеживайте активность и достижения.",
      image: "/img/5.png",
      screenshot: "/img/5.png",
      color: "#EC4899",
      points: [
        "Профиль завершен на 85%",
        "23 активных дня",
        "12 симуляций запущено",
        "4/3 достижений разблокировано"
      ]
    }
  ];

  useEffect(() => {
    setIsLoading(false);
  }, []);

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { 
        duration: 0.8, 
        ease: "easeOut" as const
      }
    }
  };

  const staggerChildren = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const scaleUp = {
    hidden: { scale: 0.95, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <>
      <style>{`
        ::-webkit-scrollbar {
          width: 12px;
        }
        ::-webkit-scrollbar-track {
          background: #f1f1f1;
        }
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #a78bfa, #8b5cf6);
          border-radius: 10px;
          border: 2px solid #f1f1f1;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #8b5cf6, #7c3aed);
        }
        * {
          scrollbar-width: thin;
          scrollbar-color: #a78bfa #f1f1f1;
        }

        .feature-card {
          transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
        }
        .feature-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.1) !important;
        }

        .feature-tab {
          transition: all 0.3s ease;
          cursor: pointer;
        }
        .feature-tab:hover {
          transform: translateX(8px);
        }
      `}</style>

      <div style={{ minHeight: "100vh", background: "#fafafa" }}>
        {/* Header - Исправленный как в главной */}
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
        <section style={{ padding: "120px 40px 80px", background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", position: "relative" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto", textAlign: "center", position: "relative", zIndex: 2 }}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div style={{ 
                display: "inline-block",
                padding: "10px 24px",
                background: "rgba(255,255,255,0.15)",
                backdropFilter: "blur(10px)",
                borderRadius: "50px",
                marginBottom: "32px",
                border: "1px solid rgba(255,255,255,0.2)"
              }}>
                <span style={{ fontSize: "14px", fontWeight: "500", color: "#fff", letterSpacing: "0.05em" }}>
                  ВСЕ ВОЗМОЖНОСТИ
                </span>
              </div>
              
              <h1 style={{
                fontSize: "clamp(48px, 5vw, 72px)",
                fontWeight: "800",
                color: "#fff",
                lineHeight: "1.1",
                marginBottom: "24px",
                letterSpacing: "-0.03em",
              }}>
                Возьмите жизнь<br />под свой контроль
              </h1>
              
              <p style={{
                fontSize: "clamp(18px, 2vw, 22px)",
                color: "rgba(255,255,255,0.85)",
                lineHeight: "1.6",
                maxWidth: "800px",
                margin: "0 auto 48px",
                fontWeight: "400",
              }}>
                Life Control — это платформа для моделирования жизненных сценариев, 
                анализа решений и достижения целей с помощью искусственного интеллекта.
              </p>
              
              <div style={{ display: "flex", gap: "16px", justifyContent: "center" }}>
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    padding: "18px 40px",
                    background: "#fff",
                    color: "#764ba2",
                    border: "none",
                    borderRadius: "12px",
                    fontSize: "16px",
                    fontWeight: "600",
                    cursor: "pointer",
                  }}
                >
                  Начать симуляцию
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.2)" }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    padding: "18px 40px",
                    background: "transparent",
                    color: "#fff",
                    border: "2px solid rgba(255,255,255,0.3)",
                    borderRadius: "12px",
                    fontSize: "16px",
                    fontWeight: "600",
                    cursor: "pointer",
                  }}
                >
                  Смотреть демо
                </motion.button>
              </div>
            </motion.div>
          </div>
          
          {/* Decorative elements */}
          <div style={{
            position: "absolute",
            top: "50%",
            left: "10%",
            width: "300px",
            height: "300px",
            background: "radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)",
            borderRadius: "50%",
            filter: "blur(40px)",
          }} />
          <div style={{
            position: "absolute",
            bottom: "20%",
            right: "10%",
            width: "400px",
            height: "400px",
            background: "radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 70%)",
            borderRadius: "50%",
            filter: "blur(50px)",
          }} />
        </section>

        {/* Features Section */}
        <section style={{ padding: "80px 40px", background: "#fff", minHeight: "100vh" }}>
          <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
            {/* Feature Tabs */}
            <div style={{ 
              display: "flex", 
              gap: "20px", 
              marginBottom: "60px",
              overflowX: "auto",
              paddingBottom: "20px",
              scrollbarWidth: "none",
              msOverflowStyle: "none"
            }}>
              {features.map((feature, index) => (
                <motion.div
                  key={feature.id}
                  className="feature-tab"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveFeature(index)}
                  style={{
                    padding: "24px 32px",
                    background: activeFeature === index ? feature.color : "#f8f9fa",
                    borderRadius: "20px",
                    minWidth: "200px",
                    cursor: "pointer",
                    border: `2px solid ${activeFeature === index ? feature.color : "transparent"}`,
                    transition: "all 0.3s ease",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "12px",
                    background: activeFeature === index ? "#fff" : `${feature.color}15`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "16px",
                    border: `1px solid ${activeFeature === index ? "#fff" : `${feature.color}30`}`
                  }}>
                    <span style={{ 
                      fontSize: "20px", 
                      fontWeight: "700", 
                      color: activeFeature === index ? feature.color : feature.color 
                    }}>
                      {index + 1}
                    </span>
                  </div>
                  
                  <h3 style={{
                    fontSize: "18px",
                    fontWeight: "700",
                    color: activeFeature === index ? "#fff" : "#1a1a1a",
                    marginBottom: "8px",
                    textAlign: "center",
                  }}>
                    {feature.title}
                  </h3>
                  
                  <p style={{
                    fontSize: "14px",
                    color: activeFeature === index ? "rgba(255,255,255,0.9)" : "#666",
                    textAlign: "center",
                  }}>
                    {feature.subtitle}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Active Feature Detail */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFeature}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                style={{
                  background: "#fff",
                  borderRadius: "24px",
                  overflow: "hidden",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.08)",
                  border: `1px solid ${features[activeFeature].color}20`,
                  marginBottom: "60px",
                }}
              >
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: "600px" }}>
                  {/* Left Column - Content */}
                  <div style={{ padding: "60px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 }}
                    >
                      <div style={{ 
                        display: "inline-block",
                        padding: "8px 20px",
                        background: `${features[activeFeature].color}15`,
                        borderRadius: "50px",
                        marginBottom: "24px",
                        border: `1px solid ${features[activeFeature].color}30`
                      }}>
                        <span style={{ fontSize: "14px", fontWeight: "600", color: features[activeFeature].color }}>
                          ОСНОВНАЯ ФУНКЦИЯ
                        </span>
                      </div>
                      
                      <h2 style={{
                        fontSize: "clamp(36px, 4vw, 48px)",
                        fontWeight: "800",
                        color: "#1a1a1a",
                        marginBottom: "24px",
                        lineHeight: "1.1",
                      }}>
                        {features[activeFeature].title}
                      </h2>
                      
                      <p style={{
                        fontSize: "18px",
                        color: "#555",
                        lineHeight: "1.7",
                        marginBottom: "32px",
                      }}>
                        {features[activeFeature].description}
                      </p>
                      
                      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                        {features[activeFeature].points.map((point, i) => (
                          <motion.div 
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 + i * 0.1 }}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "12px",
                            }}
                          >
                            <div style={{
                              width: "8px",
                              height: "8px",
                              borderRadius: "50%",
                              background: features[activeFeature].color,
                              flexShrink: 0,
                            }} />
                            <span style={{ fontSize: "16px", color: "#555", fontWeight: "500" }}>
                              {point}
                            </span>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                  
                  {/* Right Column - Phone Mockup with Screenshot */}
                  <div style={{
                    background: "#f8f9fa",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "40px",
                    borderLeft: `1px solid ${features[activeFeature].color}20`,
                    position: "relative",
                    overflow: "hidden",
                  }}>
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0, rotate: -5 }}
                      animate={{ scale: 1, opacity: 1, rotate: 0 }}
                      transition={{ delay: 0.3, type: "spring" }}
                      style={{
                        width: "300px",
                        height: "600px",
                        borderRadius: "40px",
                        background: "#000",
                        padding: "12px",
                        boxShadow: `0 30px 60px ${features[activeFeature].color}40`,
                        position: "relative",
                        overflow: "hidden",
                        zIndex: 2,
                      }}
                    >
                      {/* Phone Screen with Screenshot */}
                      <div style={{
                        width: "100%",
                        height: "100%",
                        borderRadius: "28px",
                        overflow: "hidden",
                        position: "relative",
                        background: "#fff",
                      }}>
                        {/* Если есть реальный скриншот, используем его */}
                        <div style={{
                          width: "100%",
                          height: "100%",
                          backgroundImage: `url(${features[activeFeature].screenshot})`,
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                          backgroundRepeat: "no-repeat",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}>
                          {/* Если нет скриншота, показываем заглушку с названием функции */}
                          {!features[activeFeature].screenshot && (
                            <div style={{ 
                              textAlign: "center", 
                              padding: "40px",
                              background: `linear-gradient(135deg, ${features[activeFeature].color}40, ${features[activeFeature].color}20)`
                            }}>
                              <div style={{ 
                                fontSize: "14px", 
                                opacity: 0.8, 
                                marginBottom: "12px",
                                color: features[activeFeature].color,
                                fontWeight: "600"
                              }}>
                                {features[activeFeature].subtitle}
                              </div>
                              <div style={{
                                fontSize: "28px",
                                fontWeight: "700",
                                color: features[activeFeature].color
                              }}>
                                {features[activeFeature].title}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      {/* Phone Notch */}
                      <div style={{
                        position: "absolute",
                        top: "12px",
                        left: "50%",
                        transform: "translateX(-50%)",
                        width: "140px",
                        height: "30px",
                        background: "#000",
                        borderRadius: "0 0 20px 20px",
                        zIndex: 3,
                      }} />
                      
                      {/* Phone Side Button */}
                      <div style={{
                        position: "absolute",
                        left: "-4px",
                        top: "120px",
                        width: "4px",
                        height: "40px",
                        background: "#333",
                        borderRadius: "2px 0 0 2px",
                      }} />
                    </motion.div>
                    
                    {/* Decorative Background Elements */}
                    <div style={{
                      position: "absolute",
                      top: "-100px",
                      right: "-100px",
                      width: "400px",
                      height: "400px",
                      borderRadius: "50%",
                      background: `${features[activeFeature].color}10`,
                      filter: "blur(60px)",
                    }} />
                    <div style={{
                      position: "absolute",
                      bottom: "-100px",
                      left: "-100px",
                      width: "300px",
                      height: "300px",
                      borderRadius: "50%",
                      background: `${features[activeFeature].color}05`,
                      filter: "blur(40px)",
                    }} />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Feature Navigation */}
            <div style={{ 
              display: "flex", 
              justifyContent: "space-between", 
              alignItems: "center",
              marginTop: "40px"
            }}>
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: `${features[activeFeature].color}20` }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveFeature(prev => prev > 0 ? prev - 1 : features.length - 1)}
                style={{
                  padding: "16px 32px",
                  background: "transparent",
                  color: features[activeFeature].color,
                  border: `2px solid ${features[activeFeature].color}`,
                  borderRadius: "12px",
                  fontSize: "16px",
                  fontWeight: "600",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                ← Предыдущая
              </motion.button>
              
              <div style={{ display: "flex", gap: "8px" }}>
                {features.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveFeature(index)}
                    style={{
                      width: "12px",
                      height: "12px",
                      borderRadius: "50%",
                      background: activeFeature === index ? features[activeFeature].color : "#e5e7eb",
                      border: "none",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                    }}
                  />
                ))}
              </div>
              
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: features[activeFeature].color }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveFeature(prev => prev < features.length - 1 ? prev + 1 : 0)}
                style={{
                  padding: "16px 32px",
                  background: features[activeFeature].color,
                  color: "#fff",
                  border: "none",
                  borderRadius: "12px",
                  fontSize: "16px",
                  fontWeight: "600",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                Следующая →
              </motion.button>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section style={{ padding: "80px 40px", background: "#000" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerChildren}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                gap: "40px",
                textAlign: "center",
              }}
            >
              {[
                { value: "12k+", label: "Активных пользователей" },
                { value: "85%", label: "Прогресс целей в среднем" },
                { value: "23", label: "Активных дня у пользователей" },
                { value: "4.8", label: "Рейтинг приложения" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  style={{ padding: "40px" }}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: index * 0.1, type: "spring" }}
                    style={{
                      fontSize: "clamp(48px, 5vw, 64px)",
                      fontWeight: "800",
                      color: "#8b5cf6",
                      marginBottom: "16px",
                      display: "inline-block",
                    }}
                  >
                    {stat.value}
                  </motion.div>
                  <p style={{
                    fontSize: "18px",
                    color: "rgba(255,255,255,0.7)",
                    fontWeight: "500",
                  }}>
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section style={{ padding: "120px 40px", background: "linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)" }}>
          <div style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 style={{
                fontSize: "clamp(40px, 5vw, 56px)",
                fontWeight: "800",
                color: "#1a1a1a",
                marginBottom: "24px",
                lineHeight: "1.1",
              }}>
                Готовы взять жизнь под контроль?
              </h2>
              
              <p style={{
                fontSize: "20px",
                color: "#555",
                lineHeight: "1.6",
                marginBottom: "48px",
                maxWidth: "600px",
                margin: "0 auto 48px",
              }}>
                Присоединяйтесь к тысячам пользователей, которые уже используют 
                Life Control для моделирования решений и достижения целей.
              </p>
              
              <div style={{ display: "flex", gap: "20px", justifyContent: "center" }}>
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 15px 40px rgba(139, 92, 246, 0.3)" }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    padding: "20px 48px",
                    background: "#8b5cf6",
                    color: "#fff",
                    border: "none",
                    borderRadius: "16px",
                    fontSize: "18px",
                    fontWeight: "600",
                    cursor: "pointer",
                  }}
                >
                  Начать бесплатно
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05, borderColor: "#8b5cf6" }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    padding: "20px 48px",
                    background: "transparent",
                    color: "#8b5cf6",
                    border: "2px solid #8b5cf6",
                    borderRadius: "16px",
                    fontSize: "18px",
                    fontWeight: "600",
                    cursor: "pointer",
                  }}
                >
                  Запросить демо
                </motion.button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer
          style={{
            background: "#1a1a1a",
            padding: "60px 40px 40px",
            borderTop: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "60px",
              marginBottom: "60px",
            }}>
              <div>
                <div style={{ fontSize: "28px", fontWeight: "700", color: "#fff", marginBottom: "24px" }}>Life Control</div>
                <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.6)", lineHeight: "1.6", maxWidth: "300px" }}>
                  Платформа для моделирования жизненных сценариев и принятия решений с помощью AI.
                </p>
              </div>
              
              <div>
                <h4 style={{ fontSize: "16px", fontWeight: "600", color: "#fff", marginBottom: "24px", letterSpacing: "0.05em" }}>ПРОДУКТ</h4>
                <ul style={{ listStyle: "none", padding: 0 }}>
                  {["Функции", "Цены", "Приложения", "Интеграции"].map((item) => (
                    <li key={item} style={{ marginBottom: "12px" }}>
                      <a style={{ fontSize: "15px", color: "rgba(255,255,255,0.6)", textDecoration: "none", cursor: "pointer" }}>
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 style={{ fontSize: "16px", fontWeight: "600", color: "#fff", marginBottom: "24px", letterSpacing: "0.05em" }}>КОМПАНИЯ</h4>
                <ul style={{ listStyle: "none", padding: 0 }}>
                  {["О нас", "Блог", "Карьера", "Контакты"].map((item) => (
                    <li key={item} style={{ marginBottom: "12px" }}>
                      <a style={{ fontSize: "15px", color: "rgba(255,255,255,0.6)", textDecoration: "none", cursor: "pointer" }}>
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 style={{ fontSize: "16px", fontWeight: "600", color: "#fff", marginBottom: "24px", letterSpacing: "0.05em" }}>РЕСУРСЫ</h4>
                <ul style={{ listStyle: "none", padding: 0 }}>
                  {["Документация", "Поддержка", "API", "Сообщество"].map((item) => (
                    <li key={item} style={{ marginBottom: "12px" }}>
                      <a style={{ fontSize: "15px", color: "rgba(255,255,255,0.6)", textDecoration: "none", cursor: "pointer" }}>
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div style={{
              paddingTop: "40px",
              borderTop: "1px solid rgba(255,255,255,0.1)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "20px",
            }}>
              <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.5)" }}>
                © 2026 Life Control. Все права защищены.
              </p>
              <div style={{ display: "flex", gap: "24px" }}>
                {["Политика", "Условия", "Конфиденциальность"].map((item) => (
                  <a key={item} style={{ fontSize: "14px", color: "rgba(255,255,255,0.5)", textDecoration: "none", cursor: "pointer" }}>
                    {item}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
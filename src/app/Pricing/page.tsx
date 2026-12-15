"use client";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Link from "next/link";

const PricingPage = () => {
  const plans = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      description: "Для первого знакомства с платформой",
      features: [
        "Создание цифрового аватара",
        "2 симуляции в месяц (базовые)",
        "Просмотр текущего состояния модели",
        "История изменений за 30 дней",
        "Доступ к сообществу Yauctor",
      ],
      cta: "Начать бесплатно",
      accent: false,
      color: "from-gray-100 to-white",
    },
    {
      name: "Premium",
      price: "$9.99",
      period: "в месяц",
      description: "Для глубокого исследования жизненных путей",
      features: [
        "Всё из Free тарифа",
        "Неограниченные симуляции",
        "Углублённый анализ последствий",
        "Сравнение до 5 альтернативных путей",
        "Полная история эволюции аватара",
        "Детализация по временным отрезкам",
        "Приоритетная поддержка",
      ],
      cta: "Выбрать Premium",
      accent: true,
      color: "from-purple-50 to-white",
    },
    {
      name: "Pro",
      price: "$19.99",
      period: "в месяц",
      description: "Для максимальной осознанности и интеграции",
      features: [
        "Всё из Premium тарифа",
        "Биологический уровень (сон, энергия, активность)",
        "Психологический анализ паттернов",
        "Расширенные когнитивные симуляции",
        "Экспорт данных (PDF, JSON)",
        "Интеграция с внешними данными",
        "Ранний доступ к новым функциям",
        "Персональный онбординг",
      ],
      cta: "Выбрать Pro",
      accent: false,
      color: "from-gray-50 to-white",
    },
  ];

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

        .card {
          transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
        }
        .card:hover {
          transform: translateY(-12px) scale(1.03);
          box-shadow: 0 30px 60px rgba(0,0,0,0.15) !important;
        }
      `}</style>

      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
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
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          style={{
            padding: "120px 40px 80px",
            background: "linear-gradient(135deg, #000000 0%, #1a1a2e 100%)",
            position: "relative",
          }}
        >
          {/* Decorative elements */}
          <div style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "100%",
            height: "100%",
            background: "radial-gradient(circle at 30% 50%, rgba(139, 92, 246, 0.15) 0%, transparent 50%)",
          }} />
          
          <div style={{
            maxWidth: "1200px",
            margin: "0 auto",
            textAlign: "center",
            position: "relative",
            zIndex: 1,
          }}>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <div style={{
                display: "inline-block",
                padding: "8px 20px",
                background: "rgba(139, 92, 246, 0.2)",
                borderRadius: "100px",
                fontSize: "14px",
                fontWeight: "500",
                color: "#a78bfa",
                marginBottom: "24px",
                letterSpacing: "0.05em",
              }}>
                ТАРИФЫ
              </div>
              
              <h1 style={{
                fontSize: "clamp(48px, 5vw, 72px)",
                fontWeight: "700",
                color: "#fff",
                lineHeight: "1.1",
                marginBottom: "24px",
                letterSpacing: "-0.03em",
              }}>
                Выберите свой путь с <span style={{ color: "#8b5cf6" }}>Yauctor.ai</span>
              </h1>
              
              <p style={{
                fontSize: "clamp(18px, 2vw, 22px)",
                color: "rgba(255, 255, 255, 0.7)",
                lineHeight: "1.6",
                maxWidth: "800px",
                margin: "0 auto 48px",
                fontWeight: "400",
              }}>
                Платформа для моделирования жизненных решений. 
                Начните с бесплатного тарифа или откройте полную глубину анализа с Premium и Pro.
              </p>
            </motion.div>
          </div>
        </motion.section>

        {/* Pricing Cards Section */}
        <section style={{
          padding: "80px 40px 120px",
          background: "#fff",
          position: "relative",
        }}>
          <div style={{
            maxWidth: "1400px",
            margin: "0 auto",
          }}>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
              gap: "40px",
              marginBottom: "80px",
            }}>
              {plans.map((plan, index) => (
                <motion.div
                  key={plan.name}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.15 }}
                  className="card"
                  style={{
                    borderRadius: "24px",
                    overflow: "hidden",
                    border: plan.accent ? "2px solid #8b5cf6" : "1px solid rgba(0,0,0,0.08)",
                    background: "#fff",
                    boxShadow: plan.accent 
                      ? "0 20px 40px rgba(139, 92, 246, 0.15)" 
                      : "0 10px 30px rgba(0,0,0,0.08)",
                    transform: plan.accent ? "scale(1.02)" : "scale(1)",
                  }}
                >
                  {/* Card Header */}
                  <div style={{
                    padding: "40px 40px 32px",
                    background: plan.accent 
                      ? "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)" 
                      : "#fafafa",
                    color: plan.accent ? "#fff" : "#1d1d1f",
                  }}>
                    <div style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      marginBottom: "20px",
                    }}>
                      <h3 style={{
                        fontSize: "32px",
                        fontWeight: "700",
                        letterSpacing: "-0.02em",
                      }}>
                        {plan.name}
                      </h3>
                      {plan.accent && (
                        <div style={{
                          padding: "6px 16px",
                          background: "rgba(255,255,255,0.2)",
                          borderRadius: "100px",
                          fontSize: "14px",
                          fontWeight: "600",
                          backdropFilter: "blur(4px)",
                        }}>
                          Популярный
                        </div>
                      )}
                    </div>
                    
                    <p style={{
                      fontSize: "16px",
                      opacity: plan.accent ? 0.9 : 0.7,
                      marginBottom: "32px",
                    }}>
                      {plan.description}
                    </p>
                    
                    <div style={{
                      display: "flex",
                      alignItems: "baseline",
                      gap: "8px",
                    }}>
                      <span style={{
                        fontSize: "64px",
                        fontWeight: "800",
                        lineHeight: "1",
                      }}>
                        {plan.price}
                      </span>
                      {plan.period !== "forever" && (
                        <span style={{
                          fontSize: "18px",
                          opacity: 0.8,
                          fontWeight: "500",
                        }}>
                          / {plan.period}
                        </span>
                      )}
                    </div>
                    
                    {plan.period === "forever" && (
                      <p style={{
                        fontSize: "14px",
                        opacity: 0.8,
                        marginTop: "8px",
                        fontWeight: "500",
                      }}>
                        Бесплатно навсегда
                      </p>
                    )}
                  </div>
                  
                  {/* Card Body */}
                  <div style={{ padding: "40px" }}>
                    <motion.button
                      whileHover={{ scale: 1.05, boxShadow: plan.accent ? "0 8px 30px rgba(139, 92, 246, 0.5)" : "0 8px 30px rgba(0,0,0,0.1)" }}
                      whileTap={{ scale: 0.98 }}
                      style={{
                        width: "100%",
                        padding: "18px 32px",
                        background: plan.accent ? "#8b5cf6" : "#000",
                        color: "#fff",
                        border: "none",
                        borderRadius: "12px",
                        fontSize: "16px",
                        fontWeight: "600",
                        cursor: "pointer",
                        marginBottom: "40px",
                        boxShadow: plan.accent ? "0 4px 20px rgba(139, 92, 246, 0.4)" : "none",
                      }}
                    >
                      {plan.cta}
                    </motion.button>
                    
                    <div style={{
                      borderTop: "1px solid rgba(0,0,0,0.08)",
                      paddingTop: "32px",
                    }}>
                      <h4 style={{
                        fontSize: "18px",
                        fontWeight: "600",
                        color: "#1d1d1f",
                        marginBottom: "24px",
                      }}>
                        Что входит:
                      </h4>
                      
                      <ul style={{
                        listStyle: "none",
                        padding: 0,
                        margin: 0,
                        display: "flex",
                        flexDirection: "column",
                        gap: "16px",
                      }}>
                        {plan.features.map((feature, idx) => (
                          <motion.li
                            key={idx}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 + idx * 0.05 }}
                            style={{
                              display: "flex",
                              alignItems: "flex-start",
                              gap: "12px",
                              fontSize: "16px",
                              color: "#6e6e73",
                            }}
                          >
                            <div style={{
                              width: "20px",
                              height: "20px",
                              borderRadius: "50%",
                              background: plan.accent ? "#8b5cf6" : "#000",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0,
                              marginTop: "2px",
                            }}>
                              <Check size={12} color="#fff" />
                            </div>
                            <span>{feature}</span>
                          </motion.li>
                        ))}
                      </ul>
                      
                      {plan.name === "Pro" && (
                        <div style={{
                          marginTop: "32px",
                          padding: "16px",
                          background: "rgba(139, 92, 246, 0.05)",
                          borderRadius: "12px",
                          fontSize: "14px",
                          color: "#6e6e73",
                        }}>
                          *Интеграция с Apple Health, Google Fit и другими источниками данных
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            {/* FAQ Section */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              style={{
                maxWidth: "800px",
                margin: "0 auto",
                padding: "80px 20px 0",
                borderTop: "1px solid rgba(0,0,0,0.08)",
              }}
            >
              <h2 style={{
                fontSize: "clamp(32px, 4vw, 48px)",
                fontWeight: "700",
                color: "#1d1d1f",
                textAlign: "center",
                marginBottom: "48px",
                letterSpacing: "-0.02em",
              }}>
                Частые вопросы
              </h2>
              
              <div style={{
                display: "flex",
                flexDirection: "column",
                gap: "32px",
              }}>
                {[
                  {
                    q: "Можно ли отменить подписку?",
                    a: "Да, в любой момент. После отмены доступ к Premium/Pro функциям сохранится до конца оплаченного периода."
                  },
                  {
                    q: "Есть ли скидки для студентов?",
                    a: "Да, студенты могут получить скидку 50% на Premium и Pro тарифы. Для активации требуется подтверждение статуса."
                  },
                  {
                    q: "Что происходит с данными аватара при отмене?",
                    a: "Все ваши данные сохраняются. При возобновлении подписки история и модель будут восстановлены."
                  },
                  {
                    q: "Можно ли сменить тариф позже?",
                    a: "Да, вы можете в любой момент перейти на более высокий или низкий тариф. Разница в стоимости будет пересчитана пропорционально."
                  }
                ].map((faq, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    style={{
                      padding: "24px",
                      background: "#fafafa",
                      borderRadius: "16px",
                    }}
                  >
                    <h3 style={{
                      fontSize: "18px",
                      fontWeight: "600",
                      color: "#1d1d1f",
                      marginBottom: "12px",
                    }}>
                      {faq.q}
                    </h3>
                    <p style={{
                      fontSize: "16px",
                      color: "#6e6e73",
                      lineHeight: "1.6",
                    }}>
                      {faq.a}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section style={{
          padding: "120px 40px",
          background: "linear-gradient(135deg, #000000 0%, #1a1a2e 100%)",
          textAlign: "center",
        }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{
              maxWidth: "800px",
              margin: "0 auto",
            }}
          >
            <h2 style={{
              fontSize: "clamp(40px, 5vw, 56px)",
              fontWeight: "700",
              color: "#fff",
              lineHeight: "1.1",
              marginBottom: "24px",
              letterSpacing: "-0.02em",
            }}>
              Начните моделировать свои<br />жизненные решения уже сегодня
            </h2>
            
            <p style={{
              fontSize: "18px",
              color: "rgba(255, 255, 255, 0.7)",
              marginBottom: "48px",
              lineHeight: "1.6",
              maxWidth: "600px",
              margin: "0 auto 48px",
            }}>
              Присоединяйтесь к тысячам пользователей, которые уже исследуют альтернативные жизненные пути с Yauctor.ai
            </p>
            
            <div style={{
              display: "flex",
              gap: "16px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}>
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 8px 30px rgba(139, 92, 246, 0.5)" }}
                whileTap={{ scale: 0.98 }}
                style={{
                  padding: "18px 40px",
                  background: "#8b5cf6",
                  color: "#fff",
                  border: "none",
                  borderRadius: "12px",
                  fontSize: "16px",
                  fontWeight: "600",
                  cursor: "pointer",
                  boxShadow: "0 4px 20px rgba(139, 92, 246, 0.4)",
                }}
              >
                Создать аватара бесплатно
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05, borderColor: "rgba(255,255,255,0.8)" }}
                whileTap={{ scale: 0.98 }}
                style={{
                  padding: "18px 40px",
                  background: "transparent",
                  color: "#fff",
                  border: "1px solid rgba(255,255,255,0.15)",
                  borderRadius: "12px",
                  fontSize: "16px",
                  fontWeight: "600",
                  cursor: "pointer",
                  backdropFilter: "blur(4px)",
                }}
              >
                Запросить демо
              </motion.button>
            </div>
            
            <p style={{
              fontSize: "14px",
              color: "rgba(255, 255, 255, 0.5)",
              marginTop: "24px",
            }}>
              Без привязки карты. Отмена в любой момент.
            </p>
          </motion.div>
        </section>

        {/* Footer */}
        <footer
          style={{
            background: "#f5f5f7",
            padding: "40px",
            borderTop: "1px solid rgba(0,0,0,0.08)",
          }}
        >
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "20px",
            }}
          >
            <p style={{ fontSize: "13px", color: "#86868b", fontWeight: "400" }}>© 2026 Yauctor.ai. Все права защищены.</p>
            <div style={{ display: "flex", gap: "24px" }}>
              {["Privacy", "Terms", "Contact"].map((item) => (
                <a
                  key={item}
                  href="#"
                  style={{
                    fontSize: "13px",
                    color: "#86868b",
                    textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default PricingPage;
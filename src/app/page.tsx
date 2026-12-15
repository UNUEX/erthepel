"use client";
import React, { useState } from "react";
import { motion } from "framer-motion"; // Добавляем Framer Motion
import BlogSection from "@/components/BlogSection"; 
import Link from "next/link"; 

//import dynamic from "next/dynamic";

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
    const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
    setMousePosition({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
  };

    //const Scene = dynamic(() => import("@/components/Scene"), {
    // ssr: false, });

  // Варианты анимации появления
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { 
      duration: 0.8, 
      ease: "easeOut" as const   // ← добавляем as const
    }
  }
};

  const staggerChildren = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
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

        /* Плавные переходы для карточек */
        .card {
          transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
        }
        .card:hover {
          transform: translateY(-12px) scale(1.03);
          box-shadow: 0 30px 60px rgba(0,0,0,0.15) !important;
        }
      `}</style>

      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Header */}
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

{/* Cinematic Minimalist Hero Section with Side Framers */}
        <section
          style={{
            height: "90vh",
            width: "100%",
            position: "relative",
            display: "flex",
            alignItems: "flex-end", 
            justifyContent: "flex-start",
            overflow: "hidden",
            background: "#000",
          }}
        >
          {/* Background Visual */}
          <motion.div
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: "url('/img/hero3.png')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />

          {/* Левая и правая темные границы (Виньетка/Side Masks) */}
          <div 
            style={{ 
              position: "absolute", 
              inset: 0, 
              background: "linear-gradient(to right, rgba(0,0,0,0.8) 0%, transparent 15%, transparent 85%, rgba(0,0,0,0.8) 100%)",
              zIndex: 1
            }} 
          />

          {/* Нижний градиент для мягкого перехода текста */}
          <div 
            style={{ 
              position: "absolute", 
              inset: 0, 
              background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 40%)",
              zIndex: 1
            }} 
          />

          {/* Декоративный элемент: Тонкая вертикальная линия слева */}
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "120px" }}
            transition={{ duration: 1.5, delay: 0.5 }}
            style={{
              position: "absolute",
              left: "40px",
              bottom: "80px",
              width: "1px",
              background: "linear-gradient(to bottom, transparent, rgba(255,255,255,0.3), transparent)",
              zIndex: 2
            }}
          />

          {/* Текстовый блок */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2 }}
            style={{
              position: "relative",
              zIndex: 2,
              padding: "0 0 80px 80px",
            }}
          >
            <h2
              style={{
                fontSize: "clamp(40px, 5vw, 64px)",
                fontWeight: "600",
                color: "#fff",
                lineHeight: "1.1",
                letterSpacing: "-0.03em",
                marginBottom: "12px",
                whiteSpace: "nowrap"
              }}
            >
              Чистый старт
            </h2>
            
            <p
              style={{
                fontSize: "16px",
                color: "rgba(255, 255, 255, 0.4)",
                fontWeight: "400",
                letterSpacing: "0.15em",
                marginBottom: "32px",
                textTransform: "uppercase"
              }}
            >
              Ваша история начинается здесь
            </p>

            <motion.button
              whileHover={{ scale: 1.05, borderColor: "rgba(255,255,255,0.8)" }}
              whileTap={{ scale: 0.98 }}
              style={{
                padding: "10px 32px",
                background: "transparent",
                color: "#fff",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: "100px",
                fontSize: "12px",
                fontWeight: "500",
                letterSpacing: "0.05em",
                cursor: "pointer",
                transition: "all 0.3s ease",
                backdropFilter: "blur(4px)"
              }}
            >
              ИССЛЕДОВАТЬ
            </motion.button>
          </motion.div>

          {/* Декоративный элемент: Индикатор скролла или номер страницы справа */}
          <div style={{
            position: "absolute",
            right: "40px",
            bottom: "80px",
            zIndex: 2,
            color: "rgba(255,255,255,0.3)",
            fontSize: "12px",
            fontWeight: "300",
            letterSpacing: "0.2em",
            writingMode: "vertical-rl"
          }}>
            SCROLL DOWN — 01
          </div>
        </section>

        {/* Cards Section */}
        <section style={{ padding: "120px 40px", background: "#fff" }}>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerChildren}
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "48px",
            }}
          >
            {[
              {
                title: "Инновации",
                description: "Современные решения для вашего бизнеса. Технологии будущего уже сегодня.",
                image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
              },
              {
                title: "Качество",
                description: "Высокие стандарты во всем. Мы создаем продукты, которым можно доверять.",
                image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
              },
              {
                title: "Поддержка",
                description: "Всегда на связи. Наша команда готова помочь вам в любое время.",
                image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="card"
                style={{
                  borderRadius: "16px",
                  background: "#fafafa",
                  overflow: "hidden",
                  cursor: "pointer",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                }}
                whileHover={{ scale: 1.03, y: -12 }}
              >
                <div style={{ width: "100%", height: "200px", overflow: "hidden" }}>
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "transform 0.5s ease",
                    }}
                  />
                </div>
                <div style={{ padding: "32px" }}>
                  <h3
                    style={{
                      fontSize: "28px",
                      fontWeight: "600",
                      color: "#1d1d1f",
                      marginBottom: "16px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "16px",
                      color: "#6e6e73",
                      lineHeight: "1.6",
                      fontWeight: "400",
                    }}
                  >
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Feature Showcase */}
        <section style={{ padding: "0", background: "#000", position: "relative", overflow: "hidden" }}>
          <div
            style={{
              maxWidth: "1400px",
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              minHeight: "600px",
              alignItems: "center",
            }}
          >
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              style={{ padding: "80px 60px", color: "#fff" }}
            >
              <div
                style={{
                  display: "inline-block",
                  padding: "8px 16px",
                  background: "rgba(139, 92, 246, 0.2)",
                  borderRadius: "20px",
                  fontSize: "13px",
                  fontWeight: "500",
                  color: "#a78bfa",
                  marginBottom: "24px",
                }}
              >
                НОВАЯ ФУНКЦИЯ
              </div>
              <h2
                style={{
                  fontSize: "clamp(36px, 4vw, 56px)",
                  fontWeight: "700",
                  lineHeight: "1.1",
                  marginBottom: "24px",
                  letterSpacing: "-0.03em",
                }}
              >
                Революция в<br />вашем бизнесе
              </h2>
              <p
                style={{
                  fontSize: "18px",
                  lineHeight: "1.7",
                  color: "rgba(255, 255, 255, 0.7)",
                  marginBottom: "32px",
                  maxWidth: "480px",
                }}
              >
                Откройте новые возможности с нашей платформой...
              </p>
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 8px 30px rgba(139, 92, 246, 0.5)" }}
                whileTap={{ scale: 0.97 }}
                style={{
                  padding: "14px 32px",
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
                Узнать больше
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1 }}
              style={{ height: "100%", position: "relative", overflow: "hidden" }}
            >
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%) rotate(-5deg)",
                  width: "90%",
                  height: "80%",
                  borderRadius: "24px",
                  overflow: "hidden",
                  boxShadow: "0 20px 60px rgba(139, 92, 246, 0.3)",
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80"
                  alt="Dashboard"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Mobile Showcase */}
        <section
          style={{
            padding: "120px 40px",
            background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              maxWidth: "1400px",
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "1fr 1.2fr",
              gap: "80px",
              alignItems: "center",
            }}
          >
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              style={{ paddingLeft: "40px" }}
            >
              <div
                style={{
                  display: "inline-block",
                  padding: "8px 16px",
                  background: "rgba(139, 92, 246, 0.15)",
                  borderRadius: "20px",
                  fontSize: "13px",
                  fontWeight: "600",
                  color: "#7c3aed",
                  marginBottom: "24px",
                }}
              >
                МОБИЛЬНОЕ ПРИЛОЖЕНИЕ
              </div>
              <h2
                style={{
                  fontSize: "clamp(42px, 5vw, 64px)",
                  fontWeight: "700",
                  lineHeight: "1.1",
                  marginBottom: "28px",
                  letterSpacing: "-0.03em",
                  color: "#1d1d1f",
                }}
              >
                Всегда под рукой
              </h2>
              <p style={{ fontSize: "20px", lineHeight: "1.6", color: "#6e6e73", marginBottom: "20px", maxWidth: "500px" }}>
                Управляйте своим бизнесом из любой точки мира...
              </p>
              <ul style={{ listStyle: "none", padding: 0, marginBottom: "40px" }}>
                {["Синхронизация в реальном времени", "Работа офлайн", "Защита данных"].map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.2 }}
                    style={{
                      fontSize: "16px",
                      color: "#1d1d1f",
                      marginBottom: "16px",
                      paddingLeft: "32px",
                      position: "relative",
                    }}
                  >
                    <span style={{ position: "absolute", left: 0, color: "#8b5cf6", fontWeight: "700", fontSize: "20px" }}>✓</span>
                    {item}
                  </motion.li>
                ))}
              </ul>
              <div style={{ display: "flex", gap: "16px" }}>
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    padding: "16px 32px",
                    background: "#000",
                    color: "#fff",
                    border: "none",
                    borderRadius: "12px",
                    fontSize: "16px",
                    fontWeight: "600",
                    cursor: "pointer",
                  }}
                >
                  App Store
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    padding: "16px 32px",
                    background: "#fff",
                    color: "#000",
                    border: "2px solid #000",
                    borderRadius: "12px",
                    fontSize: "16px",
                    fontWeight: "600",
                    cursor: "pointer",
                  }}
                >
                  Google Play
                </motion.button>
              </div>
            </motion.div>

            {/* Phone Mockups with 3D tilt */}
            <div
              style={{
                position: "relative",
                height: "600px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                perspective: "1400px",
              }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              {/* Phone 1 */}
              <motion.div
                animate={{
                  rotateY: mousePosition.x * 18 - 10,
                  rotateX: -mousePosition.y * 18,
                  translateZ: 60,
                }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                style={{
                  position: "absolute",
                  left: "5%",
                  top: "10%",
                  width: "280px",
                  height: "570px",
                  background: "#000",
                  borderRadius: "48px",
                  padding: "12px",
                  boxShadow: "0 40px 80px rgba(0,0,0,0.3)",
                  transformStyle: "preserve-3d",
                  zIndex: 1,
                }}
              >
                <div style={{ width: "100%", height: "100%", borderRadius: "38px", overflow: "hidden", background: "#fff" }}>
                  <img
                    src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80"
                    alt="App Screen"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div
                  style={{
                    position: "absolute",
                    top: "18px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: "120px",
                    height: "30px",
                    background: "#000",
                    borderRadius: "0 0 20px 20px",
                    zIndex: 2,
                  }}
                />
              </motion.div>

              {/* Phone 2 */}
              <motion.div
                animate={{
                  rotateY: mousePosition.x * 25 + 8,
                  rotateX: -mousePosition.y * 25,
                  translateZ: 90,
                }}
                transition={{ type: "spring", stiffness: 180, damping: 22 }}
                style={{
                  position: "absolute",
                  right: "0%",
                  top: "5%",
                  width: "280px",
                  height: "570px",
                  background: "#000",
                  borderRadius: "48px",
                  padding: "12px",
                  boxShadow: "0 50px 100px rgba(0,0,0,0.35)",
                  transformStyle: "preserve-3d",
                  zIndex: 2,
                }}
              >
                <div style={{ width: "100%", height: "100%", borderRadius: "38px", overflow: "hidden", background: "#fff" }}>
                  <img
                    src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80"
                    alt="App Screen"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div
                  style={{
                    position: "absolute",
                    top: "18px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: "120px",
                    height: "30px",
                    background: "#000",
                    borderRadius: "0 0 20px 20px",
                    zIndex: 2,
                  }}
                />
              </motion.div>

              {/* Decorative blurred circles */}
              <motion.div
                animate={{ translateZ: mousePosition.y * 40 }}
                transition={{ type: "spring", stiffness: 100 }}
                style={{
                  position: "absolute",
                  bottom: "10%",
                  left: "20%",
                  width: "100px",
                  height: "100px",
                  background: "rgba(139, 92, 246, 0.15)",
                  borderRadius: "50%",
                  filter: "blur(25px)",
                }}
              />
              <motion.div
                animate={{ translateZ: -mousePosition.y * 40 }}
                transition={{ type: "spring", stiffness: 100 }}
                style={{
                  position: "absolute",
                  top: "5%",
                  right: "10%",
                  width: "150px",
                  height: "150px",
                  background: "rgba(168, 85, 247, 0.12)",
                  borderRadius: "50%",
                  filter: "blur(35px)",
                }}
              />
            </div>
          </div>
        </section>

         <BlogSection />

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
            <p style={{ fontSize: "13px", color: "#86868b", fontWeight: "400" }}>© 2026 Brand. All rights reserved.</p>
            <div style={{ display: "flex", gap: "24px" }}>
              {["Privacy", "Terms", "Contact"].map((item) => (
                <a
                  key={item}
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
              {/*<Scene />*/}
      </div>
    </>
  );
}
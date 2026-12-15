"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRef, useEffect } from "react";

const ProductsPage = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.8;
    }
  }, []);

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" as const }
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

  const products = [
    {
      title: "Цифровой аватар",
      description: "Динамическая модель вашей личности, которая эволюционирует вместе с вами. Отслеживает состояние, ценности, паттерны поведения и жизненный контекст.",
      features: ["Персонализированная модель", "Непрерывное обновление", "Без оценок и ярлыков"],
      color: "#a78bfa",
      icon: "👤",
      gradient: "linear-gradient(135deg, #8b5cf6, #7c3aed)"
    },
    {
      title: "Симуляция жизненных путей",
      description: "Моделируйте альтернативные сценарии развития событий. Увидьте последствия решений до их принятия.",
      features: ["Сравнение путей", "Долгосрочные эффекты", "Explainable AI"],
      color: "#10b981",
      icon: "🔄",
      gradient: "linear-gradient(135deg, #10b981, #059669)"
    },
    {
      title: "Когнитивный симулятор",
      description: "Работа с неопределённостью, вероятностями и системным мышлением. Развивайте метанавыки принятия решений.",
      features: ["Вероятностное моделирование", "Причинно-следственный анализ", "Метанавыки"],
      color: "#60a5fa",
      icon: "🧠",
      gradient: "linear-gradient(135deg, #3b82f6, #1d4ed8)"
    },
    {
      title: "Биологический уровень",
      description: "Учёт ритмов энергии, сна и восстановления. Понимание влияния биологии на решения.",
      features: ["Интеграция данных здоровья", "Адаптация сценариев", "Энергетические паттерны"],
      color: "#f59e0b",
      icon: "💓",
      gradient: "linear-gradient(135deg, #f59e0b, #d97706)"
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      style={{ minHeight: "100vh", background: "#0a0a0a", color: "#fff", position: "relative", overflow: "hidden" }}
    >
      {/* Video Background */}
      <div style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        opacity: 0.4
      }}>
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "brightness(0.3) contrast(1.2)"
          }}
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-abstract-geometric-shapes-and-forms-rotating-in-space-46385-large.mp4" type="video/mp4" />
        </video>
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "radial-gradient(circle at center, transparent 0%, rgba(10,10,10,0.8) 70%, #0a0a0a 100%)"
        }} />
      </div>

      {/* Header - Исправленный */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        style={{
          background: "rgba(0,0,0,0.7)",
          padding: "32px 40px",
          position: "sticky",
          top: 0,
          zIndex: 100,
          backdropFilter: "blur(10px)",
          borderBottom: "1px solid rgba(255,255,255,0.05)"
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
      <section style={{ 
        padding: "180px 40px 120px", 
        textAlign: "center",
        position: "relative",
        zIndex: 1 
      }}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring" }}
            style={{
              display: "inline-block",
              padding: "12px 24px",
              background: "rgba(139, 92, 246, 0.15)",
              borderRadius: "100px",
              fontSize: "14px",
              fontWeight: 500,
              color: "#a78bfa",
              marginBottom: "32px",
              backdropFilter: "blur(4px)",
              border: "1px solid rgba(167, 139, 250, 0.1)"
            }}
          >
            ЦИФРОВАЯ ИДЕНТИЧНОСТЬ
          </motion.div>
          <h1 style={{ 
            fontSize: "clamp(52px, 7vw, 84px)", 
            fontWeight: 800, 
            marginBottom: "24px", 
            letterSpacing: "-0.03em",
            background: "linear-gradient(135deg, #fff 0%, #a78bfa 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          }}>
            Продукты Yauctor.ai
          </h1>
          <p style={{ 
            fontSize: "20px", 
            color: "rgba(255,255,255,0.7)", 
            maxWidth: "800px", 
            margin: "0 auto 40px", 
            lineHeight: 1.6 
          }}>
            Платформа для создания цифрового двойника и симуляции жизненных решений. 
            Инструмент для тех, кто хочет выбирать, а не быть выбранным.
          </p>
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: "#8b5cf6", boxShadow: "0 0 40px rgba(139, 92, 246, 0.5)" }}
            whileTap={{ scale: 0.98 }}
            style={{
              padding: "18px 48px",
              background: "#7c3aed",
              color: "#fff",
              border: "none",
              borderRadius: "12px",
              fontSize: "16px",
              fontWeight: 600,
              cursor: "pointer",
              boxShadow: "0 8px 30px rgba(139, 92, 246, 0.4)",
              backdropFilter: "blur(4px)",
              position: "relative",
              overflow: "hidden"
            }}
          >
            <span style={{ position: "relative", zIndex: 1 }}>Начать моделирование</span>
          </motion.button>
        </motion.div>
      </section>

      {/* Products Grid */}
      <section style={{ 
        padding: "80px 40px 160px", 
        maxWidth: "1400px", 
        margin: "0 auto",
        position: "relative",
        zIndex: 1 
      }}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerChildren}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
            gap: "48px",
          }}
        >
          {products.map((product, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              whileHover={{ y: -20, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
              style={{
                background: "rgba(20, 20, 20, 0.7)",
                borderRadius: "24px",
                padding: "48px 40px",
                border: "1px solid rgba(255,255,255,0.05)",
                cursor: "pointer",
                backdropFilter: "blur(10px)",
                position: "relative",
                overflow: "hidden"
              }}
            >
              {/* Градиентный акцент */}
              <div style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "4px",
                background: product.gradient
              }} />
              
              <div style={{ 
                fontSize: "56px", 
                marginBottom: "32px",
                display: "inline-flex",
                padding: "16px",
                background: "rgba(255,255,255,0.05)",
                borderRadius: "20px"
              }}>
                {product.icon}
              </div>
              
              <h3 style={{ 
                fontSize: "32px", 
                fontWeight: 700, 
                marginBottom: "20px", 
                color: "#fff" 
              }}>
                {product.title}
              </h3>
              
              <p style={{ 
                fontSize: "16px", 
                color: "rgba(255,255,255,0.7)", 
                lineHeight: 1.7, 
                marginBottom: "32px" 
              }}>
                {product.description}
              </p>
              
              <ul style={{ listStyle: "none", padding: 0, marginBottom: "40px" }}>
                {product.features.map((feature, i) => (
                  <motion.li 
                    key={i} 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    style={{ 
                      fontSize: "15px", 
                      color: "rgba(255,255,255,0.9)", 
                      marginBottom: "16px", 
                      display: "flex", 
                      alignItems: "center",
                      padding: "12px 16px",
                      background: "rgba(255,255,255,0.03)",
                      borderRadius: "10px"
                    }}
                  >
                    <span style={{ 
                      color: product.color, 
                      fontWeight: 700, 
                      marginRight: "16px",
                      fontSize: "18px"
                    }}>
                      ✓
                    </span>
                    {feature}
                  </motion.li>
                ))}
              </ul>
              
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "14px", color: "rgba(255,255,255,0.5)", fontWeight: 500 }}>
                  Включено во все тарифы
                </span>
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 45 }}
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "50%",
                    background: product.gradient,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#fff",
                    fontSize: "24px",
                    cursor: "pointer",
                    boxShadow: `0 0 20px ${product.color}40`
                  }}
                >
                  →
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* CTA Section with Video Background */}
      <section style={{ 
        padding: "160px 40px", 
        position: "relative",
        zIndex: 1,
        overflow: "hidden"
      }}>
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: -1
        }}>
          <video
            autoPlay
            muted
            loop
            playsInline
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "brightness(0.4) contrast(1.3) saturate(1.5)"
            }}
          >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-futuristic-interface-with-data-streams-46262-large.mp4" type="video/mp4" />
          </video>
          <div style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "radial-gradient(circle at center, transparent 0%, rgba(139, 92, 246, 0.1) 50%, rgba(139, 92, 246, 0.2) 100%)"
          }} />
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          style={{ textAlign: "center" }}
        >
          <h2 style={{ 
            fontSize: "clamp(40px, 5vw, 64px)", 
            fontWeight: 800, 
            marginBottom: "32px",
            background: "linear-gradient(135deg, #fff 0%, #a78bfa 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          }}>
            Готовы исследовать себя?
          </h2>
          <p style={{ 
            fontSize: "18px", 
            maxWidth: "600px", 
            margin: "0 auto 48px", 
            color: "rgba(255,255,255,0.8)" 
          }}>
            Начните создавать своего цифрового аватара уже сегодня. Симуляции, инсайты, понимание — всё в одном месте.
          </p>
          <div style={{ display: "flex", gap: "20px", justifyContent: "center", flexWrap: "wrap" }}>
            <motion.button
              whileHover={{ scale: 1.08, backgroundColor: "#000" }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: "20px 56px",
                background: "rgba(255,255,255,0.95)",
                color: "#8b5cf6",
                border: "none",
                borderRadius: "16px",
                fontSize: "16px",
                fontWeight: 600,
                cursor: "pointer",
                backdropFilter: "blur(10px)"
              }}
            >
              Попробовать бесплатно
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.08, borderColor: "#fff", backgroundColor: "rgba(255,255,255,0.1)" }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: "20px 56px",
                background: "transparent",
                color: "#fff",
                border: "2px solid rgba(255,255,255,0.3)",
                borderRadius: "16px",
                fontSize: "16px",
                fontWeight: 600,
                cursor: "pointer",
                backdropFilter: "blur(10px)"
              }}
            >
              Смотреть демо
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer
        style={{
          background: "rgba(10, 10, 10, 0.9)",
          padding: "48px 40px",
          borderTop: "1px solid rgba(255,255,255,0.05)",
          position: "relative",
          zIndex: 1,
          backdropFilter: "blur(10px)"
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
          <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.5)", fontWeight: "400" }}>
            © 2026 Yauctor.ai. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: "32px" }}>
            {["Privacy", "Terms", "Contact", "Research", "API"].map((item) => (
              <motion.a
                key={item}
                whileHover={{ color: "#a78bfa", y: -2 }}
                style={{
                  fontSize: "14px",
                  color: "rgba(255,255,255,0.6)",
                  textDecoration: "none",
                  cursor: "pointer",
                  fontWeight: 500
                }}
              >
                {item}
              </motion.a>
            ))}
          </div>
        </div>
      </footer>
    </motion.div>
  );
}

export default ProductsPage;
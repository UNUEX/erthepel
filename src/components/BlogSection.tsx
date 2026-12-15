"use client";
import React from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight } from "lucide-react";

const BlogSection = () => {
  const blogPosts = [
    {
      id: 1,
      category: "Дизайн",
      title: "Как создать минималистичный интерфейс для вашего проекта",
      description: "Исследуем принципы минимализма в веб-дизайне и как применять их для улучшения пользовательского опыта.",
      author: "Александр Иванов",
      date: "10 марта 2026",
      readTime: "5 мин чтения",
      image: "https://images.unsplash.com/photo-1558655146-364adaf1fcc9?w=800&q=80",
      accentColor: "#8b5cf6",
    },
    {
      id: 2,
      category: "Технологии",
      title: "Искусственный интеллект в современной веб-разработке",
      description: "Как AI меняет подход к созданию веб-приложений и какие инструменты стоит использовать уже сегодня.",
      author: "Мария Петрова",
      date: "8 марта 2026",
      readTime: "7 мин чтения",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w-800&q=80",
      accentColor: "#10b981",
    },
    {
      id: 3,
      category: "Бизнес",
      title: "Оптимизация рабочих процессов для удаленных команд",
      description: "Эффективные методики организации работы распределенных команд в 2026 году.",
      author: "Дмитрий Смирнов",
      date: "5 марта 2026",
      readTime: "6 мин чтения",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w-800&q=80",
      accentColor: "#3b82f6",
    },
  ];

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

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  return (
    <section style={{ 
      padding: "120px 40px", 
      background: "#fafafa",
      position: "relative",
      overflow: "hidden"
    }}>
      {/* Декоративные элементы */}
      <div style={{
        position: "absolute",
        top: "10%",
        right: "5%",
        width: "300px",
        height: "300px",
        background: "linear-gradient(135deg, rgba(139, 92, 246, 0.05) 0%, rgba(139, 92, 246, 0) 70%)",
        borderRadius: "50%",
        filter: "blur(40px)",
        zIndex: 0
      }} />
      
      <div style={{
        position: "absolute",
        bottom: "10%",
        left: "5%",
        width: "200px",
        height: "200px",
        background: "linear-gradient(135deg, rgba(59, 130, 246, 0.05) 0%, rgba(59, 130, 246, 0) 70%)",
        borderRadius: "50%",
        filter: "blur(30px)",
        zIndex: 0
      }} />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          position: "relative",
          zIndex: 1
        }}
      >
        {/* Заголовок секции */}
        <motion.div 
          variants={fadeInUp}
          style={{ 
            marginBottom: "60px",
            textAlign: "center"
          }}
        >
          <div style={{
            display: "inline-block",
            padding: "6px 16px",
            background: "rgba(139, 92, 246, 0.1)",
            borderRadius: "20px",
            fontSize: "14px",
            fontWeight: "500",
            color: "#8b5cf6",
            marginBottom: "16px",
            letterSpacing: "0.05em"
          }}>
            БЛОГ И СТАТЬИ
          </div>
          <h2 style={{
            fontSize: "clamp(36px, 4vw, 56px)",
            fontWeight: "700",
            lineHeight: "1.1",
            marginBottom: "20px",
            letterSpacing: "-0.03em",
            color: "#1d1d1f"
          }}>
            Последние публикации
          </h2>
          <p style={{
            fontSize: "18px",
            lineHeight: "1.6",
            color: "#6e6e73",
            maxWidth: "600px",
            margin: "0 auto"
          }}>
            Исследуйте свежие идеи, исследования и инсайты от нашей команды экспертов
          </p>
        </motion.div>

        {/* Карточки блога */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
          gap: "40px",
          marginBottom: "60px"
        }}>
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              variants={fadeInUp}
              whileHover={{ y: -12 }}
              style={{
                background: "#fff",
                borderRadius: "20px",
                overflow: "hidden",
                boxShadow: "0 10px 30px rgba(0, 0, 0, 0.05)",
                transition: "all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)",
                cursor: "pointer",
                height: "100%",
                display: "flex",
                flexDirection: "column"
              }}
            >
              {/* Изображение */}
              <div style={{
                width: "100%",
                height: "220px",
                overflow: "hidden",
                position: "relative"
              }}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.5 }}
                  style={{
                    width: "100%",
                    height: "100%",
                    position: "relative"
                  }}
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover"
                    }}
                  />
                  <div style={{
                    position: "absolute",
                    top: "20px",
                    left: "20px",
                    padding: "6px 12px",
                    background: post.accentColor,
                    color: "#fff",
                    fontSize: "12px",
                    fontWeight: "600",
                    borderRadius: "6px",
                    letterSpacing: "0.05em"
                  }}>
                    {post.category}
                  </div>
                </motion.div>
              </div>

              {/* Контент */}
              <div style={{
                padding: "32px",
                flex: 1,
                display: "flex",
                flexDirection: "column"
              }}>
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  marginBottom: "16px",
                  fontSize: "13px",
                  color: "#86868b"
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <Calendar size={14} />
                    <span>{post.date}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <Clock size={14} />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <h3 style={{
                  fontSize: "22px",
                  fontWeight: "600",
                  lineHeight: "1.3",
                  marginBottom: "12px",
                  color: "#1d1d1f",
                  flex: 1
                }}>
                  {post.title}
                </h3>

                <p style={{
                  fontSize: "15px",
                  lineHeight: "1.6",
                  color: "#6e6e73",
                  marginBottom: "24px",
                  flex: 2
                }}>
                  {post.description}
                </p>

                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: "auto",
                  paddingTop: "16px",
                  borderTop: "1px solid rgba(0,0,0,0.05)"
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "50%",
                      background: `linear-gradient(135deg, ${post.accentColor}20, ${post.accentColor}40)`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: post.accentColor,
                      fontSize: "14px",
                      fontWeight: "600"
                    }}>
                      {post.author.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span style={{
                      fontSize: "14px",
                      fontWeight: "500",
                      color: "#1d1d1f"
                    }}>
                      {post.author}
                    </span>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "50%",
                      background: post.accentColor,
                      border: "none",
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      transition: "all 0.3s ease"
                    }}
                  >
                    <ArrowRight size={20} />
                  </motion.button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Кнопка просмотра всех статей */}
        <motion.div
          variants={fadeInUp}
          style={{ textAlign: "center" }}
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(139, 92, 246, 0.3)" }}
            whileTap={{ scale: 0.98 }}
            style={{
              padding: "16px 40px",
              background: "transparent",
              color: "#8b5cf6",
              border: "2px solid #8b5cf6",
              borderRadius: "12px",
              fontSize: "16px",
              fontWeight: "600",
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              transition: "all 0.3s ease"
            }}
          >
            Все статьи
            <ArrowRight size={20} />
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default BlogSection;
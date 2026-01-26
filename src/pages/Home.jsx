import React, { useState, useEffect } from 'react';
import { Instagram, MessageCircle, TrendingUp, Video, Image, BarChart, CheckCircle, Star, ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import Spline from '@splinetool/react-spline';
import '../styles/Home.css';

const Home = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [projectCount, setProjectCount] = useState(0);
  const [clientCount, setClientCount] = useState(0);
  const [engagementCount, setEngagementCount] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);

  // Animated counters
  useEffect(() => {
    const animateCounter = (setter, target, duration = 2000) => {
      let start = 0;
      const increment = target / (duration / 16);
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setter(target);
          clearInterval(timer);
        } else {
          setter(Math.floor(start));
        }
      }, 16);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(setProjectCount, 100);
            animateCounter(setClientCount, 50);
            animateCounter(setEngagementCount, 300);
          }
        });
      },
      { threshold: 0.5 }
    );

    const element = document.getElementById('results-section');
    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, []);

  const services = [
    {
      icon: <Video className="service-icon-svg" />,
      title: 'Reels Profissionais',
      description: 'Vídeos curtos e virais para Instagram, TikTok e YouTube Shorts com edição profissional.'
    },
    {
      icon: <TrendingUp className="service-icon-svg" />,
      title: 'Vídeos Promocionais',
      description: 'Vídeos para anúncios, lançamentos e divulgação de produtos e serviços.'
    },
    {
      icon: <Image className="service-icon-svg" />,
      title: 'Artes para Redes Sociais',
      description: 'Designs profissionais para posts, stories, cardápios, banners e anúncios.'
    },
    {
      icon: <BarChart className="service-icon-svg" />,
      title: 'Gestão de Redes Sociais',
      description: 'Planejamento, calendário de posts, estratégias e crescimento de perfil.'
    }
  ];

  const benefits = [
    'Aumente suas vendas com presença digital profissional',
    'Design moderno com estratégia focada em conversão',
    'Conteúdo visual que chama atenção e gera clientes',
    'Atendimento rápido via WhatsApp',
    'Estratégia focada em crescimento e autoridade digital'
  ];

  const testimonials = [
    {
      name: 'Carlos Silva',
      role: 'CEO - Tech Solutions',
      text: 'A Soluções Digitais transformou nossa presença online. Em 3 meses, nosso engajamento triplicou e as vendas aumentaram 250%!',
      rating: 5
    },
    {
      name: 'Marina Costa',
      role: 'Proprietária - Boutique Fashion',
      text: 'Profissionalismo e criatividade em cada projeto. Os reels que criaram viralizaram e trouxeram centenas de novos clientes.',
      rating: 5
    },
    {
      name: 'Roberto Mendes',
      role: 'Gerente - Restaurante Gourmet',
      text: 'Melhor investimento que fizemos! As artes são incríveis e o atendimento é sempre rápido e eficiente.',
      rating: 5
    }
  ];

  const faqs = [
    {
      question: 'Quanto tempo leva para produzir um projeto?',
      answer: 'O prazo varia conforme o tipo de projeto. Reels e artes simples ficam prontos em 24-48h. Projetos maiores como vídeos promocionais podem levar de 3-7 dias. Sempre trabalhamos com prazos claros desde o início.'
    },
    {
      question: 'Vocês trabalham com qual tipo de empresa?',
      answer: 'Atendemos empresas de todos os tamanhos e segmentos: restaurantes, lojas, consultórios, e-commerces, prestadores de serviços e muito mais. Cada projeto é personalizado conforme as necessidades do cliente.'
    },
    {
      question: 'Como funciona o processo de trabalho?',
      answer: 'Primeiro, conversamos via WhatsApp para entender suas necessidades. Depois, enviamos uma proposta personalizada. Aprovado, iniciamos a produção e você acompanha tudo. Fazemos ajustes até sua aprovação final.'
    },
    {
      question: 'Vocês fazem apenas design ou também publicam?',
      answer: 'Oferecemos ambos! Podemos criar o conteúdo para você publicar, ou fazer a gestão completa das suas redes sociais, incluindo planejamento, criação e publicação de conteúdo.'
    },
    {
      question: 'Qual o investimento necessário?',
      answer: 'Trabalhamos com diferentes pacotes e projetos avulsos. Entre em contato via WhatsApp para receber uma proposta personalizada de acordo com suas necessidades e orçamento.'
    }
  ];

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="dark-page">
      {/* Header */}
      <header className="dark-header">
        <div className="header-content">
          <h1 className="logo-text">Soluções Digitais</h1>
          
          {/* Desktop Navigation */}
          <nav className="dark-nav desktop-nav">
            <a href="#servicos" className="dark-nav-link">Serviços</a>
            <a href="#resultados" className="dark-nav-link">Resultados</a>
            <a href="#depoimentos" className="dark-nav-link">Depoimentos</a>
            <a href="#faq" className="dark-nav-link">FAQ</a>
            <a 
              href="https://wa.me/5511984013393" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-primary btn-header"
            >
              Fale Conosco
              <ArrowRight size={20} />
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="mobile-nav">
            <a href="#servicos" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>Serviços</a>
            <a href="#resultados" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>Resultados</a>
            <a href="#depoimentos" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>Depoimentos</a>
            <a href="#faq" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>FAQ</a>
            <a 
              href="https://wa.me/5511984013393" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-primary mobile-cta-btn"
            >
              Fale Conosco
            </a>
          </nav>
        )}
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-left">
            <h1 className="hero-title">
              Soluções Digitais
            </h1>
            <p className="hero-subtitle">
              Transformando redes sociais em máquinas de vendas
            </p>
            <p className="hero-description">
              Criamos reels, vídeos e artes profissionais para sua empresa dominar o digital.
            </p>
            
            <div className="hero-buttons">
              <a 
                href="https://www.instagram.com/_solucoes.digitais/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn-primary"
              >
                <Instagram size={20} />
                Ver Instagram
              </a>
              <a 
                href="https://wa.me/5511984013393" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn-secondary"
              >
                <MessageCircle size={20} />
                Fale Conosco no WhatsApp
              </a>
            </div>
          </div>

          <div className="hero-right">
            <div className="spline-container">
                
              <Spline 
                scene="https://prod.spline.design/NbVmy6DPLhY-5Lvg/scene.splinecode"
              />
            </div>
          </div>
        </div>

        <div className="scroll-indicator">
          <ChevronDown size={32} className="bounce" />
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="services-section">
        <div className="section-container">
          <h2 className="section-title">Nossos Serviços</h2>
          <p className="section-subtitle">Soluções completas para sua presença digital</p>
          
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card">
                <div className="service-icon">
                  {service.icon}
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits-section">
        <div className="section-container">
          <h2 className="section-title">Por Que Escolher a Soluções Digitais</h2>
          
          <div className="benefits-grid">
            {benefits.map((benefit, index) => (
              <div key={index} className="benefit-item">
                <CheckCircle size={24} className="benefit-icon" />
                <p className="benefit-text">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section id="resultados" className="results-section">
        <div className="section-container" id="results-section">
          <h2 className="section-title">Resultados Que Falam</h2>
          
          <div className="results-grid">
            <div className="result-card">
              <div className="result-number">+{projectCount}</div>
              <div className="result-label">Projetos Entregues</div>
            </div>
            <div className="result-card">
              <div className="result-number">+{clientCount}</div>
              <div className="result-label">Clientes Atendidos</div>
            </div>
            <div className="result-card">
              <div className="result-number">+{engagementCount}%</div>
              <div className="result-label">Aumento Médio de Engajamento</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="depoimentos" className="testimonials-section">
        <div className="section-container">
          <h2 className="section-title">O Que Nossos Clientes Dizem</h2>
          
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="testimonial-stars">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={20} fill="#00FFD1" color="#00FFD1" />
                  ))}
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                <div className="testimonial-author">
                  <div className="author-name">{testimonial.name}</div>
                  <div className="author-role">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="faq-section">
        <div className="section-container">
          <h2 className="section-title">Perguntas Frequentes</h2>
          
          <div className="faq-container">
            {faqs.map((faq, index) => (
              <div key={index} className={`faq-item ${openFaq === index ? 'active' : ''}`}>
                <button className="faq-question" onClick={() => toggleFaq(index)}>
                  {faq.question}
                  <ChevronDown size={20} className={`faq-icon ${openFaq === index ? 'rotate' : ''}`} />
                </button>
                <div className={`faq-answer ${openFaq === index ? 'open' : ''}`}>
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="section-container">
          <h2 className="section-title">Pronto para levar sua empresa para o próximo nível?</h2>
          <p className="section-subtitle">Entre em contato agora e comece sua transformação digital</p>
          
          <div className="contact-buttons">
            <a 
              href="https://www.instagram.com/_solucoes.digitais/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-primary btn-large"
            >
              <Instagram size={24} />
              Ver Instagram
            </a>
            <a 
              href="https://wa.me/5511984013393" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-primary btn-large"
            >
              <MessageCircle size={24} />
              Fale Conosco no WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="dark-footer">
        <div className="footer-content">
          <div className="footer-main">
            <h3 className="footer-logo">Soluções Digitais</h3>
            <p className="footer-tagline">Criamos presença digital que vende.</p>
          </div>
          
          <div className="footer-links">
            <a 
              href="https://www.instagram.com/_solucoes.digitais/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="footer-link"
            >
              <Instagram size={20} />
              Instagram
            </a>
            <a 
              href="https://wa.me/5511984013393" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="footer-link"
            >
              <MessageCircle size={20} />
              WhatsApp
            </a>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p className="footer-copyright">© 2026 Soluções Digitais — Todos os direitos reservados</p>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/5511984013393" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="whatsapp-float"
        aria-label="WhatsApp"
      >
        <MessageCircle size={32} />
      </a>
    </div>
  );
};

export default Home;
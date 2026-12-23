import { useEffect, useMemo, useRef, useState } from 'react';
import { CarouselSection } from './components/CarouselSection';
import { PurchaseNotification } from './components/PurchaseNotification';
import { UpgradePopup } from './components/UpgradePopup';
import {
  ASSETS,
  BONUS_ITEMS,
  CHECKOUT_URLS,
  FAQ_ITEMS,
  FUNDAMENTAL_ITEMS,
  SOCIAL_PROOF_PRINTS,
  TESTIMONIALS,
} from './data/content';

function formatTodayPtBR(): string {
  const d = new Date();
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

export default function App() {
  const heroRef = useRef<HTMLElement | null>(null);
  const ofertasRef = useRef<HTMLElement | null>(null);
  const [showStickyCta, setShowStickyCta] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [openFaqs, setOpenFaqs] = useState<string[]>(() =>
    FAQ_ITEMS.filter((faq) => faq.defaultOpen).map((faq) => faq.question),
  );

  const todayFormatted = useMemo(() => formatTodayPtBR(), []);

  useEffect(() => {
    const checkSticky = () => {
      const hero = heroRef.current;
      const ofertas = ofertasRef.current;
      if (!hero || !ofertas) return;
      const passedHero = hero.getBoundingClientRect().bottom < 0;
      const r = ofertas.getBoundingClientRect();
      const offerVisible = r.top < window.innerHeight && r.bottom > 0;
      setShowStickyCta(passedHero && !offerVisible);
    };

    window.addEventListener('scroll', checkSticky, { passive: true });
    window.addEventListener('resize', checkSticky);
    checkSticky();

    return () => {
      window.removeEventListener('scroll', checkSticky);
      window.removeEventListener('resize', checkSticky);
    };
  }, []);

  return (
    <>
      <div id="urgency">
        APROVEITE: A OFERTA TERMINA HOJE, DIA <span id="urgency-date">{todayFormatted}</span>
      </div>

      <header className="hero" id="hero" ref={heroRef}>
        <div className="logo-row">
          <img src={ASSETS.logo} alt="NeuroTrilhas" />
        </div>
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1>
              Não perca mais tempo! Baixe agora atividades especiais para estimular o{' '}
              <span className="accent">foco e a concentração</span> do seu filho!
            </h1>
            <p className="sub">
              O NeuroTrilhas reúne desafios lúdicos para aumentar em 10x o foco, memória, raciocínio e
              a autonomia enquanto a criança aprende e se diverte longe das telas.
            </p>
          </div>
          <div className="hero-img">
            <img src={ASSETS.heroMockup} alt="Mockup NeuroTrilhas" />
          </div>
          <div className="hero-cta">
            <a href="#ofertas" className="btn btn-pulse">
              SIM! QUERO TRANSFORMAR
              <br />A VIDA DO MEU FILHO
            </a>
            <span className="btn-micro">Acesso imediato após a confirmação</span>
            <div className="hero-trust">
              <div className="trust-stars">
                <span className="stars">★★★★★</span>
                <strong>+31 mil famílias</strong>
              </div>
              <div className="trust-badges">
                <span className="tbadge">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="#16A34A"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  >
                    <rect x="3" y="7" width="10" height="7" rx="2" />
                    <path d="M5 7V5a3 3 0 0 1 6 0v2" />
                  </svg>
                  Compra segura
                </span>
                <span className="tbadge">
                  <svg width="14" height="14" viewBox="0 0 16 16">
                    <path d="M8 1.5 L14.5 8 L8 14.5 L1.5 8 Z" fill="#32BCAD" />
                    <path d="M8 5 L11 8 L8 11 L5 8 Z" fill="#fff" />
                  </svg>
                  PIX
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="section-white">
        <div className="wrap">
          <h2 className="sec-title">Por que escolher o NeuroTrilhas?</h2>
          <div className="why-grid">
            <div className="why-card">
              <div className="ico">
                <svg
                  viewBox="0 0 32 32"
                  fill="none"
                  stroke="#390F96"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="15" cy="17" r="11" fill="#FFD84D" />
                  <circle cx="15" cy="17" r="6.5" fill="#fff" />
                  <circle cx="15" cy="17" r="2.2" fill="#390F96" />
                  <path d="M15 17 L26 6" />
                  <path d="M22.5 5.5 H26.5 V9.5" />
                </svg>
              </div>
              <h3>Foco desenvolvido de forma divertida</h3>
              <p>
                São 101 desafios lúdicos e progressivos para estimular atenção, memória, raciocínio e
                controle da impulsividade, enquanto a criança aprende brincando.
              </p>
            </div>
            <div className="why-card">
              <div className="ico">
                <svg
                  viewBox="0 0 32 32"
                  fill="none"
                  stroke="#390F96"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="16" cy="16" r="12" fill="#FFD84D" />
                  <path d="M21 11 L18.2 18.2 L11 21 L13.8 13.8 Z" fill="#390F96" />
                  <circle cx="16" cy="16" r="1.5" fill="#fff" stroke="none" />
                </svg>
              </div>
              <h3>Mais autonomia na aprendizagem</h3>
              <p>
                Atividades que ajudam a criança a seguir instruções, organizar o pensamento e concluir
                tarefas com mais concentração, segurança e independência.
              </p>
            </div>
            <div className="why-card">
              <div className="ico">
                <svg
                  viewBox="0 0 32 32"
                  fill="none"
                  stroke="#390F96"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path
                    d="M16 27 C6 20.5 4 15.5 6 11.2 C8 7 13.2 6.8 16 10.8 C18.8 6.8 24 7 26 11.2 C28 15.5 26 20.5 16 27 Z"
                    fill="#FFD84D"
                  />
                  <path d="M10.5 14 C10.8 12.3 12 11.2 13.6 11" />
                </svg>
              </div>
              <h3>Equilíbrio emocional na prática</h3>
              <p>
                Exercícios que trabalham paciência, autorregulação e tolerância à frustração, ajudando
                a criança a lidar melhor com erros, desafios e emoções do dia a dia.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CarouselSection />

      <section className="section-white">
        <div className="wrap">
          <h2 className="sec-title">Por que essas atividades são fundamentais?</h2>
          <p className="sec-sub">
            Entenda como desafios lúdicos podem apoiar o desenvolvimento da criança.
          </p>
          <div className="fund-list">
            {FUNDAMENTAL_ITEMS.map((item) => (
              <div className="fund-item" key={item.number}>
                <div className="fund-num">{item.number}</div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="btn-wrap btn-wrap-md">
            <a href="#ofertas" className="btn">
              QUERO TRANSFORMAR
              <br />A VIDA DO MEU FILHO
            </a>
          </div>
        </div>
      </section>

      <section className="section-warm">
        <div className="wrap">
          <span className="eyebrow">Oferta especial</span>
          <h2 className="sec-title">Adquira hoje e leve +5 bônus exclusivos</h2>
          <div className="bonus-grid">
            {BONUS_ITEMS.map((bonus) => (
              <div
                className={bonus.exclusive ? 'bonus-card exclusive' : 'bonus-card'}
                key={bonus.badge}
              >
                <div className="bonus-badge">{bonus.badge}</div>
                <div className="bonus-imgwrap">
                  <img src={bonus.image} alt={bonus.alt} />
                </div>
                <div className="bonus-body">
                  <h3>{bonus.title}</h3>
                  <p>{bonus.description}</p>
                  <div className="bonus-price">
                    de <s>{bonus.oldPrice}</s> Hoje é <b>GRÁTIS!</b>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="btn-wrap btn-wrap-lg">
            <a href="#ofertas" className="btn">
              Acessar Agora
            </a>
          </div>
        </div>
      </section>

      <section className="section-white">
        <div className="wrap">
          <h2 className="sec-title">O que os Pais Estão Dizendo</h2>
          <div className="test-grid">
            {TESTIMONIALS.map((t) => (
              <div className="test-card" key={t.name}>
                <div className="test-inner">
                  <div className="test-head">
                    <div className="test-who">
                      {t.avatar ? (
                        <img src={t.avatar} alt={t.name} />
                      ) : (
                        <div className="test-avatar-initials">{t.initials}</div>
                      )}
                      <div>
                        <div className="test-name">
                          {t.name} <span className="test-check">✓</span>
                        </div>
                        <div className="test-meta">{t.meta}</div>
                      </div>
                    </div>
                    <div className="test-dots">•••</div>
                  </div>
                  <p className="test-quote">{t.quote}</p>
                  <hr className="test-hr" />
                  <div className="test-react">
                    <span>❤️</span>
                    <span>💬</span>
                    <span>✈️</span>
                  </div>
                  <div className="test-likes">
                    Curtido por <strong>{t.likes} pessoas</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-teal1">
        <div className="wrap">
          <div className="stat-strip">
            <p>
              Essas atividades do NeuroTrilhas já ajudaram <strong>mais de 31 mil famílias</strong>,
              professores e profissionais a estimular o foco, a autonomia e o desenvolvimento infantil
              em <strong>mais de 19 países</strong>.
            </p>
          </div>
          <div className="dp-grid">
            {SOCIAL_PROOF_PRINTS.map((src, index) => (
              <img key={src} src={src} alt={`Depoimento NeuroTrilhas ${index + 1}`} />
            ))}
          </div>
          <div className="btn-wrap btn-wrap-md">
            <a href="#ofertas" className="btn">
              Acessar Agora
            </a>
          </div>
        </div>
      </section>

      <section className="section-lavender" id="ofertas" ref={ofertasRef}>
        <div className="wrap">
          <h2 className="sec-title">Escolha o Melhor Para o Desenvolvimento do Seu Filho</h2>
          <p className="sec-sub">
            Acesso liberado imediatamente após a confirmação. Selecione abaixo a opção ideal para sua
            família.
          </p>

          <div className="price-grid">
            <div className="price-card">
              <h3>Plano Básico</h3>
              <div className="pmock">
                <img src={ASSETS.offerBasic} alt="Plano Básico" />
              </div>
              <div className="price-old">
                De <s>R$97,00</s>
              </div>
              <div className="price-now">R$19,90</div>
              <ul className="price-feats">
                <li>101 Atividades Cerebrais (PDF)</li>
                <li>Acesso ao Material Principal</li>
                <li className="off">Bônus Exclusivo</li>
                <li className="off">Suporte Prioritário</li>
              </ul>
              <a
                className="btn"
                id="btn-basico"
                href={CHECKOUT_URLS.basicDirect}
                onClick={(e) => {
                  e.preventDefault();
                  setIsPopupOpen(true);
                }}
              >
                EU QUERO O PLANO BÁSICO
              </a>
              <div className="buy-safe">
                <img src={ASSETS.guaranteeBadge} alt="" />
                <span>Garantia de 30 dias · Compra segura</span>
              </div>
            </div>

            <div className="price-card premium">
              <div className="badge">O MAIS ESCOLHIDO</div>
              <h3>Plano Premium</h3>
              <div className="pmock">
                <img src={ASSETS.offerPremium} alt="Plano Premium" />
              </div>
              <div className="price-old">
                De <s>R$197,00</s>
              </div>
              <div className="price-now">R$37,90</div>
              <ul className="price-feats">
                <li>
                  <b>Combo completo: +200 atividades extras (total 301)</b>
                </li>
                <li>
                  <b>+701 Atividades Pedagógicas</b> para Crianças com Falta de Atenção, TDAH e
                  Autismo: Do Caos à Conquista!
                </li>
                <li>Guia de Aplicação passo a passo</li>
                <li>Suporte tira-dúvidas prioritário</li>
                <li>Acesso vitalício — sem mensalidade</li>
                <li>
                  <b>Quebra-Cabeça Matemático</b>
                </li>
                <li>
                  <b>Aprendendo as Formas Geométricas e as Cores</b>
                </li>
                <li className="gift">
                  <b>Bônus 1: Desafio Foco em 7 Dias</b>
                </li>
                <li className="gift">
                  <b>Bônus 2: Quadro Visual da NeuroRotina</b>
                </li>
                <li className="gift">
                  <b>Bônus 3: Cartas das Emoções em Jogo</b>
                </li>
                <li className="gift">
                  <b>Bônus 4: Cartões de Pausa e Autorregulação</b>
                </li>
                <li className="gift">
                  <b>Bônus 5: Guia Para Pais e Professores</b>
                </li>
                <li className="gift">
                  <b>Bônus Exclusivo: Comunidade NeuroTrilhas no WhatsApp</b>
                </li>
              </ul>
              <a className="btn btn-pulse" href={CHECKOUT_URLS.premiumMain}>
                QUERO O PLANO PREMIUM
              </a>
              <div className="buy-safe">
                <img src={ASSETS.guaranteeBadge} alt="" />
                <span>Garantia de 30 dias · Compra segura</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-white">
        <div className="wrap about-grid">
          <img src={ASSETS.aboutPhotoFallback} alt="Quem somos nós" />
          <div>
            <h3 className="about-heading">Quem Somos Nós?</h3>
            <p>
              O NeuroTrilhas nasceu para ajudar pais, professores e terapeutas a transformar momentos
              de distração, frustração e dificuldade em pequenas conquistas diárias. Desenvolvemos cada
              atividade com base em práticas pedagógicas de estimulação cognitiva infantil, testadas
              com centenas de crianças antes de chegar até você.
            </p>
            <p>
              Criamos estas 101 atividades lúdicas porque acreditamos que a criança não precisa de
              mais pressão para aprender, precisa de desafios adequados, estímulos claros e liberdade
              para avançar no próprio ritmo.
            </p>
            <p>
              Cada atividade foi pensada para trabalhar foco, memória, lógica, coordenação e emoções
              de forma leve, envolvente e longe das telas. Porque, quando a criança percebe que
              consegue, ela desenvolve não apenas concentração, mas também autonomia e confiança.
            </p>
            <p>
              <strong>Mais de 31 mil crianças</strong> já transformaram o momento das atividades em
              uma jornada de foco, aprendizagem e desenvolvimento com o NeuroTrilhas.
            </p>
            <img className="stat-img" src={ASSETS.aboutStat} alt="Mais de 31 mil crianças" />
          </div>
        </div>
      </section>

      <section className="section-teal1">
        <div className="wrap guarantee-grid">
          <img src={ASSETS.guaranteeBadge} alt="30 dias de garantia" />
          <div>
            <h2>Sua compra é protegida por 30 dias</h2>
            <p>
              Use as atividades com a criança, conheça os desafios e observe como ela reage ao
              material. Caso você não fique satisfeita durante os primeiros 30 dias, devolvemos
              integralmente o valor da sua compra.
            </p>
            <p>Sem burocracia, sem complicação e com total segurança para você experimentar.</p>
          </div>
        </div>
      </section>

      <section className="section-white">
        <div className="wrap">
          <h2 className="sec-title">Perguntas Frequentes</h2>
          <div className="faq-list">
            {FAQ_ITEMS.map((faq) => (
              <details
                key={faq.question}
                open={openFaqs.includes(faq.question)}
                onToggle={(e) => {
                  const isOpen = e.currentTarget.open;
                  setOpenFaqs((prev) =>
                    isOpen
                      ? prev.includes(faq.question)
                        ? prev
                        : [...prev, faq.question]
                      : prev.filter((q) => q !== faq.question),
                  );
                }}
              >
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section-teal1">
        <div className="wrap">
          <div className="final-cta">
            <h2>Gostaria de começar agora?</h2>
            <p>Não perca mais tempo. Dê ao seu filho o futuro que ele merece.</p>
            <a href="#ofertas" className="btn">
              Sim, Quero Começar Agora
            </a>
          </div>
        </div>
      </section>

      <footer>
        <p>© 2026 NeuroTrilhas. Todos os direitos reservados.</p>
        <p>Este site tem caráter meramente informativo e educacional.</p>
      </footer>

      <div className={showStickyCta ? 'sticky-cta show' : 'sticky-cta'} id="sticky-cta">
        <a href="#ofertas" className="btn">
          Quero o NeuroTrilhas
        </a>
      </div>

      <UpgradePopup isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} />
      <PurchaseNotification />
    </>
  );
}

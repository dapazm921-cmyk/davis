import { useCallback, useEffect, useRef, useState } from 'react';
import { CAROUSEL_IMAGES } from '../data/content';

export function CarouselSection() {
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const updateActiveDot = useCallback(() => {
    const car = carouselRef.current;
    if (!car) return;
    const imgs = car.querySelectorAll('img');
    const center = car.scrollLeft + car.clientWidth / 2;
    let bestIndex = 0;
    let bestDist = Infinity;

    imgs.forEach((img, idx) => {
      const imgCenter = img.offsetLeft + img.offsetWidth / 2;
      const dist = Math.abs(imgCenter - center);
      if (dist < bestDist) {
        bestDist = dist;
        bestIndex = idx;
      }
    });

    setActiveIndex(bestIndex);
  }, []);

  useEffect(() => {
    const car = carouselRef.current;
    if (!car) return;

    let rafId = 0;
    const handleScroll = () => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(updateActiveDot);
    };

    car.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', updateActiveDot);
    window.addEventListener('load', updateActiveDot);
    updateActiveDot();

    return () => {
      window.cancelAnimationFrame(rafId);
      car.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updateActiveDot);
      window.removeEventListener('load', updateActiveDot);
    };
  }, [updateActiveDot]);

  const handleStep = (dir: -1 | 1) => {
    const car = carouselRef.current;
    if (!car) return;
    const first = car.querySelector('img');
    if (!first) return;
    const style = window.getComputedStyle(car);
    const gap = parseFloat(style.columnGap || style.gap || '0') || 0;
    const step = first.getBoundingClientRect().width + gap;
    car.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const scrollToIndex = (index: number) => {
    const car = carouselRef.current;
    if (!car) return;
    const img = car.querySelectorAll('img')[index];
    if (!img) return;
    const left = img.offsetLeft - (car.clientWidth - img.offsetWidth) / 2;
    car.scrollTo({ left, behavior: 'smooth' });
  };

  return (
    <section className="section-teal1 receive">
      <div className="wrap">
        <h2 className="sec-title">O que você irá Receber?</h2>
        <p>
          O NeuroTrilhas é um material completo com 101 atividades lúdicas, progressivas e desafiadoras,
          desenvolvidas para crianças de 3 a 14 anos.
        </p>
        <p>
          Cada atividade foi pensada para estimular foco, memória, raciocínio, coordenação e equilíbrio
          emocional, transformando o desenvolvimento infantil em uma jornada leve, envolvente e divertida.
        </p>
        <p>
          A criança aprende brincando, supera novos desafios e desenvolve habilidades importantes para a
          escola e para o dia a dia, sem telas, sem pressão e no próprio ritmo.
        </p>
        <div className="btn-wrap">
          <a href="#ofertas" className="btn">
            Quero as 101 Atividades
          </a>
        </div>

        <div className="carousel" id="carousel" ref={carouselRef}>
          {CAROUSEL_IMAGES.map((src, index) => (
            <img key={src} src={src} alt={`Atividade NeuroTrilhas ${index + 1}`} />
          ))}
        </div>

        <div className="car-dots" id="car-dots">
          {CAROUSEL_IMAGES.map((src, index) => (
            <button
              key={src}
              type="button"
              aria-label={`Ir para imagem ${index + 1}`}
              className={index === activeIndex ? 'active' : undefined}
              onClick={() => scrollToIndex(index)}
            />
          ))}
        </div>

        <div className="car-btns">
          <button type="button" onClick={() => handleStep(-1)} aria-label="Imagem anterior">
            ‹
          </button>
          <button type="button" onClick={() => handleStep(1)} aria-label="Próxima imagem">
            ›
          </button>
        </div>
      </div>
    </section>
  );
}

import { useEffect } from 'react';
import { CHECKOUT_URLS } from '../data/content';

interface UpgradePopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export function UpgradePopup({ isOpen, onClose }: UpgradePopupProps) {
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <div
      className={isOpen ? 'popup-overlay show' : 'popup-overlay'}
      id="popup-upgrade"
      role="dialog"
      aria-modal="true"
      aria-labelledby="popup-upgrade-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="popup-box">
        <button type="button" className="popup-close" onClick={onClose} aria-label="Fechar">
          ✕
        </button>
        <span className="popup-eyebrow">Antes de continuar</span>
        <h2 className="popup-title" id="popup-upgrade-title">
          Por só <span className="accent-green">R$10,00</span> a mais
        </h2>
        <p className="popup-sub">Compare o que vem em cada plano antes de decidir:</p>

        <div className="popup-grid">
          <div className="popup-card">
            <div className="popup-card-head">
              <span className="popup-card-name">PLANO BÁSICO</span>
              <span className="popup-card-price">R$19,90</span>
            </div>
            <ul className="popup-feats">
              <li className="yes">101 Atividades Cerebrais (PDF)</li>
              <li className="yes">Acesso ao Material Principal</li>
              <li className="no">Bônus Exclusivo</li>
              <li className="no">Suporte Prioritário</li>
            </ul>
          </div>

          <div className="popup-card destaque">
            <div className="popup-card-head">
              <span className="popup-card-name">PLANO PREMIUM</span>
              <span className="popup-card-price">R$29,90</span>
            </div>
            <ul className="popup-feats">
              <li className="yes">Combo completo: +200 atividades extras (total 301)</li>
              <li className="yes">
                +701 Atividades Pedagógicas para Crianças com Falta de Atenção, TDAH e Autismo
              </li>
              <li className="yes">Guia de Aplicação passo a passo</li>
              <li className="yes">Suporte tira-dúvidas prioritário</li>
              <li className="yes">Acesso vitalício — sem mensalidade</li>
              <li className="yes">Quebra-Cabeça Matemático</li>
              <li className="yes">Aprendendo as Formas Geométricas e as Cores</li>
              <li className="yes">Bônus 1: Desafio Foco em 7 Dias</li>
              <li className="yes">Bônus 2: Quadro Visual da NeuroRotina</li>
              <li className="yes">Bônus 3: Cartas das Emoções em Jogo</li>
              <li className="yes">Bônus 4: Cartões de Pausa e Autorregulação</li>
              <li className="yes">Bônus 5: Guia Para Pais e Professores</li>
              <li className="yes">Bônus Exclusivo: Comunidade NeuroTrilhas no WhatsApp</li>
            </ul>
          </div>
        </div>

        <p className="popup-value">
          Os 6 bônus inclusos valem <strong>R$214,00</strong>.
        </p>

        <a className="btn btn-pulse popup-btn-premium" href={CHECKOUT_URLS.popupPremium}>
          QUERO O PLANO PREMIUM
        </a>
        <a className="popup-btn-basico" href={CHECKOUT_URLS.popupBasic}>
          Não, quero seguir com o Plano Básico
        </a>
      </div>
    </div>
  );
}

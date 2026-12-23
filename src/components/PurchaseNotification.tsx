import { useCallback, useEffect, useRef, useState } from 'react';
import { RECENT_PURCHASES, type RecentPurchase } from '../data/content';

const VISIBLE_DURATION_MS = 8000;
const MIN_INTERVAL_MS = 5000;
const MAX_INTERVAL_MS = 12000;
const FIRST_MIN_DELAY_MS = 4000;
const FIRST_MAX_DELAY_MS = 8000;

function shuffleList<T>(list: readonly T[]): T[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function randomBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function PurchaseNotification() {
  const [visible, setVisible] = useState(false);
  const [current, setCurrent] = useState<RecentPurchase | null>(null);

  const deckRef = useRef<RecentPurchase[]>([]);
  const lastPurchaseRef = useRef<RecentPurchase | null>(null);
  const mainTimeoutRef = useRef<number | null>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    if (mainTimeoutRef.current !== null) {
      window.clearTimeout(mainTimeoutRef.current);
      mainTimeoutRef.current = null;
    }
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  }, []);

  const nextPurchase = useCallback((): RecentPurchase | null => {
    if (deckRef.current.length === 0) {
      const shuffled = shuffleList(RECENT_PURCHASES);
      if (
        lastPurchaseRef.current &&
        shuffled.length > 1 &&
        shuffled[shuffled.length - 1].nome === lastPurchaseRef.current.nome
      ) {
        const lastIdx = shuffled.length - 1;
        const swapIdx = randomBetween(0, shuffled.length - 2);
        [shuffled[lastIdx], shuffled[swapIdx]] = [shuffled[swapIdx], shuffled[lastIdx]];
      }
      deckRef.current = shuffled;
    }
    const item = deckRef.current.pop() ?? null;
    lastPurchaseRef.current = item;
    return item;
  }, []);

  const showRef = useRef<() => void>(() => {});

  const closeNotification = useCallback(() => {
    setVisible(false);
    clearTimers();
    const nextDelay = randomBetween(MIN_INTERVAL_MS, MAX_INTERVAL_MS);
    mainTimeoutRef.current = window.setTimeout(() => {
      showRef.current();
    }, nextDelay);
  }, [clearTimers]);

  useEffect(() => {
    showRef.current = () => {
      const item = nextPurchase();
      if (!item) return;
      setCurrent(item);
      setVisible(true);
      if (closeTimeoutRef.current !== null) {
        window.clearTimeout(closeTimeoutRef.current);
      }
      closeTimeoutRef.current = window.setTimeout(closeNotification, VISIBLE_DURATION_MS);
    };
  }, [closeNotification, nextPurchase]);

  useEffect(() => {
    if (RECENT_PURCHASES.length === 0) return;
    const initialDelay = randomBetween(FIRST_MIN_DELAY_MS, FIRST_MAX_DELAY_MS);
    mainTimeoutRef.current = window.setTimeout(() => {
      showRef.current();
    }, initialDelay);

    return () => {
      clearTimers();
    };
  }, [clearTimers]);

  return (
    <div
      id="notif-compra"
      className={visible ? 'show' : undefined}
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <button
        type="button"
        className="notif-fechar"
        onClick={closeNotification}
        aria-label="Fechar notificação"
      >
        ✕
      </button>
      <div className="notif-icone">✓</div>
      <div className="notif-texto">
        <strong id="notif-nome">
          {current ? `${current.nome} — ${current.cidade}` : '—'}
        </strong>
        <span id="notif-detalhe">
          {current ? `comprou ${current.produto} ${current.tempo}` : '—'}
        </span>
      </div>
    </div>
  );
}

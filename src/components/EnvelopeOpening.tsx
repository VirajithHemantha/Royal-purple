import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Flourish } from './Flourish';

interface Props {
  key?: string;
  guestName?: string;
  onComplete: () => void;
  onMusicStart?: () => void;
}

const READING_TIME = 4200;

export function EnvelopeOpening({ guestName, onComplete, onMusicStart }: Props) {
  const [opened, setOpened] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const handleClick = () => {
    if (opened) {
      // A second tap skips the pause on the card.
      window.clearTimeout(timer.current);
      onComplete();
      return;
    }
    setOpened(true);
    onMusicStart?.();
    timer.current = window.setTimeout(onComplete, READING_TIME);
  };

  return (
    <motion.div className={`env-stage ${opened ? 'is-open' : ''}`} exit={{ opacity: 0 }} transition={{ duration: 0.9 }}>
      <i className="env-light" aria-hidden="true" />
      <img className="env-lily env-lily--top" src="/images/lily-top.webp" alt="" />
      <img className="env-lily env-lily--bottom" src="/images/lily-bottom.webp" alt="" />

      <div className="env-guest">
        <p>You are invited</p>
        <Flourish />
        {guestName && <p className="env-guest__name">{guestName}</p>}
      </div>

      <button type="button" className="env" onClick={handleClick} aria-label={opened ? 'Continue to the invitation' : 'Open invitation'}>
        <span className="env-card">
          <span className="env-card__frame">
            <i className="filigree env-card__tr" />
            <i className="filigree env-card__br" />
            <span className="env-card__kicker">Promise of Love</span>
            <span className="env-card__names">
              Amasha <small>&amp;</small> Tharindu
            </span>
            <span className="env-card__copy">
              Request the honour of your presence as they unite in marriage and share in a day of love and togetherness.
            </span>
            <span className="env-card__date">
              Friday Afternoon
              <strong>March 19, 2027</strong>
              At 4:00 PM
            </span>
            <span className="env-card__copy">Rock House, Piliyandala</span>
          </span>
        </span>

        <img className="env-sleeve" src="/images/envelope-sleeve.webp" alt="" />
      </button>

      <div className="env-hint">
        <p>Tap to open</p>
        <Flourish />
      </div>
    </motion.div>
  );
}

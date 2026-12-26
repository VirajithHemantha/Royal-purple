import { motion } from 'motion/react';

const EASE = [0.22, 1, 0.36, 1] as const;

// Each parent is split so the lines can wrap neatly inside the heart on phones
const families = [
  {
    name: 'Amasha',
    role: 'Loving daughter of',
    parents: [['Mr. Samantha', 'Bopearachchi'], ['& Mrs. Chamila', 'Priyadarshani']],
  },
  {
    name: 'Tharindu',
    role: 'Loving son of',
    parents: [['Mr. Anurasiri', 'Dias'], ['& Mrs. Ajanatha', 'Damayanthi']],
  },
];

const LEFT_HALF = 'M500 170 C450 60 360 10 255 10 C110 10 10 125 10 275 C10 500 270 690 500 890';
const RIGHT_HALF = 'M500 170 C550 60 640 10 745 10 C890 10 990 125 990 275 C990 500 730 690 500 890';
const HEART = `${LEFT_HALF} C730 690 990 500 990 275 C990 125 890 10 745 10 C640 10 550 60 500 170Z`;

// One strand from each family; the second is the mirror of the first, so their loops link.
const STRAND = 'M60 58 C190 20 300 92 420 62 C480 46 566 4 566 54 C566 104 476 98 462 58 C454 34 500 60 468 122';

const once = { once: true, amount: 0.4 } as const;

/** Two halves of one heart, a family in each, tied together by the thread. */
export function Families() {
  return (
    <motion.div
      className="families"
      whileInView={{ scale: [1, 1.025, 1, 1.015, 1] }}
      viewport={once}
      transition={{ delay: 2.9, duration: 1.3, ease: 'easeInOut' }}
    >
      <motion.svg className="families__heart" viewBox="0 0 1000 900" aria-hidden="true" initial="apart" whileInView="together" viewport={once}>
        <defs>
          <linearGradient id="heart-left" x1="0" y1="0" x2="1" y2=".7">
            <stop offset="0" stopColor="#8a3a9c" /><stop offset="1" stopColor="#4a1260" />
          </linearGradient>
          <linearGradient id="heart-right" x1="0" y1=".5" x2="1" y2="0">
            <stop offset="0" stopColor="#3a0c50" /><stop offset="1" stopColor="#722686" />
          </linearGradient>
          <linearGradient id="heart-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f3dcb4" /><stop offset=".5" stopColor="#b98546" /><stop offset="1" stopColor="#f0d3a4" />
          </linearGradient>
          <clipPath id="heart-clip"><path d={HEART} /></clipPath>
        </defs>

        {[LEFT_HALF, RIGHT_HALF].map((half, i) => (
          <motion.path
            key={half}
            d={`${half}Z`}
            fill={`url(#heart-${i === 0 ? 'left' : 'right'})`}
            variants={{ apart: { opacity: 0, x: i === 0 ? -70 : 70 }, together: { opacity: 1, x: 0 } }}
            transition={{ duration: 1.2, ease: EASE }}
          />
        ))}

        <motion.g
          className="families__gold"
          variants={{ apart: { opacity: 0 }, together: { opacity: 1 } }}
          transition={{ delay: 0.9, duration: 0.9 }}
        >
          <path d={HEART} />
          <path d={HEART} className="families__inner" transform="translate(500 425) scale(.95) translate(-500 -425)" />
        </motion.g>

        <g clipPath="url(#heart-clip)">
          <g transform="translate(-88 568) scale(1.2)">
            {[undefined, 'translate(980 0) scale(-1 1)'].map((transform, i) => (
              <g key={i} transform={transform} className="families__knot">
                {['strand-shade', 'strand-light'].map((tone) => (
                  <motion.path
                    key={tone}
                    d={STRAND}
                    className={tone}
                    variants={{ apart: { pathLength: 0, opacity: 0 }, together: { pathLength: 1, opacity: 1 } }}
                    transition={{ delay: 0.9, duration: 2, ease: 'easeInOut', opacity: { delay: 0.9, duration: 0.1 } }}
                  />
                ))}
              </g>
            ))}
          </g>
        </g>
      </motion.svg>

      {families.map((family, i) => (
        <motion.div
          key={family.name}
          className="families__half"
          initial={{ opacity: 0, x: i === 0 ? -40 : 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ delay: 0.15, duration: 1.2, ease: EASE }}
        >
          <p className="families__name">{family.name}</p>
          <p className="families__role">{family.role}</p>
          {family.parents.map(([first, last]) => (
            <p key={first} className="families__parent"><span>{first}</span> <span>{last}</span></p>
          ))}
        </motion.div>
      ))}
    </motion.div>
  );
}

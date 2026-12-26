import { Flourish } from './Flourish';
import { Reveal } from './Reveal';
import { Strand } from './Thread';

const events = [
  {
    time: '4:00 PM',
    title: 'Arrival & Gathering',
    // Oil lamp lit to welcome guests
    icon: 'M32 5 C26 12 27 18 32 19 C37 18 38 12 32 5Z M16 22 C20 30 44 30 48 22 Z M32 28 V48 M27 34 H37 M28 41 H36 M22 56 C24 50 28 48 32 48 C36 48 40 50 42 56 Z M17 60 H47',
  },
  {
    time: '4:15 PM',
    title: 'Poruwa Ceremony',
    // The decorated canopy and its steps
    icon: 'M32 4 V9 M10 24 C14 14 26 16 32 9 C38 16 50 14 54 24 Z M14 24 V50 M19 24 V50 M45 24 V50 M50 24 V50 M19 24 C20 33 27 32 32 26 C37 32 44 33 45 24 M10 50 H54 V55 H10 Z M5 55 H59 V60 H5 Z',
  },
  {
    time: '5:30 PM',
    title: 'Bar',
    // Two glasses meeting
    icon: 'M12 17 L29 12 C32 24 29 31 23 33 C17 34 12 28 12 17Z M23 33 L28 54 M20 57 L36 53 M52 17 L35 12 C32 24 35 31 41 33 C47 34 52 28 52 17Z M41 33 L36 54 M44 57 L28 53 M13 23 L30 19 M51 23 L34 19 M32 3 V7 M24 4 L26 8 M40 4 L38 8',
  },
  {
    time: '8:00 PM - 10:30 PM',
    title: 'Buffet',
    // Silver-service cloche
    icon: 'M32 14 V18 M32 14 A3.5 3.5 0 1 1 32 7 A3.5 3.5 0 1 1 32 14 M9 46 C9 28 19 18 32 18 C45 18 55 28 55 46 Z M4 46 H60 M10 46 C12 53 18 54 22 54 H42 C46 54 52 53 54 46 M17 39 C18 31 23 26 28 24',
  },
];

const GARLAND = 'M0 0 Q50 200 100 0';

/** The day's events as arched cards, hung from the silver thread like a garland. */
export function DaySchedule() {
  return (
    <section className="day" aria-labelledby="day-title">
      <Reveal className="day__head">
        <h2 id="day-title" className="title">Wedding Details</h2>
        <Flourish />
        <p>Friday, March 19, 2027</p>
      </Reveal>

      <div className="garland">
        <Strand className="garland__thread garland__thread--full" d={GARLAND} />
        <ol>
          {events.map((event, i) => (
            <li key={event.title}>
              {i % 2 === 0 && <Strand className="garland__thread garland__thread--pair" d={GARLAND} />}
              <Reveal delay={i * 0.12}>
                <div className="tag" style={{ animationDelay: `${i * -1.7}s` }}>
                  <i className="tag__cord" aria-hidden="true" />
                  <div className="tag__card">
                    <svg viewBox="0 0 64 64" aria-hidden="true"><path d={event.icon} /></svg>
                    <h3>{event.title}</h3>
                    <p>{event.time}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

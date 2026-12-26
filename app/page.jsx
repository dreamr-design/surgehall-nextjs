export const metadata = {
  title: "Surgehall Athletic Club: heart-rate coded training in Denver",
  description: "Surgehall is a high-energy training club in Denver's RiNo district. HIIT, strength, cycle, row, and mobility classes, all coded by heart-rate zone, plus 1:1 coaching.",
};

export default function Page() {
  return (
<main id="main">
    <section className="hero dark">
      <figure className="hero__photo">
        <img src="/assets/img/hero-ropes.jpg" alt="An athlete whipping heavy battle ropes in a concrete parking deck, shot in black and white" />
      </figure>
      <span className="reg reg--tr" aria-hidden="true">+</span>{' '}
      <span className="reg reg--bl" aria-hidden="true">+</span>
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <p className="kicker">Denver, RiNo. Est. 2017</p>
            <h1><span className="line">Five zones.</span><span className="line">One floor.</span><span className="line"><span className="slant">No coasting.</span></span></h1>
            <svg className="pulse" viewBox="0 0 640 64" preserveAspectRatio="none" aria-hidden="true"><path className="pulse__base" d="M0 40h120l10-14 10 14h40l12-36 14 58 12-34 8 12h90l10-14 10 14h40l12-36 14 58 12-34 8 12h212" /><path className="pulse__beat" d="M0 40h120l10-14 10 14h40l12-36 14 58 12-34 8 12h90l10-14 10 14h40l12-36 14 58 12-34 8 12h212" pathLength="1000" /></svg>
            <p className="lead">Surgehall is a heart-rate coded training club. Every class is built on five effort zones, every member wears a strap, and every coach can see exactly when you have more left in the tank.</p>
            <div className="btn-row">
              <a className="btn" href="/contact/">Book a free class <span className="arr" aria-hidden="true">&rarr;</span></a>{' '}
              <a className="btn btn--ghost" href="#schedule">See the schedule</a>
            </div>
          </div>
          <aside className="next" aria-label="Next class">
            <div className="ring"><span>45<small>MIN</small></span></div>
            <div>
              <p className="kicker">Next up, Friday 5:30 PM</p>
              <h2>Ignite 45</h2>
              <p>With Coach Dani Reyes. Treadmill and floor intervals that live in zones 4 and 5.</p>
              <div className="meta"><span className="meter" data-peak="5" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><span>4 of 24 spots left</span></div>
              <a className="btn btn--sm" href="/contact/">Grab a spot</a>
            </div>
          </aside>
        </div>
        <div className="hero-stats">
          <div><strong>28</strong><span>Classes every week</span></div>
          <div><strong>1,300+</strong><span>Members on the floor</span></div>
          <div><strong>4.9</strong><span>Average class rating</span></div>
        </div>
      </div>
    </section>
    <div className="zonebar"></div>

    <section className="section" aria-labelledby="zones-title">
      <div className="wrap">
        <div className="section-head">
          <p className="kicker">The Surgehall method</p>
          <h2 id="zones-title">Every class is coded by <span className="slant">heart rate.</span></h2>
          <p className="lead muted">Strap on a monitor and your effort shows up on the big screen, colored by zone. Coaches call the zone, not the weight, so a first-timer and a marathoner share one floor and both leave wrecked in the right way.</p>
        </div>
        <ol className="zones">
          <li className="zone z1"><span className="zone__bar"></span><span className="zone__tag">Z1</span><h3>Warm</h3><strong>50 to 60% max HR</strong><p>Breathing easy. Warm-ups, mobility, and the recovery between rounds.</p></li>
          <li className="zone z2"><span className="zone__bar"></span><span className="zone__tag">Z2</span><h3>Base</h3><strong>60 to 70% max HR</strong><p>The all-day pace that builds your engine. You could still hold a conversation.</p></li>
          <li className="zone z3"><span className="zone__bar"></span><span className="zone__tag">Z3</span><h3>Tempo</h3><strong>70 to 80% max HR</strong><p>Strength work lives here. Short sentences only.</p></li>
          <li className="zone z4"><span className="zone__bar"></span><span className="zone__tag">Z4</span><h3>Threshold</h3><strong>80 to 90% max HR</strong><p>Hard and holdable, for now. Ride and Row spend their best minutes here.</p></li>
          <li className="zone z5"><span className="zone__bar"></span><span className="zone__tag">Z5</span><h3>Redline</h3><strong>90 to 100% max HR</strong><p>All out, in short bursts. Ignite visits often and leaves quickly.</p></li>
        </ol>
      </div>
    </section>

    <section className="section dark" id="classes" aria-labelledby="classes-title">
      <div className="wrap">
        <div className="section-head">
          <p className="kicker">Five formats</p>
          <h2 id="classes-title">Pick a class. <span className="slant">Pick a zone.</span></h2>
          <p className="lead muted">Each format has a peak zone, shown on the meter. Mix them however you like: most members land on three Ignite or Iron sessions and one Flow a week.</p>
        </div>
        <div className="classes">
          <article className="class-card z5">
            <figure className="class-card__media"><img src="/assets/img/class-ignite.jpg" alt="An athlete mid pull-up on a steel rig, shot from behind in black and white" loading="lazy" /></figure>
            <div className="class-card__body">
              <h3>Ignite</h3>
              <div className="meta"><span>45 min</span><span>HIIT</span><span className="meter" data-peak="5" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><span className="sr-only">Peaks in zone 5 of 5</span></div>
              <p>Treadmill sprints, sled pushes, and bodyweight rounds in timed blocks. The loudest room in the building, on purpose.</p>
            </div>
          </article>
          <article className="class-card z3">
            <figure className="class-card__media"><img src="/assets/img/class-iron.jpg" alt="An athlete gripping a loaded barbell before a deadlift on a rubber gym floor" loading="lazy" /></figure>
            <div className="class-card__body">
              <h3>Iron</h3>
              <div className="meta"><span>50 min</span><span>Strength</span><span className="meter" data-peak="3" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><span className="sr-only">Peaks in zone 3 of 5</span></div>
              <p>Coached barbell and dumbbell strength in three-week blocks. Every set is logged, so the weight goes up when you do.</p>
            </div>
          </article>
          <article className="class-card z4">
            <figure className="class-card__media"><img src="/assets/img/class-ride.jpg" alt="Exercise bikes, benches and dumbbell racks across a bright studio floor" loading="lazy" /></figure>
            <div className="class-card__body">
              <h3>Ride</h3>
              <div className="meta"><span>45 min</span><span>Cycle</span><span className="meter" data-peak="4" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><span className="sr-only">Peaks in zone 4 of 5</span></div>
              <p>Climbs and sprints to a loud playlist, with your zone on the screen and the room riding as one pack.</p>
            </div>
          </article>
          <article className="class-card z4">
            <div className="art-row" aria-hidden="true"><span>500M SPLIT</span><strong>1:52</strong></div>
            <div className="class-card__body">
              <h3>Row</h3>
              <div className="meta"><span>30 min</span><span>Erg</span><span className="meter" data-peak="4" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><span className="sr-only">Peaks in zone 4 of 5</span></div>
              <p>Short, sharp rowing intervals. Brutal on the lungs, kind to the joints, and the fastest half hour on the schedule.</p>
            </div>
          </article>
          <article className="class-card z2">
            <figure className="class-card__media"><img src="/assets/img/class-flow.jpg" alt="A class holding a kneeling leg lift on mats in a sunlit brick studio" loading="lazy" /></figure>
            <div className="class-card__body">
              <h3>Flow</h3>
              <div className="meta"><span>40 min</span><span>Mobility</span><span className="meter" data-peak="2" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><span className="sr-only">Peaks in zone 2 of 5</span></div>
              <p>Mobility, core, and breath work to undo the week. It counts as training, not a day off.</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section className="section" id="schedule" aria-labelledby="schedule-title">
      <div className="wrap">
        <div className="section-head">
          <p className="kicker">This week on the floor</p>
          <h2 id="schedule-title">Book the slot before it <span className="slant">books out.</span></h2>
        </div>
        <div className="board" data-tabs="">
          <div className="tabs" role="tablist" aria-label="Day of the week" hidden>
            <button className="tab" type="button" role="tab" id="tab-mon" aria-controls="day-mon" aria-selected="true">Mon</button>{' '}
            <button className="tab" type="button" role="tab" id="tab-tue" aria-controls="day-tue" aria-selected="false" tabIndex="-1">Tue</button>{' '}
            <button className="tab" type="button" role="tab" id="tab-wed" aria-controls="day-wed" aria-selected="false" tabIndex="-1">Wed</button>{' '}
            <button className="tab" type="button" role="tab" id="tab-thu" aria-controls="day-thu" aria-selected="false" tabIndex="-1">Thu</button>{' '}
            <button className="tab" type="button" role="tab" id="tab-fri" aria-controls="day-fri" aria-selected="false" tabIndex="-1">Fri</button>{' '}
            <button className="tab" type="button" role="tab" id="tab-sat" aria-controls="day-sat" aria-selected="false" tabIndex="-1">Sat</button>{' '}
            <button className="tab" type="button" role="tab" id="tab-sun" aria-controls="day-sun" aria-selected="false" tabIndex="-1">Sun</button>
          </div>
          <div className="day" role="tabpanel" id="day-mon" aria-labelledby="tab-mon" tabIndex="0">
            <h3>Monday</h3>
            <ul className="slots">
              <li className="slot z5"><time>6:00 AM</time><span className="slot__class">Ignite</span><span className="slot__coach">Dani Reyes</span><span className="spots spots--low">3 left</span><a href="/contact/">Book</a></li>
              <li className="slot z3"><time>12:15 PM</time><span className="slot__class">Iron</span><span className="slot__coach">Marcus Obi</span><span className="spots">9 left</span><a href="/contact/">Book</a></li>
              <li className="slot z4"><time>5:30 PM</time><span className="slot__class">Ride</span><span className="slot__coach">Priya Nandakumar</span><span className="spots spots--low">2 left</span><a href="/contact/">Book</a></li>
              <li className="slot z2"><time>7:00 PM</time><span className="slot__class">Flow</span><span className="slot__coach">Jess Albright</span><span className="spots">11 left</span><a href="/contact/">Book</a></li>
            </ul>
          </div>
          <div className="day" role="tabpanel" id="day-tue" aria-labelledby="tab-tue" tabIndex="0">
            <h3>Tuesday</h3>
            <ul className="slots">
              <li className="slot z3"><time>6:00 AM</time><span className="slot__class">Iron</span><span className="slot__coach">Kofi Mensah</span><span className="spots">6 left</span><a href="/contact/">Book</a></li>
              <li className="slot z4"><time>9:30 AM</time><span className="slot__class">Row</span><span className="slot__coach">Theo Lindqvist</span><span className="spots">8 left</span><a href="/contact/">Book</a></li>
              <li className="slot z5"><time>5:30 PM</time><span className="slot__class">Ignite</span><span className="slot__coach">Dani Reyes</span><span className="spots spots--low">Waitlist</span><a href="/contact/">Join</a></li>
              <li className="slot z4"><time>7:00 PM</time><span className="slot__class">Ride</span><span className="slot__coach">Priya Nandakumar</span><span className="spots">5 left</span><a href="/contact/">Book</a></li>
            </ul>
          </div>
          <div className="day" role="tabpanel" id="day-wed" aria-labelledby="tab-wed" tabIndex="0">
            <h3>Wednesday</h3>
            <ul className="slots">
              <li className="slot z4"><time>6:00 AM</time><span className="slot__class">Ride</span><span className="slot__coach">Priya Nandakumar</span><span className="spots spots--low">4 left</span><a href="/contact/">Book</a></li>
              <li className="slot z5"><time>12:15 PM</time><span className="slot__class">Ignite</span><span className="slot__coach">Kofi Mensah</span><span className="spots">10 left</span><a href="/contact/">Book</a></li>
              <li className="slot z3"><time>5:30 PM</time><span className="slot__class">Iron</span><span className="slot__coach">Marcus Obi</span><span className="spots spots--low">3 left</span><a href="/contact/">Book</a></li>
              <li className="slot z2"><time>7:00 PM</time><span className="slot__class">Flow</span><span className="slot__coach">Jess Albright</span><span className="spots">14 left</span><a href="/contact/">Book</a></li>
            </ul>
          </div>
          <div className="day" role="tabpanel" id="day-thu" aria-labelledby="tab-thu" tabIndex="0">
            <h3>Thursday</h3>
            <ul className="slots">
              <li className="slot z5"><time>6:00 AM</time><span className="slot__class">Ignite</span><span className="slot__coach">Dani Reyes</span><span className="spots spots--low">1 left</span><a href="/contact/">Book</a></li>
              <li className="slot z2"><time>9:30 AM</time><span className="slot__class">Flow</span><span className="slot__coach">Jess Albright</span><span className="spots">12 left</span><a href="/contact/">Book</a></li>
              <li className="slot z4"><time>5:30 PM</time><span className="slot__class">Row</span><span className="slot__coach">Theo Lindqvist</span><span className="spots">7 left</span><a href="/contact/">Book</a></li>
              <li className="slot z3"><time>7:00 PM</time><span className="slot__class">Iron</span><span className="slot__coach">Kofi Mensah</span><span className="spots">5 left</span><a href="/contact/">Book</a></li>
            </ul>
          </div>
          <div className="day" role="tabpanel" id="day-fri" aria-labelledby="tab-fri" tabIndex="0">
            <h3>Friday</h3>
            <ul className="slots">
              <li className="slot z4"><time>6:00 AM</time><span className="slot__class">Row</span><span className="slot__coach">Theo Lindqvist</span><span className="spots">9 left</span><a href="/contact/">Book</a></li>
              <li className="slot z4"><time>12:15 PM</time><span className="slot__class">Ride</span><span className="slot__coach">Priya Nandakumar</span><span className="spots">6 left</span><a href="/contact/">Book</a></li>
              <li className="slot z5"><time>5:30 PM</time><span className="slot__class">Ignite</span><span className="slot__coach">Dani Reyes</span><span className="spots spots--low">4 left</span><a href="/contact/">Book</a></li>
              <li className="slot z3"><time>6:45 PM</time><span className="slot__class">Iron</span><span className="slot__coach">Marcus Obi</span><span className="spots">8 left</span><a href="/contact/">Book</a></li>
            </ul>
          </div>
          <div className="day" role="tabpanel" id="day-sat" aria-labelledby="tab-sat" tabIndex="0">
            <h3>Saturday</h3>
            <ul className="slots">
              <li className="slot z5"><time>8:00 AM</time><span className="slot__class">Big Room Ignite</span><span className="slot__coach">Dani Reyes and Kofi Mensah</span><span className="spots spots--low">Waitlist</span><a href="/contact/">Join</a></li>
              <li className="slot z3"><time>9:15 AM</time><span className="slot__class">Iron</span><span className="slot__coach">Marcus Obi</span><span className="spots spots--low">2 left</span><a href="/contact/">Book</a></li>
              <li className="slot z4"><time>10:30 AM</time><span className="slot__class">Ride</span><span className="slot__coach">Priya Nandakumar</span><span className="spots">7 left</span><a href="/contact/">Book</a></li>
              <li className="slot z2"><time>11:45 AM</time><span className="slot__class">Flow</span><span className="slot__coach">Jess Albright</span><span className="spots">15 left</span><a href="/contact/">Book</a></li>
            </ul>
          </div>
          <div className="day" role="tabpanel" id="day-sun" aria-labelledby="tab-sun" tabIndex="0">
            <h3>Sunday</h3>
            <ul className="slots">
              <li className="slot z4"><time>9:00 AM</time><span className="slot__class">Row</span><span className="slot__coach">Theo Lindqvist</span><span className="spots">10 left</span><a href="/contact/">Book</a></li>
              <li className="slot z2"><time>10:15 AM</time><span className="slot__class">Flow</span><span className="slot__coach">Jess Albright</span><span className="spots">13 left</span><a href="/contact/">Book</a></li>
              <li className="slot z4"><time>4:00 PM</time><span className="slot__class">Ride</span><span className="slot__coach">Priya Nandakumar</span><span className="spots">6 left</span><a href="/contact/">Book</a></li>
              <li className="slot z5"><time>5:15 PM</time><span className="slot__class">Ignite</span><span className="slot__coach">Kofi Mensah</span><span className="spots">5 left</span><a href="/contact/">Book</a></li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section className="band-heat" aria-labelledby="coach-title">
      <div className="wrap split">
        <div>
          <p className="kicker">Personal coaching</p>
          <h2 id="coach-title">Coaching that reads the data.</h2>
          <p className="lead">Athlete members get a coach who reviews your heart-rate history, sets your zones from a real test, and writes the next twelve weeks around it.</p>
          <ul className="ticks">
            <li>An assessment and a body composition scan to start</li>
            <li>Zones set from your own threshold test, not an age formula</li>
            <li>Two 1:1 sessions a month, plus weekly check-ins</li>
            <li>A fresh program every twelve weeks</li>
          </ul>
          <a className="btn btn--ink" href="/pricing/">See the Athlete plan <span className="arr" aria-hidden="true">&rarr;</span></a>
        </div>
        <figure className="chart">
          <figcaption><span>Ignite 45, member 0412</span><span>Avg 158 bpm, 6 min in Z5</span></figcaption>
          <svg viewBox="0 0 560 260" role="img" aria-labelledby="chart-t chart-d">
            <title id="chart-t">Heart rate across one Ignite class</title>
            <desc id="chart-d">The line warms up through zones 1 and 2, then spikes into zone 5 six times during intervals before cooling back down to zone 1 by minute 45.</desc>
            <rect className="z5" x="40" y="20" width="510" height="40" /><rect className="z4" x="40" y="60" width="510" height="40" /><rect className="z3" x="40" y="100" width="510" height="40" /><rect className="z2" x="40" y="140" width="510" height="40" /><rect className="z1" x="40" y="180" width="510" height="40" />
            <text x="6" y="44">Z5</text><text x="6" y="84">Z4</text><text x="6" y="124">Z3</text><text x="6" y="164">Z2</text><text x="6" y="204">Z1</text>
            <text x="40" y="246">0</text><text x="200" y="246">15</text><text x="370" y="246">30</text><text x="520" y="246">45 min</text>
            <polyline points="40,210 80,196 110,172 140,150 160,92 175,46 190,110 205,52 220,116 235,40 250,106 280,122 300,70 315,36 330,100 345,30 360,96 390,112 410,62 425,28 440,92 470,140 500,176 550,206" />
            <circle cx="425" cy="28" r="6" />
          </svg>
        </figure>
      </div>
    </section>

    <section className="section dark" aria-labelledby="results-title">
      <div className="wrap">
        <div className="section-head">
          <p className="kicker">Member results</p>
          <h2 id="results-title">Numbers you can <span className="slant">pin on.</span></h2>
        </div>
        <div className="bibs">
          <figure className="bib">
            <div className="bib__top"><span>Surgehall, Denver</span><strong>0412</strong></div>
            <blockquote>I have tried every big-box gym in this city. Surgehall is the first place where someone noticed I was sandbagging and told me so, kindly. I have not missed a Tuesday Ignite in two years.</blockquote>
            <footer><figcaption><cite>Renata C.</cite>Member since 2022</figcaption><span className="pr">5K: 27:40 to 22:15</span></footer>
          </figure>
          <figure className="bib">
            <div className="bib__top"><span>Surgehall, Denver</span><strong>0877</strong></div>
            <blockquote>Iron changed how I lift. Three-week blocks, every set written down, and a coach who actually remembers my numbers. I finally stopped guessing.</blockquote>
            <footer><figcaption><cite>Omar H.</cite>Member since 2023</figcaption><span className="pr">Deadlift: +85 lb</span></footer>
          </figure>
          <figure className="bib">
            <div className="bib__top"><span>Surgehall, Denver</span><strong>1130</strong></div>
            <blockquote>I came for Flow because my back hurt. I stayed for Ride because the room is ridiculous fun. My resting heart rate is down eleven beats.</blockquote>
            <footer><figcaption><cite>Lauren P.</cite>Member since 2024</figcaption><span className="pr">Resting HR: 72 to 61</span></footer>
          </figure>
        </div>
      </div>
    </section>

    <section className="section cta" aria-labelledby="cta-title">
      <div className="wrap">
        <ol className="countdown" aria-hidden="true"><li className="z2">3</li><li className="z3">2</li><li className="z4">1</li><li className="z5">GO</li></ol>
        <h2 id="cta-title">Your first class is <span className="slant">on us.</span></h2>
        <p className="lead muted">Book any class, borrow a heart-rate strap, and meet your coach ten minutes early. No contract talk until you have sweated first.</p>
        <div className="btn-row">
          <a className="btn" href="/contact/">Book a free class <span className="arr" aria-hidden="true">&rarr;</span></a>{' '}
          <a className="btn btn--ghost" href="tel:+17205550147">Call 720 555 0147</a>
        </div>
        <p className="visit"><span>1180 Foundry Lane, Denver CO</span><span>Mon to Fri 5:30 AM to 9 PM</span><span>Sat and Sun 7:30 AM to 6 PM</span></p>
      </div>
    </section>
  </main>
  );
}

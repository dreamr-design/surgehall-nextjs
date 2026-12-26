import site from '@/site.config';

export const metadata = {
  title: "Book a free class or ask a coach: Surgehall Athletic Club",
  description: "Claim your free first class, ask about memberships or coaching, or find the club at 1180 Foundry Lane in Denver. A coach answers every message within one business day.",
};

export default function Page() {
  return (
<main id="main">
    <section className="page-hero dark">
      <span className="reg reg--tr" aria-hidden="true">+</span>
      <div className="wrap">
        <p className="kicker">Contact the club</p>
        <h1>Your first class is <span className="slant">on us.</span></h1>
        <p className="lead">Tell us which class you want to try, ask about a membership, or book an assessment with Kofi. A coach reads every message and answers within one business day, usually before the 6 AM Ignite ends.</p>
      </div>
    </section>
    <div className="zonebar"></div>

    <section className="section" aria-labelledby="entry-title">
      <div className="wrap contact">
        <form className="entry" aria-labelledby="entry-title" data-slapform-success="Entry received. A coach will email you a time within one business day, so start hydrating." action={site.slapform_form_id ? `https://api.slapform.com/${site.slapform_form_id}` : undefined} method="POST" data-slapform="">
<input className="slap-honey" type="text" name="slap_honey" tabIndex="-1" autoComplete="off" aria-hidden="true" />
          <div className="entry__top">
            <span>Surgehall, Denver</span>{' '}
            <strong>0000</strong>{' '}
            <span>Entry form</span>
          </div>
          <div className="entry__body">
            <h2 id="entry-title">Claim a free class</h2>
            <p className="muted">Three fields, no contract talk. We will match you to a class and a coach.</p>
            <label htmlFor="contact-name">Your name</label>{' '}
            <input id="contact-name" name="name" type="text" autoComplete="name" required />{' '}
            <label htmlFor="contact-email">Your email</label>{' '}
            <input id="contact-email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" />{' '}
            <label htmlFor="contact-message">What do you want to train?</label>{' '}
            <textarea id="contact-message" name="message" rows="6" required placeholder="I run twice a week and want to try Ignite on a Tuesday evening."></textarea>{' '}
            <button className="btn" type="submit">Send my entry <span className="arr" aria-hidden="true">&rarr;</span></button>
            <p className="entry__status" role="status"></p>
          </div>
        </form>

        <div className="contact__side">
          <div className="visit-card">
            <h2>Find the floor</h2>
            <dl>
              <dt>Address</dt><dd>1180 Foundry Lane, Denver, CO 80216. The red loading door in RiNo, two blocks from the 38th and Blake station.</dd>
              <dt>Front desk</dt><dd>Mon to Fri 5:30 AM to 9 PM. Sat and Sun 7:30 AM to 6 PM.</dd>
              <dt>Phone</dt><dd><a href="tel:+17205550147">720 555 0147</a></dd>
              <dt>Email</dt><dd><a href="mailto:support@dreamrdesign.com">support@dreamrdesign.com</a></dd>
              <dt>Parking</dt><dd>Free in the Foundry Lane lot after 5 PM. Bike racks by the front door.</dd>
            </dl>
          </div>
          <div className="first-class">
            <h2>Your first class, in order</h2>
            <ol className="steps">
              <li className="z1"><strong>Arrive 10 minutes early</strong><span>The front desk signs you in and hands you a towel.</span></li>
              <li className="z2"><strong>Strap on</strong><span>A coach fits your heart-rate strap and finds you on the zone screen.</span></li>
              <li className="z4"><strong>Train</strong><span>Every move is scaled to you. Your zone, not the room's.</span></li>
              <li className="z5"><strong>Read your report</strong><span>Your minutes in each zone land in your inbox before you reach the car.</span></li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  </main>
  );
}

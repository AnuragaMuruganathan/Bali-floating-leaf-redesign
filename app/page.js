import ResponsiveImage from '../components/ResponsiveImage';
import HeroMedia from '../components/HeroMedia';
import ExperienceExplorer from '../components/ExperienceExplorer';
import ContactComposer from '../components/ContactComposer';

const retreats = [
  { title: 'Personalized retreats', text: 'A private getaway shaped around healing, romance, adventure, or deep rest.', image: 'pool', alt: 'The curved healing pool surrounded by tropical plants' },
  { title: 'Group retreats', text: 'A fully private venue and local planning support for your participants.', image: 'communityYoga', alt: 'A wellness group practising together in the yoga shala' },
  { title: 'Corporate retreats', text: 'A focused setting for teams, with accommodation, food, and experiences in one place.', image: 'crew', alt: 'The Floating Leaf hospitality and wellness team' },
];

const facilities = [
  { title: 'Open-air yoga shala', image: 'yogaShala', alt: 'Open-air yoga shala with a traditional Balinese roof' },
  { title: 'Eco-luxury rooms', image: 'room', alt: 'A calm eco-luxury room at Floating Leaf' },
  { title: 'Farm-to-table dining', image: 'dining', alt: 'Fresh dishes prepared for retreat guests' },
  { title: 'Melati Spa', image: 'sound', alt: 'A sound healing and wellness treatment at Floating Leaf' },
];

const values = [
  { title: 'Giving back', text: 'Personal care for guests goes hand in hand with support for the village that has hosted Floating Leaf for more than a decade.' },
  { title: 'Sustainable tourism', text: 'Environmental and community responsibility sit alongside comfort, convenience, and genuine luxury.' },
  { title: 'A kitchen that adapts', text: 'Menus can change completely to fit the retreat leader and participants—not the other way around.' },
  { title: 'Grown on our own farm', text: 'Bodhi’s Farm extends the kitchen’s commitment beyond garden beds to responsibly raised produce.' },
];

const journal = [
  { title: 'What to expect when you bring your first retreat group to Bali', date: '2026-12-01', display: '1 December 2026', image: 'communityYoga' },
  { title: 'Private retreat venue in Bali: what “private” should actually mean', date: '2026-11-24', display: '24 November 2026', image: 'journalPrivate' },
  { title: 'Choosing the right area to host a retreat in Bali', date: '2026-11-19', display: '19 November 2026', image: 'journalBali' },
];

export default function Home() {
  return (
    <>
      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <HeroMedia />
          <div className="hero-shade" aria-hidden="true" />
          <div className="hero-content">
            <h1 id="hero-title">Host a retreat that sells out year after year</h1>
            <p>A private eco-luxury venue in Bali, with everything your group needs in one place.</p>
            <div className="button-row">
              <a className="button button-light" href="#host">Design your retreat</a>
              <a className="button button-outline" href="#contact">Book a free consultation</a>
            </div>
          </div>
        </section>

        <section className="section frame host-section" id="host" aria-labelledby="host-title">
          <div className="host-grid fill-grid">
            <div className="host-copy" data-reveal>
              <h2 id="host-title">You lead the retreat. We handle Bali.</h2>
              <p>Exclusive use of the venue, thoughtful planning, and a local team that knows how to make a group feel at home.</p>
              <ul className="check-list">
                <li>Private accommodation and practice spaces</li>
                <li>Curated cultural and healing experiences</li>
                <li>Menus adapted to your participants</li>
                <li>Planning support from first idea to farewell</li>
              </ul>
              <a className="text-link" href="#retreats">Find your retreat format</a>
            </div>
            <div className="pool-triptych" data-reveal>
              <div className="pool-shape pool-shape-a"><ResponsiveImage name="aerialYoga" alt="Aerial yoga session at Floating Leaf" crop="portrait" sizes="(max-width: 1023px) 33vw, 20vw" /></div>
              <div className="pool-shape pool-shape-b"><ResponsiveImage name="resortAerial" alt="Aerial view of the Floating Leaf retreat venue" crop="portrait" sizes="(max-width: 1023px) 34vw, 22vw" /></div>
              <div className="pool-shape pool-shape-c"><ResponsiveImage name="poolGarden" alt="Tropical gardens beside the retreat pool" crop="portrait" sizes="(max-width: 1023px) 33vw, 20vw" /></div>
            </div>
          </div>
        </section>

        <section className="section frame retreats-section" id="retreats" aria-labelledby="retreats-title">
          <div className="section-head" data-reveal>
            <h2 id="retreats-title">A retreat shaped around your intention</h2>
            <p>Stay for yourself, lead a group, or bring your team together.</p>
          </div>
          <div className="retreat-grid fill-grid">
            {retreats.map(item => (
              <article className="retreat-card" key={item.title} data-reveal>
                <div className="card-image"><ResponsiveImage name={item.image} alt={item.alt} crop="portrait" sizes="(max-width: 767px) 100vw, 33vw" /></div>
                <div className="card-body"><h3>{item.title}</h3><p>{item.text}</p><a className="text-link" href="#contact" aria-label={`Plan a ${item.title.toLowerCase()}`}>Plan this retreat</a></div>
              </article>
            ))}
          </div>
        </section>

        <section className="section frame experience-section" id="experience" aria-labelledby="experience-title">
          <div className="section-head light" data-reveal>
            <h2 id="experience-title">What your participants will experience</h2>
            <p>Real connection, thoughtful care, and experiences rooted in Bali.</p>
          </div>
          <ExperienceExplorer />
        </section>

        <section className="section frame facilities-section" id="facilities" aria-labelledby="facilities-title">
          <div className="section-head" data-reveal>
            <h2 id="facilities-title">Everything your group needs, in one private place</h2>
            <p>Practice, rest, nourishment, and renewal without leaving the venue.</p>
          </div>
          <div className="facility-grid fill-grid">
            {facilities.map(item => (
              <figure className="facility-tile" key={item.title} data-reveal>
                <div><ResponsiveImage name={item.image} alt={item.alt} crop="portrait" sizes="(max-width: 767px) 50vw, 25vw" /></div>
                <figcaption>{item.title}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="section frame values-section" id="values" aria-labelledby="values-title">
          <div className="values-grid fill-grid">
            <div className="values-photo" data-reveal><ResponsiveImage name="building" alt="Floating Leaf’s distinctive bamboo and thatched architecture" sizes="(max-width: 1023px) 100vw, 50vw" /></div>
            <div className="values-content" data-reveal>
              <h2 id="values-title">Luxury that cares for Bali</h2>
              <p>Founded by Putu Maryam Rachman, Floating Leaf combines personal care with a lasting commitment to community and sustainability.</p>
              <div className="values-list">
                {values.map((item, index) => (
                  <details key={item.title} open={index === 0}>
                    <summary>{item.title}</summary>
                    <p>{item.text}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section frame stories-section" id="stories" aria-labelledby="stories-title">
          <div className="stories-grid fill-grid">
            <div className="story-main" data-reveal>
              <h2 id="stories-title">A retreat partner guests remember</h2>
              <blockquote>“A seamless and deeply transformational retreat experience, with nourishing food, attentive staff, and a warm, home-like atmosphere. An ideal retreat partner in Bali.”</blockquote>
              <cite>Charmaine Lee, Canada</cite>
              <div className="story-image"><ResponsiveImage name="poolGarden" alt="The tropical pool terrace at Floating Leaf" sizes="(max-width: 1023px) 100vw, 55vw" /></div>
            </div>
            <div className="press-list" data-reveal>
              <div><strong>TripAdvisor</strong><span>Travelers’ Choice recognition since 2014</span></div>
              <div><strong>Condé Nast Traveller</strong><span>“World’s best yoga and wellness retreats”</span></div>
              <div><strong>Harper’s Bazaar</strong><span>“A choice for luxury-oriented, eco-conscious travelers”</span></div>
            </div>
          </div>
        </section>

        <section className="section frame journal-section" id="journal" aria-labelledby="journal-title">
          <div className="section-head" data-reveal>
            <h2 id="journal-title">Plan your retreat with confidence</h2>
            <p>Practical guidance from the Floating Leaf team.</p>
          </div>
          <div className="journal-list" data-reveal>
            {journal.map(item => (
              <article className="journal-row" key={item.title}>
                <div className="journal-image"><ResponsiveImage name={item.image} alt="" sizes="42vw" /></div>
                <h3>{item.title}</h3>
                <time dateTime={item.date}>{item.display}</time>
              </article>
            ))}
          </div>
        </section>

        <section className="section contact-section" id="contact" aria-labelledby="contact-title">
          <div className="contact-info" data-reveal>
            <h2 id="contact-title">Let’s design your retreat</h2>
            <p>Tell us what you are planning. Your enquiry opens in your own email app for review.</p>
            <address>
              <a href="tel:+62811380202">+62 811 380202</a>
              <a href="mailto:concierge@bali-floatingleaf.com">concierge@bali-floatingleaf.com</a>
              <span>Jl Pantai Purnama 42, Sukawati, Bali, Indonesia 80582</span>
            </address>
            <div className="contact-visual"><ResponsiveImage name="resortAerial" alt="Aerial view of the private Floating Leaf retreat grounds in Sukawati" sizes="(max-width: 1023px) 100vw, 36vw" /></div>
          </div>
          <div data-reveal><ContactComposer /></div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <a className="footer-brand" href="#top" aria-label="Back to Floating Leaf home"><img src="/images/floating-leaf-logo.webp" width="62" height="48" alt="Floating Leaf" /></a>
          <nav className="footer-nav" aria-label="Footer navigation">
            <a href="#host">Host a retreat</a><a href="#retreats">Retreats</a><a href="#facilities">Facilities</a><a href="#values">Our values</a><a href="#journal">Journal</a><a href="#contact">Contact</a>
          </nav>
          <a className="footer-email" href="mailto:concierge@bali-floatingleaf.com">concierge@bali-floatingleaf.com</a>
        </div>
        <div className="footer-base"><span>© 2026 Floating Leaf Eco-Luxury Retreat</span><span>Sukawati, Bali</span></div>
      </footer>
    </>
  );
}

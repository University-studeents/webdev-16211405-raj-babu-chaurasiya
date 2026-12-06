import { FormEvent, useEffect, useState } from "react";

type Route = "home" | "about" | "events" | "blog" | "contact";

const routes: Route[] = ["home", "about", "events", "blog", "contact"];

function routeFromHash(): Route {
  const value = window.location.hash.slice(1).toLowerCase();
  return routes.includes(value as Route) ? (value as Route) : "home";
}

function Header({ active, classic = false }: { active: Route; classic?: boolean }) {
  return (
    <header className={classic ? "classic-header" : "site-header"}>
      <a className="brand" href="#home" aria-label="Our Community home">
        <img src="/assets/a937e.png" alt="" />
        <span className="brand-copy">
          <span className="brand-name">
            <b>Our</b> Community
          </span>
          <span className="tagline">
            <b>Connect</b>- <i>Support</i>- <em>Grow</em>
          </span>
        </span>
      </a>
      <nav aria-label="Main navigation">
        {routes.map((route) => (
          <a className={active === route ? "active" : ""} href={`#${route}`} key={route}>
            {route === "blog"
              ? classic
                ? "Resource"
                : "Blog"
              : route[0].toUpperCase() + route.slice(1)}
          </a>
        ))}
      </nav>
    </header>
  );
}

function Footer() {
  return <footer>Our Community&nbsp;&nbsp; • &nbsp;&nbsp;Connect • Support • Grow</footer>;
}

function Home() {
  return (
    <main className="home-page page-enter">
      <Header active="home" classic />
      <section className="home-hero">
        <div className="home-intro">
          <h1>The stronger community together</h1>
          <p>Connect with people,share ideas and be a part of something bigger.</p>
          <a className="join-button" href="#events">
            Join our community
          </a>
        </div>
        <img className="hero-hands" src="/assets/2d2a7.png" alt="Community members joining hands" />
        <img
          className="hero-community"
          src="/assets/ff44a.png"
          alt="A community protected in caring hands"
        />
      </section>
      <section className="values-art">
        <h2>Our Values</h2>
        <div className="art-values">
          <div>
            <img src="/assets/b75d5.png" alt="" />
            <strong>kindness</strong>
          </div>
          <div>
            <img src="/assets/8ec20.png" alt="" />
            <strong>Inclusion</strong>
          </div>
          <div>
            <img src="/assets/5f1cc.png" alt="" />
            <strong>progress</strong>
          </div>
        </div>
      </section>
      <section className="what-we-do">
        <h2>WHAT WE DO?</h2>
        <p>*Organise community events &amp;activities</p>
        <p>*Share useful resource and support</p>
        <p>*Create a safe &amp;welcoming space for all.</p>
      </section>
    </main>
  );
}

const values = [
  ["♡", "Kindness", "We care, listen and support one another."],
  ["✿", "Inclusion", "Everyone belongs and every voice matters."],
  ["✦", "Progress", "We learn, grow and create positive change."],
];

function About() {
  return (
    <main className="standard-page page-enter">
      <Header active="about" />
      <section className="about-hero">
        <div>
          <h1>About us</h1>
          <p>Building a kind, inclusive and supportive community</p>
        </div>
        <img src="/assets/9f5db.png" alt="People of different backgrounds joining hands" />
      </section>
      <section className="mission">
        <div>
          <h2>Our Mission</h2>
          <p>
            Our community is here to bring people together to support, inspire and create positive
            change. we believe in kindness connection and opportunities for everyone
          </p>
        </div>
        <img src="/assets/fb892.png" alt="Illustration of communities together" />
      </section>
      <section className="values-section">
        <span className="eyebrow">OUR VALUES</span>
        <h2>What guides us</h2>
        <div className="value-grid">
          {values.map(([icon, title, copy], index) => (
            <article className={`value-card value-${index + 1}`} key={title}>
              <span className="symbol">{icon}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
        <div className="closing-card">
          <strong>Together, we make a difference.</strong>
          <span>Be part of a kind, connected community.</span>
        </div>
      </section>
    </main>
  );
}

const events = [
  [
    "12",
    "DEC",
    "Community winter gathering",
    "An afternoon of conversation, activities and new friendships.",
    "Saturday • 2:00 PM",
  ],
  [
    "18",
    "DEC",
    "Skills & sharing workshop",
    "Share what you know and learn something new together.",
    "Friday • 11:00 AM",
  ],
  [
    "09",
    "JAN",
    "Neighbourhood clean-up",
    "Let’s make our local spaces brighter and more welcoming.",
    "Saturday • 10:00 AM",
  ],
];

function Events() {
  return (
    <main className="standard-page page-enter">
      <Header active="events" />
      <section className="title-section">
        <span className="eyebrow">COME TOGETHER</span>
        <h1>
          Our community
          <br />
          events
        </h1>
        <p>
          Meet new people, share experiences and make
          <br className="mobile-break" /> memories at our upcoming activities.
        </p>
      </section>
      <section className="feature-card">
        <div>
          <span>MAKE CONNECTIONS</span>
          <strong>
            There is always
            <br />
            something happening.
          </strong>
        </div>
        <div className="feature-symbol">✿</div>
      </section>
      <section className="listing-section">
        <h2>UPCOMING EVENTS</h2>
        <div className="event-list">
          {events.map(([day, month, title, copy, time], index) => (
            <article className="event-card" key={title}>
              <div className={`date date-${index + 1}`}>
                <strong>{day}</strong>
                <span>{month}</span>
              </div>
              <div>
                <h3>{title}</h3>
                <p>{copy}</p>
                <a href="#contact">{time}&nbsp;&nbsp;&nbsp; →</a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}

const stories = [
  [
    "♡",
    "WELLBEING",
    "Small habits, happier days",
    "Simple ways to care for your mind, body and everyday wellbeing.",
    "5 min read",
  ],
  [
    "✎",
    "STUDY & CAREER",
    "Your next step starts here",
    "Practical ideas to build skills, confidence and new opportunities.",
    "4 min read",
  ],
  [
    "✿",
    "COMMUNITY LIFE",
    "Find your people, find your place",
    "Discover local activities and ways to feel more connected.",
    "3 min read",
  ],
];

function Blog() {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Wellbeing", "Education", "Lifestyle"];
  return (
    <main className="standard-page page-enter">
      <Header active="blog" />
      <section className="title-section">
        <span className="eyebrow">BLOG &amp; RESOURCES</span>
        <h1>
          Stories that bring
          <br />
          us together
        </h1>
        <p>
          Ideas, advice and inspiration to help our
          <br className="mobile-break" /> community learn, connect and grow.
        </p>
      </section>
      <section className="feature-card blog-feature">
        <div>
          <span>LEARN&nbsp; • &nbsp;SHARE&nbsp; • &nbsp;GROW</span>
          <strong>
            Good things happen when
            <br />
            we grow together.
          </strong>
        </div>
        <div className="feature-symbol">✦</div>
      </section>
      <section className="listing-section blog-listing">
        <h2>Explore the latest stories and useful guides.</h2>
        <div className="filters" aria-label="Filter stories">
          {filters.map((name) => (
            <button
              className={filter === name ? "selected" : ""}
              onClick={() => setFilter(name)}
              key={name}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="story-list">
          {stories.map(([icon, category, title, copy, time], index) => (
            <article className="story-card" key={title}>
              <div className={`story-icon story-icon-${index + 1}`}>{icon}</div>
              <div>
                <span>{category}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
                <small>
                  {time}&nbsp;&nbsp;&nbsp;&nbsp; <a href="#contact">Read more →</a>
                </small>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
    window.setTimeout(() => {
      window.location.hash = "home";
    }, 700);
  }
  return (
    <main className="standard-page page-enter">
      <Header active="contact" />
      <section className="title-section contact-title">
        <span className="eyebrow">WE’RE HERE FOR YOU</span>
        <h1>Get in touch</h1>
        <p>
          Have a question, an idea or want to get involved?
          <br />
          We would love to hear from you.
        </p>
      </section>
      <section className="contact-callout">
        <span>✉</span>
        <div>
          <strong>Let’s start a conversation</strong>
          <p>Your voice helps our community grow.</p>
        </div>
      </section>
      <section className="contact-content">
        <div>
          <h2 className="eyebrow">CONTACT DETAILS</h2>
          <div className="contact-details">
            <article>
              <span>✉</span>
              <div>
                <strong>Email</strong>
                <p>hello@ourcommunity.org</p>
              </div>
            </article>
            <article>
              <span>⌖</span>
              <div>
                <strong>Location</strong>
                <p>London, United Kingdom</p>
              </div>
            </article>
            <article>
              <span>◷</span>
              <div>
                <strong>Office hours</strong>
                <p>Monday – Friday, 9am – 5pm</p>
              </div>
            </article>
          </div>
        </div>
        <form onSubmit={submit}>
          <h2 className="eyebrow">SEND US A MESSAGE</h2>
          <label>
            Your name
            <input required placeholder="Enter your full name" />
          </label>
          <label>
            Email address
            <input required type="email" placeholder="Enter your email address" />
          </label>
          <label>
            Subject
            <input required placeholder="What is your message about?" />
          </label>
          <label>
            Your message
            <textarea required placeholder="Write your message here..." />
          </label>
          <button type="submit">{sent ? "Message sent" : "Send message  →"}</button>
        </form>
      </section>
      <Footer />
    </main>
  );
}

export default function App() {
  const [route, setRoute] = useState<Route>(routeFromHash);
  useEffect(() => {
    const update = () => {
      setRoute(routeFromHash());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", update);
    if (!window.location.hash) window.history.replaceState(null, "", "#home");
    return () => window.removeEventListener("hashchange", update);
  }, []);
  return route === "home" ? (
    <Home />
  ) : route === "about" ? (
    <About />
  ) : route === "events" ? (
    <Events />
  ) : route === "blog" ? (
    <Blog />
  ) : (
    <Contact />
  );
}

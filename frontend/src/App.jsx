import { useState } from "react";
import { experiences, products, profile } from "./data.js";

function Navbar() {
  return (
    <header className="site-header">
      <nav className="nav">
        <a className="brand" href="#home">
          {profile.siteName}
        </a>
        <div className="nav-links">
          <a href="#about">關於我</a>
          <a href="#products">商品展示</a>
          <a href="#experiences">經歷展示</a>
          <a href="#contact">聯絡我</a>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section" id="home">
      <p className="eyebrow">{profile.role}</p>
      <h1>{profile.name}</h1>
      <p className="hero-copy">{profile.intro}</p>
      <div className="hero-actions">
        <a className="button button-light" href="#products">
          查看商品
        </a>
        <a className="button button-outline" href="#experiences">
          查看經歷
        </a>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about" id="about">
      <p className="eyebrow">About</p>
      <h2>關於我</h2>
      <p>
        我專注於把專業經驗轉化為實際可用的服務與產品，重視品質、效率與長期合作關係。
        這個網站整理我的個人介紹、商品資訊與過往經歷，讓你更快速認識我以及我所提供的內容。
      </p>
    </section>
  );
}

function ProductCard({ product, onSelect }) {
  return (
    <button className="card" type="button" onClick={() => onSelect(product, "product")}>
      <img src={product.image} alt={product.name} />
      <span className="card-label">商品</span>
      <h3>{product.name}</h3>
      <p>{product.summary}</p>
      <span className="card-link">查看詳細資訊</span>
    </button>
  );
}

function ExperienceCard({ experience, onSelect }) {
  return (
    <button className="card" type="button" onClick={() => onSelect(experience, "experience")}>
      <img src={experience.image} alt={experience.title} />
      <span className="card-label">{experience.year}</span>
      <h3>{experience.title}</h3>
      <p>{experience.summary}</p>
      <span className="card-link">閱讀詳細故事</span>
    </button>
  );
}

function ProductSection({ onSelect }) {
  return (
    <section className="section light-section" id="products">
      <p className="eyebrow">Products</p>
      <h2>商品展示</h2>
      <div className="grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onSelect={onSelect} />
        ))}
      </div>
    </section>
  );
}

function ExperienceSection({ onSelect }) {
  return (
    <section className="section light-section" id="experiences">
      <p className="eyebrow">Experiences</p>
      <h2>經歷展示</h2>
      <div className="grid">
        {experiences.map((experience) => (
          <ExperienceCard key={experience.id} experience={experience} onSelect={onSelect} />
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section contact" id="contact">
      <p className="eyebrow">Contact</p>
      <h2>聯絡我</h2>
      <p>
        Email：
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </p>
      <p>
        社群或網站連結：
        <a href={profile.socialLink}>請先填入連結</a>
      </p>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p>© 2026 {profile.siteName}. All rights reserved.</p>
    </footer>
  );
}

function DetailModal({ selected, onClose }) {
  if (!selected) {
    return null;
  }

  const isProduct = selected.type === "product";
  const item = selected.item;

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <section
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="close-button" type="button" onClick={onClose} aria-label="關閉詳細資訊">
          ×
        </button>
        <img src={item.image} alt={isProduct ? item.name : item.title} />
        <div className="modal-content">
          <p className="eyebrow">{isProduct ? "商品詳細資訊" : item.year}</p>
          <h2 id="detail-title">{isProduct ? item.name : item.title}</h2>
          <p>{isProduct ? item.detail : item.story}</p>
          <dl>
            <div>
              <dt>{isProduct ? "適合對象" : "相關成果"}</dt>
              <dd>{isProduct ? item.audience : item.result}</dd>
            </div>
            {isProduct && (
              <div>
                <dt>價格或合作方式</dt>
                <dd>{item.pricing}</dd>
              </div>
            )}
          </dl>
        </div>
      </section>
    </div>
  );
}

export default function App() {
  const [selected, setSelected] = useState(null);

  function handleSelect(item, type) {
    setSelected({ item, type });
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <ProductSection onSelect={handleSelect} />
        <ExperienceSection onSelect={handleSelect} />
        <Contact />
      </main>
      <Footer />
      <DetailModal selected={selected} onClose={() => setSelected(null)} />
    </>
  );
}

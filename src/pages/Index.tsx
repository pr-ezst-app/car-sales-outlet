import { useState, useEffect } from "react";
import Icon from "@/components/ui/icon";

const HERO_IMG = "https://cdn.ezst.app/projects/50208694-f69e-4ead-8256-61343b583fcf/files/bf74a0c7-919b-400d-8207-a712fb630620.jpg";
const SHOWROOM_IMG = "https://cdn.ezst.app/projects/50208694-f69e-4ead-8256-61343b583fcf/files/656da957-78a2-45e6-ae7d-b16147fd446a.jpg";

const CARS = [
  { id: 1, make: "BMW", model: "M5 Competition", year: 2024, price: 9800000, mileage: 0, fuel: "Бензин", body: "Седан", color: "Чёрный", img: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=80" },
  { id: 2, make: "Mercedes", model: "AMG GT 63", year: 2023, price: 12500000, mileage: 8200, fuel: "Бензин", body: "Купе", color: "Серебро", img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&q=80" },
  { id: 3, make: "Porsche", model: "911 Turbo S", year: 2024, price: 18900000, mileage: 0, fuel: "Бензин", body: "Купе", color: "Белый", img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80" },
  { id: 4, make: "Audi", model: "RS7 Sportback", year: 2023, price: 8750000, mileage: 15400, fuel: "Бензин", body: "Лифтбек", color: "Серый", img: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&q=80" },
  { id: 5, make: "Tesla", model: "Model S Plaid", year: 2024, price: 7200000, mileage: 3100, fuel: "Электро", body: "Седан", color: "Красный", img: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=600&q=80" },
  { id: 6, make: "Lamborghini", model: "Urus Performante", year: 2023, price: 27000000, mileage: 0, fuel: "Бензин", body: "SUV", color: "Жёлтый", img: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&q=80" },
];

const MAKES = ["Все", "Audi", "BMW", "Lamborghini", "Mercedes", "Porsche", "Tesla"];
const BODIES = ["Все", "Седан", "Купе", "SUV", "Лифтбек"];
const FUELS = ["Все", "Бензин", "Электро"];

const NAV_ITEMS = [
  { label: "Главная", id: "home" },
  { label: "Каталог", id: "catalog" },
  { label: "О нас", id: "about" },
  { label: "Услуги", id: "services" },
];

const SERVICES = [
  { icon: "Search", title: "Подбор автомобиля", desc: "Персональный менеджер поможет найти идеальный автомобиль под ваши запросы и бюджет." },
  { icon: "CreditCard", title: "Автокредитование", desc: "Выгодные кредитные программы с одобрением за 30 минут. Ставка от 3.9% годовых." },
  { icon: "RefreshCw", title: "Trade-in", desc: "Обменяйте ваш автомобиль на новый с выгодой. Оценка за 15 минут без очередей." },
  { icon: "Wrench", title: "Сервисное обслуживание", desc: "Официальный сервис с гарантией. Оригинальные запчасти и квалифицированные мастера." },
  { icon: "FileText", title: "Страхование", desc: "КАСКО и ОСАГО по лучшим тарифам. Оформление прямо в шоуруме за 20 минут." },
  { icon: "Truck", title: "Доставка", desc: "Доставим выбранный автомобиль до вашего дома или офиса по всей России." },
];

function formatPrice(p: number) {
  if (p >= 1000000) return `${(p / 1000000).toFixed(1)} млн ₽`;
  return `${(p / 1000).toFixed(0)} тыс ₽`;
}

export default function Index() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  const [make, setMake] = useState("Все");
  const [body, setBody] = useState("Все");
  const [fuel, setFuel] = useState("Все");
  const [maxPrice, setMaxPrice] = useState(30000000);
  const [maxMileage, setMaxMileage] = useState(100000);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const handler = () => {
      const sections = [...NAV_ITEMS.map(n => n.id)].reverse();
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const filtered = CARS.filter(c => {
    if (make !== "Все" && c.make !== make) return false;
    if (body !== "Все" && c.body !== body) return false;
    if (fuel !== "Все" && c.fuel !== fuel) return false;
    if (c.price > maxPrice) return false;
    if (c.mileage > maxMileage) return false;
    if (search && !`${c.make} ${c.model}`.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="min-h-screen" style={{ background: "#0A0A0A" }}>

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-display text-2xl tracking-widest" style={{ color: "#F5A623" }}>
            APEX <span style={{ color: "#F5F5F5" }}>MOTORS</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map(n => (
              <button
                key={n.id}
                onClick={() => scrollTo(n.id)}
                className={`nav-link text-sm tracking-widest uppercase ${activeSection === n.id ? "active" : ""}`}
                style={{ color: activeSection === n.id ? "#F5A623" : "#999" }}
              >
                {n.label}
              </button>
            ))}
          </div>
          <button
            className="hidden md:block btn-gold px-5 py-2 text-xs tracking-widest uppercase rounded"
            onClick={() => scrollTo("catalog")}
          >
            Найти авто
          </button>
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            <Icon name={menuOpen ? "X" : "Menu"} size={22} style={{ color: "#F5A623" }} />
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden px-6 pb-4 flex flex-col gap-4" style={{ background: "#0A0A0A" }}>
            {NAV_ITEMS.map(n => (
              <button key={n.id} onClick={() => scrollTo(n.id)}
                className="text-left text-sm tracking-widest uppercase py-2"
                style={{ color: "#999", borderBottom: "1px solid #1A1A1A" }}>
                {n.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* HERO */}
      <section id="home" className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={HERO_IMG} alt="Hero car" className="w-full h-full object-cover" style={{ opacity: 0.45 }} />
          <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, #0A0A0A 40%, transparent 100%)" }} />
          <div className="absolute inset-0" style={{ background: "linear-gradient(0deg, #0A0A0A 0%, transparent 60%)" }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 pt-16">
          <div className="animate-fade-up delay-100">
            <p className="text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "#F5A623" }}>
              Премиальный автосалон
            </p>
          </div>
          <div className="animate-fade-up delay-200">
            <h1 className="font-display leading-none mb-2" style={{ fontSize: "clamp(56px, 10vw, 120px)", color: "#F5F5F5" }}>
              DRIVE
            </h1>
            <h1 className="font-display leading-none mb-6" style={{ fontSize: "clamp(56px, 10vw, 120px)" }}>
              <span className="gold-shimmer">THE FUTURE</span>
            </h1>
          </div>
          <div className="animate-fade-up delay-300">
            <p className="text-base max-w-md mb-8" style={{ color: "#888", lineHeight: 1.7 }}>
              Более 200 премиальных автомобилей в наличии. Персональный подбор,
              выгодные условия кредитования и trade-in.
            </p>
          </div>
          <div className="animate-fade-up delay-400 flex flex-wrap gap-3">
            <button className="btn-gold px-8 py-3 text-sm tracking-widest uppercase rounded" onClick={() => scrollTo("catalog")}>
              Смотреть каталог
            </button>
            <button className="btn-outline-gold px-8 py-3 text-sm tracking-widest uppercase rounded" onClick={() => scrollTo("about")}>
              О компании
            </button>
          </div>
          <div className="animate-fade-up delay-500 flex gap-10 mt-16">
            {[["200+", "Авто в наличии"], ["15 лет", "На рынке"], ["4.9★", "Рейтинг"]].map(([v, l]) => (
              <div key={l}>
                <div className="font-display text-3xl" style={{ color: "#F5A623" }}>{v}</div>
                <div className="text-xs tracking-widest uppercase mt-1" style={{ color: "#666" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <Icon name="ChevronDown" size={20} style={{ color: "#F5A623" }} />
        </div>
      </section>

      {/* CATALOG */}
      <section id="catalog" className="py-24 max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "#F5A623" }}>Наш парк</p>
          <h2 className="font-display text-5xl mb-2" style={{ color: "#F5F5F5" }}>КАТАЛОГ</h2>
          <span className="gold-line" style={{ width: "64px", display: "block", height: "2px", background: "#F5A623" }} />
        </div>

        {/* FILTERS */}
        <div className="rounded-lg p-6 mb-8" style={{ background: "#111111", border: "1px solid #1A1A1A" }}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="lg:col-span-3">
              <div className="relative">
                <Icon name="Search" size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#666" }} />
                <input
                  type="text"
                  placeholder="Поиск по марке или модели..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded text-sm outline-none"
                  style={{ background: "#1A1A1A", border: "1px solid #2A2A2A", color: "#F5F5F5" }}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs tracking-widest uppercase mb-2" style={{ color: "#666" }}>Марка</label>
              <div className="flex flex-wrap gap-2">
                {MAKES.map(m => (
                  <button key={m} onClick={() => setMake(m)}
                    className="px-3 py-1 text-xs rounded tracking-wide transition-all"
                    style={{
                      background: make === m ? "#F5A623" : "#1A1A1A",
                      color: make === m ? "#0A0A0A" : "#888",
                      border: `1px solid ${make === m ? "#F5A623" : "#2A2A2A"}`
                    }}>
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs tracking-widest uppercase mb-2" style={{ color: "#666" }}>Кузов</label>
              <div className="flex flex-wrap gap-2">
                {BODIES.map(b => (
                  <button key={b} onClick={() => setBody(b)}
                    className="px-3 py-1 text-xs rounded tracking-wide transition-all"
                    style={{
                      background: body === b ? "#F5A623" : "#1A1A1A",
                      color: body === b ? "#0A0A0A" : "#888",
                      border: `1px solid ${body === b ? "#F5A623" : "#2A2A2A"}`
                    }}>
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs tracking-widest uppercase mb-2" style={{ color: "#666" }}>Топливо</label>
              <div className="flex flex-wrap gap-2">
                {FUELS.map(f => (
                  <button key={f} onClick={() => setFuel(f)}
                    className="px-3 py-1 text-xs rounded tracking-wide transition-all"
                    style={{
                      background: fuel === f ? "#F5A623" : "#1A1A1A",
                      color: fuel === f ? "#0A0A0A" : "#888",
                      border: `1px solid ${fuel === f ? "#F5A623" : "#2A2A2A"}`
                    }}>
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs tracking-widest uppercase mb-2" style={{ color: "#666" }}>
                Цена до: <span style={{ color: "#F5A623" }}>{formatPrice(maxPrice)}</span>
              </label>
              <input type="range" min={1000000} max={30000000} step={500000}
                value={maxPrice} onChange={e => setMaxPrice(+e.target.value)} className="w-full" />
            </div>

            <div>
              <label className="block text-xs tracking-widest uppercase mb-2" style={{ color: "#666" }}>
                Пробег до: <span style={{ color: "#F5A623" }}>{maxMileage === 100000 ? "Любой" : `${maxMileage.toLocaleString()} км`}</span>
              </label>
              <input type="range" min={0} max={100000} step={5000}
                value={maxMileage} onChange={e => setMaxMileage(+e.target.value)} className="w-full" />
            </div>

            <div className="flex items-end">
              <button
                onClick={() => { setMake("Все"); setBody("Все"); setFuel("Все"); setMaxPrice(30000000); setMaxMileage(100000); setSearch(""); }}
                className="btn-outline-gold px-4 py-2 text-xs tracking-widest uppercase rounded w-full">
                Сбросить
              </button>
            </div>
          </div>
        </div>

        <p className="text-sm mb-6" style={{ color: "#666" }}>
          Найдено: <span style={{ color: "#F5A623" }}>{filtered.length}</span> автомобилей
        </p>

        {filtered.length === 0 ? (
          <div className="text-center py-20" style={{ color: "#555" }}>
            <Icon name="Car" size={48} className="mx-auto mb-4" style={{ color: "#2A2A2A" }} />
            <p className="text-lg">Автомобили не найдены</p>
            <p className="text-sm mt-2">Попробуйте изменить фильтры</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((car) => (
              <div key={car.id} className="card-hover rounded-lg overflow-hidden" style={{ background: "#111111", border: "1px solid #1A1A1A" }}>
                <div className="relative h-52 overflow-hidden">
                  <img src={car.img} alt={`${car.make} ${car.model}`}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(0deg, #111111 0%, transparent 50%)" }} />
                  {car.mileage === 0 && (
                    <span className="absolute top-3 right-3 text-xs px-2 py-1 rounded" style={{ background: "#F5A623", color: "#0A0A0A", fontWeight: 700 }}>
                      НОВЫЙ
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between mb-1">
                    <div>
                      <p className="text-xs tracking-widest uppercase" style={{ color: "#666" }}>{car.make}</p>
                      <h3 className="font-display text-xl tracking-wide" style={{ color: "#F5F5F5" }}>{car.model}</h3>
                    </div>
                    <span className="text-xs px-2 py-1 rounded" style={{ background: "#1A1A1A", color: "#888" }}>{car.year}</span>
                  </div>
                  <div className="flex gap-4 my-3 text-xs" style={{ color: "#666" }}>
                    <span className="flex items-center gap-1">
                      <Icon name="Gauge" size={12} style={{ color: "#F5A623" }} />
                      {car.mileage === 0 ? "0 км" : `${car.mileage.toLocaleString()} км`}
                    </span>
                    <span className="flex items-center gap-1">
                      <Icon name="Fuel" size={12} style={{ color: "#F5A623" }} />
                      {car.fuel}
                    </span>
                    <span className="flex items-center gap-1">
                      <Icon name="Car" size={12} style={{ color: "#F5A623" }} />
                      {car.body}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <div className="font-display text-2xl" style={{ color: "#F5A623" }}>
                      {formatPrice(car.price)}
                    </div>
                    <button className="btn-gold px-4 py-2 text-xs tracking-widest uppercase rounded">
                      Подробнее
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 overflow-hidden" style={{ background: "#0D0D0D" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "#F5A623" }}>Кто мы</p>
              <h2 className="font-display text-5xl mb-2" style={{ color: "#F5F5F5" }}>О КОМПАНИИ</h2>
              <span style={{ display: "block", width: "64px", height: "2px", background: "#F5A623", marginBottom: "2rem" }} />
              <p className="text-base mb-6" style={{ color: "#888", lineHeight: 1.8 }}>
                APEX Motors — это не просто автосалон. Это место, где рождается любовь к автомобилям.
                Мы работаем с 2009 года и за это время помогли более 10 000 клиентам найти свой идеальный автомобиль.
              </p>
              <p className="text-base mb-10" style={{ color: "#888", lineHeight: 1.8 }}>
                Наша команда — это сертифицированные специалисты, влюблённые в своё дело.
                Мы предлагаем только лучшие автомобили ведущих мировых производителей с полной историей и гарантией.
              </p>
              <div className="grid grid-cols-2 gap-6">
                {[["10 000+", "Довольных клиентов"], ["50+", "Марок авто"], ["15", "Лет на рынке"], ["3", "Шоурума в Москве"]].map(([v, l]) => (
                  <div key={l} className="p-4 rounded" style={{ background: "#111111", border: "1px solid #1A1A1A" }}>
                    <div className="font-display text-3xl" style={{ color: "#F5A623" }}>{v}</div>
                    <div className="text-xs mt-1" style={{ color: "#666" }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="rounded-lg overflow-hidden" style={{ border: "1px solid #1A1A1A" }}>
                <img src={SHOWROOM_IMG} alt="Showroom" className="w-full h-[450px] object-cover" />
              </div>
              <div className="absolute -bottom-6 -left-6 p-5 rounded-lg"
                style={{ background: "#111", border: "1px solid #F5A623", backdropFilter: "blur(12px)" }}>
                <div className="font-display text-4xl" style={{ color: "#F5A623" }}>4.9</div>
                <div className="text-xs tracking-widest uppercase mt-1" style={{ color: "#888" }}>Рейтинг клиентов</div>
                <div className="flex gap-0.5 mt-2">
                  {[1, 2, 3, 4, 5].map(s => <span key={s} style={{ color: "#F5A623" }}>★</span>)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "#F5A623" }}>Что мы предлагаем</p>
          <h2 className="font-display text-5xl mb-2" style={{ color: "#F5F5F5" }}>УСЛУГИ</h2>
          <span style={{ display: "block", width: "64px", height: "2px", background: "#F5A623" }} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((s) => (
            <div key={s.title} className="card-hover p-6 rounded-lg"
              style={{ background: "#111111", border: "1px solid #1A1A1A" }}>
              <div className="w-12 h-12 rounded mb-4 flex items-center justify-center"
                style={{ background: "#1A1A1A", border: "1px solid #2A2A2A" }}>
                <Icon name={s.icon} size={20} style={{ color: "#F5A623" }} />
              </div>
              <h3 className="font-display text-xl mb-2 tracking-wide" style={{ color: "#F5F5F5" }}>{s.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "#777" }}>{s.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 rounded-lg p-10 text-center relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, #1A1500 0%, #0A0A0A 50%, #1A1500 100%)", border: "1px solid #3A2800" }}>
          <div className="absolute inset-0 opacity-5"
            style={{ backgroundImage: "repeating-linear-gradient(45deg, #F5A623 0, #F5A623 1px, transparent 0, transparent 50%)", backgroundSize: "20px 20px" }} />
          <div className="relative">
            <h3 className="font-display text-4xl mb-4" style={{ color: "#F5F5F5" }}>ГОТОВЫ К ТЕСТ-ДРАЙВУ?</h3>
            <p className="text-base mb-8 max-w-lg mx-auto" style={{ color: "#888" }}>
              Запишитесь на тест-драйв любого автомобиля из нашего каталога и ощутите мощь вживую.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <button className="btn-gold px-10 py-3 text-sm tracking-widest uppercase rounded">
                Записаться на тест-драйв
              </button>
              <button className="btn-outline-gold px-10 py-3 text-sm tracking-widest uppercase rounded">
                Позвонить нам
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12" style={{ background: "#060606", borderTop: "1px solid #1A1A1A" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
            <div>
              <div className="font-display text-2xl tracking-widest mb-4" style={{ color: "#F5A623" }}>
                APEX <span style={{ color: "#F5F5F5" }}>MOTORS</span>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "#666" }}>
                Премиальный автосалон в Москве. Лучшие автомобили по лучшим ценам с полной гарантией.
              </p>
            </div>
            <div>
              <h4 className="text-xs tracking-widest uppercase mb-4" style={{ color: "#F5A623" }}>Навигация</h4>
              {NAV_ITEMS.map(n => (
                <button key={n.id} onClick={() => scrollTo(n.id)}
                  className="block text-sm mb-2 text-left transition-colors hover:text-yellow-400"
                  style={{ color: "#666" }}>
                  {n.label}
                </button>
              ))}
            </div>
            <div>
              <h4 className="text-xs tracking-widest uppercase mb-4" style={{ color: "#F5A623" }}>Контакты</h4>
              <div className="flex flex-col gap-3">
                {[
                  { icon: "Phone", text: "+7 (495) 123-45-67" },
                  { icon: "Mail", text: "info@apex-motors.ru" },
                  { icon: "MapPin", text: "Москва, Пресненская наб. 12" },
                ].map(({ icon, text }) => (
                  <div key={text} className="flex items-center gap-3 text-sm" style={{ color: "#666" }}>
                    <Icon name={icon} size={14} style={{ color: "#F5A623" }} />
                    {text}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="pt-8 flex items-center justify-between flex-wrap gap-4"
            style={{ borderTop: "1px solid #1A1A1A" }}>
            <p className="text-xs" style={{ color: "#444" }}>© 2024 APEX Motors. Все права защищены.</p>
            <div className="flex gap-4">
              {["vk", "tg", "yt"].map(s => (
                <button key={s} className="w-8 h-8 rounded flex items-center justify-center transition-all"
                  style={{ background: "#111", border: "1px solid #2A2A2A", color: "#666" }}>
                  <Icon name="ExternalLink" size={12} style={{ color: "#666" }} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

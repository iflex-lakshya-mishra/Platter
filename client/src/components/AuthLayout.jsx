const AuthLayout = ({ headline, subtitle, children }) => (
  <main className="auth-page">
    <div aria-hidden="true" className="auth-frame" />
    <div className="auth-layout">
      <section className="auth-hero" aria-label="Platter">
        <p className="auth-brand">PLATTER</p>
        <h1 className="auth-headline">{headline}</h1>
        <p className="auth-subtitle">{subtitle}</p>
        <div aria-hidden="true" className="auth-food-stage">
          <span className="auth-food auth-food--coffee">
            <img alt="" draggable="false" src="/assets/products/caramel-chocolate-milkshake.webp" />
          </span>
          <span className="auth-food auth-food--fries">
            <img alt="" draggable="false" src="/assets/products/french-fries.webp" />
          </span>
          <span className="auth-food auth-food--rolls">
            <img alt="" draggable="false" src="/assets/products/spring-rolls.webp" />
          </span>
          <span className="auth-food auth-food--bowl">
            <img alt="" draggable="false" src="/assets/products/chicken-noodle-bowl.webp" />
          </span>
        </div>
      </section>
      <section className="auth-card">
        {children}
      </section>
    </div>
  </main>
)

export default AuthLayout

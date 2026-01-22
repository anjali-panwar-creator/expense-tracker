const Header = () => {
  return (
    <header className="page-header">
      <div className="page-header__content">
        <p className="eyebrow">Smart Expense Visualizer</p>
        <h1 className="page-title">Clarity for every rupee and dollar you track.</h1>
        <p className="page-subtitle">
          Log expenses, shape your spending story, and watch categories update in real time.
        </p>
      </div>
      <div className="header-card">
        <p className="header-card__title">At a glance</p>
        <div className="header-card__grid">
          <div className="header-card__item">
            <span className="header-card__label">Live totals</span>
            <span className="header-card__value">Auto-calculated</span>
          </div>
          <div className="header-card__item">
            <span className="header-card__label">Charts</span>
            <span className="header-card__value">Interactive Pie</span>
          </div>
          <div className="header-card__item">
            <span className="header-card__label">Mobile-first</span>
            <span className="header-card__value">Responsive Flex</span>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header

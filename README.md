# Smart Expense Visualizer

A single-page expense tracker built with React and Chart.js. Add, edit, and delete expenses while the dashboard recalculates totals and category breakdowns instantly. The UI is mobile-first and designed for clarity with expressive typography and warm gradients.

## Features
- Add, edit, and delete expenses with instant state updates.
- Real-time totals, averages, and top-category insights.
- Interactive Pie chart and category breakdown list (Chart.js).
- Mobile-first layout using Flexbox and responsive CSS grid.
- Clean component structure for easy maintenance.

## Tech Stack
- React + Vite
- Chart.js + react-chartjs-2
- CSS (custom properties, animations, responsive layout)

## Project Structure
```
src/
  components/
    ChartPanel.jsx
    ExpenseForm.jsx
    ExpenseItem.jsx
    ExpenseList.jsx
    Header.jsx
    SummaryCard.jsx
  data/
    categories.js
    seedExpenses.js
  styles/
    app.css
    base.css
  utils/
    format.js
  App.jsx
  main.jsx
```

## Getting Started
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Customize
- Currency formatting lives in `src/utils/format.js`.
- Category labels and chart colors live in `src/data/categories.js`.

## Notes
Seeded expenses are included for a quick first look. Clear them or edit them as needed once you start tracking your own data.

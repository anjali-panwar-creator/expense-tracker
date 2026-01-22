export const categories = [
  { id: 'essentials', label: 'Essentials', color: '#E89B4F' },
  { id: 'groceries', label: 'Groceries', color: '#4E9F9A' },
  { id: 'transport', label: 'Transport', color: '#5C7AEA' },
  { id: 'lifestyle', label: 'Lifestyle', color: '#E85D75' },
  { id: 'health', label: 'Health', color: '#7AC77F' },
  { id: 'savings', label: 'Savings', color: '#8B7ACD' },
  { id: 'subscriptions', label: 'Subscriptions', color: '#F4C060' },
  { id: 'other', label: 'Other', color: '#9AA3B2' },
]

export const categoryLookup = categories.reduce((accumulator, category) => {
  accumulator[category.id] = category
  return accumulator
}, {})

export const defaultCategoryId = categories[0].id

export default {
  name: 'expense',
  title: 'Expense',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Expense Name',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'amount',
      title: 'Amount',
      type: 'number',
      validation: Rule => Rule.required().min(1)
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: ['Food', 'Transport', 'Shopping', 'Bills', 'Health', 'Other']
      },
      validation: Rule => Rule.required()
    },
    {
      name: 'date',
      title: 'Date',
      type: 'datetime',
      initialValue: () => new Date().toISOString()
    }
  ]
}
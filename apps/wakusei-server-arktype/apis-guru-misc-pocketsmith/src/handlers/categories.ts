import { os } from '@orpc/server'
import { type } from 'arktype'
import { CategoryRuleSchema, CategorySchema, TransactionSchema } from '../components'

export const getCategoriesId = os
  .route({
    method: 'GET',
    path: '/categories/{id}',
    tags: ['Categories'],
    summary: 'Get category',
    description: 'Gets a particular category by its ID.',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(CategorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCategoriesId = os
  .route({
    method: 'PUT',
    path: '/categories/{id}',
    tags: ['Categories'],
    summary: 'Update category',
    description: 'Updates a category by its ID.',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'colour?': type('string').describe('A new CSS-style hex colour for the category.'),
      'is_bill?': type('boolean').describe('Set the category as a bill category.'),
      'is_transfer?': type('boolean').describe('Set the category as a transfer category.'),
      'parent_id?': type('number.integer').describe(
        'The unique identifier of a parent category for the category, making this category a child of that category.',
      ),
      'refund_behaviour?': type("'debits_are_deductions' | 'credits_are_refunds' | null").describe(
        'Set the refund behaviour of the category.',
      ),
      'roll_up?': type('boolean').describe(
        'Set the category to be rolled up into its parent category.',
      ),
      'title?': type('string').describe('A new title for the category.'),
    }),
  )
  .output(CategorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCategoriesId = os
  .route({
    method: 'DELETE',
    path: '/categories/{id}',
    tags: ['Categories'],
    summary: 'Delete category',
    description:
      'Deletes a particular category by its ID. This will delete all budgets within the category, and uncategorize all transactions assigned to the category.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCategoriesIdCategoryRules = os
  .route({
    method: 'POST',
    path: '/categories/{id}/category_rules',
    tags: ['Category Rules'],
    summary: 'Create category rule in category',
    description: 'Creates a rule to allocate a category to transactions.',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'apply_to_all?': type('boolean').describe(
        'Apply the created category rule to all transactions.',
      ),
      'apply_to_uncategorised?': type('boolean').describe(
        'Apply the created category rule to all uncategorised transactions.',
      ),
      payee_matches: type('string').describe('The keyword/s to match the transaction payees.'),
    }),
  )
  .output(CategoryRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCategoriesIdTransactions = os
  .route({
    method: 'GET',
    path: '/categories/{id}/transactions',
    tags: ['Transactions'],
    summary: 'List transactions in categories',
    description: 'Lists transactions belonging to one or more categories by their IDs.',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string'),
      'start_date?': type('string'),
      'end_date?': type('string'),
      'updated_since?': type('string'),
      'uncategorised?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'type?': type("'debit' | 'credit'"),
      'needs_review?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(TransactionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

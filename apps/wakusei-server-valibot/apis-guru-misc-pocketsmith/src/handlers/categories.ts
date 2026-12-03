import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      colour: v.optional(
        v.pipe(
          v.string(),
          v.description('A new CSS-style hex colour for the category.'),
          v.metadata({ examples: ['#e0e7ff'] }),
        ),
      ),
      is_bill: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Set the category as a bill category.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      is_transfer: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Set the category as a transfer category.'),
          v.metadata({ examples: [false] }),
        ),
      ),
      parent_id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The unique identifier of a parent category for the category, making this category a child of that category.',
          ),
          v.metadata({ examples: [42] }),
        ),
      ),
      refund_behaviour: v.optional(
        v.pipe(
          v.nullable(v.picklist(['debits_are_deductions', 'credits_are_refunds'])),
          v.description('Set the refund behaviour of the category.'),
          v.metadata({ examples: ['credits_are_refunds'] }),
        ),
      ),
      roll_up: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Set the category to be rolled up into its parent category.'),
          v.metadata({ examples: [false] }),
        ),
      ),
      title: v.optional(
        v.pipe(
          v.string(),
          v.description('A new title for the category.'),
          v.metadata({ examples: ['Food'] }),
        ),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      apply_to_all: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Apply the created category rule to all transactions.'),
          v.metadata({ examples: [false] }),
        ),
      ),
      apply_to_uncategorised: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Apply the created category rule to all uncategorised transactions.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      payee_matches: v.pipe(
        v.string(),
        v.description('The keyword/s to match the transaction payees.'),
        v.metadata({ examples: ['Countdown'] }),
      ),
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
    v.object({
      id: v.string(),
      start_date: v.optional(v.string()),
      end_date: v.optional(v.string()),
      updated_since: v.optional(v.string()),
      uncategorised: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      type: v.optional(v.picklist(['debit', 'credit'])),
      needs_review: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(TransactionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

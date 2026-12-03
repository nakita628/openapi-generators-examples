import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      colour: z
        .string()
        .meta({
          description: 'A new CSS-style hex colour for the category.',
          examples: ['#e0e7ff'],
        })
        .exactOptional(),
      is_bill: z
        .boolean()
        .meta({ description: 'Set the category as a bill category.', examples: [true] })
        .exactOptional(),
      is_transfer: z
        .boolean()
        .meta({ description: 'Set the category as a transfer category.', examples: [false] })
        .exactOptional(),
      parent_id: z
        .int()
        .meta({
          description:
            'The unique identifier of a parent category for the category, making this category a child of that category.',
          examples: [42],
        })
        .exactOptional(),
      refund_behaviour: z
        .enum(['debits_are_deductions', 'credits_are_refunds'])
        .nullable()
        .meta({
          description: 'Set the refund behaviour of the category.',
          examples: ['credits_are_refunds'],
        })
        .exactOptional(),
      roll_up: z
        .boolean()
        .meta({
          description: 'Set the category to be rolled up into its parent category.',
          examples: [false],
        })
        .exactOptional(),
      title: z
        .string()
        .meta({ description: 'A new title for the category.', examples: ['Food'] })
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      apply_to_all: z
        .boolean()
        .meta({
          description: 'Apply the created category rule to all transactions.',
          examples: [false],
        })
        .exactOptional(),
      apply_to_uncategorised: z
        .boolean()
        .meta({
          description: 'Apply the created category rule to all uncategorised transactions.',
          examples: [true],
        })
        .exactOptional(),
      payee_matches: z
        .string()
        .meta({
          description: 'The keyword/s to match the transaction payees.',
          examples: ['Countdown'],
        }),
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
    z.object({
      id: z.string(),
      start_date: z.string().exactOptional(),
      end_date: z.string().exactOptional(),
      updated_since: z.string().exactOptional(),
      uncategorised: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      type: z.enum(['debit', 'credit']).exactOptional(),
      needs_review: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(TransactionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

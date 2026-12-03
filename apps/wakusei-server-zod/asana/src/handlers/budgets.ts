import { os } from '@orpc/server'
import * as z from 'zod'
import { BudgetRequestSchema, BudgetResponseSchema, EmptyResponseSchema } from '../components'

export const getBudgets = os
  .route({
    method: 'GET',
    path: '/budgets',
    tags: ['Budgets'],
    summary: 'Get all budgets',
    description:
      'Gets all budgets for a given *parent*. This will at most return a list of size 1 for a given *parent*.',
    successDescription: 'Successfully retrieved the requested budgets.',
  })
  .input(
    z.object({
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      parent: z.string(),
    }),
  )
  .output(z.object({ data: z.array(BudgetResponseSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBudgets = os
  .route({
    method: 'POST',
    path: '/budgets',
    tags: ['Budgets'],
    summary: 'Create a budget',
    description: 'Creates a new budget.',
    successStatus: 201,
    successDescription: 'Successfully created a new budget.',
  })
  .input(
    z.object({
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      data: BudgetRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: BudgetResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBudgetsBudgetGid = os
  .route({
    method: 'GET',
    path: '/budgets/{budget_gid}',
    tags: ['Budgets'],
    summary: 'Get a budget',
    description: 'Returns the complete budget record for a single budget.',
    successDescription: 'Successfully retrieved the requested budget.',
  })
  .input(
    z.object({
      budget_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'actual',
                'actual.billable_status_filter',
                'actual.units',
                'actual.value',
                'budget_type',
                'estimate',
                'estimate.billable_status_filter',
                'estimate.enabled',
                'estimate.source',
                'estimate.units',
                'estimate.value',
                'parent',
                'parent.name',
                'parent.resource_subtype',
                'total',
                'total.enabled',
                'total.units',
                'total.value',
              ]),
            ),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: BudgetResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBudgetsBudgetGid = os
  .route({
    method: 'PUT',
    path: '/budgets/{budget_gid}',
    tags: ['Budgets'],
    summary: 'Update a budget',
    description:
      'An existing budget can be updated by making a PUT request on the URL for\nthat budget. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged.',
    successDescription: 'Successfully updated the budget.',
  })
  .input(
    z.object({
      budget_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'actual',
                'actual.billable_status_filter',
                'actual.units',
                'actual.value',
                'budget_type',
                'estimate',
                'estimate.billable_status_filter',
                'estimate.enabled',
                'estimate.source',
                'estimate.units',
                'estimate.value',
                'parent',
                'parent.name',
                'parent.resource_subtype',
                'total',
                'total.enabled',
                'total.units',
                'total.value',
              ]),
            ),
          ),
        )
        .exactOptional(),
      data: BudgetRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: BudgetResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBudgetsBudgetGid = os
  .route({
    method: 'DELETE',
    path: '/budgets/{budget_gid}',
    tags: ['Budgets'],
    summary: 'Delete a budget',
    description:
      'A specific, existing budget can be deleted by making a DELETE request on the URL for that budget.\n\nReturns an empty data record.',
    successDescription: 'Successfully deleted the specified budget.',
  })
  .input(
    z.object({
      budget_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
    }),
  )
  .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

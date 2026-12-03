import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      parent: v.string(),
    }),
  )
  .output(v.partial(v.object({ data: v.array(BudgetResponseSchema) })))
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
    v.object({
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      data: v.optional(BudgetRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: BudgetResponseSchema })))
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
    v.object({
      budget_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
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
      ),
    }),
  )
  .output(v.partial(v.object({ data: BudgetResponseSchema })))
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
    v.object({
      budget_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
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
      ),
      data: v.optional(BudgetRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: BudgetResponseSchema })))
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
    v.object({
      budget_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: EmptyResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

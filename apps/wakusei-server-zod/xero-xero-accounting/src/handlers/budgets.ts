import { os } from '@orpc/server'
import * as z from 'zod'
import { BudgetsSchema } from '../components'

export const getBudgets = os
  .route({
    method: 'GET',
    path: '/Budgets',
    tags: ['Accounting'],
    summary: 'Retrieve a list of budgets',
    successDescription: 'Success - return response of type Budgets array with 0 to N Budgets',
  })
  .input(
    z.object({
      IDs: z
        .preprocess((val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        }, z.string())
        .exactOptional(),
      DateTo: z.iso.date().exactOptional(),
      DateFrom: z.iso.date().exactOptional(),
    }),
  )
  .output(BudgetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBudgetsBudgetID = os
  .route({
    method: 'GET',
    path: '/Budgets/{BudgetID}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific budget, which includes budget lines',
    successDescription: 'Success - return response of type Invoices array with specified Invoices',
  })
  .input(
    z.object({
      BudgetID: z.uuid(),
      DateTo: z.iso.date().exactOptional(),
      DateFrom: z.iso.date().exactOptional(),
    }),
  )
  .output(BudgetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

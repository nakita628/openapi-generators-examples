import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'IDs?': type('unknown')
        .pipe((data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        })
        .to('string'),
      'DateTo?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'DateFrom?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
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
    type({
      BudgetID: type('string.uuid'),
      'DateTo?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'DateFrom?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    }),
  )
  .output(BudgetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { type } from 'arktype'
import { AutomationRunEntitySchema } from '../components'

export const getAutomationRuns = os
  .route({
    method: 'GET',
    path: '/automation_runs',
    tags: ['automation_runs'],
    summary: 'List Automation Runs',
    description: 'List Automation Runs',
    successDescription: 'A list of AutomationRuns objects.',
  })
  .input(
    type({
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
      automation_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(AutomationRunEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationRunsId = os
  .route({
    method: 'GET',
    path: '/automation_runs/{id}',
    tags: ['automation_runs'],
    summary: 'Show Automation Run',
    description: 'Show Automation Run',
    successDescription: 'The AutomationRuns object.',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(AutomationRunEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

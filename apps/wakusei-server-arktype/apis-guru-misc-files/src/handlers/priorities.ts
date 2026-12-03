import { os } from '@orpc/server'
import { type } from 'arktype'
import { PriorityEntitySchema } from '../components'

export const getPriorities = os
  .route({
    method: 'GET',
    path: '/priorities',
    tags: ['priorities'],
    summary: 'List Priorities',
    description: 'List Priorities',
    successDescription: 'A list of Priorities objects.',
  })
  .input(
    type({
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      path: type('string'),
    }),
  )
  .output(type(PriorityEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

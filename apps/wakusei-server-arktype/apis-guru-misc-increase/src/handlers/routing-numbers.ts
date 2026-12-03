import { os } from '@orpc/server'
import { type } from 'arktype'
import { RoutingNumberListSchema } from '../components'

export const getRoutingNumbers = os
  .route({
    method: 'GET',
    path: '/routing_numbers',
    summary: 'List Routing Numbers',
    description:
      'You can use this API to confirm if a routing number is valid, such as when a user is providing you with bank account details. Since routing numbers uniquely identify a bank, this will always return 0 or 1 entry. In Sandbox, the only valid routing number for this method is 110000000.',
    successDescription: 'Routing Number List',
  })
  .input(
    type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      routing_number: type('string')
        .narrow((data, ctx) => [...data].length === 9 || ctx.mustBe('exactly 9 characters'))
        .describe('Filter financial institutions by routing number.'),
    }),
  )
  .output(RoutingNumberListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

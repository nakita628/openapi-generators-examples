import { os } from '@orpc/server'
import { type } from 'arktype'

export const getLatestBaseCurrency = os
  .route({
    method: 'GET',
    path: '/latest/{base_currency}',
    summary: 'Returns latest exchange rates in parameter-supplied base currency.',
    successDescription: 'Successful response',
  })
  .input(type({ base_currency: type('string') }))
  .output(
    type({
      'base?': type('string').describe('The currency code you supplied as base in your request'),
      'date?': type('string').describe('The date these exchange rates are for'),
      'rates?': type({ '[string]': 'number' }).describe(
        'Each supported currency code in terms of the base currency',
      ),
      'time_last_updated?': type('number.integer').describe(
        'The epoch time this set of exchange rates was generated',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

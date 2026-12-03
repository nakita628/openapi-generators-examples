import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetKeyExecutives200ResponseSchema } from '../components'

export const getKeyExecutives = os
  .route({
    method: 'GET',
    path: '/key_executives',
    tags: ['fundamentals'],
    summary: 'Key executives',
    description:
      "The key executives endpoint provides detailed information about a company's key executives identified by a specific stock symbol. It returns data such as names, titles, and roles of the executives, which can be useful for understanding the leadership structure of the company.",
  })
  .input(
    type({
      'symbol?': type('string'),
      'figi?': type('string'),
      'isin?': type('string'),
      'cusip?': type('string'),
      'exchange?': type('string'),
      'mic_code?': type('string'),
      'country?': type('string'),
    }),
  )
  .output(GetKeyExecutives200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

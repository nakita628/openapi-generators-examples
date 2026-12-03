import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetSplits200ResponseSchema, RangeSplitsEnumSchema } from '../components'

export const getSplits = os
  .route({
    method: 'GET',
    path: '/splits',
    tags: ['fundamentals'],
    summary: 'Splits',
    description:
      'The splits endpoint provides historical data on stock split events for a specified company. It returns details including the date of each split and the corresponding split factor.',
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
      'range?': RangeSplitsEnumSchema,
      'start_date?': type('string'),
      'end_date?': type('string'),
    }),
  )
  .output(GetSplits200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

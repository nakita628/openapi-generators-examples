import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetDividends200ResponseSchema, RangeEnumSchema } from '../components'

export const getDividends = os
  .route({
    method: 'GET',
    path: '/dividends',
    tags: ['fundamentals'],
    summary: 'Dividends',
    description:
      'The dividends endpoint provides historical dividend data for a specified stock, in many cases covering over a decade. It returns information on dividend payouts, including the ex-date, amount, and frequency. This endpoint is ideal for users tracking dividend histories or evaluating the income potential of stocks.',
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
      'range?': RangeEnumSchema,
      'start_date?': type('string'),
      'end_date?': type('string'),
      'adjust?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(GetDividends200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

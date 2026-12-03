import { os } from '@orpc/server'
import { type } from 'arktype'
import { FormatEnumSchema, GetPrice200ResponseSchema, TypeEnumSchema } from '../components'

export const getPrice = os
  .route({
    method: 'GET',
    path: '/price',
    tags: ['market_data'],
    summary: 'Latest price',
    description:
      'The latest price endpoint provides the latest market price for a specified financial instrument. It returns a single data point representing the current (or the most recently available) trading price.',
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
      'type?': TypeEnumSchema,
      'format?': FormatEnumSchema,
      'delimiter?': type('string'),
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(GetPrice200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

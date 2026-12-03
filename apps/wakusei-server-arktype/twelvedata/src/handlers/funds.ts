import { os } from '@orpc/server'
import { type } from 'arktype'
import { FormatEnumSchema, GetFunds200ResponseSchema } from '../components'

export const getFunds = os
  .route({
    method: 'GET',
    path: '/funds',
    tags: ['reference_data'],
    summary: 'Funds',
    description:
      'The funds endpoint provides a daily updated list of available investment funds. It returns an array containing detailed information about each fund, including identifiers, names, and other relevant attributes.',
  })
  .input(
    type({
      'symbol?': type('string'),
      'figi?': type('string'),
      'isin?': type('string'),
      'cusip?': type('string'),
      'cik?': type('string'),
      'exchange?': type('string'),
      'mic_code?': type('string'),
      'country?': type('string'),
      'format?': FormatEnumSchema,
      'delimiter?': type('string'),
      'show_plan?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(GetFunds200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

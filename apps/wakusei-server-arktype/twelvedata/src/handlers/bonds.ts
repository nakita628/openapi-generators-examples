import { os } from '@orpc/server'
import { type } from 'arktype'
import { FormatEnumSchema, GetBonds200ResponseSchema } from '../components'

export const getBonds = os
  .route({
    method: 'GET',
    path: '/bonds',
    tags: ['reference_data'],
    summary: 'Fixed income',
    description:
      'The fixed income endpoint provides a daily updated list of available bonds. It returns an array containing detailed information about each bond, including identifiers, names, and other relevant attributes.',
  })
  .input(
    type({
      'symbol?': type('string'),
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
  .output(GetBonds200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

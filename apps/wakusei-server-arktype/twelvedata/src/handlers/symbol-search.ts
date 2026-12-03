import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetSymbolSearch200ResponseSchema } from '../components'

export const getSymbolSearch = os
  .route({
    method: 'GET',
    path: '/symbol_search',
    tags: ['reference_data'],
    summary: 'Symbol search',
    description:
      'The symbol search endpoint allows users to find financial instruments by name or symbol. It returns a list of matching symbols, ordered by relevance, with the most relevant instrument first. This is useful for quickly locating specific stocks, ETFs, or other financial instruments when only partial information is available.',
  })
  .input(
    type({
      symbol: type('string'),
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 120n || ctx.mustBe('at most 120')),
      'show_plan?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(GetSymbolSearch200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      symbol: v.string(),
      outputsize: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(120n),
          ),
          '30',
        ),
      ),
      show_plan: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(GetSymbolSearch200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

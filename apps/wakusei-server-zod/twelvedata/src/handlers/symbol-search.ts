import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      symbol: z.string(),
      outputsize: z.coerce.bigint().pipe(z.int64().max(120n)).default(30n).exactOptional(),
      show_plan: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(GetSymbolSearch200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

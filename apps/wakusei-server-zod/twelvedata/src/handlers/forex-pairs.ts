import { os } from '@orpc/server'
import * as z from 'zod'
import { FormatEnumSchema, GetForexPairs200ResponseSchema } from '../components'

export const getForexPairs = os
  .route({
    method: 'GET',
    path: '/forex_pairs',
    tags: ['reference_data'],
    summary: 'Forex pairs',
    description:
      'The forex pairs endpoint provides a comprehensive list of all available foreign exchange currency pairs. It returns an array of forex pairs, which is updated daily.',
  })
  .input(
    z.object({
      symbol: z.string().exactOptional(),
      currency_base: z.string().exactOptional(),
      currency_quote: z.string().exactOptional(),
      format: FormatEnumSchema.exactOptional(),
      delimiter: z.string().default(';').exactOptional(),
      page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
      outputsize: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    }),
  )
  .output(GetForexPairs200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

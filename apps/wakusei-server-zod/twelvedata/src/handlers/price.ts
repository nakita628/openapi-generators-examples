import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      symbol: z.string().exactOptional(),
      figi: z.string().exactOptional(),
      isin: z.string().exactOptional(),
      cusip: z.string().exactOptional(),
      exchange: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
      country: z.string().exactOptional(),
      type: TypeEnumSchema.exactOptional(),
      format: FormatEnumSchema.exactOptional(),
      delimiter: z.string().default(';').exactOptional(),
      prepost: z.stringbool().default(false).exactOptional(),
      dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
    }),
  )
  .output(GetPrice200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

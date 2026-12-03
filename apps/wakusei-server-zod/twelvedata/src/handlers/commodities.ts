import { os } from '@orpc/server'
import * as z from 'zod'
import { FormatEnumSchema, GetCommodities200ResponseSchema } from '../components'

export const getCommodities = os
  .route({
    method: 'GET',
    path: '/commodities',
    tags: ['reference_data'],
    summary: 'Commodities',
    description:
      'The commodities endpoint provides a daily updated list of available commodity pairs, across precious metals, livestock, softs, grains, etc.',
  })
  .input(
    z.object({
      symbol: z.string().exactOptional(),
      category: z.string().exactOptional(),
      format: FormatEnumSchema.exactOptional(),
      delimiter: z.string().default(';').exactOptional(),
      page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
      outputsize: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    }),
  )
  .output(GetCommodities200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

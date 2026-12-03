import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      symbol: z.string().exactOptional(),
      figi: z.string().exactOptional(),
      isin: z.string().exactOptional(),
      cusip: z.string().exactOptional(),
      cik: z.string().exactOptional(),
      exchange: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
      country: z.string().exactOptional(),
      format: FormatEnumSchema.exactOptional(),
      delimiter: z.string().default(';').exactOptional(),
      show_plan: z.stringbool().default(false).exactOptional(),
      page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
      outputsize: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    }),
  )
  .output(GetFunds200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'
import { FormatEnumSchema, GetCryptocurrencyExchanges200ResponseSchema } from '../components'

export const getCryptocurrencyExchanges = os
  .route({
    method: 'GET',
    path: '/cryptocurrency_exchanges',
    tags: ['reference_data'],
    summary: 'Cryptocurrency exchanges',
    description:
      'The cryptocurrency exchanges endpoint provides a daily updated list of available cryptocurrency exchanges. It returns an array containing details about each exchange, such as exchange names and identifiers.',
  })
  .input(
    z.object({
      format: FormatEnumSchema.exactOptional(),
      delimiter: z.string().default(';').exactOptional(),
    }),
  )
  .output(GetCryptocurrencyExchanges200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

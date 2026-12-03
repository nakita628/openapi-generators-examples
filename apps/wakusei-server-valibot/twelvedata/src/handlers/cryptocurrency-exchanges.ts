import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      format: v.optional(FormatEnumSchema),
      delimiter: v.optional(v.optional(v.string(), ';')),
    }),
  )
  .output(GetCryptocurrencyExchanges200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

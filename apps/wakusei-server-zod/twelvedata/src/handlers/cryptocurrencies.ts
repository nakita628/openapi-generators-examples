import { os } from '@orpc/server'
import * as z from 'zod'
import { FormatEnumSchema, GetCryptocurrencies200ResponseSchema } from '../components'

export const getCryptocurrencies = os
  .route({
    method: 'GET',
    path: '/cryptocurrencies',
    tags: ['reference_data'],
    summary: 'Cryptocurrency pairs',
    description:
      'The cryptocurrencies endpoint provides a daily updated list of all available cryptos. It returns an array containing detailed information about each cryptocurrency, including its symbol, name, and other relevant identifiers. This endpoint is useful for retrieving a comprehensive catalog of cryptocurrencies for applications that require up-to-date market listings or need to display available crypto assets to users.',
  })
  .input(
    z.object({
      symbol: z.string().exactOptional(),
      exchange: z.string().exactOptional(),
      currency_base: z.string().exactOptional(),
      currency_quote: z.string().exactOptional(),
      format: FormatEnumSchema.exactOptional(),
      delimiter: z.string().default(';').exactOptional(),
      page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
      outputsize: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    }),
  )
  .output(GetCryptocurrencies200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

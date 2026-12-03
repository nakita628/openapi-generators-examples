import { os } from '@orpc/server'
import * as z from 'zod'

export const getCryptoV1Exchanges = os
  .route({
    method: 'GET',
    path: '/crypto/v1/exchanges',
    tags: ['global_crypto'],
    description:
      'Global cryptocurrency exchanges and digital asset trading platforms, including major centralized exchanges (Coinbase, Binance, Bitfinex, etc.) that facilitate trading of cryptocurrencies and digital tokens worldwide.',
    successDescription: 'A list of results.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      next_url: z
        .string()
        .meta({ description: 'If present, this value can be used to fetch the next page.' })
        .exactOptional(),
      request_id: z.string().meta({ description: 'A request id assigned by the server.' }),
      results: z
        .array(
          z.object({
            id: z
              .string()
              .meta({
                description:
                  'Numeric identifier for the cryptocurrency exchange or trading platform.',
              }),
            name: z
              .string()
              .meta({
                description:
                  'Full official name of the cryptocurrency exchange or digital asset trading platform.',
              }),
            type: z
              .string()
              .meta({
                description:
                  "Type of crypto venue - 'exchange' for cryptocurrency exchanges and digital asset trading platforms.",
              }),
            url: z
              .string()
              .meta({ description: 'Official website URL of the cryptocurrency exchange.' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'The results for this request.' }),
      status: z.literal('OK').meta({ description: "The status of this request's response." }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

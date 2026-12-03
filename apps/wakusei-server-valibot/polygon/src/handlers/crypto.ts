import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      next_url: v.optional(
        v.pipe(
          v.string(),
          v.description('If present, this value can be used to fetch the next page.'),
        ),
      ),
      request_id: v.pipe(v.string(), v.description('A request id assigned by the server.')),
      results: v.pipe(
        v.array(
          v.object({
            id: v.pipe(
              v.string(),
              v.description(
                'Numeric identifier for the cryptocurrency exchange or trading platform.',
              ),
            ),
            name: v.pipe(
              v.string(),
              v.description(
                'Full official name of the cryptocurrency exchange or digital asset trading platform.',
              ),
            ),
            type: v.pipe(
              v.string(),
              v.description(
                "Type of crypto venue - 'exchange' for cryptocurrency exchanges and digital asset trading platforms.",
              ),
            ),
            url: v.optional(
              v.pipe(
                v.string(),
                v.description('Official website URL of the cryptocurrency exchange.'),
              ),
            ),
          }),
        ),
        v.description('The results for this request.'),
      ),
      status: v.pipe(v.literal('OK'), v.description("The status of this request's response.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

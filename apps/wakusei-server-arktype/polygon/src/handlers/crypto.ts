import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
    }),
  )
  .output(
    type({
      'next_url?': type('string').describe(
        'If present, this value can be used to fetch the next page.',
      ),
      request_id: type('string').describe('A request id assigned by the server.'),
      results: type(
        type({
          id: type('string').describe(
            'Numeric identifier for the cryptocurrency exchange or trading platform.',
          ),
          name: type('string').describe(
            'Full official name of the cryptocurrency exchange or digital asset trading platform.',
          ),
          type: type('string').describe(
            "Type of crypto venue - 'exchange' for cryptocurrency exchanges and digital asset trading platforms.",
          ),
          'url?': type('string').describe('Official website URL of the cryptocurrency exchange.'),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

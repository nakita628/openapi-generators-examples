import { os } from '@orpc/server'
import { type } from 'arktype'

export const getForexV1Exchanges = os
  .route({
    method: 'GET',
    path: '/forex/v1/exchanges',
    tags: ['global_forex'],
    description:
      'Global foreign exchange (FX) trading venues and market infrastructure, including electronic trading platforms, banks, and other institutions facilitating currency pair trading worldwide.',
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
            'Numeric identifier for the forex trading venue or institution.',
          ),
          name: type('string').describe(
            'Full name of the foreign exchange trading venue, platform, or financial institution.',
          ),
          type: type('string').describe(
            "Type of forex venue - 'exchange' for electronic trading platforms and institutional trading venues.",
          ),
        }),
      )
        .array()
        .describe('The results for this request.'),
      status: type("'OK'").describe("The status of this request's response."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as v from 'valibot'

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
              v.description('Numeric identifier for the forex trading venue or institution.'),
            ),
            name: v.pipe(
              v.string(),
              v.description(
                'Full name of the foreign exchange trading venue, platform, or financial institution.',
              ),
            ),
            type: v.pipe(
              v.string(),
              v.description(
                "Type of forex venue - 'exchange' for electronic trading platforms and institutional trading venues.",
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

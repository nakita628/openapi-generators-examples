import { os } from '@orpc/server'
import * as z from 'zod'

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
                description: 'Numeric identifier for the forex trading venue or institution.',
              }),
            name: z
              .string()
              .meta({
                description:
                  'Full name of the foreign exchange trading venue, platform, or financial institution.',
              }),
            type: z
              .string()
              .meta({
                description:
                  "Type of forex venue - 'exchange' for electronic trading platforms and institutional trading venues.",
              }),
          }),
        )
        .meta({ description: 'The results for this request.' }),
      status: z.literal('OK').meta({ description: "The status of this request's response." }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

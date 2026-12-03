import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const forexRouter = t.router({
  getForexV1Exchanges: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

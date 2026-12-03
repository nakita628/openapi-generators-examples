import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const cryptoRouter = t.router({
  getCryptoV1Exchanges: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

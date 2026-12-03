import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const latestRouter = t.router({
  getLatestBaseCurrency: t.procedure
    .input(v.object({ base_currency: v.string() }))
    .output(
      v.partial(
        v.object({
          base: v.pipe(
            v.string(),
            v.description('The currency code you supplied as base in your request'),
            v.metadata({ examples: ['USD'] }),
          ),
          date: v.pipe(v.string(), v.description('The date these exchange rates are for')),
          rates: v.pipe(
            v.record(v.string(), v.number()),
            v.description('Each supported currency code in terms of the base currency'),
          ),
          time_last_updated: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The epoch time this set of exchange rates was generated'),
            v.metadata({ examples: [1556293443] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

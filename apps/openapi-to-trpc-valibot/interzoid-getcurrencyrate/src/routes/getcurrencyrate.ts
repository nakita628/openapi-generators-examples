import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const getcurrencyrateRouter = t.router({
  getGetcurrencyrate: t.procedure
    .input(v.object({ license: v.string(), symbol: v.string() }))
    .output(
      v.partial(
        v.object({
          Code: v.string(),
          Country: v.string(),
          Credits: v.string(),
          Name: v.string(),
          Rate: v.string(),
          Symbol: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

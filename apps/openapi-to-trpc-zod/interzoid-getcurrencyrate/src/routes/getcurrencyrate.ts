import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const getcurrencyrateRouter = t.router({
  getGetcurrencyrate: t.procedure
    .input(z.object({ license: z.string(), symbol: z.string() }))
    .output(
      z.object({
        Code: z.string().exactOptional(),
        Country: z.string().exactOptional(),
        Credits: z.string().exactOptional(),
        Name: z.string().exactOptional(),
        Rate: z.string().exactOptional(),
        Symbol: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

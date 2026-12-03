import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const getcountrymatchRouter = t.router({
  getGetcountrymatch: t.procedure
    .input(v.object({ license: v.string(), country: v.string() }))
    .output(v.partial(v.object({ Code: v.string(), Credits: v.string(), Simkey: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

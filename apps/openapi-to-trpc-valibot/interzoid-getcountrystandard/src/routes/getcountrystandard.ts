import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const getcountrystandardRouter = t.router({
  getGetcountrystandard: t.procedure
    .input(v.object({ license: v.string(), country: v.string() }))
    .output(
      v.partial(v.object({ Code: v.string(), CountryStandard: v.string(), Credits: v.string() })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

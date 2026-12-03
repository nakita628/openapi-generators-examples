import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const getcountrystandardRouter = t.router({
  getGetcountrystandard: t.procedure
    .input(z.object({ license: z.string(), country: z.string() }))
    .output(
      z.object({
        Code: z.string().exactOptional(),
        CountryStandard: z.string().exactOptional(),
        Credits: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

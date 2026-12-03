import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const getcitystandardRouter = t.router({
  getGetcitystandard: t.procedure
    .input(z.object({ license: z.string(), city: z.string() }))
    .output(
      z.object({
        CityStandard: z.string().exactOptional(),
        Code: z.string().exactOptional(),
        Credits: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

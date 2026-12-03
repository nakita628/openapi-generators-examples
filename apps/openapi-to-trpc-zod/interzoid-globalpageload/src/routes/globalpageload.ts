import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const globalpageloadRouter = t.router({
  getGlobalpageload: t.procedure
    .input(z.object({ license: z.string(), origin: z.string(), url: z.string() }))
    .output(
      z.object({
        Code: z.string().exactOptional(),
        Contents: z.string().exactOptional(),
        Credits: z.string().exactOptional(),
        Origin: z.string().exactOptional(),
        PageResponseStatus: z.string().exactOptional(),
        Seconds: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

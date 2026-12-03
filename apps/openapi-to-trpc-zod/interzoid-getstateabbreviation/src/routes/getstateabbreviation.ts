import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const getstateabbreviationRouter = t.router({
  getGetstateabbreviation: t.procedure
    .input(z.object({ license: z.string(), state: z.string() }))
    .output(
      z.object({
        Abbreviation: z.string().exactOptional(),
        Code: z.string().exactOptional(),
        Credits: z.string().exactOptional(),
        State: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

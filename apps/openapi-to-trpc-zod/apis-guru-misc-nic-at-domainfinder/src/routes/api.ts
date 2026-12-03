import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1Suggest: t.procedure
    .input(z.object({ term: z.string() }))
    .output(
      z
        .object({ '': z.array(z.string()).exactOptional() })
        .meta({ examples: [['mynewdomain.at', 'newdomain.at']] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

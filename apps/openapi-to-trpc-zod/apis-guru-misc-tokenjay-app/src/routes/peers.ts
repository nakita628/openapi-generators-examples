import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const peersRouter = t.router({
  getPeersList: t.procedure
    .input(
      z.object({
        unreachable: z.boolean().default(false).exactOptional(),
        closedApi: z.boolean().default(false).exactOptional(),
        limit: z.int32().default(50).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

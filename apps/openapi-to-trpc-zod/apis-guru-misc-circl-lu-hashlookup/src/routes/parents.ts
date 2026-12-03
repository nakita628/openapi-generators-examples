import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const parentsRouter = t.router({
  getParentsSha1CountCursor: t.procedure
    .input(z.object({ sha1: z.string(), count: z.int(), cursor: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

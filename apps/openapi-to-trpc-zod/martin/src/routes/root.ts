import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const rootRouter = t.router({
  getSourceIds: t.procedure.input(z.object({ source_ids: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSourceIdsZXY: t.procedure
    .input(
      z.object({
        source_ids: z.string(),
        z: z.int32().min(0),
        x: z.int32().min(0),
        y: z.int32().min(0),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

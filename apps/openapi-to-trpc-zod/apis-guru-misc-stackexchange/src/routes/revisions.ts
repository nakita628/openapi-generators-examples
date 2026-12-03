import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const revisionsRouter = t.router({
  getRevisionsIds: t.procedure
    .input(
      z.object({
        ids: z.string(),
        fromdate: z.int().exactOptional(),
        todate: z.int().exactOptional(),
        pagesize: z.int().exactOptional(),
        page: z.int().exactOptional(),
        filter: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        site: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const similarRouter = t.router({
  getSimilar: t.procedure
    .input(
      z.object({
        tagged: z.string().exactOptional(),
        order: z.enum(['desc', 'asc']).exactOptional(),
        max: z.string().exactOptional(),
        min: z.string().exactOptional(),
        sort: z.enum(['activity', 'creation', 'votes', 'relevance']).exactOptional(),
        fromdate: z.int().exactOptional(),
        todate: z.int().exactOptional(),
        pagesize: z.int().exactOptional(),
        page: z.int().exactOptional(),
        filter: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        site: z.string(),
        nottagged: z.string().exactOptional(),
        title: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

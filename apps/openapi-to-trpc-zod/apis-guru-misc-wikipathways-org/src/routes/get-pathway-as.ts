import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const getPathwayAsRouter = t.router({
  getGetPathwayAs: t.procedure
    .input(
      z.object({
        fileType: z.string(),
        pwId: z.string(),
        revision: z.int().exactOptional(),
        format: z
          .enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'])
          .default('xml')
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

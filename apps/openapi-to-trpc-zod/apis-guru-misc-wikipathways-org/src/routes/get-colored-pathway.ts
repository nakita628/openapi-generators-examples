import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const getColoredPathwayRouter = t.router({
  getGetColoredPathway: t.procedure
    .input(
      z.object({
        pwId: z.string(),
        revision: z.string(),
        graphId: z.array(z.any()),
        color: z.array(z.any()),
        fileType: z.string(),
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

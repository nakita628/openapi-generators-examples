import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const findPathwaysByLiteratureRouter = t.router({
  getFindPathwaysByLiterature: t.procedure
    .input(
      z.object({
        query: z.string(),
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

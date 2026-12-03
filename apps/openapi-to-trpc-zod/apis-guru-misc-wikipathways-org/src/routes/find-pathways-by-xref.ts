import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const findPathwaysByXrefRouter = t.router({
  getFindPathwaysByXref: t.procedure
    .input(
      z.object({
        ids: z.array(z.any()),
        codes: z.array(z.any()).exactOptional(),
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

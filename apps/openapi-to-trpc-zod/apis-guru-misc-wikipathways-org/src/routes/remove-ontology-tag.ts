import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const removeOntologyTagRouter = t.router({
  getRemoveOntologyTag: t.procedure
    .input(
      z.object({
        pwId: z.string(),
        termId: z.string(),
        auth: z.string(),
        user: z.string(),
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

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const removeCurationTagRouter = t.router({
  getRemoveCurationTag: t.procedure
    .input(
      z.object({
        pwId: z.string(),
        tagName: z.string(),
        auth: z.string(),
        username: z.string(),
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

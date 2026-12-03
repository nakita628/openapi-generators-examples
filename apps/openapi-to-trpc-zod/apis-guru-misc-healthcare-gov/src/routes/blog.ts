import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const blogRouter = t.router({
  getBlogPageNameMediaTypeExtension: t.procedure
    .input(z.object({ mediaTypeExtension: z.literal('.json'), pageName: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

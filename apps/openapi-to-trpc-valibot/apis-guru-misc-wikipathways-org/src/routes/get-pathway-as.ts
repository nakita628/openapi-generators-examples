import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const getPathwayAsRouter = t.router({
  getGetPathwayAs: t.procedure
    .input(
      v.object({
        fileType: v.string(),
        pwId: v.string(),
        revision: v.optional(v.pipe(v.number(), v.integer())),
        format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

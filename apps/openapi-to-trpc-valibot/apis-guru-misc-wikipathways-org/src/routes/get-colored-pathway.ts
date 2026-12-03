import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const getColoredPathwayRouter = t.router({
  getGetColoredPathway: t.procedure
    .input(
      v.object({
        pwId: v.string(),
        revision: v.string(),
        graphId: v.array(v.any()),
        color: v.array(v.any()),
        fileType: v.string(),
        format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

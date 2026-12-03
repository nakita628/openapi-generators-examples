import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const getPathwayHistoryRouter = t.router({
  getGetPathwayHistory: t.procedure
    .input(
      v.object({
        pwId: v.string(),
        timestamp: v.string(),
        format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

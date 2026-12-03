import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const findPathwaysByTextRouter = t.router({
  getFindPathwaysByText: t.procedure
    .input(
      v.object({
        query: v.string(),
        species: v.optional(v.string()),
        format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

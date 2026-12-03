import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const findPathwaysByXrefRouter = t.router({
  getFindPathwaysByXref: t.procedure
    .input(
      v.object({
        ids: v.array(v.any()),
        codes: v.optional(v.array(v.any())),
        format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

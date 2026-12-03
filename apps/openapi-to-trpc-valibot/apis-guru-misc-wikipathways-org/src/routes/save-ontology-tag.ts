import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const saveOntologyTagRouter = t.router({
  getSaveOntologyTag: t.procedure
    .input(
      v.object({
        pwId: v.string(),
        term: v.string(),
        termId: v.string(),
        auth: v.string(),
        user: v.string(),
        format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

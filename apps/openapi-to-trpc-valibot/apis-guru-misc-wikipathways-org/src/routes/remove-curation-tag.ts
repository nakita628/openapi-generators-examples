import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const removeCurationTagRouter = t.router({
  getRemoveCurationTag: t.procedure
    .input(
      v.object({
        pwId: v.string(),
        tagName: v.string(),
        auth: v.string(),
        username: v.string(),
        format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

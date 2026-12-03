import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const viewOnlyLinksRouter = t.router({
  getViewOnlyLinksLinkId: t.procedure.input(v.object({ link_id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getViewOnlyLinksLinkIdNodes: t.procedure.input(v.object({ link_id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

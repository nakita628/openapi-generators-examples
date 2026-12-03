import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const viewOnlyLinksRouter = t.router({
  getViewOnlyLinksLinkId: t.procedure.input(z.object({ link_id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getViewOnlyLinksLinkIdNodes: t.procedure.input(z.object({ link_id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

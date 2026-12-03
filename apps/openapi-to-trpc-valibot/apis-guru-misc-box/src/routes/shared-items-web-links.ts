import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { WebLinkSchema } from '../components'

const t = initTRPC.create()

export const sharedItemsWebLinksRouter = t.router({
  getSharedItemsWebLinks: t.procedure
    .input(v.partial(v.object({ fields: v.array(v.string()) })))
    .output(WebLinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { WebLinkSchema } from '../components'

const t = initTRPC.create()

export const sharedItemsWebLinksRouter = t.router({
  getSharedItemsWebLinks: t.procedure
    .input(z.object({ fields: z.array(z.string()).exactOptional() }))
    .output(WebLinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

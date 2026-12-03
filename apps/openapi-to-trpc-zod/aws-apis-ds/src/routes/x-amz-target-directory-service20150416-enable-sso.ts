import { initTRPC, TRPCError } from '@trpc/server'
import { EnableSsoRequestSchema, EnableSsoResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416EnableSsoRouter = t.router({
  postXAmzTargetDirectoryService20150416EnableSso: t.procedure
    .input(EnableSsoRequestSchema)
    .output(EnableSsoResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

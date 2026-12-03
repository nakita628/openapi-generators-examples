import { initTRPC, TRPCError } from '@trpc/server'
import { DisableSsoRequestSchema, DisableSsoResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DisableSsoRouter = t.router({
  postXAmzTargetDirectoryService20150416DisableSso: t.procedure
    .input(DisableSsoRequestSchema)
    .output(DisableSsoResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

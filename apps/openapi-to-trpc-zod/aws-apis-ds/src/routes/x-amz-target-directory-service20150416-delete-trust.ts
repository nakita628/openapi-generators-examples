import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteTrustRequestSchema, DeleteTrustResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DeleteTrustRouter = t.router({
  postXAmzTargetDirectoryService20150416DeleteTrust: t.procedure
    .input(DeleteTrustRequestSchema)
    .output(DeleteTrustResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { VerifyTrustRequestSchema, VerifyTrustResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416VerifyTrustRouter = t.router({
  postXAmzTargetDirectoryService20150416VerifyTrust: t.procedure
    .input(VerifyTrustRequestSchema)
    .output(VerifyTrustResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

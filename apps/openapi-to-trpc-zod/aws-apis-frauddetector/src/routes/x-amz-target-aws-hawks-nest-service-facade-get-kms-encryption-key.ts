import { initTRPC, TRPCError } from '@trpc/server'
import { GetKMSEncryptionKeyResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetKMSEncryptionKeyRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetKMSEncryptionKey: t.procedure
    .output(GetKMSEncryptionKeyResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

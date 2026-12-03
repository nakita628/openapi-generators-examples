import { initTRPC, TRPCError } from '@trpc/server'
import { PutKMSEncryptionKeyRequestSchema, PutKMSEncryptionKeyResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadePutKMSEncryptionKeyRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadePutKMSEncryptionKey: t.procedure
    .input(PutKMSEncryptionKeyRequestSchema)
    .output(PutKMSEncryptionKeyResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

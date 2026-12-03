import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetKMSEncryptionKeyResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetKMSEncryptionKeyRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetKMSEncryptionKey: t.procedure
    .output(Schema.toStandardSchemaV1(GetKMSEncryptionKeyResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

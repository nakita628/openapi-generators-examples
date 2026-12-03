import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutKMSEncryptionKeyRequestSchema, PutKMSEncryptionKeyResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadePutKMSEncryptionKeyRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadePutKMSEncryptionKey: t.procedure
    .input(Schema.toStandardSchemaV1(PutKMSEncryptionKeyRequestSchema))
    .output(Schema.toStandardSchemaV1(PutKMSEncryptionKeyResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

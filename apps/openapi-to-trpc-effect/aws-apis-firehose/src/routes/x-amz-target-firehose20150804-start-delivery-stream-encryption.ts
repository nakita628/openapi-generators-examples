import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartDeliveryStreamEncryptionInputSchema,
  StartDeliveryStreamEncryptionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetFirehose20150804StartDeliveryStreamEncryptionRouter = t.router({
  postXAmzTargetFirehose20150804StartDeliveryStreamEncryption: t.procedure
    .input(Schema.toStandardSchemaV1(StartDeliveryStreamEncryptionInputSchema))
    .output(Schema.toStandardSchemaV1(StartDeliveryStreamEncryptionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

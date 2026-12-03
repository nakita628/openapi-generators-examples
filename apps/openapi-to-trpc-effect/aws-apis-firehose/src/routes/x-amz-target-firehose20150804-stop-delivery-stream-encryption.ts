import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StopDeliveryStreamEncryptionInputSchema,
  StopDeliveryStreamEncryptionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetFirehose20150804StopDeliveryStreamEncryptionRouter = t.router({
  postXAmzTargetFirehose20150804StopDeliveryStreamEncryption: t.procedure
    .input(Schema.toStandardSchemaV1(StopDeliveryStreamEncryptionInputSchema))
    .output(Schema.toStandardSchemaV1(StopDeliveryStreamEncryptionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartDeliveryStreamEncryptionInputSchema,
  StartDeliveryStreamEncryptionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetFirehose20150804StartDeliveryStreamEncryptionRouter = t.router({
  postXAmzTargetFirehose20150804StartDeliveryStreamEncryption: t.procedure
    .input(StartDeliveryStreamEncryptionInputSchema)
    .output(StartDeliveryStreamEncryptionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

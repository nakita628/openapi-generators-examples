import { initTRPC, TRPCError } from '@trpc/server'
import {
  StopDeliveryStreamEncryptionInputSchema,
  StopDeliveryStreamEncryptionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetFirehose20150804StopDeliveryStreamEncryptionRouter = t.router({
  postXAmzTargetFirehose20150804StopDeliveryStreamEncryption: t.procedure
    .input(StopDeliveryStreamEncryptionInputSchema)
    .output(StopDeliveryStreamEncryptionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

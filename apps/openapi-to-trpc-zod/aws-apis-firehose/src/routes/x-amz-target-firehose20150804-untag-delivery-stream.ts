import { initTRPC, TRPCError } from '@trpc/server'
import { UntagDeliveryStreamInputSchema, UntagDeliveryStreamOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFirehose20150804UntagDeliveryStreamRouter = t.router({
  postXAmzTargetFirehose20150804UntagDeliveryStream: t.procedure
    .input(UntagDeliveryStreamInputSchema)
    .output(UntagDeliveryStreamOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

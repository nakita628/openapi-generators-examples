import { initTRPC, TRPCError } from '@trpc/server'
import { CreateDeliveryStreamInputSchema, CreateDeliveryStreamOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFirehose20150804CreateDeliveryStreamRouter = t.router({
  postXAmzTargetFirehose20150804CreateDeliveryStream: t.procedure
    .input(CreateDeliveryStreamInputSchema)
    .output(CreateDeliveryStreamOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { TagDeliveryStreamInputSchema, TagDeliveryStreamOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFirehose20150804TagDeliveryStreamRouter = t.router({
  postXAmzTargetFirehose20150804TagDeliveryStream: t.procedure
    .input(TagDeliveryStreamInputSchema)
    .output(TagDeliveryStreamOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

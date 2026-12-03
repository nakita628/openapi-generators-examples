import { initTRPC, TRPCError } from '@trpc/server'
import { ListDeliveryStreamsInputSchema, ListDeliveryStreamsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFirehose20150804ListDeliveryStreamsRouter = t.router({
  postXAmzTargetFirehose20150804ListDeliveryStreams: t.procedure
    .input(ListDeliveryStreamsInputSchema)
    .output(ListDeliveryStreamsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

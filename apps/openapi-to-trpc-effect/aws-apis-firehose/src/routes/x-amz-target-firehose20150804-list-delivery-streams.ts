import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListDeliveryStreamsInputSchema, ListDeliveryStreamsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFirehose20150804ListDeliveryStreamsRouter = t.router({
  postXAmzTargetFirehose20150804ListDeliveryStreams: t.procedure
    .input(Schema.toStandardSchemaV1(ListDeliveryStreamsInputSchema))
    .output(Schema.toStandardSchemaV1(ListDeliveryStreamsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

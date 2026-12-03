import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TagDeliveryStreamInputSchema, TagDeliveryStreamOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFirehose20150804TagDeliveryStreamRouter = t.router({
  postXAmzTargetFirehose20150804TagDeliveryStream: t.procedure
    .input(Schema.toStandardSchemaV1(TagDeliveryStreamInputSchema))
    .output(Schema.toStandardSchemaV1(TagDeliveryStreamOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

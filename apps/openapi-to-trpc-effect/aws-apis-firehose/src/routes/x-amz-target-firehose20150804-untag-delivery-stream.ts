import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UntagDeliveryStreamInputSchema, UntagDeliveryStreamOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFirehose20150804UntagDeliveryStreamRouter = t.router({
  postXAmzTargetFirehose20150804UntagDeliveryStream: t.procedure
    .input(Schema.toStandardSchemaV1(UntagDeliveryStreamInputSchema))
    .output(Schema.toStandardSchemaV1(UntagDeliveryStreamOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

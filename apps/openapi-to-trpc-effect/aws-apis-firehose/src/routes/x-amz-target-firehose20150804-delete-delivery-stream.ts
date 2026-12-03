import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteDeliveryStreamInputSchema, DeleteDeliveryStreamOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFirehose20150804DeleteDeliveryStreamRouter = t.router({
  postXAmzTargetFirehose20150804DeleteDeliveryStream: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDeliveryStreamInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteDeliveryStreamOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

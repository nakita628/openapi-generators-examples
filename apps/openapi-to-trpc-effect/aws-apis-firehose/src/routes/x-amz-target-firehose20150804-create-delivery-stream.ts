import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateDeliveryStreamInputSchema, CreateDeliveryStreamOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFirehose20150804CreateDeliveryStreamRouter = t.router({
  postXAmzTargetFirehose20150804CreateDeliveryStream: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDeliveryStreamInputSchema))
    .output(Schema.toStandardSchemaV1(CreateDeliveryStreamOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

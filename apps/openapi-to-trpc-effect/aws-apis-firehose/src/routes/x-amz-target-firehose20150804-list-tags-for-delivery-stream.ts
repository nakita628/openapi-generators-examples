import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListTagsForDeliveryStreamInputSchema,
  ListTagsForDeliveryStreamOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetFirehose20150804ListTagsForDeliveryStreamRouter = t.router({
  postXAmzTargetFirehose20150804ListTagsForDeliveryStream: t.procedure
    .input(Schema.toStandardSchemaV1(ListTagsForDeliveryStreamInputSchema))
    .output(Schema.toStandardSchemaV1(ListTagsForDeliveryStreamOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

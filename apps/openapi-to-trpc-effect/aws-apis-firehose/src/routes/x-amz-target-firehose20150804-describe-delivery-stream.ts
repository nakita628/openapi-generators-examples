import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeDeliveryStreamInputSchema,
  DescribeDeliveryStreamOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetFirehose20150804DescribeDeliveryStreamRouter = t.router({
  postXAmzTargetFirehose20150804DescribeDeliveryStream: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeDeliveryStreamInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeDeliveryStreamOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

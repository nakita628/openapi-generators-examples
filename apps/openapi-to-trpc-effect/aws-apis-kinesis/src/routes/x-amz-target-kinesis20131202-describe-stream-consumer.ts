import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeStreamConsumerInputSchema,
  DescribeStreamConsumerOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202DescribeStreamConsumerRouter = t.router({
  postXAmzTargetKinesis20131202DescribeStreamConsumer: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeStreamConsumerInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeStreamConsumerOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

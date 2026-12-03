import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeStreamConsumerInputSchema,
  DescribeStreamConsumerOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202DescribeStreamConsumerRouter = t.router({
  postXAmzTargetKinesis20131202DescribeStreamConsumer: t.procedure
    .input(DescribeStreamConsumerInputSchema)
    .output(DescribeStreamConsumerOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

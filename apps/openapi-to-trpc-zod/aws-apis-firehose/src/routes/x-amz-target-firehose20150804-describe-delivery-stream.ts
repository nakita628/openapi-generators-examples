import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeDeliveryStreamInputSchema,
  DescribeDeliveryStreamOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetFirehose20150804DescribeDeliveryStreamRouter = t.router({
  postXAmzTargetFirehose20150804DescribeDeliveryStream: t.procedure
    .input(DescribeDeliveryStreamInputSchema)
    .output(DescribeDeliveryStreamOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

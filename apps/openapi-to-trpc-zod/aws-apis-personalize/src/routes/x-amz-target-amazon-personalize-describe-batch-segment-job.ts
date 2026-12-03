import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeBatchSegmentJobRequestSchema,
  DescribeBatchSegmentJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDescribeBatchSegmentJobRouter = t.router({
  postXAmzTargetAmazonPersonalizeDescribeBatchSegmentJob: t.procedure
    .input(DescribeBatchSegmentJobRequestSchema)
    .output(DescribeBatchSegmentJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

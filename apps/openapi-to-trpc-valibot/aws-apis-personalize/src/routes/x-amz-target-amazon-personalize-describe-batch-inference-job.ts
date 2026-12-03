import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeBatchInferenceJobRequestSchema,
  DescribeBatchInferenceJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDescribeBatchInferenceJobRouter = t.router({
  postXAmzTargetAmazonPersonalizeDescribeBatchInferenceJob: t.procedure
    .input(DescribeBatchInferenceJobRequestSchema)
    .output(DescribeBatchInferenceJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeRxNormInferenceJobRequestSchema,
  DescribeRxNormInferenceJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030DescribeRxNormInferenceJobRouter = t.router({
  postXAmzTargetComprehendMedical20181030DescribeRxNormInferenceJob: t.procedure
    .input(DescribeRxNormInferenceJobRequestSchema)
    .output(DescribeRxNormInferenceJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

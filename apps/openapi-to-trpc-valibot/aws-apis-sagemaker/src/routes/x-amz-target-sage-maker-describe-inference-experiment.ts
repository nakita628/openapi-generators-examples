import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeInferenceExperimentRequestSchema,
  DescribeInferenceExperimentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeInferenceExperimentRouter = t.router({
  postXAmzTargetSageMakerDescribeInferenceExperiment: t.procedure
    .input(DescribeInferenceExperimentRequestSchema)
    .output(DescribeInferenceExperimentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeInferenceExperimentRequestSchema,
  DescribeInferenceExperimentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeInferenceExperimentRouter = t.router({
  postXAmzTargetSageMakerDescribeInferenceExperiment: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeInferenceExperimentRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeInferenceExperimentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

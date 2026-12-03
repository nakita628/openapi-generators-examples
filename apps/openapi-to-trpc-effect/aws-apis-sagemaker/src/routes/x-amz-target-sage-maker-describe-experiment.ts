import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeExperimentRequestSchema, DescribeExperimentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeExperimentRouter = t.router({
  postXAmzTargetSageMakerDescribeExperiment: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeExperimentRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeExperimentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeTrainingJobRequestSchema, DescribeTrainingJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeTrainingJobRouter = t.router({
  postXAmzTargetSageMakerDescribeTrainingJob: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeTrainingJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeTrainingJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

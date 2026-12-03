import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeHyperParameterTuningJobRequestSchema,
  DescribeHyperParameterTuningJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeHyperParameterTuningJobRouter = t.router({
  postXAmzTargetSageMakerDescribeHyperParameterTuningJob: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeHyperParameterTuningJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeHyperParameterTuningJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeLabelingJobRequestSchema, DescribeLabelingJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeLabelingJobRouter = t.router({
  postXAmzTargetSageMakerDescribeLabelingJob: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeLabelingJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeLabelingJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateLabelingJobRequestSchema, CreateLabelingJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateLabelingJobRouter = t.router({
  postXAmzTargetSageMakerCreateLabelingJob: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLabelingJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateLabelingJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

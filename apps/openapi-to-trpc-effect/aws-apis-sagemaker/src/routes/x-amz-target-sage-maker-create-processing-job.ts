import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateProcessingJobRequestSchema, CreateProcessingJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateProcessingJobRouter = t.router({
  postXAmzTargetSageMakerCreateProcessingJob: t.procedure
    .input(Schema.toStandardSchemaV1(CreateProcessingJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateProcessingJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

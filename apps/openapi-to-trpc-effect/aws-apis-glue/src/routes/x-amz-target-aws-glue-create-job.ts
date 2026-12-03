import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateJobRequestSchema, CreateJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreateJobRouter = t.router({
  postXAmzTargetAWSGlueCreateJob: t.procedure
    .input(Schema.toStandardSchemaV1(CreateJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateJobRequestSchema, UpdateJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateJobRouter = t.router({
  postXAmzTargetAWSGlueUpdateJob: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateJobRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

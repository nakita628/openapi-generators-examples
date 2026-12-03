import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteJobRequestSchema, DeleteJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteJobRouter = t.router({
  postXAmzTargetAWSGlueDeleteJob: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

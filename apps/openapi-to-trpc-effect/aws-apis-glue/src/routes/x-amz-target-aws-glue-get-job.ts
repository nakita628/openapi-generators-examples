import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetJobRequestSchema, GetJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetJobRouter = t.router({
  postXAmzTargetAWSGlueGetJob: t.procedure
    .input(Schema.toStandardSchemaV1(GetJobRequestSchema))
    .output(Schema.toStandardSchemaV1(GetJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

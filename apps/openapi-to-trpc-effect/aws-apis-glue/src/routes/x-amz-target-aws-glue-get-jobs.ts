import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetJobsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetJobsRouter = t.router({
  postXAmzTargetAWSGlueGetJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetJobsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetJobRunsResponseSchema, NameStringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetJobRunsRouter = t.router({
  postXAmzTargetAWSGlueGetJobRuns: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        JobName: v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description('The name of the job definition for which to retrieve all job runs.'),
          ),
        ]),
      }),
    )
    .output(GetJobRunsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

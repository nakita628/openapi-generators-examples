import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetJobRunsResponseSchema, NameStringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetJobRunsRouter = t.router({
  postXAmzTargetAWSGlueGetJobRuns: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        JobName: z.intersection(
          NameStringSchema,
          z
            .any()
            .meta({
              description: 'The name of the job definition for which to retrieve all job runs.',
            }),
        ),
      }),
    )
    .output(GetJobRunsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

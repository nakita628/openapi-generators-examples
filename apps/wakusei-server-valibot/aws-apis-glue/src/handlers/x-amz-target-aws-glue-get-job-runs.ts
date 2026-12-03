import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetJobRunsResponseSchema, NameStringSchema } from '../components'

export const postXAmzTargetAWSGlueGetJobRuns = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetJobRuns',
    description: 'Retrieves metadata for all runs of a given job definition.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

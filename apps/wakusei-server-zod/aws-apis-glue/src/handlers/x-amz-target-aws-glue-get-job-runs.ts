import { os } from '@orpc/server'
import * as z from 'zod'
import { GetJobRunsResponseSchema, NameStringSchema } from '../components'

export const postXAmzTargetAWSGlueGetJobRuns = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetJobRuns',
    description: 'Retrieves metadata for all runs of a given job definition.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

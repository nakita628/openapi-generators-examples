import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetJobRunsResponseSchema, NameStringSchema } from '../components'

export const postXAmzTargetAWSGlueGetJobRuns = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetJobRuns',
    description: 'Retrieves metadata for all runs of a given job definition.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      JobName: type(NameStringSchema).and(
        type('unknown').describe(
          'The name of the job definition for which to retrieve all job runs.',
        ),
      ),
    }),
  )
  .output(GetJobRunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

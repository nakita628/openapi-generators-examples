import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  GetWorkflowRunsResponseSchema,
  NameStringSchema,
  NullableBooleanSchema,
} from '../components'

export const postXAmzTargetAWSGlueGetWorkflowRuns = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetWorkflowRuns',
    description: 'Retrieves metadata for all runs of a given workflow.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Name: type(NameStringSchema).and(
        type('unknown').describe('Name of the workflow whose metadata of runs should be returned.'),
      ),
      'IncludeGraph?': type(NullableBooleanSchema).and(
        type('unknown').describe(
          'Specifies whether to include the workflow graph in response or not.',
        ),
      ),
    }),
  )
  .output(GetWorkflowRunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

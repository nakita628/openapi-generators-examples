import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Name: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description('Name of the workflow whose metadata of runs should be returned.'),
        ),
      ]),
      IncludeGraph: v.optional(
        v.intersect([
          NullableBooleanSchema,
          v.pipe(
            v.any(),
            v.description('Specifies whether to include the workflow graph in response or not.'),
          ),
        ]),
      ),
    }),
  )
  .output(GetWorkflowRunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

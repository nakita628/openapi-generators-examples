import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Name: z.intersection(
        NameStringSchema,
        z
          .any()
          .meta({ description: 'Name of the workflow whose metadata of runs should be returned.' }),
      ),
      IncludeGraph: z
        .intersection(
          NullableBooleanSchema,
          z
            .any()
            .meta({
              description: 'Specifies whether to include the workflow graph in response or not.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(GetWorkflowRunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ComponentNameSchema,
  EndTimeSchema,
  ListProblemsResponseSchema,
  ResourceGroupNameSchema,
  StartTimeSchema,
} from '../components'

export const postXAmzTargetEC2WindowsBarleyServiceListProblems = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=EC2WindowsBarleyService.ListProblems',
    description: 'Lists the problems with your application.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ResourceGroupName: z
        .intersection(
          ResourceGroupNameSchema,
          z.any().meta({ description: 'The name of the resource group.' }),
        )
        .exactOptional(),
      StartTime: z
        .intersection(
          StartTimeSchema,
          z
            .any()
            .meta({
              description:
                "The time when the problem was detected, in epoch seconds. If you don't specify a time frame for the request, problems within the past seven days are returned.",
            }),
        )
        .exactOptional(),
      EndTime: z
        .intersection(
          EndTimeSchema,
          z
            .any()
            .meta({
              description:
                'The time when the problem ended, in epoch seconds. If not specified, problems within the past seven days are returned.',
            }),
        )
        .exactOptional(),
      ComponentName: z
        .intersection(
          ComponentNameSchema,
          z.any().meta({ description: ' The name of the component. ' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListProblemsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

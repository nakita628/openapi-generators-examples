import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ResourceGroupName: v.optional(
        v.intersect([
          ResourceGroupNameSchema,
          v.pipe(v.any(), v.description('The name of the resource group.')),
        ]),
      ),
      StartTime: v.optional(
        v.intersect([
          StartTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              "The time when the problem was detected, in epoch seconds. If you don't specify a time frame for the request, problems within the past seven days are returned.",
            ),
          ),
        ]),
      ),
      EndTime: v.optional(
        v.intersect([
          EndTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time when the problem ended, in epoch seconds. If not specified, problems within the past seven days are returned.',
            ),
          ),
        ]),
      ),
      ComponentName: v.optional(
        v.intersect([
          ComponentNameSchema,
          v.pipe(v.any(), v.description(' The name of the component. ')),
        ]),
      ),
    }),
  )
  .output(ListProblemsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'ResourceGroupName?': type(ResourceGroupNameSchema).and(
        type('unknown').describe('The name of the resource group.'),
      ),
      'StartTime?': type(StartTimeSchema).and(
        type('unknown').describe(
          "The time when the problem was detected, in epoch seconds. If you don't specify a time frame for the request, problems within the past seven days are returned.",
        ),
      ),
      'EndTime?': type(EndTimeSchema).and(
        type('unknown').describe(
          'The time when the problem ended, in epoch seconds. If not specified, problems within the past seven days are returned.',
        ),
      ),
      'ComponentName?': type(ComponentNameSchema).and(
        type('unknown').describe(' The name of the component. '),
      ),
    }),
  )
  .output(ListProblemsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

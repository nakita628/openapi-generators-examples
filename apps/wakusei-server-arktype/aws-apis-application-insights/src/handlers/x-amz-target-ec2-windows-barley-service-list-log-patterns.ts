import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListLogPatternsResponseSchema,
  LogPatternSetNameSchema,
  ResourceGroupNameSchema,
} from '../components'

export const postXAmzTargetEC2WindowsBarleyServiceListLogPatterns = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=EC2WindowsBarleyService.ListLogPatterns',
    description: 'Lists the log patterns in the specific log <code>LogPatternSet</code>.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      ResourceGroupName: type(ResourceGroupNameSchema).and(
        type('unknown').describe('The name of the resource group.'),
      ),
      'PatternSetName?': type(LogPatternSetNameSchema).and(
        type('unknown').describe('The name of the log pattern set.'),
      ),
    }),
  )
  .output(ListLogPatternsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

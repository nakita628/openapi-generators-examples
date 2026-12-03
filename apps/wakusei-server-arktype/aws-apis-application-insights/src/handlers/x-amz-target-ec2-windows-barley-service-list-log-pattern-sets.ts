import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListLogPatternSetsResponseSchema, ResourceGroupNameSchema } from '../components'

export const postXAmzTargetEC2WindowsBarleyServiceListLogPatternSets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=EC2WindowsBarleyService.ListLogPatternSets',
    description: 'Lists the log pattern sets in the specific application.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      ResourceGroupName: type(ResourceGroupNameSchema).and(
        type('unknown').describe('The name of the resource group.'),
      ),
    }),
  )
  .output(ListLogPatternSetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

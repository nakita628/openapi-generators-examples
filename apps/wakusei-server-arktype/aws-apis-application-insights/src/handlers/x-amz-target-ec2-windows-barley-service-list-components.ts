import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListComponentsResponseSchema, ResourceGroupNameSchema } from '../components'

export const postXAmzTargetEC2WindowsBarleyServiceListComponents = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=EC2WindowsBarleyService.ListComponents',
    description: 'Lists the auto-grouped, standalone, and custom components of the application.',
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
  .output(ListComponentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

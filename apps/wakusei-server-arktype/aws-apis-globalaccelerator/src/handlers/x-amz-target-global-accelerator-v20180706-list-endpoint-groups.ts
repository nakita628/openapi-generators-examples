import { os } from '@orpc/server'
import { type } from 'arktype'
import { GenericStringSchema, ListEndpointGroupsResponseSchema } from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706ListEndpointGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.ListEndpointGroups',
    description: 'List the endpoint groups that are associated with a listener. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      ListenerArn: type(GenericStringSchema).and(
        type('unknown').describe('The Amazon Resource Name (ARN) of the listener.'),
      ),
    }),
  )
  .output(ListEndpointGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { type } from 'arktype'
import { GenericStringSchema, ListCustomRoutingEndpointGroupsResponseSchema } from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingEndpointGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingEndpointGroups',
    description:
      'List the endpoint groups that are associated with a listener for a custom routing accelerator. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      ListenerArn: type(GenericStringSchema).and(
        type('unknown').describe(
          'The Amazon Resource Name (ARN) of the listener to list endpoint groups for.',
        ),
      ),
    }),
  )
  .output(ListCustomRoutingEndpointGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

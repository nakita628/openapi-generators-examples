import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ListenerArn: z.intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the listener to list endpoint groups for.',
          }),
      ),
    }),
  )
  .output(ListCustomRoutingEndpointGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

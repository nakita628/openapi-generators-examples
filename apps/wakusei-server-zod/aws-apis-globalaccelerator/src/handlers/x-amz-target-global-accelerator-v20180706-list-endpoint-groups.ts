import { os } from '@orpc/server'
import * as z from 'zod'
import { GenericStringSchema, ListEndpointGroupsResponseSchema } from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706ListEndpointGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.ListEndpointGroups',
    description: 'List the endpoint groups that are associated with a listener. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ListenerArn: z.intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the listener.' }),
      ),
    }),
  )
  .output(ListEndpointGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

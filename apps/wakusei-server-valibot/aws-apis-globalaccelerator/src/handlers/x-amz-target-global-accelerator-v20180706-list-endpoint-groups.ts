import { os } from '@orpc/server'
import * as v from 'valibot'
import { GenericStringSchema, ListEndpointGroupsResponseSchema } from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706ListEndpointGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.ListEndpointGroups',
    description: 'List the endpoint groups that are associated with a listener. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ListenerArn: v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the listener.')),
      ]),
    }),
  )
  .output(ListEndpointGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

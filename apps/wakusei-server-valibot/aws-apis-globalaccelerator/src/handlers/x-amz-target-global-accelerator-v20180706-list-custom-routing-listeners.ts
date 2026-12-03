import { os } from '@orpc/server'
import * as v from 'valibot'
import { GenericStringSchema, ListCustomRoutingListenersResponseSchema } from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingListeners = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingListeners',
    description: 'List the listeners for a custom routing accelerator. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      AcceleratorArn: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the accelerator to list listeners for.'),
        ),
      ]),
    }),
  )
  .output(ListCustomRoutingListenersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

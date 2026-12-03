import { os } from '@orpc/server'
import * as z from 'zod'
import { GenericStringSchema, ListCustomRoutingListenersResponseSchema } from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingListeners = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingListeners',
    description: 'List the listeners for a custom routing accelerator. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      AcceleratorArn: z.intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the accelerator to list listeners for.',
          }),
      ),
    }),
  )
  .output(ListCustomRoutingListenersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

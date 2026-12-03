import { os } from '@orpc/server'
import * as z from 'zod'
import { GenericStringSchema, ListListenersResponseSchema } from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706ListListeners = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.ListListeners',
    description: 'List the listeners for an accelerator. ',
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
            description:
              'The Amazon Resource Name (ARN) of the accelerator for which you want to list listener objects.',
          }),
      ),
    }),
  )
  .output(ListListenersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

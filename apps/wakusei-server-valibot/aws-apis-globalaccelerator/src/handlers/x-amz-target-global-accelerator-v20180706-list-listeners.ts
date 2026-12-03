import { os } from '@orpc/server'
import * as v from 'valibot'
import { GenericStringSchema, ListListenersResponseSchema } from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706ListListeners = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.ListListeners',
    description: 'List the listeners for an accelerator. ',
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
          v.description(
            'The Amazon Resource Name (ARN) of the accelerator for which you want to list listener objects.',
          ),
        ),
      ]),
    }),
  )
  .output(ListListenersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

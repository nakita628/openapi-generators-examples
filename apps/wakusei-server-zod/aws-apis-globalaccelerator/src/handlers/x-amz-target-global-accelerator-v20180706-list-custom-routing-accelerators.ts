import { os } from '@orpc/server'
import * as z from 'zod'
import { ListCustomRoutingAcceleratorsResponseSchema } from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingAccelerators = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingAccelerators',
    description: 'List the custom routing accelerators for an Amazon Web Services account. ',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListCustomRoutingAcceleratorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

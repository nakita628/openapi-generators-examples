import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListCustomRoutingAcceleratorsResponseSchema } from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingAccelerators = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingAccelerators',
    description: 'List the custom routing accelerators for an Amazon Web Services account. ',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListCustomRoutingAcceleratorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

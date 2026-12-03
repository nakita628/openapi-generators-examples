import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListCustomRoutingAcceleratorsResponseSchema } from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingAccelerators = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingAccelerators',
    description: 'List the custom routing accelerators for an Amazon Web Services account. ',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListCustomRoutingAcceleratorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

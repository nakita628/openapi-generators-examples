import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListAcceleratorsResponseSchema } from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706ListAccelerators = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.ListAccelerators',
    description: 'List the accelerators for an Amazon Web Services account. ',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListAcceleratorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

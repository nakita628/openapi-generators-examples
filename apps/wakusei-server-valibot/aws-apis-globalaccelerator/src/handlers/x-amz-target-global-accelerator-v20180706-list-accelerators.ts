import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListAcceleratorsResponseSchema } from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706ListAccelerators = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.ListAccelerators',
    description: 'List the accelerators for an Amazon Web Services account. ',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListAcceleratorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'
import { ListAcceleratorsResponseSchema } from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706ListAccelerators = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.ListAccelerators',
    description: 'List the accelerators for an Amazon Web Services account. ',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListAcceleratorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

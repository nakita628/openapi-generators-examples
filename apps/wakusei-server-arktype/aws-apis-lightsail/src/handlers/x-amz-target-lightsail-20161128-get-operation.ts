import { os } from '@orpc/server'
import { GetOperationRequestSchema, GetOperationResultSchema } from '../components'

export const postXAmzTargetLightsail20161128GetOperation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetOperation',
    description:
      'Returns information about a specific operation. Operations include events such as when you create an instance, allocate a static IP, attach a static IP, and so on.',
    successDescription: 'Success',
  })
  .input(GetOperationRequestSchema)
  .output(GetOperationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

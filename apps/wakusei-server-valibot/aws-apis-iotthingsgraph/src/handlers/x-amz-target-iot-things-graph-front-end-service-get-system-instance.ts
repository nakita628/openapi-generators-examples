import { os } from '@orpc/server'
import { GetSystemInstanceRequestSchema, GetSystemInstanceResponseSchema } from '../components'

export const postXAmzTargetIotThingsGraphFrontEndServiceGetSystemInstance = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemInstance',
    description: 'Gets a system instance.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(GetSystemInstanceRequestSchema)
  .output(GetSystemInstanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

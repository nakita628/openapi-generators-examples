import { os } from '@orpc/server'
import {
  UndeploySystemInstanceRequestSchema,
  UndeploySystemInstanceResponseSchema,
} from '../components'

export const postXAmzTargetIotThingsGraphFrontEndServiceUndeploySystemInstance = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=IotThingsGraphFrontEndService.UndeploySystemInstance',
    description: 'Removes a system instance from its target (Cloud or Greengrass).',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(UndeploySystemInstanceRequestSchema)
  .output(UndeploySystemInstanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

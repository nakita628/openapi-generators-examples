import { os } from '@orpc/server'
import {
  GetNamespaceDeletionStatusRequestSchema,
  GetNamespaceDeletionStatusResponseSchema,
} from '../components'

export const postXAmzTargetIotThingsGraphFrontEndServiceGetNamespaceDeletionStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=IotThingsGraphFrontEndService.GetNamespaceDeletionStatus',
    description: 'Gets the status of a namespace deletion task.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(GetNamespaceDeletionStatusRequestSchema)
  .output(GetNamespaceDeletionStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import {
  DeleteRemoteAccessSessionRequestSchema,
  DeleteRemoteAccessSessionResultSchema,
} from '../components'

export const postXAmzTargetDeviceFarm20150623DeleteRemoteAccessSession = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.DeleteRemoteAccessSession',
    description: 'Deletes a completed remote access session and its results.',
    successDescription: 'Success',
  })
  .input(DeleteRemoteAccessSessionRequestSchema)
  .output(DeleteRemoteAccessSessionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

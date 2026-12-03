import { os } from '@orpc/server'
import {
  StopRemoteAccessSessionRequestSchema,
  StopRemoteAccessSessionResultSchema,
} from '../components'

export const postXAmzTargetDeviceFarm20150623StopRemoteAccessSession = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.StopRemoteAccessSession',
    description: 'Ends a specified remote access session.',
    successDescription: 'Success',
  })
  .input(StopRemoteAccessSessionRequestSchema)
  .output(StopRemoteAccessSessionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

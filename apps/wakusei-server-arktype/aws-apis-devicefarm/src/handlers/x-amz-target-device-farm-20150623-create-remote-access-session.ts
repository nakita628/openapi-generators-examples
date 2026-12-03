import { os } from '@orpc/server'
import {
  CreateRemoteAccessSessionRequestSchema,
  CreateRemoteAccessSessionResultSchema,
} from '../components'

export const postXAmzTargetDeviceFarm20150623CreateRemoteAccessSession = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.CreateRemoteAccessSession',
    description: 'Specifies and starts a remote access session.',
    successDescription: 'Success',
  })
  .input(CreateRemoteAccessSessionRequestSchema)
  .output(CreateRemoteAccessSessionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import {
  GetRemoteAccessSessionRequestSchema,
  GetRemoteAccessSessionResultSchema,
} from '../components'

export const postXAmzTargetDeviceFarm20150623GetRemoteAccessSession = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.GetRemoteAccessSession',
    description: 'Returns a link to a currently running remote access session.',
    successDescription: 'Success',
  })
  .input(GetRemoteAccessSessionRequestSchema)
  .output(GetRemoteAccessSessionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

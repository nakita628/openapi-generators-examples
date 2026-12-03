import { os } from '@orpc/server'
import {
  ListRemoteAccessSessionsRequestSchema,
  ListRemoteAccessSessionsResultSchema,
} from '../components'

export const postXAmzTargetDeviceFarm20150623ListRemoteAccessSessions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.ListRemoteAccessSessions',
    description: 'Returns a list of all currently running remote access sessions.',
    successDescription: 'Success',
  })
  .input(ListRemoteAccessSessionsRequestSchema)
  .output(ListRemoteAccessSessionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

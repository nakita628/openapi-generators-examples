import { os } from '@orpc/server'
import {
  InstallToRemoteAccessSessionRequestSchema,
  InstallToRemoteAccessSessionResultSchema,
} from '../components'

export const postXAmzTargetDeviceFarm20150623InstallToRemoteAccessSession = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.InstallToRemoteAccessSession',
    description:
      'Installs an application to the device in a remote access session. For Android applications, the file must be in .apk format. For iOS applications, the file must be in .ipa format.',
    successDescription: 'Success',
  })
  .input(InstallToRemoteAccessSessionRequestSchema)
  .output(InstallToRemoteAccessSessionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

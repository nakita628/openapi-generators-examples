import { os } from '@orpc/server'
import {
  DisableClientAuthenticationRequestSchema,
  DisableClientAuthenticationResultSchema,
} from '../components'

export const postXAmzTargetDirectoryService20150416DisableClientAuthentication = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.DisableClientAuthentication',
    description: 'Disables alternative client authentication methods for the specified directory. ',
    successDescription: 'Success',
  })
  .input(DisableClientAuthenticationRequestSchema)
  .output(DisableClientAuthenticationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

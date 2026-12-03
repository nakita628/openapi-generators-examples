import { os } from '@orpc/server'
import {
  EnableClientAuthenticationRequestSchema,
  EnableClientAuthenticationResultSchema,
} from '../components'

export const postXAmzTargetDirectoryService20150416EnableClientAuthentication = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.EnableClientAuthentication',
    description: 'Enables alternative client authentication methods for the specified directory.',
    successDescription: 'Success',
  })
  .input(EnableClientAuthenticationRequestSchema)
  .output(EnableClientAuthenticationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

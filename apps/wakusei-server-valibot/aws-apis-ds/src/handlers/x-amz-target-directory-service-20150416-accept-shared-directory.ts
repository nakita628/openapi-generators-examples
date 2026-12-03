import { os } from '@orpc/server'
import {
  AcceptSharedDirectoryRequestSchema,
  AcceptSharedDirectoryResultSchema,
} from '../components'

export const postXAmzTargetDirectoryService20150416AcceptSharedDirectory = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.AcceptSharedDirectory',
    description:
      'Accepts a directory sharing request that was sent from the directory owner account.',
    successDescription: 'Success',
  })
  .input(AcceptSharedDirectoryRequestSchema)
  .output(AcceptSharedDirectoryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

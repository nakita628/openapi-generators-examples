import { os } from '@orpc/server'
import {
  RejectSharedDirectoryRequestSchema,
  RejectSharedDirectoryResultSchema,
} from '../components'

export const postXAmzTargetDirectoryService20150416RejectSharedDirectory = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.RejectSharedDirectory',
    description:
      'Rejects a directory sharing request that was sent from the directory owner account.',
    successDescription: 'Success',
  })
  .input(RejectSharedDirectoryRequestSchema)
  .output(RejectSharedDirectoryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

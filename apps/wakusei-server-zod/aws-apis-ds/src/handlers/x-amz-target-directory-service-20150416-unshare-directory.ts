import { os } from '@orpc/server'
import { UnshareDirectoryRequestSchema, UnshareDirectoryResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416UnshareDirectory = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.UnshareDirectory',
    description: 'Stops the directory sharing between the directory owner and consumer accounts. ',
    successDescription: 'Success',
  })
  .input(UnshareDirectoryRequestSchema)
  .output(UnshareDirectoryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

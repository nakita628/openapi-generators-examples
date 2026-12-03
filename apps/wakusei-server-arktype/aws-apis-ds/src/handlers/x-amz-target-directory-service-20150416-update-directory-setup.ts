import { os } from '@orpc/server'
import { UpdateDirectorySetupRequestSchema, UpdateDirectorySetupResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416UpdateDirectorySetup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.UpdateDirectorySetup',
    description: ' Updates the directory for a particular update type. ',
    successDescription: 'Success',
  })
  .input(UpdateDirectorySetupRequestSchema)
  .output(UpdateDirectorySetupResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

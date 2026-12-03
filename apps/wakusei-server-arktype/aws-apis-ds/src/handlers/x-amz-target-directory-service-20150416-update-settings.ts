import { os } from '@orpc/server'
import { UpdateSettingsRequestSchema, UpdateSettingsResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416UpdateSettings = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.UpdateSettings',
    description: 'Updates the configurable settings for the specified directory.',
    successDescription: 'Success',
  })
  .input(UpdateSettingsRequestSchema)
  .output(UpdateSettingsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

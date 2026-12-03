import { os } from '@orpc/server'
import { DescribeSettingsRequestSchema, DescribeSettingsResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416DescribeSettings = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.DescribeSettings',
    description:
      'Retrieves information about the configurable settings for the specified directory.',
    successDescription: 'Success',
  })
  .input(DescribeSettingsRequestSchema)
  .output(DescribeSettingsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

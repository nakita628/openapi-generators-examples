import { os } from '@orpc/server'
import { DescribeEventTopicsRequestSchema, DescribeEventTopicsResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416DescribeEventTopics = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.DescribeEventTopics',
    description:
      '<p>Obtains information about which Amazon SNS topics receive status messages from the specified directory.</p> <p>If no input parameters are provided, such as DirectoryId or TopicName, this request describes all of the associations in the account.</p>',
    successDescription: 'Success',
  })
  .input(DescribeEventTopicsRequestSchema)
  .output(DescribeEventTopicsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeRegionsResultSchema, DirectoryIdSchema, RegionNameSchema } from '../components'

export const postXAmzTargetDirectoryService20150416DescribeRegions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.DescribeRegions',
    description:
      'Provides information about the Regions that are configured for multi-Region replication.',
    successDescription: 'Success',
  })
  .input(
    type({
      'NextToken?': type('string'),
      DirectoryId: type(DirectoryIdSchema).and(
        type('unknown').describe('The identifier of the directory.'),
      ),
      'RegionName?': type(RegionNameSchema).and(
        type('unknown').describe('The name of the Region. For example, <code>us-east-1</code>.'),
      ),
    }),
  )
  .output(DescribeRegionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

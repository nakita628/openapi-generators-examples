import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      NextToken: v.optional(v.string()),
      DirectoryId: v.intersect([
        DirectoryIdSchema,
        v.pipe(v.any(), v.description('The identifier of the directory.')),
      ]),
      RegionName: v.optional(
        v.intersect([
          RegionNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the Region. For example, <code>us-east-1</code>.'),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeRegionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

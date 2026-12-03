import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      NextToken: z.string().exactOptional(),
      DirectoryId: z.intersection(
        DirectoryIdSchema,
        z.any().meta({ description: 'The identifier of the directory.' }),
      ),
      RegionName: z
        .intersection(
          RegionNameSchema,
          z
            .any()
            .meta({ description: 'The name of the Region. For example, <code>us-east-1</code>.' }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeRegionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

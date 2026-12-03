import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeUpdateDirectoryResultSchema,
  DirectoryIdSchema,
  RegionNameSchema,
  UpdateTypeSchema,
} from '../components'

export const postXAmzTargetDirectoryService20150416DescribeUpdateDirectory = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.DescribeUpdateDirectory',
    description: ' Describes the updates of a directory for a particular update type. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NextToken: z.string().exactOptional(),
      DirectoryId: z.intersection(
        DirectoryIdSchema,
        z.any().meta({ description: ' The unique identifier of the directory. ' }),
      ),
      UpdateType: z.intersection(
        UpdateTypeSchema,
        z
          .any()
          .meta({ description: ' The type of updates you want to describe for the directory. ' }),
      ),
      RegionName: z
        .intersection(RegionNameSchema, z.any().meta({ description: ' The name of the Region. ' }))
        .exactOptional(),
    }),
  )
  .output(DescribeUpdateDirectoryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

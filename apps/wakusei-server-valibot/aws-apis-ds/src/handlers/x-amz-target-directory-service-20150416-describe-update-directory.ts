import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      NextToken: v.optional(v.string()),
      DirectoryId: v.intersect([
        DirectoryIdSchema,
        v.pipe(v.any(), v.description(' The unique identifier of the directory. ')),
      ]),
      UpdateType: v.intersect([
        UpdateTypeSchema,
        v.pipe(
          v.any(),
          v.description(' The type of updates you want to describe for the directory. '),
        ),
      ]),
      RegionName: v.optional(
        v.intersect([
          RegionNameSchema,
          v.pipe(v.any(), v.description(' The name of the Region. ')),
        ]),
      ),
    }),
  )
  .output(DescribeUpdateDirectoryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

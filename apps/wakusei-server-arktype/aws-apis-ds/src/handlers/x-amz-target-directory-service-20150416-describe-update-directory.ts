import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'NextToken?': type('string'),
      DirectoryId: type(DirectoryIdSchema).and(
        type('unknown').describe(' The unique identifier of the directory. '),
      ),
      UpdateType: type(UpdateTypeSchema).and(
        type('unknown').describe(' The type of updates you want to describe for the directory. '),
      ),
      'RegionName?': type(RegionNameSchema).and(
        type('unknown').describe(' The name of the Region. '),
      ),
    }),
  )
  .output(DescribeUpdateDirectoryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

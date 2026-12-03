import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DescribeSharedDirectoriesResultSchema,
  DirectoryIdSchema,
  DirectoryIdsSchema,
} from '../components'

export const postXAmzTargetDirectoryService20150416DescribeSharedDirectories = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.DescribeSharedDirectories',
    description: 'Returns the shared directories in your account. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Limit: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      OwnerDirectoryId: v.intersect([
        DirectoryIdSchema,
        v.pipe(
          v.any(),
          v.description('Returns the identifier of the directory in the directory owner account. '),
        ),
      ]),
      SharedDirectoryIds: v.optional(
        v.intersect([
          DirectoryIdsSchema,
          v.pipe(
            v.any(),
            v.description('A list of identifiers of all shared directories in your account. '),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeSharedDirectoriesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

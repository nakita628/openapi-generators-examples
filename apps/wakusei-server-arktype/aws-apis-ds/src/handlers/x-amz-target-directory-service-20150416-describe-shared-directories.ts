import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'Limit?': type('string'),
      'NextToken?': type('string'),
      OwnerDirectoryId: type(DirectoryIdSchema).and(
        type('unknown').describe(
          'Returns the identifier of the directory in the directory owner account. ',
        ),
      ),
      'SharedDirectoryIds?': type(DirectoryIdsSchema).and(
        type('unknown').describe(
          'A list of identifiers of all shared directories in your account. ',
        ),
      ),
    }),
  )
  .output(DescribeSharedDirectoriesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

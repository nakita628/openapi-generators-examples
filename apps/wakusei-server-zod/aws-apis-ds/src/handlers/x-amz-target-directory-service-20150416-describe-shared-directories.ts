import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      Limit: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      OwnerDirectoryId: z.intersection(
        DirectoryIdSchema,
        z
          .any()
          .meta({
            description: 'Returns the identifier of the directory in the directory owner account. ',
          }),
      ),
      SharedDirectoryIds: z
        .intersection(
          DirectoryIdsSchema,
          z
            .any()
            .meta({
              description: 'A list of identifiers of all shared directories in your account. ',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeSharedDirectoriesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

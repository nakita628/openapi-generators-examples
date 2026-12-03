import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeWorkspaceDirectoriesResultSchema,
  DirectoryIdListSchema,
  LimitSchema,
} from '../components'

export const postXAmzTargetWorkspacesServiceDescribeWorkspaceDirectories = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.DescribeWorkspaceDirectories',
    description: 'Describes the available directories that are registered with Amazon WorkSpaces.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NextToken: z.string().exactOptional(),
      DirectoryIds: z
        .intersection(
          DirectoryIdListSchema,
          z
            .any()
            .meta({
              description:
                'The identifiers of the directories. If the value is null, all directories are retrieved.',
            }),
        )
        .exactOptional(),
      Limit: z
        .intersection(
          LimitSchema,
          z.any().meta({ description: 'The maximum number of directories to return.' }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeWorkspaceDirectoriesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

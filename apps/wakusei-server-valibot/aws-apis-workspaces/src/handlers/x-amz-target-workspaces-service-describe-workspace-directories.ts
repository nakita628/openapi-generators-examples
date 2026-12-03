import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      NextToken: v.optional(v.string()),
      DirectoryIds: v.optional(
        v.intersect([
          DirectoryIdListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifiers of the directories. If the value is null, all directories are retrieved.',
            ),
          ),
        ]),
      ),
      Limit: v.optional(
        v.intersect([
          LimitSchema,
          v.pipe(v.any(), v.description('The maximum number of directories to return.')),
        ]),
      ),
    }),
  )
  .output(DescribeWorkspaceDirectoriesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

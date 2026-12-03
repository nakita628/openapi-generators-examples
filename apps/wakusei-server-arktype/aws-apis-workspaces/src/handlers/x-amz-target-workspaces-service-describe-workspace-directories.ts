import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'NextToken?': type('string'),
      'DirectoryIds?': type(DirectoryIdListSchema).and(
        type('unknown').describe(
          'The identifiers of the directories. If the value is null, all directories are retrieved.',
        ),
      ),
      'Limit?': type(LimitSchema).and(
        type('unknown').describe('The maximum number of directories to return.'),
      ),
    }),
  )
  .output(DescribeWorkspaceDirectoriesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

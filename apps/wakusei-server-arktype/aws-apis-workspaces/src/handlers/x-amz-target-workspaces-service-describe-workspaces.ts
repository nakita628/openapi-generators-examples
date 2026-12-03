import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BundleIdSchema,
  DescribeWorkspacesResultSchema,
  DirectoryIdSchema,
  UserNameSchema,
  WorkspaceIdListSchema,
} from '../components'

export const postXAmzTargetWorkspacesServiceDescribeWorkspaces = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.DescribeWorkspaces',
    description:
      '<p>Describes the specified WorkSpaces.</p> <p>You can filter the results by using the bundle identifier, directory identifier, or owner, but you can specify only one filter at a time.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'Limit?': type('string'),
      'NextToken?': type('string'),
      'WorkspaceIds?': type(WorkspaceIdListSchema).and(
        type('unknown').describe(
          '<p>The identifiers of the WorkSpaces. You cannot combine this parameter with any other filter.</p> <p>Because the <a>CreateWorkspaces</a> operation is asynchronous, the identifier it returns is not immediately available. If you immediately call <a>DescribeWorkspaces</a> with this identifier, no information is returned.</p>',
        ),
      ),
      'DirectoryId?': type(DirectoryIdSchema).and(
        type('unknown').describe(
          'The identifier of the directory. In addition, you can optionally specify a specific directory user (see <code>UserName</code>). You cannot combine this parameter with any other filter.',
        ),
      ),
      'UserName?': type(UserNameSchema).and(
        type('unknown').describe(
          'The name of the directory user. You must specify this parameter with <code>DirectoryId</code>.',
        ),
      ),
      'BundleId?': type(BundleIdSchema).and(
        type('unknown').describe(
          'The identifier of the bundle. All WorkSpaces that are created from this bundle are retrieved. You cannot combine this parameter with any other filter.',
        ),
      ),
    }),
  )
  .output(DescribeWorkspacesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

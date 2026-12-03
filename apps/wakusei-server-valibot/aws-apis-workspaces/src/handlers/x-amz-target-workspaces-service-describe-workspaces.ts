import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Limit: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      WorkspaceIds: v.optional(
        v.intersect([
          WorkspaceIdListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The identifiers of the WorkSpaces. You cannot combine this parameter with any other filter.</p> <p>Because the <a>CreateWorkspaces</a> operation is asynchronous, the identifier it returns is not immediately available. If you immediately call <a>DescribeWorkspaces</a> with this identifier, no information is returned.</p>',
            ),
          ),
        ]),
      ),
      DirectoryId: v.optional(
        v.intersect([
          DirectoryIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of the directory. In addition, you can optionally specify a specific directory user (see <code>UserName</code>). You cannot combine this parameter with any other filter.',
            ),
          ),
        ]),
      ),
      UserName: v.optional(
        v.intersect([
          UserNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the directory user. You must specify this parameter with <code>DirectoryId</code>.',
            ),
          ),
        ]),
      ),
      BundleId: v.optional(
        v.intersect([
          BundleIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of the bundle. All WorkSpaces that are created from this bundle are retrieved. You cannot combine this parameter with any other filter.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeWorkspacesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

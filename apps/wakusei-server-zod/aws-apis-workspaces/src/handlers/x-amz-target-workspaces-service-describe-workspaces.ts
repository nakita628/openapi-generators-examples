import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      Limit: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      WorkspaceIds: z
        .intersection(
          WorkspaceIdListSchema,
          z
            .any()
            .meta({
              description:
                '<p>The identifiers of the WorkSpaces. You cannot combine this parameter with any other filter.</p> <p>Because the <a>CreateWorkspaces</a> operation is asynchronous, the identifier it returns is not immediately available. If you immediately call <a>DescribeWorkspaces</a> with this identifier, no information is returned.</p>',
            }),
        )
        .exactOptional(),
      DirectoryId: z
        .intersection(
          DirectoryIdSchema,
          z
            .any()
            .meta({
              description:
                'The identifier of the directory. In addition, you can optionally specify a specific directory user (see <code>UserName</code>). You cannot combine this parameter with any other filter.',
            }),
        )
        .exactOptional(),
      UserName: z
        .intersection(
          UserNameSchema,
          z
            .any()
            .meta({
              description:
                'The name of the directory user. You must specify this parameter with <code>DirectoryId</code>.',
            }),
        )
        .exactOptional(),
      BundleId: z
        .intersection(
          BundleIdSchema,
          z
            .any()
            .meta({
              description:
                'The identifier of the bundle. All WorkSpaces that are created from this bundle are retrieved. You cannot combine this parameter with any other filter.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeWorkspacesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

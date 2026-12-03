import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BundleIdSchema,
  DescribeWorkspacesResultSchema,
  DirectoryIdSchema,
  UserNameSchema,
  WorkspaceIdListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDescribeWorkspacesRouter = t.router({
  postXAmzTargetWorkspacesServiceDescribeWorkspaces: t.procedure
    .input(
      v.partial(
        v.object({
          Limit: v.string(),
          NextToken: v.string(),
          WorkspaceIds: v.intersect([
            WorkspaceIdListSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The identifiers of the WorkSpaces. You cannot combine this parameter with any other filter.</p> <p>Because the <a>CreateWorkspaces</a> operation is asynchronous, the identifier it returns is not immediately available. If you immediately call <a>DescribeWorkspaces</a> with this identifier, no information is returned.</p>',
              ),
            ),
          ]),
          DirectoryId: v.intersect([
            DirectoryIdSchema,
            v.pipe(
              v.any(),
              v.description(
                'The identifier of the directory. In addition, you can optionally specify a specific directory user (see <code>UserName</code>). You cannot combine this parameter with any other filter.',
              ),
            ),
          ]),
          UserName: v.intersect([
            UserNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'The name of the directory user. You must specify this parameter with <code>DirectoryId</code>.',
              ),
            ),
          ]),
          BundleId: v.intersect([
            BundleIdSchema,
            v.pipe(
              v.any(),
              v.description(
                'The identifier of the bundle. All WorkSpaces that are created from this bundle are retrieved. You cannot combine this parameter with any other filter.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeWorkspacesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

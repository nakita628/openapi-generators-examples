import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeWorkspaceDirectoriesResultSchema,
  DirectoryIdListSchema,
  LimitSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDescribeWorkspaceDirectoriesRouter = t.router({
  postXAmzTargetWorkspacesServiceDescribeWorkspaceDirectories: t.procedure
    .input(
      v.partial(
        v.object({
          NextToken: v.string(),
          DirectoryIds: v.intersect([
            DirectoryIdListSchema,
            v.pipe(
              v.any(),
              v.description(
                'The identifiers of the directories. If the value is null, all directories are retrieved.',
              ),
            ),
          ]),
          Limit: v.intersect([
            LimitSchema,
            v.pipe(v.any(), v.description('The maximum number of directories to return.')),
          ]),
        }),
      ),
    )
    .output(DescribeWorkspaceDirectoriesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

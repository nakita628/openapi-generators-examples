import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeWorkspaceDirectoriesResultSchema,
  DirectoryIdListSchema,
  LimitSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDescribeWorkspaceDirectoriesRouter = t.router({
  postXAmzTargetWorkspacesServiceDescribeWorkspaceDirectories: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

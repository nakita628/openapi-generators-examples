import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeDirectoriesResultSchema, DirectoryIdsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DescribeDirectoriesRouter = t.router({
  postXAmzTargetDirectoryService20150416DescribeDirectories: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DirectoryIds: z
          .intersection(
            DirectoryIdsSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A list of identifiers of the directories for which to obtain the information. If this member is null, all directories that belong to the current account are returned.</p> <p>An empty list results in an <code>InvalidParameterException</code> being thrown.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeDirectoriesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

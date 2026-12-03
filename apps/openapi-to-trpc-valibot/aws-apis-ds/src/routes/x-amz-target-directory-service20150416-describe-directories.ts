import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeDirectoriesResultSchema, DirectoryIdsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DescribeDirectoriesRouter = t.router({
  postXAmzTargetDirectoryService20150416DescribeDirectories: t.procedure
    .input(
      v.partial(
        v.object({
          Limit: v.string(),
          NextToken: v.string(),
          DirectoryIds: v.intersect([
            DirectoryIdsSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>A list of identifiers of the directories for which to obtain the information. If this member is null, all directories that belong to the current account are returned.</p> <p>An empty list results in an <code>InvalidParameterException</code> being thrown.</p>',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeDirectoriesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

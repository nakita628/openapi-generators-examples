import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeSharedDirectoriesResultSchema,
  DirectoryIdSchema,
  DirectoryIdsSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DescribeSharedDirectoriesRouter = t.router({
  postXAmzTargetDirectoryService20150416DescribeSharedDirectories: t.procedure
    .input(
      v.object({
        Limit: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        OwnerDirectoryId: v.intersect([
          DirectoryIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'Returns the identifier of the directory in the directory owner account. ',
            ),
          ),
        ]),
        SharedDirectoryIds: v.optional(
          v.intersect([
            DirectoryIdsSchema,
            v.pipe(
              v.any(),
              v.description('A list of identifiers of all shared directories in your account. '),
            ),
          ]),
        ),
      }),
    )
    .output(DescribeSharedDirectoriesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

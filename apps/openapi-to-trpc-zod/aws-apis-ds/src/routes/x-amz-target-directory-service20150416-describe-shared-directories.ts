import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeSharedDirectoriesResultSchema,
  DirectoryIdSchema,
  DirectoryIdsSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DescribeSharedDirectoriesRouter = t.router({
  postXAmzTargetDirectoryService20150416DescribeSharedDirectories: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        OwnerDirectoryId: z.intersection(
          DirectoryIdSchema,
          z
            .any()
            .meta({
              description:
                'Returns the identifier of the directory in the directory owner account. ',
            }),
        ),
        SharedDirectoryIds: z
          .intersection(
            DirectoryIdsSchema,
            z
              .any()
              .meta({
                description: 'A list of identifiers of all shared directories in your account. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeSharedDirectoriesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

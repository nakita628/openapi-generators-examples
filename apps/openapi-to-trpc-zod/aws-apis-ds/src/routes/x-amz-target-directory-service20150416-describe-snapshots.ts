import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeSnapshotsResultSchema, DirectoryIdSchema, SnapshotIdsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DescribeSnapshotsRouter = t.router({
  postXAmzTargetDirectoryService20150416DescribeSnapshots: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DirectoryId: z
          .intersection(
            DirectoryIdSchema,
            z
              .any()
              .meta({
                description:
                  'The identifier of the directory for which to retrieve snapshot information.',
              }),
          )
          .exactOptional(),
        SnapshotIds: z
          .intersection(
            SnapshotIdsSchema,
            z
              .any()
              .meta({
                description:
                  'A list of identifiers of the snapshots to obtain the information for. If this member is null or empty, all snapshots are returned using the <i>Limit</i> and <i>NextToken</i> members.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeSnapshotsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

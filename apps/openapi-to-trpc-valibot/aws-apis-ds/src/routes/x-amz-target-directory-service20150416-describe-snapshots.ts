import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeSnapshotsResultSchema, DirectoryIdSchema, SnapshotIdsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DescribeSnapshotsRouter = t.router({
  postXAmzTargetDirectoryService20150416DescribeSnapshots: t.procedure
    .input(
      v.partial(
        v.object({
          Limit: v.string(),
          NextToken: v.string(),
          DirectoryId: v.intersect([
            DirectoryIdSchema,
            v.pipe(
              v.any(),
              v.description(
                'The identifier of the directory for which to retrieve snapshot information.',
              ),
            ),
          ]),
          SnapshotIds: v.intersect([
            SnapshotIdsSchema,
            v.pipe(
              v.any(),
              v.description(
                'A list of identifiers of the snapshots to obtain the information for. If this member is null or empty, all snapshots are returned using the <i>Limit</i> and <i>NextToken</i> members.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeSnapshotsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

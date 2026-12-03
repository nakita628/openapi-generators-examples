import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeSnapshotsResponseSchema,
  SnapshotFiltersSchema,
  SnapshotIdsSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DescribeSnapshotsRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DescribeSnapshots: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          SnapshotIds: v.intersect([
            SnapshotIdsSchema,
            v.pipe(
              v.any(),
              v.description(
                "The IDs of the snapshots that you want to retrieve. This parameter value overrides any filters. If any IDs aren't found, a <code>SnapshotNotFound</code> error occurs.",
              ),
            ),
          ]),
          Filters: v.intersect([
            SnapshotFiltersSchema,
            v.pipe(
              v.any(),
              v.description(
                'The filters structure. The supported names are <code>file-system-id</code> or <code>volume-id</code>.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeSnapshotsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

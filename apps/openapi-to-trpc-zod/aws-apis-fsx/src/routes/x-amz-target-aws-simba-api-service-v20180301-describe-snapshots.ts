import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeSnapshotsResponseSchema,
  SnapshotFiltersSchema,
  SnapshotIdsSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DescribeSnapshotsRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DescribeSnapshots: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SnapshotIds: z
          .intersection(
            SnapshotIdsSchema,
            z
              .any()
              .meta({
                description:
                  "The IDs of the snapshots that you want to retrieve. This parameter value overrides any filters. If any IDs aren't found, a <code>SnapshotNotFound</code> error occurs.",
              }),
          )
          .exactOptional(),
        Filters: z
          .intersection(
            SnapshotFiltersSchema,
            z
              .any()
              .meta({
                description:
                  'The filters structure. The supported names are <code>file-system-id</code> or <code>volume-id</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeSnapshotsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

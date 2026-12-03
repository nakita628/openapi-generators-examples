import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeliverConfigSnapshotRequestSchema,
  DeliverConfigSnapshotResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDeliverConfigSnapshotRouter = t.router({
  postXAmzTargetStarlingDoveServiceDeliverConfigSnapshot: t.procedure
    .input(DeliverConfigSnapshotRequestSchema)
    .output(DeliverConfigSnapshotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

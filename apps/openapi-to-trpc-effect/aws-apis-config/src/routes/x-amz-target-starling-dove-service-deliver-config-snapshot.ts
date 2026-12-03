import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeliverConfigSnapshotRequestSchema,
  DeliverConfigSnapshotResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDeliverConfigSnapshotRouter = t.router({
  postXAmzTargetStarlingDoveServiceDeliverConfigSnapshot: t.procedure
    .input(Schema.toStandardSchemaV1(DeliverConfigSnapshotRequestSchema))
    .output(Schema.toStandardSchemaV1(DeliverConfigSnapshotResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

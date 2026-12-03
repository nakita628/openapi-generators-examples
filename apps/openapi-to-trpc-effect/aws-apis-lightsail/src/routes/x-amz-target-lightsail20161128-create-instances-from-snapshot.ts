import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateInstancesFromSnapshotRequestSchema,
  CreateInstancesFromSnapshotResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateInstancesFromSnapshotRouter = t.router({
  postXAmzTargetLightsail20161128CreateInstancesFromSnapshot: t.procedure
    .input(Schema.toStandardSchemaV1(CreateInstancesFromSnapshotRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateInstancesFromSnapshotResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

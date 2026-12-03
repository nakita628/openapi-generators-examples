import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateInstancesFromSnapshotRequestSchema,
  CreateInstancesFromSnapshotResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateInstancesFromSnapshotRouter = t.router({
  postXAmzTargetLightsail20161128CreateInstancesFromSnapshot: t.procedure
    .input(CreateInstancesFromSnapshotRequestSchema)
    .output(CreateInstancesFromSnapshotResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

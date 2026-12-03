import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetDeployablePatchSnapshotForInstanceRequestSchema,
  GetDeployablePatchSnapshotForInstanceResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetDeployablePatchSnapshotForInstanceRouter = t.router({
  postXAmzTargetAmazonSSMGetDeployablePatchSnapshotForInstance: t.procedure
    .input(GetDeployablePatchSnapshotForInstanceRequestSchema)
    .output(GetDeployablePatchSnapshotForInstanceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

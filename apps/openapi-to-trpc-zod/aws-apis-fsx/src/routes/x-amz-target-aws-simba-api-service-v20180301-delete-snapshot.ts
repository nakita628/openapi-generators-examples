import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteSnapshotRequestSchema, DeleteSnapshotResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DeleteSnapshotRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DeleteSnapshot: t.procedure
    .input(DeleteSnapshotRequestSchema)
    .output(DeleteSnapshotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

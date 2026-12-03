import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateSnapshotRequestSchema, UpdateSnapshotResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301UpdateSnapshotRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301UpdateSnapshot: t.procedure
    .input(UpdateSnapshotRequestSchema)
    .output(UpdateSnapshotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

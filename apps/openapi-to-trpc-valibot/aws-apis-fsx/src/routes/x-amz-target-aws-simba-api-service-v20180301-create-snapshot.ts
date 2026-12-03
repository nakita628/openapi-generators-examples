import { initTRPC, TRPCError } from '@trpc/server'
import { CreateSnapshotRequestSchema, CreateSnapshotResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301CreateSnapshotRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301CreateSnapshot: t.procedure
    .input(CreateSnapshotRequestSchema)
    .output(CreateSnapshotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

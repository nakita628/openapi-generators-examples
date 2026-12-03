import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateSnapshotRequestSchema, UpdateSnapshotResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301UpdateSnapshotRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301UpdateSnapshot: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSnapshotRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateSnapshotResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteSnapshotRequestSchema, DeleteSnapshotResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DeleteSnapshotRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DeleteSnapshot: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteSnapshotRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteSnapshotResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

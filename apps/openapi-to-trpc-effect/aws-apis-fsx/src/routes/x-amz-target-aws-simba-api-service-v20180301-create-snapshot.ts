import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateSnapshotRequestSchema, CreateSnapshotResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301CreateSnapshotRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301CreateSnapshot: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSnapshotRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateSnapshotResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

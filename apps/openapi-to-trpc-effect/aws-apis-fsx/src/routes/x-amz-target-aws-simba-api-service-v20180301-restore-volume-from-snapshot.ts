import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RestoreVolumeFromSnapshotRequestSchema,
  RestoreVolumeFromSnapshotResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301RestoreVolumeFromSnapshotRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301RestoreVolumeFromSnapshot: t.procedure
    .input(Schema.toStandardSchemaV1(RestoreVolumeFromSnapshotRequestSchema))
    .output(Schema.toStandardSchemaV1(RestoreVolumeFromSnapshotResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

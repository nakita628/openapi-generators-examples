import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetDeployablePatchSnapshotForInstanceRequestSchema,
  GetDeployablePatchSnapshotForInstanceResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetDeployablePatchSnapshotForInstanceRouter = t.router({
  postXAmzTargetAmazonSSMGetDeployablePatchSnapshotForInstance: t.procedure
    .input(Schema.toStandardSchemaV1(GetDeployablePatchSnapshotForInstanceRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDeployablePatchSnapshotForInstanceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

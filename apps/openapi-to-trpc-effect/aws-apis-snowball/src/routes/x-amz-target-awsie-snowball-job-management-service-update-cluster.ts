import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateClusterRequestSchema, UpdateClusterResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceUpdateClusterRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceUpdateCluster: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateClusterRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateClusterResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

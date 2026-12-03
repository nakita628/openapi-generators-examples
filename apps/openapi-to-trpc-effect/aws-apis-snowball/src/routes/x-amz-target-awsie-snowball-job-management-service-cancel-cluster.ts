import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CancelClusterRequestSchema, CancelClusterResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceCancelClusterRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceCancelCluster: t.procedure
    .input(Schema.toStandardSchemaV1(CancelClusterRequestSchema))
    .output(Schema.toStandardSchemaV1(CancelClusterResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

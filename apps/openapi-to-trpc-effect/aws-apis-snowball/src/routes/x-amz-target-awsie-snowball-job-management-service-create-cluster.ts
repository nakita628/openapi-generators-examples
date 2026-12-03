import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateClusterRequestSchema, CreateClusterResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceCreateClusterRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceCreateCluster: t.procedure
    .input(Schema.toStandardSchemaV1(CreateClusterRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateClusterResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateClusterRequestSchema, UpdateClusterResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113UpdateClusterRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateCluster: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateClusterRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateClusterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

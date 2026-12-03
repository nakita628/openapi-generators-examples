import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateClusterRequestSchema, CreateClusterResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetBaldrApiServiceCreateClusterRouter = t.router({
  postXAmzTargetBaldrApiServiceCreateCluster: t.procedure
    .input(Schema.toStandardSchemaV1(CreateClusterRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateClusterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

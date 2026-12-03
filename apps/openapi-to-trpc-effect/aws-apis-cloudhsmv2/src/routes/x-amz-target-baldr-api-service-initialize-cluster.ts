import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InitializeClusterRequestSchema, InitializeClusterResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetBaldrApiServiceInitializeClusterRouter = t.router({
  postXAmzTargetBaldrApiServiceInitializeCluster: t.procedure
    .input(Schema.toStandardSchemaV1(InitializeClusterRequestSchema))
    .output(Schema.toStandardSchemaV1(InitializeClusterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

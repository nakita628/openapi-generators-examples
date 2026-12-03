import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ModifyClusterRequestSchema, ModifyClusterResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetBaldrApiServiceModifyClusterRouter = t.router({
  postXAmzTargetBaldrApiServiceModifyCluster: t.procedure
    .input(Schema.toStandardSchemaV1(ModifyClusterRequestSchema))
    .output(Schema.toStandardSchemaV1(ModifyClusterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

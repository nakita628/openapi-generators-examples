import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ModifyClusterInputSchema, ModifyClusterOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceModifyClusterRouter = t.router({
  postXAmzTargetElasticMapReduceModifyCluster: t.procedure
    .input(Schema.toStandardSchemaV1(ModifyClusterInputSchema))
    .output(Schema.toStandardSchemaV1(ModifyClusterOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { ModifyClusterInputSchema, ModifyClusterOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceModifyClusterRouter = t.router({
  postXAmzTargetElasticMapReduceModifyCluster: t.procedure
    .input(ModifyClusterInputSchema)
    .output(ModifyClusterOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

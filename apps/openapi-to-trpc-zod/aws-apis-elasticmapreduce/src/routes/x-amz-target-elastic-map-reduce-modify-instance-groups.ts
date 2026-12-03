import { initTRPC, TRPCError } from '@trpc/server'
import { ModifyInstanceGroupsInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceModifyInstanceGroupsRouter = t.router({
  postXAmzTargetElasticMapReduceModifyInstanceGroups: t.procedure
    .input(ModifyInstanceGroupsInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

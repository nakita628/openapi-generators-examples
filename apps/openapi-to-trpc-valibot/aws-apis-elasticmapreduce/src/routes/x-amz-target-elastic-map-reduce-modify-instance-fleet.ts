import { initTRPC, TRPCError } from '@trpc/server'
import { ModifyInstanceFleetInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceModifyInstanceFleetRouter = t.router({
  postXAmzTargetElasticMapReduceModifyInstanceFleet: t.procedure
    .input(ModifyInstanceFleetInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

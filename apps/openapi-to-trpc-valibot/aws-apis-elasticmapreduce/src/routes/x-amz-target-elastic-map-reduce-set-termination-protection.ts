import { initTRPC, TRPCError } from '@trpc/server'
import { SetTerminationProtectionInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceSetTerminationProtectionRouter = t.router({
  postXAmzTargetElasticMapReduceSetTerminationProtection: t.procedure
    .input(SetTerminationProtectionInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteConfigRuleRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDeleteConfigRuleRouter = t.router({
  postXAmzTargetStarlingDoveServiceDeleteConfigRule: t.procedure
    .input(DeleteConfigRuleRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

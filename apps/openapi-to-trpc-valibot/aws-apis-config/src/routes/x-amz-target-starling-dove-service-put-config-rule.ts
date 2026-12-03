import { initTRPC, TRPCError } from '@trpc/server'
import { PutConfigRuleRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServicePutConfigRuleRouter = t.router({
  postXAmzTargetStarlingDoveServicePutConfigRule: t.procedure
    .input(PutConfigRuleRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

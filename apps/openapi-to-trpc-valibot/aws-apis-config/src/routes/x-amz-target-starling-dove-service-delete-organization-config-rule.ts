import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteOrganizationConfigRuleRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDeleteOrganizationConfigRuleRouter = t.router({
  postXAmzTargetStarlingDoveServiceDeleteOrganizationConfigRule: t.procedure
    .input(DeleteOrganizationConfigRuleRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

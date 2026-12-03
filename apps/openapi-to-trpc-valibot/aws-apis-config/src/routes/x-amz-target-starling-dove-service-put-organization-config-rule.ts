import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutOrganizationConfigRuleRequestSchema,
  PutOrganizationConfigRuleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServicePutOrganizationConfigRuleRouter = t.router({
  postXAmzTargetStarlingDoveServicePutOrganizationConfigRule: t.procedure
    .input(PutOrganizationConfigRuleRequestSchema)
    .output(PutOrganizationConfigRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteOrganizationConfigRuleRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDeleteOrganizationConfigRuleRouter = t.router({
  postXAmzTargetStarlingDoveServiceDeleteOrganizationConfigRule: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteOrganizationConfigRuleRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

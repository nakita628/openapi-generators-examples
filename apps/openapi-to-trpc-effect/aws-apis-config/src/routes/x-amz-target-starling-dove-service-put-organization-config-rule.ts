import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutOrganizationConfigRuleRequestSchema,
  PutOrganizationConfigRuleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServicePutOrganizationConfigRuleRouter = t.router({
  postXAmzTargetStarlingDoveServicePutOrganizationConfigRule: t.procedure
    .input(Schema.toStandardSchemaV1(PutOrganizationConfigRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(PutOrganizationConfigRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

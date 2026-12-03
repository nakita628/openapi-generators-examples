import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GetOrganizationConfigRuleDetailedStatusResponseSchema,
  OrganizationConfigRuleNameSchema,
  StatusDetailFiltersSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetOrganizationConfigRuleDetailedStatusRouter = t.router({
  postXAmzTargetStarlingDoveServiceGetOrganizationConfigRuleDetailedStatus: t.procedure
    .input(
      v.object({
        Limit: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        OrganizationConfigRuleName: v.intersect([
          OrganizationConfigRuleNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of your organization Config rule for which you want status details for member accounts.',
            ),
          ),
        ]),
        Filters: v.optional(
          v.intersect([
            StatusDetailFiltersSchema,
            v.pipe(v.any(), v.description('A <code>StatusDetailFilters</code> object.')),
          ]),
        ),
      }),
    )
    .output(GetOrganizationConfigRuleDetailedStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

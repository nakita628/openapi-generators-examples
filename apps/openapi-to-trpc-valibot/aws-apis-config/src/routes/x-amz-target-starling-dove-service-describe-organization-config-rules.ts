import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeOrganizationConfigRulesResponseSchema,
  OrganizationConfigRuleNamesSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeOrganizationConfigRulesRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeOrganizationConfigRules: t.procedure
    .input(
      v.partial(
        v.object({
          Limit: v.string(),
          NextToken: v.string(),
          OrganizationConfigRuleNames: v.intersect([
            OrganizationConfigRuleNamesSchema,
            v.pipe(
              v.any(),
              v.description(
                'The names of organization Config rules for which you want details. If you do not specify any names, Config returns details for all your organization Config rules.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeOrganizationConfigRulesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

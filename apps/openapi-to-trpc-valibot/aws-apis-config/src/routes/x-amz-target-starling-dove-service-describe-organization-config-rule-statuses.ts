import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeOrganizationConfigRuleStatusesResponseSchema,
  OrganizationConfigRuleNamesSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeOrganizationConfigRuleStatusesRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeOrganizationConfigRuleStatuses: t.procedure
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
                'The names of organization Config rules for which you want status details. If you do not specify any names, Config returns details for all your organization Config rules.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeOrganizationConfigRuleStatusesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

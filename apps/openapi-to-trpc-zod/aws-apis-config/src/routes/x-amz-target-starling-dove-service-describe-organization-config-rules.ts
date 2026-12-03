import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeOrganizationConfigRulesResponseSchema,
  OrganizationConfigRuleNamesSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeOrganizationConfigRulesRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeOrganizationConfigRules: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        OrganizationConfigRuleNames: z
          .intersection(
            OrganizationConfigRuleNamesSchema,
            z
              .any()
              .meta({
                description:
                  'The names of organization Config rules for which you want details. If you do not specify any names, Config returns details for all your organization Config rules.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeOrganizationConfigRulesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

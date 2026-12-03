import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeOrganizationConfigRuleStatusesResponseSchema,
  OrganizationConfigRuleNamesSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeOrganizationConfigRuleStatusesRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeOrganizationConfigRuleStatuses: t.procedure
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
                  'The names of organization Config rules for which you want status details. If you do not specify any names, Config returns details for all your organization Config rules.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeOrganizationConfigRuleStatusesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GetOrganizationConfigRuleDetailedStatusResponseSchema,
  OrganizationConfigRuleNameSchema,
  StatusDetailFiltersSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetOrganizationConfigRuleDetailedStatusRouter = t.router({
  postXAmzTargetStarlingDoveServiceGetOrganizationConfigRuleDetailedStatus: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        OrganizationConfigRuleName: z.intersection(
          OrganizationConfigRuleNameSchema,
          z
            .any()
            .meta({
              description:
                'The name of your organization Config rule for which you want status details for member accounts.',
            }),
        ),
        Filters: z
          .intersection(
            StatusDetailFiltersSchema,
            z.any().meta({ description: 'A <code>StatusDetailFilters</code> object.' }),
          )
          .exactOptional(),
      }),
    )
    .output(GetOrganizationConfigRuleDetailedStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GetOrganizationConfigRuleDetailedStatusResponseSchema,
  OrganizationConfigRuleNameSchema,
  StatusDetailFiltersSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceGetOrganizationConfigRuleDetailedStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.GetOrganizationConfigRuleDetailedStatus',
    description:
      'Returns detailed status for each member account within an organization for a given organization Config rule.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

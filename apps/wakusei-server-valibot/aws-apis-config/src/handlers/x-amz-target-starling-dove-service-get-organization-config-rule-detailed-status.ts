import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

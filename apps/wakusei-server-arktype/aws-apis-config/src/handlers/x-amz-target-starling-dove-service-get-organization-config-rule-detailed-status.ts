import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'Limit?': type('string'),
      'NextToken?': type('string'),
      OrganizationConfigRuleName: type(OrganizationConfigRuleNameSchema).and(
        type('unknown').describe(
          'The name of your organization Config rule for which you want status details for member accounts.',
        ),
      ),
      'Filters?': type(StatusDetailFiltersSchema).and(
        type('unknown').describe('A <code>StatusDetailFilters</code> object.'),
      ),
    }),
  )
  .output(GetOrganizationConfigRuleDetailedStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

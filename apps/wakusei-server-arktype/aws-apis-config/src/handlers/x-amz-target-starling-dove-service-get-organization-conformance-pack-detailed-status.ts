import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  GetOrganizationConformancePackDetailedStatusResponseSchema,
  OrganizationConformancePackNameSchema,
  OrganizationResourceDetailedStatusFiltersSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceGetOrganizationConformancePackDetailedStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.GetOrganizationConformancePackDetailedStatus',
    description:
      'Returns detailed status for each member account within an organization for a given organization conformance pack.',
    successDescription: 'Success',
  })
  .input(
    type({
      'Limit?': type('string'),
      'NextToken?': type('string'),
      OrganizationConformancePackName: type(OrganizationConformancePackNameSchema).and(
        type('unknown').describe(
          'The name of organization conformance pack for which you want status details for member accounts.',
        ),
      ),
      'Filters?': type(OrganizationResourceDetailedStatusFiltersSchema).and(
        type('unknown').describe(
          'An <code>OrganizationResourceDetailedStatusFilters</code> object.',
        ),
      ),
    }),
  )
  .output(GetOrganizationConformancePackDetailedStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

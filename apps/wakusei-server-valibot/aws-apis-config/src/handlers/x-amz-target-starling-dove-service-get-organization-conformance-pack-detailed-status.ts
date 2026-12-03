import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Limit: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      OrganizationConformancePackName: v.intersect([
        OrganizationConformancePackNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of organization conformance pack for which you want status details for member accounts.',
          ),
        ),
      ]),
      Filters: v.optional(
        v.intersect([
          OrganizationResourceDetailedStatusFiltersSchema,
          v.pipe(
            v.any(),
            v.description('An <code>OrganizationResourceDetailedStatusFilters</code> object.'),
          ),
        ]),
      ),
    }),
  )
  .output(GetOrganizationConformancePackDetailedStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

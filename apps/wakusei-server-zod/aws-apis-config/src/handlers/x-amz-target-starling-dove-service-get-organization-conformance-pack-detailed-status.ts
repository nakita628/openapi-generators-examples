import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      Limit: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      OrganizationConformancePackName: z.intersection(
        OrganizationConformancePackNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of organization conformance pack for which you want status details for member accounts.',
          }),
      ),
      Filters: z
        .intersection(
          OrganizationResourceDetailedStatusFiltersSchema,
          z
            .any()
            .meta({
              description: 'An <code>OrganizationResourceDetailedStatusFilters</code> object.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(GetOrganizationConformancePackDetailedStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

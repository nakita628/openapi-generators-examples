import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeOrganizationConformancePackStatusesResponseSchema,
  OrganizationConformancePackNamesSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceDescribeOrganizationConformancePackStatuses = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DescribeOrganizationConformancePackStatuses',
    description:
      '<p>Provides organization conformance pack deployment status for an organization. </p> <note> <p>The status is not considered successful until organization conformance pack is successfully deployed in all the member accounts with an exception of excluded accounts.</p> <p>When you specify the limit and the next token, you receive a paginated response. Limit and next token are not applicable if you specify organization conformance pack names. They are only applicable, when you request all the organization conformance packs.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Limit: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      OrganizationConformancePackNames: z
        .intersection(
          OrganizationConformancePackNamesSchema,
          z
            .any()
            .meta({
              description:
                'The names of organization conformance packs for which you want status details. If you do not specify any names, Config returns details for all your organization conformance packs. ',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeOrganizationConformancePackStatusesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

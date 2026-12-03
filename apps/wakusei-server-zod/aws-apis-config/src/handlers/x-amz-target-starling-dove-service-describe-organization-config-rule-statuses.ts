import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeOrganizationConfigRuleStatusesResponseSchema,
  OrganizationConfigRuleNamesSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceDescribeOrganizationConfigRuleStatuses = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DescribeOrganizationConfigRuleStatuses',
    description:
      '<p>Provides organization Config rule deployment status for an organization.</p> <note> <p>The status is not considered successful until organization Config rule is successfully deployed in all the member accounts with an exception of excluded accounts.</p> <p>When you specify the limit and the next token, you receive a paginated response. Limit and next token are not applicable if you specify organization Config rule names. It is only applicable, when you request all the organization Config rules.</p> </note>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Limit: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      OrganizationConfigRuleNames: v.optional(
        v.intersect([
          OrganizationConfigRuleNamesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The names of organization Config rules for which you want status details. If you do not specify any names, Config returns details for all your organization Config rules.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeOrganizationConfigRuleStatusesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

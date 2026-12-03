import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeOrganizationConfigRulesResponseSchema,
  OrganizationConfigRuleNamesSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceDescribeOrganizationConfigRules = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DescribeOrganizationConfigRules',
    description:
      "<p>Returns a list of organization Config rules. </p> <note> <p>When you specify the limit and the next token, you receive a paginated response.</p> <p>Limit and next token are not applicable if you specify organization Config rule names. It is only applicable, when you request all the organization Config rules.</p> <p> <i>For accounts within an organzation</i> </p> <p>If you deploy an organizational rule or conformance pack in an organization administrator account, and then establish a delegated administrator and deploy an organizational rule or conformance pack in the delegated administrator account, you won't be able to see the organizational rule or conformance pack in the organization administrator account from the delegated administrator account or see the organizational rule or conformance pack in the delegated administrator account from organization administrator account. The <code>DescribeOrganizationConfigRules</code> and <code>DescribeOrganizationConformancePacks</code> APIs can only see and interact with the organization-related resource that were deployed from within the account calling those APIs.</p> </note>",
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
                'The names of organization Config rules for which you want details. If you do not specify any names, Config returns details for all your organization Config rules.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeOrganizationConfigRulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

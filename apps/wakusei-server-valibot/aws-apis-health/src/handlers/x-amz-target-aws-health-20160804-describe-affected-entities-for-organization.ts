import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DescribeAffectedEntitiesForOrganizationResponseSchema,
  LocaleSchema,
  OrganizationEntityFiltersListSchema,
} from '../components'

export const postXAmzTargetAWSHealth20160804DescribeAffectedEntitiesForOrganization = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntitiesForOrganization',
    description:
      '<p>Returns a list of entities that have been affected by one or more events for one or more accounts in your organization in Organizations, based on the filter criteria. Entities can refer to individual customer resources, groups of customer resources, or any other construct, depending on the Amazon Web Services service.</p> <p>At least one event Amazon Resource Name (ARN) and account ID are required.</p> <p>Before you can call this operation, you must first enable Health to work with Organizations. To do this, call the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_EnableHealthServiceAccessForOrganization.html">EnableHealthServiceAccessForOrganization</a> operation from your organization\'s management account.</p> <note> <ul> <li> <p>This API operation uses pagination. Specify the <code>nextToken</code> parameter in the next request to return more results.</p> </li> <li> <p>This operation doesn\'t support resource-level permissions. You can\'t use this operation to allow or deny access to specific Health events. For more information, see <a href="https://docs.aws.amazon.com/health/latest/ug/security_iam_id-based-policy-examples.html#resource-action-based-conditions">Resource- and action-based conditions</a> in the <i>Health User Guide</i>.</p> </li> </ul> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      organizationEntityFilters: v.intersect([
        OrganizationEntityFiltersListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A JSON set of elements including the <code>awsAccountId</code> and the <code>eventArn</code>.',
          ),
        ),
      ]),
      locale: v.optional(
        v.intersect([
          LocaleSchema,
          v.pipe(
            v.any(),
            v.description(
              'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeAffectedEntitiesForOrganizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

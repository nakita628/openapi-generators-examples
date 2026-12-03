import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeEventsForOrganizationResponseSchema,
  LocaleSchema,
  OrganizationEventFilterSchema,
} from '../components'

export const postXAmzTargetAWSHealth20160804DescribeEventsForOrganization = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHealth_20160804.DescribeEventsForOrganization',
    description:
      '<p>Returns information about events across your organization in Organizations. You can use the<code>filters</code> parameter to specify the events that you want to return. Events are returned in a summary form and don\'t include the affected accounts, detailed description, any additional metadata that depends on the event type, or any affected resources. To retrieve that information, use the following operations:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeAffectedAccountsForOrganization.html">DescribeAffectedAccountsForOrganization</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventDetailsForOrganization.html">DescribeEventDetailsForOrganization</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeAffectedEntitiesForOrganization.html">DescribeAffectedEntitiesForOrganization</a> </p> </li> </ul> <p>If you don\'t specify a <code>filter</code>, the <code>DescribeEventsForOrganizations</code> returns all events across your organization. Results are sorted by <code>lastModifiedTime</code>, starting with the most recent event. </p> <p>For more information about the different types of Health events, see <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_Event.html">Event</a>.</p> <p>Before you can call this operation, you must first enable Health to work with Organizations. To do this, call the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_EnableHealthServiceAccessForOrganization.html">EnableHealthServiceAccessForOrganization</a> operation from your organization\'s management account.</p> <note> <p>This API operation uses pagination. Specify the <code>nextToken</code> parameter in the next request to return more results.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      filter: z
        .intersection(
          OrganizationEventFilterSchema,
          z.any().meta({ description: 'Values to narrow the results returned.' }),
        )
        .exactOptional(),
      locale: z
        .intersection(
          LocaleSchema,
          z
            .any()
            .meta({
              description:
                'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeEventsForOrganizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

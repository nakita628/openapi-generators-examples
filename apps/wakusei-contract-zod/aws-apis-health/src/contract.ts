import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  DescribeAffectedAccountsForOrganizationResponseSchema,
  DescribeAffectedEntitiesForOrganizationResponseSchema,
  DescribeAffectedEntitiesResponseSchema,
  DescribeEntityAggregatesRequestSchema,
  DescribeEntityAggregatesResponseSchema,
  DescribeEventAggregatesResponseSchema,
  DescribeEventDetailsForOrganizationRequestSchema,
  DescribeEventDetailsForOrganizationResponseSchema,
  DescribeEventDetailsRequestSchema,
  DescribeEventDetailsResponseSchema,
  DescribeEventTypesResponseSchema,
  DescribeEventsForOrganizationResponseSchema,
  DescribeEventsResponseSchema,
  DescribeHealthServiceStatusForOrganizationResponseSchema,
  EntityFilterSchema,
  EventAggregateFieldSchema,
  EventArnSchema,
  EventFilterSchema,
  EventTypeFilterSchema,
  LocaleSchema,
  OrganizationEntityFiltersListSchema,
  OrganizationEventFilterSchema,
} from './components'

export const contract = {
  postXAmzTargetAWSHealth20160804DescribeAffectedAccountsForOrganization: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHealth_20160804.DescribeAffectedAccountsForOrganization',
      description:
        '<p>Returns a list of accounts in the organization from Organizations that are affected by the provided event. For more information about the different types of Health events, see <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_Event.html">Event</a>. </p> <p>Before you can call this operation, you must first enable Health to work with Organizations. To do this, call the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_EnableHealthServiceAccessForOrganization.html">EnableHealthServiceAccessForOrganization</a> operation from your organization\'s management account.</p> <note> <p>This API operation uses pagination. Specify the <code>nextToken</code> parameter in the next request to return more results.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        eventArn: z.intersection(
          EventArnSchema,
          z
            .any()
            .meta({
              description:
                '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
            }),
        ),
      }),
    )
    .output(DescribeAffectedAccountsForOrganizationResponseSchema),
  postXAmzTargetAWSHealth20160804DescribeAffectedEntities: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntities',
      description:
        '<p>Returns a list of entities that have been affected by the specified events, based on the specified filter criteria. Entities can refer to individual customer resources, groups of customer resources, or any other construct, depending on the Amazon Web Services service. Events that have impact beyond that of the affected entities, or where the extent of impact is unknown, include at least one entity indicating this.</p> <p>At least one event ARN is required.</p> <note> <ul> <li> <p>This API operation uses pagination. Specify the <code>nextToken</code> parameter in the next request to return more results.</p> </li> <li> <p>This operation supports resource-level permissions. You can use this operation to allow or deny access to specific Health events. For more information, see <a href="https://docs.aws.amazon.com/health/latest/ug/security_iam_id-based-policy-examples.html#resource-action-based-conditions">Resource- and action-based conditions</a> in the <i>Health User Guide</i>.</p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filter: z.intersection(
          EntityFilterSchema,
          z
            .any()
            .meta({
              description:
                'Values to narrow the results returned. At least one event ARN is required.',
            }),
        ),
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
    .output(DescribeAffectedEntitiesResponseSchema),
  postXAmzTargetAWSHealth20160804DescribeAffectedEntitiesForOrganization: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntitiesForOrganization',
      description:
        '<p>Returns a list of entities that have been affected by one or more events for one or more accounts in your organization in Organizations, based on the filter criteria. Entities can refer to individual customer resources, groups of customer resources, or any other construct, depending on the Amazon Web Services service.</p> <p>At least one event Amazon Resource Name (ARN) and account ID are required.</p> <p>Before you can call this operation, you must first enable Health to work with Organizations. To do this, call the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_EnableHealthServiceAccessForOrganization.html">EnableHealthServiceAccessForOrganization</a> operation from your organization\'s management account.</p> <note> <ul> <li> <p>This API operation uses pagination. Specify the <code>nextToken</code> parameter in the next request to return more results.</p> </li> <li> <p>This operation doesn\'t support resource-level permissions. You can\'t use this operation to allow or deny access to specific Health events. For more information, see <a href="https://docs.aws.amazon.com/health/latest/ug/security_iam_id-based-policy-examples.html#resource-action-based-conditions">Resource- and action-based conditions</a> in the <i>Health User Guide</i>.</p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        organizationEntityFilters: z.intersection(
          OrganizationEntityFiltersListSchema,
          z
            .any()
            .meta({
              description:
                'A JSON set of elements including the <code>awsAccountId</code> and the <code>eventArn</code>.',
            }),
        ),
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
    .output(DescribeAffectedEntitiesForOrganizationResponseSchema),
  postXAmzTargetAWSHealth20160804DescribeEntityAggregates: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHealth_20160804.DescribeEntityAggregates',
      description:
        'Returns the number of entities that are affected by each of the specified events.',
      successDescription: 'Success',
    })
    .input(DescribeEntityAggregatesRequestSchema)
    .output(DescribeEntityAggregatesResponseSchema),
  postXAmzTargetAWSHealth20160804DescribeEventAggregates: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHealth_20160804.DescribeEventAggregates',
      description:
        '<p>Returns the number of events of each event type (issue, scheduled change, and account notification). If no filter is specified, the counts of all events in each category are returned.</p> <note> <p>This API operation uses pagination. Specify the <code>nextToken</code> parameter in the next request to return more results.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filter: z
          .intersection(
            EventFilterSchema,
            z.any().meta({ description: 'Values to narrow the results returned.' }),
          )
          .exactOptional(),
        aggregateField: z.intersection(
          EventAggregateFieldSchema,
          z
            .any()
            .meta({
              description: 'The only currently supported value is <code>eventTypeCategory</code>.',
            }),
        ),
      }),
    )
    .output(DescribeEventAggregatesResponseSchema),
  postXAmzTargetAWSHealth20160804DescribeEventDetails: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHealth_20160804.DescribeEventDetails',
      description:
        '<p>Returns detailed information about one or more specified events. Information includes standard event data (Amazon Web Services Region, service, and so on, as returned by <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEvents.html">DescribeEvents</a>), a detailed event description, and possible additional metadata that depends upon the nature of the event. Affected entities are not included. To retrieve the entities, use the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeAffectedEntities.html">DescribeAffectedEntities</a> operation.</p> <p>If a specified event can\'t be retrieved, an error message is returned for that event.</p> <note> <p>This operation supports resource-level permissions. You can use this operation to allow or deny access to specific Health events. For more information, see <a href="https://docs.aws.amazon.com/health/latest/ug/security_iam_id-based-policy-examples.html#resource-action-based-conditions">Resource- and action-based conditions</a> in the <i>Health User Guide</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(DescribeEventDetailsRequestSchema)
    .output(DescribeEventDetailsResponseSchema),
  postXAmzTargetAWSHealth20160804DescribeEventDetailsForOrganization: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHealth_20160804.DescribeEventDetailsForOrganization',
      description:
        '<p>Returns detailed information about one or more specified events for one or more Amazon Web Services accounts in your organization. This information includes standard event data (such as the Amazon Web Services Region and service), an event description, and (depending on the event) possible metadata. This operation doesn\'t return affected entities, such as the resources related to the event. To return affected entities, use the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeAffectedEntitiesForOrganization.html">DescribeAffectedEntitiesForOrganization</a> operation.</p> <note> <p>Before you can call this operation, you must first enable Health to work with Organizations. To do this, call the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_EnableHealthServiceAccessForOrganization.html">EnableHealthServiceAccessForOrganization</a> operation from your organization\'s management account.</p> </note> <p>When you call the <code>DescribeEventDetailsForOrganization</code> operation, specify the <code>organizationEventDetailFilters</code> object in the request. Depending on the Health event type, note the following differences:</p> <ul> <li> <p>To return event details for a public event, you must specify a null value for the <code>awsAccountId</code> parameter. If you specify an account ID for a public event, Health returns an error message because public events aren\'t specific to an account.</p> </li> <li> <p>To return event details for an event that is specific to an account in your organization, you must specify the <code>awsAccountId</code> parameter in the request. If you don\'t specify an account ID, Health returns an error message because the event is specific to an account in your organization. </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_Event.html">Event</a>.</p> <note> <p>This operation doesn\'t support resource-level permissions. You can\'t use this operation to allow or deny access to specific Health events. For more information, see <a href="https://docs.aws.amazon.com/health/latest/ug/security_iam_id-based-policy-examples.html#resource-action-based-conditions">Resource- and action-based conditions</a> in the <i>Health User Guide</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(DescribeEventDetailsForOrganizationRequestSchema)
    .output(DescribeEventDetailsForOrganizationResponseSchema),
  postXAmzTargetAWSHealth20160804DescribeEventTypes: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHealth_20160804.DescribeEventTypes',
      description:
        '<p>Returns the event types that meet the specified filter criteria. You can use this API operation to find information about the Health event, such as the category, Amazon Web Services service, and event code. The metadata for each event appears in the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_EventType.html">EventType</a> object. </p> <p>If you don\'t specify a filter criteria, the API operation returns all event types, in no particular order. </p> <note> <p>This API operation uses pagination. Specify the <code>nextToken</code> parameter in the next request to return more results.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filter: z
          .intersection(
            EventTypeFilterSchema,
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
    .output(DescribeEventTypesResponseSchema),
  postXAmzTargetAWSHealth20160804DescribeEvents: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHealth_20160804.DescribeEvents',
      description:
        '<p> Returns information about events that meet the specified filter criteria. Events are returned in a summary form and do not include the detailed description, any additional metadata that depends on the event type, or any affected resources. To retrieve that information, use the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventDetails.html">DescribeEventDetails</a> and <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeAffectedEntities.html">DescribeAffectedEntities</a> operations.</p> <p>If no filter criteria are specified, all events are returned. Results are sorted by <code>lastModifiedTime</code>, starting with the most recent event.</p> <note> <ul> <li> <p>When you call the <code>DescribeEvents</code> operation and specify an entity for the <code>entityValues</code> parameter, Health might return public events that aren\'t specific to that resource. For example, if you call <code>DescribeEvents</code> and specify an ID for an Amazon Elastic Compute Cloud (Amazon EC2) instance, Health might return events that aren\'t specific to that resource or service. To get events that are specific to a service, use the <code>services</code> parameter in the <code>filter</code> object. For more information, see <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_Event.html">Event</a>.</p> </li> <li> <p>This API operation uses pagination. Specify the <code>nextToken</code> parameter in the next request to return more results.</p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filter: z
          .intersection(
            EventFilterSchema,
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
    .output(DescribeEventsResponseSchema),
  postXAmzTargetAWSHealth20160804DescribeEventsForOrganization: oc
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
    .output(DescribeEventsForOrganizationResponseSchema),
  postXAmzTargetAWSHealth20160804DescribeHealthServiceStatusForOrganization: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSHealth_20160804.DescribeHealthServiceStatusForOrganization',
      description:
        "This operation provides status information on enabling or disabling Health to work with your organization. To call this operation, you must sign in as an IAM user, assume an IAM role, or sign in as the root user (not recommended) in the organization's management account.",
      successDescription: 'Success',
    })
    .output(DescribeHealthServiceStatusForOrganizationResponseSchema),
  postXAmzTargetAWSHealth20160804DisableHealthServiceAccessForOrganization: oc.route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHealth_20160804.DisableHealthServiceAccessForOrganization',
    description:
      '<p>Disables Health from working with Organizations. To call this operation, you must sign in as an Identity and Access Management (IAM) user, assume an IAM role, or sign in as the root user (not recommended) in the organization\'s management account. For more information, see <a href="https://docs.aws.amazon.com/health/latest/ug/aggregate-events.html">Aggregating Health events</a> in the <i>Health User Guide</i>.</p> <p>This operation doesn\'t remove the service-linked role from the management account in your organization. You must use the IAM console, API, or Command Line Interface (CLI) to remove the service-linked role. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/using-service-linked-roles.html#delete-service-linked-role">Deleting a Service-Linked Role</a> in the <i>IAM User Guide</i>.</p> <note> <p>You can also disable the organizational feature by using the Organizations <a href="https://docs.aws.amazon.com/organizations/latest/APIReference/API_DisableAWSServiceAccess.html">DisableAWSServiceAccess</a> API operation. After you call this operation, Health stops aggregating events for all other Amazon Web Services accounts in your organization. If you call the Health API operations for organizational view, Health returns an error. Health continues to aggregate health events for your Amazon Web Services account.</p> </note>',
    successDescription: 'Success',
  }),
  postXAmzTargetAWSHealth20160804EnableHealthServiceAccessForOrganization: oc.route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHealth_20160804.EnableHealthServiceAccessForOrganization',
    description:
      '<p>Enables Health to work with Organizations. You can use the organizational view feature to aggregate events from all Amazon Web Services accounts in your organization in a centralized location. </p> <p>This operation also creates a service-linked role for the management account in the organization. </p> <note> <p>To call this operation, you must meet the following requirements:</p> <ul> <li> <p>You must have a Business, Enterprise On-Ramp, or Enterprise Support plan from <a href="http://aws.amazon.com/premiumsupport/">Amazon Web Services Support</a> to use the Health API. If you call the Health API from an Amazon Web Services account that doesn\'t have a Business, Enterprise On-Ramp, or Enterprise Support plan, you receive a <code>SubscriptionRequiredException</code> error.</p> </li> <li> <p>You must have permission to call this operation from the organization\'s management account. For example IAM policies, see <a href="https://docs.aws.amazon.com/health/latest/ug/security_iam_id-based-policy-examples.html">Health identity-based policy examples</a>.</p> </li> </ul> </note> <p>If you don\'t have the required support plan, you can instead use the Health console to enable the organizational view feature. For more information, see <a href="https://docs.aws.amazon.com/health/latest/ug/aggregate-events.html">Aggregating Health events</a> in the <i>Health User Guide</i>.</p>',
    successDescription: 'Success',
  }),
}

import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  ActionSchema,
  ArnSchema,
  ChatbotSnsConfigurationSetSchema,
  CreateReplicationSetOutputSchema,
  CreateResponsePlanOutputSchema,
  CreateTimelineEventOutputSchema,
  DedupeStringSchema,
  DeleteIncidentRecordOutputSchema,
  DeleteReplicationSetOutputSchema,
  DeleteResourcePolicyOutputSchema,
  DeleteResponsePlanOutputSchema,
  DeleteTimelineEventOutputSchema,
  EmptyChatChannelSchema,
  EventReferenceSchema,
  FilterSchema,
  GetIncidentRecordOutputSchema,
  GetReplicationSetOutputSchema,
  GetResourcePoliciesOutputSchema,
  GetResponsePlanOutputSchema,
  GetTimelineEventOutputSchema,
  ImpactSchema,
  IncidentSourceSchema,
  IncidentSummarySchema,
  IncidentTitleSchema,
  IntegrationSchema,
  ItemIdentifierSchema,
  ListIncidentRecordsOutputSchema,
  ListRelatedItemsOutputSchema,
  ListReplicationSetsOutputSchema,
  ListResponsePlansOutputSchema,
  ListTagsForResourceResponseSchema,
  ListTimelineEventsOutputSchema,
  NotificationTargetItemSchema,
  NotificationTargetSetSchema,
  PutResourcePolicyOutputSchema,
  RawDataSchema,
  RegionMapInputValueSchema,
  RelatedItemSchema,
  SsmContactsArnSchema,
  StartIncidentOutputSchema,
  TagKeySchema,
  TagMapSchema,
  TagResourceResponseSchema,
  TagValueSchema,
  TimestampSchema,
  UntagResourceResponseSchema,
  UpdateDeletionProtectionOutputSchema,
  UpdateIncidentRecordOutputSchema,
  UpdateRelatedItemsOutputSchema,
  UpdateReplicationSetActionSchema,
  UpdateReplicationSetOutputSchema,
  UpdateResponsePlanOutputSchema,
  UpdateTimelineEventOutputSchema,
} from './components'

export const contract = {
  postCreateReplicationSet: oc
    .route({
      method: 'POST',
      path: '/createReplicationSet',
      description:
        'A replication set replicates and encrypts your data to the provided Regions with the provided KMS key. ',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        'clientToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'A token that ensures that the operation is called only once with the specified details.',
          ),
        regions: type({ '[string]': RegionMapInputValueSchema }).describe(
          'The Regions that Incident Manager replicates your data to. You can have up to three Regions in your replication set.',
        ),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'A list of tags to add to the replication set.',
        ),
      }),
    )
    .output(CreateReplicationSetOutputSchema),
  postCreateResponsePlan: oc
    .route({
      method: 'POST',
      path: '/createResponsePlan',
      description:
        'Creates a response plan that automates the initial response to incidents. A response plan engages contacts, starts chat channel collaboration, and initiates runbooks at the beginning of an incident.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        'actions?': type(type(ActionSchema).array())
          .and(type('0 <= unknown[] <= 1'))
          .describe('The actions that the response plan starts at the beginning of an incident.'),
        'chatChannel?': type({
          'chatbotSns?': type(ChatbotSnsConfigurationSetSchema).and(
            type('unknown').describe(
              'The Amazon SNS targets that Chatbot uses to notify the chat channel of updates to an incident. You can also make updates to the incident through the chat channel by using the Amazon SNS topics. ',
            ),
          ),
          'empty?': type(EmptyChatChannelSchema).and(
            type('unknown').describe(
              'Used to remove the chat channel from an incident record or response plan.',
            ),
          ),
        }).describe('The Chatbot chat channel used for collaboration during an incident.'),
        'clientToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'A token ensuring that the operation is called only once with the specified details.',
          ),
        'displayName?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('The long format of the response plan name. This field can contain spaces.'),
        'engagements?': type(type(SsmContactsArnSchema).array())
          .and(type('0 <= unknown[] <= 5'))
          .describe(
            'The Amazon Resource Name (ARN) for the contacts and escalation plans that the response plan engages during an incident.',
          ),
        incidentTemplate: type({
          'dedupeString?': type(DedupeStringSchema).and(
            type('unknown').describe(
              'Used to stop Incident Manager from creating multiple incident records for the same incident. ',
            ),
          ),
          'impact?': type(ImpactSchema).and(
            type('unknown').describe(
              'The impact of the incident on your customers and applications. ',
            ),
          ),
          'incidentTags?': type(TagMapSchema).and(
            type('unknown').describe(
              'Tags to assign to the template. When the <code>StartIncident</code> API action is called, Incident Manager assigns the tags specified in the template to the incident.',
            ),
          ),
          'notificationTargets?': type(NotificationTargetSetSchema).and(
            type('unknown').describe(
              'The Amazon SNS targets that are notified when updates are made to an incident.',
            ),
          ),
          'summary?': type(IncidentSummarySchema).and(
            type('unknown').describe(
              "The summary of the incident. The summary is a brief synopsis of what occurred, what's currently happening, and context.",
            ),
          ),
          'title?': type(IncidentTitleSchema).and(
            type('unknown').describe('The title of the incident. '),
          ),
        }).describe(
          'Basic details used in creating a response plan. The response plan is then used to create an incident record.',
        ),
        'integrations?': type(type(IntegrationSchema).array())
          .and(type('0 <= unknown[] <= 1'))
          .describe('Information about third-party services integrated into the response plan.'),
        name: type('string')
          .and(/^[a-zA-Z0-9-_]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe("The short format name of the response plan. Can't include spaces."),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'A list of tags that you are adding to the response plan.',
        ),
      }),
    )
    .output(CreateResponsePlanOutputSchema),
  postCreateTimelineEvent: oc
    .route({
      method: 'POST',
      path: '/createTimelineEvent',
      description:
        'Creates a custom timeline event on the incident details page of an incident record. Incident Manager automatically creates timeline events that mark key moments during an incident. You can create custom timeline events to mark important events that Incident Manager can detect automatically.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        'clientToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'A token that ensures that a client calls the action only once with the specified details.',
          ),
        eventData: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) => [...data].length <= 12000 || ctx.mustBe('at most 12000 characters'),
          )
          .describe('A short description of the event.'),
        'eventReferences?': type(type(EventReferenceSchema).array())
          .and(type('0 <= unknown[] <= 10'))
          .describe(
            "Adds one or more references to the <code>TimelineEvent</code>. A reference is an Amazon Web Services resource involved or associated with the incident. To specify a reference, enter its Amazon Resource Name (ARN). You can also specify a related item associated with a resource. For example, to specify an Amazon DynamoDB (DynamoDB) table as a resource, use the table's ARN. You can also specify an Amazon CloudWatch metric associated with the DynamoDB table as a related item.",
          ),
        eventTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The time that the event occurred.'),
        eventType: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            'The type of event. You can create timeline events of type <code>Custom Event</code>.',
          ),
        incidentRecordArn: type('string')
          .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the incident record that the action adds the incident to.',
          ),
      }),
    )
    .output(CreateTimelineEventOutputSchema),
  postDeleteIncidentRecord: oc
    .route({
      method: 'POST',
      path: '/deleteIncidentRecord',
      description: 'Delete an incident record from Incident Manager. ',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        arn: type('string')
          .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('The Amazon Resource Name (ARN) of the incident record you are deleting.'),
      }),
    )
    .output(DeleteIncidentRecordOutputSchema),
  postDeleteReplicationSetArn: oc
    .route({
      method: 'POST',
      path: '/deleteReplicationSet#arn',
      description:
        'Deletes all Regions in your replication set. Deleting the replication set deletes all Incident Manager data.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        arn: type('string')
          .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      }),
    )
    .output(DeleteReplicationSetOutputSchema),
  postDeleteResourcePolicy: oc
    .route({
      method: 'POST',
      path: '/deleteResourcePolicy',
      description:
        'Deletes the resource policy that Resource Access Manager uses to share your Incident Manager resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        policyId: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The ID of the resource policy you're deleting."),
        resourceArn: type('string')
          .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            "The Amazon Resource Name (ARN) of the resource you're deleting the policy from.",
          ),
      }),
    )
    .output(DeleteResourcePolicyOutputSchema),
  postDeleteResponsePlan: oc
    .route({
      method: 'POST',
      path: '/deleteResponsePlan',
      description:
        'Deletes the specified response plan. Deleting a response plan stops all linked CloudWatch alarms and EventBridge events from creating an incident with this response plan.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        arn: type('string')
          .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('The Amazon Resource Name (ARN) of the response plan.'),
      }),
    )
    .output(DeleteResponsePlanOutputSchema),
  postDeleteTimelineEvent: oc
    .route({
      method: 'POST',
      path: '/deleteTimelineEvent',
      description: 'Deletes a timeline event from an incident.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        eventId: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            "The ID of the event to update. You can use <code>ListTimelineEvents</code> to find an event's ID.",
          ),
        incidentRecordArn: type('string')
          .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
          ),
      }),
    )
    .output(DeleteTimelineEventOutputSchema),
  getGetIncidentRecordArn: oc
    .route({
      method: 'GET',
      path: '/getIncidentRecord#arn',
      description: 'Returns the details for the specified incident record.',
      successDescription: 'Success',
    })
    .input(
      type({
        arn: type('string')
          .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      }),
    )
    .output(GetIncidentRecordOutputSchema),
  getGetReplicationSetArn: oc
    .route({
      method: 'GET',
      path: '/getReplicationSet#arn',
      description: 'Retrieve your Incident Manager replication set.',
      successDescription: 'Success',
    })
    .input(
      type({
        arn: type('string')
          .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      }),
    )
    .output(GetReplicationSetOutputSchema),
  postGetResourcePoliciesResourceArn: oc
    .route({
      method: 'POST',
      path: '/getResourcePolicies#resourceArn',
      description: 'Retrieves the resource policies attached to the specified response plan.',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
        'maxResults?': type('string'),
        'nextToken?': type('string'),
      }),
    )
    .output(GetResourcePoliciesOutputSchema),
  getGetResponsePlanArn: oc
    .route({
      method: 'GET',
      path: '/getResponsePlan#arn',
      description: 'Retrieves the details of the specified response plan.',
      successDescription: 'Success',
    })
    .input(
      type({
        arn: type('string')
          .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      }),
    )
    .output(GetResponsePlanOutputSchema),
  getGetTimelineEventEventIdIncidentRecordArn: oc
    .route({
      method: 'GET',
      path: '/getTimelineEvent#eventId&incidentRecordArn',
      description: 'Retrieves a timeline event based on its ID and incident record.',
      successDescription: 'Success',
    })
    .input(
      type({
        eventId: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        incidentRecordArn: type('string')
          .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      }),
    )
    .output(GetTimelineEventOutputSchema),
  postListIncidentRecords: oc
    .route({
      method: 'POST',
      path: '/listIncidentRecords',
      description:
        'Lists all incident records in your account. Use this command to retrieve the Amazon Resource Name (ARN) of the incident record you want to update. ',
      successDescription: 'Success',
    })
    .input(
      type({
        'maxResults?': type('string'),
        'nextToken?': type('string'),
        'filters?': type(type(FilterSchema).array())
          .and(type('0 <= unknown[] <= 5'))
          .describe(
            "<p>Filters the list of incident records you want to search through. You can filter on the following keys:</p> <ul> <li> <p> <code>creationTime</code> </p> </li> <li> <p> <code>impact</code> </p> </li> <li> <p> <code>status</code> </p> </li> <li> <p> <code>createdBy</code> </p> </li> </ul> <p>Note the following when when you use Filters:</p> <ul> <li> <p>If you don't specify a Filter, the response includes all incident records.</p> </li> <li> <p>If you specify more than one filter in a single request, the response returns incident records that match all filters.</p> </li> <li> <p>If you specify a filter with more than one value, the response returns incident records that match any of the values provided.</p> </li> </ul>",
          ),
      }),
    )
    .output(ListIncidentRecordsOutputSchema),
  postListRelatedItems: oc
    .route({
      method: 'POST',
      path: '/listRelatedItems',
      description: 'List all related items for an incident record.',
      successDescription: 'Success',
    })
    .input(
      type({
        'maxResults?': type('string'),
        'nextToken?': type('string'),
        incidentRecordArn: type('string')
          .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the incident record containing the listed related items.',
          ),
      }),
    )
    .output(ListRelatedItemsOutputSchema),
  postListReplicationSets: oc
    .route({
      method: 'POST',
      path: '/listReplicationSets',
      description: 'Lists details about the replication set configured in your account. ',
      successDescription: 'Success',
    })
    .input(type({ 'maxResults?': type('string'), 'nextToken?': type('string') }))
    .output(ListReplicationSetsOutputSchema),
  postListResponsePlans: oc
    .route({
      method: 'POST',
      path: '/listResponsePlans',
      description: 'Lists all response plans in your account.',
      successDescription: 'Success',
    })
    .input(type({ 'maxResults?': type('string'), 'nextToken?': type('string') }))
    .output(ListResponsePlansOutputSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description: 'Lists the tags that are attached to the specified response plan.',
      successDescription: 'Success',
    })
    .input(type({ resourceArn: type('string') }))
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description: 'Adds a tag to a response plan.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string'),
        tags: type({ '[string]': TagValueSchema }).describe(
          'A list of tags to add to the response plan.',
        ),
      }),
    )
    .output(TagResourceResponseSchema),
  postListTimelineEvents: oc
    .route({
      method: 'POST',
      path: '/listTimelineEvents',
      description: 'Lists timeline events for the specified incident record.',
      successDescription: 'Success',
    })
    .input(
      type({
        'maxResults?': type('string'),
        'nextToken?': type('string'),
        'filters?': type(type(FilterSchema).array())
          .and(type('0 <= unknown[] <= 5'))
          .describe(
            "<p>Filters the timeline events based on the provided conditional values. You can filter timeline events with the following keys:</p> <ul> <li> <p> <code>eventTime</code> </p> </li> <li> <p> <code>eventType</code> </p> </li> </ul> <p>Note the following when deciding how to use Filters:</p> <ul> <li> <p>If you don't specify a Filter, the response includes all timeline events.</p> </li> <li> <p>If you specify more than one filter in a single request, the response returns timeline events that match all filters.</p> </li> <li> <p>If you specify a filter with more than one value, the response returns timeline events that match any of the values provided.</p> </li> </ul>",
          ),
        incidentRecordArn: type('string')
          .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
          ),
        'sortBy?': type("'EVENT_TIME'").describe(
          'Sort timeline events by the specified key value pair.',
        ),
        'sortOrder?': type("'ASCENDING' | 'DESCENDING'").describe(
          'Sorts the order of timeline events by the value specified in the <code>sortBy</code> field.',
        ),
      }),
    )
    .output(ListTimelineEventsOutputSchema),
  postPutResourcePolicy: oc
    .route({
      method: 'POST',
      path: '/putResourcePolicy',
      description:
        'Adds a resource policy to the specified response plan. The resource policy is used to share the response plan using Resource Access Manager (RAM). For more information about cross-account sharing, see <a href="https://docs.aws.amazon.com/incident-manager/latest/userguide/incident-manager-cross-account-cross-region.html">Cross-Region and cross-account incident management</a>.',
      successDescription: 'Success',
    })
    .input(
      type({
        policy: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
          .describe('Details of the resource policy.'),
        resourceArn: type('string')
          .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the response plan to add the resource policy to.',
          ),
      }),
    )
    .output(PutResourcePolicyOutputSchema),
  postStartIncident: oc
    .route({
      method: 'POST',
      path: '/startIncident',
      description:
        'Used to start an incident from CloudWatch alarms, EventBridge events, or manually. ',
      successDescription: 'Success',
    })
    .input(
      type({
        'clientToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'A token ensuring that the operation is called only once with the specified details.',
          ),
        'impact?': type('number.integer >= 1 & number.integer <= 5').describe(
          '<p>Defines the impact to the customers. Providing an impact overwrites the impact provided by a response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>1</code> - Critical impact, this typically relates to full application failure that impacts many to all customers. </p> </li> <li> <p> <code>2</code> - High impact, partial application failure with impact to many customers.</p> </li> <li> <p> <code>3</code> - Medium impact, the application is providing reduced service to customers.</p> </li> <li> <p> <code>4</code> - Low impact, customer might aren\'t impacted by the problem yet.</p> </li> <li> <p> <code>5</code> - No impact, customers aren\'t currently impacted but urgent action is needed to avoid impact.</p> </li> </ul>',
        ),
        'relatedItems?': type(type(RelatedItemSchema).array())
          .and(type('0 <= unknown[] <= 100'))
          .describe(
            'Add related items to the incident for other responders to use. Related items are Amazon Web Services resources, external links, or files uploaded to an Amazon S3 bucket. ',
          ),
        responsePlanArn: type('string')
          .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the response plan that pre-defines summary, chat channels, Amazon SNS topics, runbooks, title, and impact of the incident. ',
          ),
        'title?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe(
            'Provide a title for the incident. Providing a title overwrites the title provided by the response plan. ',
          ),
        'triggerDetails?': type({
          'rawData?': type(RawDataSchema).and(
            type('unknown').describe(
              'Raw data passed from either Amazon EventBridge, Amazon CloudWatch, or Incident Manager when an incident is created.',
            ),
          ),
          'source?': type(IncidentSourceSchema).and(
            type('unknown').describe(
              'Identifies the service that sourced the event. All events sourced from within Amazon Web Services begin with "<code>aws.</code>" Customer-generated events can have any value here, as long as it doesn\'t begin with "<code>aws.</code>" We recommend the use of Java package-name style reverse domain-name strings. ',
            ),
          ),
          'timestamp?': type(TimestampSchema).and(
            type('unknown').describe('The time that the incident was detected.'),
          ),
          'triggerArn?': type(ArnSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) of the source that detected the incident.',
            ),
          ),
        }).describe('Details about what caused the incident to be created in Incident Manager.'),
      }),
    )
    .output(StartIncidentOutputSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceArn}#tagKeys',
      description: 'Removes a tag from a resource.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string'),
        tagKeys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50')),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
  postUpdateDeletionProtection: oc
    .route({
      method: 'POST',
      path: '/updateDeletionProtection',
      description:
        'Update deletion protection to either allow or deny deletion of the final Region in a replication set.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        arn: type('string')
          .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('The Amazon Resource Name (ARN) of the replication set to update.'),
        'clientToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'A token that ensures that the operation is called only once with the specified details.',
          ),
        deletionProtected: type('boolean').describe(
          'Specifies if deletion protection is turned on or off in your account. ',
        ),
      }),
    )
    .output(UpdateDeletionProtectionOutputSchema),
  postUpdateIncidentRecord: oc
    .route({
      method: 'POST',
      path: '/updateIncidentRecord',
      description:
        'Update the details of an incident record. You can use this operation to update an incident record from the defined chat channel. For more information about using actions in chat channels, see <a href="https://docs.aws.amazon.com/incident-manager/latest/userguide/chat.html#chat-interact">Interacting through chat</a>.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        arn: type('string')
          .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('The Amazon Resource Name (ARN) of the incident record you are updating.'),
        'chatChannel?': type({
          'chatbotSns?': type(ChatbotSnsConfigurationSetSchema).and(
            type('unknown').describe(
              'The Amazon SNS targets that Chatbot uses to notify the chat channel of updates to an incident. You can also make updates to the incident through the chat channel by using the Amazon SNS topics. ',
            ),
          ),
          'empty?': type(EmptyChatChannelSchema).and(
            type('unknown').describe(
              'Used to remove the chat channel from an incident record or response plan.',
            ),
          ),
        }).describe('The Chatbot chat channel used for collaboration during an incident.'),
        'clientToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'A token that ensures that a client calls the operation only once with the specified details.',
          ),
        'impact?': type('number.integer >= 1 & number.integer <= 5').describe(
          '<p>Defines the impact of the incident to customers and applications. If you provide an impact for an incident, it overwrites the impact provided by the response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>1</code> - Critical impact, full application failure that impacts many to all customers. </p> </li> <li> <p> <code>2</code> - High impact, partial application failure with impact to many customers.</p> </li> <li> <p> <code>3</code> - Medium impact, the application is providing reduced service to customers.</p> </li> <li> <p> <code>4</code> - Low impact, customer aren\'t impacted by the problem yet.</p> </li> <li> <p> <code>5</code> - No impact, customers aren\'t currently impacted but urgent action is needed to avoid impact.</p> </li> </ul>',
        ),
        'notificationTargets?': type(type(NotificationTargetItemSchema).array())
          .and(type('0 <= unknown[] <= 10'))
          .describe(
            '<p>The Amazon SNS targets that Incident Manager notifies when a client updates an incident.</p> <p>Using multiple SNS topics creates redundancy in the event that a Region is down during the incident.</p>',
          ),
        'status?': type("'OPEN' | 'RESOLVED'").describe(
          'The status of the incident. Possible statuses are <code>Open</code> or <code>Resolved</code>.',
        ),
        'summary?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 8000 || ctx.mustBe('at most 8000 characters'))
          .describe('A longer description of what occurred during the incident.'),
        'title?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('A brief description of the incident.'),
      }),
    )
    .output(UpdateIncidentRecordOutputSchema),
  postUpdateRelatedItems: oc
    .route({
      method: 'POST',
      path: '/updateRelatedItems',
      description: 'Add or remove related items from the related items tab of an incident record.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        'clientToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'A token that ensures that a client calls the operation only once with the specified details.',
          ),
        incidentRecordArn: type('string')
          .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the incident record that contains the related items that you update.',
          ),
        relatedItemsUpdate: type({
          'itemToAdd?': type(RelatedItemSchema).and(
            type('unknown').describe("Details about the related item you're adding."),
          ),
          'itemToRemove?': type(ItemIdentifierSchema).and(
            type('unknown').describe("Details about the related item you're deleting."),
          ),
        }).describe("Details about the related item you're adding."),
      }),
    )
    .output(UpdateRelatedItemsOutputSchema),
  postUpdateReplicationSet: oc
    .route({
      method: 'POST',
      path: '/updateReplicationSet',
      description: 'Add or delete Regions from your replication set.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        actions: type(type(UpdateReplicationSetActionSchema).array())
          .and(type('unknown[] == 1'))
          .describe('An action to add or delete a Region.'),
        arn: type('string')
          .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe("The Amazon Resource Name (ARN) of the replication set you're updating."),
        'clientToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'A token that ensures that the operation is called only once with the specified details.',
          ),
      }),
    )
    .output(UpdateReplicationSetOutputSchema),
  postUpdateResponsePlan: oc
    .route({
      method: 'POST',
      path: '/updateResponsePlan',
      description: 'Updates the specified response plan.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        'actions?': type(type(ActionSchema).array())
          .and(type('0 <= unknown[] <= 1'))
          .describe('The actions that this response plan takes at the beginning of an incident.'),
        arn: type('string')
          .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('The Amazon Resource Name (ARN) of the response plan.'),
        'chatChannel?': type({
          'chatbotSns?': type(ChatbotSnsConfigurationSetSchema).and(
            type('unknown').describe(
              'The Amazon SNS targets that Chatbot uses to notify the chat channel of updates to an incident. You can also make updates to the incident through the chat channel by using the Amazon SNS topics. ',
            ),
          ),
          'empty?': type(EmptyChatChannelSchema).and(
            type('unknown').describe(
              'Used to remove the chat channel from an incident record or response plan.',
            ),
          ),
        }).describe('The Chatbot chat channel used for collaboration during an incident.'),
        'clientToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'A token ensuring that the operation is called only once with the specified details.',
          ),
        'displayName?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe(
            "The long format name of the response plan. The display name can't contain spaces.",
          ),
        'engagements?': type(type(SsmContactsArnSchema).array())
          .and(type('0 <= unknown[] <= 5'))
          .describe(
            'The Amazon Resource Name (ARN) for the contacts and escalation plans that the response plan engages during an incident.',
          ),
        'incidentTemplateDedupeString?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'The string Incident Manager uses to prevent duplicate incidents from being created by the same incident in the same account.',
          ),
        'incidentTemplateImpact?': type('number.integer >= 1 & number.integer <= 5').describe(
          '<p>Defines the impact to the customers. Providing an impact overwrites the impact provided by a response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>5</code> - Severe impact</p> </li> <li> <p> <code>4</code> - High impact</p> </li> <li> <p> <code>3</code> - Medium impact</p> </li> <li> <p> <code>2</code> - Low impact</p> </li> <li> <p> <code>1</code> - No impact</p> </li> </ul>',
        ),
        'incidentTemplateNotificationTargets?': type(type(NotificationTargetItemSchema).array())
          .and(type('0 <= unknown[] <= 10'))
          .describe(
            'The Amazon SNS targets that are notified when updates are made to an incident.',
          ),
        'incidentTemplateSummary?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 8000 || ctx.mustBe('at most 8000 characters'))
          .describe(
            "A brief summary of the incident. This typically contains what has happened, what's currently happening, and next steps.",
          ),
        'incidentTemplateTags?': type({ '[string]': TagValueSchema }).describe(
          'Tags to assign to the template. When the <code>StartIncident</code> API action is called, Incident Manager assigns the tags specified in the template to the incident. To call this action, you must also have permission to call the <code>TagResource</code> API action for the incident record resource.',
        ),
        'incidentTemplateTitle?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe("The short format name of the incident. The title can't contain spaces."),
        'integrations?': type(type(IntegrationSchema).array())
          .and(type('0 <= unknown[] <= 1'))
          .describe('Information about third-party services integrated into the response plan.'),
      }),
    )
    .output(UpdateResponsePlanOutputSchema),
  postUpdateTimelineEvent: oc
    .route({
      method: 'POST',
      path: '/updateTimelineEvent',
      description:
        'Updates a timeline event. You can update events of type <code>Custom Event</code>.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        'clientToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'A token that ensures that a client calls the operation only once with the specified details.',
          ),
        'eventData?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) => [...data].length <= 12000 || ctx.mustBe('at most 12000 characters'),
          )
          .describe('A short description of the event.'),
        eventId: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            "The ID of the event to update. You can use <code>ListTimelineEvents</code> to find an event's ID.",
          ),
        'eventReferences?': type(type(EventReferenceSchema).array())
          .and(type('0 <= unknown[] <= 10'))
          .describe(
            "<p>Updates all existing references in a <code>TimelineEvent</code>. A reference is an Amazon Web Services resource involved or associated with the incident. To specify a reference, enter its Amazon Resource Name (ARN). You can also specify a related item associated with that resource. For example, to specify an Amazon DynamoDB (DynamoDB) table as a resource, use its ARN. You can also specify an Amazon CloudWatch metric associated with the DynamoDB table as a related item.</p> <important> <p>This update action overrides all existing references. If you want to keep existing references, you must specify them in the call. If you don't, this action removes any existing references and enters only new references.</p> </important>",
          ),
        'eventTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The time that the event occurred.'),
        'eventType?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The type of event. You can update events of type <code>Custom Event</code>.'),
        incidentRecordArn: type('string')
          .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
          ),
      }),
    )
    .output(UpdateTimelineEventOutputSchema),
}

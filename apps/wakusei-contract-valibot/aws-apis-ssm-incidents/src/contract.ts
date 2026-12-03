import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
            v.description(
              'A token that ensures that the operation is called only once with the specified details.',
            ),
          ),
        ),
        regions: v.pipe(
          v.record(v.string(), RegionMapInputValueSchema),
          v.description(
            'The Regions that Incident Manager replicates your data to. You can have up to three Regions in your replication set.',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('A list of tags to add to the replication set.'),
          ),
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
      v.object({
        actions: v.optional(
          v.pipe(
            v.pipe(v.array(ActionSchema), v.minLength(0), v.maxLength(1)),
            v.description(
              'The actions that the response plan starts at the beginning of an incident.',
            ),
          ),
        ),
        chatChannel: v.optional(
          v.pipe(
            v.partial(
              v.object({
                chatbotSns: v.intersect([
                  ChatbotSnsConfigurationSetSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon SNS targets that Chatbot uses to notify the chat channel of updates to an incident. You can also make updates to the incident through the chat channel by using the Amazon SNS topics. ',
                    ),
                  ),
                ]),
                empty: v.intersect([
                  EmptyChatChannelSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Used to remove the chat channel from an incident record or response plan.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The Chatbot chat channel used for collaboration during an incident.'),
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
            v.description(
              'A token ensuring that the operation is called only once with the specified details.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
            v.description(
              'The long format of the response plan name. This field can contain spaces.',
            ),
          ),
        ),
        engagements: v.optional(
          v.pipe(
            v.pipe(v.array(SsmContactsArnSchema), v.minLength(0), v.maxLength(5)),
            v.description(
              'The Amazon Resource Name (ARN) for the contacts and escalation plans that the response plan engages during an incident.',
            ),
          ),
        ),
        incidentTemplate: v.pipe(
          v.partial(
            v.object({
              dedupeString: v.intersect([
                DedupeStringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Used to stop Incident Manager from creating multiple incident records for the same incident. ',
                  ),
                ),
              ]),
              impact: v.intersect([
                ImpactSchema,
                v.pipe(
                  v.any(),
                  v.description('The impact of the incident on your customers and applications. '),
                ),
              ]),
              incidentTags: v.intersect([
                TagMapSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Tags to assign to the template. When the <code>StartIncident</code> API action is called, Incident Manager assigns the tags specified in the template to the incident.',
                  ),
                ),
              ]),
              notificationTargets: v.intersect([
                NotificationTargetSetSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Amazon SNS targets that are notified when updates are made to an incident.',
                  ),
                ),
              ]),
              summary: v.intersect([
                IncidentSummarySchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "The summary of the incident. The summary is a brief synopsis of what occurred, what's currently happening, and context.",
                  ),
                ),
              ]),
              title: v.intersect([
                IncidentTitleSchema,
                v.pipe(v.any(), v.description('The title of the incident. ')),
              ]),
            }),
          ),
          v.description(
            'Basic details used in creating a response plan. The response plan is then used to create an incident record.',
          ),
        ),
        integrations: v.optional(
          v.pipe(
            v.pipe(v.array(IntegrationSchema), v.minLength(0), v.maxLength(1)),
            v.description(
              'Information about third-party services integrated into the response plan.',
            ),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]*$/), v.minCodePoints(1), v.maxCodePoints(200)),
          v.description("The short format name of the response plan. Can't include spaces."),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('A list of tags that you are adding to the response plan.'),
          ),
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
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
            v.description(
              'A token that ensures that a client calls the action only once with the specified details.',
            ),
          ),
        ),
        eventData: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(12000)),
          v.description('A short description of the event.'),
        ),
        eventReferences: v.optional(
          v.pipe(
            v.pipe(v.array(EventReferenceSchema), v.minLength(0), v.maxLength(10)),
            v.description(
              "Adds one or more references to the <code>TimelineEvent</code>. A reference is an Amazon Web Services resource involved or associated with the incident. To specify a reference, enter its Amazon Resource Name (ARN). You can also specify a related item associated with a resource. For example, to specify an Amazon DynamoDB (DynamoDB) table as a resource, use the table's ARN. You can also specify an Amazon CloudWatch metric associated with the DynamoDB table as a related item.",
            ),
          ),
        ),
        eventTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time that the event occurred.'),
        ),
        eventType: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
          v.description(
            'The type of event. You can create timeline events of type <code>Custom Event</code>.',
          ),
        ),
        incidentRecordArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
            v.minCodePoints(0),
            v.maxCodePoints(1000),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the incident record that the action adds the incident to.',
          ),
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
      v.object({
        arn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
            v.minCodePoints(0),
            v.maxCodePoints(1000),
          ),
          v.description('The Amazon Resource Name (ARN) of the incident record you are deleting.'),
        ),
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
      v.object({
        arn: v.pipe(
          v.string(),
          v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
          v.minCodePoints(0),
          v.maxCodePoints(1000),
        ),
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
      v.object({
        policyId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
          v.description("The ID of the resource policy you're deleting."),
        ),
        resourceArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
            v.minCodePoints(0),
            v.maxCodePoints(1000),
          ),
          v.description(
            "The Amazon Resource Name (ARN) of the resource you're deleting the policy from.",
          ),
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
      v.object({
        arn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
            v.minCodePoints(0),
            v.maxCodePoints(1000),
          ),
          v.description('The Amazon Resource Name (ARN) of the response plan.'),
        ),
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
      v.object({
        eventId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(50)),
          v.description(
            "The ID of the event to update. You can use <code>ListTimelineEvents</code> to find an event's ID.",
          ),
        ),
        incidentRecordArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
            v.minCodePoints(0),
            v.maxCodePoints(1000),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
          ),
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
      v.object({
        arn: v.pipe(
          v.string(),
          v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
          v.minCodePoints(0),
          v.maxCodePoints(1000),
        ),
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
      v.object({
        arn: v.pipe(
          v.string(),
          v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
          v.minCodePoints(0),
          v.maxCodePoints(1000),
        ),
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
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
          v.minCodePoints(0),
          v.maxCodePoints(1000),
        ),
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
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
      v.object({
        arn: v.pipe(
          v.string(),
          v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
          v.minCodePoints(0),
          v.maxCodePoints(1000),
        ),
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
      v.object({
        eventId: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(50)),
        incidentRecordArn: v.pipe(
          v.string(),
          v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
          v.minCodePoints(0),
          v.maxCodePoints(1000),
        ),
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
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.pipe(v.array(FilterSchema), v.minLength(0), v.maxLength(5)),
            v.description(
              "<p>Filters the list of incident records you want to search through. You can filter on the following keys:</p> <ul> <li> <p> <code>creationTime</code> </p> </li> <li> <p> <code>impact</code> </p> </li> <li> <p> <code>status</code> </p> </li> <li> <p> <code>createdBy</code> </p> </li> </ul> <p>Note the following when when you use Filters:</p> <ul> <li> <p>If you don't specify a Filter, the response includes all incident records.</p> </li> <li> <p>If you specify more than one filter in a single request, the response returns incident records that match all filters.</p> </li> <li> <p>If you specify a filter with more than one value, the response returns incident records that match any of the values provided.</p> </li> </ul>",
            ),
          ),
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
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        incidentRecordArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
            v.minCodePoints(0),
            v.maxCodePoints(1000),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the incident record containing the listed related items.',
          ),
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
    .input(v.object({ maxResults: v.optional(v.string()), nextToken: v.optional(v.string()) }))
    .output(ListReplicationSetsOutputSchema),
  postListResponsePlans: oc
    .route({
      method: 'POST',
      path: '/listResponsePlans',
      description: 'Lists all response plans in your account.',
      successDescription: 'Success',
    })
    .input(v.object({ maxResults: v.optional(v.string()), nextToken: v.optional(v.string()) }))
    .output(ListResponsePlansOutputSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description: 'Lists the tags that are attached to the specified response plan.',
      successDescription: 'Success',
    })
    .input(v.object({ resourceArn: v.string() }))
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
      v.object({
        resourceArn: v.string(),
        tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description('A list of tags to add to the response plan.'),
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
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.pipe(v.array(FilterSchema), v.minLength(0), v.maxLength(5)),
            v.description(
              "<p>Filters the timeline events based on the provided conditional values. You can filter timeline events with the following keys:</p> <ul> <li> <p> <code>eventTime</code> </p> </li> <li> <p> <code>eventType</code> </p> </li> </ul> <p>Note the following when deciding how to use Filters:</p> <ul> <li> <p>If you don't specify a Filter, the response includes all timeline events.</p> </li> <li> <p>If you specify more than one filter in a single request, the response returns timeline events that match all filters.</p> </li> <li> <p>If you specify a filter with more than one value, the response returns timeline events that match any of the values provided.</p> </li> </ul>",
            ),
          ),
        ),
        incidentRecordArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
            v.minCodePoints(0),
            v.maxCodePoints(1000),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
          ),
        ),
        sortBy: v.optional(
          v.pipe(
            v.literal('EVENT_TIME'),
            v.description('Sort timeline events by the specified key value pair.'),
          ),
        ),
        sortOrder: v.optional(
          v.pipe(
            v.picklist(['ASCENDING', 'DESCENDING']),
            v.description(
              'Sorts the order of timeline events by the value specified in the <code>sortBy</code> field.',
            ),
          ),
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
      v.object({
        policy: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4000)),
          v.description('Details of the resource policy.'),
        ),
        resourceArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
            v.minCodePoints(0),
            v.maxCodePoints(1000),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the response plan to add the resource policy to.',
          ),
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
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
            v.description(
              'A token ensuring that the operation is called only once with the specified details.',
            ),
          ),
        ),
        impact: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)),
            v.description(
              '<p>Defines the impact to the customers. Providing an impact overwrites the impact provided by a response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>1</code> - Critical impact, this typically relates to full application failure that impacts many to all customers. </p> </li> <li> <p> <code>2</code> - High impact, partial application failure with impact to many customers.</p> </li> <li> <p> <code>3</code> - Medium impact, the application is providing reduced service to customers.</p> </li> <li> <p> <code>4</code> - Low impact, customer might aren\'t impacted by the problem yet.</p> </li> <li> <p> <code>5</code> - No impact, customers aren\'t currently impacted but urgent action is needed to avoid impact.</p> </li> </ul>',
            ),
          ),
        ),
        relatedItems: v.optional(
          v.pipe(
            v.pipe(v.array(RelatedItemSchema), v.minLength(0), v.maxLength(100)),
            v.description(
              'Add related items to the incident for other responders to use. Related items are Amazon Web Services resources, external links, or files uploaded to an Amazon S3 bucket. ',
            ),
          ),
        ),
        responsePlanArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
            v.minCodePoints(0),
            v.maxCodePoints(1000),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the response plan that pre-defines summary, chat channels, Amazon SNS topics, runbooks, title, and impact of the incident. ',
          ),
        ),
        title: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
            v.description(
              'Provide a title for the incident. Providing a title overwrites the title provided by the response plan. ',
            ),
          ),
        ),
        triggerDetails: v.optional(
          v.pipe(
            v.partial(
              v.object({
                rawData: v.intersect([
                  RawDataSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Raw data passed from either Amazon EventBridge, Amazon CloudWatch, or Incident Manager when an incident is created.',
                    ),
                  ),
                ]),
                source: v.intersect([
                  IncidentSourceSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Identifies the service that sourced the event. All events sourced from within Amazon Web Services begin with "<code>aws.</code>" Customer-generated events can have any value here, as long as it doesn\'t begin with "<code>aws.</code>" We recommend the use of Java package-name style reverse domain-name strings. ',
                    ),
                  ),
                ]),
                timestamp: v.intersect([
                  TimestampSchema,
                  v.pipe(v.any(), v.description('The time that the incident was detected.')),
                ]),
                triggerArn: v.intersect([
                  ArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Name (ARN) of the source that detected the incident.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Details about what caused the incident to be created in Incident Manager.',
            ),
          ),
        ),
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
      v.object({
        resourceArn: v.string(),
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagKeySchema),
          v.minLength(1),
          v.maxLength(50),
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
      v.object({
        arn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
            v.minCodePoints(0),
            v.maxCodePoints(1000),
          ),
          v.description('The Amazon Resource Name (ARN) of the replication set to update.'),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
            v.description(
              'A token that ensures that the operation is called only once with the specified details.',
            ),
          ),
        ),
        deletionProtected: v.pipe(
          v.boolean(),
          v.description('Specifies if deletion protection is turned on or off in your account. '),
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
      v.object({
        arn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
            v.minCodePoints(0),
            v.maxCodePoints(1000),
          ),
          v.description('The Amazon Resource Name (ARN) of the incident record you are updating.'),
        ),
        chatChannel: v.optional(
          v.pipe(
            v.partial(
              v.object({
                chatbotSns: v.intersect([
                  ChatbotSnsConfigurationSetSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon SNS targets that Chatbot uses to notify the chat channel of updates to an incident. You can also make updates to the incident through the chat channel by using the Amazon SNS topics. ',
                    ),
                  ),
                ]),
                empty: v.intersect([
                  EmptyChatChannelSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Used to remove the chat channel from an incident record or response plan.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The Chatbot chat channel used for collaboration during an incident.'),
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
            v.description(
              'A token that ensures that a client calls the operation only once with the specified details.',
            ),
          ),
        ),
        impact: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)),
            v.description(
              '<p>Defines the impact of the incident to customers and applications. If you provide an impact for an incident, it overwrites the impact provided by the response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>1</code> - Critical impact, full application failure that impacts many to all customers. </p> </li> <li> <p> <code>2</code> - High impact, partial application failure with impact to many customers.</p> </li> <li> <p> <code>3</code> - Medium impact, the application is providing reduced service to customers.</p> </li> <li> <p> <code>4</code> - Low impact, customer aren\'t impacted by the problem yet.</p> </li> <li> <p> <code>5</code> - No impact, customers aren\'t currently impacted but urgent action is needed to avoid impact.</p> </li> </ul>',
            ),
          ),
        ),
        notificationTargets: v.optional(
          v.pipe(
            v.pipe(v.array(NotificationTargetItemSchema), v.minLength(0), v.maxLength(10)),
            v.description(
              '<p>The Amazon SNS targets that Incident Manager notifies when a client updates an incident.</p> <p>Using multiple SNS topics creates redundancy in the event that a Region is down during the incident.</p>',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['OPEN', 'RESOLVED']),
            v.description(
              'The status of the incident. Possible statuses are <code>Open</code> or <code>Resolved</code>.',
            ),
          ),
        ),
        summary: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(8000)),
            v.description('A longer description of what occurred during the incident.'),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
            v.description('A brief description of the incident.'),
          ),
        ),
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
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
            v.description(
              'A token that ensures that a client calls the operation only once with the specified details.',
            ),
          ),
        ),
        incidentRecordArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
            v.minCodePoints(0),
            v.maxCodePoints(1000),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the incident record that contains the related items that you update.',
          ),
        ),
        relatedItemsUpdate: v.pipe(
          v.partial(
            v.object({
              itemToAdd: v.intersect([
                RelatedItemSchema,
                v.pipe(v.any(), v.description("Details about the related item you're adding.")),
              ]),
              itemToRemove: v.intersect([
                ItemIdentifierSchema,
                v.pipe(v.any(), v.description("Details about the related item you're deleting.")),
              ]),
            }),
          ),
          v.description("Details about the related item you're adding."),
        ),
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
      v.object({
        actions: v.pipe(
          v.pipe(v.array(UpdateReplicationSetActionSchema), v.length(1)),
          v.description('An action to add or delete a Region.'),
        ),
        arn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
            v.minCodePoints(0),
            v.maxCodePoints(1000),
          ),
          v.description("The Amazon Resource Name (ARN) of the replication set you're updating."),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
            v.description(
              'A token that ensures that the operation is called only once with the specified details.',
            ),
          ),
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
      v.object({
        actions: v.optional(
          v.pipe(
            v.pipe(v.array(ActionSchema), v.minLength(0), v.maxLength(1)),
            v.description(
              'The actions that this response plan takes at the beginning of an incident.',
            ),
          ),
        ),
        arn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
            v.minCodePoints(0),
            v.maxCodePoints(1000),
          ),
          v.description('The Amazon Resource Name (ARN) of the response plan.'),
        ),
        chatChannel: v.optional(
          v.pipe(
            v.partial(
              v.object({
                chatbotSns: v.intersect([
                  ChatbotSnsConfigurationSetSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon SNS targets that Chatbot uses to notify the chat channel of updates to an incident. You can also make updates to the incident through the chat channel by using the Amazon SNS topics. ',
                    ),
                  ),
                ]),
                empty: v.intersect([
                  EmptyChatChannelSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Used to remove the chat channel from an incident record or response plan.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The Chatbot chat channel used for collaboration during an incident.'),
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
            v.description(
              'A token ensuring that the operation is called only once with the specified details.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
            v.description(
              "The long format name of the response plan. The display name can't contain spaces.",
            ),
          ),
        ),
        engagements: v.optional(
          v.pipe(
            v.pipe(v.array(SsmContactsArnSchema), v.minLength(0), v.maxLength(5)),
            v.description(
              'The Amazon Resource Name (ARN) for the contacts and escalation plans that the response plan engages during an incident.',
            ),
          ),
        ),
        incidentTemplateDedupeString: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
            v.description(
              'The string Incident Manager uses to prevent duplicate incidents from being created by the same incident in the same account.',
            ),
          ),
        ),
        incidentTemplateImpact: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)),
            v.description(
              '<p>Defines the impact to the customers. Providing an impact overwrites the impact provided by a response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>5</code> - Severe impact</p> </li> <li> <p> <code>4</code> - High impact</p> </li> <li> <p> <code>3</code> - Medium impact</p> </li> <li> <p> <code>2</code> - Low impact</p> </li> <li> <p> <code>1</code> - No impact</p> </li> </ul>',
            ),
          ),
        ),
        incidentTemplateNotificationTargets: v.optional(
          v.pipe(
            v.pipe(v.array(NotificationTargetItemSchema), v.minLength(0), v.maxLength(10)),
            v.description(
              'The Amazon SNS targets that are notified when updates are made to an incident.',
            ),
          ),
        ),
        incidentTemplateSummary: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(8000)),
            v.description(
              "A brief summary of the incident. This typically contains what has happened, what's currently happening, and next steps.",
            ),
          ),
        ),
        incidentTemplateTags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'Tags to assign to the template. When the <code>StartIncident</code> API action is called, Incident Manager assigns the tags specified in the template to the incident. To call this action, you must also have permission to call the <code>TagResource</code> API action for the incident record resource.',
            ),
          ),
        ),
        incidentTemplateTitle: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
            v.description("The short format name of the incident. The title can't contain spaces."),
          ),
        ),
        integrations: v.optional(
          v.pipe(
            v.pipe(v.array(IntegrationSchema), v.minLength(0), v.maxLength(1)),
            v.description(
              'Information about third-party services integrated into the response plan.',
            ),
          ),
        ),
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
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
            v.description(
              'A token that ensures that a client calls the operation only once with the specified details.',
            ),
          ),
        ),
        eventData: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(12000)),
            v.description('A short description of the event.'),
          ),
        ),
        eventId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(50)),
          v.description(
            "The ID of the event to update. You can use <code>ListTimelineEvents</code> to find an event's ID.",
          ),
        ),
        eventReferences: v.optional(
          v.pipe(
            v.pipe(v.array(EventReferenceSchema), v.minLength(0), v.maxLength(10)),
            v.description(
              "<p>Updates all existing references in a <code>TimelineEvent</code>. A reference is an Amazon Web Services resource involved or associated with the incident. To specify a reference, enter its Amazon Resource Name (ARN). You can also specify a related item associated with that resource. For example, to specify an Amazon DynamoDB (DynamoDB) table as a resource, use its ARN. You can also specify an Amazon CloudWatch metric associated with the DynamoDB table as a related item.</p> <important> <p>This update action overrides all existing references. If you want to keep existing references, you must specify them in the call. If you don't, this action removes any existing references and enters only new references.</p> </important>",
            ),
          ),
        ),
        eventTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The time that the event occurred.'),
          ),
        ),
        eventType: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
            v.description(
              'The type of event. You can update events of type <code>Custom Event</code>.',
            ),
          ),
        ),
        incidentRecordArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
            v.minCodePoints(0),
            v.maxCodePoints(1000),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
          ),
        ),
      }),
    )
    .output(UpdateTimelineEventOutputSchema),
}

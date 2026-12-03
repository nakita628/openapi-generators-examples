import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        clientToken: z
          .string()
          .min(0)
          .max(128)
          .meta({
            description:
              'A token that ensures that the operation is called only once with the specified details.',
          })
          .exactOptional(),
        regions: z
          .record(z.string(), RegionMapInputValueSchema)
          .meta({
            description:
              'The Regions that Incident Manager replicates your data to. You can have up to three Regions in your replication set.',
          }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'A list of tags to add to the replication set.' })
          .exactOptional(),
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
      z.object({
        actions: z
          .array(ActionSchema)
          .min(0)
          .max(1)
          .meta({
            description:
              'The actions that the response plan starts at the beginning of an incident.',
          })
          .exactOptional(),
        chatChannel: z
          .object({
            chatbotSns: z
              .intersection(
                ChatbotSnsConfigurationSetSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon SNS targets that Chatbot uses to notify the chat channel of updates to an incident. You can also make updates to the incident through the chat channel by using the Amazon SNS topics. ',
                  }),
              )
              .exactOptional(),
            empty: z
              .intersection(
                EmptyChatChannelSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Used to remove the chat channel from an incident record or response plan.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'The Chatbot chat channel used for collaboration during an incident.',
          })
          .exactOptional(),
        clientToken: z
          .string()
          .min(0)
          .max(128)
          .meta({
            description:
              'A token ensuring that the operation is called only once with the specified details.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .min(0)
          .max(200)
          .meta({
            description:
              'The long format of the response plan name. This field can contain spaces.',
          })
          .exactOptional(),
        engagements: z
          .array(SsmContactsArnSchema)
          .min(0)
          .max(5)
          .meta({
            description:
              'The Amazon Resource Name (ARN) for the contacts and escalation plans that the response plan engages during an incident.',
          })
          .exactOptional(),
        incidentTemplate: z
          .object({
            dedupeString: z
              .intersection(
                DedupeStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Used to stop Incident Manager from creating multiple incident records for the same incident. ',
                  }),
              )
              .exactOptional(),
            impact: z
              .intersection(
                ImpactSchema,
                z
                  .any()
                  .meta({
                    description: 'The impact of the incident on your customers and applications. ',
                  }),
              )
              .exactOptional(),
            incidentTags: z
              .intersection(
                TagMapSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Tags to assign to the template. When the <code>StartIncident</code> API action is called, Incident Manager assigns the tags specified in the template to the incident.',
                  }),
              )
              .exactOptional(),
            notificationTargets: z
              .intersection(
                NotificationTargetSetSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon SNS targets that are notified when updates are made to an incident.',
                  }),
              )
              .exactOptional(),
            summary: z
              .intersection(
                IncidentSummarySchema,
                z
                  .any()
                  .meta({
                    description:
                      "The summary of the incident. The summary is a brief synopsis of what occurred, what's currently happening, and context.",
                  }),
              )
              .exactOptional(),
            title: z
              .intersection(
                IncidentTitleSchema,
                z.any().meta({ description: 'The title of the incident. ' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Basic details used in creating a response plan. The response plan is then used to create an incident record.',
          }),
        integrations: z
          .array(IntegrationSchema)
          .min(0)
          .max(1)
          .meta({
            description:
              'Information about third-party services integrated into the response plan.',
          })
          .exactOptional(),
        name: z
          .string()
          .regex(/^[a-zA-Z0-9-_]*$/)
          .min(1)
          .max(200)
          .meta({
            description: "The short format name of the response plan. Can't include spaces.",
          }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'A list of tags that you are adding to the response plan.' })
          .exactOptional(),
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
      z.object({
        clientToken: z
          .string()
          .min(0)
          .max(128)
          .meta({
            description:
              'A token that ensures that a client calls the action only once with the specified details.',
          })
          .exactOptional(),
        eventData: z
          .string()
          .min(0)
          .max(12000)
          .meta({ description: 'A short description of the event.' }),
        eventReferences: z
          .array(EventReferenceSchema)
          .min(0)
          .max(10)
          .meta({
            description:
              "Adds one or more references to the <code>TimelineEvent</code>. A reference is an Amazon Web Services resource involved or associated with the incident. To specify a reference, enter its Amazon Resource Name (ARN). You can also specify a related item associated with a resource. For example, to specify an Amazon DynamoDB (DynamoDB) table as a resource, use the table's ARN. You can also specify an Amazon CloudWatch metric associated with the DynamoDB table as a related item.",
          })
          .exactOptional(),
        eventTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The time that the event occurred.' }),
        eventType: z
          .string()
          .min(0)
          .max(100)
          .meta({
            description:
              'The type of event. You can create timeline events of type <code>Custom Event</code>.',
          }),
        incidentRecordArn: z
          .string()
          .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .min(0)
          .max(1000)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the incident record that the action adds the incident to.',
          }),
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
      z.object({
        arn: z
          .string()
          .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .min(0)
          .max(1000)
          .meta({
            description: 'The Amazon Resource Name (ARN) of the incident record you are deleting.',
          }),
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
      z.object({
        arn: z
          .string()
          .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .min(0)
          .max(1000),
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
      z.object({
        policyId: z
          .string()
          .min(0)
          .max(256)
          .meta({ description: "The ID of the resource policy you're deleting." }),
        resourceArn: z
          .string()
          .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .min(0)
          .max(1000)
          .meta({
            description:
              "The Amazon Resource Name (ARN) of the resource you're deleting the policy from.",
          }),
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
      z.object({
        arn: z
          .string()
          .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .min(0)
          .max(1000)
          .meta({ description: 'The Amazon Resource Name (ARN) of the response plan.' }),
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
      z.object({
        eventId: z
          .string()
          .min(0)
          .max(50)
          .meta({
            description:
              "The ID of the event to update. You can use <code>ListTimelineEvents</code> to find an event's ID.",
          }),
        incidentRecordArn: z
          .string()
          .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .min(0)
          .max(1000)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
          }),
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
      z.object({
        arn: z
          .string()
          .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .min(0)
          .max(1000),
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
      z.object({
        arn: z
          .string()
          .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .min(0)
          .max(1000),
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
      z.object({
        resourceArn: z
          .string()
          .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .min(0)
          .max(1000),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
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
      z.object({
        arn: z
          .string()
          .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .min(0)
          .max(1000),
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
      z.object({
        eventId: z.string().min(0).max(50),
        incidentRecordArn: z
          .string()
          .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .min(0)
          .max(1000),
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
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .array(FilterSchema)
          .min(0)
          .max(5)
          .meta({
            description:
              "<p>Filters the list of incident records you want to search through. You can filter on the following keys:</p> <ul> <li> <p> <code>creationTime</code> </p> </li> <li> <p> <code>impact</code> </p> </li> <li> <p> <code>status</code> </p> </li> <li> <p> <code>createdBy</code> </p> </li> </ul> <p>Note the following when when you use Filters:</p> <ul> <li> <p>If you don't specify a Filter, the response includes all incident records.</p> </li> <li> <p>If you specify more than one filter in a single request, the response returns incident records that match all filters.</p> </li> <li> <p>If you specify a filter with more than one value, the response returns incident records that match any of the values provided.</p> </li> </ul>",
          })
          .exactOptional(),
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
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        incidentRecordArn: z
          .string()
          .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .min(0)
          .max(1000)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the incident record containing the listed related items.',
          }),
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
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListReplicationSetsOutputSchema),
  postListResponsePlans: oc
    .route({
      method: 'POST',
      path: '/listResponsePlans',
      description: 'Lists all response plans in your account.',
      successDescription: 'Success',
    })
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListResponsePlansOutputSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description: 'Lists the tags that are attached to the specified response plan.',
      successDescription: 'Success',
    })
    .input(z.object({ resourceArn: z.string() }))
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
      z.object({
        resourceArn: z.string(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'A list of tags to add to the response plan.' }),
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
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .array(FilterSchema)
          .min(0)
          .max(5)
          .meta({
            description:
              "<p>Filters the timeline events based on the provided conditional values. You can filter timeline events with the following keys:</p> <ul> <li> <p> <code>eventTime</code> </p> </li> <li> <p> <code>eventType</code> </p> </li> </ul> <p>Note the following when deciding how to use Filters:</p> <ul> <li> <p>If you don't specify a Filter, the response includes all timeline events.</p> </li> <li> <p>If you specify more than one filter in a single request, the response returns timeline events that match all filters.</p> </li> <li> <p>If you specify a filter with more than one value, the response returns timeline events that match any of the values provided.</p> </li> </ul>",
          })
          .exactOptional(),
        incidentRecordArn: z
          .string()
          .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .min(0)
          .max(1000)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
          }),
        sortBy: z
          .literal('EVENT_TIME')
          .meta({ description: 'Sort timeline events by the specified key value pair.' })
          .exactOptional(),
        sortOrder: z
          .enum(['ASCENDING', 'DESCENDING'])
          .meta({
            description:
              'Sorts the order of timeline events by the value specified in the <code>sortBy</code> field.',
          })
          .exactOptional(),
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
      z.object({
        policy: z
          .string()
          .min(0)
          .max(4000)
          .meta({ description: 'Details of the resource policy.' }),
        resourceArn: z
          .string()
          .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .min(0)
          .max(1000)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the response plan to add the resource policy to.',
          }),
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
      z.object({
        clientToken: z
          .string()
          .min(0)
          .max(128)
          .meta({
            description:
              'A token ensuring that the operation is called only once with the specified details.',
          })
          .exactOptional(),
        impact: z
          .int()
          .min(1)
          .max(5)
          .meta({
            description:
              '<p>Defines the impact to the customers. Providing an impact overwrites the impact provided by a response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>1</code> - Critical impact, this typically relates to full application failure that impacts many to all customers. </p> </li> <li> <p> <code>2</code> - High impact, partial application failure with impact to many customers.</p> </li> <li> <p> <code>3</code> - Medium impact, the application is providing reduced service to customers.</p> </li> <li> <p> <code>4</code> - Low impact, customer might aren\'t impacted by the problem yet.</p> </li> <li> <p> <code>5</code> - No impact, customers aren\'t currently impacted but urgent action is needed to avoid impact.</p> </li> </ul>',
          })
          .exactOptional(),
        relatedItems: z
          .array(RelatedItemSchema)
          .min(0)
          .max(100)
          .meta({
            description:
              'Add related items to the incident for other responders to use. Related items are Amazon Web Services resources, external links, or files uploaded to an Amazon S3 bucket. ',
          })
          .exactOptional(),
        responsePlanArn: z
          .string()
          .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .min(0)
          .max(1000)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the response plan that pre-defines summary, chat channels, Amazon SNS topics, runbooks, title, and impact of the incident. ',
          }),
        title: z
          .string()
          .min(0)
          .max(200)
          .meta({
            description:
              'Provide a title for the incident. Providing a title overwrites the title provided by the response plan. ',
          })
          .exactOptional(),
        triggerDetails: z
          .object({
            rawData: z
              .intersection(
                RawDataSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Raw data passed from either Amazon EventBridge, Amazon CloudWatch, or Incident Manager when an incident is created.',
                  }),
              )
              .exactOptional(),
            source: z
              .intersection(
                IncidentSourceSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Identifies the service that sourced the event. All events sourced from within Amazon Web Services begin with "<code>aws.</code>" Customer-generated events can have any value here, as long as it doesn\'t begin with "<code>aws.</code>" We recommend the use of Java package-name style reverse domain-name strings. ',
                  }),
              )
              .exactOptional(),
            timestamp: z
              .intersection(
                TimestampSchema,
                z.any().meta({ description: 'The time that the incident was detected.' }),
              )
              .exactOptional(),
            triggerArn: z
              .intersection(
                ArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) of the source that detected the incident.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Details about what caused the incident to be created in Incident Manager.',
          })
          .exactOptional(),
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
      z.object({
        resourceArn: z.string(),
        tagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagKeySchema).min(1).max(50),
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
      z.object({
        arn: z
          .string()
          .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .min(0)
          .max(1000)
          .meta({
            description: 'The Amazon Resource Name (ARN) of the replication set to update.',
          }),
        clientToken: z
          .string()
          .min(0)
          .max(128)
          .meta({
            description:
              'A token that ensures that the operation is called only once with the specified details.',
          })
          .exactOptional(),
        deletionProtected: z
          .boolean()
          .meta({
            description: 'Specifies if deletion protection is turned on or off in your account. ',
          }),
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
      z.object({
        arn: z
          .string()
          .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .min(0)
          .max(1000)
          .meta({
            description: 'The Amazon Resource Name (ARN) of the incident record you are updating.',
          }),
        chatChannel: z
          .object({
            chatbotSns: z
              .intersection(
                ChatbotSnsConfigurationSetSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon SNS targets that Chatbot uses to notify the chat channel of updates to an incident. You can also make updates to the incident through the chat channel by using the Amazon SNS topics. ',
                  }),
              )
              .exactOptional(),
            empty: z
              .intersection(
                EmptyChatChannelSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Used to remove the chat channel from an incident record or response plan.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'The Chatbot chat channel used for collaboration during an incident.',
          })
          .exactOptional(),
        clientToken: z
          .string()
          .min(0)
          .max(128)
          .meta({
            description:
              'A token that ensures that a client calls the operation only once with the specified details.',
          })
          .exactOptional(),
        impact: z
          .int()
          .min(1)
          .max(5)
          .meta({
            description:
              '<p>Defines the impact of the incident to customers and applications. If you provide an impact for an incident, it overwrites the impact provided by the response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>1</code> - Critical impact, full application failure that impacts many to all customers. </p> </li> <li> <p> <code>2</code> - High impact, partial application failure with impact to many customers.</p> </li> <li> <p> <code>3</code> - Medium impact, the application is providing reduced service to customers.</p> </li> <li> <p> <code>4</code> - Low impact, customer aren\'t impacted by the problem yet.</p> </li> <li> <p> <code>5</code> - No impact, customers aren\'t currently impacted but urgent action is needed to avoid impact.</p> </li> </ul>',
          })
          .exactOptional(),
        notificationTargets: z
          .array(NotificationTargetItemSchema)
          .min(0)
          .max(10)
          .meta({
            description:
              '<p>The Amazon SNS targets that Incident Manager notifies when a client updates an incident.</p> <p>Using multiple SNS topics creates redundancy in the event that a Region is down during the incident.</p>',
          })
          .exactOptional(),
        status: z
          .enum(['OPEN', 'RESOLVED'])
          .meta({
            description:
              'The status of the incident. Possible statuses are <code>Open</code> or <code>Resolved</code>.',
          })
          .exactOptional(),
        summary: z
          .string()
          .min(0)
          .max(8000)
          .meta({ description: 'A longer description of what occurred during the incident.' })
          .exactOptional(),
        title: z
          .string()
          .min(0)
          .max(200)
          .meta({ description: 'A brief description of the incident.' })
          .exactOptional(),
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
      z.object({
        clientToken: z
          .string()
          .min(0)
          .max(128)
          .meta({
            description:
              'A token that ensures that a client calls the operation only once with the specified details.',
          })
          .exactOptional(),
        incidentRecordArn: z
          .string()
          .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .min(0)
          .max(1000)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the incident record that contains the related items that you update.',
          }),
        relatedItemsUpdate: z
          .object({
            itemToAdd: z
              .intersection(
                RelatedItemSchema,
                z.any().meta({ description: "Details about the related item you're adding." }),
              )
              .exactOptional(),
            itemToRemove: z
              .intersection(
                ItemIdentifierSchema,
                z.any().meta({ description: "Details about the related item you're deleting." }),
              )
              .exactOptional(),
          })
          .meta({ description: "Details about the related item you're adding." }),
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
      z.object({
        actions: z
          .array(UpdateReplicationSetActionSchema)
          .length(1)
          .meta({ description: 'An action to add or delete a Region.' }),
        arn: z
          .string()
          .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .min(0)
          .max(1000)
          .meta({
            description: "The Amazon Resource Name (ARN) of the replication set you're updating.",
          }),
        clientToken: z
          .string()
          .min(0)
          .max(128)
          .meta({
            description:
              'A token that ensures that the operation is called only once with the specified details.',
          })
          .exactOptional(),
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
      z.object({
        actions: z
          .array(ActionSchema)
          .min(0)
          .max(1)
          .meta({
            description:
              'The actions that this response plan takes at the beginning of an incident.',
          })
          .exactOptional(),
        arn: z
          .string()
          .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .min(0)
          .max(1000)
          .meta({ description: 'The Amazon Resource Name (ARN) of the response plan.' }),
        chatChannel: z
          .object({
            chatbotSns: z
              .intersection(
                ChatbotSnsConfigurationSetSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon SNS targets that Chatbot uses to notify the chat channel of updates to an incident. You can also make updates to the incident through the chat channel by using the Amazon SNS topics. ',
                  }),
              )
              .exactOptional(),
            empty: z
              .intersection(
                EmptyChatChannelSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Used to remove the chat channel from an incident record or response plan.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'The Chatbot chat channel used for collaboration during an incident.',
          })
          .exactOptional(),
        clientToken: z
          .string()
          .min(0)
          .max(128)
          .meta({
            description:
              'A token ensuring that the operation is called only once with the specified details.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .min(0)
          .max(200)
          .meta({
            description:
              "The long format name of the response plan. The display name can't contain spaces.",
          })
          .exactOptional(),
        engagements: z
          .array(SsmContactsArnSchema)
          .min(0)
          .max(5)
          .meta({
            description:
              'The Amazon Resource Name (ARN) for the contacts and escalation plans that the response plan engages during an incident.',
          })
          .exactOptional(),
        incidentTemplateDedupeString: z
          .string()
          .min(0)
          .max(1000)
          .meta({
            description:
              'The string Incident Manager uses to prevent duplicate incidents from being created by the same incident in the same account.',
          })
          .exactOptional(),
        incidentTemplateImpact: z
          .int()
          .min(1)
          .max(5)
          .meta({
            description:
              '<p>Defines the impact to the customers. Providing an impact overwrites the impact provided by a response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>5</code> - Severe impact</p> </li> <li> <p> <code>4</code> - High impact</p> </li> <li> <p> <code>3</code> - Medium impact</p> </li> <li> <p> <code>2</code> - Low impact</p> </li> <li> <p> <code>1</code> - No impact</p> </li> </ul>',
          })
          .exactOptional(),
        incidentTemplateNotificationTargets: z
          .array(NotificationTargetItemSchema)
          .min(0)
          .max(10)
          .meta({
            description:
              'The Amazon SNS targets that are notified when updates are made to an incident.',
          })
          .exactOptional(),
        incidentTemplateSummary: z
          .string()
          .min(0)
          .max(8000)
          .meta({
            description:
              "A brief summary of the incident. This typically contains what has happened, what's currently happening, and next steps.",
          })
          .exactOptional(),
        incidentTemplateTags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'Tags to assign to the template. When the <code>StartIncident</code> API action is called, Incident Manager assigns the tags specified in the template to the incident. To call this action, you must also have permission to call the <code>TagResource</code> API action for the incident record resource.',
          })
          .exactOptional(),
        incidentTemplateTitle: z
          .string()
          .min(0)
          .max(200)
          .meta({
            description: "The short format name of the incident. The title can't contain spaces.",
          })
          .exactOptional(),
        integrations: z
          .array(IntegrationSchema)
          .min(0)
          .max(1)
          .meta({
            description:
              'Information about third-party services integrated into the response plan.',
          })
          .exactOptional(),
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
      z.object({
        clientToken: z
          .string()
          .min(0)
          .max(128)
          .meta({
            description:
              'A token that ensures that a client calls the operation only once with the specified details.',
          })
          .exactOptional(),
        eventData: z
          .string()
          .min(0)
          .max(12000)
          .meta({ description: 'A short description of the event.' })
          .exactOptional(),
        eventId: z
          .string()
          .min(0)
          .max(50)
          .meta({
            description:
              "The ID of the event to update. You can use <code>ListTimelineEvents</code> to find an event's ID.",
          }),
        eventReferences: z
          .array(EventReferenceSchema)
          .min(0)
          .max(10)
          .meta({
            description:
              "<p>Updates all existing references in a <code>TimelineEvent</code>. A reference is an Amazon Web Services resource involved or associated with the incident. To specify a reference, enter its Amazon Resource Name (ARN). You can also specify a related item associated with that resource. For example, to specify an Amazon DynamoDB (DynamoDB) table as a resource, use its ARN. You can also specify an Amazon CloudWatch metric associated with the DynamoDB table as a related item.</p> <important> <p>This update action overrides all existing references. If you want to keep existing references, you must specify them in the call. If you don't, this action removes any existing references and enters only new references.</p> </important>",
          })
          .exactOptional(),
        eventTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The time that the event occurred.' })
          .exactOptional(),
        eventType: z
          .string()
          .min(0)
          .max(100)
          .meta({
            description:
              'The type of event. You can update events of type <code>Custom Event</code>.',
          })
          .exactOptional(),
        incidentRecordArn: z
          .string()
          .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .min(0)
          .max(1000)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
          }),
      }),
    )
    .output(UpdateTimelineEventOutputSchema),
}

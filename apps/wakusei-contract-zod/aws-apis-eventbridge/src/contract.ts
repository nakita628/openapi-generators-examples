import { oc } from '@orpc/contract'
import {
  ActivateEventSourceRequestSchema,
  CancelReplayRequestSchema,
  CancelReplayResponseSchema,
  CreateApiDestinationRequestSchema,
  CreateApiDestinationResponseSchema,
  CreateArchiveRequestSchema,
  CreateArchiveResponseSchema,
  CreateConnectionRequestSchema,
  CreateConnectionResponseSchema,
  CreateEndpointRequestSchema,
  CreateEndpointResponseSchema,
  CreateEventBusRequestSchema,
  CreateEventBusResponseSchema,
  CreatePartnerEventSourceRequestSchema,
  CreatePartnerEventSourceResponseSchema,
  DeactivateEventSourceRequestSchema,
  DeauthorizeConnectionRequestSchema,
  DeauthorizeConnectionResponseSchema,
  DeleteApiDestinationRequestSchema,
  DeleteApiDestinationResponseSchema,
  DeleteArchiveRequestSchema,
  DeleteArchiveResponseSchema,
  DeleteConnectionRequestSchema,
  DeleteConnectionResponseSchema,
  DeleteEndpointRequestSchema,
  DeleteEndpointResponseSchema,
  DeleteEventBusRequestSchema,
  DeletePartnerEventSourceRequestSchema,
  DeleteRuleRequestSchema,
  DescribeApiDestinationRequestSchema,
  DescribeApiDestinationResponseSchema,
  DescribeArchiveRequestSchema,
  DescribeArchiveResponseSchema,
  DescribeConnectionRequestSchema,
  DescribeConnectionResponseSchema,
  DescribeEndpointRequestSchema,
  DescribeEndpointResponseSchema,
  DescribeEventBusRequestSchema,
  DescribeEventBusResponseSchema,
  DescribeEventSourceRequestSchema,
  DescribeEventSourceResponseSchema,
  DescribePartnerEventSourceRequestSchema,
  DescribePartnerEventSourceResponseSchema,
  DescribeReplayRequestSchema,
  DescribeReplayResponseSchema,
  DescribeRuleRequestSchema,
  DescribeRuleResponseSchema,
  DisableRuleRequestSchema,
  EnableRuleRequestSchema,
  ListApiDestinationsRequestSchema,
  ListApiDestinationsResponseSchema,
  ListArchivesRequestSchema,
  ListArchivesResponseSchema,
  ListConnectionsRequestSchema,
  ListConnectionsResponseSchema,
  ListEndpointsRequestSchema,
  ListEndpointsResponseSchema,
  ListEventBusesRequestSchema,
  ListEventBusesResponseSchema,
  ListEventSourcesRequestSchema,
  ListEventSourcesResponseSchema,
  ListPartnerEventSourceAccountsRequestSchema,
  ListPartnerEventSourceAccountsResponseSchema,
  ListPartnerEventSourcesRequestSchema,
  ListPartnerEventSourcesResponseSchema,
  ListReplaysRequestSchema,
  ListReplaysResponseSchema,
  ListRuleNamesByTargetRequestSchema,
  ListRuleNamesByTargetResponseSchema,
  ListRulesRequestSchema,
  ListRulesResponseSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  ListTargetsByRuleRequestSchema,
  ListTargetsByRuleResponseSchema,
  PutEventsRequestSchema,
  PutEventsResponseSchema,
  PutPartnerEventsRequestSchema,
  PutPartnerEventsResponseSchema,
  PutPermissionRequestSchema,
  PutRuleRequestSchema,
  PutRuleResponseSchema,
  PutTargetsRequestSchema,
  PutTargetsResponseSchema,
  RemovePermissionRequestSchema,
  RemoveTargetsRequestSchema,
  RemoveTargetsResponseSchema,
  StartReplayRequestSchema,
  StartReplayResponseSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TestEventPatternRequestSchema,
  TestEventPatternResponseSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  UpdateApiDestinationRequestSchema,
  UpdateApiDestinationResponseSchema,
  UpdateArchiveRequestSchema,
  UpdateArchiveResponseSchema,
  UpdateConnectionRequestSchema,
  UpdateConnectionResponseSchema,
  UpdateEndpointRequestSchema,
  UpdateEndpointResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetAWSEventsActivateEventSource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.ActivateEventSource',
      description:
        'Activates a partner event source that has been deactivated. Once activated, your matching event bus will start receiving events from the event source.',
      successDescription: 'Success',
    })
    .input(ActivateEventSourceRequestSchema),
  postXAmzTargetAWSEventsCancelReplay: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.CancelReplay',
      description: 'Cancels the specified replay.',
      successDescription: 'Success',
    })
    .input(CancelReplayRequestSchema)
    .output(CancelReplayResponseSchema),
  postXAmzTargetAWSEventsCreateApiDestination: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.CreateApiDestination',
      description:
        'Creates an API destination, which is an HTTP invocation endpoint configured as a target for events.',
      successDescription: 'Success',
    })
    .input(CreateApiDestinationRequestSchema)
    .output(CreateApiDestinationResponseSchema),
  postXAmzTargetAWSEventsCreateArchive: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.CreateArchive',
      description:
        'Creates an archive of events with the specified settings. When you create an archive, incoming events might not immediately start being sent to the archive. Allow a short period of time for changes to take effect. If you do not specify a pattern to filter events sent to the archive, all events are sent to the archive except replayed events. Replayed events are not sent to an archive.',
      successDescription: 'Success',
    })
    .input(CreateArchiveRequestSchema)
    .output(CreateArchiveResponseSchema),
  postXAmzTargetAWSEventsCreateConnection: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.CreateConnection',
      description:
        'Creates a connection. A connection defines the authorization type and credentials to use for authorization with an API destination HTTP endpoint.',
      successDescription: 'Success',
    })
    .input(CreateConnectionRequestSchema)
    .output(CreateConnectionResponseSchema),
  postXAmzTargetAWSEventsCreateEndpoint: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.CreateEndpoint',
      description:
        'Creates a global endpoint. Global endpoints improve your application\'s availability by making it regional-fault tolerant. To do this, you define a primary and secondary Region with event buses in each Region. You also create a Amazon Route 53 health check that will tell EventBridge to route events to the secondary Region when an "unhealthy" state is encountered and events will be routed back to the primary Region when the health check reports a "healthy" state.',
      successDescription: 'Success',
    })
    .input(CreateEndpointRequestSchema)
    .output(CreateEndpointResponseSchema),
  postXAmzTargetAWSEventsCreateEventBus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.CreateEventBus',
      description:
        'Creates a new event bus within your account. This can be a custom event bus which you can use to receive events from your custom applications and services, or it can be a partner event bus which can be matched to a partner event source.',
      successDescription: 'Success',
    })
    .input(CreateEventBusRequestSchema)
    .output(CreateEventBusResponseSchema),
  postXAmzTargetAWSEventsCreatePartnerEventSource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.CreatePartnerEventSource',
      description:
        "<p>Called by an SaaS partner to create a partner event source. This operation is not used by Amazon Web Services customers.</p> <p>Each partner event source can be used by one Amazon Web Services account to create a matching partner event bus in that Amazon Web Services account. A SaaS partner must create one partner event source for each Amazon Web Services account that wants to receive those event types. </p> <p>A partner event source creates events based on resources within the SaaS partner's service or application.</p> <p>An Amazon Web Services account that creates a partner event bus that matches the partner event source can use that event bus to receive events from the partner, and then process them using Amazon Web Services Events rules and targets.</p> <p>Partner event source names follow this format:</p> <p> <code> <i>partner_name</i>/<i>event_namespace</i>/<i>event_name</i> </code> </p> <p> <i>partner_name</i> is determined during partner registration and identifies the partner to Amazon Web Services customers. <i>event_namespace</i> is determined by the partner and is a way for the partner to categorize their events. <i>event_name</i> is determined by the partner, and should uniquely identify an event-generating resource within the partner system. The combination of <i>event_namespace</i> and <i>event_name</i> should help Amazon Web Services customers decide whether to create an event bus to receive these events.</p>",
      successDescription: 'Success',
    })
    .input(CreatePartnerEventSourceRequestSchema)
    .output(CreatePartnerEventSourceResponseSchema),
  postXAmzTargetAWSEventsDeactivateEventSource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.DeactivateEventSource',
      description:
        '<p>You can use this operation to temporarily stop receiving events from the specified partner event source. The matching event bus is not deleted. </p> <p>When you deactivate a partner event source, the source goes into PENDING state. If it remains in PENDING state for more than two weeks, it is deleted.</p> <p>To activate a deactivated partner event source, use <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_ActivateEventSource.html">ActivateEventSource</a>.</p>',
      successDescription: 'Success',
    })
    .input(DeactivateEventSourceRequestSchema),
  postXAmzTargetAWSEventsDeauthorizeConnection: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.DeauthorizeConnection',
      description:
        'Removes all authorization parameters from the connection. This lets you remove the secret from the connection so you can reuse it without having to create a new connection.',
      successDescription: 'Success',
    })
    .input(DeauthorizeConnectionRequestSchema)
    .output(DeauthorizeConnectionResponseSchema),
  postXAmzTargetAWSEventsDeleteApiDestination: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.DeleteApiDestination',
      description: 'Deletes the specified API destination.',
      successDescription: 'Success',
    })
    .input(DeleteApiDestinationRequestSchema)
    .output(DeleteApiDestinationResponseSchema),
  postXAmzTargetAWSEventsDeleteArchive: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.DeleteArchive',
      description: 'Deletes the specified archive.',
      successDescription: 'Success',
    })
    .input(DeleteArchiveRequestSchema)
    .output(DeleteArchiveResponseSchema),
  postXAmzTargetAWSEventsDeleteConnection: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.DeleteConnection',
      description: 'Deletes a connection.',
      successDescription: 'Success',
    })
    .input(DeleteConnectionRequestSchema)
    .output(DeleteConnectionResponseSchema),
  postXAmzTargetAWSEventsDeleteEndpoint: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.DeleteEndpoint',
      description:
        'Delete an existing global endpoint. For more information about global endpoints, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-global-endpoints.html">Making applications Regional-fault tolerant with global endpoints and event replication</a> in the Amazon EventBridge User Guide.',
      successDescription: 'Success',
    })
    .input(DeleteEndpointRequestSchema)
    .output(DeleteEndpointResponseSchema),
  postXAmzTargetAWSEventsDeleteEventBus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.DeleteEventBus',
      description:
        "Deletes the specified custom event bus or partner event bus. All rules associated with this event bus need to be deleted. You can't delete your account's default event bus.",
      successDescription: 'Success',
    })
    .input(DeleteEventBusRequestSchema),
  postXAmzTargetAWSEventsDeletePartnerEventSource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.DeletePartnerEventSource',
      description:
        '<p>This operation is used by SaaS partners to delete a partner event source. This operation is not used by Amazon Web Services customers.</p> <p>When you delete an event source, the status of the corresponding partner event bus in the Amazon Web Services customer account becomes DELETED.</p> <p/>',
      successDescription: 'Success',
    })
    .input(DeletePartnerEventSourceRequestSchema),
  postXAmzTargetAWSEventsDeleteRule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.DeleteRule',
      description:
        '<p>Deletes the specified rule.</p> <p>Before you can delete the rule, you must remove all targets, using <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_RemoveTargets.html">RemoveTargets</a>.</p> <p>When you delete a rule, incoming events might continue to match to the deleted rule. Allow a short period of time for changes to take effect.</p> <p>If you call delete rule multiple times for the same rule, all calls will succeed. When you call delete rule for a non-existent custom eventbus, <code>ResourceNotFoundException</code> is returned.</p> <p>Managed rules are rules created and managed by another Amazon Web Services service on your behalf. These rules are created by those other Amazon Web Services services to support functionality in those services. You can delete these rules using the <code>Force</code> option, but you should do so only if you are sure the other service is not still using that rule.</p>',
      successDescription: 'Success',
    })
    .input(DeleteRuleRequestSchema),
  postXAmzTargetAWSEventsDescribeApiDestination: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.DescribeApiDestination',
      description: 'Retrieves details about an API destination.',
      successDescription: 'Success',
    })
    .input(DescribeApiDestinationRequestSchema)
    .output(DescribeApiDestinationResponseSchema),
  postXAmzTargetAWSEventsDescribeArchive: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.DescribeArchive',
      description: 'Retrieves details about an archive.',
      successDescription: 'Success',
    })
    .input(DescribeArchiveRequestSchema)
    .output(DescribeArchiveResponseSchema),
  postXAmzTargetAWSEventsDescribeConnection: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.DescribeConnection',
      description: 'Retrieves details about a connection.',
      successDescription: 'Success',
    })
    .input(DescribeConnectionRequestSchema)
    .output(DescribeConnectionResponseSchema),
  postXAmzTargetAWSEventsDescribeEndpoint: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.DescribeEndpoint',
      description:
        'Get the information about an existing global endpoint. For more information about global endpoints, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-global-endpoints.html">Making applications Regional-fault tolerant with global endpoints and event replication</a> in the Amazon EventBridge User Guide..',
      successDescription: 'Success',
    })
    .input(DescribeEndpointRequestSchema)
    .output(DescribeEndpointResponseSchema),
  postXAmzTargetAWSEventsDescribeEventBus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.DescribeEventBus',
      description:
        '<p>Displays details about an event bus in your account. This can include the external Amazon Web Services accounts that are permitted to write events to your default event bus, and the associated policy. For custom event buses and partner event buses, it displays the name, ARN, policy, state, and creation time.</p> <p> To enable your account to receive events from other accounts on its default event bus, use <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_PutPermission.html">PutPermission</a>.</p> <p>For more information about partner event buses, see <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_CreateEventBus.html">CreateEventBus</a>.</p>',
      successDescription: 'Success',
    })
    .input(DescribeEventBusRequestSchema)
    .output(DescribeEventBusResponseSchema),
  postXAmzTargetAWSEventsDescribeEventSource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.DescribeEventSource',
      description:
        'This operation lists details about a partner event source that is shared with your account.',
      successDescription: 'Success',
    })
    .input(DescribeEventSourceRequestSchema)
    .output(DescribeEventSourceResponseSchema),
  postXAmzTargetAWSEventsDescribePartnerEventSource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.DescribePartnerEventSource',
      description:
        'An SaaS partner can use this operation to list details about a partner event source that they have created. Amazon Web Services customers do not use this operation. Instead, Amazon Web Services customers can use <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_DescribeEventSource.html">DescribeEventSource</a> to see details about a partner event source that is shared with them.',
      successDescription: 'Success',
    })
    .input(DescribePartnerEventSourceRequestSchema)
    .output(DescribePartnerEventSourceResponseSchema),
  postXAmzTargetAWSEventsDescribeReplay: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.DescribeReplay',
      description:
        'Retrieves details about a replay. Use <code>DescribeReplay</code> to determine the progress of a running replay. A replay processes events to replay based on the time in the event, and replays them using 1 minute intervals. If you use <code>StartReplay</code> and specify an <code>EventStartTime</code> and an <code>EventEndTime</code> that covers a 20 minute time range, the events are replayed from the first minute of that 20 minute range first. Then the events from the second minute are replayed. You can use <code>DescribeReplay</code> to determine the progress of a replay. The value returned for <code>EventLastReplayedTime</code> indicates the time within the specified time range associated with the last event replayed.',
      successDescription: 'Success',
    })
    .input(DescribeReplayRequestSchema)
    .output(DescribeReplayResponseSchema),
  postXAmzTargetAWSEventsDescribeRule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.DescribeRule',
      description:
        '<p>Describes the specified rule.</p> <p>DescribeRule does not list the targets of a rule. To see the targets associated with a rule, use <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_ListTargetsByRule.html">ListTargetsByRule</a>.</p>',
      successDescription: 'Success',
    })
    .input(DescribeRuleRequestSchema)
    .output(DescribeRuleResponseSchema),
  postXAmzTargetAWSEventsDisableRule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.DisableRule',
      description:
        "<p>Disables the specified rule. A disabled rule won't match any events, and won't self-trigger if it has a schedule expression.</p> <p>When you disable a rule, incoming events might continue to match to the disabled rule. Allow a short period of time for changes to take effect.</p>",
      successDescription: 'Success',
    })
    .input(DisableRuleRequestSchema),
  postXAmzTargetAWSEventsEnableRule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.EnableRule',
      description:
        '<p>Enables the specified rule. If the rule does not exist, the operation fails.</p> <p>When you enable a rule, incoming events might not immediately start matching to a newly enabled rule. Allow a short period of time for changes to take effect.</p>',
      successDescription: 'Success',
    })
    .input(EnableRuleRequestSchema),
  postXAmzTargetAWSEventsListApiDestinations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.ListApiDestinations',
      description: 'Retrieves a list of API destination in the account in the current Region.',
      successDescription: 'Success',
    })
    .input(ListApiDestinationsRequestSchema)
    .output(ListApiDestinationsResponseSchema),
  postXAmzTargetAWSEventsListArchives: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.ListArchives',
      description:
        'Lists your archives. You can either list all the archives or you can provide a prefix to match to the archive names. Filter parameters are exclusive.',
      successDescription: 'Success',
    })
    .input(ListArchivesRequestSchema)
    .output(ListArchivesResponseSchema),
  postXAmzTargetAWSEventsListConnections: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.ListConnections',
      description: 'Retrieves a list of connections from the account.',
      successDescription: 'Success',
    })
    .input(ListConnectionsRequestSchema)
    .output(ListConnectionsResponseSchema),
  postXAmzTargetAWSEventsListEndpoints: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.ListEndpoints',
      description:
        'List the global endpoints associated with this account. For more information about global endpoints, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-global-endpoints.html">Making applications Regional-fault tolerant with global endpoints and event replication</a> in the Amazon EventBridge User Guide..',
      successDescription: 'Success',
    })
    .input(ListEndpointsRequestSchema)
    .output(ListEndpointsResponseSchema),
  postXAmzTargetAWSEventsListEventBuses: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.ListEventBuses',
      description:
        'Lists all the event buses in your account, including the default event bus, custom event buses, and partner event buses.',
      successDescription: 'Success',
    })
    .input(ListEventBusesRequestSchema)
    .output(ListEventBusesResponseSchema),
  postXAmzTargetAWSEventsListEventSources: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.ListEventSources',
      description:
        'You can use this to see all the partner event sources that have been shared with your Amazon Web Services account. For more information about partner event sources, see <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_CreateEventBus.html">CreateEventBus</a>.',
      successDescription: 'Success',
    })
    .input(ListEventSourcesRequestSchema)
    .output(ListEventSourcesResponseSchema),
  postXAmzTargetAWSEventsListPartnerEventSourceAccounts: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.ListPartnerEventSourceAccounts',
      description:
        'An SaaS partner can use this operation to display the Amazon Web Services account ID that a particular partner event source name is associated with. This operation is not used by Amazon Web Services customers.',
      successDescription: 'Success',
    })
    .input(ListPartnerEventSourceAccountsRequestSchema)
    .output(ListPartnerEventSourceAccountsResponseSchema),
  postXAmzTargetAWSEventsListPartnerEventSources: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.ListPartnerEventSources',
      description:
        'An SaaS partner can use this operation to list all the partner event source names that they have created. This operation is not used by Amazon Web Services customers.',
      successDescription: 'Success',
    })
    .input(ListPartnerEventSourcesRequestSchema)
    .output(ListPartnerEventSourcesResponseSchema),
  postXAmzTargetAWSEventsListReplays: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.ListReplays',
      description:
        'Lists your replays. You can either list all the replays or you can provide a prefix to match to the replay names. Filter parameters are exclusive.',
      successDescription: 'Success',
    })
    .input(ListReplaysRequestSchema)
    .output(ListReplaysResponseSchema),
  postXAmzTargetAWSEventsListRuleNamesByTarget: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.ListRuleNamesByTarget',
      description:
        'Lists the rules for the specified target. You can see which of the rules in Amazon EventBridge can invoke a specific target in your account.',
      successDescription: 'Success',
    })
    .input(ListRuleNamesByTargetRequestSchema)
    .output(ListRuleNamesByTargetResponseSchema),
  postXAmzTargetAWSEventsListRules: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.ListRules',
      description:
        '<p>Lists your Amazon EventBridge rules. You can either list all the rules or you can provide a prefix to match to the rule names.</p> <p>ListRules does not list the targets of a rule. To see the targets associated with a rule, use <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_ListTargetsByRule.html">ListTargetsByRule</a>.</p>',
      successDescription: 'Success',
    })
    .input(ListRulesRequestSchema)
    .output(ListRulesResponseSchema),
  postXAmzTargetAWSEventsListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.ListTagsForResource',
      description:
        'Displays the tags associated with an EventBridge resource. In EventBridge, rules and event buses can be tagged.',
      successDescription: 'Success',
    })
    .input(ListTagsForResourceRequestSchema)
    .output(ListTagsForResourceResponseSchema),
  postXAmzTargetAWSEventsListTargetsByRule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.ListTargetsByRule',
      description: 'Lists the targets assigned to the specified rule.',
      successDescription: 'Success',
    })
    .input(ListTargetsByRuleRequestSchema)
    .output(ListTargetsByRuleResponseSchema),
  postXAmzTargetAWSEventsPutEvents: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.PutEvents',
      description:
        '<p>Sends custom events to Amazon EventBridge so that they can be matched to rules.</p> <note> <p>PutEvents will only process nested JSON up to 1100 levels deep.</p> </note>',
      successDescription: 'Success',
    })
    .input(PutEventsRequestSchema)
    .output(PutEventsResponseSchema),
  postXAmzTargetAWSEventsPutPartnerEvents: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.PutPartnerEvents',
      description:
        "This is used by SaaS partners to write events to a customer's partner event bus. Amazon Web Services customers do not use this operation.",
      successDescription: 'Success',
    })
    .input(PutPartnerEventsRequestSchema)
    .output(PutPartnerEventsResponseSchema),
  postXAmzTargetAWSEventsPutPermission: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.PutPermission',
      description:
        '<p>Running <code>PutPermission</code> permits the specified Amazon Web Services account or Amazon Web Services organization to put events to the specified <i>event bus</i>. Amazon EventBridge (CloudWatch Events) rules in your account are triggered by these events arriving to an event bus in your account. </p> <p>For another account to send events to your account, that external account must have an EventBridge rule with your account\'s event bus as a target.</p> <p>To enable multiple Amazon Web Services accounts to put events to your event bus, run <code>PutPermission</code> once for each of these accounts. Or, if all the accounts are members of the same Amazon Web Services organization, you can run <code>PutPermission</code> once specifying <code>Principal</code> as "*" and specifying the Amazon Web Services organization ID in <code>Condition</code>, to grant permissions to all accounts in that organization.</p> <p>If you grant permissions using an organization, then accounts in that organization must specify a <code>RoleArn</code> with proper permissions when they use <code>PutTarget</code> to add your account\'s event bus as a target. For more information, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eventbridge-cross-account-event-delivery.html">Sending and Receiving Events Between Amazon Web Services Accounts</a> in the <i>Amazon EventBridge User Guide</i>.</p> <p>The permission policy on the event bus cannot exceed 10 KB in size.</p>',
      successDescription: 'Success',
    })
    .input(PutPermissionRequestSchema),
  postXAmzTargetAWSEventsPutRule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.PutRule',
      description:
        '<p>Creates or updates the specified rule. Rules are enabled by default, or based on value of the state. You can disable a rule using <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_DisableRule.html">DisableRule</a>.</p> <p>A single rule watches for events from a single event bus. Events generated by Amazon Web Services services go to your account\'s default event bus. Events generated by SaaS partner services or applications go to the matching partner event bus. If you have custom applications or services, you can specify whether their events go to your default event bus or a custom event bus that you have created. For more information, see <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_CreateEventBus.html">CreateEventBus</a>.</p> <p>If you are updating an existing rule, the rule is replaced with what you specify in this <code>PutRule</code> command. If you omit arguments in <code>PutRule</code>, the old values for those arguments are not kept. Instead, they are replaced with null values.</p> <p>When you create or update a rule, incoming events might not immediately start matching to new or updated rules. Allow a short period of time for changes to take effect.</p> <p>A rule must contain at least an EventPattern or ScheduleExpression. Rules with EventPatterns are triggered when a matching event is observed. Rules with ScheduleExpressions self-trigger based on the given schedule. A rule can have both an EventPattern and a ScheduleExpression, in which case the rule triggers on matching events as well as on a schedule.</p> <p>When you initially create a rule, you can optionally assign one or more tags to the rule. Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only rules with certain tag values. To use the <code>PutRule</code> operation and assign tags, you must have both the <code>events:PutRule</code> and <code>events:TagResource</code> permissions.</p> <p>If you are updating an existing rule, any tags you specify in the <code>PutRule</code> operation are ignored. To update the tags of an existing rule, use <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_TagResource.html">TagResource</a> and <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_UntagResource.html">UntagResource</a>.</p> <p>Most services in Amazon Web Services treat : or / as the same character in Amazon Resource Names (ARNs). However, EventBridge uses an exact match in event patterns and rules. Be sure to use the correct ARN characters when creating event patterns so that they match the ARN syntax in the event you want to match.</p> <p>In EventBridge, it is possible to create rules that lead to infinite loops, where a rule is fired repeatedly. For example, a rule might detect that ACLs have changed on an S3 bucket, and trigger software to change them to the desired state. If the rule is not written carefully, the subsequent change to the ACLs fires the rule again, creating an infinite loop.</p> <p>To prevent this, write the rules so that the triggered actions do not re-fire the same rule. For example, your rule could fire only if ACLs are found to be in a bad state, instead of after any change. </p> <p>An infinite loop can quickly cause higher than expected charges. We recommend that you use budgeting, which alerts you when charges exceed your specified limit. For more information, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/budgets-managing-costs.html">Managing Your Costs with Budgets</a>.</p>',
      successDescription: 'Success',
    })
    .input(PutRuleRequestSchema)
    .output(PutRuleResponseSchema),
  postXAmzTargetAWSEventsPutTargets: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.PutTargets',
      description:
        '<p>Adds the specified targets to the specified rule, or updates the targets if they are already associated with the rule.</p> <p>Targets are the resources that are invoked when a rule is triggered.</p> <note> <p>Each rule can have up to five (5) targets associated with it at one time.</p> </note> <p>You can configure the following as targets for Events:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-api-destinations.html">API destination</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-api-gateway-target.html">API Gateway</a> </p> </li> <li> <p>Batch job queue</p> </li> <li> <p>CloudWatch group</p> </li> <li> <p>CodeBuild project</p> </li> <li> <p>CodePipeline</p> </li> <li> <p>EC2 <code>CreateSnapshot</code> API call</p> </li> <li> <p>EC2 Image Builder</p> </li> <li> <p>EC2 <code>RebootInstances</code> API call</p> </li> <li> <p>EC2 <code>StopInstances</code> API call</p> </li> <li> <p>EC2 <code>TerminateInstances</code> API call</p> </li> <li> <p>ECS task</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-cross-account.html">Event bus in a different account or Region</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-bus-to-bus.html">Event bus in the same account and Region</a> </p> </li> <li> <p>Firehose delivery stream</p> </li> <li> <p>Glue workflow</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/incident-manager/latest/userguide/incident-creation.html#incident-tracking-auto-eventbridge">Incident Manager response plan</a> </p> </li> <li> <p>Inspector assessment template</p> </li> <li> <p>Kinesis stream</p> </li> <li> <p>Lambda function</p> </li> <li> <p>Redshift cluster</p> </li> <li> <p>Redshift Serverless workgroup</p> </li> <li> <p>SageMaker Pipeline</p> </li> <li> <p>SNS topic</p> </li> <li> <p>SQS queue</p> </li> <li> <p>Step Functions state machine</p> </li> <li> <p>Systems Manager Automation</p> </li> <li> <p>Systems Manager OpsItem</p> </li> <li> <p>Systems Manager Run Command</p> </li> </ul> <p>Creating rules with built-in targets is supported only in the Amazon Web Services Management Console. The built-in targets are <code>EC2 CreateSnapshot API call</code>, <code>EC2 RebootInstances API call</code>, <code>EC2 StopInstances API call</code>, and <code>EC2 TerminateInstances API call</code>. </p> <p>For some target types, <code>PutTargets</code> provides target-specific parameters. If the target is a Kinesis data stream, you can optionally specify which shard the event goes to by using the <code>KinesisParameters</code> argument. To invoke a command on multiple EC2 instances with one rule, you can use the <code>RunCommandParameters</code> field.</p> <p>To be able to make API calls against the resources that you own, Amazon EventBridge needs the appropriate permissions. For Lambda and Amazon SNS resources, EventBridge relies on resource-based policies. For EC2 instances, Kinesis Data Streams, Step Functions state machines and API Gateway APIs, EventBridge relies on IAM roles that you specify in the <code>RoleARN</code> argument in <code>PutTargets</code>. For more information, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/auth-and-access-control-eventbridge.html">Authentication and Access Control</a> in the <i>Amazon EventBridge User Guide</i>.</p> <p>If another Amazon Web Services account is in the same region and has granted you permission (using <code>PutPermission</code>), you can send events to that account. Set that account\'s event bus as a target of the rules in your account. To send the matched events to the other account, specify that account\'s event bus as the <code>Arn</code> value when you run <code>PutTargets</code>. If your account sends events to another account, your account is charged for each sent event. Each event sent to another account is charged as a custom event. The account receiving the event is not charged. For more information, see <a href="http://aws.amazon.com/eventbridge/pricing/">Amazon EventBridge Pricing</a>.</p> <note> <p> <code>Input</code>, <code>InputPath</code>, and <code>InputTransformer</code> are not available with <code>PutTarget</code> if the target is an event bus of a different Amazon Web Services account.</p> </note> <p>If you are setting the event bus of another account as the target, and that account granted permission to your account through an organization instead of directly by the account ID, then you must specify a <code>RoleArn</code> with proper permissions in the <code>Target</code> structure. For more information, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eventbridge-cross-account-event-delivery.html">Sending and Receiving Events Between Amazon Web Services Accounts</a> in the <i>Amazon EventBridge User Guide</i>.</p> <p>For more information about enabling cross-account events, see <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_PutPermission.html">PutPermission</a>.</p> <p> <b>Input</b>, <b>InputPath</b>, and <b>InputTransformer</b> are mutually exclusive and optional parameters of a target. When a rule is triggered due to a matched event:</p> <ul> <li> <p>If none of the following arguments are specified for a target, then the entire event is passed to the target in JSON format (unless the target is Amazon EC2 Run Command or Amazon ECS task, in which case nothing from the event is passed to the target).</p> </li> <li> <p>If <b>Input</b> is specified in the form of valid JSON, then the matched event is overridden with this constant.</p> </li> <li> <p>If <b>InputPath</b> is specified in the form of JSONPath (for example, <code>$.detail</code>), then only the part of the event specified in the path is passed to the target (for example, only the detail part of the event is passed).</p> </li> <li> <p>If <b>InputTransformer</b> is specified, then one or more specified JSONPaths are extracted from the event and used as values in a template that you specify as the input to the target.</p> </li> </ul> <p>When you specify <code>InputPath</code> or <code>InputTransformer</code>, you must use JSON dot notation, not bracket notation.</p> <p>When you add targets to a rule and the associated rule triggers soon after, new or updated targets might not be immediately invoked. Allow a short period of time for changes to take effect.</p> <p>This action can partially fail if too many requests are made at the same time. If that happens, <code>FailedEntryCount</code> is non-zero in the response and each entry in <code>FailedEntries</code> provides the ID of the failed target and the error code.</p>',
      successDescription: 'Success',
    })
    .input(PutTargetsRequestSchema)
    .output(PutTargetsResponseSchema),
  postXAmzTargetAWSEventsRemovePermission: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.RemovePermission',
      description:
        'Revokes the permission of another Amazon Web Services account to be able to put events to the specified event bus. Specify the account to revoke by the <code>StatementId</code> value that you associated with the account when you granted it permission with <code>PutPermission</code>. You can find the <code>StatementId</code> by using <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_DescribeEventBus.html">DescribeEventBus</a>.',
      successDescription: 'Success',
    })
    .input(RemovePermissionRequestSchema),
  postXAmzTargetAWSEventsRemoveTargets: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.RemoveTargets',
      description:
        "<p>Removes the specified targets from the specified rule. When the rule is triggered, those targets are no longer be invoked.</p> <note> <p>A successful execution of <code>RemoveTargets</code> doesn't guarantee all targets are removed from the rule, it means that the target(s) listed in the request are removed.</p> </note> <p>When you remove a target, when the associated rule triggers, removed targets might continue to be invoked. Allow a short period of time for changes to take effect.</p> <p>This action can partially fail if too many requests are made at the same time. If that happens, <code>FailedEntryCount</code> is non-zero in the response and each entry in <code>FailedEntries</code> provides the ID of the failed target and the error code.</p>",
      successDescription: 'Success',
    })
    .input(RemoveTargetsRequestSchema)
    .output(RemoveTargetsResponseSchema),
  postXAmzTargetAWSEventsStartReplay: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.StartReplay',
      description:
        'Starts the specified replay. Events are not necessarily replayed in the exact same order that they were added to the archive. A replay processes events to replay based on the time in the event, and replays them using 1 minute intervals. If you specify an <code>EventStartTime</code> and an <code>EventEndTime</code> that covers a 20 minute time range, the events are replayed from the first minute of that 20 minute range first. Then the events from the second minute are replayed. You can use <code>DescribeReplay</code> to determine the progress of a replay. The value returned for <code>EventLastReplayedTime</code> indicates the time within the specified time range associated with the last event replayed.',
      successDescription: 'Success',
    })
    .input(StartReplayRequestSchema)
    .output(StartReplayResponseSchema),
  postXAmzTargetAWSEventsTagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.TagResource',
      description:
        "<p>Assigns one or more tags (key-value pairs) to the specified EventBridge resource. Tags can help you organize and categorize your resources. You can also use them to scope user permissions by granting a user permission to access or change only resources with certain tag values. In EventBridge, rules and event buses can be tagged.</p> <p>Tags don't have any semantic meaning to Amazon Web Services and are interpreted strictly as strings of characters.</p> <p>You can use the <code>TagResource</code> action with a resource that already has tags. If you specify a new tag key, this tag is appended to the list of tags associated with the resource. If you specify a tag key that is already associated with the resource, the new tag value that you specify replaces the previous value for that tag.</p> <p>You can associate as many as 50 tags with a resource.</p>",
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema),
  postXAmzTargetAWSEventsTestEventPattern: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.TestEventPattern',
      description:
        '<p>Tests whether the specified event pattern matches the provided event.</p> <p>Most services in Amazon Web Services treat : or / as the same character in Amazon Resource Names (ARNs). However, EventBridge uses an exact match in event patterns and rules. Be sure to use the correct ARN characters when creating event patterns so that they match the ARN syntax in the event you want to match.</p>',
      successDescription: 'Success',
    })
    .input(TestEventPatternRequestSchema)
    .output(TestEventPatternResponseSchema),
  postXAmzTargetAWSEventsUntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.UntagResource',
      description:
        'Removes one or more tags from the specified EventBridge resource. In Amazon EventBridge (CloudWatch Events), rules and event buses can be tagged.',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema),
  postXAmzTargetAWSEventsUpdateApiDestination: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.UpdateApiDestination',
      description: 'Updates an API destination.',
      successDescription: 'Success',
    })
    .input(UpdateApiDestinationRequestSchema)
    .output(UpdateApiDestinationResponseSchema),
  postXAmzTargetAWSEventsUpdateArchive: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.UpdateArchive',
      description: 'Updates the specified archive.',
      successDescription: 'Success',
    })
    .input(UpdateArchiveRequestSchema)
    .output(UpdateArchiveResponseSchema),
  postXAmzTargetAWSEventsUpdateConnection: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.UpdateConnection',
      description: 'Updates settings for a connection.',
      successDescription: 'Success',
    })
    .input(UpdateConnectionRequestSchema)
    .output(UpdateConnectionResponseSchema),
  postXAmzTargetAWSEventsUpdateEndpoint: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEvents.UpdateEndpoint',
      description:
        'Update an existing endpoint. For more information about global endpoints, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-global-endpoints.html">Making applications Regional-fault tolerant with global endpoints and event replication</a> in the Amazon EventBridge User Guide..',
      successDescription: 'Success',
    })
    .input(UpdateEndpointRequestSchema)
    .output(UpdateEndpointResponseSchema),
}

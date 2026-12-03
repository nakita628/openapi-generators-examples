import { initTRPC } from '@trpc/server'
import { XAmzTargetAWSEventsActivateEventSourceRouter } from './x-amz-target-aws-events-activate-event-source'
import { XAmzTargetAWSEventsCancelReplayRouter } from './x-amz-target-aws-events-cancel-replay'
import { XAmzTargetAWSEventsCreateApiDestinationRouter } from './x-amz-target-aws-events-create-api-destination'
import { XAmzTargetAWSEventsCreateArchiveRouter } from './x-amz-target-aws-events-create-archive'
import { XAmzTargetAWSEventsCreateConnectionRouter } from './x-amz-target-aws-events-create-connection'
import { XAmzTargetAWSEventsCreateEndpointRouter } from './x-amz-target-aws-events-create-endpoint'
import { XAmzTargetAWSEventsCreateEventBusRouter } from './x-amz-target-aws-events-create-event-bus'
import { XAmzTargetAWSEventsCreatePartnerEventSourceRouter } from './x-amz-target-aws-events-create-partner-event-source'
import { XAmzTargetAWSEventsDeactivateEventSourceRouter } from './x-amz-target-aws-events-deactivate-event-source'
import { XAmzTargetAWSEventsDeauthorizeConnectionRouter } from './x-amz-target-aws-events-deauthorize-connection'
import { XAmzTargetAWSEventsDeleteApiDestinationRouter } from './x-amz-target-aws-events-delete-api-destination'
import { XAmzTargetAWSEventsDeleteArchiveRouter } from './x-amz-target-aws-events-delete-archive'
import { XAmzTargetAWSEventsDeleteConnectionRouter } from './x-amz-target-aws-events-delete-connection'
import { XAmzTargetAWSEventsDeleteEndpointRouter } from './x-amz-target-aws-events-delete-endpoint'
import { XAmzTargetAWSEventsDeleteEventBusRouter } from './x-amz-target-aws-events-delete-event-bus'
import { XAmzTargetAWSEventsDeletePartnerEventSourceRouter } from './x-amz-target-aws-events-delete-partner-event-source'
import { XAmzTargetAWSEventsDeleteRuleRouter } from './x-amz-target-aws-events-delete-rule'
import { XAmzTargetAWSEventsDescribeApiDestinationRouter } from './x-amz-target-aws-events-describe-api-destination'
import { XAmzTargetAWSEventsDescribeArchiveRouter } from './x-amz-target-aws-events-describe-archive'
import { XAmzTargetAWSEventsDescribeConnectionRouter } from './x-amz-target-aws-events-describe-connection'
import { XAmzTargetAWSEventsDescribeEndpointRouter } from './x-amz-target-aws-events-describe-endpoint'
import { XAmzTargetAWSEventsDescribeEventBusRouter } from './x-amz-target-aws-events-describe-event-bus'
import { XAmzTargetAWSEventsDescribeEventSourceRouter } from './x-amz-target-aws-events-describe-event-source'
import { XAmzTargetAWSEventsDescribePartnerEventSourceRouter } from './x-amz-target-aws-events-describe-partner-event-source'
import { XAmzTargetAWSEventsDescribeReplayRouter } from './x-amz-target-aws-events-describe-replay'
import { XAmzTargetAWSEventsDescribeRuleRouter } from './x-amz-target-aws-events-describe-rule'
import { XAmzTargetAWSEventsDisableRuleRouter } from './x-amz-target-aws-events-disable-rule'
import { XAmzTargetAWSEventsEnableRuleRouter } from './x-amz-target-aws-events-enable-rule'
import { XAmzTargetAWSEventsListApiDestinationsRouter } from './x-amz-target-aws-events-list-api-destinations'
import { XAmzTargetAWSEventsListArchivesRouter } from './x-amz-target-aws-events-list-archives'
import { XAmzTargetAWSEventsListConnectionsRouter } from './x-amz-target-aws-events-list-connections'
import { XAmzTargetAWSEventsListEndpointsRouter } from './x-amz-target-aws-events-list-endpoints'
import { XAmzTargetAWSEventsListEventBusesRouter } from './x-amz-target-aws-events-list-event-buses'
import { XAmzTargetAWSEventsListEventSourcesRouter } from './x-amz-target-aws-events-list-event-sources'
import { XAmzTargetAWSEventsListPartnerEventSourceAccountsRouter } from './x-amz-target-aws-events-list-partner-event-source-accounts'
import { XAmzTargetAWSEventsListPartnerEventSourcesRouter } from './x-amz-target-aws-events-list-partner-event-sources'
import { XAmzTargetAWSEventsListReplaysRouter } from './x-amz-target-aws-events-list-replays'
import { XAmzTargetAWSEventsListRuleNamesByTargetRouter } from './x-amz-target-aws-events-list-rule-names-by-target'
import { XAmzTargetAWSEventsListRulesRouter } from './x-amz-target-aws-events-list-rules'
import { XAmzTargetAWSEventsListTagsForResourceRouter } from './x-amz-target-aws-events-list-tags-for-resource'
import { XAmzTargetAWSEventsListTargetsByRuleRouter } from './x-amz-target-aws-events-list-targets-by-rule'
import { XAmzTargetAWSEventsPutEventsRouter } from './x-amz-target-aws-events-put-events'
import { XAmzTargetAWSEventsPutPartnerEventsRouter } from './x-amz-target-aws-events-put-partner-events'
import { XAmzTargetAWSEventsPutPermissionRouter } from './x-amz-target-aws-events-put-permission'
import { XAmzTargetAWSEventsPutRuleRouter } from './x-amz-target-aws-events-put-rule'
import { XAmzTargetAWSEventsPutTargetsRouter } from './x-amz-target-aws-events-put-targets'
import { XAmzTargetAWSEventsRemovePermissionRouter } from './x-amz-target-aws-events-remove-permission'
import { XAmzTargetAWSEventsRemoveTargetsRouter } from './x-amz-target-aws-events-remove-targets'
import { XAmzTargetAWSEventsStartReplayRouter } from './x-amz-target-aws-events-start-replay'
import { XAmzTargetAWSEventsTagResourceRouter } from './x-amz-target-aws-events-tag-resource'
import { XAmzTargetAWSEventsTestEventPatternRouter } from './x-amz-target-aws-events-test-event-pattern'
import { XAmzTargetAWSEventsUntagResourceRouter } from './x-amz-target-aws-events-untag-resource'
import { XAmzTargetAWSEventsUpdateApiDestinationRouter } from './x-amz-target-aws-events-update-api-destination'
import { XAmzTargetAWSEventsUpdateArchiveRouter } from './x-amz-target-aws-events-update-archive'
import { XAmzTargetAWSEventsUpdateConnectionRouter } from './x-amz-target-aws-events-update-connection'
import { XAmzTargetAWSEventsUpdateEndpointRouter } from './x-amz-target-aws-events-update-endpoint'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAWSEventsActivateEventSource: XAmzTargetAWSEventsActivateEventSourceRouter,
  XAmzTargetAWSEventsCancelReplay: XAmzTargetAWSEventsCancelReplayRouter,
  XAmzTargetAWSEventsCreateApiDestination: XAmzTargetAWSEventsCreateApiDestinationRouter,
  XAmzTargetAWSEventsCreateArchive: XAmzTargetAWSEventsCreateArchiveRouter,
  XAmzTargetAWSEventsCreateConnection: XAmzTargetAWSEventsCreateConnectionRouter,
  XAmzTargetAWSEventsCreateEndpoint: XAmzTargetAWSEventsCreateEndpointRouter,
  XAmzTargetAWSEventsCreateEventBus: XAmzTargetAWSEventsCreateEventBusRouter,
  XAmzTargetAWSEventsCreatePartnerEventSource: XAmzTargetAWSEventsCreatePartnerEventSourceRouter,
  XAmzTargetAWSEventsDeactivateEventSource: XAmzTargetAWSEventsDeactivateEventSourceRouter,
  XAmzTargetAWSEventsDeauthorizeConnection: XAmzTargetAWSEventsDeauthorizeConnectionRouter,
  XAmzTargetAWSEventsDeleteApiDestination: XAmzTargetAWSEventsDeleteApiDestinationRouter,
  XAmzTargetAWSEventsDeleteArchive: XAmzTargetAWSEventsDeleteArchiveRouter,
  XAmzTargetAWSEventsDeleteConnection: XAmzTargetAWSEventsDeleteConnectionRouter,
  XAmzTargetAWSEventsDeleteEndpoint: XAmzTargetAWSEventsDeleteEndpointRouter,
  XAmzTargetAWSEventsDeleteEventBus: XAmzTargetAWSEventsDeleteEventBusRouter,
  XAmzTargetAWSEventsDeletePartnerEventSource: XAmzTargetAWSEventsDeletePartnerEventSourceRouter,
  XAmzTargetAWSEventsDeleteRule: XAmzTargetAWSEventsDeleteRuleRouter,
  XAmzTargetAWSEventsDescribeApiDestination: XAmzTargetAWSEventsDescribeApiDestinationRouter,
  XAmzTargetAWSEventsDescribeArchive: XAmzTargetAWSEventsDescribeArchiveRouter,
  XAmzTargetAWSEventsDescribeConnection: XAmzTargetAWSEventsDescribeConnectionRouter,
  XAmzTargetAWSEventsDescribeEndpoint: XAmzTargetAWSEventsDescribeEndpointRouter,
  XAmzTargetAWSEventsDescribeEventBus: XAmzTargetAWSEventsDescribeEventBusRouter,
  XAmzTargetAWSEventsDescribeEventSource: XAmzTargetAWSEventsDescribeEventSourceRouter,
  XAmzTargetAWSEventsDescribePartnerEventSource:
    XAmzTargetAWSEventsDescribePartnerEventSourceRouter,
  XAmzTargetAWSEventsDescribeReplay: XAmzTargetAWSEventsDescribeReplayRouter,
  XAmzTargetAWSEventsDescribeRule: XAmzTargetAWSEventsDescribeRuleRouter,
  XAmzTargetAWSEventsDisableRule: XAmzTargetAWSEventsDisableRuleRouter,
  XAmzTargetAWSEventsEnableRule: XAmzTargetAWSEventsEnableRuleRouter,
  XAmzTargetAWSEventsListApiDestinations: XAmzTargetAWSEventsListApiDestinationsRouter,
  XAmzTargetAWSEventsListArchives: XAmzTargetAWSEventsListArchivesRouter,
  XAmzTargetAWSEventsListConnections: XAmzTargetAWSEventsListConnectionsRouter,
  XAmzTargetAWSEventsListEndpoints: XAmzTargetAWSEventsListEndpointsRouter,
  XAmzTargetAWSEventsListEventBuses: XAmzTargetAWSEventsListEventBusesRouter,
  XAmzTargetAWSEventsListEventSources: XAmzTargetAWSEventsListEventSourcesRouter,
  XAmzTargetAWSEventsListPartnerEventSourceAccounts:
    XAmzTargetAWSEventsListPartnerEventSourceAccountsRouter,
  XAmzTargetAWSEventsListPartnerEventSources: XAmzTargetAWSEventsListPartnerEventSourcesRouter,
  XAmzTargetAWSEventsListReplays: XAmzTargetAWSEventsListReplaysRouter,
  XAmzTargetAWSEventsListRuleNamesByTarget: XAmzTargetAWSEventsListRuleNamesByTargetRouter,
  XAmzTargetAWSEventsListRules: XAmzTargetAWSEventsListRulesRouter,
  XAmzTargetAWSEventsListTagsForResource: XAmzTargetAWSEventsListTagsForResourceRouter,
  XAmzTargetAWSEventsListTargetsByRule: XAmzTargetAWSEventsListTargetsByRuleRouter,
  XAmzTargetAWSEventsPutEvents: XAmzTargetAWSEventsPutEventsRouter,
  XAmzTargetAWSEventsPutPartnerEvents: XAmzTargetAWSEventsPutPartnerEventsRouter,
  XAmzTargetAWSEventsPutPermission: XAmzTargetAWSEventsPutPermissionRouter,
  XAmzTargetAWSEventsPutRule: XAmzTargetAWSEventsPutRuleRouter,
  XAmzTargetAWSEventsPutTargets: XAmzTargetAWSEventsPutTargetsRouter,
  XAmzTargetAWSEventsRemovePermission: XAmzTargetAWSEventsRemovePermissionRouter,
  XAmzTargetAWSEventsRemoveTargets: XAmzTargetAWSEventsRemoveTargetsRouter,
  XAmzTargetAWSEventsStartReplay: XAmzTargetAWSEventsStartReplayRouter,
  XAmzTargetAWSEventsTagResource: XAmzTargetAWSEventsTagResourceRouter,
  XAmzTargetAWSEventsTestEventPattern: XAmzTargetAWSEventsTestEventPatternRouter,
  XAmzTargetAWSEventsUntagResource: XAmzTargetAWSEventsUntagResourceRouter,
  XAmzTargetAWSEventsUpdateApiDestination: XAmzTargetAWSEventsUpdateApiDestinationRouter,
  XAmzTargetAWSEventsUpdateArchive: XAmzTargetAWSEventsUpdateArchiveRouter,
  XAmzTargetAWSEventsUpdateConnection: XAmzTargetAWSEventsUpdateConnectionRouter,
  XAmzTargetAWSEventsUpdateEndpoint: XAmzTargetAWSEventsUpdateEndpointRouter,
})

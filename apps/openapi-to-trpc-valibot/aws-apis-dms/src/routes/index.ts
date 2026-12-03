import { initTRPC } from '@trpc/server'
import { XAmzTargetAmazonDMSv20160101AddTagsToResourceRouter } from './x-amz-target-amazon-dm-sv20160101-add-tags-to-resource'
import { XAmzTargetAmazonDMSv20160101ApplyPendingMaintenanceActionRouter } from './x-amz-target-amazon-dm-sv20160101-apply-pending-maintenance-action'
import { XAmzTargetAmazonDMSv20160101BatchStartRecommendationsRouter } from './x-amz-target-amazon-dm-sv20160101-batch-start-recommendations'
import { XAmzTargetAmazonDMSv20160101CancelReplicationTaskAssessmentRunRouter } from './x-amz-target-amazon-dm-sv20160101-cancel-replication-task-assessment-run'
import { XAmzTargetAmazonDMSv20160101CreateEndpointRouter } from './x-amz-target-amazon-dm-sv20160101-create-endpoint'
import { XAmzTargetAmazonDMSv20160101CreateEventSubscriptionRouter } from './x-amz-target-amazon-dm-sv20160101-create-event-subscription'
import { XAmzTargetAmazonDMSv20160101CreateFleetAdvisorCollectorRouter } from './x-amz-target-amazon-dm-sv20160101-create-fleet-advisor-collector'
import { XAmzTargetAmazonDMSv20160101CreateReplicationInstanceRouter } from './x-amz-target-amazon-dm-sv20160101-create-replication-instance'
import { XAmzTargetAmazonDMSv20160101CreateReplicationSubnetGroupRouter } from './x-amz-target-amazon-dm-sv20160101-create-replication-subnet-group'
import { XAmzTargetAmazonDMSv20160101CreateReplicationTaskRouter } from './x-amz-target-amazon-dm-sv20160101-create-replication-task'
import { XAmzTargetAmazonDMSv20160101DeleteCertificateRouter } from './x-amz-target-amazon-dm-sv20160101-delete-certificate'
import { XAmzTargetAmazonDMSv20160101DeleteConnectionRouter } from './x-amz-target-amazon-dm-sv20160101-delete-connection'
import { XAmzTargetAmazonDMSv20160101DeleteEndpointRouter } from './x-amz-target-amazon-dm-sv20160101-delete-endpoint'
import { XAmzTargetAmazonDMSv20160101DeleteEventSubscriptionRouter } from './x-amz-target-amazon-dm-sv20160101-delete-event-subscription'
import { XAmzTargetAmazonDMSv20160101DeleteFleetAdvisorCollectorRouter } from './x-amz-target-amazon-dm-sv20160101-delete-fleet-advisor-collector'
import { XAmzTargetAmazonDMSv20160101DeleteFleetAdvisorDatabasesRouter } from './x-amz-target-amazon-dm-sv20160101-delete-fleet-advisor-databases'
import { XAmzTargetAmazonDMSv20160101DeleteReplicationInstanceRouter } from './x-amz-target-amazon-dm-sv20160101-delete-replication-instance'
import { XAmzTargetAmazonDMSv20160101DeleteReplicationSubnetGroupRouter } from './x-amz-target-amazon-dm-sv20160101-delete-replication-subnet-group'
import { XAmzTargetAmazonDMSv20160101DeleteReplicationTaskRouter } from './x-amz-target-amazon-dm-sv20160101-delete-replication-task'
import { XAmzTargetAmazonDMSv20160101DeleteReplicationTaskAssessmentRunRouter } from './x-amz-target-amazon-dm-sv20160101-delete-replication-task-assessment-run'
import { XAmzTargetAmazonDMSv20160101DescribeAccountAttributesRouter } from './x-amz-target-amazon-dm-sv20160101-describe-account-attributes'
import { XAmzTargetAmazonDMSv20160101DescribeApplicableIndividualAssessmentsRouter } from './x-amz-target-amazon-dm-sv20160101-describe-applicable-individual-assessments'
import { XAmzTargetAmazonDMSv20160101DescribeCertificatesRouter } from './x-amz-target-amazon-dm-sv20160101-describe-certificates'
import { XAmzTargetAmazonDMSv20160101DescribeConnectionsRouter } from './x-amz-target-amazon-dm-sv20160101-describe-connections'
import { XAmzTargetAmazonDMSv20160101DescribeEndpointSettingsRouter } from './x-amz-target-amazon-dm-sv20160101-describe-endpoint-settings'
import { XAmzTargetAmazonDMSv20160101DescribeEndpointTypesRouter } from './x-amz-target-amazon-dm-sv20160101-describe-endpoint-types'
import { XAmzTargetAmazonDMSv20160101DescribeEndpointsRouter } from './x-amz-target-amazon-dm-sv20160101-describe-endpoints'
import { XAmzTargetAmazonDMSv20160101DescribeEventCategoriesRouter } from './x-amz-target-amazon-dm-sv20160101-describe-event-categories'
import { XAmzTargetAmazonDMSv20160101DescribeEventSubscriptionsRouter } from './x-amz-target-amazon-dm-sv20160101-describe-event-subscriptions'
import { XAmzTargetAmazonDMSv20160101DescribeEventsRouter } from './x-amz-target-amazon-dm-sv20160101-describe-events'
import { XAmzTargetAmazonDMSv20160101DescribeFleetAdvisorCollectorsRouter } from './x-amz-target-amazon-dm-sv20160101-describe-fleet-advisor-collectors'
import { XAmzTargetAmazonDMSv20160101DescribeFleetAdvisorDatabasesRouter } from './x-amz-target-amazon-dm-sv20160101-describe-fleet-advisor-databases'
import { XAmzTargetAmazonDMSv20160101DescribeFleetAdvisorLsaAnalysisRouter } from './x-amz-target-amazon-dm-sv20160101-describe-fleet-advisor-lsa-analysis'
import { XAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemaObjectSummaryRouter } from './x-amz-target-amazon-dm-sv20160101-describe-fleet-advisor-schema-object-summary'
import { XAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemasRouter } from './x-amz-target-amazon-dm-sv20160101-describe-fleet-advisor-schemas'
import { XAmzTargetAmazonDMSv20160101DescribeOrderableReplicationInstancesRouter } from './x-amz-target-amazon-dm-sv20160101-describe-orderable-replication-instances'
import { XAmzTargetAmazonDMSv20160101DescribePendingMaintenanceActionsRouter } from './x-amz-target-amazon-dm-sv20160101-describe-pending-maintenance-actions'
import { XAmzTargetAmazonDMSv20160101DescribeRecommendationLimitationsRouter } from './x-amz-target-amazon-dm-sv20160101-describe-recommendation-limitations'
import { XAmzTargetAmazonDMSv20160101DescribeRecommendationsRouter } from './x-amz-target-amazon-dm-sv20160101-describe-recommendations'
import { XAmzTargetAmazonDMSv20160101DescribeRefreshSchemasStatusRouter } from './x-amz-target-amazon-dm-sv20160101-describe-refresh-schemas-status'
import { XAmzTargetAmazonDMSv20160101DescribeReplicationInstanceTaskLogsRouter } from './x-amz-target-amazon-dm-sv20160101-describe-replication-instance-task-logs'
import { XAmzTargetAmazonDMSv20160101DescribeReplicationInstancesRouter } from './x-amz-target-amazon-dm-sv20160101-describe-replication-instances'
import { XAmzTargetAmazonDMSv20160101DescribeReplicationSubnetGroupsRouter } from './x-amz-target-amazon-dm-sv20160101-describe-replication-subnet-groups'
import { XAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentResultsRouter } from './x-amz-target-amazon-dm-sv20160101-describe-replication-task-assessment-results'
import { XAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentRunsRouter } from './x-amz-target-amazon-dm-sv20160101-describe-replication-task-assessment-runs'
import { XAmzTargetAmazonDMSv20160101DescribeReplicationTaskIndividualAssessmentsRouter } from './x-amz-target-amazon-dm-sv20160101-describe-replication-task-individual-assessments'
import { XAmzTargetAmazonDMSv20160101DescribeReplicationTasksRouter } from './x-amz-target-amazon-dm-sv20160101-describe-replication-tasks'
import { XAmzTargetAmazonDMSv20160101DescribeSchemasRouter } from './x-amz-target-amazon-dm-sv20160101-describe-schemas'
import { XAmzTargetAmazonDMSv20160101DescribeTableStatisticsRouter } from './x-amz-target-amazon-dm-sv20160101-describe-table-statistics'
import { XAmzTargetAmazonDMSv20160101ImportCertificateRouter } from './x-amz-target-amazon-dm-sv20160101-import-certificate'
import { XAmzTargetAmazonDMSv20160101ListTagsForResourceRouter } from './x-amz-target-amazon-dm-sv20160101-list-tags-for-resource'
import { XAmzTargetAmazonDMSv20160101ModifyEndpointRouter } from './x-amz-target-amazon-dm-sv20160101-modify-endpoint'
import { XAmzTargetAmazonDMSv20160101ModifyEventSubscriptionRouter } from './x-amz-target-amazon-dm-sv20160101-modify-event-subscription'
import { XAmzTargetAmazonDMSv20160101ModifyReplicationInstanceRouter } from './x-amz-target-amazon-dm-sv20160101-modify-replication-instance'
import { XAmzTargetAmazonDMSv20160101ModifyReplicationSubnetGroupRouter } from './x-amz-target-amazon-dm-sv20160101-modify-replication-subnet-group'
import { XAmzTargetAmazonDMSv20160101ModifyReplicationTaskRouter } from './x-amz-target-amazon-dm-sv20160101-modify-replication-task'
import { XAmzTargetAmazonDMSv20160101MoveReplicationTaskRouter } from './x-amz-target-amazon-dm-sv20160101-move-replication-task'
import { XAmzTargetAmazonDMSv20160101RebootReplicationInstanceRouter } from './x-amz-target-amazon-dm-sv20160101-reboot-replication-instance'
import { XAmzTargetAmazonDMSv20160101RefreshSchemasRouter } from './x-amz-target-amazon-dm-sv20160101-refresh-schemas'
import { XAmzTargetAmazonDMSv20160101ReloadTablesRouter } from './x-amz-target-amazon-dm-sv20160101-reload-tables'
import { XAmzTargetAmazonDMSv20160101RemoveTagsFromResourceRouter } from './x-amz-target-amazon-dm-sv20160101-remove-tags-from-resource'
import { XAmzTargetAmazonDMSv20160101RunFleetAdvisorLsaAnalysisRouter } from './x-amz-target-amazon-dm-sv20160101-run-fleet-advisor-lsa-analysis'
import { XAmzTargetAmazonDMSv20160101StartRecommendationsRouter } from './x-amz-target-amazon-dm-sv20160101-start-recommendations'
import { XAmzTargetAmazonDMSv20160101StartReplicationTaskRouter } from './x-amz-target-amazon-dm-sv20160101-start-replication-task'
import { XAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentRouter } from './x-amz-target-amazon-dm-sv20160101-start-replication-task-assessment'
import { XAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentRunRouter } from './x-amz-target-amazon-dm-sv20160101-start-replication-task-assessment-run'
import { XAmzTargetAmazonDMSv20160101StopReplicationTaskRouter } from './x-amz-target-amazon-dm-sv20160101-stop-replication-task'
import { XAmzTargetAmazonDMSv20160101TestConnectionRouter } from './x-amz-target-amazon-dm-sv20160101-test-connection'
import { XAmzTargetAmazonDMSv20160101UpdateSubscriptionsToEventBridgeRouter } from './x-amz-target-amazon-dm-sv20160101-update-subscriptions-to-event-bridge'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAmazonDMSv20160101AddTagsToResource:
    XAmzTargetAmazonDMSv20160101AddTagsToResourceRouter,
  XAmzTargetAmazonDMSv20160101ApplyPendingMaintenanceAction:
    XAmzTargetAmazonDMSv20160101ApplyPendingMaintenanceActionRouter,
  XAmzTargetAmazonDMSv20160101BatchStartRecommendations:
    XAmzTargetAmazonDMSv20160101BatchStartRecommendationsRouter,
  XAmzTargetAmazonDMSv20160101CancelReplicationTaskAssessmentRun:
    XAmzTargetAmazonDMSv20160101CancelReplicationTaskAssessmentRunRouter,
  XAmzTargetAmazonDMSv20160101CreateEndpoint: XAmzTargetAmazonDMSv20160101CreateEndpointRouter,
  XAmzTargetAmazonDMSv20160101CreateEventSubscription:
    XAmzTargetAmazonDMSv20160101CreateEventSubscriptionRouter,
  XAmzTargetAmazonDMSv20160101CreateFleetAdvisorCollector:
    XAmzTargetAmazonDMSv20160101CreateFleetAdvisorCollectorRouter,
  XAmzTargetAmazonDMSv20160101CreateReplicationInstance:
    XAmzTargetAmazonDMSv20160101CreateReplicationInstanceRouter,
  XAmzTargetAmazonDMSv20160101CreateReplicationSubnetGroup:
    XAmzTargetAmazonDMSv20160101CreateReplicationSubnetGroupRouter,
  XAmzTargetAmazonDMSv20160101CreateReplicationTask:
    XAmzTargetAmazonDMSv20160101CreateReplicationTaskRouter,
  XAmzTargetAmazonDMSv20160101DeleteCertificate:
    XAmzTargetAmazonDMSv20160101DeleteCertificateRouter,
  XAmzTargetAmazonDMSv20160101DeleteConnection: XAmzTargetAmazonDMSv20160101DeleteConnectionRouter,
  XAmzTargetAmazonDMSv20160101DeleteEndpoint: XAmzTargetAmazonDMSv20160101DeleteEndpointRouter,
  XAmzTargetAmazonDMSv20160101DeleteEventSubscription:
    XAmzTargetAmazonDMSv20160101DeleteEventSubscriptionRouter,
  XAmzTargetAmazonDMSv20160101DeleteFleetAdvisorCollector:
    XAmzTargetAmazonDMSv20160101DeleteFleetAdvisorCollectorRouter,
  XAmzTargetAmazonDMSv20160101DeleteFleetAdvisorDatabases:
    XAmzTargetAmazonDMSv20160101DeleteFleetAdvisorDatabasesRouter,
  XAmzTargetAmazonDMSv20160101DeleteReplicationInstance:
    XAmzTargetAmazonDMSv20160101DeleteReplicationInstanceRouter,
  XAmzTargetAmazonDMSv20160101DeleteReplicationSubnetGroup:
    XAmzTargetAmazonDMSv20160101DeleteReplicationSubnetGroupRouter,
  XAmzTargetAmazonDMSv20160101DeleteReplicationTask:
    XAmzTargetAmazonDMSv20160101DeleteReplicationTaskRouter,
  XAmzTargetAmazonDMSv20160101DeleteReplicationTaskAssessmentRun:
    XAmzTargetAmazonDMSv20160101DeleteReplicationTaskAssessmentRunRouter,
  XAmzTargetAmazonDMSv20160101DescribeAccountAttributes:
    XAmzTargetAmazonDMSv20160101DescribeAccountAttributesRouter,
  XAmzTargetAmazonDMSv20160101DescribeApplicableIndividualAssessments:
    XAmzTargetAmazonDMSv20160101DescribeApplicableIndividualAssessmentsRouter,
  XAmzTargetAmazonDMSv20160101DescribeCertificates:
    XAmzTargetAmazonDMSv20160101DescribeCertificatesRouter,
  XAmzTargetAmazonDMSv20160101DescribeConnections:
    XAmzTargetAmazonDMSv20160101DescribeConnectionsRouter,
  XAmzTargetAmazonDMSv20160101DescribeEndpointSettings:
    XAmzTargetAmazonDMSv20160101DescribeEndpointSettingsRouter,
  XAmzTargetAmazonDMSv20160101DescribeEndpointTypes:
    XAmzTargetAmazonDMSv20160101DescribeEndpointTypesRouter,
  XAmzTargetAmazonDMSv20160101DescribeEndpoints:
    XAmzTargetAmazonDMSv20160101DescribeEndpointsRouter,
  XAmzTargetAmazonDMSv20160101DescribeEventCategories:
    XAmzTargetAmazonDMSv20160101DescribeEventCategoriesRouter,
  XAmzTargetAmazonDMSv20160101DescribeEventSubscriptions:
    XAmzTargetAmazonDMSv20160101DescribeEventSubscriptionsRouter,
  XAmzTargetAmazonDMSv20160101DescribeEvents: XAmzTargetAmazonDMSv20160101DescribeEventsRouter,
  XAmzTargetAmazonDMSv20160101DescribeFleetAdvisorCollectors:
    XAmzTargetAmazonDMSv20160101DescribeFleetAdvisorCollectorsRouter,
  XAmzTargetAmazonDMSv20160101DescribeFleetAdvisorDatabases:
    XAmzTargetAmazonDMSv20160101DescribeFleetAdvisorDatabasesRouter,
  XAmzTargetAmazonDMSv20160101DescribeFleetAdvisorLsaAnalysis:
    XAmzTargetAmazonDMSv20160101DescribeFleetAdvisorLsaAnalysisRouter,
  XAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemaObjectSummary:
    XAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemaObjectSummaryRouter,
  XAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemas:
    XAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemasRouter,
  XAmzTargetAmazonDMSv20160101DescribeOrderableReplicationInstances:
    XAmzTargetAmazonDMSv20160101DescribeOrderableReplicationInstancesRouter,
  XAmzTargetAmazonDMSv20160101DescribePendingMaintenanceActions:
    XAmzTargetAmazonDMSv20160101DescribePendingMaintenanceActionsRouter,
  XAmzTargetAmazonDMSv20160101DescribeRecommendationLimitations:
    XAmzTargetAmazonDMSv20160101DescribeRecommendationLimitationsRouter,
  XAmzTargetAmazonDMSv20160101DescribeRecommendations:
    XAmzTargetAmazonDMSv20160101DescribeRecommendationsRouter,
  XAmzTargetAmazonDMSv20160101DescribeRefreshSchemasStatus:
    XAmzTargetAmazonDMSv20160101DescribeRefreshSchemasStatusRouter,
  XAmzTargetAmazonDMSv20160101DescribeReplicationInstanceTaskLogs:
    XAmzTargetAmazonDMSv20160101DescribeReplicationInstanceTaskLogsRouter,
  XAmzTargetAmazonDMSv20160101DescribeReplicationInstances:
    XAmzTargetAmazonDMSv20160101DescribeReplicationInstancesRouter,
  XAmzTargetAmazonDMSv20160101DescribeReplicationSubnetGroups:
    XAmzTargetAmazonDMSv20160101DescribeReplicationSubnetGroupsRouter,
  XAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentResults:
    XAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentResultsRouter,
  XAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentRuns:
    XAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentRunsRouter,
  XAmzTargetAmazonDMSv20160101DescribeReplicationTaskIndividualAssessments:
    XAmzTargetAmazonDMSv20160101DescribeReplicationTaskIndividualAssessmentsRouter,
  XAmzTargetAmazonDMSv20160101DescribeReplicationTasks:
    XAmzTargetAmazonDMSv20160101DescribeReplicationTasksRouter,
  XAmzTargetAmazonDMSv20160101DescribeSchemas: XAmzTargetAmazonDMSv20160101DescribeSchemasRouter,
  XAmzTargetAmazonDMSv20160101DescribeTableStatistics:
    XAmzTargetAmazonDMSv20160101DescribeTableStatisticsRouter,
  XAmzTargetAmazonDMSv20160101ImportCertificate:
    XAmzTargetAmazonDMSv20160101ImportCertificateRouter,
  XAmzTargetAmazonDMSv20160101ListTagsForResource:
    XAmzTargetAmazonDMSv20160101ListTagsForResourceRouter,
  XAmzTargetAmazonDMSv20160101ModifyEndpoint: XAmzTargetAmazonDMSv20160101ModifyEndpointRouter,
  XAmzTargetAmazonDMSv20160101ModifyEventSubscription:
    XAmzTargetAmazonDMSv20160101ModifyEventSubscriptionRouter,
  XAmzTargetAmazonDMSv20160101ModifyReplicationInstance:
    XAmzTargetAmazonDMSv20160101ModifyReplicationInstanceRouter,
  XAmzTargetAmazonDMSv20160101ModifyReplicationSubnetGroup:
    XAmzTargetAmazonDMSv20160101ModifyReplicationSubnetGroupRouter,
  XAmzTargetAmazonDMSv20160101ModifyReplicationTask:
    XAmzTargetAmazonDMSv20160101ModifyReplicationTaskRouter,
  XAmzTargetAmazonDMSv20160101MoveReplicationTask:
    XAmzTargetAmazonDMSv20160101MoveReplicationTaskRouter,
  XAmzTargetAmazonDMSv20160101RebootReplicationInstance:
    XAmzTargetAmazonDMSv20160101RebootReplicationInstanceRouter,
  XAmzTargetAmazonDMSv20160101RefreshSchemas: XAmzTargetAmazonDMSv20160101RefreshSchemasRouter,
  XAmzTargetAmazonDMSv20160101ReloadTables: XAmzTargetAmazonDMSv20160101ReloadTablesRouter,
  XAmzTargetAmazonDMSv20160101RemoveTagsFromResource:
    XAmzTargetAmazonDMSv20160101RemoveTagsFromResourceRouter,
  XAmzTargetAmazonDMSv20160101RunFleetAdvisorLsaAnalysis:
    XAmzTargetAmazonDMSv20160101RunFleetAdvisorLsaAnalysisRouter,
  XAmzTargetAmazonDMSv20160101StartRecommendations:
    XAmzTargetAmazonDMSv20160101StartRecommendationsRouter,
  XAmzTargetAmazonDMSv20160101StartReplicationTask:
    XAmzTargetAmazonDMSv20160101StartReplicationTaskRouter,
  XAmzTargetAmazonDMSv20160101StartReplicationTaskAssessment:
    XAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentRouter,
  XAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentRun:
    XAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentRunRouter,
  XAmzTargetAmazonDMSv20160101StopReplicationTask:
    XAmzTargetAmazonDMSv20160101StopReplicationTaskRouter,
  XAmzTargetAmazonDMSv20160101TestConnection: XAmzTargetAmazonDMSv20160101TestConnectionRouter,
  XAmzTargetAmazonDMSv20160101UpdateSubscriptionsToEventBridge:
    XAmzTargetAmazonDMSv20160101UpdateSubscriptionsToEventBridgeRouter,
})

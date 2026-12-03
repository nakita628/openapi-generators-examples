import { initTRPC } from '@trpc/server'
import { XAmzTargetStarlingDoveServiceBatchGetAggregateResourceConfigRouter } from './x-amz-target-starling-dove-service-batch-get-aggregate-resource-config'
import { XAmzTargetStarlingDoveServiceBatchGetResourceConfigRouter } from './x-amz-target-starling-dove-service-batch-get-resource-config'
import { XAmzTargetStarlingDoveServiceDeleteAggregationAuthorizationRouter } from './x-amz-target-starling-dove-service-delete-aggregation-authorization'
import { XAmzTargetStarlingDoveServiceDeleteConfigRuleRouter } from './x-amz-target-starling-dove-service-delete-config-rule'
import { XAmzTargetStarlingDoveServiceDeleteConfigurationAggregatorRouter } from './x-amz-target-starling-dove-service-delete-configuration-aggregator'
import { XAmzTargetStarlingDoveServiceDeleteConfigurationRecorderRouter } from './x-amz-target-starling-dove-service-delete-configuration-recorder'
import { XAmzTargetStarlingDoveServiceDeleteConformancePackRouter } from './x-amz-target-starling-dove-service-delete-conformance-pack'
import { XAmzTargetStarlingDoveServiceDeleteDeliveryChannelRouter } from './x-amz-target-starling-dove-service-delete-delivery-channel'
import { XAmzTargetStarlingDoveServiceDeleteEvaluationResultsRouter } from './x-amz-target-starling-dove-service-delete-evaluation-results'
import { XAmzTargetStarlingDoveServiceDeleteOrganizationConfigRuleRouter } from './x-amz-target-starling-dove-service-delete-organization-config-rule'
import { XAmzTargetStarlingDoveServiceDeleteOrganizationConformancePackRouter } from './x-amz-target-starling-dove-service-delete-organization-conformance-pack'
import { XAmzTargetStarlingDoveServiceDeletePendingAggregationRequestRouter } from './x-amz-target-starling-dove-service-delete-pending-aggregation-request'
import { XAmzTargetStarlingDoveServiceDeleteRemediationConfigurationRouter } from './x-amz-target-starling-dove-service-delete-remediation-configuration'
import { XAmzTargetStarlingDoveServiceDeleteRemediationExceptionsRouter } from './x-amz-target-starling-dove-service-delete-remediation-exceptions'
import { XAmzTargetStarlingDoveServiceDeleteResourceConfigRouter } from './x-amz-target-starling-dove-service-delete-resource-config'
import { XAmzTargetStarlingDoveServiceDeleteRetentionConfigurationRouter } from './x-amz-target-starling-dove-service-delete-retention-configuration'
import { XAmzTargetStarlingDoveServiceDeleteStoredQueryRouter } from './x-amz-target-starling-dove-service-delete-stored-query'
import { XAmzTargetStarlingDoveServiceDeliverConfigSnapshotRouter } from './x-amz-target-starling-dove-service-deliver-config-snapshot'
import { XAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConfigRulesRouter } from './x-amz-target-starling-dove-service-describe-aggregate-compliance-by-config-rules'
import { XAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConformancePacksRouter } from './x-amz-target-starling-dove-service-describe-aggregate-compliance-by-conformance-packs'
import { XAmzTargetStarlingDoveServiceDescribeAggregationAuthorizationsRouter } from './x-amz-target-starling-dove-service-describe-aggregation-authorizations'
import { XAmzTargetStarlingDoveServiceDescribeComplianceByConfigRuleRouter } from './x-amz-target-starling-dove-service-describe-compliance-by-config-rule'
import { XAmzTargetStarlingDoveServiceDescribeComplianceByResourceRouter } from './x-amz-target-starling-dove-service-describe-compliance-by-resource'
import { XAmzTargetStarlingDoveServiceDescribeConfigRuleEvaluationStatusRouter } from './x-amz-target-starling-dove-service-describe-config-rule-evaluation-status'
import { XAmzTargetStarlingDoveServiceDescribeConfigRulesRouter } from './x-amz-target-starling-dove-service-describe-config-rules'
import { XAmzTargetStarlingDoveServiceDescribeConfigurationAggregatorSourcesStatusRouter } from './x-amz-target-starling-dove-service-describe-configuration-aggregator-sources-status'
import { XAmzTargetStarlingDoveServiceDescribeConfigurationAggregatorsRouter } from './x-amz-target-starling-dove-service-describe-configuration-aggregators'
import { XAmzTargetStarlingDoveServiceDescribeConfigurationRecorderStatusRouter } from './x-amz-target-starling-dove-service-describe-configuration-recorder-status'
import { XAmzTargetStarlingDoveServiceDescribeConfigurationRecordersRouter } from './x-amz-target-starling-dove-service-describe-configuration-recorders'
import { XAmzTargetStarlingDoveServiceDescribeConformancePackComplianceRouter } from './x-amz-target-starling-dove-service-describe-conformance-pack-compliance'
import { XAmzTargetStarlingDoveServiceDescribeConformancePackStatusRouter } from './x-amz-target-starling-dove-service-describe-conformance-pack-status'
import { XAmzTargetStarlingDoveServiceDescribeConformancePacksRouter } from './x-amz-target-starling-dove-service-describe-conformance-packs'
import { XAmzTargetStarlingDoveServiceDescribeDeliveryChannelStatusRouter } from './x-amz-target-starling-dove-service-describe-delivery-channel-status'
import { XAmzTargetStarlingDoveServiceDescribeDeliveryChannelsRouter } from './x-amz-target-starling-dove-service-describe-delivery-channels'
import { XAmzTargetStarlingDoveServiceDescribeOrganizationConfigRuleStatusesRouter } from './x-amz-target-starling-dove-service-describe-organization-config-rule-statuses'
import { XAmzTargetStarlingDoveServiceDescribeOrganizationConfigRulesRouter } from './x-amz-target-starling-dove-service-describe-organization-config-rules'
import { XAmzTargetStarlingDoveServiceDescribeOrganizationConformancePackStatusesRouter } from './x-amz-target-starling-dove-service-describe-organization-conformance-pack-statuses'
import { XAmzTargetStarlingDoveServiceDescribeOrganizationConformancePacksRouter } from './x-amz-target-starling-dove-service-describe-organization-conformance-packs'
import { XAmzTargetStarlingDoveServiceDescribePendingAggregationRequestsRouter } from './x-amz-target-starling-dove-service-describe-pending-aggregation-requests'
import { XAmzTargetStarlingDoveServiceDescribeRemediationConfigurationsRouter } from './x-amz-target-starling-dove-service-describe-remediation-configurations'
import { XAmzTargetStarlingDoveServiceDescribeRemediationExceptionsRouter } from './x-amz-target-starling-dove-service-describe-remediation-exceptions'
import { XAmzTargetStarlingDoveServiceDescribeRemediationExecutionStatusRouter } from './x-amz-target-starling-dove-service-describe-remediation-execution-status'
import { XAmzTargetStarlingDoveServiceDescribeRetentionConfigurationsRouter } from './x-amz-target-starling-dove-service-describe-retention-configurations'
import { XAmzTargetStarlingDoveServiceGetAggregateComplianceDetailsByConfigRuleRouter } from './x-amz-target-starling-dove-service-get-aggregate-compliance-details-by-config-rule'
import { XAmzTargetStarlingDoveServiceGetAggregateConfigRuleComplianceSummaryRouter } from './x-amz-target-starling-dove-service-get-aggregate-config-rule-compliance-summary'
import { XAmzTargetStarlingDoveServiceGetAggregateConformancePackComplianceSummaryRouter } from './x-amz-target-starling-dove-service-get-aggregate-conformance-pack-compliance-summary'
import { XAmzTargetStarlingDoveServiceGetAggregateDiscoveredResourceCountsRouter } from './x-amz-target-starling-dove-service-get-aggregate-discovered-resource-counts'
import { XAmzTargetStarlingDoveServiceGetAggregateResourceConfigRouter } from './x-amz-target-starling-dove-service-get-aggregate-resource-config'
import { XAmzTargetStarlingDoveServiceGetComplianceDetailsByConfigRuleRouter } from './x-amz-target-starling-dove-service-get-compliance-details-by-config-rule'
import { XAmzTargetStarlingDoveServiceGetComplianceDetailsByResourceRouter } from './x-amz-target-starling-dove-service-get-compliance-details-by-resource'
import { XAmzTargetStarlingDoveServiceGetComplianceSummaryByConfigRuleRouter } from './x-amz-target-starling-dove-service-get-compliance-summary-by-config-rule'
import { XAmzTargetStarlingDoveServiceGetComplianceSummaryByResourceTypeRouter } from './x-amz-target-starling-dove-service-get-compliance-summary-by-resource-type'
import { XAmzTargetStarlingDoveServiceGetConformancePackComplianceDetailsRouter } from './x-amz-target-starling-dove-service-get-conformance-pack-compliance-details'
import { XAmzTargetStarlingDoveServiceGetConformancePackComplianceSummaryRouter } from './x-amz-target-starling-dove-service-get-conformance-pack-compliance-summary'
import { XAmzTargetStarlingDoveServiceGetCustomRulePolicyRouter } from './x-amz-target-starling-dove-service-get-custom-rule-policy'
import { XAmzTargetStarlingDoveServiceGetDiscoveredResourceCountsRouter } from './x-amz-target-starling-dove-service-get-discovered-resource-counts'
import { XAmzTargetStarlingDoveServiceGetOrganizationConfigRuleDetailedStatusRouter } from './x-amz-target-starling-dove-service-get-organization-config-rule-detailed-status'
import { XAmzTargetStarlingDoveServiceGetOrganizationConformancePackDetailedStatusRouter } from './x-amz-target-starling-dove-service-get-organization-conformance-pack-detailed-status'
import { XAmzTargetStarlingDoveServiceGetOrganizationCustomRulePolicyRouter } from './x-amz-target-starling-dove-service-get-organization-custom-rule-policy'
import { XAmzTargetStarlingDoveServiceGetResourceConfigHistoryRouter } from './x-amz-target-starling-dove-service-get-resource-config-history'
import { XAmzTargetStarlingDoveServiceGetResourceEvaluationSummaryRouter } from './x-amz-target-starling-dove-service-get-resource-evaluation-summary'
import { XAmzTargetStarlingDoveServiceGetStoredQueryRouter } from './x-amz-target-starling-dove-service-get-stored-query'
import { XAmzTargetStarlingDoveServiceListAggregateDiscoveredResourcesRouter } from './x-amz-target-starling-dove-service-list-aggregate-discovered-resources'
import { XAmzTargetStarlingDoveServiceListConformancePackComplianceScoresRouter } from './x-amz-target-starling-dove-service-list-conformance-pack-compliance-scores'
import { XAmzTargetStarlingDoveServiceListDiscoveredResourcesRouter } from './x-amz-target-starling-dove-service-list-discovered-resources'
import { XAmzTargetStarlingDoveServiceListResourceEvaluationsRouter } from './x-amz-target-starling-dove-service-list-resource-evaluations'
import { XAmzTargetStarlingDoveServiceListStoredQueriesRouter } from './x-amz-target-starling-dove-service-list-stored-queries'
import { XAmzTargetStarlingDoveServiceListTagsForResourceRouter } from './x-amz-target-starling-dove-service-list-tags-for-resource'
import { XAmzTargetStarlingDoveServicePutAggregationAuthorizationRouter } from './x-amz-target-starling-dove-service-put-aggregation-authorization'
import { XAmzTargetStarlingDoveServicePutConfigRuleRouter } from './x-amz-target-starling-dove-service-put-config-rule'
import { XAmzTargetStarlingDoveServicePutConfigurationAggregatorRouter } from './x-amz-target-starling-dove-service-put-configuration-aggregator'
import { XAmzTargetStarlingDoveServicePutConfigurationRecorderRouter } from './x-amz-target-starling-dove-service-put-configuration-recorder'
import { XAmzTargetStarlingDoveServicePutConformancePackRouter } from './x-amz-target-starling-dove-service-put-conformance-pack'
import { XAmzTargetStarlingDoveServicePutDeliveryChannelRouter } from './x-amz-target-starling-dove-service-put-delivery-channel'
import { XAmzTargetStarlingDoveServicePutEvaluationsRouter } from './x-amz-target-starling-dove-service-put-evaluations'
import { XAmzTargetStarlingDoveServicePutExternalEvaluationRouter } from './x-amz-target-starling-dove-service-put-external-evaluation'
import { XAmzTargetStarlingDoveServicePutOrganizationConfigRuleRouter } from './x-amz-target-starling-dove-service-put-organization-config-rule'
import { XAmzTargetStarlingDoveServicePutOrganizationConformancePackRouter } from './x-amz-target-starling-dove-service-put-organization-conformance-pack'
import { XAmzTargetStarlingDoveServicePutRemediationConfigurationsRouter } from './x-amz-target-starling-dove-service-put-remediation-configurations'
import { XAmzTargetStarlingDoveServicePutRemediationExceptionsRouter } from './x-amz-target-starling-dove-service-put-remediation-exceptions'
import { XAmzTargetStarlingDoveServicePutResourceConfigRouter } from './x-amz-target-starling-dove-service-put-resource-config'
import { XAmzTargetStarlingDoveServicePutRetentionConfigurationRouter } from './x-amz-target-starling-dove-service-put-retention-configuration'
import { XAmzTargetStarlingDoveServicePutStoredQueryRouter } from './x-amz-target-starling-dove-service-put-stored-query'
import { XAmzTargetStarlingDoveServiceSelectAggregateResourceConfigRouter } from './x-amz-target-starling-dove-service-select-aggregate-resource-config'
import { XAmzTargetStarlingDoveServiceSelectResourceConfigRouter } from './x-amz-target-starling-dove-service-select-resource-config'
import { XAmzTargetStarlingDoveServiceStartConfigRulesEvaluationRouter } from './x-amz-target-starling-dove-service-start-config-rules-evaluation'
import { XAmzTargetStarlingDoveServiceStartConfigurationRecorderRouter } from './x-amz-target-starling-dove-service-start-configuration-recorder'
import { XAmzTargetStarlingDoveServiceStartRemediationExecutionRouter } from './x-amz-target-starling-dove-service-start-remediation-execution'
import { XAmzTargetStarlingDoveServiceStartResourceEvaluationRouter } from './x-amz-target-starling-dove-service-start-resource-evaluation'
import { XAmzTargetStarlingDoveServiceStopConfigurationRecorderRouter } from './x-amz-target-starling-dove-service-stop-configuration-recorder'
import { XAmzTargetStarlingDoveServiceTagResourceRouter } from './x-amz-target-starling-dove-service-tag-resource'
import { XAmzTargetStarlingDoveServiceUntagResourceRouter } from './x-amz-target-starling-dove-service-untag-resource'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetStarlingDoveServiceBatchGetAggregateResourceConfig:
    XAmzTargetStarlingDoveServiceBatchGetAggregateResourceConfigRouter,
  XAmzTargetStarlingDoveServiceBatchGetResourceConfig:
    XAmzTargetStarlingDoveServiceBatchGetResourceConfigRouter,
  XAmzTargetStarlingDoveServiceDeleteAggregationAuthorization:
    XAmzTargetStarlingDoveServiceDeleteAggregationAuthorizationRouter,
  XAmzTargetStarlingDoveServiceDeleteConfigRule:
    XAmzTargetStarlingDoveServiceDeleteConfigRuleRouter,
  XAmzTargetStarlingDoveServiceDeleteConfigurationAggregator:
    XAmzTargetStarlingDoveServiceDeleteConfigurationAggregatorRouter,
  XAmzTargetStarlingDoveServiceDeleteConfigurationRecorder:
    XAmzTargetStarlingDoveServiceDeleteConfigurationRecorderRouter,
  XAmzTargetStarlingDoveServiceDeleteConformancePack:
    XAmzTargetStarlingDoveServiceDeleteConformancePackRouter,
  XAmzTargetStarlingDoveServiceDeleteDeliveryChannel:
    XAmzTargetStarlingDoveServiceDeleteDeliveryChannelRouter,
  XAmzTargetStarlingDoveServiceDeleteEvaluationResults:
    XAmzTargetStarlingDoveServiceDeleteEvaluationResultsRouter,
  XAmzTargetStarlingDoveServiceDeleteOrganizationConfigRule:
    XAmzTargetStarlingDoveServiceDeleteOrganizationConfigRuleRouter,
  XAmzTargetStarlingDoveServiceDeleteOrganizationConformancePack:
    XAmzTargetStarlingDoveServiceDeleteOrganizationConformancePackRouter,
  XAmzTargetStarlingDoveServiceDeletePendingAggregationRequest:
    XAmzTargetStarlingDoveServiceDeletePendingAggregationRequestRouter,
  XAmzTargetStarlingDoveServiceDeleteRemediationConfiguration:
    XAmzTargetStarlingDoveServiceDeleteRemediationConfigurationRouter,
  XAmzTargetStarlingDoveServiceDeleteRemediationExceptions:
    XAmzTargetStarlingDoveServiceDeleteRemediationExceptionsRouter,
  XAmzTargetStarlingDoveServiceDeleteResourceConfig:
    XAmzTargetStarlingDoveServiceDeleteResourceConfigRouter,
  XAmzTargetStarlingDoveServiceDeleteRetentionConfiguration:
    XAmzTargetStarlingDoveServiceDeleteRetentionConfigurationRouter,
  XAmzTargetStarlingDoveServiceDeleteStoredQuery:
    XAmzTargetStarlingDoveServiceDeleteStoredQueryRouter,
  XAmzTargetStarlingDoveServiceDeliverConfigSnapshot:
    XAmzTargetStarlingDoveServiceDeliverConfigSnapshotRouter,
  XAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConfigRules:
    XAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConfigRulesRouter,
  XAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConformancePacks:
    XAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConformancePacksRouter,
  XAmzTargetStarlingDoveServiceDescribeAggregationAuthorizations:
    XAmzTargetStarlingDoveServiceDescribeAggregationAuthorizationsRouter,
  XAmzTargetStarlingDoveServiceDescribeComplianceByConfigRule:
    XAmzTargetStarlingDoveServiceDescribeComplianceByConfigRuleRouter,
  XAmzTargetStarlingDoveServiceDescribeComplianceByResource:
    XAmzTargetStarlingDoveServiceDescribeComplianceByResourceRouter,
  XAmzTargetStarlingDoveServiceDescribeConfigRuleEvaluationStatus:
    XAmzTargetStarlingDoveServiceDescribeConfigRuleEvaluationStatusRouter,
  XAmzTargetStarlingDoveServiceDescribeConfigRules:
    XAmzTargetStarlingDoveServiceDescribeConfigRulesRouter,
  XAmzTargetStarlingDoveServiceDescribeConfigurationAggregatorSourcesStatus:
    XAmzTargetStarlingDoveServiceDescribeConfigurationAggregatorSourcesStatusRouter,
  XAmzTargetStarlingDoveServiceDescribeConfigurationAggregators:
    XAmzTargetStarlingDoveServiceDescribeConfigurationAggregatorsRouter,
  XAmzTargetStarlingDoveServiceDescribeConfigurationRecorderStatus:
    XAmzTargetStarlingDoveServiceDescribeConfigurationRecorderStatusRouter,
  XAmzTargetStarlingDoveServiceDescribeConfigurationRecorders:
    XAmzTargetStarlingDoveServiceDescribeConfigurationRecordersRouter,
  XAmzTargetStarlingDoveServiceDescribeConformancePackCompliance:
    XAmzTargetStarlingDoveServiceDescribeConformancePackComplianceRouter,
  XAmzTargetStarlingDoveServiceDescribeConformancePackStatus:
    XAmzTargetStarlingDoveServiceDescribeConformancePackStatusRouter,
  XAmzTargetStarlingDoveServiceDescribeConformancePacks:
    XAmzTargetStarlingDoveServiceDescribeConformancePacksRouter,
  XAmzTargetStarlingDoveServiceDescribeDeliveryChannelStatus:
    XAmzTargetStarlingDoveServiceDescribeDeliveryChannelStatusRouter,
  XAmzTargetStarlingDoveServiceDescribeDeliveryChannels:
    XAmzTargetStarlingDoveServiceDescribeDeliveryChannelsRouter,
  XAmzTargetStarlingDoveServiceDescribeOrganizationConfigRuleStatuses:
    XAmzTargetStarlingDoveServiceDescribeOrganizationConfigRuleStatusesRouter,
  XAmzTargetStarlingDoveServiceDescribeOrganizationConfigRules:
    XAmzTargetStarlingDoveServiceDescribeOrganizationConfigRulesRouter,
  XAmzTargetStarlingDoveServiceDescribeOrganizationConformancePackStatuses:
    XAmzTargetStarlingDoveServiceDescribeOrganizationConformancePackStatusesRouter,
  XAmzTargetStarlingDoveServiceDescribeOrganizationConformancePacks:
    XAmzTargetStarlingDoveServiceDescribeOrganizationConformancePacksRouter,
  XAmzTargetStarlingDoveServiceDescribePendingAggregationRequests:
    XAmzTargetStarlingDoveServiceDescribePendingAggregationRequestsRouter,
  XAmzTargetStarlingDoveServiceDescribeRemediationConfigurations:
    XAmzTargetStarlingDoveServiceDescribeRemediationConfigurationsRouter,
  XAmzTargetStarlingDoveServiceDescribeRemediationExceptions:
    XAmzTargetStarlingDoveServiceDescribeRemediationExceptionsRouter,
  XAmzTargetStarlingDoveServiceDescribeRemediationExecutionStatus:
    XAmzTargetStarlingDoveServiceDescribeRemediationExecutionStatusRouter,
  XAmzTargetStarlingDoveServiceDescribeRetentionConfigurations:
    XAmzTargetStarlingDoveServiceDescribeRetentionConfigurationsRouter,
  XAmzTargetStarlingDoveServiceGetAggregateComplianceDetailsByConfigRule:
    XAmzTargetStarlingDoveServiceGetAggregateComplianceDetailsByConfigRuleRouter,
  XAmzTargetStarlingDoveServiceGetAggregateConfigRuleComplianceSummary:
    XAmzTargetStarlingDoveServiceGetAggregateConfigRuleComplianceSummaryRouter,
  XAmzTargetStarlingDoveServiceGetAggregateConformancePackComplianceSummary:
    XAmzTargetStarlingDoveServiceGetAggregateConformancePackComplianceSummaryRouter,
  XAmzTargetStarlingDoveServiceGetAggregateDiscoveredResourceCounts:
    XAmzTargetStarlingDoveServiceGetAggregateDiscoveredResourceCountsRouter,
  XAmzTargetStarlingDoveServiceGetAggregateResourceConfig:
    XAmzTargetStarlingDoveServiceGetAggregateResourceConfigRouter,
  XAmzTargetStarlingDoveServiceGetComplianceDetailsByConfigRule:
    XAmzTargetStarlingDoveServiceGetComplianceDetailsByConfigRuleRouter,
  XAmzTargetStarlingDoveServiceGetComplianceDetailsByResource:
    XAmzTargetStarlingDoveServiceGetComplianceDetailsByResourceRouter,
  XAmzTargetStarlingDoveServiceGetComplianceSummaryByConfigRule:
    XAmzTargetStarlingDoveServiceGetComplianceSummaryByConfigRuleRouter,
  XAmzTargetStarlingDoveServiceGetComplianceSummaryByResourceType:
    XAmzTargetStarlingDoveServiceGetComplianceSummaryByResourceTypeRouter,
  XAmzTargetStarlingDoveServiceGetConformancePackComplianceDetails:
    XAmzTargetStarlingDoveServiceGetConformancePackComplianceDetailsRouter,
  XAmzTargetStarlingDoveServiceGetConformancePackComplianceSummary:
    XAmzTargetStarlingDoveServiceGetConformancePackComplianceSummaryRouter,
  XAmzTargetStarlingDoveServiceGetCustomRulePolicy:
    XAmzTargetStarlingDoveServiceGetCustomRulePolicyRouter,
  XAmzTargetStarlingDoveServiceGetDiscoveredResourceCounts:
    XAmzTargetStarlingDoveServiceGetDiscoveredResourceCountsRouter,
  XAmzTargetStarlingDoveServiceGetOrganizationConfigRuleDetailedStatus:
    XAmzTargetStarlingDoveServiceGetOrganizationConfigRuleDetailedStatusRouter,
  XAmzTargetStarlingDoveServiceGetOrganizationConformancePackDetailedStatus:
    XAmzTargetStarlingDoveServiceGetOrganizationConformancePackDetailedStatusRouter,
  XAmzTargetStarlingDoveServiceGetOrganizationCustomRulePolicy:
    XAmzTargetStarlingDoveServiceGetOrganizationCustomRulePolicyRouter,
  XAmzTargetStarlingDoveServiceGetResourceConfigHistory:
    XAmzTargetStarlingDoveServiceGetResourceConfigHistoryRouter,
  XAmzTargetStarlingDoveServiceGetResourceEvaluationSummary:
    XAmzTargetStarlingDoveServiceGetResourceEvaluationSummaryRouter,
  XAmzTargetStarlingDoveServiceGetStoredQuery: XAmzTargetStarlingDoveServiceGetStoredQueryRouter,
  XAmzTargetStarlingDoveServiceListAggregateDiscoveredResources:
    XAmzTargetStarlingDoveServiceListAggregateDiscoveredResourcesRouter,
  XAmzTargetStarlingDoveServiceListConformancePackComplianceScores:
    XAmzTargetStarlingDoveServiceListConformancePackComplianceScoresRouter,
  XAmzTargetStarlingDoveServiceListDiscoveredResources:
    XAmzTargetStarlingDoveServiceListDiscoveredResourcesRouter,
  XAmzTargetStarlingDoveServiceListResourceEvaluations:
    XAmzTargetStarlingDoveServiceListResourceEvaluationsRouter,
  XAmzTargetStarlingDoveServiceListStoredQueries:
    XAmzTargetStarlingDoveServiceListStoredQueriesRouter,
  XAmzTargetStarlingDoveServiceListTagsForResource:
    XAmzTargetStarlingDoveServiceListTagsForResourceRouter,
  XAmzTargetStarlingDoveServicePutAggregationAuthorization:
    XAmzTargetStarlingDoveServicePutAggregationAuthorizationRouter,
  XAmzTargetStarlingDoveServicePutConfigRule: XAmzTargetStarlingDoveServicePutConfigRuleRouter,
  XAmzTargetStarlingDoveServicePutConfigurationAggregator:
    XAmzTargetStarlingDoveServicePutConfigurationAggregatorRouter,
  XAmzTargetStarlingDoveServicePutConfigurationRecorder:
    XAmzTargetStarlingDoveServicePutConfigurationRecorderRouter,
  XAmzTargetStarlingDoveServicePutConformancePack:
    XAmzTargetStarlingDoveServicePutConformancePackRouter,
  XAmzTargetStarlingDoveServicePutDeliveryChannel:
    XAmzTargetStarlingDoveServicePutDeliveryChannelRouter,
  XAmzTargetStarlingDoveServicePutEvaluations: XAmzTargetStarlingDoveServicePutEvaluationsRouter,
  XAmzTargetStarlingDoveServicePutExternalEvaluation:
    XAmzTargetStarlingDoveServicePutExternalEvaluationRouter,
  XAmzTargetStarlingDoveServicePutOrganizationConfigRule:
    XAmzTargetStarlingDoveServicePutOrganizationConfigRuleRouter,
  XAmzTargetStarlingDoveServicePutOrganizationConformancePack:
    XAmzTargetStarlingDoveServicePutOrganizationConformancePackRouter,
  XAmzTargetStarlingDoveServicePutRemediationConfigurations:
    XAmzTargetStarlingDoveServicePutRemediationConfigurationsRouter,
  XAmzTargetStarlingDoveServicePutRemediationExceptions:
    XAmzTargetStarlingDoveServicePutRemediationExceptionsRouter,
  XAmzTargetStarlingDoveServicePutResourceConfig:
    XAmzTargetStarlingDoveServicePutResourceConfigRouter,
  XAmzTargetStarlingDoveServicePutRetentionConfiguration:
    XAmzTargetStarlingDoveServicePutRetentionConfigurationRouter,
  XAmzTargetStarlingDoveServicePutStoredQuery: XAmzTargetStarlingDoveServicePutStoredQueryRouter,
  XAmzTargetStarlingDoveServiceSelectAggregateResourceConfig:
    XAmzTargetStarlingDoveServiceSelectAggregateResourceConfigRouter,
  XAmzTargetStarlingDoveServiceSelectResourceConfig:
    XAmzTargetStarlingDoveServiceSelectResourceConfigRouter,
  XAmzTargetStarlingDoveServiceStartConfigRulesEvaluation:
    XAmzTargetStarlingDoveServiceStartConfigRulesEvaluationRouter,
  XAmzTargetStarlingDoveServiceStartConfigurationRecorder:
    XAmzTargetStarlingDoveServiceStartConfigurationRecorderRouter,
  XAmzTargetStarlingDoveServiceStartRemediationExecution:
    XAmzTargetStarlingDoveServiceStartRemediationExecutionRouter,
  XAmzTargetStarlingDoveServiceStartResourceEvaluation:
    XAmzTargetStarlingDoveServiceStartResourceEvaluationRouter,
  XAmzTargetStarlingDoveServiceStopConfigurationRecorder:
    XAmzTargetStarlingDoveServiceStopConfigurationRecorderRouter,
  XAmzTargetStarlingDoveServiceTagResource: XAmzTargetStarlingDoveServiceTagResourceRouter,
  XAmzTargetStarlingDoveServiceUntagResource: XAmzTargetStarlingDoveServiceUntagResourceRouter,
})

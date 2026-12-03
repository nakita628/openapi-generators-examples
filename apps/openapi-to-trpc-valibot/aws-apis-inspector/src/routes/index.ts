import { initTRPC } from '@trpc/server'
import { XAmzTargetInspectorServiceAddAttributesToFindingsRouter } from './x-amz-target-inspector-service-add-attributes-to-findings'
import { XAmzTargetInspectorServiceCreateAssessmentTargetRouter } from './x-amz-target-inspector-service-create-assessment-target'
import { XAmzTargetInspectorServiceCreateAssessmentTemplateRouter } from './x-amz-target-inspector-service-create-assessment-template'
import { XAmzTargetInspectorServiceCreateExclusionsPreviewRouter } from './x-amz-target-inspector-service-create-exclusions-preview'
import { XAmzTargetInspectorServiceCreateResourceGroupRouter } from './x-amz-target-inspector-service-create-resource-group'
import { XAmzTargetInspectorServiceDeleteAssessmentRunRouter } from './x-amz-target-inspector-service-delete-assessment-run'
import { XAmzTargetInspectorServiceDeleteAssessmentTargetRouter } from './x-amz-target-inspector-service-delete-assessment-target'
import { XAmzTargetInspectorServiceDeleteAssessmentTemplateRouter } from './x-amz-target-inspector-service-delete-assessment-template'
import { XAmzTargetInspectorServiceDescribeAssessmentRunsRouter } from './x-amz-target-inspector-service-describe-assessment-runs'
import { XAmzTargetInspectorServiceDescribeAssessmentTargetsRouter } from './x-amz-target-inspector-service-describe-assessment-targets'
import { XAmzTargetInspectorServiceDescribeAssessmentTemplatesRouter } from './x-amz-target-inspector-service-describe-assessment-templates'
import { XAmzTargetInspectorServiceDescribeCrossAccountAccessRoleRouter } from './x-amz-target-inspector-service-describe-cross-account-access-role'
import { XAmzTargetInspectorServiceDescribeExclusionsRouter } from './x-amz-target-inspector-service-describe-exclusions'
import { XAmzTargetInspectorServiceDescribeFindingsRouter } from './x-amz-target-inspector-service-describe-findings'
import { XAmzTargetInspectorServiceDescribeResourceGroupsRouter } from './x-amz-target-inspector-service-describe-resource-groups'
import { XAmzTargetInspectorServiceDescribeRulesPackagesRouter } from './x-amz-target-inspector-service-describe-rules-packages'
import { XAmzTargetInspectorServiceGetAssessmentReportRouter } from './x-amz-target-inspector-service-get-assessment-report'
import { XAmzTargetInspectorServiceGetExclusionsPreviewRouter } from './x-amz-target-inspector-service-get-exclusions-preview'
import { XAmzTargetInspectorServiceGetTelemetryMetadataRouter } from './x-amz-target-inspector-service-get-telemetry-metadata'
import { XAmzTargetInspectorServiceListAssessmentRunAgentsRouter } from './x-amz-target-inspector-service-list-assessment-run-agents'
import { XAmzTargetInspectorServiceListAssessmentRunsRouter } from './x-amz-target-inspector-service-list-assessment-runs'
import { XAmzTargetInspectorServiceListAssessmentTargetsRouter } from './x-amz-target-inspector-service-list-assessment-targets'
import { XAmzTargetInspectorServiceListAssessmentTemplatesRouter } from './x-amz-target-inspector-service-list-assessment-templates'
import { XAmzTargetInspectorServiceListEventSubscriptionsRouter } from './x-amz-target-inspector-service-list-event-subscriptions'
import { XAmzTargetInspectorServiceListExclusionsRouter } from './x-amz-target-inspector-service-list-exclusions'
import { XAmzTargetInspectorServiceListFindingsRouter } from './x-amz-target-inspector-service-list-findings'
import { XAmzTargetInspectorServiceListRulesPackagesRouter } from './x-amz-target-inspector-service-list-rules-packages'
import { XAmzTargetInspectorServiceListTagsForResourceRouter } from './x-amz-target-inspector-service-list-tags-for-resource'
import { XAmzTargetInspectorServicePreviewAgentsRouter } from './x-amz-target-inspector-service-preview-agents'
import { XAmzTargetInspectorServiceRegisterCrossAccountAccessRoleRouter } from './x-amz-target-inspector-service-register-cross-account-access-role'
import { XAmzTargetInspectorServiceRemoveAttributesFromFindingsRouter } from './x-amz-target-inspector-service-remove-attributes-from-findings'
import { XAmzTargetInspectorServiceSetTagsForResourceRouter } from './x-amz-target-inspector-service-set-tags-for-resource'
import { XAmzTargetInspectorServiceStartAssessmentRunRouter } from './x-amz-target-inspector-service-start-assessment-run'
import { XAmzTargetInspectorServiceStopAssessmentRunRouter } from './x-amz-target-inspector-service-stop-assessment-run'
import { XAmzTargetInspectorServiceSubscribeToEventRouter } from './x-amz-target-inspector-service-subscribe-to-event'
import { XAmzTargetInspectorServiceUnsubscribeFromEventRouter } from './x-amz-target-inspector-service-unsubscribe-from-event'
import { XAmzTargetInspectorServiceUpdateAssessmentTargetRouter } from './x-amz-target-inspector-service-update-assessment-target'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetInspectorServiceAddAttributesToFindings:
    XAmzTargetInspectorServiceAddAttributesToFindingsRouter,
  XAmzTargetInspectorServiceCreateAssessmentTarget:
    XAmzTargetInspectorServiceCreateAssessmentTargetRouter,
  XAmzTargetInspectorServiceCreateAssessmentTemplate:
    XAmzTargetInspectorServiceCreateAssessmentTemplateRouter,
  XAmzTargetInspectorServiceCreateExclusionsPreview:
    XAmzTargetInspectorServiceCreateExclusionsPreviewRouter,
  XAmzTargetInspectorServiceCreateResourceGroup:
    XAmzTargetInspectorServiceCreateResourceGroupRouter,
  XAmzTargetInspectorServiceDeleteAssessmentRun:
    XAmzTargetInspectorServiceDeleteAssessmentRunRouter,
  XAmzTargetInspectorServiceDeleteAssessmentTarget:
    XAmzTargetInspectorServiceDeleteAssessmentTargetRouter,
  XAmzTargetInspectorServiceDeleteAssessmentTemplate:
    XAmzTargetInspectorServiceDeleteAssessmentTemplateRouter,
  XAmzTargetInspectorServiceDescribeAssessmentRuns:
    XAmzTargetInspectorServiceDescribeAssessmentRunsRouter,
  XAmzTargetInspectorServiceDescribeAssessmentTargets:
    XAmzTargetInspectorServiceDescribeAssessmentTargetsRouter,
  XAmzTargetInspectorServiceDescribeAssessmentTemplates:
    XAmzTargetInspectorServiceDescribeAssessmentTemplatesRouter,
  XAmzTargetInspectorServiceDescribeCrossAccountAccessRole:
    XAmzTargetInspectorServiceDescribeCrossAccountAccessRoleRouter,
  XAmzTargetInspectorServiceDescribeExclusions: XAmzTargetInspectorServiceDescribeExclusionsRouter,
  XAmzTargetInspectorServiceDescribeFindings: XAmzTargetInspectorServiceDescribeFindingsRouter,
  XAmzTargetInspectorServiceDescribeResourceGroups:
    XAmzTargetInspectorServiceDescribeResourceGroupsRouter,
  XAmzTargetInspectorServiceDescribeRulesPackages:
    XAmzTargetInspectorServiceDescribeRulesPackagesRouter,
  XAmzTargetInspectorServiceGetAssessmentReport:
    XAmzTargetInspectorServiceGetAssessmentReportRouter,
  XAmzTargetInspectorServiceGetExclusionsPreview:
    XAmzTargetInspectorServiceGetExclusionsPreviewRouter,
  XAmzTargetInspectorServiceGetTelemetryMetadata:
    XAmzTargetInspectorServiceGetTelemetryMetadataRouter,
  XAmzTargetInspectorServiceListAssessmentRunAgents:
    XAmzTargetInspectorServiceListAssessmentRunAgentsRouter,
  XAmzTargetInspectorServiceListAssessmentRuns: XAmzTargetInspectorServiceListAssessmentRunsRouter,
  XAmzTargetInspectorServiceListAssessmentTargets:
    XAmzTargetInspectorServiceListAssessmentTargetsRouter,
  XAmzTargetInspectorServiceListAssessmentTemplates:
    XAmzTargetInspectorServiceListAssessmentTemplatesRouter,
  XAmzTargetInspectorServiceListEventSubscriptions:
    XAmzTargetInspectorServiceListEventSubscriptionsRouter,
  XAmzTargetInspectorServiceListExclusions: XAmzTargetInspectorServiceListExclusionsRouter,
  XAmzTargetInspectorServiceListFindings: XAmzTargetInspectorServiceListFindingsRouter,
  XAmzTargetInspectorServiceListRulesPackages: XAmzTargetInspectorServiceListRulesPackagesRouter,
  XAmzTargetInspectorServiceListTagsForResource:
    XAmzTargetInspectorServiceListTagsForResourceRouter,
  XAmzTargetInspectorServicePreviewAgents: XAmzTargetInspectorServicePreviewAgentsRouter,
  XAmzTargetInspectorServiceRegisterCrossAccountAccessRole:
    XAmzTargetInspectorServiceRegisterCrossAccountAccessRoleRouter,
  XAmzTargetInspectorServiceRemoveAttributesFromFindings:
    XAmzTargetInspectorServiceRemoveAttributesFromFindingsRouter,
  XAmzTargetInspectorServiceSetTagsForResource: XAmzTargetInspectorServiceSetTagsForResourceRouter,
  XAmzTargetInspectorServiceStartAssessmentRun: XAmzTargetInspectorServiceStartAssessmentRunRouter,
  XAmzTargetInspectorServiceStopAssessmentRun: XAmzTargetInspectorServiceStopAssessmentRunRouter,
  XAmzTargetInspectorServiceSubscribeToEvent: XAmzTargetInspectorServiceSubscribeToEventRouter,
  XAmzTargetInspectorServiceUnsubscribeFromEvent:
    XAmzTargetInspectorServiceUnsubscribeFromEventRouter,
  XAmzTargetInspectorServiceUpdateAssessmentTarget:
    XAmzTargetInspectorServiceUpdateAssessmentTargetRouter,
})

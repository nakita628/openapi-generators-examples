import { initTRPC } from '@trpc/server'
import { XAmzTargetResourceGroupsTaggingAPI20170126DescribeReportCreationRouter } from './x-amz-target-resource-groups-tagging-api20170126-describe-report-creation'
import { XAmzTargetResourceGroupsTaggingAPI20170126GetComplianceSummaryRouter } from './x-amz-target-resource-groups-tagging-api20170126-get-compliance-summary'
import { XAmzTargetResourceGroupsTaggingAPI20170126GetResourcesRouter } from './x-amz-target-resource-groups-tagging-api20170126-get-resources'
import { XAmzTargetResourceGroupsTaggingAPI20170126GetTagKeysRouter } from './x-amz-target-resource-groups-tagging-api20170126-get-tag-keys'
import { XAmzTargetResourceGroupsTaggingAPI20170126GetTagValuesRouter } from './x-amz-target-resource-groups-tagging-api20170126-get-tag-values'
import { XAmzTargetResourceGroupsTaggingAPI20170126StartReportCreationRouter } from './x-amz-target-resource-groups-tagging-api20170126-start-report-creation'
import { XAmzTargetResourceGroupsTaggingAPI20170126TagResourcesRouter } from './x-amz-target-resource-groups-tagging-api20170126-tag-resources'
import { XAmzTargetResourceGroupsTaggingAPI20170126UntagResourcesRouter } from './x-amz-target-resource-groups-tagging-api20170126-untag-resources'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetResourceGroupsTaggingAPI20170126DescribeReportCreation:
    XAmzTargetResourceGroupsTaggingAPI20170126DescribeReportCreationRouter,
  XAmzTargetResourceGroupsTaggingAPI20170126GetComplianceSummary:
    XAmzTargetResourceGroupsTaggingAPI20170126GetComplianceSummaryRouter,
  XAmzTargetResourceGroupsTaggingAPI20170126GetResources:
    XAmzTargetResourceGroupsTaggingAPI20170126GetResourcesRouter,
  XAmzTargetResourceGroupsTaggingAPI20170126GetTagKeys:
    XAmzTargetResourceGroupsTaggingAPI20170126GetTagKeysRouter,
  XAmzTargetResourceGroupsTaggingAPI20170126GetTagValues:
    XAmzTargetResourceGroupsTaggingAPI20170126GetTagValuesRouter,
  XAmzTargetResourceGroupsTaggingAPI20170126StartReportCreation:
    XAmzTargetResourceGroupsTaggingAPI20170126StartReportCreationRouter,
  XAmzTargetResourceGroupsTaggingAPI20170126TagResources:
    XAmzTargetResourceGroupsTaggingAPI20170126TagResourcesRouter,
  XAmzTargetResourceGroupsTaggingAPI20170126UntagResources:
    XAmzTargetResourceGroupsTaggingAPI20170126UntagResourcesRouter,
})

import { initTRPC } from '@trpc/server'
import { XAmzTargetAWSInsightsIndexServiceCreateAnomalyMonitorRouter } from './x-amz-target-aws-insights-index-service-create-anomaly-monitor'
import { XAmzTargetAWSInsightsIndexServiceCreateAnomalySubscriptionRouter } from './x-amz-target-aws-insights-index-service-create-anomaly-subscription'
import { XAmzTargetAWSInsightsIndexServiceCreateCostCategoryDefinitionRouter } from './x-amz-target-aws-insights-index-service-create-cost-category-definition'
import { XAmzTargetAWSInsightsIndexServiceDeleteAnomalyMonitorRouter } from './x-amz-target-aws-insights-index-service-delete-anomaly-monitor'
import { XAmzTargetAWSInsightsIndexServiceDeleteAnomalySubscriptionRouter } from './x-amz-target-aws-insights-index-service-delete-anomaly-subscription'
import { XAmzTargetAWSInsightsIndexServiceDeleteCostCategoryDefinitionRouter } from './x-amz-target-aws-insights-index-service-delete-cost-category-definition'
import { XAmzTargetAWSInsightsIndexServiceDescribeCostCategoryDefinitionRouter } from './x-amz-target-aws-insights-index-service-describe-cost-category-definition'
import { XAmzTargetAWSInsightsIndexServiceGetAnomaliesRouter } from './x-amz-target-aws-insights-index-service-get-anomalies'
import { XAmzTargetAWSInsightsIndexServiceGetAnomalyMonitorsRouter } from './x-amz-target-aws-insights-index-service-get-anomaly-monitors'
import { XAmzTargetAWSInsightsIndexServiceGetAnomalySubscriptionsRouter } from './x-amz-target-aws-insights-index-service-get-anomaly-subscriptions'
import { XAmzTargetAWSInsightsIndexServiceGetCostAndUsageRouter } from './x-amz-target-aws-insights-index-service-get-cost-and-usage'
import { XAmzTargetAWSInsightsIndexServiceGetCostAndUsageWithResourcesRouter } from './x-amz-target-aws-insights-index-service-get-cost-and-usage-with-resources'
import { XAmzTargetAWSInsightsIndexServiceGetCostCategoriesRouter } from './x-amz-target-aws-insights-index-service-get-cost-categories'
import { XAmzTargetAWSInsightsIndexServiceGetCostForecastRouter } from './x-amz-target-aws-insights-index-service-get-cost-forecast'
import { XAmzTargetAWSInsightsIndexServiceGetDimensionValuesRouter } from './x-amz-target-aws-insights-index-service-get-dimension-values'
import { XAmzTargetAWSInsightsIndexServiceGetReservationCoverageRouter } from './x-amz-target-aws-insights-index-service-get-reservation-coverage'
import { XAmzTargetAWSInsightsIndexServiceGetReservationPurchaseRecommendationRouter } from './x-amz-target-aws-insights-index-service-get-reservation-purchase-recommendation'
import { XAmzTargetAWSInsightsIndexServiceGetReservationUtilizationRouter } from './x-amz-target-aws-insights-index-service-get-reservation-utilization'
import { XAmzTargetAWSInsightsIndexServiceGetRightsizingRecommendationRouter } from './x-amz-target-aws-insights-index-service-get-rightsizing-recommendation'
import { XAmzTargetAWSInsightsIndexServiceGetSavingsPlansCoverageRouter } from './x-amz-target-aws-insights-index-service-get-savings-plans-coverage'
import { XAmzTargetAWSInsightsIndexServiceGetSavingsPlansPurchaseRecommendationRouter } from './x-amz-target-aws-insights-index-service-get-savings-plans-purchase-recommendation'
import { XAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilizationRouter } from './x-amz-target-aws-insights-index-service-get-savings-plans-utilization'
import { XAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilizationDetailsRouter } from './x-amz-target-aws-insights-index-service-get-savings-plans-utilization-details'
import { XAmzTargetAWSInsightsIndexServiceGetTagsRouter } from './x-amz-target-aws-insights-index-service-get-tags'
import { XAmzTargetAWSInsightsIndexServiceGetUsageForecastRouter } from './x-amz-target-aws-insights-index-service-get-usage-forecast'
import { XAmzTargetAWSInsightsIndexServiceListCostAllocationTagsRouter } from './x-amz-target-aws-insights-index-service-list-cost-allocation-tags'
import { XAmzTargetAWSInsightsIndexServiceListCostCategoryDefinitionsRouter } from './x-amz-target-aws-insights-index-service-list-cost-category-definitions'
import { XAmzTargetAWSInsightsIndexServiceListSavingsPlansPurchaseRecommendationGenerationRouter } from './x-amz-target-aws-insights-index-service-list-savings-plans-purchase-recommendation-generation'
import { XAmzTargetAWSInsightsIndexServiceListTagsForResourceRouter } from './x-amz-target-aws-insights-index-service-list-tags-for-resource'
import { XAmzTargetAWSInsightsIndexServiceProvideAnomalyFeedbackRouter } from './x-amz-target-aws-insights-index-service-provide-anomaly-feedback'
import { XAmzTargetAWSInsightsIndexServiceStartSavingsPlansPurchaseRecommendationGenerationRouter } from './x-amz-target-aws-insights-index-service-start-savings-plans-purchase-recommendation-generation'
import { XAmzTargetAWSInsightsIndexServiceTagResourceRouter } from './x-amz-target-aws-insights-index-service-tag-resource'
import { XAmzTargetAWSInsightsIndexServiceUntagResourceRouter } from './x-amz-target-aws-insights-index-service-untag-resource'
import { XAmzTargetAWSInsightsIndexServiceUpdateAnomalyMonitorRouter } from './x-amz-target-aws-insights-index-service-update-anomaly-monitor'
import { XAmzTargetAWSInsightsIndexServiceUpdateAnomalySubscriptionRouter } from './x-amz-target-aws-insights-index-service-update-anomaly-subscription'
import { XAmzTargetAWSInsightsIndexServiceUpdateCostAllocationTagsStatusRouter } from './x-amz-target-aws-insights-index-service-update-cost-allocation-tags-status'
import { XAmzTargetAWSInsightsIndexServiceUpdateCostCategoryDefinitionRouter } from './x-amz-target-aws-insights-index-service-update-cost-category-definition'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAWSInsightsIndexServiceCreateAnomalyMonitor:
    XAmzTargetAWSInsightsIndexServiceCreateAnomalyMonitorRouter,
  XAmzTargetAWSInsightsIndexServiceCreateAnomalySubscription:
    XAmzTargetAWSInsightsIndexServiceCreateAnomalySubscriptionRouter,
  XAmzTargetAWSInsightsIndexServiceCreateCostCategoryDefinition:
    XAmzTargetAWSInsightsIndexServiceCreateCostCategoryDefinitionRouter,
  XAmzTargetAWSInsightsIndexServiceDeleteAnomalyMonitor:
    XAmzTargetAWSInsightsIndexServiceDeleteAnomalyMonitorRouter,
  XAmzTargetAWSInsightsIndexServiceDeleteAnomalySubscription:
    XAmzTargetAWSInsightsIndexServiceDeleteAnomalySubscriptionRouter,
  XAmzTargetAWSInsightsIndexServiceDeleteCostCategoryDefinition:
    XAmzTargetAWSInsightsIndexServiceDeleteCostCategoryDefinitionRouter,
  XAmzTargetAWSInsightsIndexServiceDescribeCostCategoryDefinition:
    XAmzTargetAWSInsightsIndexServiceDescribeCostCategoryDefinitionRouter,
  XAmzTargetAWSInsightsIndexServiceGetAnomalies:
    XAmzTargetAWSInsightsIndexServiceGetAnomaliesRouter,
  XAmzTargetAWSInsightsIndexServiceGetAnomalyMonitors:
    XAmzTargetAWSInsightsIndexServiceGetAnomalyMonitorsRouter,
  XAmzTargetAWSInsightsIndexServiceGetAnomalySubscriptions:
    XAmzTargetAWSInsightsIndexServiceGetAnomalySubscriptionsRouter,
  XAmzTargetAWSInsightsIndexServiceGetCostAndUsage:
    XAmzTargetAWSInsightsIndexServiceGetCostAndUsageRouter,
  XAmzTargetAWSInsightsIndexServiceGetCostAndUsageWithResources:
    XAmzTargetAWSInsightsIndexServiceGetCostAndUsageWithResourcesRouter,
  XAmzTargetAWSInsightsIndexServiceGetCostCategories:
    XAmzTargetAWSInsightsIndexServiceGetCostCategoriesRouter,
  XAmzTargetAWSInsightsIndexServiceGetCostForecast:
    XAmzTargetAWSInsightsIndexServiceGetCostForecastRouter,
  XAmzTargetAWSInsightsIndexServiceGetDimensionValues:
    XAmzTargetAWSInsightsIndexServiceGetDimensionValuesRouter,
  XAmzTargetAWSInsightsIndexServiceGetReservationCoverage:
    XAmzTargetAWSInsightsIndexServiceGetReservationCoverageRouter,
  XAmzTargetAWSInsightsIndexServiceGetReservationPurchaseRecommendation:
    XAmzTargetAWSInsightsIndexServiceGetReservationPurchaseRecommendationRouter,
  XAmzTargetAWSInsightsIndexServiceGetReservationUtilization:
    XAmzTargetAWSInsightsIndexServiceGetReservationUtilizationRouter,
  XAmzTargetAWSInsightsIndexServiceGetRightsizingRecommendation:
    XAmzTargetAWSInsightsIndexServiceGetRightsizingRecommendationRouter,
  XAmzTargetAWSInsightsIndexServiceGetSavingsPlansCoverage:
    XAmzTargetAWSInsightsIndexServiceGetSavingsPlansCoverageRouter,
  XAmzTargetAWSInsightsIndexServiceGetSavingsPlansPurchaseRecommendation:
    XAmzTargetAWSInsightsIndexServiceGetSavingsPlansPurchaseRecommendationRouter,
  XAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilization:
    XAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilizationRouter,
  XAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilizationDetails:
    XAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilizationDetailsRouter,
  XAmzTargetAWSInsightsIndexServiceGetTags: XAmzTargetAWSInsightsIndexServiceGetTagsRouter,
  XAmzTargetAWSInsightsIndexServiceGetUsageForecast:
    XAmzTargetAWSInsightsIndexServiceGetUsageForecastRouter,
  XAmzTargetAWSInsightsIndexServiceListCostAllocationTags:
    XAmzTargetAWSInsightsIndexServiceListCostAllocationTagsRouter,
  XAmzTargetAWSInsightsIndexServiceListCostCategoryDefinitions:
    XAmzTargetAWSInsightsIndexServiceListCostCategoryDefinitionsRouter,
  XAmzTargetAWSInsightsIndexServiceListSavingsPlansPurchaseRecommendationGeneration:
    XAmzTargetAWSInsightsIndexServiceListSavingsPlansPurchaseRecommendationGenerationRouter,
  XAmzTargetAWSInsightsIndexServiceListTagsForResource:
    XAmzTargetAWSInsightsIndexServiceListTagsForResourceRouter,
  XAmzTargetAWSInsightsIndexServiceProvideAnomalyFeedback:
    XAmzTargetAWSInsightsIndexServiceProvideAnomalyFeedbackRouter,
  XAmzTargetAWSInsightsIndexServiceStartSavingsPlansPurchaseRecommendationGeneration:
    XAmzTargetAWSInsightsIndexServiceStartSavingsPlansPurchaseRecommendationGenerationRouter,
  XAmzTargetAWSInsightsIndexServiceTagResource: XAmzTargetAWSInsightsIndexServiceTagResourceRouter,
  XAmzTargetAWSInsightsIndexServiceUntagResource:
    XAmzTargetAWSInsightsIndexServiceUntagResourceRouter,
  XAmzTargetAWSInsightsIndexServiceUpdateAnomalyMonitor:
    XAmzTargetAWSInsightsIndexServiceUpdateAnomalyMonitorRouter,
  XAmzTargetAWSInsightsIndexServiceUpdateAnomalySubscription:
    XAmzTargetAWSInsightsIndexServiceUpdateAnomalySubscriptionRouter,
  XAmzTargetAWSInsightsIndexServiceUpdateCostAllocationTagsStatus:
    XAmzTargetAWSInsightsIndexServiceUpdateCostAllocationTagsStatusRouter,
  XAmzTargetAWSInsightsIndexServiceUpdateCostCategoryDefinition:
    XAmzTargetAWSInsightsIndexServiceUpdateCostCategoryDefinitionRouter,
})

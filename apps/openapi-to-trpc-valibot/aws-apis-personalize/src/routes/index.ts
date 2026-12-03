import { initTRPC } from '@trpc/server'
import { XAmzTargetAmazonPersonalizeCreateBatchInferenceJobRouter } from './x-amz-target-amazon-personalize-create-batch-inference-job'
import { XAmzTargetAmazonPersonalizeCreateBatchSegmentJobRouter } from './x-amz-target-amazon-personalize-create-batch-segment-job'
import { XAmzTargetAmazonPersonalizeCreateCampaignRouter } from './x-amz-target-amazon-personalize-create-campaign'
import { XAmzTargetAmazonPersonalizeCreateDatasetRouter } from './x-amz-target-amazon-personalize-create-dataset'
import { XAmzTargetAmazonPersonalizeCreateDatasetExportJobRouter } from './x-amz-target-amazon-personalize-create-dataset-export-job'
import { XAmzTargetAmazonPersonalizeCreateDatasetGroupRouter } from './x-amz-target-amazon-personalize-create-dataset-group'
import { XAmzTargetAmazonPersonalizeCreateDatasetImportJobRouter } from './x-amz-target-amazon-personalize-create-dataset-import-job'
import { XAmzTargetAmazonPersonalizeCreateEventTrackerRouter } from './x-amz-target-amazon-personalize-create-event-tracker'
import { XAmzTargetAmazonPersonalizeCreateFilterRouter } from './x-amz-target-amazon-personalize-create-filter'
import { XAmzTargetAmazonPersonalizeCreateMetricAttributionRouter } from './x-amz-target-amazon-personalize-create-metric-attribution'
import { XAmzTargetAmazonPersonalizeCreateRecommenderRouter } from './x-amz-target-amazon-personalize-create-recommender'
import { XAmzTargetAmazonPersonalizeCreateSchemaRouter } from './x-amz-target-amazon-personalize-create-schema'
import { XAmzTargetAmazonPersonalizeCreateSolutionRouter } from './x-amz-target-amazon-personalize-create-solution'
import { XAmzTargetAmazonPersonalizeCreateSolutionVersionRouter } from './x-amz-target-amazon-personalize-create-solution-version'
import { XAmzTargetAmazonPersonalizeDeleteCampaignRouter } from './x-amz-target-amazon-personalize-delete-campaign'
import { XAmzTargetAmazonPersonalizeDeleteDatasetRouter } from './x-amz-target-amazon-personalize-delete-dataset'
import { XAmzTargetAmazonPersonalizeDeleteDatasetGroupRouter } from './x-amz-target-amazon-personalize-delete-dataset-group'
import { XAmzTargetAmazonPersonalizeDeleteEventTrackerRouter } from './x-amz-target-amazon-personalize-delete-event-tracker'
import { XAmzTargetAmazonPersonalizeDeleteFilterRouter } from './x-amz-target-amazon-personalize-delete-filter'
import { XAmzTargetAmazonPersonalizeDeleteMetricAttributionRouter } from './x-amz-target-amazon-personalize-delete-metric-attribution'
import { XAmzTargetAmazonPersonalizeDeleteRecommenderRouter } from './x-amz-target-amazon-personalize-delete-recommender'
import { XAmzTargetAmazonPersonalizeDeleteSchemaRouter } from './x-amz-target-amazon-personalize-delete-schema'
import { XAmzTargetAmazonPersonalizeDeleteSolutionRouter } from './x-amz-target-amazon-personalize-delete-solution'
import { XAmzTargetAmazonPersonalizeDescribeAlgorithmRouter } from './x-amz-target-amazon-personalize-describe-algorithm'
import { XAmzTargetAmazonPersonalizeDescribeBatchInferenceJobRouter } from './x-amz-target-amazon-personalize-describe-batch-inference-job'
import { XAmzTargetAmazonPersonalizeDescribeBatchSegmentJobRouter } from './x-amz-target-amazon-personalize-describe-batch-segment-job'
import { XAmzTargetAmazonPersonalizeDescribeCampaignRouter } from './x-amz-target-amazon-personalize-describe-campaign'
import { XAmzTargetAmazonPersonalizeDescribeDatasetRouter } from './x-amz-target-amazon-personalize-describe-dataset'
import { XAmzTargetAmazonPersonalizeDescribeDatasetExportJobRouter } from './x-amz-target-amazon-personalize-describe-dataset-export-job'
import { XAmzTargetAmazonPersonalizeDescribeDatasetGroupRouter } from './x-amz-target-amazon-personalize-describe-dataset-group'
import { XAmzTargetAmazonPersonalizeDescribeDatasetImportJobRouter } from './x-amz-target-amazon-personalize-describe-dataset-import-job'
import { XAmzTargetAmazonPersonalizeDescribeEventTrackerRouter } from './x-amz-target-amazon-personalize-describe-event-tracker'
import { XAmzTargetAmazonPersonalizeDescribeFeatureTransformationRouter } from './x-amz-target-amazon-personalize-describe-feature-transformation'
import { XAmzTargetAmazonPersonalizeDescribeFilterRouter } from './x-amz-target-amazon-personalize-describe-filter'
import { XAmzTargetAmazonPersonalizeDescribeMetricAttributionRouter } from './x-amz-target-amazon-personalize-describe-metric-attribution'
import { XAmzTargetAmazonPersonalizeDescribeRecipeRouter } from './x-amz-target-amazon-personalize-describe-recipe'
import { XAmzTargetAmazonPersonalizeDescribeRecommenderRouter } from './x-amz-target-amazon-personalize-describe-recommender'
import { XAmzTargetAmazonPersonalizeDescribeSchemaRouter } from './x-amz-target-amazon-personalize-describe-schema'
import { XAmzTargetAmazonPersonalizeDescribeSolutionRouter } from './x-amz-target-amazon-personalize-describe-solution'
import { XAmzTargetAmazonPersonalizeDescribeSolutionVersionRouter } from './x-amz-target-amazon-personalize-describe-solution-version'
import { XAmzTargetAmazonPersonalizeGetSolutionMetricsRouter } from './x-amz-target-amazon-personalize-get-solution-metrics'
import { XAmzTargetAmazonPersonalizeListBatchInferenceJobsRouter } from './x-amz-target-amazon-personalize-list-batch-inference-jobs'
import { XAmzTargetAmazonPersonalizeListBatchSegmentJobsRouter } from './x-amz-target-amazon-personalize-list-batch-segment-jobs'
import { XAmzTargetAmazonPersonalizeListCampaignsRouter } from './x-amz-target-amazon-personalize-list-campaigns'
import { XAmzTargetAmazonPersonalizeListDatasetExportJobsRouter } from './x-amz-target-amazon-personalize-list-dataset-export-jobs'
import { XAmzTargetAmazonPersonalizeListDatasetGroupsRouter } from './x-amz-target-amazon-personalize-list-dataset-groups'
import { XAmzTargetAmazonPersonalizeListDatasetImportJobsRouter } from './x-amz-target-amazon-personalize-list-dataset-import-jobs'
import { XAmzTargetAmazonPersonalizeListDatasetsRouter } from './x-amz-target-amazon-personalize-list-datasets'
import { XAmzTargetAmazonPersonalizeListEventTrackersRouter } from './x-amz-target-amazon-personalize-list-event-trackers'
import { XAmzTargetAmazonPersonalizeListFiltersRouter } from './x-amz-target-amazon-personalize-list-filters'
import { XAmzTargetAmazonPersonalizeListMetricAttributionMetricsRouter } from './x-amz-target-amazon-personalize-list-metric-attribution-metrics'
import { XAmzTargetAmazonPersonalizeListMetricAttributionsRouter } from './x-amz-target-amazon-personalize-list-metric-attributions'
import { XAmzTargetAmazonPersonalizeListRecipesRouter } from './x-amz-target-amazon-personalize-list-recipes'
import { XAmzTargetAmazonPersonalizeListRecommendersRouter } from './x-amz-target-amazon-personalize-list-recommenders'
import { XAmzTargetAmazonPersonalizeListSchemasRouter } from './x-amz-target-amazon-personalize-list-schemas'
import { XAmzTargetAmazonPersonalizeListSolutionVersionsRouter } from './x-amz-target-amazon-personalize-list-solution-versions'
import { XAmzTargetAmazonPersonalizeListSolutionsRouter } from './x-amz-target-amazon-personalize-list-solutions'
import { XAmzTargetAmazonPersonalizeListTagsForResourceRouter } from './x-amz-target-amazon-personalize-list-tags-for-resource'
import { XAmzTargetAmazonPersonalizeStartRecommenderRouter } from './x-amz-target-amazon-personalize-start-recommender'
import { XAmzTargetAmazonPersonalizeStopRecommenderRouter } from './x-amz-target-amazon-personalize-stop-recommender'
import { XAmzTargetAmazonPersonalizeStopSolutionVersionCreationRouter } from './x-amz-target-amazon-personalize-stop-solution-version-creation'
import { XAmzTargetAmazonPersonalizeTagResourceRouter } from './x-amz-target-amazon-personalize-tag-resource'
import { XAmzTargetAmazonPersonalizeUntagResourceRouter } from './x-amz-target-amazon-personalize-untag-resource'
import { XAmzTargetAmazonPersonalizeUpdateCampaignRouter } from './x-amz-target-amazon-personalize-update-campaign'
import { XAmzTargetAmazonPersonalizeUpdateMetricAttributionRouter } from './x-amz-target-amazon-personalize-update-metric-attribution'
import { XAmzTargetAmazonPersonalizeUpdateRecommenderRouter } from './x-amz-target-amazon-personalize-update-recommender'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAmazonPersonalizeCreateBatchInferenceJob:
    XAmzTargetAmazonPersonalizeCreateBatchInferenceJobRouter,
  XAmzTargetAmazonPersonalizeCreateBatchSegmentJob:
    XAmzTargetAmazonPersonalizeCreateBatchSegmentJobRouter,
  XAmzTargetAmazonPersonalizeCreateCampaign: XAmzTargetAmazonPersonalizeCreateCampaignRouter,
  XAmzTargetAmazonPersonalizeCreateDataset: XAmzTargetAmazonPersonalizeCreateDatasetRouter,
  XAmzTargetAmazonPersonalizeCreateDatasetExportJob:
    XAmzTargetAmazonPersonalizeCreateDatasetExportJobRouter,
  XAmzTargetAmazonPersonalizeCreateDatasetGroup:
    XAmzTargetAmazonPersonalizeCreateDatasetGroupRouter,
  XAmzTargetAmazonPersonalizeCreateDatasetImportJob:
    XAmzTargetAmazonPersonalizeCreateDatasetImportJobRouter,
  XAmzTargetAmazonPersonalizeCreateEventTracker:
    XAmzTargetAmazonPersonalizeCreateEventTrackerRouter,
  XAmzTargetAmazonPersonalizeCreateFilter: XAmzTargetAmazonPersonalizeCreateFilterRouter,
  XAmzTargetAmazonPersonalizeCreateMetricAttribution:
    XAmzTargetAmazonPersonalizeCreateMetricAttributionRouter,
  XAmzTargetAmazonPersonalizeCreateRecommender: XAmzTargetAmazonPersonalizeCreateRecommenderRouter,
  XAmzTargetAmazonPersonalizeCreateSchema: XAmzTargetAmazonPersonalizeCreateSchemaRouter,
  XAmzTargetAmazonPersonalizeCreateSolution: XAmzTargetAmazonPersonalizeCreateSolutionRouter,
  XAmzTargetAmazonPersonalizeCreateSolutionVersion:
    XAmzTargetAmazonPersonalizeCreateSolutionVersionRouter,
  XAmzTargetAmazonPersonalizeDeleteCampaign: XAmzTargetAmazonPersonalizeDeleteCampaignRouter,
  XAmzTargetAmazonPersonalizeDeleteDataset: XAmzTargetAmazonPersonalizeDeleteDatasetRouter,
  XAmzTargetAmazonPersonalizeDeleteDatasetGroup:
    XAmzTargetAmazonPersonalizeDeleteDatasetGroupRouter,
  XAmzTargetAmazonPersonalizeDeleteEventTracker:
    XAmzTargetAmazonPersonalizeDeleteEventTrackerRouter,
  XAmzTargetAmazonPersonalizeDeleteFilter: XAmzTargetAmazonPersonalizeDeleteFilterRouter,
  XAmzTargetAmazonPersonalizeDeleteMetricAttribution:
    XAmzTargetAmazonPersonalizeDeleteMetricAttributionRouter,
  XAmzTargetAmazonPersonalizeDeleteRecommender: XAmzTargetAmazonPersonalizeDeleteRecommenderRouter,
  XAmzTargetAmazonPersonalizeDeleteSchema: XAmzTargetAmazonPersonalizeDeleteSchemaRouter,
  XAmzTargetAmazonPersonalizeDeleteSolution: XAmzTargetAmazonPersonalizeDeleteSolutionRouter,
  XAmzTargetAmazonPersonalizeDescribeAlgorithm: XAmzTargetAmazonPersonalizeDescribeAlgorithmRouter,
  XAmzTargetAmazonPersonalizeDescribeBatchInferenceJob:
    XAmzTargetAmazonPersonalizeDescribeBatchInferenceJobRouter,
  XAmzTargetAmazonPersonalizeDescribeBatchSegmentJob:
    XAmzTargetAmazonPersonalizeDescribeBatchSegmentJobRouter,
  XAmzTargetAmazonPersonalizeDescribeCampaign: XAmzTargetAmazonPersonalizeDescribeCampaignRouter,
  XAmzTargetAmazonPersonalizeDescribeDataset: XAmzTargetAmazonPersonalizeDescribeDatasetRouter,
  XAmzTargetAmazonPersonalizeDescribeDatasetExportJob:
    XAmzTargetAmazonPersonalizeDescribeDatasetExportJobRouter,
  XAmzTargetAmazonPersonalizeDescribeDatasetGroup:
    XAmzTargetAmazonPersonalizeDescribeDatasetGroupRouter,
  XAmzTargetAmazonPersonalizeDescribeDatasetImportJob:
    XAmzTargetAmazonPersonalizeDescribeDatasetImportJobRouter,
  XAmzTargetAmazonPersonalizeDescribeEventTracker:
    XAmzTargetAmazonPersonalizeDescribeEventTrackerRouter,
  XAmzTargetAmazonPersonalizeDescribeFeatureTransformation:
    XAmzTargetAmazonPersonalizeDescribeFeatureTransformationRouter,
  XAmzTargetAmazonPersonalizeDescribeFilter: XAmzTargetAmazonPersonalizeDescribeFilterRouter,
  XAmzTargetAmazonPersonalizeDescribeMetricAttribution:
    XAmzTargetAmazonPersonalizeDescribeMetricAttributionRouter,
  XAmzTargetAmazonPersonalizeDescribeRecipe: XAmzTargetAmazonPersonalizeDescribeRecipeRouter,
  XAmzTargetAmazonPersonalizeDescribeRecommender:
    XAmzTargetAmazonPersonalizeDescribeRecommenderRouter,
  XAmzTargetAmazonPersonalizeDescribeSchema: XAmzTargetAmazonPersonalizeDescribeSchemaRouter,
  XAmzTargetAmazonPersonalizeDescribeSolution: XAmzTargetAmazonPersonalizeDescribeSolutionRouter,
  XAmzTargetAmazonPersonalizeDescribeSolutionVersion:
    XAmzTargetAmazonPersonalizeDescribeSolutionVersionRouter,
  XAmzTargetAmazonPersonalizeGetSolutionMetrics:
    XAmzTargetAmazonPersonalizeGetSolutionMetricsRouter,
  XAmzTargetAmazonPersonalizeListBatchInferenceJobs:
    XAmzTargetAmazonPersonalizeListBatchInferenceJobsRouter,
  XAmzTargetAmazonPersonalizeListBatchSegmentJobs:
    XAmzTargetAmazonPersonalizeListBatchSegmentJobsRouter,
  XAmzTargetAmazonPersonalizeListCampaigns: XAmzTargetAmazonPersonalizeListCampaignsRouter,
  XAmzTargetAmazonPersonalizeListDatasetExportJobs:
    XAmzTargetAmazonPersonalizeListDatasetExportJobsRouter,
  XAmzTargetAmazonPersonalizeListDatasetGroups: XAmzTargetAmazonPersonalizeListDatasetGroupsRouter,
  XAmzTargetAmazonPersonalizeListDatasetImportJobs:
    XAmzTargetAmazonPersonalizeListDatasetImportJobsRouter,
  XAmzTargetAmazonPersonalizeListDatasets: XAmzTargetAmazonPersonalizeListDatasetsRouter,
  XAmzTargetAmazonPersonalizeListEventTrackers: XAmzTargetAmazonPersonalizeListEventTrackersRouter,
  XAmzTargetAmazonPersonalizeListFilters: XAmzTargetAmazonPersonalizeListFiltersRouter,
  XAmzTargetAmazonPersonalizeListMetricAttributionMetrics:
    XAmzTargetAmazonPersonalizeListMetricAttributionMetricsRouter,
  XAmzTargetAmazonPersonalizeListMetricAttributions:
    XAmzTargetAmazonPersonalizeListMetricAttributionsRouter,
  XAmzTargetAmazonPersonalizeListRecipes: XAmzTargetAmazonPersonalizeListRecipesRouter,
  XAmzTargetAmazonPersonalizeListRecommenders: XAmzTargetAmazonPersonalizeListRecommendersRouter,
  XAmzTargetAmazonPersonalizeListSchemas: XAmzTargetAmazonPersonalizeListSchemasRouter,
  XAmzTargetAmazonPersonalizeListSolutionVersions:
    XAmzTargetAmazonPersonalizeListSolutionVersionsRouter,
  XAmzTargetAmazonPersonalizeListSolutions: XAmzTargetAmazonPersonalizeListSolutionsRouter,
  XAmzTargetAmazonPersonalizeListTagsForResource:
    XAmzTargetAmazonPersonalizeListTagsForResourceRouter,
  XAmzTargetAmazonPersonalizeStartRecommender: XAmzTargetAmazonPersonalizeStartRecommenderRouter,
  XAmzTargetAmazonPersonalizeStopRecommender: XAmzTargetAmazonPersonalizeStopRecommenderRouter,
  XAmzTargetAmazonPersonalizeStopSolutionVersionCreation:
    XAmzTargetAmazonPersonalizeStopSolutionVersionCreationRouter,
  XAmzTargetAmazonPersonalizeTagResource: XAmzTargetAmazonPersonalizeTagResourceRouter,
  XAmzTargetAmazonPersonalizeUntagResource: XAmzTargetAmazonPersonalizeUntagResourceRouter,
  XAmzTargetAmazonPersonalizeUpdateCampaign: XAmzTargetAmazonPersonalizeUpdateCampaignRouter,
  XAmzTargetAmazonPersonalizeUpdateMetricAttribution:
    XAmzTargetAmazonPersonalizeUpdateMetricAttributionRouter,
  XAmzTargetAmazonPersonalizeUpdateRecommender: XAmzTargetAmazonPersonalizeUpdateRecommenderRouter,
})

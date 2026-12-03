import { initTRPC } from '@trpc/server'
import { XAmzTargetAWSLookoutEquipmentFrontendServiceCreateDatasetRouter } from './x-amz-target-aws-lookout-equipment-frontend-service-create-dataset'
import { XAmzTargetAWSLookoutEquipmentFrontendServiceCreateInferenceSchedulerRouter } from './x-amz-target-aws-lookout-equipment-frontend-service-create-inference-scheduler'
import { XAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabelRouter } from './x-amz-target-aws-lookout-equipment-frontend-service-create-label'
import { XAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabelGroupRouter } from './x-amz-target-aws-lookout-equipment-frontend-service-create-label-group'
import { XAmzTargetAWSLookoutEquipmentFrontendServiceCreateModelRouter } from './x-amz-target-aws-lookout-equipment-frontend-service-create-model'
import { XAmzTargetAWSLookoutEquipmentFrontendServiceDeleteDatasetRouter } from './x-amz-target-aws-lookout-equipment-frontend-service-delete-dataset'
import { XAmzTargetAWSLookoutEquipmentFrontendServiceDeleteInferenceSchedulerRouter } from './x-amz-target-aws-lookout-equipment-frontend-service-delete-inference-scheduler'
import { XAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabelRouter } from './x-amz-target-aws-lookout-equipment-frontend-service-delete-label'
import { XAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabelGroupRouter } from './x-amz-target-aws-lookout-equipment-frontend-service-delete-label-group'
import { XAmzTargetAWSLookoutEquipmentFrontendServiceDeleteModelRouter } from './x-amz-target-aws-lookout-equipment-frontend-service-delete-model'
import { XAmzTargetAWSLookoutEquipmentFrontendServiceDescribeDataIngestionJobRouter } from './x-amz-target-aws-lookout-equipment-frontend-service-describe-data-ingestion-job'
import { XAmzTargetAWSLookoutEquipmentFrontendServiceDescribeDatasetRouter } from './x-amz-target-aws-lookout-equipment-frontend-service-describe-dataset'
import { XAmzTargetAWSLookoutEquipmentFrontendServiceDescribeInferenceSchedulerRouter } from './x-amz-target-aws-lookout-equipment-frontend-service-describe-inference-scheduler'
import { XAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabelRouter } from './x-amz-target-aws-lookout-equipment-frontend-service-describe-label'
import { XAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabelGroupRouter } from './x-amz-target-aws-lookout-equipment-frontend-service-describe-label-group'
import { XAmzTargetAWSLookoutEquipmentFrontendServiceDescribeModelRouter } from './x-amz-target-aws-lookout-equipment-frontend-service-describe-model'
import { XAmzTargetAWSLookoutEquipmentFrontendServiceListDataIngestionJobsRouter } from './x-amz-target-aws-lookout-equipment-frontend-service-list-data-ingestion-jobs'
import { XAmzTargetAWSLookoutEquipmentFrontendServiceListDatasetsRouter } from './x-amz-target-aws-lookout-equipment-frontend-service-list-datasets'
import { XAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceEventsRouter } from './x-amz-target-aws-lookout-equipment-frontend-service-list-inference-events'
import { XAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceExecutionsRouter } from './x-amz-target-aws-lookout-equipment-frontend-service-list-inference-executions'
import { XAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceSchedulersRouter } from './x-amz-target-aws-lookout-equipment-frontend-service-list-inference-schedulers'
import { XAmzTargetAWSLookoutEquipmentFrontendServiceListLabelGroupsRouter } from './x-amz-target-aws-lookout-equipment-frontend-service-list-label-groups'
import { XAmzTargetAWSLookoutEquipmentFrontendServiceListLabelsRouter } from './x-amz-target-aws-lookout-equipment-frontend-service-list-labels'
import { XAmzTargetAWSLookoutEquipmentFrontendServiceListModelsRouter } from './x-amz-target-aws-lookout-equipment-frontend-service-list-models'
import { XAmzTargetAWSLookoutEquipmentFrontendServiceListSensorStatisticsRouter } from './x-amz-target-aws-lookout-equipment-frontend-service-list-sensor-statistics'
import { XAmzTargetAWSLookoutEquipmentFrontendServiceListTagsForResourceRouter } from './x-amz-target-aws-lookout-equipment-frontend-service-list-tags-for-resource'
import { XAmzTargetAWSLookoutEquipmentFrontendServiceStartDataIngestionJobRouter } from './x-amz-target-aws-lookout-equipment-frontend-service-start-data-ingestion-job'
import { XAmzTargetAWSLookoutEquipmentFrontendServiceStartInferenceSchedulerRouter } from './x-amz-target-aws-lookout-equipment-frontend-service-start-inference-scheduler'
import { XAmzTargetAWSLookoutEquipmentFrontendServiceStopInferenceSchedulerRouter } from './x-amz-target-aws-lookout-equipment-frontend-service-stop-inference-scheduler'
import { XAmzTargetAWSLookoutEquipmentFrontendServiceTagResourceRouter } from './x-amz-target-aws-lookout-equipment-frontend-service-tag-resource'
import { XAmzTargetAWSLookoutEquipmentFrontendServiceUntagResourceRouter } from './x-amz-target-aws-lookout-equipment-frontend-service-untag-resource'
import { XAmzTargetAWSLookoutEquipmentFrontendServiceUpdateInferenceSchedulerRouter } from './x-amz-target-aws-lookout-equipment-frontend-service-update-inference-scheduler'
import { XAmzTargetAWSLookoutEquipmentFrontendServiceUpdateLabelGroupRouter } from './x-amz-target-aws-lookout-equipment-frontend-service-update-label-group'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAWSLookoutEquipmentFrontendServiceCreateDataset:
    XAmzTargetAWSLookoutEquipmentFrontendServiceCreateDatasetRouter,
  XAmzTargetAWSLookoutEquipmentFrontendServiceCreateInferenceScheduler:
    XAmzTargetAWSLookoutEquipmentFrontendServiceCreateInferenceSchedulerRouter,
  XAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabel:
    XAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabelRouter,
  XAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabelGroup:
    XAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabelGroupRouter,
  XAmzTargetAWSLookoutEquipmentFrontendServiceCreateModel:
    XAmzTargetAWSLookoutEquipmentFrontendServiceCreateModelRouter,
  XAmzTargetAWSLookoutEquipmentFrontendServiceDeleteDataset:
    XAmzTargetAWSLookoutEquipmentFrontendServiceDeleteDatasetRouter,
  XAmzTargetAWSLookoutEquipmentFrontendServiceDeleteInferenceScheduler:
    XAmzTargetAWSLookoutEquipmentFrontendServiceDeleteInferenceSchedulerRouter,
  XAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabel:
    XAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabelRouter,
  XAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabelGroup:
    XAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabelGroupRouter,
  XAmzTargetAWSLookoutEquipmentFrontendServiceDeleteModel:
    XAmzTargetAWSLookoutEquipmentFrontendServiceDeleteModelRouter,
  XAmzTargetAWSLookoutEquipmentFrontendServiceDescribeDataIngestionJob:
    XAmzTargetAWSLookoutEquipmentFrontendServiceDescribeDataIngestionJobRouter,
  XAmzTargetAWSLookoutEquipmentFrontendServiceDescribeDataset:
    XAmzTargetAWSLookoutEquipmentFrontendServiceDescribeDatasetRouter,
  XAmzTargetAWSLookoutEquipmentFrontendServiceDescribeInferenceScheduler:
    XAmzTargetAWSLookoutEquipmentFrontendServiceDescribeInferenceSchedulerRouter,
  XAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabel:
    XAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabelRouter,
  XAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabelGroup:
    XAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabelGroupRouter,
  XAmzTargetAWSLookoutEquipmentFrontendServiceDescribeModel:
    XAmzTargetAWSLookoutEquipmentFrontendServiceDescribeModelRouter,
  XAmzTargetAWSLookoutEquipmentFrontendServiceListDataIngestionJobs:
    XAmzTargetAWSLookoutEquipmentFrontendServiceListDataIngestionJobsRouter,
  XAmzTargetAWSLookoutEquipmentFrontendServiceListDatasets:
    XAmzTargetAWSLookoutEquipmentFrontendServiceListDatasetsRouter,
  XAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceEvents:
    XAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceEventsRouter,
  XAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceExecutions:
    XAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceExecutionsRouter,
  XAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceSchedulers:
    XAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceSchedulersRouter,
  XAmzTargetAWSLookoutEquipmentFrontendServiceListLabelGroups:
    XAmzTargetAWSLookoutEquipmentFrontendServiceListLabelGroupsRouter,
  XAmzTargetAWSLookoutEquipmentFrontendServiceListLabels:
    XAmzTargetAWSLookoutEquipmentFrontendServiceListLabelsRouter,
  XAmzTargetAWSLookoutEquipmentFrontendServiceListModels:
    XAmzTargetAWSLookoutEquipmentFrontendServiceListModelsRouter,
  XAmzTargetAWSLookoutEquipmentFrontendServiceListSensorStatistics:
    XAmzTargetAWSLookoutEquipmentFrontendServiceListSensorStatisticsRouter,
  XAmzTargetAWSLookoutEquipmentFrontendServiceListTagsForResource:
    XAmzTargetAWSLookoutEquipmentFrontendServiceListTagsForResourceRouter,
  XAmzTargetAWSLookoutEquipmentFrontendServiceStartDataIngestionJob:
    XAmzTargetAWSLookoutEquipmentFrontendServiceStartDataIngestionJobRouter,
  XAmzTargetAWSLookoutEquipmentFrontendServiceStartInferenceScheduler:
    XAmzTargetAWSLookoutEquipmentFrontendServiceStartInferenceSchedulerRouter,
  XAmzTargetAWSLookoutEquipmentFrontendServiceStopInferenceScheduler:
    XAmzTargetAWSLookoutEquipmentFrontendServiceStopInferenceSchedulerRouter,
  XAmzTargetAWSLookoutEquipmentFrontendServiceTagResource:
    XAmzTargetAWSLookoutEquipmentFrontendServiceTagResourceRouter,
  XAmzTargetAWSLookoutEquipmentFrontendServiceUntagResource:
    XAmzTargetAWSLookoutEquipmentFrontendServiceUntagResourceRouter,
  XAmzTargetAWSLookoutEquipmentFrontendServiceUpdateInferenceScheduler:
    XAmzTargetAWSLookoutEquipmentFrontendServiceUpdateInferenceSchedulerRouter,
  XAmzTargetAWSLookoutEquipmentFrontendServiceUpdateLabelGroup:
    XAmzTargetAWSLookoutEquipmentFrontendServiceUpdateLabelGroupRouter,
})

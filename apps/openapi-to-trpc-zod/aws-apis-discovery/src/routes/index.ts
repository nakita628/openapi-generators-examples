import { initTRPC } from '@trpc/server'
import { XAmzTargetAWSPoseidonServiceV20151101AssociateConfigurationItemsToApplicationRouter } from './x-amz-target-aws-poseidon-service-v20151101-associate-configuration-items-to-application'
import { XAmzTargetAWSPoseidonServiceV20151101BatchDeleteImportDataRouter } from './x-amz-target-aws-poseidon-service-v20151101-batch-delete-import-data'
import { XAmzTargetAWSPoseidonServiceV20151101CreateApplicationRouter } from './x-amz-target-aws-poseidon-service-v20151101-create-application'
import { XAmzTargetAWSPoseidonServiceV20151101CreateTagsRouter } from './x-amz-target-aws-poseidon-service-v20151101-create-tags'
import { XAmzTargetAWSPoseidonServiceV20151101DeleteApplicationsRouter } from './x-amz-target-aws-poseidon-service-v20151101-delete-applications'
import { XAmzTargetAWSPoseidonServiceV20151101DeleteTagsRouter } from './x-amz-target-aws-poseidon-service-v20151101-delete-tags'
import { XAmzTargetAWSPoseidonServiceV20151101DescribeAgentsRouter } from './x-amz-target-aws-poseidon-service-v20151101-describe-agents'
import { XAmzTargetAWSPoseidonServiceV20151101DescribeConfigurationsRouter } from './x-amz-target-aws-poseidon-service-v20151101-describe-configurations'
import { XAmzTargetAWSPoseidonServiceV20151101DescribeContinuousExportsRouter } from './x-amz-target-aws-poseidon-service-v20151101-describe-continuous-exports'
import { XAmzTargetAWSPoseidonServiceV20151101DescribeExportConfigurationsRouter } from './x-amz-target-aws-poseidon-service-v20151101-describe-export-configurations'
import { XAmzTargetAWSPoseidonServiceV20151101DescribeExportTasksRouter } from './x-amz-target-aws-poseidon-service-v20151101-describe-export-tasks'
import { XAmzTargetAWSPoseidonServiceV20151101DescribeImportTasksRouter } from './x-amz-target-aws-poseidon-service-v20151101-describe-import-tasks'
import { XAmzTargetAWSPoseidonServiceV20151101DescribeTagsRouter } from './x-amz-target-aws-poseidon-service-v20151101-describe-tags'
import { XAmzTargetAWSPoseidonServiceV20151101DisassociateConfigurationItemsFromApplicationRouter } from './x-amz-target-aws-poseidon-service-v20151101-disassociate-configuration-items-from-application'
import { XAmzTargetAWSPoseidonServiceV20151101ExportConfigurationsRouter } from './x-amz-target-aws-poseidon-service-v20151101-export-configurations'
import { XAmzTargetAWSPoseidonServiceV20151101GetDiscoverySummaryRouter } from './x-amz-target-aws-poseidon-service-v20151101-get-discovery-summary'
import { XAmzTargetAWSPoseidonServiceV20151101ListConfigurationsRouter } from './x-amz-target-aws-poseidon-service-v20151101-list-configurations'
import { XAmzTargetAWSPoseidonServiceV20151101ListServerNeighborsRouter } from './x-amz-target-aws-poseidon-service-v20151101-list-server-neighbors'
import { XAmzTargetAWSPoseidonServiceV20151101StartContinuousExportRouter } from './x-amz-target-aws-poseidon-service-v20151101-start-continuous-export'
import { XAmzTargetAWSPoseidonServiceV20151101StartDataCollectionByAgentIdsRouter } from './x-amz-target-aws-poseidon-service-v20151101-start-data-collection-by-agent-ids'
import { XAmzTargetAWSPoseidonServiceV20151101StartExportTaskRouter } from './x-amz-target-aws-poseidon-service-v20151101-start-export-task'
import { XAmzTargetAWSPoseidonServiceV20151101StartImportTaskRouter } from './x-amz-target-aws-poseidon-service-v20151101-start-import-task'
import { XAmzTargetAWSPoseidonServiceV20151101StopContinuousExportRouter } from './x-amz-target-aws-poseidon-service-v20151101-stop-continuous-export'
import { XAmzTargetAWSPoseidonServiceV20151101StopDataCollectionByAgentIdsRouter } from './x-amz-target-aws-poseidon-service-v20151101-stop-data-collection-by-agent-ids'
import { XAmzTargetAWSPoseidonServiceV20151101UpdateApplicationRouter } from './x-amz-target-aws-poseidon-service-v20151101-update-application'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAWSPoseidonServiceV20151101AssociateConfigurationItemsToApplication:
    XAmzTargetAWSPoseidonServiceV20151101AssociateConfigurationItemsToApplicationRouter,
  XAmzTargetAWSPoseidonServiceV20151101BatchDeleteImportData:
    XAmzTargetAWSPoseidonServiceV20151101BatchDeleteImportDataRouter,
  XAmzTargetAWSPoseidonServiceV20151101CreateApplication:
    XAmzTargetAWSPoseidonServiceV20151101CreateApplicationRouter,
  XAmzTargetAWSPoseidonServiceV20151101CreateTags:
    XAmzTargetAWSPoseidonServiceV20151101CreateTagsRouter,
  XAmzTargetAWSPoseidonServiceV20151101DeleteApplications:
    XAmzTargetAWSPoseidonServiceV20151101DeleteApplicationsRouter,
  XAmzTargetAWSPoseidonServiceV20151101DeleteTags:
    XAmzTargetAWSPoseidonServiceV20151101DeleteTagsRouter,
  XAmzTargetAWSPoseidonServiceV20151101DescribeAgents:
    XAmzTargetAWSPoseidonServiceV20151101DescribeAgentsRouter,
  XAmzTargetAWSPoseidonServiceV20151101DescribeConfigurations:
    XAmzTargetAWSPoseidonServiceV20151101DescribeConfigurationsRouter,
  XAmzTargetAWSPoseidonServiceV20151101DescribeContinuousExports:
    XAmzTargetAWSPoseidonServiceV20151101DescribeContinuousExportsRouter,
  XAmzTargetAWSPoseidonServiceV20151101DescribeExportConfigurations:
    XAmzTargetAWSPoseidonServiceV20151101DescribeExportConfigurationsRouter,
  XAmzTargetAWSPoseidonServiceV20151101DescribeExportTasks:
    XAmzTargetAWSPoseidonServiceV20151101DescribeExportTasksRouter,
  XAmzTargetAWSPoseidonServiceV20151101DescribeImportTasks:
    XAmzTargetAWSPoseidonServiceV20151101DescribeImportTasksRouter,
  XAmzTargetAWSPoseidonServiceV20151101DescribeTags:
    XAmzTargetAWSPoseidonServiceV20151101DescribeTagsRouter,
  XAmzTargetAWSPoseidonServiceV20151101DisassociateConfigurationItemsFromApplication:
    XAmzTargetAWSPoseidonServiceV20151101DisassociateConfigurationItemsFromApplicationRouter,
  XAmzTargetAWSPoseidonServiceV20151101ExportConfigurations:
    XAmzTargetAWSPoseidonServiceV20151101ExportConfigurationsRouter,
  XAmzTargetAWSPoseidonServiceV20151101GetDiscoverySummary:
    XAmzTargetAWSPoseidonServiceV20151101GetDiscoverySummaryRouter,
  XAmzTargetAWSPoseidonServiceV20151101ListConfigurations:
    XAmzTargetAWSPoseidonServiceV20151101ListConfigurationsRouter,
  XAmzTargetAWSPoseidonServiceV20151101ListServerNeighbors:
    XAmzTargetAWSPoseidonServiceV20151101ListServerNeighborsRouter,
  XAmzTargetAWSPoseidonServiceV20151101StartContinuousExport:
    XAmzTargetAWSPoseidonServiceV20151101StartContinuousExportRouter,
  XAmzTargetAWSPoseidonServiceV20151101StartDataCollectionByAgentIds:
    XAmzTargetAWSPoseidonServiceV20151101StartDataCollectionByAgentIdsRouter,
  XAmzTargetAWSPoseidonServiceV20151101StartExportTask:
    XAmzTargetAWSPoseidonServiceV20151101StartExportTaskRouter,
  XAmzTargetAWSPoseidonServiceV20151101StartImportTask:
    XAmzTargetAWSPoseidonServiceV20151101StartImportTaskRouter,
  XAmzTargetAWSPoseidonServiceV20151101StopContinuousExport:
    XAmzTargetAWSPoseidonServiceV20151101StopContinuousExportRouter,
  XAmzTargetAWSPoseidonServiceV20151101StopDataCollectionByAgentIds:
    XAmzTargetAWSPoseidonServiceV20151101StopDataCollectionByAgentIdsRouter,
  XAmzTargetAWSPoseidonServiceV20151101UpdateApplication:
    XAmzTargetAWSPoseidonServiceV20151101UpdateApplicationRouter,
})

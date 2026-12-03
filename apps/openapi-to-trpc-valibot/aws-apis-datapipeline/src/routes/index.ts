import { initTRPC } from '@trpc/server'
import { XAmzTargetDataPipelineActivatePipelineRouter } from './x-amz-target-data-pipeline-activate-pipeline'
import { XAmzTargetDataPipelineAddTagsRouter } from './x-amz-target-data-pipeline-add-tags'
import { XAmzTargetDataPipelineCreatePipelineRouter } from './x-amz-target-data-pipeline-create-pipeline'
import { XAmzTargetDataPipelineDeactivatePipelineRouter } from './x-amz-target-data-pipeline-deactivate-pipeline'
import { XAmzTargetDataPipelineDeletePipelineRouter } from './x-amz-target-data-pipeline-delete-pipeline'
import { XAmzTargetDataPipelineDescribeObjectsRouter } from './x-amz-target-data-pipeline-describe-objects'
import { XAmzTargetDataPipelineDescribePipelinesRouter } from './x-amz-target-data-pipeline-describe-pipelines'
import { XAmzTargetDataPipelineEvaluateExpressionRouter } from './x-amz-target-data-pipeline-evaluate-expression'
import { XAmzTargetDataPipelineGetPipelineDefinitionRouter } from './x-amz-target-data-pipeline-get-pipeline-definition'
import { XAmzTargetDataPipelineListPipelinesRouter } from './x-amz-target-data-pipeline-list-pipelines'
import { XAmzTargetDataPipelinePollForTaskRouter } from './x-amz-target-data-pipeline-poll-for-task'
import { XAmzTargetDataPipelinePutPipelineDefinitionRouter } from './x-amz-target-data-pipeline-put-pipeline-definition'
import { XAmzTargetDataPipelineQueryObjectsRouter } from './x-amz-target-data-pipeline-query-objects'
import { XAmzTargetDataPipelineRemoveTagsRouter } from './x-amz-target-data-pipeline-remove-tags'
import { XAmzTargetDataPipelineReportTaskProgressRouter } from './x-amz-target-data-pipeline-report-task-progress'
import { XAmzTargetDataPipelineReportTaskRunnerHeartbeatRouter } from './x-amz-target-data-pipeline-report-task-runner-heartbeat'
import { XAmzTargetDataPipelineSetStatusRouter } from './x-amz-target-data-pipeline-set-status'
import { XAmzTargetDataPipelineSetTaskStatusRouter } from './x-amz-target-data-pipeline-set-task-status'
import { XAmzTargetDataPipelineValidatePipelineDefinitionRouter } from './x-amz-target-data-pipeline-validate-pipeline-definition'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetDataPipelineActivatePipeline: XAmzTargetDataPipelineActivatePipelineRouter,
  XAmzTargetDataPipelineAddTags: XAmzTargetDataPipelineAddTagsRouter,
  XAmzTargetDataPipelineCreatePipeline: XAmzTargetDataPipelineCreatePipelineRouter,
  XAmzTargetDataPipelineDeactivatePipeline: XAmzTargetDataPipelineDeactivatePipelineRouter,
  XAmzTargetDataPipelineDeletePipeline: XAmzTargetDataPipelineDeletePipelineRouter,
  XAmzTargetDataPipelineDescribeObjects: XAmzTargetDataPipelineDescribeObjectsRouter,
  XAmzTargetDataPipelineDescribePipelines: XAmzTargetDataPipelineDescribePipelinesRouter,
  XAmzTargetDataPipelineEvaluateExpression: XAmzTargetDataPipelineEvaluateExpressionRouter,
  XAmzTargetDataPipelineGetPipelineDefinition: XAmzTargetDataPipelineGetPipelineDefinitionRouter,
  XAmzTargetDataPipelineListPipelines: XAmzTargetDataPipelineListPipelinesRouter,
  XAmzTargetDataPipelinePollForTask: XAmzTargetDataPipelinePollForTaskRouter,
  XAmzTargetDataPipelinePutPipelineDefinition: XAmzTargetDataPipelinePutPipelineDefinitionRouter,
  XAmzTargetDataPipelineQueryObjects: XAmzTargetDataPipelineQueryObjectsRouter,
  XAmzTargetDataPipelineRemoveTags: XAmzTargetDataPipelineRemoveTagsRouter,
  XAmzTargetDataPipelineReportTaskProgress: XAmzTargetDataPipelineReportTaskProgressRouter,
  XAmzTargetDataPipelineReportTaskRunnerHeartbeat:
    XAmzTargetDataPipelineReportTaskRunnerHeartbeatRouter,
  XAmzTargetDataPipelineSetStatus: XAmzTargetDataPipelineSetStatusRouter,
  XAmzTargetDataPipelineSetTaskStatus: XAmzTargetDataPipelineSetTaskStatusRouter,
  XAmzTargetDataPipelineValidatePipelineDefinition:
    XAmzTargetDataPipelineValidatePipelineDefinitionRouter,
})

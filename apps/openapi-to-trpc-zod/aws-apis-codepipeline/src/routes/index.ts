import { initTRPC } from '@trpc/server'
import { XAmzTargetCodePipeline20150709AcknowledgeJobRouter } from './x-amz-target-code-pipeline20150709-acknowledge-job'
import { XAmzTargetCodePipeline20150709AcknowledgeThirdPartyJobRouter } from './x-amz-target-code-pipeline20150709-acknowledge-third-party-job'
import { XAmzTargetCodePipeline20150709CreateCustomActionTypeRouter } from './x-amz-target-code-pipeline20150709-create-custom-action-type'
import { XAmzTargetCodePipeline20150709CreatePipelineRouter } from './x-amz-target-code-pipeline20150709-create-pipeline'
import { XAmzTargetCodePipeline20150709DeleteCustomActionTypeRouter } from './x-amz-target-code-pipeline20150709-delete-custom-action-type'
import { XAmzTargetCodePipeline20150709DeletePipelineRouter } from './x-amz-target-code-pipeline20150709-delete-pipeline'
import { XAmzTargetCodePipeline20150709DeleteWebhookRouter } from './x-amz-target-code-pipeline20150709-delete-webhook'
import { XAmzTargetCodePipeline20150709DeregisterWebhookWithThirdPartyRouter } from './x-amz-target-code-pipeline20150709-deregister-webhook-with-third-party'
import { XAmzTargetCodePipeline20150709DisableStageTransitionRouter } from './x-amz-target-code-pipeline20150709-disable-stage-transition'
import { XAmzTargetCodePipeline20150709EnableStageTransitionRouter } from './x-amz-target-code-pipeline20150709-enable-stage-transition'
import { XAmzTargetCodePipeline20150709GetActionTypeRouter } from './x-amz-target-code-pipeline20150709-get-action-type'
import { XAmzTargetCodePipeline20150709GetJobDetailsRouter } from './x-amz-target-code-pipeline20150709-get-job-details'
import { XAmzTargetCodePipeline20150709GetPipelineRouter } from './x-amz-target-code-pipeline20150709-get-pipeline'
import { XAmzTargetCodePipeline20150709GetPipelineExecutionRouter } from './x-amz-target-code-pipeline20150709-get-pipeline-execution'
import { XAmzTargetCodePipeline20150709GetPipelineStateRouter } from './x-amz-target-code-pipeline20150709-get-pipeline-state'
import { XAmzTargetCodePipeline20150709GetThirdPartyJobDetailsRouter } from './x-amz-target-code-pipeline20150709-get-third-party-job-details'
import { XAmzTargetCodePipeline20150709ListActionExecutionsRouter } from './x-amz-target-code-pipeline20150709-list-action-executions'
import { XAmzTargetCodePipeline20150709ListActionTypesRouter } from './x-amz-target-code-pipeline20150709-list-action-types'
import { XAmzTargetCodePipeline20150709ListPipelineExecutionsRouter } from './x-amz-target-code-pipeline20150709-list-pipeline-executions'
import { XAmzTargetCodePipeline20150709ListPipelinesRouter } from './x-amz-target-code-pipeline20150709-list-pipelines'
import { XAmzTargetCodePipeline20150709ListTagsForResourceRouter } from './x-amz-target-code-pipeline20150709-list-tags-for-resource'
import { XAmzTargetCodePipeline20150709ListWebhooksRouter } from './x-amz-target-code-pipeline20150709-list-webhooks'
import { XAmzTargetCodePipeline20150709PollForJobsRouter } from './x-amz-target-code-pipeline20150709-poll-for-jobs'
import { XAmzTargetCodePipeline20150709PollForThirdPartyJobsRouter } from './x-amz-target-code-pipeline20150709-poll-for-third-party-jobs'
import { XAmzTargetCodePipeline20150709PutActionRevisionRouter } from './x-amz-target-code-pipeline20150709-put-action-revision'
import { XAmzTargetCodePipeline20150709PutApprovalResultRouter } from './x-amz-target-code-pipeline20150709-put-approval-result'
import { XAmzTargetCodePipeline20150709PutJobFailureResultRouter } from './x-amz-target-code-pipeline20150709-put-job-failure-result'
import { XAmzTargetCodePipeline20150709PutJobSuccessResultRouter } from './x-amz-target-code-pipeline20150709-put-job-success-result'
import { XAmzTargetCodePipeline20150709PutThirdPartyJobFailureResultRouter } from './x-amz-target-code-pipeline20150709-put-third-party-job-failure-result'
import { XAmzTargetCodePipeline20150709PutThirdPartyJobSuccessResultRouter } from './x-amz-target-code-pipeline20150709-put-third-party-job-success-result'
import { XAmzTargetCodePipeline20150709PutWebhookRouter } from './x-amz-target-code-pipeline20150709-put-webhook'
import { XAmzTargetCodePipeline20150709RegisterWebhookWithThirdPartyRouter } from './x-amz-target-code-pipeline20150709-register-webhook-with-third-party'
import { XAmzTargetCodePipeline20150709RetryStageExecutionRouter } from './x-amz-target-code-pipeline20150709-retry-stage-execution'
import { XAmzTargetCodePipeline20150709StartPipelineExecutionRouter } from './x-amz-target-code-pipeline20150709-start-pipeline-execution'
import { XAmzTargetCodePipeline20150709StopPipelineExecutionRouter } from './x-amz-target-code-pipeline20150709-stop-pipeline-execution'
import { XAmzTargetCodePipeline20150709TagResourceRouter } from './x-amz-target-code-pipeline20150709-tag-resource'
import { XAmzTargetCodePipeline20150709UntagResourceRouter } from './x-amz-target-code-pipeline20150709-untag-resource'
import { XAmzTargetCodePipeline20150709UpdateActionTypeRouter } from './x-amz-target-code-pipeline20150709-update-action-type'
import { XAmzTargetCodePipeline20150709UpdatePipelineRouter } from './x-amz-target-code-pipeline20150709-update-pipeline'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetCodePipeline20150709AcknowledgeJob: XAmzTargetCodePipeline20150709AcknowledgeJobRouter,
  XAmzTargetCodePipeline20150709AcknowledgeThirdPartyJob:
    XAmzTargetCodePipeline20150709AcknowledgeThirdPartyJobRouter,
  XAmzTargetCodePipeline20150709CreateCustomActionType:
    XAmzTargetCodePipeline20150709CreateCustomActionTypeRouter,
  XAmzTargetCodePipeline20150709CreatePipeline: XAmzTargetCodePipeline20150709CreatePipelineRouter,
  XAmzTargetCodePipeline20150709DeleteCustomActionType:
    XAmzTargetCodePipeline20150709DeleteCustomActionTypeRouter,
  XAmzTargetCodePipeline20150709DeletePipeline: XAmzTargetCodePipeline20150709DeletePipelineRouter,
  XAmzTargetCodePipeline20150709DeleteWebhook: XAmzTargetCodePipeline20150709DeleteWebhookRouter,
  XAmzTargetCodePipeline20150709DeregisterWebhookWithThirdParty:
    XAmzTargetCodePipeline20150709DeregisterWebhookWithThirdPartyRouter,
  XAmzTargetCodePipeline20150709DisableStageTransition:
    XAmzTargetCodePipeline20150709DisableStageTransitionRouter,
  XAmzTargetCodePipeline20150709EnableStageTransition:
    XAmzTargetCodePipeline20150709EnableStageTransitionRouter,
  XAmzTargetCodePipeline20150709GetActionType: XAmzTargetCodePipeline20150709GetActionTypeRouter,
  XAmzTargetCodePipeline20150709GetJobDetails: XAmzTargetCodePipeline20150709GetJobDetailsRouter,
  XAmzTargetCodePipeline20150709GetPipeline: XAmzTargetCodePipeline20150709GetPipelineRouter,
  XAmzTargetCodePipeline20150709GetPipelineExecution:
    XAmzTargetCodePipeline20150709GetPipelineExecutionRouter,
  XAmzTargetCodePipeline20150709GetPipelineState:
    XAmzTargetCodePipeline20150709GetPipelineStateRouter,
  XAmzTargetCodePipeline20150709GetThirdPartyJobDetails:
    XAmzTargetCodePipeline20150709GetThirdPartyJobDetailsRouter,
  XAmzTargetCodePipeline20150709ListActionExecutions:
    XAmzTargetCodePipeline20150709ListActionExecutionsRouter,
  XAmzTargetCodePipeline20150709ListActionTypes:
    XAmzTargetCodePipeline20150709ListActionTypesRouter,
  XAmzTargetCodePipeline20150709ListPipelineExecutions:
    XAmzTargetCodePipeline20150709ListPipelineExecutionsRouter,
  XAmzTargetCodePipeline20150709ListPipelines: XAmzTargetCodePipeline20150709ListPipelinesRouter,
  XAmzTargetCodePipeline20150709ListTagsForResource:
    XAmzTargetCodePipeline20150709ListTagsForResourceRouter,
  XAmzTargetCodePipeline20150709ListWebhooks: XAmzTargetCodePipeline20150709ListWebhooksRouter,
  XAmzTargetCodePipeline20150709PollForJobs: XAmzTargetCodePipeline20150709PollForJobsRouter,
  XAmzTargetCodePipeline20150709PollForThirdPartyJobs:
    XAmzTargetCodePipeline20150709PollForThirdPartyJobsRouter,
  XAmzTargetCodePipeline20150709PutActionRevision:
    XAmzTargetCodePipeline20150709PutActionRevisionRouter,
  XAmzTargetCodePipeline20150709PutApprovalResult:
    XAmzTargetCodePipeline20150709PutApprovalResultRouter,
  XAmzTargetCodePipeline20150709PutJobFailureResult:
    XAmzTargetCodePipeline20150709PutJobFailureResultRouter,
  XAmzTargetCodePipeline20150709PutJobSuccessResult:
    XAmzTargetCodePipeline20150709PutJobSuccessResultRouter,
  XAmzTargetCodePipeline20150709PutThirdPartyJobFailureResult:
    XAmzTargetCodePipeline20150709PutThirdPartyJobFailureResultRouter,
  XAmzTargetCodePipeline20150709PutThirdPartyJobSuccessResult:
    XAmzTargetCodePipeline20150709PutThirdPartyJobSuccessResultRouter,
  XAmzTargetCodePipeline20150709PutWebhook: XAmzTargetCodePipeline20150709PutWebhookRouter,
  XAmzTargetCodePipeline20150709RegisterWebhookWithThirdParty:
    XAmzTargetCodePipeline20150709RegisterWebhookWithThirdPartyRouter,
  XAmzTargetCodePipeline20150709RetryStageExecution:
    XAmzTargetCodePipeline20150709RetryStageExecutionRouter,
  XAmzTargetCodePipeline20150709StartPipelineExecution:
    XAmzTargetCodePipeline20150709StartPipelineExecutionRouter,
  XAmzTargetCodePipeline20150709StopPipelineExecution:
    XAmzTargetCodePipeline20150709StopPipelineExecutionRouter,
  XAmzTargetCodePipeline20150709TagResource: XAmzTargetCodePipeline20150709TagResourceRouter,
  XAmzTargetCodePipeline20150709UntagResource: XAmzTargetCodePipeline20150709UntagResourceRouter,
  XAmzTargetCodePipeline20150709UpdateActionType:
    XAmzTargetCodePipeline20150709UpdateActionTypeRouter,
  XAmzTargetCodePipeline20150709UpdatePipeline: XAmzTargetCodePipeline20150709UpdatePipelineRouter,
})

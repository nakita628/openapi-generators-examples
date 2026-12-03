import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AWSRegionNameSchema,
  AcknowledgeJobInputSchema,
  AcknowledgeJobOutputSchema,
  AcknowledgeThirdPartyJobInputSchema,
  AcknowledgeThirdPartyJobOutputSchema,
  ActionExecutionFilterSchema,
  ActionOwnerSchema,
  CreateCustomActionTypeInputSchema,
  CreateCustomActionTypeOutputSchema,
  CreatePipelineInputSchema,
  CreatePipelineOutputSchema,
  DeleteCustomActionTypeInputSchema,
  DeletePipelineInputSchema,
  DeleteWebhookInputSchema,
  DeleteWebhookOutputSchema,
  DeregisterWebhookWithThirdPartyInputSchema,
  DeregisterWebhookWithThirdPartyOutputSchema,
  DisableStageTransitionInputSchema,
  EnableStageTransitionInputSchema,
  GetActionTypeInputSchema,
  GetActionTypeOutputSchema,
  GetJobDetailsInputSchema,
  GetJobDetailsOutputSchema,
  GetPipelineExecutionInputSchema,
  GetPipelineExecutionOutputSchema,
  GetPipelineInputSchema,
  GetPipelineOutputSchema,
  GetPipelineStateInputSchema,
  GetPipelineStateOutputSchema,
  GetThirdPartyJobDetailsInputSchema,
  GetThirdPartyJobDetailsOutputSchema,
  ListActionExecutionsOutputSchema,
  ListActionTypesOutputSchema,
  ListPipelineExecutionsOutputSchema,
  ListPipelinesOutputSchema,
  ListTagsForResourceOutputSchema,
  ListWebhooksOutputSchema,
  PipelineNameSchema,
  PollForJobsInputSchema,
  PollForJobsOutputSchema,
  PollForThirdPartyJobsInputSchema,
  PollForThirdPartyJobsOutputSchema,
  PutActionRevisionInputSchema,
  PutActionRevisionOutputSchema,
  PutApprovalResultInputSchema,
  PutApprovalResultOutputSchema,
  PutJobFailureResultInputSchema,
  PutJobSuccessResultInputSchema,
  PutThirdPartyJobFailureResultInputSchema,
  PutThirdPartyJobSuccessResultInputSchema,
  PutWebhookInputSchema,
  PutWebhookOutputSchema,
  RegisterWebhookWithThirdPartyInputSchema,
  RegisterWebhookWithThirdPartyOutputSchema,
  ResourceArnSchema,
  RetryStageExecutionInputSchema,
  RetryStageExecutionOutputSchema,
  StartPipelineExecutionInputSchema,
  StartPipelineExecutionOutputSchema,
  StopPipelineExecutionInputSchema,
  StopPipelineExecutionOutputSchema,
  TagResourceInputSchema,
  TagResourceOutputSchema,
  UntagResourceInputSchema,
  UntagResourceOutputSchema,
  UpdateActionTypeInputSchema,
  UpdatePipelineInputSchema,
  UpdatePipelineOutputSchema,
} from './components'

export const contract = {
  postXAmzTargetCodePipeline20150709AcknowledgeJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.AcknowledgeJob',
      description:
        'Returns information about a specified job and whether that job has been received by the job worker. Used for custom actions only.',
      successDescription: 'Success',
    })
    .input(AcknowledgeJobInputSchema)
    .output(AcknowledgeJobOutputSchema),
  postXAmzTargetCodePipeline20150709AcknowledgeThirdPartyJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.AcknowledgeThirdPartyJob',
      description:
        'Confirms a job worker has received the specified job. Used for partner actions only.',
      successDescription: 'Success',
    })
    .input(AcknowledgeThirdPartyJobInputSchema)
    .output(AcknowledgeThirdPartyJobOutputSchema),
  postXAmzTargetCodePipeline20150709CreateCustomActionType: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.CreateCustomActionType',
      description:
        'Creates a new custom action that can be used in all pipelines associated with the Amazon Web Services account. Only used for custom actions.',
      successDescription: 'Success',
    })
    .input(CreateCustomActionTypeInputSchema)
    .output(CreateCustomActionTypeOutputSchema),
  postXAmzTargetCodePipeline20150709CreatePipeline: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.CreatePipeline',
      description:
        '<p>Creates a pipeline.</p> <note> <p>In the pipeline structure, you must include either <code>artifactStore</code> or <code>artifactStores</code> in your pipeline, but you cannot use both. If you create a cross-region action in your pipeline, you must use <code>artifactStores</code>.</p> </note>',
      successDescription: 'Success',
    })
    .input(CreatePipelineInputSchema)
    .output(CreatePipelineOutputSchema),
  postXAmzTargetCodePipeline20150709DeleteCustomActionType: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.DeleteCustomActionType',
      description:
        '<p>Marks a custom action as deleted. <code>PollForJobs</code> for the custom action fails after the action is marked for deletion. Used for custom actions only.</p> <important> <p>To re-create a custom action after it has been deleted you must use a string in the version field that has never been used before. This string can be an incremented version number, for example. To restore a deleted custom action, use a JSON file that is identical to the deleted action, including the original string in the version field.</p> </important>',
      successDescription: 'Success',
    })
    .input(DeleteCustomActionTypeInputSchema),
  postXAmzTargetCodePipeline20150709DeletePipeline: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.DeletePipeline',
      description: 'Deletes the specified pipeline.',
      successDescription: 'Success',
    })
    .input(DeletePipelineInputSchema),
  postXAmzTargetCodePipeline20150709DeleteWebhook: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.DeleteWebhook',
      description:
        'Deletes a previously created webhook by name. Deleting the webhook stops CodePipeline from starting a pipeline every time an external event occurs. The API returns successfully when trying to delete a webhook that is already deleted. If a deleted webhook is re-created by calling PutWebhook with the same name, it will have a different URL.',
      successDescription: 'Success',
    })
    .input(DeleteWebhookInputSchema)
    .output(DeleteWebhookOutputSchema),
  postXAmzTargetCodePipeline20150709DeregisterWebhookWithThirdParty: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.DeregisterWebhookWithThirdParty',
      description:
        'Removes the connection between the webhook that was created by CodePipeline and the external tool with events to be detected. Currently supported only for webhooks that target an action type of GitHub.',
      successDescription: 'Success',
    })
    .input(DeregisterWebhookWithThirdPartyInputSchema)
    .output(DeregisterWebhookWithThirdPartyOutputSchema),
  postXAmzTargetCodePipeline20150709DisableStageTransition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.DisableStageTransition',
      description:
        'Prevents artifacts in a pipeline from transitioning to the next stage in the pipeline.',
      successDescription: 'Success',
    })
    .input(DisableStageTransitionInputSchema),
  postXAmzTargetCodePipeline20150709EnableStageTransition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.EnableStageTransition',
      description: 'Enables artifacts in a pipeline to transition to a stage in a pipeline.',
      successDescription: 'Success',
    })
    .input(EnableStageTransitionInputSchema),
  postXAmzTargetCodePipeline20150709GetActionType: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.GetActionType',
      description:
        'Returns information about an action type created for an external provider, where the action is to be used by customers of the external provider. The action can be created with any supported integration model.',
      successDescription: 'Success',
    })
    .input(GetActionTypeInputSchema)
    .output(GetActionTypeOutputSchema),
  postXAmzTargetCodePipeline20150709GetJobDetails: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.GetJobDetails',
      description:
        '<p>Returns information about a job. Used for custom actions only.</p> <important> <p>When this API is called, CodePipeline returns temporary credentials for the S3 bucket used to store artifacts for the pipeline, if the action requires access to that S3 bucket for input or output artifacts. This API also returns any secret values defined for the action.</p> </important>',
      successDescription: 'Success',
    })
    .input(GetJobDetailsInputSchema)
    .output(GetJobDetailsOutputSchema),
  postXAmzTargetCodePipeline20150709GetPipeline: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.GetPipeline',
      description:
        'Returns the metadata, structure, stages, and actions of a pipeline. Can be used to return the entire structure of a pipeline in JSON format, which can then be modified and used to update the pipeline structure with <a>UpdatePipeline</a>.',
      successDescription: 'Success',
    })
    .input(GetPipelineInputSchema)
    .output(GetPipelineOutputSchema),
  postXAmzTargetCodePipeline20150709GetPipelineExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.GetPipelineExecution',
      description:
        'Returns information about an execution of a pipeline, including details about artifacts, the pipeline execution ID, and the name, version, and status of the pipeline.',
      successDescription: 'Success',
    })
    .input(GetPipelineExecutionInputSchema)
    .output(GetPipelineExecutionOutputSchema),
  postXAmzTargetCodePipeline20150709GetPipelineState: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.GetPipelineState',
      description:
        '<p>Returns information about the state of a pipeline, including the stages and actions.</p> <note> <p>Values returned in the <code>revisionId</code> and <code>revisionUrl</code> fields indicate the source revision information, such as the commit ID, for the current state.</p> </note>',
      successDescription: 'Success',
    })
    .input(GetPipelineStateInputSchema)
    .output(GetPipelineStateOutputSchema),
  postXAmzTargetCodePipeline20150709GetThirdPartyJobDetails: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.GetThirdPartyJobDetails',
      description:
        '<p>Requests the details of a job for a third party action. Used for partner actions only.</p> <important> <p>When this API is called, CodePipeline returns temporary credentials for the S3 bucket used to store artifacts for the pipeline, if the action requires access to that S3 bucket for input or output artifacts. This API also returns any secret values defined for the action.</p> </important>',
      successDescription: 'Success',
    })
    .input(GetThirdPartyJobDetailsInputSchema)
    .output(GetThirdPartyJobDetailsOutputSchema),
  postXAmzTargetCodePipeline20150709ListActionExecutions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.ListActionExecutions',
      description: 'Lists the action executions that have occurred in a pipeline.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        pipelineName: z.intersection(
          PipelineNameSchema,
          z
            .any()
            .meta({
              description:
                ' The name of the pipeline for which you want to list action execution history.',
            }),
        ),
        filter: z
          .intersection(
            ActionExecutionFilterSchema,
            z
              .any()
              .meta({ description: 'Input information used to filter action execution history.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListActionExecutionsOutputSchema),
  postXAmzTargetCodePipeline20150709ListActionTypes: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.ListActionTypes',
      description: 'Gets a summary of all CodePipeline action types associated with your account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        actionOwnerFilter: z
          .intersection(
            ActionOwnerSchema,
            z
              .any()
              .meta({
                description:
                  'Filters the list of action types to those created by a specified entity.',
              }),
          )
          .exactOptional(),
        regionFilter: z
          .intersection(
            AWSRegionNameSchema,
            z.any().meta({ description: 'The Region to filter on for the list of action types.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListActionTypesOutputSchema),
  postXAmzTargetCodePipeline20150709ListPipelineExecutions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.ListPipelineExecutions',
      description: 'Gets a summary of the most recent executions for a pipeline.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        pipelineName: z.intersection(
          PipelineNameSchema,
          z
            .any()
            .meta({
              description:
                'The name of the pipeline for which you want to get execution summary information.',
            }),
        ),
      }),
    )
    .output(ListPipelineExecutionsOutputSchema),
  postXAmzTargetCodePipeline20150709ListPipelines: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.ListPipelines',
      description: 'Gets a summary of all of the pipelines associated with your account.',
      successDescription: 'Success',
    })
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListPipelinesOutputSchema),
  postXAmzTargetCodePipeline20150709ListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.ListTagsForResource',
      description:
        'Gets the set of key-value pairs (metadata) that are used to manage the resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        resourceArn: z.intersection(
          ResourceArnSchema,
          z
            .any()
            .meta({
              description: 'The Amazon Resource Name (ARN) of the resource to get tags for.',
            }),
        ),
      }),
    )
    .output(ListTagsForResourceOutputSchema),
  postXAmzTargetCodePipeline20150709ListWebhooks: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.ListWebhooks',
      description:
        'Gets a listing of all the webhooks in this Amazon Web Services Region for this account. The output lists all webhooks and includes the webhook URL and ARN and the configuration for each webhook.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListWebhooksOutputSchema),
  postXAmzTargetCodePipeline20150709PollForJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.PollForJobs',
      description:
        '<p>Returns information about any jobs for CodePipeline to act on. <code>PollForJobs</code> is valid only for action types with "Custom" in the owner field. If the action type contains <code>AWS</code> or <code>ThirdParty</code> in the owner field, the <code>PollForJobs</code> action returns an error.</p> <important> <p>When this API is called, CodePipeline returns temporary credentials for the S3 bucket used to store artifacts for the pipeline, if the action requires access to that S3 bucket for input or output artifacts. This API also returns any secret values defined for the action.</p> </important>',
      successDescription: 'Success',
    })
    .input(PollForJobsInputSchema)
    .output(PollForJobsOutputSchema),
  postXAmzTargetCodePipeline20150709PollForThirdPartyJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.PollForThirdPartyJobs',
      description:
        '<p>Determines whether there are any third party jobs for a job worker to act on. Used for partner actions only.</p> <important> <p>When this API is called, CodePipeline returns temporary credentials for the S3 bucket used to store artifacts for the pipeline, if the action requires access to that S3 bucket for input or output artifacts.</p> </important>',
      successDescription: 'Success',
    })
    .input(PollForThirdPartyJobsInputSchema)
    .output(PollForThirdPartyJobsOutputSchema),
  postXAmzTargetCodePipeline20150709PutActionRevision: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.PutActionRevision',
      description: 'Provides information to CodePipeline about new revisions to a source.',
      successDescription: 'Success',
    })
    .input(PutActionRevisionInputSchema)
    .output(PutActionRevisionOutputSchema),
  postXAmzTargetCodePipeline20150709PutApprovalResult: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.PutApprovalResult',
      description:
        'Provides the response to a manual approval request to CodePipeline. Valid responses include Approved and Rejected.',
      successDescription: 'Success',
    })
    .input(PutApprovalResultInputSchema)
    .output(PutApprovalResultOutputSchema),
  postXAmzTargetCodePipeline20150709PutJobFailureResult: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.PutJobFailureResult',
      description:
        'Represents the failure of a job as returned to the pipeline by a job worker. Used for custom actions only.',
      successDescription: 'Success',
    })
    .input(PutJobFailureResultInputSchema),
  postXAmzTargetCodePipeline20150709PutJobSuccessResult: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.PutJobSuccessResult',
      description:
        'Represents the success of a job as returned to the pipeline by a job worker. Used for custom actions only.',
      successDescription: 'Success',
    })
    .input(PutJobSuccessResultInputSchema),
  postXAmzTargetCodePipeline20150709PutThirdPartyJobFailureResult: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.PutThirdPartyJobFailureResult',
      description:
        'Represents the failure of a third party job as returned to the pipeline by a job worker. Used for partner actions only.',
      successDescription: 'Success',
    })
    .input(PutThirdPartyJobFailureResultInputSchema),
  postXAmzTargetCodePipeline20150709PutThirdPartyJobSuccessResult: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.PutThirdPartyJobSuccessResult',
      description:
        'Represents the success of a third party job as returned to the pipeline by a job worker. Used for partner actions only.',
      successDescription: 'Success',
    })
    .input(PutThirdPartyJobSuccessResultInputSchema),
  postXAmzTargetCodePipeline20150709PutWebhook: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.PutWebhook',
      description:
        "Defines a webhook and returns a unique webhook URL generated by CodePipeline. This URL can be supplied to third party source hosting providers to call every time there's a code change. When CodePipeline receives a POST request on this URL, the pipeline defined in the webhook is started as long as the POST request satisfied the authentication and filtering requirements supplied when defining the webhook. RegisterWebhookWithThirdParty and DeregisterWebhookWithThirdParty APIs can be used to automatically configure supported third parties to call the generated webhook URL.",
      successDescription: 'Success',
    })
    .input(PutWebhookInputSchema)
    .output(PutWebhookOutputSchema),
  postXAmzTargetCodePipeline20150709RegisterWebhookWithThirdParty: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.RegisterWebhookWithThirdParty',
      description:
        'Configures a connection between the webhook that was created and the external tool with events to be detected.',
      successDescription: 'Success',
    })
    .input(RegisterWebhookWithThirdPartyInputSchema)
    .output(RegisterWebhookWithThirdPartyOutputSchema),
  postXAmzTargetCodePipeline20150709RetryStageExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.RetryStageExecution',
      description:
        'Resumes the pipeline execution by retrying the last failed actions in a stage. You can retry a stage immediately if any of the actions in the stage fail. When you retry, all actions that are still in progress continue working, and failed actions are triggered again.',
      successDescription: 'Success',
    })
    .input(RetryStageExecutionInputSchema)
    .output(RetryStageExecutionOutputSchema),
  postXAmzTargetCodePipeline20150709StartPipelineExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.StartPipelineExecution',
      description:
        'Starts the specified pipeline. Specifically, it begins processing the latest commit to the source location specified as part of the pipeline.',
      successDescription: 'Success',
    })
    .input(StartPipelineExecutionInputSchema)
    .output(StartPipelineExecutionOutputSchema),
  postXAmzTargetCodePipeline20150709StopPipelineExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.StopPipelineExecution',
      description:
        'Stops the specified pipeline execution. You choose to either stop the pipeline execution by completing in-progress actions without starting subsequent actions, or by abandoning in-progress actions. While completing or abandoning in-progress actions, the pipeline execution is in a <code>Stopping</code> state. After all in-progress actions are completed or abandoned, the pipeline execution is in a <code>Stopped</code> state.',
      successDescription: 'Success',
    })
    .input(StopPipelineExecutionInputSchema)
    .output(StopPipelineExecutionOutputSchema),
  postXAmzTargetCodePipeline20150709TagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.TagResource',
      description:
        'Adds to or modifies the tags of the given resource. Tags are metadata that can be used to manage a resource. ',
      successDescription: 'Success',
    })
    .input(TagResourceInputSchema)
    .output(TagResourceOutputSchema),
  postXAmzTargetCodePipeline20150709UntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.UntagResource',
      description: 'Removes tags from an Amazon Web Services resource.',
      successDescription: 'Success',
    })
    .input(UntagResourceInputSchema)
    .output(UntagResourceOutputSchema),
  postXAmzTargetCodePipeline20150709UpdateActionType: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.UpdateActionType',
      description:
        'Updates an action type that was created with any supported integration model, where the action type is to be used by customers of the action type provider. Use a JSON file with the action definition and <code>UpdateActionType</code> to provide the full structure.',
      successDescription: 'Success',
    })
    .input(UpdateActionTypeInputSchema),
  postXAmzTargetCodePipeline20150709UpdatePipeline: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodePipeline_20150709.UpdatePipeline',
      description:
        'Updates a specified pipeline with edits or changes to its structure. Use a JSON file with the pipeline structure and <code>UpdatePipeline</code> to provide the full structure of the pipeline. Updating the pipeline increases the version number of the pipeline by 1.',
      successDescription: 'Success',
    })
    .input(UpdatePipelineInputSchema)
    .output(UpdatePipelineOutputSchema),
}

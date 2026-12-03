import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AddAssociationRequestSchema,
  AddAssociationResponseSchema,
  AddTagsInputSchema,
  AddTagsOutputSchema,
  AlgorithmSortBySchema,
  AppImageConfigNameSchema,
  AppImageConfigSortKeySchema,
  AppSortKeySchema,
  ArnOrNameSchema,
  AssociateTrialComponentRequestSchema,
  AssociateTrialComponentResponseSchema,
  AssociationEdgeTypeSchema,
  AssociationEntityArnSchema,
  AutoMLJobNameSchema,
  AutoMLJobStatusSchema,
  AutoMLNameContainsSchema,
  AutoMLSortBySchema,
  AutoMLSortOrderSchema,
  BatchDescribeModelPackageInputSchema,
  BatchDescribeModelPackageOutputSchema,
  BooleanSchema,
  CandidateNameSchema,
  CandidateSortBySchema,
  CandidateStatusSchema,
  CodeRepositoryContainsSchema,
  CodeRepositoryNameContainsSchema,
  CodeRepositoryNameOrUrlSchema,
  CodeRepositorySortBySchema,
  CodeRepositorySortOrderSchema,
  CompilationJobStatusSchema,
  CreateActionRequestSchema,
  CreateActionResponseSchema,
  CreateAlgorithmInputSchema,
  CreateAlgorithmOutputSchema,
  CreateAppImageConfigRequestSchema,
  CreateAppImageConfigResponseSchema,
  CreateAppRequestSchema,
  CreateAppResponseSchema,
  CreateArtifactRequestSchema,
  CreateArtifactResponseSchema,
  CreateAutoMLJobRequestSchema,
  CreateAutoMLJobResponseSchema,
  CreateAutoMLJobV2RequestSchema,
  CreateAutoMLJobV2ResponseSchema,
  CreateCodeRepositoryInputSchema,
  CreateCodeRepositoryOutputSchema,
  CreateCompilationJobRequestSchema,
  CreateCompilationJobResponseSchema,
  CreateContextRequestSchema,
  CreateContextResponseSchema,
  CreateDataQualityJobDefinitionRequestSchema,
  CreateDataQualityJobDefinitionResponseSchema,
  CreateDeviceFleetRequestSchema,
  CreateDomainRequestSchema,
  CreateDomainResponseSchema,
  CreateEdgeDeploymentPlanRequestSchema,
  CreateEdgeDeploymentPlanResponseSchema,
  CreateEdgeDeploymentStageRequestSchema,
  CreateEdgePackagingJobRequestSchema,
  CreateEndpointConfigInputSchema,
  CreateEndpointConfigOutputSchema,
  CreateEndpointInputSchema,
  CreateEndpointOutputSchema,
  CreateExperimentRequestSchema,
  CreateExperimentResponseSchema,
  CreateFeatureGroupRequestSchema,
  CreateFeatureGroupResponseSchema,
  CreateFlowDefinitionRequestSchema,
  CreateFlowDefinitionResponseSchema,
  CreateHubRequestSchema,
  CreateHubResponseSchema,
  CreateHumanTaskUiRequestSchema,
  CreateHumanTaskUiResponseSchema,
  CreateHyperParameterTuningJobRequestSchema,
  CreateHyperParameterTuningJobResponseSchema,
  CreateImageRequestSchema,
  CreateImageResponseSchema,
  CreateImageVersionRequestSchema,
  CreateImageVersionResponseSchema,
  CreateInferenceExperimentRequestSchema,
  CreateInferenceExperimentResponseSchema,
  CreateInferenceRecommendationsJobRequestSchema,
  CreateInferenceRecommendationsJobResponseSchema,
  CreateLabelingJobRequestSchema,
  CreateLabelingJobResponseSchema,
  CreateModelBiasJobDefinitionRequestSchema,
  CreateModelBiasJobDefinitionResponseSchema,
  CreateModelCardExportJobRequestSchema,
  CreateModelCardExportJobResponseSchema,
  CreateModelCardRequestSchema,
  CreateModelCardResponseSchema,
  CreateModelExplainabilityJobDefinitionRequestSchema,
  CreateModelExplainabilityJobDefinitionResponseSchema,
  CreateModelInputSchema,
  CreateModelOutputSchema,
  CreateModelPackageGroupInputSchema,
  CreateModelPackageGroupOutputSchema,
  CreateModelPackageInputSchema,
  CreateModelPackageOutputSchema,
  CreateModelQualityJobDefinitionRequestSchema,
  CreateModelQualityJobDefinitionResponseSchema,
  CreateMonitoringScheduleRequestSchema,
  CreateMonitoringScheduleResponseSchema,
  CreateNotebookInstanceInputSchema,
  CreateNotebookInstanceLifecycleConfigInputSchema,
  CreateNotebookInstanceLifecycleConfigOutputSchema,
  CreateNotebookInstanceOutputSchema,
  CreatePipelineRequestSchema,
  CreatePipelineResponseSchema,
  CreatePresignedDomainUrlRequestSchema,
  CreatePresignedDomainUrlResponseSchema,
  CreatePresignedNotebookInstanceUrlInputSchema,
  CreatePresignedNotebookInstanceUrlOutputSchema,
  CreateProcessingJobRequestSchema,
  CreateProcessingJobResponseSchema,
  CreateProjectInputSchema,
  CreateProjectOutputSchema,
  CreateSpaceRequestSchema,
  CreateSpaceResponseSchema,
  CreateStudioLifecycleConfigRequestSchema,
  CreateStudioLifecycleConfigResponseSchema,
  CreateTrainingJobRequestSchema,
  CreateTrainingJobResponseSchema,
  CreateTransformJobRequestSchema,
  CreateTransformJobResponseSchema,
  CreateTrialComponentRequestSchema,
  CreateTrialComponentResponseSchema,
  CreateTrialRequestSchema,
  CreateTrialResponseSchema,
  CreateUserProfileRequestSchema,
  CreateUserProfileResponseSchema,
  CreateWorkforceRequestSchema,
  CreateWorkforceResponseSchema,
  CreateWorkteamRequestSchema,
  CreateWorkteamResponseSchema,
  CreationTimeSchema,
  DeleteActionRequestSchema,
  DeleteActionResponseSchema,
  DeleteAlgorithmInputSchema,
  DeleteAppImageConfigRequestSchema,
  DeleteAppRequestSchema,
  DeleteArtifactRequestSchema,
  DeleteArtifactResponseSchema,
  DeleteAssociationRequestSchema,
  DeleteAssociationResponseSchema,
  DeleteCodeRepositoryInputSchema,
  DeleteContextRequestSchema,
  DeleteContextResponseSchema,
  DeleteDataQualityJobDefinitionRequestSchema,
  DeleteDeviceFleetRequestSchema,
  DeleteDomainRequestSchema,
  DeleteEdgeDeploymentPlanRequestSchema,
  DeleteEdgeDeploymentStageRequestSchema,
  DeleteEndpointConfigInputSchema,
  DeleteEndpointInputSchema,
  DeleteExperimentRequestSchema,
  DeleteExperimentResponseSchema,
  DeleteFeatureGroupRequestSchema,
  DeleteFlowDefinitionRequestSchema,
  DeleteFlowDefinitionResponseSchema,
  DeleteHubContentRequestSchema,
  DeleteHubRequestSchema,
  DeleteHumanTaskUiRequestSchema,
  DeleteHumanTaskUiResponseSchema,
  DeleteImageRequestSchema,
  DeleteImageResponseSchema,
  DeleteImageVersionRequestSchema,
  DeleteImageVersionResponseSchema,
  DeleteInferenceExperimentRequestSchema,
  DeleteInferenceExperimentResponseSchema,
  DeleteModelBiasJobDefinitionRequestSchema,
  DeleteModelCardRequestSchema,
  DeleteModelExplainabilityJobDefinitionRequestSchema,
  DeleteModelInputSchema,
  DeleteModelPackageGroupInputSchema,
  DeleteModelPackageGroupPolicyInputSchema,
  DeleteModelPackageInputSchema,
  DeleteModelQualityJobDefinitionRequestSchema,
  DeleteMonitoringScheduleRequestSchema,
  DeleteNotebookInstanceInputSchema,
  DeleteNotebookInstanceLifecycleConfigInputSchema,
  DeletePipelineRequestSchema,
  DeletePipelineResponseSchema,
  DeleteProjectInputSchema,
  DeleteSpaceRequestSchema,
  DeleteStudioLifecycleConfigRequestSchema,
  DeleteTagsInputSchema,
  DeleteTagsOutputSchema,
  DeleteTrialComponentRequestSchema,
  DeleteTrialComponentResponseSchema,
  DeleteTrialRequestSchema,
  DeleteTrialResponseSchema,
  DeleteUserProfileRequestSchema,
  DeleteWorkforceRequestSchema,
  DeleteWorkforceResponseSchema,
  DeleteWorkteamRequestSchema,
  DeleteWorkteamResponseSchema,
  DeregisterDevicesRequestSchema,
  DescribeActionRequestSchema,
  DescribeActionResponseSchema,
  DescribeAlgorithmInputSchema,
  DescribeAlgorithmOutputSchema,
  DescribeAppImageConfigRequestSchema,
  DescribeAppImageConfigResponseSchema,
  DescribeAppRequestSchema,
  DescribeAppResponseSchema,
  DescribeArtifactRequestSchema,
  DescribeArtifactResponseSchema,
  DescribeAutoMLJobRequestSchema,
  DescribeAutoMLJobResponseSchema,
  DescribeAutoMLJobV2RequestSchema,
  DescribeAutoMLJobV2ResponseSchema,
  DescribeCodeRepositoryInputSchema,
  DescribeCodeRepositoryOutputSchema,
  DescribeCompilationJobRequestSchema,
  DescribeCompilationJobResponseSchema,
  DescribeContextRequestSchema,
  DescribeContextResponseSchema,
  DescribeDataQualityJobDefinitionRequestSchema,
  DescribeDataQualityJobDefinitionResponseSchema,
  DescribeDeviceFleetRequestSchema,
  DescribeDeviceFleetResponseSchema,
  DescribeDeviceRequestSchema,
  DescribeDeviceResponseSchema,
  DescribeDomainRequestSchema,
  DescribeDomainResponseSchema,
  DescribeEdgeDeploymentPlanRequestSchema,
  DescribeEdgeDeploymentPlanResponseSchema,
  DescribeEdgePackagingJobRequestSchema,
  DescribeEdgePackagingJobResponseSchema,
  DescribeEndpointConfigInputSchema,
  DescribeEndpointConfigOutputSchema,
  DescribeEndpointInputSchema,
  DescribeEndpointOutputSchema,
  DescribeExperimentRequestSchema,
  DescribeExperimentResponseSchema,
  DescribeFeatureGroupRequestSchema,
  DescribeFeatureGroupResponseSchema,
  DescribeFeatureMetadataRequestSchema,
  DescribeFeatureMetadataResponseSchema,
  DescribeFlowDefinitionRequestSchema,
  DescribeFlowDefinitionResponseSchema,
  DescribeHubContentRequestSchema,
  DescribeHubContentResponseSchema,
  DescribeHubRequestSchema,
  DescribeHubResponseSchema,
  DescribeHumanTaskUiRequestSchema,
  DescribeHumanTaskUiResponseSchema,
  DescribeHyperParameterTuningJobRequestSchema,
  DescribeHyperParameterTuningJobResponseSchema,
  DescribeImageRequestSchema,
  DescribeImageResponseSchema,
  DescribeImageVersionRequestSchema,
  DescribeImageVersionResponseSchema,
  DescribeInferenceExperimentRequestSchema,
  DescribeInferenceExperimentResponseSchema,
  DescribeInferenceRecommendationsJobRequestSchema,
  DescribeInferenceRecommendationsJobResponseSchema,
  DescribeLabelingJobRequestSchema,
  DescribeLabelingJobResponseSchema,
  DescribeLineageGroupRequestSchema,
  DescribeLineageGroupResponseSchema,
  DescribeModelBiasJobDefinitionRequestSchema,
  DescribeModelBiasJobDefinitionResponseSchema,
  DescribeModelCardExportJobRequestSchema,
  DescribeModelCardExportJobResponseSchema,
  DescribeModelCardRequestSchema,
  DescribeModelCardResponseSchema,
  DescribeModelExplainabilityJobDefinitionRequestSchema,
  DescribeModelExplainabilityJobDefinitionResponseSchema,
  DescribeModelInputSchema,
  DescribeModelOutputSchema,
  DescribeModelPackageGroupInputSchema,
  DescribeModelPackageGroupOutputSchema,
  DescribeModelPackageInputSchema,
  DescribeModelPackageOutputSchema,
  DescribeModelQualityJobDefinitionRequestSchema,
  DescribeModelQualityJobDefinitionResponseSchema,
  DescribeMonitoringScheduleRequestSchema,
  DescribeMonitoringScheduleResponseSchema,
  DescribeNotebookInstanceInputSchema,
  DescribeNotebookInstanceLifecycleConfigInputSchema,
  DescribeNotebookInstanceLifecycleConfigOutputSchema,
  DescribeNotebookInstanceOutputSchema,
  DescribePipelineDefinitionForExecutionRequestSchema,
  DescribePipelineDefinitionForExecutionResponseSchema,
  DescribePipelineExecutionRequestSchema,
  DescribePipelineExecutionResponseSchema,
  DescribePipelineRequestSchema,
  DescribePipelineResponseSchema,
  DescribeProcessingJobRequestSchema,
  DescribeProcessingJobResponseSchema,
  DescribeProjectInputSchema,
  DescribeProjectOutputSchema,
  DescribeSpaceRequestSchema,
  DescribeSpaceResponseSchema,
  DescribeStudioLifecycleConfigRequestSchema,
  DescribeStudioLifecycleConfigResponseSchema,
  DescribeSubscribedWorkteamRequestSchema,
  DescribeSubscribedWorkteamResponseSchema,
  DescribeTrainingJobRequestSchema,
  DescribeTrainingJobResponseSchema,
  DescribeTransformJobRequestSchema,
  DescribeTransformJobResponseSchema,
  DescribeTrialComponentRequestSchema,
  DescribeTrialComponentResponseSchema,
  DescribeTrialRequestSchema,
  DescribeTrialResponseSchema,
  DescribeUserProfileRequestSchema,
  DescribeUserProfileResponseSchema,
  DescribeWorkforceRequestSchema,
  DescribeWorkforceResponseSchema,
  DescribeWorkteamRequestSchema,
  DescribeWorkteamResponseSchema,
  DirectionSchema,
  DisableSagemakerServicecatalogPortfolioInputSchema,
  DisableSagemakerServicecatalogPortfolioOutputSchema,
  DisassociateTrialComponentRequestSchema,
  DisassociateTrialComponentResponseSchema,
  DomainIdSchema,
  EdgePackagingJobStatusSchema,
  EnableSagemakerServicecatalogPortfolioInputSchema,
  EnableSagemakerServicecatalogPortfolioOutputSchema,
  EndpointConfigNameContainsSchema,
  EndpointConfigSortKeySchema,
  EndpointNameContainsSchema,
  EndpointNameSchema,
  EndpointSortKeySchema,
  EndpointStatusSchema,
  EntityNameSchema,
  ExecutionStatusSchema,
  ExperimentEntityNameSchema,
  FeatureGroupNameContainsSchema,
  FeatureGroupSortBySchema,
  FeatureGroupSortOrderSchema,
  FeatureGroupStatusSchema,
  GetDeviceFleetReportRequestSchema,
  GetDeviceFleetReportResponseSchema,
  GetLineageGroupPolicyRequestSchema,
  GetLineageGroupPolicyResponseSchema,
  GetModelPackageGroupPolicyInputSchema,
  GetModelPackageGroupPolicyOutputSchema,
  GetSagemakerServicecatalogPortfolioStatusInputSchema,
  GetSagemakerServicecatalogPortfolioStatusOutputSchema,
  GetSearchSuggestionsRequestSchema,
  GetSearchSuggestionsResponseSchema,
  HyperParameterTuningJobNameSchema,
  HyperParameterTuningJobSortByOptionsSchema,
  HyperParameterTuningJobStatusSchema,
  ImageNameContainsSchema,
  ImageNameSchema,
  ImageSortBySchema,
  ImageSortOrderSchema,
  ImageVersionNumberSchema,
  ImageVersionSortBySchema,
  ImageVersionSortOrderSchema,
  ImportHubContentRequestSchema,
  ImportHubContentResponseSchema,
  InferenceExperimentStatusSchema,
  InferenceExperimentTypeSchema,
  IntegerSchema,
  JobReferenceCodeContainsSchema,
  LabelingJobStatusSchema,
  LastModifiedTimeSchema,
  ListActionsResponseSchema,
  ListAlgorithmsOutputSchema,
  ListAliasesResponseSchema,
  ListAppImageConfigsResponseSchema,
  ListAppsResponseSchema,
  ListArtifactsResponseSchema,
  ListAssociationsResponseSchema,
  ListAutoMLJobsResponseSchema,
  ListCandidatesForAutoMLJobResponseSchema,
  ListCodeRepositoriesOutputSchema,
  ListCompilationJobsResponseSchema,
  ListCompilationJobsSortBySchema,
  ListContextsResponseSchema,
  ListDataQualityJobDefinitionsResponseSchema,
  ListDeviceFleetsResponseSchema,
  ListDeviceFleetsSortBySchema,
  ListDevicesResponseSchema,
  ListDomainsResponseSchema,
  ListEdgeDeploymentPlansResponseSchema,
  ListEdgeDeploymentPlansSortBySchema,
  ListEdgePackagingJobsResponseSchema,
  ListEdgePackagingJobsSortBySchema,
  ListEndpointConfigsOutputSchema,
  ListEndpointsOutputSchema,
  ListExperimentsResponseSchema,
  ListFeatureGroupsResponseSchema,
  ListFlowDefinitionsResponseSchema,
  ListHubContentVersionsRequestSchema,
  ListHubContentVersionsResponseSchema,
  ListHubContentsRequestSchema,
  ListHubContentsResponseSchema,
  ListHubsRequestSchema,
  ListHubsResponseSchema,
  ListHumanTaskUisResponseSchema,
  ListHyperParameterTuningJobsResponseSchema,
  ListImageVersionsResponseSchema,
  ListImagesResponseSchema,
  ListInferenceExperimentsResponseSchema,
  ListInferenceRecommendationsJobStepsResponseSchema,
  ListInferenceRecommendationsJobsResponseSchema,
  ListInferenceRecommendationsJobsSortBySchema,
  ListLabelingJobsForWorkteamResponseSchema,
  ListLabelingJobsForWorkteamSortByOptionsSchema,
  ListLabelingJobsResponseSchema,
  ListLineageGroupsResponseSchema,
  ListModelBiasJobDefinitionsResponseSchema,
  ListModelCardExportJobsResponseSchema,
  ListModelCardVersionsResponseSchema,
  ListModelCardsResponseSchema,
  ListModelExplainabilityJobDefinitionsResponseSchema,
  ListModelMetadataResponseSchema,
  ListModelPackageGroupsOutputSchema,
  ListModelPackagesOutputSchema,
  ListModelQualityJobDefinitionsResponseSchema,
  ListModelsOutputSchema,
  ListMonitoringAlertHistoryResponseSchema,
  ListMonitoringAlertsResponseSchema,
  ListMonitoringExecutionsResponseSchema,
  ListMonitoringSchedulesResponseSchema,
  ListNotebookInstanceLifecycleConfigsOutputSchema,
  ListNotebookInstancesOutputSchema,
  ListPipelineExecutionStepsResponseSchema,
  ListPipelineExecutionsResponseSchema,
  ListPipelineParametersForExecutionResponseSchema,
  ListPipelinesResponseSchema,
  ListProcessingJobsResponseSchema,
  ListProjectsOutputSchema,
  ListSpacesResponseSchema,
  ListStageDevicesResponseSchema,
  ListStudioLifecycleConfigsResponseSchema,
  ListSubscribedWorkteamsResponseSchema,
  ListTagsOutputSchema,
  ListTrainingJobsForHyperParameterTuningJobResponseSchema,
  ListTrainingJobsResponseSchema,
  ListTransformJobsResponseSchema,
  ListTrialComponentsResponseSchema,
  ListTrialsResponseSchema,
  ListUserProfilesResponseSchema,
  ListWorkforcesResponseSchema,
  ListWorkforcesSortByOptionsSchema,
  ListWorkteamsResponseSchema,
  ListWorkteamsSortByOptionsSchema,
  ModelApprovalStatusSchema,
  ModelCardExportJobSortBySchema,
  ModelCardExportJobSortOrderSchema,
  ModelCardExportJobStatusSchema,
  ModelCardSortBySchema,
  ModelCardSortOrderSchema,
  ModelCardStatusSchema,
  ModelCardVersionSortBySchema,
  ModelMetadataSearchExpressionSchema,
  ModelNameContainsSchema,
  ModelPackageGroupSortBySchema,
  ModelPackageSortBySchema,
  ModelPackageTypeSchema,
  ModelSortKeySchema,
  MonitoringAlertHistorySortKeySchema,
  MonitoringAlertNameSchema,
  MonitoringAlertStatusSchema,
  MonitoringExecutionSortKeySchema,
  MonitoringJobDefinitionNameSchema,
  MonitoringJobDefinitionSortKeySchema,
  MonitoringScheduleNameSchema,
  MonitoringScheduleSortKeySchema,
  MonitoringTypeSchema,
  NameContainsSchema,
  NotebookInstanceLifecycleConfigNameContainsSchema,
  NotebookInstanceLifecycleConfigNameSchema,
  NotebookInstanceLifecycleConfigSortKeySchema,
  NotebookInstanceLifecycleConfigSortOrderSchema,
  NotebookInstanceNameContainsSchema,
  NotebookInstanceSortKeySchema,
  NotebookInstanceSortOrderSchema,
  NotebookInstanceStatusSchema,
  OfflineStoreStatusValueSchema,
  OrderKeySchema,
  PipelineExecutionArnSchema,
  PipelineNameOrArnSchema,
  PipelineNameSchema,
  ProcessingJobStatusSchema,
  ProjectEntityNameSchema,
  ProjectSortBySchema,
  ProjectSortOrderSchema,
  PutModelPackageGroupPolicyInputSchema,
  PutModelPackageGroupPolicyOutputSchema,
  QueryFiltersSchema,
  QueryLineageMaxDepthSchema,
  QueryLineageResponseSchema,
  QueryLineageStartArnsSchema,
  RecommendationJobNameSchema,
  RecommendationJobStatusSchema,
  RecommendationStepTypeSchema,
  RegisterDevicesRequestSchema,
  RenderUiTemplateRequestSchema,
  RenderUiTemplateResponseSchema,
  ResourceArnSchema,
  ResourcePropertyNameSchema,
  ResourceTypeSchema,
  RetryPipelineExecutionRequestSchema,
  RetryPipelineExecutionResponseSchema,
  SageMakerImageVersionAliasSchema,
  ScheduleStatusSchema,
  SearchExpressionSchema,
  SearchResponseSchema,
  SearchSortOrderSchema,
  SendPipelineExecutionStepFailureRequestSchema,
  SendPipelineExecutionStepFailureResponseSchema,
  SendPipelineExecutionStepSuccessRequestSchema,
  SendPipelineExecutionStepSuccessResponseSchema,
  SortActionsBySchema,
  SortArtifactsBySchema,
  SortAssociationsBySchema,
  SortBySchema,
  SortContextsBySchema,
  SortExperimentsBySchema,
  SortInferenceExperimentsBySchema,
  SortLineageGroupsBySchema,
  SortOrderSchema,
  SortPipelineExecutionsBySchema,
  SortPipelinesBySchema,
  SortTrialComponentsBySchema,
  SortTrialsBySchema,
  SourceUriSchema,
  SpaceNameSchema,
  SpaceSortKeySchema,
  StartEdgeDeploymentStageRequestSchema,
  StartInferenceExperimentRequestSchema,
  StartInferenceExperimentResponseSchema,
  StartMonitoringScheduleRequestSchema,
  StartNotebookInstanceInputSchema,
  StartPipelineExecutionRequestSchema,
  StartPipelineExecutionResponseSchema,
  StopAutoMLJobRequestSchema,
  StopCompilationJobRequestSchema,
  StopEdgeDeploymentStageRequestSchema,
  StopEdgePackagingJobRequestSchema,
  StopHyperParameterTuningJobRequestSchema,
  StopInferenceExperimentRequestSchema,
  StopInferenceExperimentResponseSchema,
  StopInferenceRecommendationsJobRequestSchema,
  StopLabelingJobRequestSchema,
  StopMonitoringScheduleRequestSchema,
  StopNotebookInstanceInputSchema,
  StopPipelineExecutionRequestSchema,
  StopPipelineExecutionResponseSchema,
  StopProcessingJobRequestSchema,
  StopTrainingJobRequestSchema,
  StopTransformJobRequestSchema,
  String256Schema,
  StringSchema,
  StudioLifecycleConfigAppTypeSchema,
  StudioLifecycleConfigNameSchema,
  StudioLifecycleConfigSortKeySchema,
  TimestampSchema,
  TrainingJobSortByOptionsSchema,
  TrainingJobStatusSchema,
  TransformJobStatusSchema,
  UpdateActionRequestSchema,
  UpdateActionResponseSchema,
  UpdateAppImageConfigRequestSchema,
  UpdateAppImageConfigResponseSchema,
  UpdateArtifactRequestSchema,
  UpdateArtifactResponseSchema,
  UpdateCodeRepositoryInputSchema,
  UpdateCodeRepositoryOutputSchema,
  UpdateContextRequestSchema,
  UpdateContextResponseSchema,
  UpdateDeviceFleetRequestSchema,
  UpdateDevicesRequestSchema,
  UpdateDomainRequestSchema,
  UpdateDomainResponseSchema,
  UpdateEndpointInputSchema,
  UpdateEndpointOutputSchema,
  UpdateEndpointWeightsAndCapacitiesInputSchema,
  UpdateEndpointWeightsAndCapacitiesOutputSchema,
  UpdateExperimentRequestSchema,
  UpdateExperimentResponseSchema,
  UpdateFeatureGroupRequestSchema,
  UpdateFeatureGroupResponseSchema,
  UpdateFeatureMetadataRequestSchema,
  UpdateHubRequestSchema,
  UpdateHubResponseSchema,
  UpdateImageRequestSchema,
  UpdateImageResponseSchema,
  UpdateImageVersionRequestSchema,
  UpdateImageVersionResponseSchema,
  UpdateInferenceExperimentRequestSchema,
  UpdateInferenceExperimentResponseSchema,
  UpdateModelCardRequestSchema,
  UpdateModelCardResponseSchema,
  UpdateModelPackageInputSchema,
  UpdateModelPackageOutputSchema,
  UpdateMonitoringAlertRequestSchema,
  UpdateMonitoringAlertResponseSchema,
  UpdateMonitoringScheduleRequestSchema,
  UpdateMonitoringScheduleResponseSchema,
  UpdateNotebookInstanceInputSchema,
  UpdateNotebookInstanceLifecycleConfigInputSchema,
  UpdateNotebookInstanceLifecycleConfigOutputSchema,
  UpdateNotebookInstanceOutputSchema,
  UpdatePipelineExecutionRequestSchema,
  UpdatePipelineExecutionResponseSchema,
  UpdatePipelineRequestSchema,
  UpdatePipelineResponseSchema,
  UpdateProjectInputSchema,
  UpdateProjectOutputSchema,
  UpdateSpaceRequestSchema,
  UpdateSpaceResponseSchema,
  UpdateTrainingJobRequestSchema,
  UpdateTrainingJobResponseSchema,
  UpdateTrialComponentRequestSchema,
  UpdateTrialComponentResponseSchema,
  UpdateTrialRequestSchema,
  UpdateTrialResponseSchema,
  UpdateUserProfileRequestSchema,
  UpdateUserProfileResponseSchema,
  UpdateWorkforceRequestSchema,
  UpdateWorkforceResponseSchema,
  UpdateWorkteamRequestSchema,
  UpdateWorkteamResponseSchema,
  UserProfileNameSchema,
  UserProfileSortKeySchema,
  WarmPoolResourceStatusSchema,
  WorkforceNameSchema,
  WorkteamArnSchema,
  WorkteamNameSchema,
} from './components'

export const contract = {
  postXAmzTargetSageMakerAddAssociation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.AddAssociation',
      description:
        'Creates an <i>association</i> between the source and the destination. A source can be associated with multiple destinations, and a destination can be associated with multiple sources. An association is a lineage tracking entity. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/lineage-tracking.html">Amazon SageMaker ML Lineage Tracking</a>.',
      successDescription: 'Success',
    })
    .input(AddAssociationRequestSchema)
    .output(AddAssociationResponseSchema),
  postXAmzTargetSageMakerAddTags: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.AddTags',
      description:
        '<p>Adds or overwrites one or more tags for the specified SageMaker resource. You can add tags to notebook instances, training jobs, hyperparameter tuning jobs, batch transform jobs, models, labeling jobs, work teams, endpoint configurations, and endpoints.</p> <p>Each tag consists of a key and an optional value. Tag keys must be unique per resource. For more information about tags, see For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">Amazon Web Services Tagging Strategies</a>.</p> <note> <p>Tags that you add to a hyperparameter tuning job by calling this API are also added to any training jobs that the hyperparameter tuning job launches after you call this API, but not to training jobs that the hyperparameter tuning job launched before you called this API. To make sure that the tags associated with a hyperparameter tuning job are also added to all training jobs that the hyperparameter tuning job launches, add the tags when you first create the tuning job by specifying them in the <code>Tags</code> parameter of <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateHyperParameterTuningJob.html">CreateHyperParameterTuningJob</a> </p> </note> <note> <p>Tags that you add to a SageMaker Studio Domain or User Profile by calling this API are also added to any Apps that the Domain or User Profile launches after you call this API, but not to Apps that the Domain or User Profile launched before you called this API. To make sure that the tags associated with a Domain or User Profile are also added to all Apps that the Domain or User Profile launches, add the tags when you first create the Domain or User Profile by specifying them in the <code>Tags</code> parameter of <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateDomain.html">CreateDomain</a> or <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateUserProfile.html">CreateUserProfile</a>.</p> </note>',
      successDescription: 'Success',
    })
    .input(AddTagsInputSchema)
    .output(AddTagsOutputSchema),
  postXAmzTargetSageMakerAssociateTrialComponent: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.AssociateTrialComponent',
      description:
        'Associates a trial component with a trial. A trial component can be associated with multiple trials. To disassociate a trial component from a trial, call the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DisassociateTrialComponent.html">DisassociateTrialComponent</a> API.',
      successDescription: 'Success',
    })
    .input(AssociateTrialComponentRequestSchema)
    .output(AssociateTrialComponentResponseSchema),
  postXAmzTargetSageMakerBatchDescribeModelPackage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.BatchDescribeModelPackage',
      description: 'This action batch describes a list of versioned model packages',
      successDescription: 'Success',
    })
    .input(BatchDescribeModelPackageInputSchema)
    .output(BatchDescribeModelPackageOutputSchema),
  postXAmzTargetSageMakerCreateAction: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateAction',
      description:
        'Creates an <i>action</i>. An action is a lineage tracking entity that represents an action or activity. For example, a model deployment or an HPO job. Generally, an action involves at least one input or output artifact. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/lineage-tracking.html">Amazon SageMaker ML Lineage Tracking</a>.',
      successDescription: 'Success',
    })
    .input(CreateActionRequestSchema)
    .output(CreateActionResponseSchema),
  postXAmzTargetSageMakerCreateAlgorithm: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateAlgorithm',
      description:
        'Create a machine learning algorithm that you can use in SageMaker and list in the Amazon Web Services Marketplace.',
      successDescription: 'Success',
    })
    .input(CreateAlgorithmInputSchema)
    .output(CreateAlgorithmOutputSchema),
  postXAmzTargetSageMakerCreateApp: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateApp',
      description:
        'Creates a running app for the specified UserProfile. This operation is automatically invoked by Amazon SageMaker Studio upon access to the associated Domain, and when new kernel configurations are selected by the user. A user may have multiple Apps active simultaneously.',
      successDescription: 'Success',
    })
    .input(CreateAppRequestSchema)
    .output(CreateAppResponseSchema),
  postXAmzTargetSageMakerCreateAppImageConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateAppImageConfig',
      description:
        'Creates a configuration for running a SageMaker image as a KernelGateway app. The configuration specifies the Amazon Elastic File System (EFS) storage volume on the image, and a list of the kernels in the image.',
      successDescription: 'Success',
    })
    .input(CreateAppImageConfigRequestSchema)
    .output(CreateAppImageConfigResponseSchema),
  postXAmzTargetSageMakerCreateArtifact: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateArtifact',
      description:
        'Creates an <i>artifact</i>. An artifact is a lineage tracking entity that represents a URI addressable object or data. Some examples are the S3 URI of a dataset and the ECR registry path of an image. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/lineage-tracking.html">Amazon SageMaker ML Lineage Tracking</a>.',
      successDescription: 'Success',
    })
    .input(CreateArtifactRequestSchema)
    .output(CreateArtifactResponseSchema),
  postXAmzTargetSageMakerCreateAutoMLJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateAutoMLJob',
      description:
        '<p>Creates an Autopilot job.</p> <p>Find the best-performing model after you run an Autopilot job by calling <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeAutoMLJob.html">DescribeAutoMLJob</a>.</p> <p>For information about how to use Autopilot, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-automate-model-development.html">Automate Model Development with Amazon SageMaker Autopilot</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateAutoMLJobRequestSchema)
    .output(CreateAutoMLJobResponseSchema),
  postXAmzTargetSageMakerCreateAutoMLJobV2: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateAutoMLJobV2',
      description:
        '<p>Creates an Amazon SageMaker AutoML job that uses non-tabular data such as images or text for Computer Vision or Natural Language Processing problems.</p> <p>Find the resulting model after you run an AutoML job V2 by calling <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeAutoMLJobV2.html">DescribeAutoMLJobV2</a>.</p> <p>To create an <code>AutoMLJob</code> using tabular data, see <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateAutoMLJob.html">CreateAutoMLJob</a>.</p> <note> <p>This API action is callable through SageMaker Canvas only. Calling it directly from the CLI or an SDK results in an error.</p> </note>',
      successDescription: 'Success',
    })
    .input(CreateAutoMLJobV2RequestSchema)
    .output(CreateAutoMLJobV2ResponseSchema),
  postXAmzTargetSageMakerCreateCodeRepository: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateCodeRepository',
      description:
        '<p>Creates a Git repository as a resource in your SageMaker account. You can associate the repository with notebook instances so that you can use Git source control for the notebooks you create. The Git repository is a resource in your SageMaker account, so it can be associated with more than one notebook instance, and it persists independently from the lifecycle of any notebook instances it is associated with.</p> <p>The repository can be hosted either in <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/welcome.html">Amazon Web Services CodeCommit</a> or in any other Git repository.</p>',
      successDescription: 'Success',
    })
    .input(CreateCodeRepositoryInputSchema)
    .output(CreateCodeRepositoryOutputSchema),
  postXAmzTargetSageMakerCreateCompilationJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateCompilationJob',
      description:
        '<p>Starts a model compilation job. After the model has been compiled, Amazon SageMaker saves the resulting model artifacts to an Amazon Simple Storage Service (Amazon S3) bucket that you specify. </p> <p>If you choose to host your model using Amazon SageMaker hosting services, you can use the resulting model artifacts as part of the model. You can also use the artifacts with Amazon Web Services IoT Greengrass. In that case, deploy them as an ML resource.</p> <p>In the request body, you provide the following:</p> <ul> <li> <p>A name for the compilation job</p> </li> <li> <p> Information about the input model artifacts </p> </li> <li> <p>The output location for the compiled model and the device (target) that the model runs on </p> </li> <li> <p>The Amazon Resource Name (ARN) of the IAM role that Amazon SageMaker assumes to perform the model compilation job. </p> </li> </ul> <p>You can also provide a <code>Tag</code> to track the model compilation job\'s resource use and costs. The response body contains the <code>CompilationJobArn</code> for the compiled job.</p> <p>To stop a model compilation job, use <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_StopCompilationJob.html">StopCompilationJob</a>. To get information about a particular model compilation job, use <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeCompilationJob.html">DescribeCompilationJob</a>. To get information about multiple model compilation jobs, use <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ListCompilationJobs.html">ListCompilationJobs</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateCompilationJobRequestSchema)
    .output(CreateCompilationJobResponseSchema),
  postXAmzTargetSageMakerCreateContext: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateContext',
      description:
        'Creates a <i>context</i>. A context is a lineage tracking entity that represents a logical grouping of other tracking or experiment entities. Some examples are an endpoint and a model package. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/lineage-tracking.html">Amazon SageMaker ML Lineage Tracking</a>.',
      successDescription: 'Success',
    })
    .input(CreateContextRequestSchema)
    .output(CreateContextResponseSchema),
  postXAmzTargetSageMakerCreateDataQualityJobDefinition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateDataQualityJobDefinition',
      description:
        'Creates a definition for a job that monitors data quality and drift. For information about model monitor, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html">Amazon SageMaker Model Monitor</a>.',
      successDescription: 'Success',
    })
    .input(CreateDataQualityJobDefinitionRequestSchema)
    .output(CreateDataQualityJobDefinitionResponseSchema),
  postXAmzTargetSageMakerCreateDeviceFleet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateDeviceFleet',
      description: 'Creates a device fleet.',
      successDescription: 'Success',
    })
    .input(CreateDeviceFleetRequestSchema),
  postXAmzTargetSageMakerCreateDomain: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateDomain',
      description:
        '<p>Creates a <code>Domain</code> used by Amazon SageMaker Studio. A domain consists of an associated Amazon Elastic File System (EFS) volume, a list of authorized users, and a variety of security, application, policy, and Amazon Virtual Private Cloud (VPC) configurations. Users within a domain can share notebook files and other artifacts with each other.</p> <p> <b>EFS storage</b> </p> <p>When a domain is created, an EFS volume is created for use by all of the users within the domain. Each user receives a private home directory within the EFS volume for notebooks, Git repositories, and data files.</p> <p>SageMaker uses the Amazon Web Services Key Management Service (Amazon Web Services KMS) to encrypt the EFS volume attached to the domain with an Amazon Web Services managed key by default. For more control, you can specify a customer managed key. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/encryption-at-rest.html">Protect Data at Rest Using Encryption</a>.</p> <p> <b>VPC configuration</b> </p> <p>All SageMaker Studio traffic between the domain and the EFS volume is through the specified VPC and subnets. For other Studio traffic, you can specify the <code>AppNetworkAccessType</code> parameter. <code>AppNetworkAccessType</code> corresponds to the network access type that you choose when you onboard to Studio. The following options are available:</p> <ul> <li> <p> <code>PublicInternetOnly</code> - Non-EFS traffic goes through a VPC managed by Amazon SageMaker, which allows internet access. This is the default value.</p> </li> <li> <p> <code>VpcOnly</code> - All Studio traffic is through the specified VPC and subnets. Internet access is disabled by default. To allow internet access, you must specify a NAT gateway.</p> <p>When internet access is disabled, you won\'t be able to run a Studio notebook or to train or host models unless your VPC has an interface endpoint to the SageMaker API and runtime or a NAT gateway and your security groups allow outbound connections.</p> </li> </ul> <important> <p>NFS traffic over TCP on port 2049 needs to be allowed in both inbound and outbound rules in order to launch a SageMaker Studio app successfully.</p> </important> <p>For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/studio-notebooks-and-internet-access.html">Connect SageMaker Studio Notebooks to Resources in a VPC</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateDomainRequestSchema)
    .output(CreateDomainResponseSchema),
  postXAmzTargetSageMakerCreateEdgeDeploymentPlan: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateEdgeDeploymentPlan',
      description:
        'Creates an edge deployment plan, consisting of multiple stages. Each stage may have a different deployment configuration and devices.',
      successDescription: 'Success',
    })
    .input(CreateEdgeDeploymentPlanRequestSchema)
    .output(CreateEdgeDeploymentPlanResponseSchema),
  postXAmzTargetSageMakerCreateEdgeDeploymentStage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateEdgeDeploymentStage',
      description: 'Creates a new stage in an existing edge deployment plan.',
      successDescription: 'Success',
    })
    .input(CreateEdgeDeploymentStageRequestSchema),
  postXAmzTargetSageMakerCreateEdgePackagingJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateEdgePackagingJob',
      description:
        'Starts a SageMaker Edge Manager model packaging job. Edge Manager will use the model artifacts from the Amazon Simple Storage Service bucket that you specify. After the model has been packaged, Amazon SageMaker saves the resulting artifacts to an S3 bucket that you specify.',
      successDescription: 'Success',
    })
    .input(CreateEdgePackagingJobRequestSchema),
  postXAmzTargetSageMakerCreateEndpoint: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateEndpoint',
      description:
        '<p>Creates an endpoint using the endpoint configuration specified in the request. SageMaker uses the endpoint to provision resources and deploy models. You create the endpoint configuration with the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateEndpointConfig.html">CreateEndpointConfig</a> API. </p> <p> Use this API to deploy models using SageMaker hosting services. </p> <p>For an example that calls this method when deploying a model to SageMaker hosting services, see the <a href="https://github.com/aws/amazon-sagemaker-examples/blob/master/sagemaker-fundamentals/create-endpoint/create_endpoint.ipynb">Create Endpoint example notebook.</a> </p> <note> <p> You must not delete an <code>EndpointConfig</code> that is in use by an endpoint that is live or while the <code>UpdateEndpoint</code> or <code>CreateEndpoint</code> operations are being performed on the endpoint. To update an endpoint, you must create a new <code>EndpointConfig</code>.</p> </note> <p>The endpoint name must be unique within an Amazon Web Services Region in your Amazon Web Services account. </p> <p>When it receives the request, SageMaker creates the endpoint, launches the resources (ML compute instances), and deploys the model(s) on them. </p> <note> <p>When you call <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateEndpoint.html">CreateEndpoint</a>, a load call is made to DynamoDB to verify that your endpoint configuration exists. When you read data from a DynamoDB table supporting <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html"> <code>Eventually Consistent Reads</code> </a>, the response might not reflect the results of a recently completed write operation. The response might include some stale data. If the dependent entities are not yet in DynamoDB, this causes a validation error. If you repeat your read request after a short time, the response should return the latest data. So retry logic is recommended to handle these possible issues. We also recommend that customers call <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeEndpointConfig.html">DescribeEndpointConfig</a> before calling <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateEndpoint.html">CreateEndpoint</a> to minimize the potential impact of a DynamoDB eventually consistent read.</p> </note> <p>When SageMaker receives the request, it sets the endpoint status to <code>Creating</code>. After it creates the endpoint, it sets the status to <code>InService</code>. SageMaker can then process incoming requests for inferences. To check the status of an endpoint, use the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeEndpoint.html">DescribeEndpoint</a> API.</p> <p>If any of the models hosted at this endpoint get model data from an Amazon S3 location, SageMaker uses Amazon Web Services Security Token Service to download model artifacts from the S3 path you provided. Amazon Web Services STS is activated in your Amazon Web Services account by default. If you previously deactivated Amazon Web Services STS for a region, you need to reactivate Amazon Web Services STS for that region. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_enable-regions.html">Activating and Deactivating Amazon Web Services STS in an Amazon Web Services Region</a> in the <i>Amazon Web Services Identity and Access Management User Guide</i>.</p> <note> <p> To add the IAM role policies for using this API operation, go to the <a href="https://console.aws.amazon.com/iam/">IAM console</a>, and choose Roles in the left navigation pane. Search the IAM role that you want to grant access to use the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateEndpoint.html">CreateEndpoint</a> and <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateEndpointConfig.html">CreateEndpointConfig</a> API operations, add the following policies to the role. </p> <ul> <li> <p>Option 1: For a full SageMaker access, search and attach the <code>AmazonSageMakerFullAccess</code> policy.</p> </li> <li> <p>Option 2: For granting a limited access to an IAM role, paste the following Action elements manually into the JSON file of the IAM role: </p> <p> <code>"Action": ["sagemaker:CreateEndpoint", "sagemaker:CreateEndpointConfig"]</code> </p> <p> <code>"Resource": [</code> </p> <p> <code>"arn:aws:sagemaker:region:account-id:endpoint/endpointName"</code> </p> <p> <code>"arn:aws:sagemaker:region:account-id:endpoint-config/endpointConfigName"</code> </p> <p> <code>]</code> </p> <p>For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/api-permissions-reference.html">SageMaker API Permissions: Actions, Permissions, and Resources Reference</a>.</p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(CreateEndpointInputSchema)
    .output(CreateEndpointOutputSchema),
  postXAmzTargetSageMakerCreateEndpointConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateEndpointConfig',
      description:
        '<p>Creates an endpoint configuration that SageMaker hosting services uses to deploy models. In the configuration, you identify one or more models, created using the <code>CreateModel</code> API, to deploy and the resources that you want SageMaker to provision. Then you call the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateEndpoint.html">CreateEndpoint</a> API.</p> <note> <p> Use this API if you want to use SageMaker hosting services to deploy models into production. </p> </note> <p>In the request, you define a <code>ProductionVariant</code>, for each model that you want to deploy. Each <code>ProductionVariant</code> parameter also describes the resources that you want SageMaker to provision. This includes the number and type of ML compute instances to deploy. </p> <p>If you are hosting multiple models, you also assign a <code>VariantWeight</code> to specify how much traffic you want to allocate to each model. For example, suppose that you want to host two models, A and B, and you assign traffic weight 2 for model A and 1 for model B. SageMaker distributes two-thirds of the traffic to Model A, and one-third to model B. </p> <note> <p>When you call <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateEndpoint.html">CreateEndpoint</a>, a load call is made to DynamoDB to verify that your endpoint configuration exists. When you read data from a DynamoDB table supporting <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html"> <code>Eventually Consistent Reads</code> </a>, the response might not reflect the results of a recently completed write operation. The response might include some stale data. If the dependent entities are not yet in DynamoDB, this causes a validation error. If you repeat your read request after a short time, the response should return the latest data. So retry logic is recommended to handle these possible issues. We also recommend that customers call <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeEndpointConfig.html">DescribeEndpointConfig</a> before calling <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateEndpoint.html">CreateEndpoint</a> to minimize the potential impact of a DynamoDB eventually consistent read.</p> </note>',
      successDescription: 'Success',
    })
    .input(CreateEndpointConfigInputSchema)
    .output(CreateEndpointConfigOutputSchema),
  postXAmzTargetSageMakerCreateExperiment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateExperiment',
      description:
        '<p>Creates a SageMaker <i>experiment</i>. An experiment is a collection of <i>trials</i> that are observed, compared and evaluated as a group. A trial is a set of steps, called <i>trial components</i>, that produce a machine learning model.</p> <note> <p>In the Studio UI, trials are referred to as <i>run groups</i> and trial components are referred to as <i>runs</i>.</p> </note> <p>The goal of an experiment is to determine the components that produce the best model. Multiple trials are performed, each one isolating and measuring the impact of a change to one or more inputs, while keeping the remaining inputs constant.</p> <p>When you use SageMaker Studio or the SageMaker Python SDK, all experiments, trials, and trial components are automatically tracked, logged, and indexed. When you use the Amazon Web Services SDK for Python (Boto), you must use the logging APIs provided by the SDK.</p> <p>You can add tags to experiments, trials, trial components and then use the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_Search.html">Search</a> API to search for the tags.</p> <p>To add a description to an experiment, specify the optional <code>Description</code> parameter. To add a description later, or to change the description, call the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_UpdateExperiment.html">UpdateExperiment</a> API.</p> <p>To get a list of all your experiments, call the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ListExperiments.html">ListExperiments</a> API. To view an experiment\'s properties, call the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeExperiment.html">DescribeExperiment</a> API. To get a list of all the trials associated with an experiment, call the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ListTrials.html">ListTrials</a> API. To create a trial call the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateTrial.html">CreateTrial</a> API.</p>',
      successDescription: 'Success',
    })
    .input(CreateExperimentRequestSchema)
    .output(CreateExperimentResponseSchema),
  postXAmzTargetSageMakerCreateFeatureGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateFeatureGroup',
      description:
        '<p>Create a new <code>FeatureGroup</code>. A <code>FeatureGroup</code> is a group of <code>Features</code> defined in the <code>FeatureStore</code> to describe a <code>Record</code>. </p> <p>The <code>FeatureGroup</code> defines the schema and features contained in the FeatureGroup. A <code>FeatureGroup</code> definition is composed of a list of <code>Features</code>, a <code>RecordIdentifierFeatureName</code>, an <code>EventTimeFeatureName</code> and configurations for its <code>OnlineStore</code> and <code>OfflineStore</code>. Check <a href="https://docs.aws.amazon.com/general/latest/gr/aws_service_limits.html">Amazon Web Services service quotas</a> to see the <code>FeatureGroup</code>s quota for your Amazon Web Services account.</p> <important> <p>You must include at least one of <code>OnlineStoreConfig</code> and <code>OfflineStoreConfig</code> to create a <code>FeatureGroup</code>.</p> </important>',
      successDescription: 'Success',
    })
    .input(CreateFeatureGroupRequestSchema)
    .output(CreateFeatureGroupResponseSchema),
  postXAmzTargetSageMakerCreateFlowDefinition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateFlowDefinition',
      description: 'Creates a flow definition.',
      successDescription: 'Success',
    })
    .input(CreateFlowDefinitionRequestSchema)
    .output(CreateFlowDefinitionResponseSchema),
  postXAmzTargetSageMakerCreateHub: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateHub',
      description:
        '<p>Create a hub.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
      successDescription: 'Success',
    })
    .input(CreateHubRequestSchema)
    .output(CreateHubResponseSchema),
  postXAmzTargetSageMakerCreateHumanTaskUi: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateHumanTaskUi',
      description:
        'Defines the settings you will use for the human review workflow user interface. Reviewers will see a three-panel interface with an instruction area, the item to review, and an input area.',
      successDescription: 'Success',
    })
    .input(CreateHumanTaskUiRequestSchema)
    .output(CreateHumanTaskUiResponseSchema),
  postXAmzTargetSageMakerCreateHyperParameterTuningJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateHyperParameterTuningJob',
      description:
        '<p>Starts a hyperparameter tuning job. A hyperparameter tuning job finds the best version of a model by running many training jobs on your dataset using the algorithm you choose and values for hyperparameters within ranges that you specify. It then chooses the hyperparameter values that result in a model that performs the best, as measured by an objective metric that you choose.</p> <p>A hyperparameter tuning job automatically creates Amazon SageMaker experiments, trials, and trial components for each training job that it runs. You can view these entities in Amazon SageMaker Studio. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/experiments-view-compare.html#experiments-view">View Experiments, Trials, and Trial Components</a>.</p> <important> <p>Do not include any security-sensitive information including account access IDs, secrets or tokens in any hyperparameter field. If the use of security-sensitive credentials are detected, SageMaker will reject your training job request and return an exception error.</p> </important>',
      successDescription: 'Success',
    })
    .input(CreateHyperParameterTuningJobRequestSchema)
    .output(CreateHyperParameterTuningJobResponseSchema),
  postXAmzTargetSageMakerCreateImage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateImage',
      description:
        'Creates a custom SageMaker image. A SageMaker image is a set of image versions. Each image version represents a container image stored in Amazon Elastic Container Registry (ECR). For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/studio-byoi.html">Bring your own SageMaker image</a>.',
      successDescription: 'Success',
    })
    .input(CreateImageRequestSchema)
    .output(CreateImageResponseSchema),
  postXAmzTargetSageMakerCreateImageVersion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateImageVersion',
      description:
        'Creates a version of the SageMaker image specified by <code>ImageName</code>. The version represents the Amazon Elastic Container Registry (ECR) container image specified by <code>BaseImage</code>.',
      successDescription: 'Success',
    })
    .input(CreateImageVersionRequestSchema)
    .output(CreateImageVersionResponseSchema),
  postXAmzTargetSageMakerCreateInferenceExperiment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateInferenceExperiment',
      description:
        '<p> Creates an inference experiment using the configurations specified in the request. </p> <p> Use this API to setup and schedule an experiment to compare model variants on a Amazon SageMaker inference endpoint. For more information about inference experiments, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/shadow-tests.html">Shadow tests</a>. </p> <p> Amazon SageMaker begins your experiment at the scheduled time and routes traffic to your endpoint\'s model variants based on your specified configuration. </p> <p> While the experiment is in progress or after it has concluded, you can view metrics that compare your model variants. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/shadow-tests-view-monitor-edit.html">View, monitor, and edit shadow tests</a>. </p>',
      successDescription: 'Success',
    })
    .input(CreateInferenceExperimentRequestSchema)
    .output(CreateInferenceExperimentResponseSchema),
  postXAmzTargetSageMakerCreateInferenceRecommendationsJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateInferenceRecommendationsJob',
      description:
        'Starts a recommendation job. You can create either an instance recommendation or load test job.',
      successDescription: 'Success',
    })
    .input(CreateInferenceRecommendationsJobRequestSchema)
    .output(CreateInferenceRecommendationsJobResponseSchema),
  postXAmzTargetSageMakerCreateLabelingJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateLabelingJob',
      description:
        '<p>Creates a job that uses workers to label the data objects in your input dataset. You can use the labeled data to train machine learning models. </p> <p>You can select your workforce from one of three providers:</p> <ul> <li> <p>A private workforce that you create. It can include employees, contractors, and outside experts. Use a private workforce when want the data to stay within your organization or when a specific set of skills is required.</p> </li> <li> <p>One or more vendors that you select from the Amazon Web Services Marketplace. Vendors provide expertise in specific areas. </p> </li> <li> <p>The Amazon Mechanical Turk workforce. This is the largest workforce, but it should only be used for public data or data that has been stripped of any personally identifiable information.</p> </li> </ul> <p>You can also use <i>automated data labeling</i> to reduce the number of data objects that need to be labeled by a human. Automated data labeling uses <i>active learning</i> to determine if a data object can be labeled by machine or if it needs to be sent to a human worker. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/sms-automated-labeling.html">Using Automated Data Labeling</a>.</p> <p>The data objects to be labeled are contained in an Amazon S3 bucket. You create a <i>manifest file</i> that describes the location of each object. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/sms-data.html">Using Input and Output Data</a>.</p> <p>The output can be used as the manifest file for another labeling job or as training data for your machine learning models.</p> <p>You can use this operation to create a static labeling job or a streaming labeling job. A static labeling job stops if all data objects in the input manifest file identified in <code>ManifestS3Uri</code> have been labeled. A streaming labeling job runs perpetually until it is manually stopped, or remains idle for 10 days. You can send new data objects to an active (<code>InProgress</code>) streaming labeling job in real time. To learn how to create a static labeling job, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/sms-create-labeling-job-api.html">Create a Labeling Job (API) </a> in the Amazon SageMaker Developer Guide. To learn how to create a streaming labeling job, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/sms-streaming-create-job.html">Create a Streaming Labeling Job</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateLabelingJobRequestSchema)
    .output(CreateLabelingJobResponseSchema),
  postXAmzTargetSageMakerCreateModel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateModel',
      description:
        '<p>Creates a model in SageMaker. In the request, you name the model and describe a primary container. For the primary container, you specify the Docker image that contains inference code, artifacts (from prior training), and a custom environment map that the inference code uses when you deploy the model for predictions.</p> <p>Use this API to create a model if you want to use SageMaker hosting services or run a batch transform job.</p> <p>To host your model, you create an endpoint configuration with the <code>CreateEndpointConfig</code> API, and then create an endpoint with the <code>CreateEndpoint</code> API. SageMaker then deploys all of the containers that you defined for the model in the hosting environment. </p> <p>For an example that calls this method when deploying a model to SageMaker hosting services, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints-deployment.html#realtime-endpoints-deployment-create-model">Create a Model (Amazon Web Services SDK for Python (Boto 3)).</a> </p> <p>To run a batch transform using your model, you start a job with the <code>CreateTransformJob</code> API. SageMaker uses your model and your dataset to get inferences which are then saved to a specified S3 location.</p> <p>In the request, you also provide an IAM role that SageMaker can assume to access model artifacts and docker image for deployment on ML compute hosting instances or for batch transform jobs. In addition, you also use the IAM role to manage permissions the inference code needs. For example, if the inference code access any other Amazon Web Services resources, you grant necessary permissions via this role.</p>',
      successDescription: 'Success',
    })
    .input(CreateModelInputSchema)
    .output(CreateModelOutputSchema),
  postXAmzTargetSageMakerCreateModelBiasJobDefinition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateModelBiasJobDefinition',
      description: 'Creates the definition for a model bias job.',
      successDescription: 'Success',
    })
    .input(CreateModelBiasJobDefinitionRequestSchema)
    .output(CreateModelBiasJobDefinitionResponseSchema),
  postXAmzTargetSageMakerCreateModelCard: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateModelCard',
      description:
        '<p>Creates an Amazon SageMaker Model Card.</p> <p>For information about how to use model cards, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html">Amazon SageMaker Model Card</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateModelCardRequestSchema)
    .output(CreateModelCardResponseSchema),
  postXAmzTargetSageMakerCreateModelCardExportJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateModelCardExportJob',
      description: 'Creates an Amazon SageMaker Model Card export job.',
      successDescription: 'Success',
    })
    .input(CreateModelCardExportJobRequestSchema)
    .output(CreateModelCardExportJobResponseSchema),
  postXAmzTargetSageMakerCreateModelExplainabilityJobDefinition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateModelExplainabilityJobDefinition',
      description: 'Creates the definition for a model explainability job.',
      successDescription: 'Success',
    })
    .input(CreateModelExplainabilityJobDefinitionRequestSchema)
    .output(CreateModelExplainabilityJobDefinitionResponseSchema),
  postXAmzTargetSageMakerCreateModelPackage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateModelPackage',
      description:
        '<p>Creates a model package that you can use to create SageMaker models or list on Amazon Web Services Marketplace, or a versioned model that is part of a model group. Buyers can subscribe to model packages listed on Amazon Web Services Marketplace to create models in SageMaker.</p> <p>To create a model package by specifying a Docker container that contains your inference code and the Amazon S3 location of your model artifacts, provide values for <code>InferenceSpecification</code>. To create a model from an algorithm resource that you created or subscribed to in Amazon Web Services Marketplace, provide a value for <code>SourceAlgorithmSpecification</code>.</p> <note> <p>There are two types of model packages:</p> <ul> <li> <p>Versioned - a model that is part of a model group in the model registry.</p> </li> <li> <p>Unversioned - a model package that is not part of a model group.</p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(CreateModelPackageInputSchema)
    .output(CreateModelPackageOutputSchema),
  postXAmzTargetSageMakerCreateModelPackageGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateModelPackageGroup',
      description: 'Creates a model group. A model group contains a group of model versions.',
      successDescription: 'Success',
    })
    .input(CreateModelPackageGroupInputSchema)
    .output(CreateModelPackageGroupOutputSchema),
  postXAmzTargetSageMakerCreateModelQualityJobDefinition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateModelQualityJobDefinition',
      description:
        'Creates a definition for a job that monitors model quality and drift. For information about model monitor, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html">Amazon SageMaker Model Monitor</a>.',
      successDescription: 'Success',
    })
    .input(CreateModelQualityJobDefinitionRequestSchema)
    .output(CreateModelQualityJobDefinitionResponseSchema),
  postXAmzTargetSageMakerCreateMonitoringSchedule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateMonitoringSchedule',
      description:
        'Creates a schedule that regularly starts Amazon SageMaker Processing Jobs to monitor the data captured for an Amazon SageMaker Endpoint.',
      successDescription: 'Success',
    })
    .input(CreateMonitoringScheduleRequestSchema)
    .output(CreateMonitoringScheduleResponseSchema),
  postXAmzTargetSageMakerCreateNotebookInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateNotebookInstance',
      description:
        '<p>Creates an SageMaker notebook instance. A notebook instance is a machine learning (ML) compute instance running on a Jupyter notebook. </p> <p>In a <code>CreateNotebookInstance</code> request, specify the type of ML compute instance that you want to run. SageMaker launches the instance, installs common libraries that you can use to explore datasets for model training, and attaches an ML storage volume to the notebook instance. </p> <p>SageMaker also provides a set of example notebooks. Each notebook demonstrates how to use SageMaker with a specific algorithm or with a machine learning framework. </p> <p>After receiving the request, SageMaker does the following:</p> <ol> <li> <p>Creates a network interface in the SageMaker VPC.</p> </li> <li> <p>(Option) If you specified <code>SubnetId</code>, SageMaker creates a network interface in your own VPC, which is inferred from the subnet ID that you provide in the input. When creating this network interface, SageMaker attaches the security group that you specified in the request to the network interface that it creates in your VPC.</p> </li> <li> <p>Launches an EC2 instance of the type specified in the request in the SageMaker VPC. If you specified <code>SubnetId</code> of your VPC, SageMaker specifies both network interfaces when launching this instance. This enables inbound traffic from your own VPC to the notebook instance, assuming that the security groups allow it.</p> </li> </ol> <p>After creating the notebook instance, SageMaker returns its Amazon Resource Name (ARN). You can\'t change the name of a notebook instance after you create it.</p> <p>After SageMaker creates the notebook instance, you can connect to the Jupyter server and work in Jupyter notebooks. For example, you can write code to explore a dataset that you can use for model training, train a model, host models by creating SageMaker endpoints, and validate hosted models. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works.html">How It Works</a>. </p>',
      successDescription: 'Success',
    })
    .input(CreateNotebookInstanceInputSchema)
    .output(CreateNotebookInstanceOutputSchema),
  postXAmzTargetSageMakerCreateNotebookInstanceLifecycleConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateNotebookInstanceLifecycleConfig',
      description:
        '<p>Creates a lifecycle configuration that you can associate with a notebook instance. A <i>lifecycle configuration</i> is a collection of shell scripts that run when you create or start a notebook instance.</p> <p>Each lifecycle configuration script has a limit of 16384 characters.</p> <p>The value of the <code>$PATH</code> environment variable that is available to both scripts is <code>/sbin:bin:/usr/sbin:/usr/bin</code>.</p> <p>View CloudWatch Logs for notebook instance lifecycle configurations in log group <code>/aws/sagemaker/NotebookInstances</code> in log stream <code>[notebook-instance-name]/[LifecycleConfigHook]</code>.</p> <p>Lifecycle configuration scripts cannot run for longer than 5 minutes. If a script runs for longer than 5 minutes, it fails and the notebook instance is not created or started.</p> <p>For information about notebook instance lifestyle configurations, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/notebook-lifecycle-config.html">Step 2.1: (Optional) Customize a Notebook Instance</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateNotebookInstanceLifecycleConfigInputSchema)
    .output(CreateNotebookInstanceLifecycleConfigOutputSchema),
  postXAmzTargetSageMakerCreatePipeline: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreatePipeline',
      description: 'Creates a pipeline using a JSON pipeline definition.',
      successDescription: 'Success',
    })
    .input(CreatePipelineRequestSchema)
    .output(CreatePipelineResponseSchema),
  postXAmzTargetSageMakerCreatePresignedDomainUrl: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreatePresignedDomainUrl',
      description:
        '<p>Creates a URL for a specified UserProfile in a Domain. When accessed in a web browser, the user will be automatically signed in to Amazon SageMaker Studio, and granted access to all of the Apps and files associated with the Domain\'s Amazon Elastic File System (EFS) volume. This operation can only be called when the authentication mode equals IAM. </p> <p>The IAM role or user passed to this API defines the permissions to access the app. Once the presigned URL is created, no additional permission is required to access this URL. IAM authorization policies for this API are also enforced for every HTTP request and WebSocket frame that attempts to connect to the app.</p> <p>You can restrict access to this API and to the URL that it returns to a list of IP addresses, Amazon VPCs or Amazon VPC Endpoints that you specify. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/studio-interface-endpoint.html">Connect to SageMaker Studio Through an Interface VPC Endpoint</a> .</p> <note> <p>The URL that you get from a call to <code>CreatePresignedDomainUrl</code> has a default timeout of 5 minutes. You can configure this value using <code>ExpiresInSeconds</code>. If you try to use the URL after the timeout limit expires, you are directed to the Amazon Web Services console sign-in page.</p> </note>',
      successDescription: 'Success',
    })
    .input(CreatePresignedDomainUrlRequestSchema)
    .output(CreatePresignedDomainUrlResponseSchema),
  postXAmzTargetSageMakerCreatePresignedNotebookInstanceUrl: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreatePresignedNotebookInstanceUrl',
      description:
        '<p>Returns a URL that you can use to connect to the Jupyter server from a notebook instance. In the SageMaker console, when you choose <code>Open</code> next to a notebook instance, SageMaker opens a new tab showing the Jupyter server home page from the notebook instance. The console uses this API to get the URL and show the page.</p> <p> The IAM role or user used to call this API defines the permissions to access the notebook instance. Once the presigned URL is created, no additional permission is required to access this URL. IAM authorization policies for this API are also enforced for every HTTP request and WebSocket frame that attempts to connect to the notebook instance.</p> <p>You can restrict access to this API and to the URL that it returns to a list of IP addresses that you specify. Use the <code>NotIpAddress</code> condition operator and the <code>aws:SourceIP</code> condition context key to specify the list of IP addresses that you want to have access to the notebook instance. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/security_iam_id-based-policy-examples.html#nbi-ip-filter">Limit Access to a Notebook Instance by IP Address</a>.</p> <note> <p>The URL that you get from a call to <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreatePresignedNotebookInstanceUrl.html">CreatePresignedNotebookInstanceUrl</a> is valid only for 5 minutes. If you try to use the URL after the 5-minute limit expires, you are directed to the Amazon Web Services console sign-in page.</p> </note>',
      successDescription: 'Success',
    })
    .input(CreatePresignedNotebookInstanceUrlInputSchema)
    .output(CreatePresignedNotebookInstanceUrlOutputSchema),
  postXAmzTargetSageMakerCreateProcessingJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateProcessingJob',
      description: 'Creates a processing job.',
      successDescription: 'Success',
    })
    .input(CreateProcessingJobRequestSchema)
    .output(CreateProcessingJobResponseSchema),
  postXAmzTargetSageMakerCreateProject: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateProject',
      description:
        'Creates a machine learning (ML) project that can contain one or more templates that set up an ML pipeline from training to deploying an approved model.',
      successDescription: 'Success',
    })
    .input(CreateProjectInputSchema)
    .output(CreateProjectOutputSchema),
  postXAmzTargetSageMakerCreateSpace: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateSpace',
      description: 'Creates a space used for real time collaboration in a Domain.',
      successDescription: 'Success',
    })
    .input(CreateSpaceRequestSchema)
    .output(CreateSpaceResponseSchema),
  postXAmzTargetSageMakerCreateStudioLifecycleConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateStudioLifecycleConfig',
      description: 'Creates a new Studio Lifecycle Configuration.',
      successDescription: 'Success',
    })
    .input(CreateStudioLifecycleConfigRequestSchema)
    .output(CreateStudioLifecycleConfigResponseSchema),
  postXAmzTargetSageMakerCreateTrainingJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateTrainingJob',
      description:
        '<p>Starts a model training job. After training completes, SageMaker saves the resulting model artifacts to an Amazon S3 location that you specify. </p> <p>If you choose to host your model using SageMaker hosting services, you can use the resulting model artifacts as part of the model. You can also use the artifacts in a machine learning service other than SageMaker, provided that you know how to use them for inference. </p> <p>In the request body, you provide the following: </p> <ul> <li> <p> <code>AlgorithmSpecification</code> - Identifies the training algorithm to use. </p> </li> <li> <p> <code>HyperParameters</code> - Specify these algorithm-specific parameters to enable the estimation of model parameters during training. Hyperparameters can be tuned to optimize this learning process. For a list of hyperparameters for each training algorithm provided by SageMaker, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/algos.html">Algorithms</a>. </p> <important> <p>Do not include any security-sensitive information including account access IDs, secrets or tokens in any hyperparameter field. If the use of security-sensitive credentials are detected, SageMaker will reject your training job request and return an exception error.</p> </important> </li> <li> <p> <code>InputDataConfig</code> - Describes the input required by the training job and the Amazon S3, EFS, or FSx location where it is stored.</p> </li> <li> <p> <code>OutputDataConfig</code> - Identifies the Amazon S3 bucket where you want SageMaker to save the results of model training. </p> </li> <li> <p> <code>ResourceConfig</code> - Identifies the resources, ML compute instances, and ML storage volumes to deploy for model training. In distributed training, you specify more than one instance. </p> </li> <li> <p> <code>EnableManagedSpotTraining</code> - Optimize the cost of training machine learning models by up to 80% by using Amazon EC2 Spot instances. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/model-managed-spot-training.html">Managed Spot Training</a>. </p> </li> <li> <p> <code>RoleArn</code> - The Amazon Resource Name (ARN) that SageMaker assumes to perform tasks on your behalf during model training. You must grant this role the necessary permissions so that SageMaker can successfully complete model training. </p> </li> <li> <p> <code>StoppingCondition</code> - To help cap training costs, use <code>MaxRuntimeInSeconds</code> to set a time limit for training. Use <code>MaxWaitTimeInSeconds</code> to specify how long a managed spot training job has to complete. </p> </li> <li> <p> <code>Environment</code> - The environment variables to set in the Docker container.</p> </li> <li> <p> <code>RetryStrategy</code> - The number of times to retry the job when the job fails due to an <code>InternalServerError</code>.</p> </li> </ul> <p> For more information about SageMaker, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works.html">How It Works</a>. </p>',
      successDescription: 'Success',
    })
    .input(CreateTrainingJobRequestSchema)
    .output(CreateTrainingJobResponseSchema),
  postXAmzTargetSageMakerCreateTransformJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateTransformJob',
      description:
        '<p>Starts a transform job. A transform job uses a trained model to get inferences on a dataset and saves these results to an Amazon S3 location that you specify.</p> <p>To perform batch transformations, you create a transform job and use the data that you have readily available.</p> <p>In the request body, you provide the following:</p> <ul> <li> <p> <code>TransformJobName</code> - Identifies the transform job. The name must be unique within an Amazon Web Services Region in an Amazon Web Services account.</p> </li> <li> <p> <code>ModelName</code> - Identifies the model to use. <code>ModelName</code> must be the name of an existing Amazon SageMaker model in the same Amazon Web Services Region and Amazon Web Services account. For information on creating a model, see <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateModel.html">CreateModel</a>.</p> </li> <li> <p> <code>TransformInput</code> - Describes the dataset to be transformed and the Amazon S3 location where it is stored.</p> </li> <li> <p> <code>TransformOutput</code> - Identifies the Amazon S3 location where you want Amazon SageMaker to save the results from the transform job.</p> </li> <li> <p> <code>TransformResources</code> - Identifies the ML compute instances for the transform job.</p> </li> </ul> <p>For more information about how batch transformation works, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/batch-transform.html">Batch Transform</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateTransformJobRequestSchema)
    .output(CreateTransformJobResponseSchema),
  postXAmzTargetSageMakerCreateTrial: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateTrial',
      description:
        '<p>Creates an SageMaker <i>trial</i>. A trial is a set of steps called <i>trial components</i> that produce a machine learning model. A trial is part of a single SageMaker <i>experiment</i>.</p> <p>When you use SageMaker Studio or the SageMaker Python SDK, all experiments, trials, and trial components are automatically tracked, logged, and indexed. When you use the Amazon Web Services SDK for Python (Boto), you must use the logging APIs provided by the SDK.</p> <p>You can add tags to a trial and then use the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_Search.html">Search</a> API to search for the tags.</p> <p>To get a list of all your trials, call the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ListTrials.html">ListTrials</a> API. To view a trial\'s properties, call the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeTrial.html">DescribeTrial</a> API. To create a trial component, call the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateTrialComponent.html">CreateTrialComponent</a> API.</p>',
      successDescription: 'Success',
    })
    .input(CreateTrialRequestSchema)
    .output(CreateTrialResponseSchema),
  postXAmzTargetSageMakerCreateTrialComponent: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateTrialComponent',
      description:
        '<p>Creates a <i>trial component</i>, which is a stage of a machine learning <i>trial</i>. A trial is composed of one or more trial components. A trial component can be used in multiple trials.</p> <p>Trial components include pre-processing jobs, training jobs, and batch transform jobs.</p> <p>When you use SageMaker Studio or the SageMaker Python SDK, all experiments, trials, and trial components are automatically tracked, logged, and indexed. When you use the Amazon Web Services SDK for Python (Boto), you must use the logging APIs provided by the SDK.</p> <p>You can add tags to a trial component and then use the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_Search.html">Search</a> API to search for the tags.</p>',
      successDescription: 'Success',
    })
    .input(CreateTrialComponentRequestSchema)
    .output(CreateTrialComponentResponseSchema),
  postXAmzTargetSageMakerCreateUserProfile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateUserProfile',
      description:
        'Creates a user profile. A user profile represents a single user within a domain, and is the main way to reference a "person" for the purposes of sharing, reporting, and other user-oriented features. This entity is created when a user onboards to Amazon SageMaker Studio. If an administrator invites a person by email or imports them from IAM Identity Center, a user profile is automatically created. A user profile is the primary holder of settings for an individual user and has a reference to the user\'s private Amazon Elastic File System (EFS) home directory. ',
      successDescription: 'Success',
    })
    .input(CreateUserProfileRequestSchema)
    .output(CreateUserProfileResponseSchema),
  postXAmzTargetSageMakerCreateWorkforce: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateWorkforce',
      description:
        '<p>Use this operation to create a workforce. This operation will return an error if a workforce already exists in the Amazon Web Services Region that you specify. You can only create one workforce in each Amazon Web Services Region per Amazon Web Services account.</p> <p>If you want to create a new workforce in an Amazon Web Services Region where a workforce already exists, use the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DeleteWorkforce.html">DeleteWorkforce</a> API operation to delete the existing workforce and then use <code>CreateWorkforce</code> to create a new workforce.</p> <p>To create a private workforce using Amazon Cognito, you must specify a Cognito user pool in <code>CognitoConfig</code>. You can also create an Amazon Cognito workforce using the Amazon SageMaker console. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/sms-workforce-create-private.html"> Create a Private Workforce (Amazon Cognito)</a>.</p> <p>To create a private workforce using your own OIDC Identity Provider (IdP), specify your IdP configuration in <code>OidcConfig</code>. Your OIDC IdP must support <i>groups</i> because groups are used by Ground Truth and Amazon A2I to create work teams. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/sms-workforce-create-private-oidc.html"> Create a Private Workforce (OIDC IdP)</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateWorkforceRequestSchema)
    .output(CreateWorkforceResponseSchema),
  postXAmzTargetSageMakerCreateWorkteam: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.CreateWorkteam',
      description:
        '<p>Creates a new work team for labeling your data. A work team is defined by one or more Amazon Cognito user pools. You must first create the user pools before you can create a work team.</p> <p>You cannot create more than 25 work teams in an account and region.</p>',
      successDescription: 'Success',
    })
    .input(CreateWorkteamRequestSchema)
    .output(CreateWorkteamResponseSchema),
  postXAmzTargetSageMakerDeleteAction: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteAction',
      description: 'Deletes an action.',
      successDescription: 'Success',
    })
    .input(DeleteActionRequestSchema)
    .output(DeleteActionResponseSchema),
  postXAmzTargetSageMakerDeleteAlgorithm: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteAlgorithm',
      description: 'Removes the specified algorithm from your account.',
      successDescription: 'Success',
    })
    .input(DeleteAlgorithmInputSchema),
  postXAmzTargetSageMakerDeleteApp: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteApp',
      description: 'Used to stop and delete an app.',
      successDescription: 'Success',
    })
    .input(DeleteAppRequestSchema),
  postXAmzTargetSageMakerDeleteAppImageConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteAppImageConfig',
      description: 'Deletes an AppImageConfig.',
      successDescription: 'Success',
    })
    .input(DeleteAppImageConfigRequestSchema),
  postXAmzTargetSageMakerDeleteArtifact: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteArtifact',
      description:
        'Deletes an artifact. Either <code>ArtifactArn</code> or <code>Source</code> must be specified.',
      successDescription: 'Success',
    })
    .input(DeleteArtifactRequestSchema)
    .output(DeleteArtifactResponseSchema),
  postXAmzTargetSageMakerDeleteAssociation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteAssociation',
      description: 'Deletes an association.',
      successDescription: 'Success',
    })
    .input(DeleteAssociationRequestSchema)
    .output(DeleteAssociationResponseSchema),
  postXAmzTargetSageMakerDeleteCodeRepository: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteCodeRepository',
      description: 'Deletes the specified Git repository from your account.',
      successDescription: 'Success',
    })
    .input(DeleteCodeRepositoryInputSchema),
  postXAmzTargetSageMakerDeleteContext: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteContext',
      description: 'Deletes an context.',
      successDescription: 'Success',
    })
    .input(DeleteContextRequestSchema)
    .output(DeleteContextResponseSchema),
  postXAmzTargetSageMakerDeleteDataQualityJobDefinition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteDataQualityJobDefinition',
      description: 'Deletes a data quality monitoring job definition.',
      successDescription: 'Success',
    })
    .input(DeleteDataQualityJobDefinitionRequestSchema),
  postXAmzTargetSageMakerDeleteDeviceFleet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteDeviceFleet',
      description: 'Deletes a fleet.',
      successDescription: 'Success',
    })
    .input(DeleteDeviceFleetRequestSchema),
  postXAmzTargetSageMakerDeleteDomain: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteDomain',
      description:
        'Used to delete a domain. If you onboarded with IAM mode, you will need to delete your domain to onboard again using IAM Identity Center. Use with caution. All of the members of the domain will lose access to their EFS volume, including data, notebooks, and other artifacts. ',
      successDescription: 'Success',
    })
    .input(DeleteDomainRequestSchema),
  postXAmzTargetSageMakerDeleteEdgeDeploymentPlan: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteEdgeDeploymentPlan',
      description:
        'Deletes an edge deployment plan if (and only if) all the stages in the plan are inactive or there are no stages in the plan.',
      successDescription: 'Success',
    })
    .input(DeleteEdgeDeploymentPlanRequestSchema),
  postXAmzTargetSageMakerDeleteEdgeDeploymentStage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteEdgeDeploymentStage',
      description:
        'Delete a stage in an edge deployment plan if (and only if) the stage is inactive.',
      successDescription: 'Success',
    })
    .input(DeleteEdgeDeploymentStageRequestSchema),
  postXAmzTargetSageMakerDeleteEndpoint: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteEndpoint',
      description:
        '<p>Deletes an endpoint. SageMaker frees up all of the resources that were deployed when the endpoint was created. </p> <p>SageMaker retires any custom KMS key grants associated with the endpoint, meaning you don\'t need to use the <a href="http://docs.aws.amazon.com/kms/latest/APIReference/API_RevokeGrant.html">RevokeGrant</a> API call.</p> <p>When you delete your endpoint, SageMaker asynchronously deletes associated endpoint resources such as KMS key grants. You might still see these resources in your account for a few minutes after deleting your endpoint. Do not delete or revoke the permissions for your <code> <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateModel.html#sagemaker-CreateModel-request-ExecutionRoleArn">ExecutionRoleArn</a> </code>, otherwise SageMaker cannot delete these resources.</p>',
      successDescription: 'Success',
    })
    .input(DeleteEndpointInputSchema),
  postXAmzTargetSageMakerDeleteEndpointConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteEndpointConfig',
      description:
        '<p>Deletes an endpoint configuration. The <code>DeleteEndpointConfig</code> API deletes only the specified configuration. It does not delete endpoints created using the configuration. </p> <p>You must not delete an <code>EndpointConfig</code> in use by an endpoint that is live or while the <code>UpdateEndpoint</code> or <code>CreateEndpoint</code> operations are being performed on the endpoint. If you delete the <code>EndpointConfig</code> of an endpoint that is active or being created or updated you may lose visibility into the instance type the endpoint is using. The endpoint must be deleted in order to stop incurring charges.</p>',
      successDescription: 'Success',
    })
    .input(DeleteEndpointConfigInputSchema),
  postXAmzTargetSageMakerDeleteExperiment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteExperiment',
      description:
        'Deletes an SageMaker experiment. All trials associated with the experiment must be deleted first. Use the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ListTrials.html">ListTrials</a> API to get a list of the trials associated with the experiment.',
      successDescription: 'Success',
    })
    .input(DeleteExperimentRequestSchema)
    .output(DeleteExperimentResponseSchema),
  postXAmzTargetSageMakerDeleteFeatureGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteFeatureGroup',
      description:
        '<p>Delete the <code>FeatureGroup</code> and any data that was written to the <code>OnlineStore</code> of the <code>FeatureGroup</code>. Data cannot be accessed from the <code>OnlineStore</code> immediately after <code>DeleteFeatureGroup</code> is called. </p> <p>Data written into the <code>OfflineStore</code> will not be deleted. The Amazon Web Services Glue database and tables that are automatically created for your <code>OfflineStore</code> are not deleted. </p>',
      successDescription: 'Success',
    })
    .input(DeleteFeatureGroupRequestSchema),
  postXAmzTargetSageMakerDeleteFlowDefinition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteFlowDefinition',
      description: 'Deletes the specified flow definition.',
      successDescription: 'Success',
    })
    .input(DeleteFlowDefinitionRequestSchema)
    .output(DeleteFlowDefinitionResponseSchema),
  postXAmzTargetSageMakerDeleteHub: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteHub',
      description:
        '<p>Delete a hub.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
      successDescription: 'Success',
    })
    .input(DeleteHubRequestSchema),
  postXAmzTargetSageMakerDeleteHubContent: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteHubContent',
      description:
        '<p>Delete the contents of a hub.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
      successDescription: 'Success',
    })
    .input(DeleteHubContentRequestSchema),
  postXAmzTargetSageMakerDeleteHumanTaskUi: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteHumanTaskUi',
      description:
        '<p>Use this operation to delete a human task user interface (worker task template).</p> <p> To see a list of human task user interfaces (work task templates) in your account, use <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ListHumanTaskUis.html">ListHumanTaskUis</a>. When you delete a worker task template, it no longer appears when you call <code>ListHumanTaskUis</code>.</p>',
      successDescription: 'Success',
    })
    .input(DeleteHumanTaskUiRequestSchema)
    .output(DeleteHumanTaskUiResponseSchema),
  postXAmzTargetSageMakerDeleteImage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteImage',
      description:
        "Deletes a SageMaker image and all versions of the image. The container images aren't deleted.",
      successDescription: 'Success',
    })
    .input(DeleteImageRequestSchema)
    .output(DeleteImageResponseSchema),
  postXAmzTargetSageMakerDeleteImageVersion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteImageVersion',
      description:
        "Deletes a version of a SageMaker image. The container image the version represents isn't deleted.",
      successDescription: 'Success',
    })
    .input(DeleteImageVersionRequestSchema)
    .output(DeleteImageVersionResponseSchema),
  postXAmzTargetSageMakerDeleteInferenceExperiment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteInferenceExperiment',
      description:
        '<p>Deletes an inference experiment.</p> <note> <p> This operation does not delete your endpoint, variants, or any underlying resources. This operation only deletes the metadata of your experiment. </p> </note>',
      successDescription: 'Success',
    })
    .input(DeleteInferenceExperimentRequestSchema)
    .output(DeleteInferenceExperimentResponseSchema),
  postXAmzTargetSageMakerDeleteModel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteModel',
      description:
        'Deletes a model. The <code>DeleteModel</code> API deletes only the model entry that was created in SageMaker when you called the <code>CreateModel</code> API. It does not delete model artifacts, inference code, or the IAM role that you specified when creating the model. ',
      successDescription: 'Success',
    })
    .input(DeleteModelInputSchema),
  postXAmzTargetSageMakerDeleteModelBiasJobDefinition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteModelBiasJobDefinition',
      description: 'Deletes an Amazon SageMaker model bias job definition.',
      successDescription: 'Success',
    })
    .input(DeleteModelBiasJobDefinitionRequestSchema),
  postXAmzTargetSageMakerDeleteModelCard: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteModelCard',
      description: 'Deletes an Amazon SageMaker Model Card.',
      successDescription: 'Success',
    })
    .input(DeleteModelCardRequestSchema),
  postXAmzTargetSageMakerDeleteModelExplainabilityJobDefinition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteModelExplainabilityJobDefinition',
      description: 'Deletes an Amazon SageMaker model explainability job definition.',
      successDescription: 'Success',
    })
    .input(DeleteModelExplainabilityJobDefinitionRequestSchema),
  postXAmzTargetSageMakerDeleteModelPackage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteModelPackage',
      description:
        '<p>Deletes a model package.</p> <p>A model package is used to create SageMaker models or list on Amazon Web Services Marketplace. Buyers can subscribe to model packages listed on Amazon Web Services Marketplace to create models in SageMaker.</p>',
      successDescription: 'Success',
    })
    .input(DeleteModelPackageInputSchema),
  postXAmzTargetSageMakerDeleteModelPackageGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteModelPackageGroup',
      description: 'Deletes the specified model group.',
      successDescription: 'Success',
    })
    .input(DeleteModelPackageGroupInputSchema),
  postXAmzTargetSageMakerDeleteModelPackageGroupPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteModelPackageGroupPolicy',
      description: 'Deletes a model group resource policy.',
      successDescription: 'Success',
    })
    .input(DeleteModelPackageGroupPolicyInputSchema),
  postXAmzTargetSageMakerDeleteModelQualityJobDefinition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteModelQualityJobDefinition',
      description: 'Deletes the secified model quality monitoring job definition.',
      successDescription: 'Success',
    })
    .input(DeleteModelQualityJobDefinitionRequestSchema),
  postXAmzTargetSageMakerDeleteMonitoringSchedule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteMonitoringSchedule',
      description:
        'Deletes a monitoring schedule. Also stops the schedule had not already been stopped. This does not delete the job execution history of the monitoring schedule. ',
      successDescription: 'Success',
    })
    .input(DeleteMonitoringScheduleRequestSchema),
  postXAmzTargetSageMakerDeleteNotebookInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteNotebookInstance',
      description:
        '<p> Deletes an SageMaker notebook instance. Before you can delete a notebook instance, you must call the <code>StopNotebookInstance</code> API. </p> <important> <p>When you delete a notebook instance, you lose all of your data. SageMaker removes the ML compute instance, and deletes the ML storage volume and the network interface associated with the notebook instance. </p> </important>',
      successDescription: 'Success',
    })
    .input(DeleteNotebookInstanceInputSchema),
  postXAmzTargetSageMakerDeleteNotebookInstanceLifecycleConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteNotebookInstanceLifecycleConfig',
      description: 'Deletes a notebook instance lifecycle configuration.',
      successDescription: 'Success',
    })
    .input(DeleteNotebookInstanceLifecycleConfigInputSchema),
  postXAmzTargetSageMakerDeletePipeline: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeletePipeline',
      description:
        'Deletes a pipeline if there are no running instances of the pipeline. To delete a pipeline, you must stop all running instances of the pipeline using the <code>StopPipelineExecution</code> API. When you delete a pipeline, all instances of the pipeline are deleted.',
      successDescription: 'Success',
    })
    .input(DeletePipelineRequestSchema)
    .output(DeletePipelineResponseSchema),
  postXAmzTargetSageMakerDeleteProject: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteProject',
      description: 'Delete the specified project.',
      successDescription: 'Success',
    })
    .input(DeleteProjectInputSchema),
  postXAmzTargetSageMakerDeleteSpace: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteSpace',
      description: 'Used to delete a space.',
      successDescription: 'Success',
    })
    .input(DeleteSpaceRequestSchema),
  postXAmzTargetSageMakerDeleteStudioLifecycleConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteStudioLifecycleConfig',
      description:
        'Deletes the Studio Lifecycle Configuration. In order to delete the Lifecycle Configuration, there must be no running apps using the Lifecycle Configuration. You must also remove the Lifecycle Configuration from UserSettings in all Domains and UserProfiles.',
      successDescription: 'Success',
    })
    .input(DeleteStudioLifecycleConfigRequestSchema),
  postXAmzTargetSageMakerDeleteTags: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteTags',
      description:
        "<p>Deletes the specified tags from an SageMaker resource.</p> <p>To list a resource's tags, use the <code>ListTags</code> API. </p> <note> <p>When you call this API to delete tags from a hyperparameter tuning job, the deleted tags are not removed from training jobs that the hyperparameter tuning job launched before you called this API.</p> </note> <note> <p>When you call this API to delete tags from a SageMaker Studio Domain or User Profile, the deleted tags are not removed from Apps that the SageMaker Studio Domain or User Profile launched before you called this API.</p> </note>",
      successDescription: 'Success',
    })
    .input(DeleteTagsInputSchema)
    .output(DeleteTagsOutputSchema),
  postXAmzTargetSageMakerDeleteTrial: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteTrial',
      description:
        'Deletes the specified trial. All trial components that make up the trial must be deleted first. Use the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeTrialComponent.html">DescribeTrialComponent</a> API to get the list of trial components.',
      successDescription: 'Success',
    })
    .input(DeleteTrialRequestSchema)
    .output(DeleteTrialResponseSchema),
  postXAmzTargetSageMakerDeleteTrialComponent: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteTrialComponent',
      description:
        'Deletes the specified trial component. A trial component must be disassociated from all trials before the trial component can be deleted. To disassociate a trial component from a trial, call the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DisassociateTrialComponent.html">DisassociateTrialComponent</a> API.',
      successDescription: 'Success',
    })
    .input(DeleteTrialComponentRequestSchema)
    .output(DeleteTrialComponentResponseSchema),
  postXAmzTargetSageMakerDeleteUserProfile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteUserProfile',
      description:
        'Deletes a user profile. When a user profile is deleted, the user loses access to their EFS volume, including data, notebooks, and other artifacts.',
      successDescription: 'Success',
    })
    .input(DeleteUserProfileRequestSchema),
  postXAmzTargetSageMakerDeleteWorkforce: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteWorkforce',
      description:
        '<p>Use this operation to delete a workforce.</p> <p>If you want to create a new workforce in an Amazon Web Services Region where a workforce already exists, use this operation to delete the existing workforce and then use <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateWorkforce.html">CreateWorkforce</a> to create a new workforce.</p> <important> <p>If a private workforce contains one or more work teams, you must use the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DeleteWorkteam.html">DeleteWorkteam</a> operation to delete all work teams before you delete the workforce. If you try to delete a workforce that contains one or more work teams, you will recieve a <code>ResourceInUse</code> error.</p> </important>',
      successDescription: 'Success',
    })
    .input(DeleteWorkforceRequestSchema)
    .output(DeleteWorkforceResponseSchema),
  postXAmzTargetSageMakerDeleteWorkteam: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeleteWorkteam',
      description: "Deletes an existing work team. This operation can't be undone.",
      successDescription: 'Success',
    })
    .input(DeleteWorkteamRequestSchema)
    .output(DeleteWorkteamResponseSchema),
  postXAmzTargetSageMakerDeregisterDevices: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DeregisterDevices',
      description:
        'Deregisters the specified devices. After you deregister a device, you will need to re-register the devices.',
      successDescription: 'Success',
    })
    .input(DeregisterDevicesRequestSchema),
  postXAmzTargetSageMakerDescribeAction: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeAction',
      description: 'Describes an action.',
      successDescription: 'Success',
    })
    .input(DescribeActionRequestSchema)
    .output(DescribeActionResponseSchema),
  postXAmzTargetSageMakerDescribeAlgorithm: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeAlgorithm',
      description: 'Returns a description of the specified algorithm that is in your account.',
      successDescription: 'Success',
    })
    .input(DescribeAlgorithmInputSchema)
    .output(DescribeAlgorithmOutputSchema),
  postXAmzTargetSageMakerDescribeApp: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeApp',
      description: 'Describes the app.',
      successDescription: 'Success',
    })
    .input(DescribeAppRequestSchema)
    .output(DescribeAppResponseSchema),
  postXAmzTargetSageMakerDescribeAppImageConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeAppImageConfig',
      description: 'Describes an AppImageConfig.',
      successDescription: 'Success',
    })
    .input(DescribeAppImageConfigRequestSchema)
    .output(DescribeAppImageConfigResponseSchema),
  postXAmzTargetSageMakerDescribeArtifact: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeArtifact',
      description: 'Describes an artifact.',
      successDescription: 'Success',
    })
    .input(DescribeArtifactRequestSchema)
    .output(DescribeArtifactResponseSchema),
  postXAmzTargetSageMakerDescribeAutoMLJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeAutoMLJob',
      description: 'Returns information about an Amazon SageMaker AutoML job.',
      successDescription: 'Success',
    })
    .input(DescribeAutoMLJobRequestSchema)
    .output(DescribeAutoMLJobResponseSchema),
  postXAmzTargetSageMakerDescribeAutoMLJobV2: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeAutoMLJobV2',
      description:
        '<p>Returns information about an Amazon SageMaker AutoML V2 job.</p> <note> <p>This API action is callable through SageMaker Canvas only. Calling it directly from the CLI or an SDK results in an error.</p> </note>',
      successDescription: 'Success',
    })
    .input(DescribeAutoMLJobV2RequestSchema)
    .output(DescribeAutoMLJobV2ResponseSchema),
  postXAmzTargetSageMakerDescribeCodeRepository: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeCodeRepository',
      description: 'Gets details about the specified Git repository.',
      successDescription: 'Success',
    })
    .input(DescribeCodeRepositoryInputSchema)
    .output(DescribeCodeRepositoryOutputSchema),
  postXAmzTargetSageMakerDescribeCompilationJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeCompilationJob',
      description:
        '<p>Returns information about a model compilation job.</p> <p>To create a model compilation job, use <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateCompilationJob.html">CreateCompilationJob</a>. To get information about multiple model compilation jobs, use <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ListCompilationJobs.html">ListCompilationJobs</a>.</p>',
      successDescription: 'Success',
    })
    .input(DescribeCompilationJobRequestSchema)
    .output(DescribeCompilationJobResponseSchema),
  postXAmzTargetSageMakerDescribeContext: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeContext',
      description: 'Describes a context.',
      successDescription: 'Success',
    })
    .input(DescribeContextRequestSchema)
    .output(DescribeContextResponseSchema),
  postXAmzTargetSageMakerDescribeDataQualityJobDefinition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeDataQualityJobDefinition',
      description: 'Gets the details of a data quality monitoring job definition.',
      successDescription: 'Success',
    })
    .input(DescribeDataQualityJobDefinitionRequestSchema)
    .output(DescribeDataQualityJobDefinitionResponseSchema),
  postXAmzTargetSageMakerDescribeDevice: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeDevice',
      description: 'Describes the device.',
      successDescription: 'Success',
    })
    .input(DescribeDeviceRequestSchema)
    .output(DescribeDeviceResponseSchema),
  postXAmzTargetSageMakerDescribeDeviceFleet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeDeviceFleet',
      description: 'A description of the fleet the device belongs to.',
      successDescription: 'Success',
    })
    .input(DescribeDeviceFleetRequestSchema)
    .output(DescribeDeviceFleetResponseSchema),
  postXAmzTargetSageMakerDescribeDomain: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeDomain',
      description: 'The description of the domain.',
      successDescription: 'Success',
    })
    .input(DescribeDomainRequestSchema)
    .output(DescribeDomainResponseSchema),
  postXAmzTargetSageMakerDescribeEdgeDeploymentPlan: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeEdgeDeploymentPlan',
      description: 'Describes an edge deployment plan with deployment status per stage.',
      successDescription: 'Success',
    })
    .input(DescribeEdgeDeploymentPlanRequestSchema)
    .output(DescribeEdgeDeploymentPlanResponseSchema),
  postXAmzTargetSageMakerDescribeEdgePackagingJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeEdgePackagingJob',
      description: 'A description of edge packaging jobs.',
      successDescription: 'Success',
    })
    .input(DescribeEdgePackagingJobRequestSchema)
    .output(DescribeEdgePackagingJobResponseSchema),
  postXAmzTargetSageMakerDescribeEndpoint: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeEndpoint',
      description: 'Returns the description of an endpoint.',
      successDescription: 'Success',
    })
    .input(DescribeEndpointInputSchema)
    .output(DescribeEndpointOutputSchema),
  postXAmzTargetSageMakerDescribeEndpointConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeEndpointConfig',
      description:
        'Returns the description of an endpoint configuration created using the <code>CreateEndpointConfig</code> API.',
      successDescription: 'Success',
    })
    .input(DescribeEndpointConfigInputSchema)
    .output(DescribeEndpointConfigOutputSchema),
  postXAmzTargetSageMakerDescribeExperiment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeExperiment',
      description: "Provides a list of an experiment's properties.",
      successDescription: 'Success',
    })
    .input(DescribeExperimentRequestSchema)
    .output(DescribeExperimentResponseSchema),
  postXAmzTargetSageMakerDescribeFeatureGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeFeatureGroup',
      description:
        'Use this operation to describe a <code>FeatureGroup</code>. The response includes information on the creation time, <code>FeatureGroup</code> name, the unique identifier for each <code>FeatureGroup</code>, and more.',
      successDescription: 'Success',
    })
    .input(DescribeFeatureGroupRequestSchema)
    .output(DescribeFeatureGroupResponseSchema),
  postXAmzTargetSageMakerDescribeFeatureMetadata: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeFeatureMetadata',
      description: 'Shows the metadata for a feature within a feature group.',
      successDescription: 'Success',
    })
    .input(DescribeFeatureMetadataRequestSchema)
    .output(DescribeFeatureMetadataResponseSchema),
  postXAmzTargetSageMakerDescribeFlowDefinition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeFlowDefinition',
      description: 'Returns information about the specified flow definition.',
      successDescription: 'Success',
    })
    .input(DescribeFlowDefinitionRequestSchema)
    .output(DescribeFlowDefinitionResponseSchema),
  postXAmzTargetSageMakerDescribeHub: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeHub',
      description:
        '<p>Describe a hub.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
      successDescription: 'Success',
    })
    .input(DescribeHubRequestSchema)
    .output(DescribeHubResponseSchema),
  postXAmzTargetSageMakerDescribeHubContent: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeHubContent',
      description:
        '<p>Describe the content of a hub.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
      successDescription: 'Success',
    })
    .input(DescribeHubContentRequestSchema)
    .output(DescribeHubContentResponseSchema),
  postXAmzTargetSageMakerDescribeHumanTaskUi: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeHumanTaskUi',
      description:
        'Returns information about the requested human task user interface (worker task template).',
      successDescription: 'Success',
    })
    .input(DescribeHumanTaskUiRequestSchema)
    .output(DescribeHumanTaskUiResponseSchema),
  postXAmzTargetSageMakerDescribeHyperParameterTuningJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeHyperParameterTuningJob',
      description: 'Gets a description of a hyperparameter tuning job.',
      successDescription: 'Success',
    })
    .input(DescribeHyperParameterTuningJobRequestSchema)
    .output(DescribeHyperParameterTuningJobResponseSchema),
  postXAmzTargetSageMakerDescribeImage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeImage',
      description: 'Describes a SageMaker image.',
      successDescription: 'Success',
    })
    .input(DescribeImageRequestSchema)
    .output(DescribeImageResponseSchema),
  postXAmzTargetSageMakerDescribeImageVersion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeImageVersion',
      description: 'Describes a version of a SageMaker image.',
      successDescription: 'Success',
    })
    .input(DescribeImageVersionRequestSchema)
    .output(DescribeImageVersionResponseSchema),
  postXAmzTargetSageMakerDescribeInferenceExperiment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeInferenceExperiment',
      description: 'Returns details about an inference experiment.',
      successDescription: 'Success',
    })
    .input(DescribeInferenceExperimentRequestSchema)
    .output(DescribeInferenceExperimentResponseSchema),
  postXAmzTargetSageMakerDescribeInferenceRecommendationsJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeInferenceRecommendationsJob',
      description:
        'Provides the results of the Inference Recommender job. One or more recommendation jobs are returned.',
      successDescription: 'Success',
    })
    .input(DescribeInferenceRecommendationsJobRequestSchema)
    .output(DescribeInferenceRecommendationsJobResponseSchema),
  postXAmzTargetSageMakerDescribeLabelingJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeLabelingJob',
      description: 'Gets information about a labeling job.',
      successDescription: 'Success',
    })
    .input(DescribeLabelingJobRequestSchema)
    .output(DescribeLabelingJobResponseSchema),
  postXAmzTargetSageMakerDescribeLineageGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeLineageGroup',
      description:
        'Provides a list of properties for the requested lineage group. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/xaccount-lineage-tracking.html"> Cross-Account Lineage Tracking </a> in the <i>Amazon SageMaker Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(DescribeLineageGroupRequestSchema)
    .output(DescribeLineageGroupResponseSchema),
  postXAmzTargetSageMakerDescribeModel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeModel',
      description: 'Describes a model that you created using the <code>CreateModel</code> API.',
      successDescription: 'Success',
    })
    .input(DescribeModelInputSchema)
    .output(DescribeModelOutputSchema),
  postXAmzTargetSageMakerDescribeModelBiasJobDefinition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeModelBiasJobDefinition',
      description: 'Returns a description of a model bias job definition.',
      successDescription: 'Success',
    })
    .input(DescribeModelBiasJobDefinitionRequestSchema)
    .output(DescribeModelBiasJobDefinitionResponseSchema),
  postXAmzTargetSageMakerDescribeModelCard: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeModelCard',
      description:
        'Describes the content, creation time, and security configuration of an Amazon SageMaker Model Card.',
      successDescription: 'Success',
    })
    .input(DescribeModelCardRequestSchema)
    .output(DescribeModelCardResponseSchema),
  postXAmzTargetSageMakerDescribeModelCardExportJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeModelCardExportJob',
      description: 'Describes an Amazon SageMaker Model Card export job.',
      successDescription: 'Success',
    })
    .input(DescribeModelCardExportJobRequestSchema)
    .output(DescribeModelCardExportJobResponseSchema),
  postXAmzTargetSageMakerDescribeModelExplainabilityJobDefinition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeModelExplainabilityJobDefinition',
      description: 'Returns a description of a model explainability job definition.',
      successDescription: 'Success',
    })
    .input(DescribeModelExplainabilityJobDefinitionRequestSchema)
    .output(DescribeModelExplainabilityJobDefinitionResponseSchema),
  postXAmzTargetSageMakerDescribeModelPackage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeModelPackage',
      description:
        '<p>Returns a description of the specified model package, which is used to create SageMaker models or list them on Amazon Web Services Marketplace.</p> <p>To create models in SageMaker, buyers can subscribe to model packages listed on Amazon Web Services Marketplace.</p>',
      successDescription: 'Success',
    })
    .input(DescribeModelPackageInputSchema)
    .output(DescribeModelPackageOutputSchema),
  postXAmzTargetSageMakerDescribeModelPackageGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeModelPackageGroup',
      description: 'Gets a description for the specified model group.',
      successDescription: 'Success',
    })
    .input(DescribeModelPackageGroupInputSchema)
    .output(DescribeModelPackageGroupOutputSchema),
  postXAmzTargetSageMakerDescribeModelQualityJobDefinition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeModelQualityJobDefinition',
      description: 'Returns a description of a model quality job definition.',
      successDescription: 'Success',
    })
    .input(DescribeModelQualityJobDefinitionRequestSchema)
    .output(DescribeModelQualityJobDefinitionResponseSchema),
  postXAmzTargetSageMakerDescribeMonitoringSchedule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeMonitoringSchedule',
      description: 'Describes the schedule for a monitoring job.',
      successDescription: 'Success',
    })
    .input(DescribeMonitoringScheduleRequestSchema)
    .output(DescribeMonitoringScheduleResponseSchema),
  postXAmzTargetSageMakerDescribeNotebookInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeNotebookInstance',
      description: 'Returns information about a notebook instance.',
      successDescription: 'Success',
    })
    .input(DescribeNotebookInstanceInputSchema)
    .output(DescribeNotebookInstanceOutputSchema),
  postXAmzTargetSageMakerDescribeNotebookInstanceLifecycleConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeNotebookInstanceLifecycleConfig',
      description:
        '<p>Returns a description of a notebook instance lifecycle configuration.</p> <p>For information about notebook instance lifestyle configurations, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/notebook-lifecycle-config.html">Step 2.1: (Optional) Customize a Notebook Instance</a>.</p>',
      successDescription: 'Success',
    })
    .input(DescribeNotebookInstanceLifecycleConfigInputSchema)
    .output(DescribeNotebookInstanceLifecycleConfigOutputSchema),
  postXAmzTargetSageMakerDescribePipeline: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribePipeline',
      description: 'Describes the details of a pipeline.',
      successDescription: 'Success',
    })
    .input(DescribePipelineRequestSchema)
    .output(DescribePipelineResponseSchema),
  postXAmzTargetSageMakerDescribePipelineDefinitionForExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribePipelineDefinitionForExecution',
      description: "Describes the details of an execution's pipeline definition.",
      successDescription: 'Success',
    })
    .input(DescribePipelineDefinitionForExecutionRequestSchema)
    .output(DescribePipelineDefinitionForExecutionResponseSchema),
  postXAmzTargetSageMakerDescribePipelineExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribePipelineExecution',
      description: 'Describes the details of a pipeline execution.',
      successDescription: 'Success',
    })
    .input(DescribePipelineExecutionRequestSchema)
    .output(DescribePipelineExecutionResponseSchema),
  postXAmzTargetSageMakerDescribeProcessingJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeProcessingJob',
      description: 'Returns a description of a processing job.',
      successDescription: 'Success',
    })
    .input(DescribeProcessingJobRequestSchema)
    .output(DescribeProcessingJobResponseSchema),
  postXAmzTargetSageMakerDescribeProject: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeProject',
      description: 'Describes the details of a project.',
      successDescription: 'Success',
    })
    .input(DescribeProjectInputSchema)
    .output(DescribeProjectOutputSchema),
  postXAmzTargetSageMakerDescribeSpace: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeSpace',
      description: 'Describes the space.',
      successDescription: 'Success',
    })
    .input(DescribeSpaceRequestSchema)
    .output(DescribeSpaceResponseSchema),
  postXAmzTargetSageMakerDescribeStudioLifecycleConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeStudioLifecycleConfig',
      description: 'Describes the Studio Lifecycle Configuration.',
      successDescription: 'Success',
    })
    .input(DescribeStudioLifecycleConfigRequestSchema)
    .output(DescribeStudioLifecycleConfigResponseSchema),
  postXAmzTargetSageMakerDescribeSubscribedWorkteam: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeSubscribedWorkteam',
      description:
        'Gets information about a work team provided by a vendor. It returns details about the subscription with a vendor in the Amazon Web Services Marketplace.',
      successDescription: 'Success',
    })
    .input(DescribeSubscribedWorkteamRequestSchema)
    .output(DescribeSubscribedWorkteamResponseSchema),
  postXAmzTargetSageMakerDescribeTrainingJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeTrainingJob',
      description:
        '<p>Returns information about a training job. </p> <p>Some of the attributes below only appear if the training job successfully starts. If the training job fails, <code>TrainingJobStatus</code> is <code>Failed</code> and, depending on the <code>FailureReason</code>, attributes like <code>TrainingStartTime</code>, <code>TrainingTimeInSeconds</code>, <code>TrainingEndTime</code>, and <code>BillableTimeInSeconds</code> may not be present in the response.</p>',
      successDescription: 'Success',
    })
    .input(DescribeTrainingJobRequestSchema)
    .output(DescribeTrainingJobResponseSchema),
  postXAmzTargetSageMakerDescribeTransformJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeTransformJob',
      description: 'Returns information about a transform job.',
      successDescription: 'Success',
    })
    .input(DescribeTransformJobRequestSchema)
    .output(DescribeTransformJobResponseSchema),
  postXAmzTargetSageMakerDescribeTrial: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeTrial',
      description: "Provides a list of a trial's properties.",
      successDescription: 'Success',
    })
    .input(DescribeTrialRequestSchema)
    .output(DescribeTrialResponseSchema),
  postXAmzTargetSageMakerDescribeTrialComponent: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeTrialComponent',
      description: "Provides a list of a trials component's properties.",
      successDescription: 'Success',
    })
    .input(DescribeTrialComponentRequestSchema)
    .output(DescribeTrialComponentResponseSchema),
  postXAmzTargetSageMakerDescribeUserProfile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeUserProfile',
      description:
        'Describes a user profile. For more information, see <code>CreateUserProfile</code>.',
      successDescription: 'Success',
    })
    .input(DescribeUserProfileRequestSchema)
    .output(DescribeUserProfileResponseSchema),
  postXAmzTargetSageMakerDescribeWorkforce: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeWorkforce',
      description:
        '<p>Lists private workforce information, including workforce name, Amazon Resource Name (ARN), and, if applicable, allowed IP address ranges (<a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Subnets.html">CIDRs</a>). Allowable IP address ranges are the IP addresses that workers can use to access tasks. </p> <important> <p>This operation applies only to private workforces.</p> </important>',
      successDescription: 'Success',
    })
    .input(DescribeWorkforceRequestSchema)
    .output(DescribeWorkforceResponseSchema),
  postXAmzTargetSageMakerDescribeWorkteam: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DescribeWorkteam',
      description:
        "Gets information about a specific work team. You can see information such as the create date, the last updated date, membership information, and the work team's Amazon Resource Name (ARN).",
      successDescription: 'Success',
    })
    .input(DescribeWorkteamRequestSchema)
    .output(DescribeWorkteamResponseSchema),
  postXAmzTargetSageMakerDisableSagemakerServicecatalogPortfolio: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DisableSagemakerServicecatalogPortfolio',
      description:
        'Disables using Service Catalog in SageMaker. Service Catalog is used to create SageMaker projects.',
      successDescription: 'Success',
    })
    .input(DisableSagemakerServicecatalogPortfolioInputSchema)
    .output(DisableSagemakerServicecatalogPortfolioOutputSchema),
  postXAmzTargetSageMakerDisassociateTrialComponent: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.DisassociateTrialComponent',
      description:
        '<p>Disassociates a trial component from a trial. This doesn\'t effect other trials the component is associated with. Before you can delete a component, you must disassociate the component from all trials it is associated with. To associate a trial component with a trial, call the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_AssociateTrialComponent.html">AssociateTrialComponent</a> API.</p> <p>To get a list of the trials a component is associated with, use the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_Search.html">Search</a> API. Specify <code>ExperimentTrialComponent</code> for the <code>Resource</code> parameter. The list appears in the response under <code>Results.TrialComponent.Parents</code>.</p>',
      successDescription: 'Success',
    })
    .input(DisassociateTrialComponentRequestSchema)
    .output(DisassociateTrialComponentResponseSchema),
  postXAmzTargetSageMakerEnableSagemakerServicecatalogPortfolio: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.EnableSagemakerServicecatalogPortfolio',
      description:
        'Enables using Service Catalog in SageMaker. Service Catalog is used to create SageMaker projects.',
      successDescription: 'Success',
    })
    .input(EnableSagemakerServicecatalogPortfolioInputSchema)
    .output(EnableSagemakerServicecatalogPortfolioOutputSchema),
  postXAmzTargetSageMakerGetDeviceFleetReport: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.GetDeviceFleetReport',
      description: 'Describes a fleet.',
      successDescription: 'Success',
    })
    .input(GetDeviceFleetReportRequestSchema)
    .output(GetDeviceFleetReportResponseSchema),
  postXAmzTargetSageMakerGetLineageGroupPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.GetLineageGroupPolicy',
      description: 'The resource policy for the lineage group.',
      successDescription: 'Success',
    })
    .input(GetLineageGroupPolicyRequestSchema)
    .output(GetLineageGroupPolicyResponseSchema),
  postXAmzTargetSageMakerGetModelPackageGroupPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.GetModelPackageGroupPolicy',
      description:
        'Gets a resource policy that manages access for a model group. For information about resource policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_identity-vs-resource.html">Identity-based policies and resource-based policies</a> in the <i>Amazon Web Services Identity and Access Management User Guide.</i>.',
      successDescription: 'Success',
    })
    .input(GetModelPackageGroupPolicyInputSchema)
    .output(GetModelPackageGroupPolicyOutputSchema),
  postXAmzTargetSageMakerGetSagemakerServicecatalogPortfolioStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.GetSagemakerServicecatalogPortfolioStatus',
      description:
        'Gets the status of Service Catalog in SageMaker. Service Catalog is used to create SageMaker projects.',
      successDescription: 'Success',
    })
    .input(GetSagemakerServicecatalogPortfolioStatusInputSchema)
    .output(GetSagemakerServicecatalogPortfolioStatusOutputSchema),
  postXAmzTargetSageMakerGetSearchSuggestions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.GetSearchSuggestions',
      description:
        'An auto-complete API for the search functionality in the SageMaker console. It returns suggestions of possible matches for the property name to use in <code>Search</code> queries. Provides suggestions for <code>HyperParameters</code>, <code>Tags</code>, and <code>Metrics</code>.',
      successDescription: 'Success',
    })
    .input(GetSearchSuggestionsRequestSchema)
    .output(GetSearchSuggestionsResponseSchema),
  postXAmzTargetSageMakerImportHubContent: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ImportHubContent',
      description:
        '<p>Import hub content.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
      successDescription: 'Success',
    })
    .input(ImportHubContentRequestSchema)
    .output(ImportHubContentResponseSchema),
  postXAmzTargetSageMakerListActions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListActions',
      description: 'Lists the actions in your account and their properties.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SourceUri: z
          .intersection(
            SourceUriSchema,
            z
              .any()
              .meta({
                description: 'A filter that returns only actions with the specified source URI.',
              }),
          )
          .exactOptional(),
        ActionType: z
          .intersection(
            String256Schema,
            z
              .any()
              .meta({ description: 'A filter that returns only actions of the specified type.' }),
          )
          .exactOptional(),
        CreatedAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only actions created on or after the specified time.',
              }),
          )
          .exactOptional(),
        CreatedBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only actions created on or before the specified time.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            SortActionsBySchema,
            z
              .any()
              .meta({
                description:
                  'The property used to sort results. The default value is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description: 'The sort order. The default value is <code>Descending</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListActionsResponseSchema),
  postXAmzTargetSageMakerListAlgorithms: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListAlgorithms',
      description: 'Lists the machine learning algorithms that have been created.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreationTimeAfter: z
          .intersection(
            CreationTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only algorithms created after the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            CreationTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only algorithms created before the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            NameContainsSchema,
            z
              .any()
              .meta({
                description:
                  'A string in the algorithm name. This filter returns only algorithms whose name contains the specified string.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            AlgorithmSortBySchema,
            z
              .any()
              .meta({
                description:
                  'The parameter by which to sort the results. The default is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  'The sort order for the results. The default is <code>Ascending</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListAlgorithmsOutputSchema),
  postXAmzTargetSageMakerListAliases: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListAliases',
      description: 'Lists the aliases of a specified image or image version.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ImageName: z.intersection(
          ImageNameSchema,
          z.any().meta({ description: 'The name of the image.' }),
        ),
        Alias: z
          .intersection(
            SageMakerImageVersionAliasSchema,
            z.any().meta({ description: 'The alias of the image version.' }),
          )
          .exactOptional(),
        Version: z
          .intersection(
            ImageVersionNumberSchema,
            z
              .any()
              .meta({
                description:
                  'The version of the image. If image version is not specified, the aliases of all versions of the image are listed.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListAliasesResponseSchema),
  postXAmzTargetSageMakerListAppImageConfigs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListAppImageConfigs',
      description:
        'Lists the AppImageConfigs in your account and their properties. The list can be filtered by creation time or modified time, and whether the AppImageConfig name contains a specified string.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        NameContains: z
          .intersection(
            AppImageConfigNameSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only AppImageConfigs whose name contains the specified string.',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only AppImageConfigs created on or before the specified time.',
              }),
          )
          .exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only AppImageConfigs created on or after the specified time.',
              }),
          )
          .exactOptional(),
        ModifiedTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only AppImageConfigs modified on or before the specified time.',
              }),
          )
          .exactOptional(),
        ModifiedTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only AppImageConfigs modified on or after the specified time.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            AppImageConfigSortKeySchema,
            z
              .any()
              .meta({
                description:
                  'The property used to sort results. The default value is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description: 'The sort order. The default value is <code>Descending</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListAppImageConfigsResponseSchema),
  postXAmzTargetSageMakerListApps: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListApps',
      description: 'Lists apps.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({ description: 'The sort order for the results. The default is Ascending.' }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            AppSortKeySchema,
            z
              .any()
              .meta({
                description:
                  'The parameter by which to sort the results. The default is CreationTime.',
              }),
          )
          .exactOptional(),
        DomainIdEquals: z
          .intersection(
            DomainIdSchema,
            z.any().meta({ description: 'A parameter to search for the domain ID.' }),
          )
          .exactOptional(),
        UserProfileNameEquals: z
          .intersection(
            UserProfileNameSchema,
            z
              .any()
              .meta({
                description:
                  'A parameter to search by user profile name. If <code>SpaceNameEquals</code> is set, then this value cannot be set.',
              }),
          )
          .exactOptional(),
        SpaceNameEquals: z
          .intersection(
            SpaceNameSchema,
            z
              .any()
              .meta({
                description:
                  'A parameter to search by space name. If <code>UserProfileNameEquals</code> is set, then this value cannot be set.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListAppsResponseSchema),
  postXAmzTargetSageMakerListArtifacts: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListArtifacts',
      description: 'Lists the artifacts in your account and their properties.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SourceUri: z
          .intersection(
            SourceUriSchema,
            z
              .any()
              .meta({
                description: 'A filter that returns only artifacts with the specified source URI.',
              }),
          )
          .exactOptional(),
        ArtifactType: z
          .intersection(
            String256Schema,
            z
              .any()
              .meta({ description: 'A filter that returns only artifacts of the specified type.' }),
          )
          .exactOptional(),
        CreatedAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only artifacts created on or after the specified time.',
              }),
          )
          .exactOptional(),
        CreatedBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only artifacts created on or before the specified time.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            SortArtifactsBySchema,
            z
              .any()
              .meta({
                description:
                  'The property used to sort results. The default value is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description: 'The sort order. The default value is <code>Descending</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListArtifactsResponseSchema),
  postXAmzTargetSageMakerListAssociations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListAssociations',
      description: 'Lists the associations in your account and their properties.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SourceArn: z
          .intersection(
            AssociationEntityArnSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only associations with the specified source ARN.',
              }),
          )
          .exactOptional(),
        DestinationArn: z
          .intersection(
            AssociationEntityArnSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only associations with the specified destination Amazon Resource Name (ARN).',
              }),
          )
          .exactOptional(),
        SourceType: z
          .intersection(
            String256Schema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only associations with the specified source type.',
              }),
          )
          .exactOptional(),
        DestinationType: z
          .intersection(
            String256Schema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only associations with the specified destination type.',
              }),
          )
          .exactOptional(),
        AssociationType: z
          .intersection(
            AssociationEdgeTypeSchema,
            z
              .any()
              .meta({
                description: 'A filter that returns only associations of the specified type.',
              }),
          )
          .exactOptional(),
        CreatedAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only associations created on or after the specified time.',
              }),
          )
          .exactOptional(),
        CreatedBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only associations created on or before the specified time.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            SortAssociationsBySchema,
            z
              .any()
              .meta({
                description:
                  'The property used to sort results. The default value is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description: 'The sort order. The default value is <code>Descending</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListAssociationsResponseSchema),
  postXAmzTargetSageMakerListAutoMLJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListAutoMLJobs',
      description: 'Request a list of jobs.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z.any().meta({ description: 'Request a list of jobs, using a filter for time.' }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z.any().meta({ description: 'Request a list of jobs, using a filter for time.' }),
          )
          .exactOptional(),
        LastModifiedTimeAfter: z
          .intersection(
            TimestampSchema,
            z.any().meta({ description: 'Request a list of jobs, using a filter for time.' }),
          )
          .exactOptional(),
        LastModifiedTimeBefore: z
          .intersection(
            TimestampSchema,
            z.any().meta({ description: 'Request a list of jobs, using a filter for time.' }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            AutoMLNameContainsSchema,
            z
              .any()
              .meta({ description: 'Request a list of jobs, using a search filter for name.' }),
          )
          .exactOptional(),
        StatusEquals: z
          .intersection(
            AutoMLJobStatusSchema,
            z.any().meta({ description: 'Request a list of jobs, using a filter for status.' }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            AutoMLSortOrderSchema,
            z
              .any()
              .meta({
                description:
                  'The sort order for the results. The default is <code>Descending</code>.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            AutoMLSortBySchema,
            z
              .any()
              .meta({
                description:
                  'The parameter by which to sort the results. The default is <code>Name</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListAutoMLJobsResponseSchema),
  postXAmzTargetSageMakerListCandidatesForAutoMLJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListCandidatesForAutoMLJob',
      description: 'List the candidates created for the job.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AutoMLJobName: z.intersection(
          AutoMLJobNameSchema,
          z
            .any()
            .meta({
              description: "List the candidates created for the job by providing the job's name.",
            }),
        ),
        StatusEquals: z
          .intersection(
            CandidateStatusSchema,
            z.any().meta({ description: 'List the candidates for the job and filter by status.' }),
          )
          .exactOptional(),
        CandidateNameEquals: z
          .intersection(
            CandidateNameSchema,
            z
              .any()
              .meta({
                description: 'List the candidates for the job and filter by candidate name.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            AutoMLSortOrderSchema,
            z
              .any()
              .meta({
                description:
                  'The sort order for the results. The default is <code>Ascending</code>.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            CandidateSortBySchema,
            z
              .any()
              .meta({
                description:
                  'The parameter by which to sort the results. The default is <code>Descending</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListCandidatesForAutoMLJobResponseSchema),
  postXAmzTargetSageMakerListCodeRepositories: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListCodeRepositories',
      description: 'Gets a list of the Git repositories in your account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreationTimeAfter: z
          .intersection(
            CreationTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only Git repositories that were created after the specified time.',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            CreationTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only Git repositories that were created before the specified time.',
              }),
          )
          .exactOptional(),
        LastModifiedTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only Git repositories that were last modified after the specified time.',
              }),
          )
          .exactOptional(),
        LastModifiedTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only Git repositories that were last modified before the specified time.',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            CodeRepositoryNameContainsSchema,
            z
              .any()
              .meta({
                description:
                  'A string in the Git repositories name. This filter returns only repositories whose name contains the specified string.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            CodeRepositorySortBySchema,
            z
              .any()
              .meta({
                description: 'The field to sort results by. The default is <code>Name</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            CodeRepositorySortOrderSchema,
            z
              .any()
              .meta({
                description: 'The sort order for results. The default is <code>Ascending</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListCodeRepositoriesOutputSchema),
  postXAmzTargetSageMakerListCompilationJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListCompilationJobs',
      description:
        '<p>Lists model compilation jobs that satisfy various filters.</p> <p>To create a model compilation job, use <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateCompilationJob.html">CreateCompilationJob</a>. To get information about a particular model compilation job you have created, use <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeCompilationJob.html">DescribeCompilationJob</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreationTimeAfter: z
          .intersection(
            CreationTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns the model compilation jobs that were created after a specified time. ',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            CreationTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns the model compilation jobs that were created before a specified time.',
              }),
          )
          .exactOptional(),
        LastModifiedTimeAfter: z
          .intersection(
            LastModifiedTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns the model compilation jobs that were modified after a specified time.',
              }),
          )
          .exactOptional(),
        LastModifiedTimeBefore: z
          .intersection(
            LastModifiedTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns the model compilation jobs that were modified before a specified time.',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            NameContainsSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns the model compilation jobs whose name contains a specified string.',
              }),
          )
          .exactOptional(),
        StatusEquals: z
          .intersection(
            CompilationJobStatusSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that retrieves model compilation jobs with a specific <code>CompilationJobStatus</code> status.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            ListCompilationJobsSortBySchema,
            z
              .any()
              .meta({
                description:
                  'The field by which to sort results. The default is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description: 'The sort order for results. The default is <code>Ascending</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListCompilationJobsResponseSchema),
  postXAmzTargetSageMakerListContexts: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListContexts',
      description: 'Lists the contexts in your account and their properties.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SourceUri: z
          .intersection(
            SourceUriSchema,
            z
              .any()
              .meta({
                description: 'A filter that returns only contexts with the specified source URI.',
              }),
          )
          .exactOptional(),
        ContextType: z
          .intersection(
            String256Schema,
            z
              .any()
              .meta({ description: 'A filter that returns only contexts of the specified type.' }),
          )
          .exactOptional(),
        CreatedAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only contexts created on or after the specified time.',
              }),
          )
          .exactOptional(),
        CreatedBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only contexts created on or before the specified time.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            SortContextsBySchema,
            z
              .any()
              .meta({
                description:
                  'The property used to sort results. The default value is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description: 'The sort order. The default value is <code>Descending</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListContextsResponseSchema),
  postXAmzTargetSageMakerListDataQualityJobDefinitions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListDataQualityJobDefinitions',
      description: 'Lists the data quality job definitions in your account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        EndpointName: z
          .intersection(
            EndpointNameSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that lists the data quality job definitions associated with the specified endpoint.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            MonitoringJobDefinitionSortKeySchema,
            z
              .any()
              .meta({
                description:
                  'The field to sort results by. The default is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description: 'The sort order for results. The default is <code>Descending</code>.',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            NameContainsSchema,
            z
              .any()
              .meta({
                description:
                  'A string in the data quality monitoring job definition name. This filter returns only data quality monitoring job definitions whose name contains the specified string.',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only data quality monitoring job definitions created before the specified time.',
              }),
          )
          .exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only data quality monitoring job definitions created after the specified time.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDataQualityJobDefinitionsResponseSchema),
  postXAmzTargetSageMakerListDeviceFleets: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListDeviceFleets',
      description: 'Returns a list of devices in the fleet.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description: 'Filter fleets where packaging job was created after specified time.',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'Filter fleets where the edge packaging job was created before specified time.',
              }),
          )
          .exactOptional(),
        LastModifiedTimeAfter: z
          .intersection(
            TimestampSchema,
            z.any().meta({ description: 'Select fleets where the job was updated after X' }),
          )
          .exactOptional(),
        LastModifiedTimeBefore: z
          .intersection(
            TimestampSchema,
            z.any().meta({ description: 'Select fleets where the job was updated before X' }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            NameContainsSchema,
            z
              .any()
              .meta({
                description: 'Filter for fleets containing this name in their fleet device name.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            ListDeviceFleetsSortBySchema,
            z.any().meta({ description: 'The column to sort by.' }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z.any().meta({ description: 'What direction to sort in.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDeviceFleetsResponseSchema),
  postXAmzTargetSageMakerListDevices: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListDevices',
      description: 'A list of devices.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        LatestHeartbeatAfter: z
          .intersection(
            TimestampSchema,
            z.any().meta({ description: 'Select fleets where the job was updated after X' }),
          )
          .exactOptional(),
        ModelName: z
          .intersection(
            EntityNameSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that searches devices that contains this name in any of their models.',
              }),
          )
          .exactOptional(),
        DeviceFleetName: z
          .intersection(
            EntityNameSchema,
            z
              .any()
              .meta({
                description: 'Filter for fleets containing this name in their device fleet name.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDevicesResponseSchema),
  postXAmzTargetSageMakerListDomains: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListDomains',
      description: 'Lists the domains.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListDomainsResponseSchema),
  postXAmzTargetSageMakerListEdgeDeploymentPlans: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListEdgeDeploymentPlans',
      description: 'Lists all edge deployment plans.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z.any().meta({ description: 'Selects edge deployment plans created after this time.' }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({ description: 'Selects edge deployment plans created before this time.' }),
          )
          .exactOptional(),
        LastModifiedTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'Selects edge deployment plans that were last updated after this time.',
              }),
          )
          .exactOptional(),
        LastModifiedTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'Selects edge deployment plans that were last updated before this time.',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            NameContainsSchema,
            z
              .any()
              .meta({
                description: 'Selects edge deployment plans with names containing this name.',
              }),
          )
          .exactOptional(),
        DeviceFleetNameContains: z
          .intersection(
            NameContainsSchema,
            z
              .any()
              .meta({
                description:
                  'Selects edge deployment plans with a device fleet name containing this name.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            ListEdgeDeploymentPlansSortBySchema,
            z
              .any()
              .meta({
                description:
                  'The column by which to sort the edge deployment plans. Can be one of <code>NAME</code>, <code>DEVICEFLEETNAME</code>, <code>CREATIONTIME</code>, <code>LASTMODIFIEDTIME</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({ description: 'The direction of the sorting (ascending or descending).' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListEdgeDeploymentPlansResponseSchema),
  postXAmzTargetSageMakerListEdgePackagingJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListEdgePackagingJobs',
      description: 'Returns a list of edge packaging jobs.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({ description: 'Select jobs where the job was created after specified time.' }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description: 'Select jobs where the job was created before specified time.',
              }),
          )
          .exactOptional(),
        LastModifiedTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({ description: 'Select jobs where the job was updated after specified time.' }),
          )
          .exactOptional(),
        LastModifiedTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description: 'Select jobs where the job was updated before specified time.',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            NameContainsSchema,
            z
              .any()
              .meta({
                description: 'Filter for jobs containing this name in their packaging job name.',
              }),
          )
          .exactOptional(),
        ModelNameContains: z
          .intersection(
            NameContainsSchema,
            z
              .any()
              .meta({ description: 'Filter for jobs where the model name contains this string.' }),
          )
          .exactOptional(),
        StatusEquals: z
          .intersection(
            EdgePackagingJobStatusSchema,
            z.any().meta({ description: 'The job status to filter for.' }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            ListEdgePackagingJobsSortBySchema,
            z.any().meta({ description: 'Use to specify what column to sort by.' }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z.any().meta({ description: 'What direction to sort by.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListEdgePackagingJobsResponseSchema),
  postXAmzTargetSageMakerListEndpointConfigs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListEndpointConfigs',
      description: 'Lists endpoint configurations.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SortBy: z
          .intersection(
            EndpointConfigSortKeySchema,
            z
              .any()
              .meta({
                description:
                  'The field to sort results by. The default is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            OrderKeySchema,
            z
              .any()
              .meta({
                description: 'The sort order for results. The default is <code>Descending</code>.',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            EndpointConfigNameContainsSchema,
            z
              .any()
              .meta({
                description:
                  'A string in the endpoint configuration name. This filter returns only endpoint configurations whose name contains the specified string. ',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only endpoint configurations created before the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only endpoint configurations with a creation time greater than or equal to the specified time (timestamp).',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListEndpointConfigsOutputSchema),
  postXAmzTargetSageMakerListEndpoints: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListEndpoints',
      description: 'Lists endpoints.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SortBy: z
          .intersection(
            EndpointSortKeySchema,
            z
              .any()
              .meta({
                description: 'Sorts the list of results. The default is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            OrderKeySchema,
            z
              .any()
              .meta({
                description: 'The sort order for results. The default is <code>Descending</code>.',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            EndpointNameContainsSchema,
            z
              .any()
              .meta({
                description:
                  'A string in endpoint names. This filter returns only endpoints whose name contains the specified string.',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only endpoints that were created before the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only endpoints with a creation time greater than or equal to the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        LastModifiedTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  ' A filter that returns only endpoints that were modified before the specified timestamp. ',
              }),
          )
          .exactOptional(),
        LastModifiedTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  ' A filter that returns only endpoints that were modified after the specified timestamp. ',
              }),
          )
          .exactOptional(),
        StatusEquals: z
          .intersection(
            EndpointStatusSchema,
            z
              .any()
              .meta({
                description: ' A filter that returns only endpoints with the specified status.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListEndpointsOutputSchema),
  postXAmzTargetSageMakerListExperiments: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListExperiments',
      description:
        'Lists all the experiments in your account. The list can be filtered to show only experiments that were created in a specific time range. The list can be sorted by experiment name or creation time.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreatedAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only experiments created after the specified time.',
              }),
          )
          .exactOptional(),
        CreatedBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only experiments created before the specified time.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            SortExperimentsBySchema,
            z
              .any()
              .meta({
                description:
                  'The property used to sort results. The default value is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description: 'The sort order. The default value is <code>Descending</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListExperimentsResponseSchema),
  postXAmzTargetSageMakerListFeatureGroups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListFeatureGroups',
      description: 'List <code>FeatureGroup</code>s based on given filter and order.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        NameContains: z
          .intersection(
            FeatureGroupNameContainsSchema,
            z
              .any()
              .meta({
                description:
                  'A string that partially matches one or more <code>FeatureGroup</code>s names. Filters <code>FeatureGroup</code>s by name. ',
              }),
          )
          .exactOptional(),
        FeatureGroupStatusEquals: z
          .intersection(
            FeatureGroupStatusSchema,
            z
              .any()
              .meta({
                description:
                  'A <code>FeatureGroup</code> status. Filters by <code>FeatureGroup</code> status. ',
              }),
          )
          .exactOptional(),
        OfflineStoreStatusEquals: z
          .intersection(
            OfflineStoreStatusValueSchema,
            z
              .any()
              .meta({
                description:
                  'An <code>OfflineStore</code> status. Filters by <code>OfflineStore</code> status. ',
              }),
          )
          .exactOptional(),
        CreationTimeAfter: z
          .intersection(
            CreationTimeSchema,
            z
              .any()
              .meta({
                description:
                  'Use this parameter to search for <code>FeatureGroups</code>s created after a specific date and time.',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            CreationTimeSchema,
            z
              .any()
              .meta({
                description:
                  'Use this parameter to search for <code>FeatureGroups</code>s created before a specific date and time.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            FeatureGroupSortOrderSchema,
            z.any().meta({ description: 'The order in which feature groups are listed.' }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            FeatureGroupSortBySchema,
            z.any().meta({ description: 'The value on which the feature group list is sorted.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListFeatureGroupsResponseSchema),
  postXAmzTargetSageMakerListFlowDefinitions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListFlowDefinitions',
      description: 'Returns information about the flow definitions in your account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only flow definitions with a creation time greater than or equal to the specified timestamp.',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only flow definitions that were created before the specified timestamp.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  'An optional value that specifies whether you want the results sorted in <code>Ascending</code> or <code>Descending</code> order.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListFlowDefinitionsResponseSchema),
  postXAmzTargetSageMakerListHubContentVersions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListHubContentVersions',
      description:
        '<p>List hub content versions.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
      successDescription: 'Success',
    })
    .input(ListHubContentVersionsRequestSchema)
    .output(ListHubContentVersionsResponseSchema),
  postXAmzTargetSageMakerListHubContents: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListHubContents',
      description:
        '<p>List the contents of a hub.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
      successDescription: 'Success',
    })
    .input(ListHubContentsRequestSchema)
    .output(ListHubContentsResponseSchema),
  postXAmzTargetSageMakerListHubs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListHubs',
      description:
        '<p>List all existing hubs.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
      successDescription: 'Success',
    })
    .input(ListHubsRequestSchema)
    .output(ListHubsResponseSchema),
  postXAmzTargetSageMakerListHumanTaskUis: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListHumanTaskUis',
      description: 'Returns information about the human task user interfaces in your account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only human task user interfaces with a creation time greater than or equal to the specified timestamp.',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only human task user interfaces that were created before the specified timestamp.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  'An optional value that specifies whether you want the results sorted in <code>Ascending</code> or <code>Descending</code> order.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListHumanTaskUisResponseSchema),
  postXAmzTargetSageMakerListHyperParameterTuningJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListHyperParameterTuningJobs',
      description:
        'Gets a list of <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_HyperParameterTuningJobSummary.html">HyperParameterTuningJobSummary</a> objects that describe the hyperparameter tuning jobs launched in your account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SortBy: z
          .intersection(
            HyperParameterTuningJobSortByOptionsSchema,
            z
              .any()
              .meta({
                description: 'The field to sort results by. The default is <code>Name</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description: 'The sort order for results. The default is <code>Ascending</code>.',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            NameContainsSchema,
            z
              .any()
              .meta({
                description:
                  'A string in the tuning job name. This filter returns only tuning jobs whose name contains the specified string.',
              }),
          )
          .exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only tuning jobs that were created after the specified time.',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only tuning jobs that were created before the specified time.',
              }),
          )
          .exactOptional(),
        LastModifiedTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only tuning jobs that were modified after the specified time.',
              }),
          )
          .exactOptional(),
        LastModifiedTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only tuning jobs that were modified before the specified time.',
              }),
          )
          .exactOptional(),
        StatusEquals: z
          .intersection(
            HyperParameterTuningJobStatusSchema,
            z
              .any()
              .meta({
                description: 'A filter that returns only tuning jobs with the specified status.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListHyperParameterTuningJobsResponseSchema),
  postXAmzTargetSageMakerListImageVersions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListImageVersions',
      description:
        'Lists the versions of a specified image and their properties. The list can be filtered by creation time or modified time.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only versions created on or after the specified time.',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only versions created on or before the specified time.',
              }),
          )
          .exactOptional(),
        ImageName: z.intersection(
          ImageNameSchema,
          z.any().meta({ description: 'The name of the image to list the versions of.' }),
        ),
        LastModifiedTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only versions modified on or after the specified time.',
              }),
          )
          .exactOptional(),
        LastModifiedTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only versions modified on or before the specified time.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            ImageVersionSortBySchema,
            z
              .any()
              .meta({
                description:
                  'The property used to sort results. The default value is <code>CREATION_TIME</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            ImageVersionSortOrderSchema,
            z
              .any()
              .meta({
                description: 'The sort order. The default value is <code>DESCENDING</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListImageVersionsResponseSchema),
  postXAmzTargetSageMakerListImages: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListImages',
      description:
        'Lists the images in your account and their properties. The list can be filtered by creation time or modified time, and whether the image name contains a specified string.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only images created on or after the specified time.',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only images created on or before the specified time.',
              }),
          )
          .exactOptional(),
        LastModifiedTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only images modified on or after the specified time.',
              }),
          )
          .exactOptional(),
        LastModifiedTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only images modified on or before the specified time.',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            ImageNameContainsSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only images whose name contains the specified string.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            ImageSortBySchema,
            z
              .any()
              .meta({
                description:
                  'The property used to sort results. The default value is <code>CREATION_TIME</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            ImageSortOrderSchema,
            z
              .any()
              .meta({
                description: 'The sort order. The default value is <code>DESCENDING</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListImagesResponseSchema),
  postXAmzTargetSageMakerListInferenceExperiments: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListInferenceExperiments',
      description: 'Returns the list of all inference experiments.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        NameContains: z
          .intersection(
            NameContainsSchema,
            z
              .any()
              .meta({
                description: 'Selects inference experiments whose names contain this name.',
              }),
          )
          .exactOptional(),
        Type: z
          .intersection(
            InferenceExperimentTypeSchema,
            z
              .any()
              .meta({
                description:
                  ' Selects inference experiments of this type. For the possible types of inference experiments, see <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateInferenceExperiment.html">CreateInferenceExperiment</a>. ',
              }),
          )
          .exactOptional(),
        StatusEquals: z
          .intersection(
            InferenceExperimentStatusSchema,
            z
              .any()
              .meta({
                description:
                  ' Selects inference experiments which are in this status. For the possible statuses, see <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeInferenceExperiment.html">DescribeInferenceExperiment</a>. ',
              }),
          )
          .exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'Selects inference experiments which were created after this timestamp.',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'Selects inference experiments which were created before this timestamp.',
              }),
          )
          .exactOptional(),
        LastModifiedTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'Selects inference experiments which were last modified after this timestamp.',
              }),
          )
          .exactOptional(),
        LastModifiedTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'Selects inference experiments which were last modified before this timestamp.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            SortInferenceExperimentsBySchema,
            z
              .any()
              .meta({
                description: 'The column by which to sort the listed inference experiments.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z.any().meta({ description: 'The direction of sorting (ascending or descending).' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListInferenceExperimentsResponseSchema),
  postXAmzTargetSageMakerListInferenceRecommendationsJobSteps: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobSteps',
      description:
        '<p>Returns a list of the subtasks for an Inference Recommender job.</p> <p>The supported subtasks are benchmarks, which evaluate the performance of your model on different instance types.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        JobName: z.intersection(
          RecommendationJobNameSchema,
          z.any().meta({ description: 'The name for the Inference Recommender job.' }),
        ),
        Status: z
          .intersection(
            RecommendationJobStatusSchema,
            z
              .any()
              .meta({
                description:
                  'A filter to return benchmarks of a specified status. If this field is left empty, then all benchmarks are returned.',
              }),
          )
          .exactOptional(),
        StepType: z
          .intersection(
            RecommendationStepTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A filter to return details about the specified type of subtask.</p> <p> <code>BENCHMARK</code>: Evaluate the performance of your model on different instance types.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListInferenceRecommendationsJobStepsResponseSchema),
  postXAmzTargetSageMakerListInferenceRecommendationsJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobs',
      description: 'Lists recommendation jobs that satisfy various filters.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreationTimeAfter: z
          .intersection(
            CreationTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only jobs created after the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            CreationTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only jobs created before the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        LastModifiedTimeAfter: z
          .intersection(
            LastModifiedTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only jobs that were last modified after the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        LastModifiedTimeBefore: z
          .intersection(
            LastModifiedTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only jobs that were last modified before the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            NameContainsSchema,
            z
              .any()
              .meta({
                description:
                  'A string in the job name. This filter returns only recommendations whose name contains the specified string.',
              }),
          )
          .exactOptional(),
        StatusEquals: z
          .intersection(
            RecommendationJobStatusSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that retrieves only inference recommendations jobs with a specific status.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            ListInferenceRecommendationsJobsSortBySchema,
            z.any().meta({ description: 'The parameter by which to sort the results.' }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z.any().meta({ description: 'The sort order for the results.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListInferenceRecommendationsJobsResponseSchema),
  postXAmzTargetSageMakerListLabelingJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListLabelingJobs',
      description: 'Gets a list of labeling jobs.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only labeling jobs created after the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only labeling jobs created before the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        LastModifiedTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only labeling jobs modified after the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        LastModifiedTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only labeling jobs modified before the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            NameContainsSchema,
            z
              .any()
              .meta({
                description:
                  'A string in the labeling job name. This filter returns only labeling jobs whose name contains the specified string.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            SortBySchema,
            z
              .any()
              .meta({
                description:
                  'The field to sort results by. The default is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description: 'The sort order for results. The default is <code>Ascending</code>.',
              }),
          )
          .exactOptional(),
        StatusEquals: z
          .intersection(
            LabelingJobStatusSchema,
            z
              .any()
              .meta({
                description: 'A filter that retrieves only labeling jobs with a specific status.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListLabelingJobsResponseSchema),
  postXAmzTargetSageMakerListLabelingJobsForWorkteam: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListLabelingJobsForWorkteam',
      description: 'Gets a list of labeling jobs assigned to a specified work team.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        WorkteamArn: z.intersection(
          WorkteamArnSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the work team for which you want to see labeling jobs for.',
            }),
        ),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only labeling jobs created after the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only labeling jobs created before the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        JobReferenceCodeContains: z
          .intersection(
            JobReferenceCodeContainsSchema,
            z
              .any()
              .meta({
                description:
                  'A filter the limits jobs to only the ones whose job reference code contains the specified string.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            ListLabelingJobsForWorkteamSortByOptionsSchema,
            z
              .any()
              .meta({
                description:
                  'The field to sort results by. The default is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description: 'The sort order for results. The default is <code>Ascending</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListLabelingJobsForWorkteamResponseSchema),
  postXAmzTargetSageMakerListLineageGroups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListLineageGroups',
      description:
        'A list of lineage groups shared with your Amazon Web Services account. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/xaccount-lineage-tracking.html"> Cross-Account Lineage Tracking </a> in the <i>Amazon SageMaker Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreatedAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A timestamp to filter against lineage groups created after a certain point in time.',
              }),
          )
          .exactOptional(),
        CreatedBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A timestamp to filter against lineage groups created before a certain point in time.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            SortLineageGroupsBySchema,
            z
              .any()
              .meta({
                description:
                  'The parameter by which to sort the results. The default is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  'The sort order for the results. The default is <code>Ascending</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListLineageGroupsResponseSchema),
  postXAmzTargetSageMakerListModelBiasJobDefinitions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListModelBiasJobDefinitions',
      description: 'Lists model bias jobs definitions that satisfy various filters.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        EndpointName: z
          .intersection(
            EndpointNameSchema,
            z.any().meta({ description: 'Name of the endpoint to monitor for model bias.' }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            MonitoringJobDefinitionSortKeySchema,
            z
              .any()
              .meta({
                description:
                  'Whether to sort results by the <code>Name</code> or <code>CreationTime</code> field. The default is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  'Whether to sort the results in <code>Ascending</code> or <code>Descending</code> order. The default is <code>Descending</code>.',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            NameContainsSchema,
            z
              .any()
              .meta({
                description: 'Filter for model bias jobs whose name contains a specified string.',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only model bias jobs created before a specified time.',
              }),
          )
          .exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only model bias jobs created after a specified time.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListModelBiasJobDefinitionsResponseSchema),
  postXAmzTargetSageMakerListModelCardExportJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListModelCardExportJobs',
      description: 'List the export jobs for the Amazon SageMaker Model Card.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ModelCardName: z.intersection(
          EntityNameSchema,
          z
            .any()
            .meta({ description: 'List export jobs for the model card with the specified name.' }),
        ),
        ModelCardVersion: z
          .intersection(
            IntegerSchema,
            z
              .any()
              .meta({
                description: 'List export jobs for the model card with the specified version.',
              }),
          )
          .exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'Only list model card export jobs that were created after the time specified.',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'Only list model card export jobs that were created before the time specified.',
              }),
          )
          .exactOptional(),
        ModelCardExportJobNameContains: z
          .intersection(
            EntityNameSchema,
            z
              .any()
              .meta({
                description:
                  'Only list model card export jobs with names that contain the specified string.',
              }),
          )
          .exactOptional(),
        StatusEquals: z
          .intersection(
            ModelCardExportJobStatusSchema,
            z
              .any()
              .meta({ description: 'Only list model card export jobs with the specified status.' }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            ModelCardExportJobSortBySchema,
            z
              .any()
              .meta({
                description:
                  'Sort model card export jobs by either name or creation time. Sorts by creation time by default.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            ModelCardExportJobSortOrderSchema,
            z
              .any()
              .meta({
                description: 'Sort model card export jobs by ascending or descending order.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListModelCardExportJobsResponseSchema),
  postXAmzTargetSageMakerListModelCardVersions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListModelCardVersions',
      description: 'List existing versions of an Amazon SageMaker Model Card.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'Only list model card versions that were created after the time specified.',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'Only list model card versions that were created before the time specified.',
              }),
          )
          .exactOptional(),
        ModelCardName: z.intersection(
          EntityNameSchema,
          z
            .any()
            .meta({
              description: 'List model card versions for the model card with the specified name.',
            }),
        ),
        ModelCardStatus: z
          .intersection(
            ModelCardStatusSchema,
            z
              .any()
              .meta({
                description: 'Only list model card versions with the specified approval status.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            ModelCardVersionSortBySchema,
            z
              .any()
              .meta({
                description:
                  'Sort listed model card versions by version. Sorts by version by default.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            ModelCardSortOrderSchema,
            z
              .any()
              .meta({ description: 'Sort model card versions by ascending or descending order.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListModelCardVersionsResponseSchema),
  postXAmzTargetSageMakerListModelCards: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListModelCards',
      description: 'List existing model cards.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description: 'Only list model cards that were created after the time specified.',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description: 'Only list model cards that were created before the time specified.',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            EntityNameSchema,
            z
              .any()
              .meta({
                description: 'Only list model cards with names that contain the specified string.',
              }),
          )
          .exactOptional(),
        ModelCardStatus: z
          .intersection(
            ModelCardStatusSchema,
            z
              .any()
              .meta({ description: 'Only list model cards with the specified approval status.' }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            ModelCardSortBySchema,
            z
              .any()
              .meta({
                description:
                  'Sort model cards by either name or creation time. Sorts by creation time by default.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            ModelCardSortOrderSchema,
            z.any().meta({ description: 'Sort model cards by ascending or descending order.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListModelCardsResponseSchema),
  postXAmzTargetSageMakerListModelExplainabilityJobDefinitions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListModelExplainabilityJobDefinitions',
      description: 'Lists model explainability job definitions that satisfy various filters.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        EndpointName: z
          .intersection(
            EndpointNameSchema,
            z
              .any()
              .meta({ description: 'Name of the endpoint to monitor for model explainability.' }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            MonitoringJobDefinitionSortKeySchema,
            z
              .any()
              .meta({
                description:
                  'Whether to sort results by the <code>Name</code> or <code>CreationTime</code> field. The default is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  'Whether to sort the results in <code>Ascending</code> or <code>Descending</code> order. The default is <code>Descending</code>.',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            NameContainsSchema,
            z
              .any()
              .meta({
                description:
                  'Filter for model explainability jobs whose name contains a specified string.',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only model explainability jobs created before a specified time.',
              }),
          )
          .exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only model explainability jobs created after a specified time.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListModelExplainabilityJobDefinitionsResponseSchema),
  postXAmzTargetSageMakerListModelMetadata: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListModelMetadata',
      description:
        'Lists the domain, framework, task, and model name of standard machine learning models found in common model zoos.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SearchExpression: z
          .intersection(
            ModelMetadataSearchExpressionSchema,
            z
              .any()
              .meta({
                description:
                  "One or more filters that searches for the specified resource or resources in a search. All resource objects that satisfy the expression's condition are included in the search results. Specify the Framework, FrameworkVersion, Domain or Task to filter supported. Filter names and values are case-sensitive.",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListModelMetadataResponseSchema),
  postXAmzTargetSageMakerListModelPackageGroups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListModelPackageGroups',
      description: 'Gets a list of the model groups in your Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreationTimeAfter: z
          .intersection(
            CreationTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only model groups created after the specified time.',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            CreationTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only model groups created before the specified time.',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            NameContainsSchema,
            z
              .any()
              .meta({
                description:
                  'A string in the model group name. This filter returns only model groups whose name contains the specified string.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            ModelPackageGroupSortBySchema,
            z
              .any()
              .meta({
                description:
                  'The field to sort results by. The default is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description: 'The sort order for results. The default is <code>Ascending</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListModelPackageGroupsOutputSchema),
  postXAmzTargetSageMakerListModelPackages: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListModelPackages',
      description: 'Lists the model packages that have been created.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreationTimeAfter: z
          .intersection(
            CreationTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only model packages created after the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            CreationTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only model packages created before the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            NameContainsSchema,
            z
              .any()
              .meta({
                description:
                  'A string in the model package name. This filter returns only model packages whose name contains the specified string.',
              }),
          )
          .exactOptional(),
        ModelApprovalStatus: z
          .intersection(
            ModelApprovalStatusSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only the model packages with the specified approval status.',
              }),
          )
          .exactOptional(),
        ModelPackageGroupName: z
          .intersection(
            ArnOrNameSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only model versions that belong to the specified model group.',
              }),
          )
          .exactOptional(),
        ModelPackageType: z
          .intersection(
            ModelPackageTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A filter that returns only the model packages of the specified type. This can be one of the following values.</p> <ul> <li> <p> <code>UNVERSIONED</code> - List only unversioined models. This is the default value if no <code>ModelPackageType</code> is specified.</p> </li> <li> <p> <code>VERSIONED</code> - List only versioned models.</p> </li> <li> <p> <code>BOTH</code> - List both versioned and unversioned models.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            ModelPackageSortBySchema,
            z
              .any()
              .meta({
                description:
                  'The parameter by which to sort the results. The default is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  'The sort order for the results. The default is <code>Ascending</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListModelPackagesOutputSchema),
  postXAmzTargetSageMakerListModelQualityJobDefinitions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListModelQualityJobDefinitions',
      description: 'Gets a list of model quality monitoring job definitions in your account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        EndpointName: z
          .intersection(
            EndpointNameSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only model quality monitoring job definitions that are associated with the specified endpoint.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            MonitoringJobDefinitionSortKeySchema,
            z
              .any()
              .meta({
                description:
                  'The field to sort results by. The default is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description: 'The sort order for results. The default is <code>Descending</code>.',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            NameContainsSchema,
            z
              .any()
              .meta({
                description:
                  'A string in the transform job name. This filter returns only model quality monitoring job definitions whose name contains the specified string.',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only model quality monitoring job definitions created before the specified time.',
              }),
          )
          .exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only model quality monitoring job definitions created after the specified time.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListModelQualityJobDefinitionsResponseSchema),
  postXAmzTargetSageMakerListModels: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListModels',
      description: 'Lists models created with the <code>CreateModel</code> API.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SortBy: z
          .intersection(
            ModelSortKeySchema,
            z
              .any()
              .meta({
                description: 'Sorts the list of results. The default is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            OrderKeySchema,
            z
              .any()
              .meta({
                description: 'The sort order for results. The default is <code>Descending</code>.',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            ModelNameContainsSchema,
            z
              .any()
              .meta({
                description:
                  'A string in the model name. This filter returns only models whose name contains the specified string.',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only models created before the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only models with a creation time greater than or equal to the specified time (timestamp).',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListModelsOutputSchema),
  postXAmzTargetSageMakerListMonitoringAlertHistory: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListMonitoringAlertHistory',
      description: 'Gets a list of past alerts in a model monitoring schedule.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        MonitoringScheduleName: z
          .intersection(
            MonitoringScheduleNameSchema,
            z.any().meta({ description: 'The name of a monitoring schedule.' }),
          )
          .exactOptional(),
        MonitoringAlertName: z
          .intersection(
            MonitoringAlertNameSchema,
            z.any().meta({ description: 'The name of a monitoring alert.' }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            MonitoringAlertHistorySortKeySchema,
            z
              .any()
              .meta({
                description:
                  'The field used to sort results. The default is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  'The sort order, whether <code>Ascending</code> or <code>Descending</code>, of the alert history. The default is <code>Descending</code>.',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only alerts created on or before the specified time.',
              }),
          )
          .exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only alerts created on or after the specified time.',
              }),
          )
          .exactOptional(),
        StatusEquals: z
          .intersection(
            MonitoringAlertStatusSchema,
            z
              .any()
              .meta({ description: 'A filter that retrieves only alerts with a specific status.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListMonitoringAlertHistoryResponseSchema),
  postXAmzTargetSageMakerListMonitoringAlerts: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListMonitoringAlerts',
      description: 'Gets the alerts for a single monitoring schedule.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        MonitoringScheduleName: z.intersection(
          MonitoringScheduleNameSchema,
          z.any().meta({ description: 'The name of a monitoring schedule.' }),
        ),
      }),
    )
    .output(ListMonitoringAlertsResponseSchema),
  postXAmzTargetSageMakerListMonitoringExecutions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListMonitoringExecutions',
      description: 'Returns list of all monitoring job executions.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        MonitoringScheduleName: z
          .intersection(
            MonitoringScheduleNameSchema,
            z.any().meta({ description: 'Name of a specific schedule to fetch jobs for.' }),
          )
          .exactOptional(),
        EndpointName: z
          .intersection(
            EndpointNameSchema,
            z.any().meta({ description: 'Name of a specific endpoint to fetch jobs for.' }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            MonitoringExecutionSortKeySchema,
            z
              .any()
              .meta({
                description:
                  'Whether to sort results by <code>Status</code>, <code>CreationTime</code>, <code>ScheduledTime</code> field. The default is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  'Whether to sort the results in <code>Ascending</code> or <code>Descending</code> order. The default is <code>Descending</code>.',
              }),
          )
          .exactOptional(),
        ScheduledTimeBefore: z
          .intersection(
            TimestampSchema,
            z.any().meta({ description: 'Filter for jobs scheduled before a specified time.' }),
          )
          .exactOptional(),
        ScheduledTimeAfter: z
          .intersection(
            TimestampSchema,
            z.any().meta({ description: 'Filter for jobs scheduled after a specified time.' }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description: 'A filter that returns only jobs created before a specified time.',
              }),
          )
          .exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description: 'A filter that returns only jobs created after a specified time.',
              }),
          )
          .exactOptional(),
        LastModifiedTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description: 'A filter that returns only jobs modified after a specified time.',
              }),
          )
          .exactOptional(),
        LastModifiedTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description: 'A filter that returns only jobs modified before a specified time.',
              }),
          )
          .exactOptional(),
        StatusEquals: z
          .intersection(
            ExecutionStatusSchema,
            z
              .any()
              .meta({ description: 'A filter that retrieves only jobs with a specific status.' }),
          )
          .exactOptional(),
        MonitoringJobDefinitionName: z
          .intersection(
            MonitoringJobDefinitionNameSchema,
            z
              .any()
              .meta({
                description:
                  'Gets a list of the monitoring job runs of the specified monitoring job definitions.',
              }),
          )
          .exactOptional(),
        MonitoringTypeEquals: z
          .intersection(
            MonitoringTypeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only the monitoring job runs of the specified monitoring type.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListMonitoringExecutionsResponseSchema),
  postXAmzTargetSageMakerListMonitoringSchedules: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListMonitoringSchedules',
      description: 'Returns list of all monitoring schedules.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        EndpointName: z
          .intersection(
            EndpointNameSchema,
            z.any().meta({ description: 'Name of a specific endpoint to fetch schedules for.' }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            MonitoringScheduleSortKeySchema,
            z
              .any()
              .meta({
                description:
                  'Whether to sort results by <code>Status</code>, <code>CreationTime</code>, <code>ScheduledTime</code> field. The default is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  'Whether to sort the results in <code>Ascending</code> or <code>Descending</code> order. The default is <code>Descending</code>.',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            NameContainsSchema,
            z
              .any()
              .meta({
                description:
                  'Filter for monitoring schedules whose name contains a specified string.',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only monitoring schedules created before a specified time.',
              }),
          )
          .exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only monitoring schedules created after a specified time.',
              }),
          )
          .exactOptional(),
        LastModifiedTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only monitoring schedules modified before a specified time.',
              }),
          )
          .exactOptional(),
        LastModifiedTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only monitoring schedules modified after a specified time.',
              }),
          )
          .exactOptional(),
        StatusEquals: z
          .intersection(
            ScheduleStatusSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only monitoring schedules modified before a specified time.',
              }),
          )
          .exactOptional(),
        MonitoringJobDefinitionName: z
          .intersection(
            MonitoringJobDefinitionNameSchema,
            z
              .any()
              .meta({
                description:
                  'Gets a list of the monitoring schedules for the specified monitoring job definition.',
              }),
          )
          .exactOptional(),
        MonitoringTypeEquals: z
          .intersection(
            MonitoringTypeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only the monitoring schedules for the specified monitoring type.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListMonitoringSchedulesResponseSchema),
  postXAmzTargetSageMakerListNotebookInstanceLifecycleConfigs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListNotebookInstanceLifecycleConfigs',
      description:
        'Lists notebook instance lifestyle configurations created with the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateNotebookInstanceLifecycleConfig.html">CreateNotebookInstanceLifecycleConfig</a> API.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SortBy: z
          .intersection(
            NotebookInstanceLifecycleConfigSortKeySchema,
            z
              .any()
              .meta({
                description: 'Sorts the list of results. The default is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            NotebookInstanceLifecycleConfigSortOrderSchema,
            z.any().meta({ description: 'The sort order for results.' }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            NotebookInstanceLifecycleConfigNameContainsSchema,
            z
              .any()
              .meta({
                description:
                  'A string in the lifecycle configuration name. This filter returns only lifecycle configurations whose name contains the specified string.',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            CreationTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only lifecycle configurations that were created before the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        CreationTimeAfter: z
          .intersection(
            CreationTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only lifecycle configurations that were created after the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        LastModifiedTimeBefore: z
          .intersection(
            LastModifiedTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only lifecycle configurations that were modified before the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        LastModifiedTimeAfter: z
          .intersection(
            LastModifiedTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only lifecycle configurations that were modified after the specified time (timestamp).',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListNotebookInstanceLifecycleConfigsOutputSchema),
  postXAmzTargetSageMakerListNotebookInstances: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListNotebookInstances',
      description:
        "Returns a list of the SageMaker notebook instances in the requester's account in an Amazon Web Services Region. ",
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SortBy: z
          .intersection(
            NotebookInstanceSortKeySchema,
            z
              .any()
              .meta({
                description: 'The field to sort results by. The default is <code>Name</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            NotebookInstanceSortOrderSchema,
            z.any().meta({ description: 'The sort order for results. ' }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            NotebookInstanceNameContainsSchema,
            z
              .any()
              .meta({
                description:
                  "A string in the notebook instances' name. This filter returns only notebook instances whose name contains the specified string.",
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            CreationTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only notebook instances that were created before the specified time (timestamp). ',
              }),
          )
          .exactOptional(),
        CreationTimeAfter: z
          .intersection(
            CreationTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only notebook instances that were created after the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        LastModifiedTimeBefore: z
          .intersection(
            LastModifiedTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only notebook instances that were modified before the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        LastModifiedTimeAfter: z
          .intersection(
            LastModifiedTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only notebook instances that were modified after the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        StatusEquals: z
          .intersection(
            NotebookInstanceStatusSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only notebook instances with the specified status.',
              }),
          )
          .exactOptional(),
        NotebookInstanceLifecycleConfigNameContains: z
          .intersection(
            NotebookInstanceLifecycleConfigNameSchema,
            z
              .any()
              .meta({
                description:
                  'A string in the name of a notebook instances lifecycle configuration associated with this notebook instance. This filter returns only notebook instances associated with a lifecycle configuration with a name that contains the specified string.',
              }),
          )
          .exactOptional(),
        DefaultCodeRepositoryContains: z
          .intersection(
            CodeRepositoryContainsSchema,
            z
              .any()
              .meta({
                description:
                  'A string in the name or URL of a Git repository associated with this notebook instance. This filter returns only notebook instances associated with a git repository with a name that contains the specified string.',
              }),
          )
          .exactOptional(),
        AdditionalCodeRepositoryEquals: z
          .intersection(
            CodeRepositoryNameOrUrlSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only notebook instances with associated with the specified git repository.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListNotebookInstancesOutputSchema),
  postXAmzTargetSageMakerListPipelineExecutionSteps: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListPipelineExecutionSteps',
      description: 'Gets a list of <code>PipeLineExecutionStep</code> objects.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        PipelineExecutionArn: z
          .intersection(
            PipelineExecutionArnSchema,
            z
              .any()
              .meta({ description: 'The Amazon Resource Name (ARN) of the pipeline execution.' }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  'The field by which to sort results. The default is <code>CreatedTime</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListPipelineExecutionStepsResponseSchema),
  postXAmzTargetSageMakerListPipelineExecutions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListPipelineExecutions',
      description: 'Gets a list of the pipeline executions.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        PipelineName: z.intersection(
          PipelineNameOrArnSchema,
          z.any().meta({ description: 'The name of the pipeline.' }),
        ),
        CreatedAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns the pipeline executions that were created after a specified time.',
              }),
          )
          .exactOptional(),
        CreatedBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns the pipeline executions that were created before a specified time.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            SortPipelineExecutionsBySchema,
            z
              .any()
              .meta({
                description:
                  'The field by which to sort results. The default is <code>CreatedTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z.any().meta({ description: 'The sort order for results.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListPipelineExecutionsResponseSchema),
  postXAmzTargetSageMakerListPipelineParametersForExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListPipelineParametersForExecution',
      description: 'Gets a list of parameters for a pipeline execution.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        PipelineExecutionArn: z.intersection(
          PipelineExecutionArnSchema,
          z
            .any()
            .meta({ description: 'The Amazon Resource Name (ARN) of the pipeline execution.' }),
        ),
      }),
    )
    .output(ListPipelineParametersForExecutionResponseSchema),
  postXAmzTargetSageMakerListPipelines: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListPipelines',
      description: 'Gets a list of pipelines.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        PipelineNamePrefix: z
          .intersection(
            PipelineNameSchema,
            z.any().meta({ description: 'The prefix of the pipeline name.' }),
          )
          .exactOptional(),
        CreatedAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns the pipelines that were created after a specified time.',
              }),
          )
          .exactOptional(),
        CreatedBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns the pipelines that were created before a specified time.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            SortPipelinesBySchema,
            z
              .any()
              .meta({
                description:
                  'The field by which to sort results. The default is <code>CreatedTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z.any().meta({ description: 'The sort order for results.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListPipelinesResponseSchema),
  postXAmzTargetSageMakerListProcessingJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListProcessingJobs',
      description: 'Lists processing jobs that satisfy various filters.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only processing jobs created after the specified time.',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only processing jobs created after the specified time.',
              }),
          )
          .exactOptional(),
        LastModifiedTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only processing jobs modified after the specified time.',
              }),
          )
          .exactOptional(),
        LastModifiedTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only processing jobs modified before the specified time.',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'A string in the processing job name. This filter returns only processing jobs whose name contains the specified string.',
              }),
          )
          .exactOptional(),
        StatusEquals: z
          .intersection(
            ProcessingJobStatusSchema,
            z
              .any()
              .meta({
                description: 'A filter that retrieves only processing jobs with a specific status.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            SortBySchema,
            z
              .any()
              .meta({
                description:
                  'The field to sort results by. The default is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description: 'The sort order for results. The default is <code>Ascending</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListProcessingJobsResponseSchema),
  postXAmzTargetSageMakerListProjects: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListProjects',
      description: 'Gets a list of the projects in an Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns the projects that were created after a specified time.',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns the projects that were created before a specified time.',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            ProjectEntityNameSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns the projects whose name contains a specified string.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            ProjectSortBySchema,
            z
              .any()
              .meta({
                description:
                  'The field by which to sort results. The default is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            ProjectSortOrderSchema,
            z
              .any()
              .meta({
                description: 'The sort order for results. The default is <code>Ascending</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListProjectsOutputSchema),
  postXAmzTargetSageMakerListSpaces: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListSpaces',
      description: 'Lists spaces.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  'The sort order for the results. The default is <code>Ascending</code>.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            SpaceSortKeySchema,
            z
              .any()
              .meta({
                description:
                  'The parameter by which to sort the results. The default is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        DomainIdEquals: z
          .intersection(
            DomainIdSchema,
            z.any().meta({ description: 'A parameter to search for the Domain ID.' }),
          )
          .exactOptional(),
        SpaceNameContains: z
          .intersection(
            SpaceNameSchema,
            z.any().meta({ description: 'A parameter by which to filter the results.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListSpacesResponseSchema),
  postXAmzTargetSageMakerListStageDevices: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListStageDevices',
      description:
        'Lists devices allocated to the stage, containing detailed device information and deployment status.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        EdgeDeploymentPlanName: z.intersection(
          EntityNameSchema,
          z.any().meta({ description: 'The name of the edge deployment plan.' }),
        ),
        ExcludeDevicesDeployedInOtherStage: z
          .intersection(
            BooleanSchema,
            z.any().meta({ description: 'Toggle for excluding devices deployed in other stages.' }),
          )
          .exactOptional(),
        StageName: z.intersection(
          EntityNameSchema,
          z.any().meta({ description: 'The name of the stage in the deployment.' }),
        ),
      }),
    )
    .output(ListStageDevicesResponseSchema),
  postXAmzTargetSageMakerListStudioLifecycleConfigs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListStudioLifecycleConfigs',
      description: 'Lists the Studio Lifecycle Configurations in your Amazon Web Services Account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        NameContains: z
          .intersection(
            StudioLifecycleConfigNameSchema,
            z
              .any()
              .meta({
                description:
                  'A string in the Lifecycle Configuration name. This filter returns only Lifecycle Configurations whose name contains the specified string.',
              }),
          )
          .exactOptional(),
        AppTypeEquals: z
          .intersection(
            StudioLifecycleConfigAppTypeSchema,
            z
              .any()
              .meta({
                description:
                  'A parameter to search for the App Type to which the Lifecycle Configuration is attached.',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only Lifecycle Configurations created on or before the specified time.',
              }),
          )
          .exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only Lifecycle Configurations created on or after the specified time.',
              }),
          )
          .exactOptional(),
        ModifiedTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only Lifecycle Configurations modified before the specified time.',
              }),
          )
          .exactOptional(),
        ModifiedTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only Lifecycle Configurations modified after the specified time.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            StudioLifecycleConfigSortKeySchema,
            z
              .any()
              .meta({
                description:
                  'The property used to sort results. The default value is CreationTime.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z.any().meta({ description: 'The sort order. The default value is Descending.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListStudioLifecycleConfigsResponseSchema),
  postXAmzTargetSageMakerListSubscribedWorkteams: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListSubscribedWorkteams',
      description:
        'Gets a list of the work teams that you are subscribed to in the Amazon Web Services Marketplace. The list may be empty if no work team satisfies the filter specified in the <code>NameContains</code> parameter.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        NameContains: z
          .intersection(
            WorkteamNameSchema,
            z
              .any()
              .meta({
                description:
                  'A string in the work team name. This filter returns only work teams whose name contains the specified string.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListSubscribedWorkteamsResponseSchema),
  postXAmzTargetSageMakerListTags: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListTags',
      description: 'Returns the tags for the specified SageMaker resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ResourceArn: z.intersection(
          ResourceArnSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the resource whose tags you want to retrieve.',
            }),
        ),
      }),
    )
    .output(ListTagsOutputSchema),
  postXAmzTargetSageMakerListTrainingJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListTrainingJobs',
      description:
        '<p>Lists training jobs.</p> <note> <p>When <code>StatusEquals</code> and <code>MaxResults</code> are set at the same time, the <code>MaxResults</code> number of training jobs are first retrieved ignoring the <code>StatusEquals</code> parameter and then they are filtered by the <code>StatusEquals</code> parameter, which is returned as a response.</p> <p>For example, if <code>ListTrainingJobs</code> is invoked with the following parameters:</p> <p> <code>{ ... MaxResults: 100, StatusEquals: InProgress ... }</code> </p> <p>First, 100 trainings jobs with any status, including those other than <code>InProgress</code>, are selected (sorted according to the creation time, from the most current to the oldest). Next, those with a status of <code>InProgress</code> are returned.</p> <p>You can quickly test the API using the following Amazon Web Services CLI code.</p> <p> <code>aws sagemaker list-training-jobs --max-results 100 --status-equals InProgress</code> </p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only training jobs created after the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only training jobs created before the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        LastModifiedTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only training jobs modified after the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        LastModifiedTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only training jobs modified before the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            NameContainsSchema,
            z
              .any()
              .meta({
                description:
                  'A string in the training job name. This filter returns only training jobs whose name contains the specified string.',
              }),
          )
          .exactOptional(),
        StatusEquals: z
          .intersection(
            TrainingJobStatusSchema,
            z
              .any()
              .meta({
                description: 'A filter that retrieves only training jobs with a specific status.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            SortBySchema,
            z
              .any()
              .meta({
                description:
                  'The field to sort results by. The default is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description: 'The sort order for results. The default is <code>Ascending</code>.',
              }),
          )
          .exactOptional(),
        WarmPoolStatusEquals: z
          .intersection(
            WarmPoolResourceStatusSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that retrieves only training jobs with a specific warm pool status.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListTrainingJobsResponseSchema),
  postXAmzTargetSageMakerListTrainingJobsForHyperParameterTuningJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListTrainingJobsForHyperParameterTuningJob',
      description:
        'Gets a list of <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_TrainingJobSummary.html">TrainingJobSummary</a> objects that describe the training jobs that a hyperparameter tuning job launched.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        HyperParameterTuningJobName: z.intersection(
          HyperParameterTuningJobNameSchema,
          z
            .any()
            .meta({
              description: 'The name of the tuning job whose training jobs you want to list.',
            }),
        ),
        StatusEquals: z
          .intersection(
            TrainingJobStatusSchema,
            z
              .any()
              .meta({
                description: 'A filter that returns only training jobs with the specified status.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            TrainingJobSortByOptionsSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The field to sort results by. The default is <code>Name</code>.</p> <p>If the value of this field is <code>FinalObjectiveMetricValue</code>, any training jobs that did not return an objective metric are not listed.</p>',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description: 'The sort order for results. The default is <code>Ascending</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListTrainingJobsForHyperParameterTuningJobResponseSchema),
  postXAmzTargetSageMakerListTransformJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListTransformJobs',
      description: 'Lists transform jobs.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only transform jobs created after the specified time.',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only transform jobs created before the specified time.',
              }),
          )
          .exactOptional(),
        LastModifiedTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only transform jobs modified after the specified time.',
              }),
          )
          .exactOptional(),
        LastModifiedTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only transform jobs modified before the specified time.',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            NameContainsSchema,
            z
              .any()
              .meta({
                description:
                  'A string in the transform job name. This filter returns only transform jobs whose name contains the specified string.',
              }),
          )
          .exactOptional(),
        StatusEquals: z
          .intersection(
            TransformJobStatusSchema,
            z
              .any()
              .meta({
                description: 'A filter that retrieves only transform jobs with a specific status.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            SortBySchema,
            z
              .any()
              .meta({
                description:
                  'The field to sort results by. The default is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description: 'The sort order for results. The default is <code>Descending</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListTransformJobsResponseSchema),
  postXAmzTargetSageMakerListTrialComponents: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListTrialComponents',
      description:
        '<p>Lists the trial components in your account. You can sort the list by trial component name or creation time. You can filter the list to show only components that were created in a specific time range. You can also filter on one of the following:</p> <ul> <li> <p> <code>ExperimentName</code> </p> </li> <li> <p> <code>SourceArn</code> </p> </li> <li> <p> <code>TrialName</code> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ExperimentName: z
          .intersection(
            ExperimentEntityNameSchema,
            z
              .any()
              .meta({
                description:
                  "A filter that returns only components that are part of the specified experiment. If you specify <code>ExperimentName</code>, you can't filter by <code>SourceArn</code> or <code>TrialName</code>.",
              }),
          )
          .exactOptional(),
        TrialName: z
          .intersection(
            ExperimentEntityNameSchema,
            z
              .any()
              .meta({
                description:
                  "A filter that returns only components that are part of the specified trial. If you specify <code>TrialName</code>, you can't filter by <code>ExperimentName</code> or <code>SourceArn</code>.",
              }),
          )
          .exactOptional(),
        SourceArn: z
          .intersection(
            String256Schema,
            z
              .any()
              .meta({
                description:
                  "A filter that returns only components that have the specified source Amazon Resource Name (ARN). If you specify <code>SourceArn</code>, you can't filter by <code>ExperimentName</code> or <code>TrialName</code>.",
              }),
          )
          .exactOptional(),
        CreatedAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only components created after the specified time.',
              }),
          )
          .exactOptional(),
        CreatedBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only components created before the specified time.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            SortTrialComponentsBySchema,
            z
              .any()
              .meta({
                description:
                  'The property used to sort results. The default value is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description: 'The sort order. The default value is <code>Descending</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListTrialComponentsResponseSchema),
  postXAmzTargetSageMakerListTrials: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListTrials',
      description:
        'Lists the trials in your account. Specify an experiment name to limit the list to the trials that are part of that experiment. Specify a trial component name to limit the list to the trials that associated with that trial component. The list can be filtered to show only trials that were created in a specific time range. The list can be sorted by trial name or creation time.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ExperimentName: z
          .intersection(
            ExperimentEntityNameSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only trials that are part of the specified experiment.',
              }),
          )
          .exactOptional(),
        TrialComponentName: z
          .intersection(
            ExperimentEntityNameSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only trials that are associated with the specified trial component.',
              }),
          )
          .exactOptional(),
        CreatedAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description: 'A filter that returns only trials created after the specified time.',
              }),
          )
          .exactOptional(),
        CreatedBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description: 'A filter that returns only trials created before the specified time.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            SortTrialsBySchema,
            z
              .any()
              .meta({
                description:
                  'The property used to sort results. The default value is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description: 'The sort order. The default value is <code>Descending</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListTrialsResponseSchema),
  postXAmzTargetSageMakerListUserProfiles: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListUserProfiles',
      description: 'Lists user profiles.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({ description: 'The sort order for the results. The default is Ascending.' }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            UserProfileSortKeySchema,
            z
              .any()
              .meta({
                description:
                  'The parameter by which to sort the results. The default is CreationTime.',
              }),
          )
          .exactOptional(),
        DomainIdEquals: z
          .intersection(
            DomainIdSchema,
            z.any().meta({ description: 'A parameter by which to filter the results.' }),
          )
          .exactOptional(),
        UserProfileNameContains: z
          .intersection(
            UserProfileNameSchema,
            z.any().meta({ description: 'A parameter by which to filter the results.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListUserProfilesResponseSchema),
  postXAmzTargetSageMakerListWorkforces: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListWorkforces',
      description:
        'Use this operation to list all private and vendor workforces in an Amazon Web Services Region. Note that you can only have one private workforce per Amazon Web Services Region.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SortBy: z
          .intersection(
            ListWorkforcesSortByOptionsSchema,
            z
              .any()
              .meta({ description: 'Sort workforces using the workforce name or creation date.' }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z.any().meta({ description: 'Sort workforces in ascending or descending order.' }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            WorkforceNameSchema,
            z
              .any()
              .meta({
                description:
                  'A filter you can use to search for workforces using part of the workforce name.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListWorkforcesResponseSchema),
  postXAmzTargetSageMakerListWorkteams: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.ListWorkteams',
      description:
        'Gets a list of private work teams that you have defined in a region. The list may be empty if no work team satisfies the filter specified in the <code>NameContains</code> parameter.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SortBy: z
          .intersection(
            ListWorkteamsSortByOptionsSchema,
            z
              .any()
              .meta({
                description:
                  'The field to sort results by. The default is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description: 'The sort order for results. The default is <code>Ascending</code>.',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            WorkteamNameSchema,
            z
              .any()
              .meta({
                description:
                  "A string in the work team's name. This filter returns only work teams whose name contains the specified string.",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListWorkteamsResponseSchema),
  postXAmzTargetSageMakerPutModelPackageGroupPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.PutModelPackageGroupPolicy',
      description:
        'Adds a resouce policy to control access to a model group. For information about resoure policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_identity-vs-resource.html">Identity-based policies and resource-based policies</a> in the <i>Amazon Web Services Identity and Access Management User Guide.</i>.',
      successDescription: 'Success',
    })
    .input(PutModelPackageGroupPolicyInputSchema)
    .output(PutModelPackageGroupPolicyOutputSchema),
  postXAmzTargetSageMakerQueryLineage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.QueryLineage',
      description:
        'Use this action to inspect your lineage and discover relationships between entities. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/querying-lineage-entities.html"> Querying Lineage Entities</a> in the <i>Amazon SageMaker Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        StartArns: z
          .intersection(
            QueryLineageStartArnsSchema,
            z
              .any()
              .meta({
                description:
                  'A list of resource Amazon Resource Name (ARN) that represent the starting point for your lineage query.',
              }),
          )
          .exactOptional(),
        Direction: z
          .intersection(
            DirectionSchema,
            z
              .any()
              .meta({
                description:
                  'Associations between lineage entities have a direction. This parameter determines the direction from the StartArn(s) that the query traverses.',
              }),
          )
          .exactOptional(),
        IncludeEdges: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  ' Setting this value to <code>True</code> retrieves not only the entities of interest but also the <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/lineage-tracking-entities.html">Associations</a> and lineage entities on the path. Set to <code>False</code> to only return lineage entities that match your query.',
              }),
          )
          .exactOptional(),
        Filters: z
          .intersection(
            QueryFiltersSchema,
            z
              .any()
              .meta({
                description:
                  "<p>A set of filtering parameters that allow you to specify which entities should be returned.</p> <ul> <li> <p>Properties - Key-value pairs to match on the lineage entities' properties.</p> </li> <li> <p>LineageTypes - A set of lineage entity types to match on. For example: <code>TrialComponent</code>, <code>Artifact</code>, or <code>Context</code>.</p> </li> <li> <p>CreatedBefore - Filter entities created before this date.</p> </li> <li> <p>ModifiedBefore - Filter entities modified before this date.</p> </li> <li> <p>ModifiedAfter - Filter entities modified after this date.</p> </li> </ul>",
              }),
          )
          .exactOptional(),
        MaxDepth: z
          .intersection(
            QueryLineageMaxDepthSchema,
            z
              .any()
              .meta({
                description:
                  'The maximum depth in lineage relationships from the <code>StartArns</code> that are traversed. Depth is a measure of the number of <code>Associations</code> from the <code>StartArn</code> entity to the matched results.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(QueryLineageResponseSchema),
  postXAmzTargetSageMakerRegisterDevices: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.RegisterDevices',
      description: 'Register devices.',
      successDescription: 'Success',
    })
    .input(RegisterDevicesRequestSchema),
  postXAmzTargetSageMakerRenderUiTemplate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.RenderUiTemplate',
      description: "Renders the UI template so that you can preview the worker's experience. ",
      successDescription: 'Success',
    })
    .input(RenderUiTemplateRequestSchema)
    .output(RenderUiTemplateResponseSchema),
  postXAmzTargetSageMakerRetryPipelineExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.RetryPipelineExecution',
      description: 'Retry the execution of the pipeline.',
      successDescription: 'Success',
    })
    .input(RetryPipelineExecutionRequestSchema)
    .output(RetryPipelineExecutionResponseSchema),
  postXAmzTargetSageMakerSearch: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.Search',
      description:
        '<p>Finds SageMaker resources that match a search query. Matching resources are returned as a list of <code>SearchRecord</code> objects in the response. You can sort the search results by any resource property in a ascending or descending order.</p> <p>You can query against the following value types: numeric, text, Boolean, and timestamp.</p> <note> <p>The Search API may provide access to otherwise restricted data. See <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/api-permissions-reference.html">Amazon SageMaker API Permissions: Actions, Permissions, and Resources Reference</a> for more information.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Resource: z.intersection(
          ResourceTypeSchema,
          z.any().meta({ description: 'The name of the SageMaker resource to search for.' }),
        ),
        SearchExpression: z
          .intersection(
            SearchExpressionSchema,
            z
              .any()
              .meta({
                description:
                  'A Boolean conditional statement. Resources must satisfy this condition to be included in search results. You must provide at least one subexpression, filter, or nested filter. The maximum number of recursive <code>SubExpressions</code>, <code>NestedFilters</code>, and <code>Filters</code> that can be included in a <code>SearchExpression</code> object is 50.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            ResourcePropertyNameSchema,
            z
              .any()
              .meta({
                description:
                  'The name of the resource property used to sort the <code>SearchResults</code>. The default is <code>LastModifiedTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SearchSortOrderSchema,
            z
              .any()
              .meta({
                description:
                  'How <code>SearchResults</code> are ordered. Valid values are <code>Ascending</code> or <code>Descending</code>. The default is <code>Descending</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(SearchResponseSchema),
  postXAmzTargetSageMakerSendPipelineExecutionStepFailure: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.SendPipelineExecutionStepFailure',
      description:
        'Notifies the pipeline that the execution of a callback step failed, along with a message describing why. When a callback step is run, the pipeline generates a callback token and includes the token in a message sent to Amazon Simple Queue Service (Amazon SQS).',
      successDescription: 'Success',
    })
    .input(SendPipelineExecutionStepFailureRequestSchema)
    .output(SendPipelineExecutionStepFailureResponseSchema),
  postXAmzTargetSageMakerSendPipelineExecutionStepSuccess: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.SendPipelineExecutionStepSuccess',
      description:
        "Notifies the pipeline that the execution of a callback step succeeded and provides a list of the step's output parameters. When a callback step is run, the pipeline generates a callback token and includes the token in a message sent to Amazon Simple Queue Service (Amazon SQS).",
      successDescription: 'Success',
    })
    .input(SendPipelineExecutionStepSuccessRequestSchema)
    .output(SendPipelineExecutionStepSuccessResponseSchema),
  postXAmzTargetSageMakerStartEdgeDeploymentStage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.StartEdgeDeploymentStage',
      description: 'Starts a stage in an edge deployment plan.',
      successDescription: 'Success',
    })
    .input(StartEdgeDeploymentStageRequestSchema),
  postXAmzTargetSageMakerStartInferenceExperiment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.StartInferenceExperiment',
      description: 'Starts an inference experiment.',
      successDescription: 'Success',
    })
    .input(StartInferenceExperimentRequestSchema)
    .output(StartInferenceExperimentResponseSchema),
  postXAmzTargetSageMakerStartMonitoringSchedule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.StartMonitoringSchedule',
      description:
        '<p>Starts a previously stopped monitoring schedule.</p> <note> <p>By default, when you successfully create a new schedule, the status of a monitoring schedule is <code>scheduled</code>.</p> </note>',
      successDescription: 'Success',
    })
    .input(StartMonitoringScheduleRequestSchema),
  postXAmzTargetSageMakerStartNotebookInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.StartNotebookInstance',
      description:
        "Launches an ML compute instance with the latest version of the libraries and attaches your ML storage volume. After configuring the notebook instance, SageMaker sets the notebook instance status to <code>InService</code>. A notebook instance's status must be <code>InService</code> before you can connect to your Jupyter notebook. ",
      successDescription: 'Success',
    })
    .input(StartNotebookInstanceInputSchema),
  postXAmzTargetSageMakerStartPipelineExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.StartPipelineExecution',
      description: 'Starts a pipeline execution.',
      successDescription: 'Success',
    })
    .input(StartPipelineExecutionRequestSchema)
    .output(StartPipelineExecutionResponseSchema),
  postXAmzTargetSageMakerStopAutoMLJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.StopAutoMLJob',
      description: 'A method for forcing a running job to shut down.',
      successDescription: 'Success',
    })
    .input(StopAutoMLJobRequestSchema),
  postXAmzTargetSageMakerStopCompilationJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.StopCompilationJob',
      description:
        "<p>Stops a model compilation job.</p> <p> To stop a job, Amazon SageMaker sends the algorithm the SIGTERM signal. This gracefully shuts the job down. If the job hasn't stopped, it sends the SIGKILL signal.</p> <p>When it receives a <code>StopCompilationJob</code> request, Amazon SageMaker changes the <code>CompilationJobStatus</code> of the job to <code>Stopping</code>. After Amazon SageMaker stops the job, it sets the <code>CompilationJobStatus</code> to <code>Stopped</code>. </p>",
      successDescription: 'Success',
    })
    .input(StopCompilationJobRequestSchema),
  postXAmzTargetSageMakerStopEdgeDeploymentStage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.StopEdgeDeploymentStage',
      description: 'Stops a stage in an edge deployment plan.',
      successDescription: 'Success',
    })
    .input(StopEdgeDeploymentStageRequestSchema),
  postXAmzTargetSageMakerStopEdgePackagingJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.StopEdgePackagingJob',
      description: 'Request to stop an edge packaging job.',
      successDescription: 'Success',
    })
    .input(StopEdgePackagingJobRequestSchema),
  postXAmzTargetSageMakerStopHyperParameterTuningJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.StopHyperParameterTuningJob',
      description:
        '<p>Stops a running hyperparameter tuning job and all running training jobs that the tuning job launched.</p> <p>All model artifacts output from the training jobs are stored in Amazon Simple Storage Service (Amazon S3). All data that the training jobs write to Amazon CloudWatch Logs are still available in CloudWatch. After the tuning job moves to the <code>Stopped</code> state, it releases all reserved resources for the tuning job.</p>',
      successDescription: 'Success',
    })
    .input(StopHyperParameterTuningJobRequestSchema),
  postXAmzTargetSageMakerStopInferenceExperiment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.StopInferenceExperiment',
      description: 'Stops an inference experiment.',
      successDescription: 'Success',
    })
    .input(StopInferenceExperimentRequestSchema)
    .output(StopInferenceExperimentResponseSchema),
  postXAmzTargetSageMakerStopInferenceRecommendationsJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.StopInferenceRecommendationsJob',
      description: 'Stops an Inference Recommender job.',
      successDescription: 'Success',
    })
    .input(StopInferenceRecommendationsJobRequestSchema),
  postXAmzTargetSageMakerStopLabelingJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.StopLabelingJob',
      description:
        'Stops a running labeling job. A job that is stopped cannot be restarted. Any results obtained before the job is stopped are placed in the Amazon S3 output bucket.',
      successDescription: 'Success',
    })
    .input(StopLabelingJobRequestSchema),
  postXAmzTargetSageMakerStopMonitoringSchedule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.StopMonitoringSchedule',
      description: 'Stops a previously started monitoring schedule.',
      successDescription: 'Success',
    })
    .input(StopMonitoringScheduleRequestSchema),
  postXAmzTargetSageMakerStopNotebookInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.StopNotebookInstance',
      description:
        '<p>Terminates the ML compute instance. Before terminating the instance, SageMaker disconnects the ML storage volume from it. SageMaker preserves the ML storage volume. SageMaker stops charging you for the ML compute instance when you call <code>StopNotebookInstance</code>.</p> <p>To access data on the ML storage volume for a notebook instance that has been terminated, call the <code>StartNotebookInstance</code> API. <code>StartNotebookInstance</code> launches another ML compute instance, configures it, and attaches the preserved ML storage volume so you can continue your work. </p>',
      successDescription: 'Success',
    })
    .input(StopNotebookInstanceInputSchema),
  postXAmzTargetSageMakerStopPipelineExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.StopPipelineExecution',
      description:
        '<p>Stops a pipeline execution.</p> <p> <b>Callback Step</b> </p> <p>A pipeline execution won\'t stop while a callback step is running. When you call <code>StopPipelineExecution</code> on a pipeline execution with a running callback step, SageMaker Pipelines sends an additional Amazon SQS message to the specified SQS queue. The body of the SQS message contains a "Status" field which is set to "Stopping".</p> <p>You should add logic to your Amazon SQS message consumer to take any needed action (for example, resource cleanup) upon receipt of the message followed by a call to <code>SendPipelineExecutionStepSuccess</code> or <code>SendPipelineExecutionStepFailure</code>.</p> <p>Only when SageMaker Pipelines receives one of these calls will it stop the pipeline execution.</p> <p> <b>Lambda Step</b> </p> <p>A pipeline execution can\'t be stopped while a lambda step is running because the Lambda function invoked by the lambda step can\'t be stopped. If you attempt to stop the execution while the Lambda function is running, the pipeline waits for the Lambda function to finish or until the timeout is hit, whichever occurs first, and then stops. If the Lambda function finishes, the pipeline execution status is <code>Stopped</code>. If the timeout is hit the pipeline execution status is <code>Failed</code>.</p>',
      successDescription: 'Success',
    })
    .input(StopPipelineExecutionRequestSchema)
    .output(StopPipelineExecutionResponseSchema),
  postXAmzTargetSageMakerStopProcessingJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.StopProcessingJob',
      description: 'Stops a processing job.',
      successDescription: 'Success',
    })
    .input(StopProcessingJobRequestSchema),
  postXAmzTargetSageMakerStopTrainingJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.StopTrainingJob',
      description:
        '<p>Stops a training job. To stop a job, SageMaker sends the algorithm the <code>SIGTERM</code> signal, which delays job termination for 120 seconds. Algorithms might use this 120-second window to save the model artifacts, so the results of the training is not lost. </p> <p>When it receives a <code>StopTrainingJob</code> request, SageMaker changes the status of the job to <code>Stopping</code>. After SageMaker stops the job, it sets the status to <code>Stopped</code>.</p>',
      successDescription: 'Success',
    })
    .input(StopTrainingJobRequestSchema),
  postXAmzTargetSageMakerStopTransformJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.StopTransformJob',
      description:
        "<p>Stops a batch transform job.</p> <p>When Amazon SageMaker receives a <code>StopTransformJob</code> request, the status of the job changes to <code>Stopping</code>. After Amazon SageMaker stops the job, the status is set to <code>Stopped</code>. When you stop a batch transform job before it is completed, Amazon SageMaker doesn't store the job's output in Amazon S3.</p>",
      successDescription: 'Success',
    })
    .input(StopTransformJobRequestSchema),
  postXAmzTargetSageMakerUpdateAction: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.UpdateAction',
      description: 'Updates an action.',
      successDescription: 'Success',
    })
    .input(UpdateActionRequestSchema)
    .output(UpdateActionResponseSchema),
  postXAmzTargetSageMakerUpdateAppImageConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.UpdateAppImageConfig',
      description: 'Updates the properties of an AppImageConfig.',
      successDescription: 'Success',
    })
    .input(UpdateAppImageConfigRequestSchema)
    .output(UpdateAppImageConfigResponseSchema),
  postXAmzTargetSageMakerUpdateArtifact: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.UpdateArtifact',
      description: 'Updates an artifact.',
      successDescription: 'Success',
    })
    .input(UpdateArtifactRequestSchema)
    .output(UpdateArtifactResponseSchema),
  postXAmzTargetSageMakerUpdateCodeRepository: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.UpdateCodeRepository',
      description: 'Updates the specified Git repository with the specified values.',
      successDescription: 'Success',
    })
    .input(UpdateCodeRepositoryInputSchema)
    .output(UpdateCodeRepositoryOutputSchema),
  postXAmzTargetSageMakerUpdateContext: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.UpdateContext',
      description: 'Updates a context.',
      successDescription: 'Success',
    })
    .input(UpdateContextRequestSchema)
    .output(UpdateContextResponseSchema),
  postXAmzTargetSageMakerUpdateDeviceFleet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.UpdateDeviceFleet',
      description: 'Updates a fleet of devices.',
      successDescription: 'Success',
    })
    .input(UpdateDeviceFleetRequestSchema),
  postXAmzTargetSageMakerUpdateDevices: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.UpdateDevices',
      description: 'Updates one or more devices in a fleet.',
      successDescription: 'Success',
    })
    .input(UpdateDevicesRequestSchema),
  postXAmzTargetSageMakerUpdateDomain: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.UpdateDomain',
      description: 'Updates the default settings for new user profiles in the domain.',
      successDescription: 'Success',
    })
    .input(UpdateDomainRequestSchema)
    .output(UpdateDomainResponseSchema),
  postXAmzTargetSageMakerUpdateEndpoint: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.UpdateEndpoint',
      description:
        '<p>Deploys the new <code>EndpointConfig</code> specified in the request, switches to using newly created endpoint, and then deletes resources provisioned for the endpoint using the previous <code>EndpointConfig</code> (there is no availability loss). </p> <p>When SageMaker receives the request, it sets the endpoint status to <code>Updating</code>. After updating the endpoint, it sets the status to <code>InService</code>. To check the status of an endpoint, use the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeEndpoint.html">DescribeEndpoint</a> API. </p> <note> <p>You must not delete an <code>EndpointConfig</code> in use by an endpoint that is live or while the <code>UpdateEndpoint</code> or <code>CreateEndpoint</code> operations are being performed on the endpoint. To update an endpoint, you must create a new <code>EndpointConfig</code>.</p> <p>If you delete the <code>EndpointConfig</code> of an endpoint that is active or being created or updated you may lose visibility into the instance type the endpoint is using. The endpoint must be deleted in order to stop incurring charges.</p> </note>',
      successDescription: 'Success',
    })
    .input(UpdateEndpointInputSchema)
    .output(UpdateEndpointOutputSchema),
  postXAmzTargetSageMakerUpdateEndpointWeightsAndCapacities: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.UpdateEndpointWeightsAndCapacities',
      description:
        'Updates variant weight of one or more variants associated with an existing endpoint, or capacity of one variant associated with an existing endpoint. When it receives the request, SageMaker sets the endpoint status to <code>Updating</code>. After updating the endpoint, it sets the status to <code>InService</code>. To check the status of an endpoint, use the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeEndpoint.html">DescribeEndpoint</a> API. ',
      successDescription: 'Success',
    })
    .input(UpdateEndpointWeightsAndCapacitiesInputSchema)
    .output(UpdateEndpointWeightsAndCapacitiesOutputSchema),
  postXAmzTargetSageMakerUpdateExperiment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.UpdateExperiment',
      description:
        'Adds, updates, or removes the description of an experiment. Updates the display name of an experiment.',
      successDescription: 'Success',
    })
    .input(UpdateExperimentRequestSchema)
    .output(UpdateExperimentResponseSchema),
  postXAmzTargetSageMakerUpdateFeatureGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.UpdateFeatureGroup',
      description: 'Updates the feature group.',
      successDescription: 'Success',
    })
    .input(UpdateFeatureGroupRequestSchema)
    .output(UpdateFeatureGroupResponseSchema),
  postXAmzTargetSageMakerUpdateFeatureMetadata: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.UpdateFeatureMetadata',
      description: 'Updates the description and parameters of the feature group.',
      successDescription: 'Success',
    })
    .input(UpdateFeatureMetadataRequestSchema),
  postXAmzTargetSageMakerUpdateHub: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.UpdateHub',
      description:
        '<p>Update a hub.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
      successDescription: 'Success',
    })
    .input(UpdateHubRequestSchema)
    .output(UpdateHubResponseSchema),
  postXAmzTargetSageMakerUpdateImage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.UpdateImage',
      description:
        'Updates the properties of a SageMaker image. To change the image\'s tags, use the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_AddTags.html">AddTags</a> and <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DeleteTags.html">DeleteTags</a> APIs.',
      successDescription: 'Success',
    })
    .input(UpdateImageRequestSchema)
    .output(UpdateImageResponseSchema),
  postXAmzTargetSageMakerUpdateImageVersion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.UpdateImageVersion',
      description: 'Updates the properties of a SageMaker image version.',
      successDescription: 'Success',
    })
    .input(UpdateImageVersionRequestSchema)
    .output(UpdateImageVersionResponseSchema),
  postXAmzTargetSageMakerUpdateInferenceExperiment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.UpdateInferenceExperiment',
      description:
        ' Updates an inference experiment that you created. The status of the inference experiment has to be either <code>Created</code>, <code>Running</code>. For more information on the status of an inference experiment, see <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeInferenceExperiment.html">DescribeInferenceExperiment</a>. ',
      successDescription: 'Success',
    })
    .input(UpdateInferenceExperimentRequestSchema)
    .output(UpdateInferenceExperimentResponseSchema),
  postXAmzTargetSageMakerUpdateModelCard: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.UpdateModelCard',
      description:
        '<p>Update an Amazon SageMaker Model Card.</p> <important> <p>You cannot update both model card content and model card status in a single call.</p> </important>',
      successDescription: 'Success',
    })
    .input(UpdateModelCardRequestSchema)
    .output(UpdateModelCardResponseSchema),
  postXAmzTargetSageMakerUpdateModelPackage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.UpdateModelPackage',
      description: 'Updates a versioned model.',
      successDescription: 'Success',
    })
    .input(UpdateModelPackageInputSchema)
    .output(UpdateModelPackageOutputSchema),
  postXAmzTargetSageMakerUpdateMonitoringAlert: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.UpdateMonitoringAlert',
      description: 'Update the parameters of a model monitor alert.',
      successDescription: 'Success',
    })
    .input(UpdateMonitoringAlertRequestSchema)
    .output(UpdateMonitoringAlertResponseSchema),
  postXAmzTargetSageMakerUpdateMonitoringSchedule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.UpdateMonitoringSchedule',
      description: 'Updates a previously created schedule.',
      successDescription: 'Success',
    })
    .input(UpdateMonitoringScheduleRequestSchema)
    .output(UpdateMonitoringScheduleResponseSchema),
  postXAmzTargetSageMakerUpdateNotebookInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.UpdateNotebookInstance',
      description:
        'Updates a notebook instance. NotebookInstance updates include upgrading or downgrading the ML compute instance used for your notebook instance to accommodate changes in your workload requirements.',
      successDescription: 'Success',
    })
    .input(UpdateNotebookInstanceInputSchema)
    .output(UpdateNotebookInstanceOutputSchema),
  postXAmzTargetSageMakerUpdateNotebookInstanceLifecycleConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.UpdateNotebookInstanceLifecycleConfig',
      description:
        'Updates a notebook instance lifecycle configuration created with the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateNotebookInstanceLifecycleConfig.html">CreateNotebookInstanceLifecycleConfig</a> API.',
      successDescription: 'Success',
    })
    .input(UpdateNotebookInstanceLifecycleConfigInputSchema)
    .output(UpdateNotebookInstanceLifecycleConfigOutputSchema),
  postXAmzTargetSageMakerUpdatePipeline: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.UpdatePipeline',
      description: 'Updates a pipeline.',
      successDescription: 'Success',
    })
    .input(UpdatePipelineRequestSchema)
    .output(UpdatePipelineResponseSchema),
  postXAmzTargetSageMakerUpdatePipelineExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.UpdatePipelineExecution',
      description: 'Updates a pipeline execution.',
      successDescription: 'Success',
    })
    .input(UpdatePipelineExecutionRequestSchema)
    .output(UpdatePipelineExecutionResponseSchema),
  postXAmzTargetSageMakerUpdateProject: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.UpdateProject',
      description:
        '<p>Updates a machine learning (ML) project that is created from a template that sets up an ML pipeline from training to deploying an approved model.</p> <note> <p>You must not update a project that is in use. If you update the <code>ServiceCatalogProvisioningUpdateDetails</code> of a project that is active or being created, or updated, you may lose resources already created by the project.</p> </note>',
      successDescription: 'Success',
    })
    .input(UpdateProjectInputSchema)
    .output(UpdateProjectOutputSchema),
  postXAmzTargetSageMakerUpdateSpace: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.UpdateSpace',
      description: 'Updates the settings of a space.',
      successDescription: 'Success',
    })
    .input(UpdateSpaceRequestSchema)
    .output(UpdateSpaceResponseSchema),
  postXAmzTargetSageMakerUpdateTrainingJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.UpdateTrainingJob',
      description:
        'Update a model training job to request a new Debugger profiling configuration or to change warm pool retention length.',
      successDescription: 'Success',
    })
    .input(UpdateTrainingJobRequestSchema)
    .output(UpdateTrainingJobResponseSchema),
  postXAmzTargetSageMakerUpdateTrial: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.UpdateTrial',
      description: 'Updates the display name of a trial.',
      successDescription: 'Success',
    })
    .input(UpdateTrialRequestSchema)
    .output(UpdateTrialResponseSchema),
  postXAmzTargetSageMakerUpdateTrialComponent: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.UpdateTrialComponent',
      description: 'Updates one or more properties of a trial component.',
      successDescription: 'Success',
    })
    .input(UpdateTrialComponentRequestSchema)
    .output(UpdateTrialComponentResponseSchema),
  postXAmzTargetSageMakerUpdateUserProfile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.UpdateUserProfile',
      description: 'Updates a user profile.',
      successDescription: 'Success',
    })
    .input(UpdateUserProfileRequestSchema)
    .output(UpdateUserProfileResponseSchema),
  postXAmzTargetSageMakerUpdateWorkforce: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.UpdateWorkforce',
      description:
        '<p>Use this operation to update your workforce. You can use this operation to require that workers use specific IP addresses to work on tasks and to update your OpenID Connect (OIDC) Identity Provider (IdP) workforce configuration.</p> <p>The worker portal is now supported in VPC and public internet.</p> <p> Use <code>SourceIpConfig</code> to restrict worker access to tasks to a specific range of IP addresses. You specify allowed IP addresses by creating a list of up to ten <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Subnets.html">CIDRs</a>. By default, a workforce isn\'t restricted to specific IP addresses. If you specify a range of IP addresses, workers who attempt to access tasks using any IP address outside the specified range are denied and get a <code>Not Found</code> error message on the worker portal.</p> <p>To restrict access to all the workers in public internet, add the <code>SourceIpConfig</code> CIDR value as "10.0.0.0/16".</p> <important> <p>Amazon SageMaker does not support Source Ip restriction for worker portals in VPC.</p> </important> <p>Use <code>OidcConfig</code> to update the configuration of a workforce created using your own OIDC IdP. </p> <important> <p>You can only update your OIDC IdP configuration when there are no work teams associated with your workforce. You can delete work teams using the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DeleteWorkteam.html">DeleteWorkteam</a> operation.</p> </important> <p>After restricting access to a range of IP addresses or updating your OIDC IdP configuration with this operation, you can view details about your update workforce using the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeWorkforce.html">DescribeWorkforce</a> operation.</p> <important> <p>This operation only applies to private workforces.</p> </important>',
      successDescription: 'Success',
    })
    .input(UpdateWorkforceRequestSchema)
    .output(UpdateWorkforceResponseSchema),
  postXAmzTargetSageMakerUpdateWorkteam: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SageMaker.UpdateWorkteam',
      description: 'Updates an existing work team with new member definitions or description.',
      successDescription: 'Success',
    })
    .input(UpdateWorkteamRequestSchema)
    .output(UpdateWorkteamResponseSchema),
}

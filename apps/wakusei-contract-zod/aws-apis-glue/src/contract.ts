import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AuditContextSchema,
  BatchCreatePartitionRequestSchema,
  BatchCreatePartitionResponseSchema,
  BatchDeleteConnectionRequestSchema,
  BatchDeleteConnectionResponseSchema,
  BatchDeletePartitionRequestSchema,
  BatchDeletePartitionResponseSchema,
  BatchDeleteTableRequestSchema,
  BatchDeleteTableResponseSchema,
  BatchDeleteTableVersionRequestSchema,
  BatchDeleteTableVersionResponseSchema,
  BatchGetBlueprintsRequestSchema,
  BatchGetBlueprintsResponseSchema,
  BatchGetCrawlersRequestSchema,
  BatchGetCrawlersResponseSchema,
  BatchGetCustomEntityTypesRequestSchema,
  BatchGetCustomEntityTypesResponseSchema,
  BatchGetDataQualityResultRequestSchema,
  BatchGetDataQualityResultResponseSchema,
  BatchGetDevEndpointsRequestSchema,
  BatchGetDevEndpointsResponseSchema,
  BatchGetJobsRequestSchema,
  BatchGetJobsResponseSchema,
  BatchGetPartitionRequestSchema,
  BatchGetPartitionResponseSchema,
  BatchGetTriggersRequestSchema,
  BatchGetTriggersResponseSchema,
  BatchGetWorkflowsRequestSchema,
  BatchGetWorkflowsResponseSchema,
  BatchStopJobRunRequestSchema,
  BatchStopJobRunResponseSchema,
  BatchUpdatePartitionRequestSchema,
  BatchUpdatePartitionResponseSchema,
  BooleanNullableSchema,
  BooleanSchema,
  CancelDataQualityRuleRecommendationRunRequestSchema,
  CancelDataQualityRuleRecommendationRunResponseSchema,
  CancelDataQualityRulesetEvaluationRunRequestSchema,
  CancelDataQualityRulesetEvaluationRunResponseSchema,
  CancelMLTaskRunRequestSchema,
  CancelMLTaskRunResponseSchema,
  CancelStatementRequestSchema,
  CancelStatementResponseSchema,
  CatalogIdStringSchema,
  CheckSchemaVersionValidityInputSchema,
  CheckSchemaVersionValidityResponseSchema,
  CrawlerNameListSchema,
  CreateBlueprintRequestSchema,
  CreateBlueprintResponseSchema,
  CreateClassifierRequestSchema,
  CreateClassifierResponseSchema,
  CreateConnectionRequestSchema,
  CreateConnectionResponseSchema,
  CreateCrawlerRequestSchema,
  CreateCrawlerResponseSchema,
  CreateCustomEntityTypeRequestSchema,
  CreateCustomEntityTypeResponseSchema,
  CreateDataQualityRulesetRequestSchema,
  CreateDataQualityRulesetResponseSchema,
  CreateDatabaseRequestSchema,
  CreateDatabaseResponseSchema,
  CreateDevEndpointRequestSchema,
  CreateDevEndpointResponseSchema,
  CreateJobRequestSchema,
  CreateJobResponseSchema,
  CreateMLTransformRequestSchema,
  CreateMLTransformResponseSchema,
  CreatePartitionIndexRequestSchema,
  CreatePartitionIndexResponseSchema,
  CreatePartitionRequestSchema,
  CreatePartitionResponseSchema,
  CreateRegistryInputSchema,
  CreateRegistryResponseSchema,
  CreateSchemaInputSchema,
  CreateSchemaResponseSchema,
  CreateScriptRequestSchema,
  CreateScriptResponseSchema,
  CreateSecurityConfigurationRequestSchema,
  CreateSecurityConfigurationResponseSchema,
  CreateSessionRequestSchema,
  CreateSessionResponseSchema,
  CreateTableRequestSchema,
  CreateTableResponseSchema,
  CreateTriggerRequestSchema,
  CreateTriggerResponseSchema,
  CreateUserDefinedFunctionRequestSchema,
  CreateUserDefinedFunctionResponseSchema,
  CreateWorkflowRequestSchema,
  CreateWorkflowResponseSchema,
  DataQualityResultFilterCriteriaSchema,
  DataQualityRuleRecommendationRunFilterSchema,
  DataQualityRulesetEvaluationRunFilterSchema,
  DataQualityRulesetFilterCriteriaSchema,
  DeleteBlueprintRequestSchema,
  DeleteBlueprintResponseSchema,
  DeleteClassifierRequestSchema,
  DeleteClassifierResponseSchema,
  DeleteColumnStatisticsForPartitionRequestSchema,
  DeleteColumnStatisticsForPartitionResponseSchema,
  DeleteColumnStatisticsForTableRequestSchema,
  DeleteColumnStatisticsForTableResponseSchema,
  DeleteConnectionRequestSchema,
  DeleteConnectionResponseSchema,
  DeleteCrawlerRequestSchema,
  DeleteCrawlerResponseSchema,
  DeleteCustomEntityTypeRequestSchema,
  DeleteCustomEntityTypeResponseSchema,
  DeleteDataQualityRulesetRequestSchema,
  DeleteDataQualityRulesetResponseSchema,
  DeleteDatabaseRequestSchema,
  DeleteDatabaseResponseSchema,
  DeleteDevEndpointRequestSchema,
  DeleteDevEndpointResponseSchema,
  DeleteJobRequestSchema,
  DeleteJobResponseSchema,
  DeleteMLTransformRequestSchema,
  DeleteMLTransformResponseSchema,
  DeletePartitionIndexRequestSchema,
  DeletePartitionIndexResponseSchema,
  DeletePartitionRequestSchema,
  DeletePartitionResponseSchema,
  DeleteRegistryInputSchema,
  DeleteRegistryResponseSchema,
  DeleteResourcePolicyRequestSchema,
  DeleteResourcePolicyResponseSchema,
  DeleteSchemaInputSchema,
  DeleteSchemaResponseSchema,
  DeleteSchemaVersionsInputSchema,
  DeleteSchemaVersionsResponseSchema,
  DeleteSecurityConfigurationRequestSchema,
  DeleteSecurityConfigurationResponseSchema,
  DeleteSessionRequestSchema,
  DeleteSessionResponseSchema,
  DeleteTableRequestSchema,
  DeleteTableResponseSchema,
  DeleteTableVersionRequestSchema,
  DeleteTableVersionResponseSchema,
  DeleteTriggerRequestSchema,
  DeleteTriggerResponseSchema,
  DeleteUserDefinedFunctionRequestSchema,
  DeleteUserDefinedFunctionResponseSchema,
  DeleteWorkflowRequestSchema,
  DeleteWorkflowResponseSchema,
  FilterStringSchema,
  GetBlueprintRequestSchema,
  GetBlueprintResponseSchema,
  GetBlueprintRunRequestSchema,
  GetBlueprintRunResponseSchema,
  GetBlueprintRunsResponseSchema,
  GetCatalogImportStatusRequestSchema,
  GetCatalogImportStatusResponseSchema,
  GetClassifierRequestSchema,
  GetClassifierResponseSchema,
  GetClassifiersResponseSchema,
  GetColumnStatisticsForPartitionRequestSchema,
  GetColumnStatisticsForPartitionResponseSchema,
  GetColumnStatisticsForTableRequestSchema,
  GetColumnStatisticsForTableResponseSchema,
  GetConnectionRequestSchema,
  GetConnectionResponseSchema,
  GetConnectionsFilterSchema,
  GetConnectionsResponseSchema,
  GetCrawlerMetricsResponseSchema,
  GetCrawlerRequestSchema,
  GetCrawlerResponseSchema,
  GetCrawlersResponseSchema,
  GetCustomEntityTypeRequestSchema,
  GetCustomEntityTypeResponseSchema,
  GetDataCatalogEncryptionSettingsRequestSchema,
  GetDataCatalogEncryptionSettingsResponseSchema,
  GetDataQualityResultRequestSchema,
  GetDataQualityResultResponseSchema,
  GetDataQualityRuleRecommendationRunRequestSchema,
  GetDataQualityRuleRecommendationRunResponseSchema,
  GetDataQualityRulesetEvaluationRunRequestSchema,
  GetDataQualityRulesetEvaluationRunResponseSchema,
  GetDataQualityRulesetRequestSchema,
  GetDataQualityRulesetResponseSchema,
  GetDatabaseRequestSchema,
  GetDatabaseResponseSchema,
  GetDatabasesResponseSchema,
  GetDataflowGraphRequestSchema,
  GetDataflowGraphResponseSchema,
  GetDevEndpointRequestSchema,
  GetDevEndpointResponseSchema,
  GetDevEndpointsResponseSchema,
  GetJobBookmarkRequestSchema,
  GetJobBookmarkResponseSchema,
  GetJobRequestSchema,
  GetJobResponseSchema,
  GetJobRunRequestSchema,
  GetJobRunResponseSchema,
  GetJobRunsResponseSchema,
  GetJobsResponseSchema,
  GetMLTaskRunRequestSchema,
  GetMLTaskRunResponseSchema,
  GetMLTaskRunsResponseSchema,
  GetMLTransformRequestSchema,
  GetMLTransformResponseSchema,
  GetMLTransformsResponseSchema,
  GetMappingRequestSchema,
  GetMappingResponseSchema,
  GetPartitionIndexesResponseSchema,
  GetPartitionRequestSchema,
  GetPartitionResponseSchema,
  GetPartitionsResponseSchema,
  GetPlanRequestSchema,
  GetPlanResponseSchema,
  GetRegistryInputSchema,
  GetRegistryResponseSchema,
  GetResourcePoliciesResponseSchema,
  GetResourcePolicyRequestSchema,
  GetResourcePolicyResponseSchema,
  GetSchemaByDefinitionInputSchema,
  GetSchemaByDefinitionResponseSchema,
  GetSchemaInputSchema,
  GetSchemaResponseSchema,
  GetSchemaVersionInputSchema,
  GetSchemaVersionResponseSchema,
  GetSchemaVersionsDiffInputSchema,
  GetSchemaVersionsDiffResponseSchema,
  GetSecurityConfigurationRequestSchema,
  GetSecurityConfigurationResponseSchema,
  GetSecurityConfigurationsResponseSchema,
  GetSessionRequestSchema,
  GetSessionResponseSchema,
  GetStatementRequestSchema,
  GetStatementResponseSchema,
  GetTableRequestSchema,
  GetTableResponseSchema,
  GetTableVersionRequestSchema,
  GetTableVersionResponseSchema,
  GetTableVersionsResponseSchema,
  GetTablesResponseSchema,
  GetTagsRequestSchema,
  GetTagsResponseSchema,
  GetTriggerRequestSchema,
  GetTriggerResponseSchema,
  GetTriggersResponseSchema,
  GetUnfilteredPartitionMetadataRequestSchema,
  GetUnfilteredPartitionMetadataResponseSchema,
  GetUnfilteredPartitionsMetadataResponseSchema,
  GetUnfilteredTableMetadataRequestSchema,
  GetUnfilteredTableMetadataResponseSchema,
  GetUserDefinedFunctionRequestSchema,
  GetUserDefinedFunctionResponseSchema,
  GetUserDefinedFunctionsResponseSchema,
  GetWorkflowRequestSchema,
  GetWorkflowResponseSchema,
  GetWorkflowRunPropertiesRequestSchema,
  GetWorkflowRunPropertiesResponseSchema,
  GetWorkflowRunRequestSchema,
  GetWorkflowRunResponseSchema,
  GetWorkflowRunsResponseSchema,
  HashStringSchema,
  ImportCatalogToGlueRequestSchema,
  ImportCatalogToGlueResponseSchema,
  ListBlueprintsResponseSchema,
  ListCrawlersResponseSchema,
  ListCrawlsRequestSchema,
  ListCrawlsResponseSchema,
  ListCustomEntityTypesResponseSchema,
  ListDataQualityResultsResponseSchema,
  ListDataQualityRuleRecommendationRunsResponseSchema,
  ListDataQualityRulesetEvaluationRunsResponseSchema,
  ListDataQualityRulesetsResponseSchema,
  ListDevEndpointsResponseSchema,
  ListJobsResponseSchema,
  ListMLTransformsResponseSchema,
  ListRegistriesResponseSchema,
  ListSchemaVersionsResponseSchema,
  ListSchemasResponseSchema,
  ListSessionsResponseSchema,
  ListStatementsRequestSchema,
  ListStatementsResponseSchema,
  ListTriggersResponseSchema,
  ListWorkflowsResponseSchema,
  NameStringSchema,
  NullableBooleanSchema,
  OrchestrationNameStringSchema,
  PermissionTypeListSchema,
  PredicateStringSchema,
  PutDataCatalogEncryptionSettingsRequestSchema,
  PutDataCatalogEncryptionSettingsResponseSchema,
  PutResourcePolicyRequestSchema,
  PutResourcePolicyResponseSchema,
  PutSchemaVersionMetadataInputSchema,
  PutSchemaVersionMetadataResponseSchema,
  PutWorkflowRunPropertiesRequestSchema,
  PutWorkflowRunPropertiesResponseSchema,
  QuerySchemaVersionMetadataInputSchema,
  QuerySchemaVersionMetadataResponseSchema,
  RegisterSchemaVersionInputSchema,
  RegisterSchemaVersionResponseSchema,
  RegistryIdSchema,
  RemoveSchemaVersionMetadataInputSchema,
  RemoveSchemaVersionMetadataResponseSchema,
  ResetJobBookmarkRequestSchema,
  ResetJobBookmarkResponseSchema,
  ResourceShareTypeSchema,
  ResumeWorkflowRunRequestSchema,
  ResumeWorkflowRunResponseSchema,
  RunStatementRequestSchema,
  RunStatementResponseSchema,
  SchemaIdSchema,
  SearchPropertyPredicatesSchema,
  SearchTablesResponseSchema,
  SegmentSchema,
  SortCriteriaSchema,
  StartBlueprintRunRequestSchema,
  StartBlueprintRunResponseSchema,
  StartCrawlerRequestSchema,
  StartCrawlerResponseSchema,
  StartCrawlerScheduleRequestSchema,
  StartCrawlerScheduleResponseSchema,
  StartDataQualityRuleRecommendationRunRequestSchema,
  StartDataQualityRuleRecommendationRunResponseSchema,
  StartDataQualityRulesetEvaluationRunRequestSchema,
  StartDataQualityRulesetEvaluationRunResponseSchema,
  StartExportLabelsTaskRunRequestSchema,
  StartExportLabelsTaskRunResponseSchema,
  StartImportLabelsTaskRunRequestSchema,
  StartImportLabelsTaskRunResponseSchema,
  StartJobRunRequestSchema,
  StartJobRunResponseSchema,
  StartMLEvaluationTaskRunRequestSchema,
  StartMLEvaluationTaskRunResponseSchema,
  StartMLLabelingSetGenerationTaskRunRequestSchema,
  StartMLLabelingSetGenerationTaskRunResponseSchema,
  StartTriggerRequestSchema,
  StartTriggerResponseSchema,
  StartWorkflowRunRequestSchema,
  StartWorkflowRunResponseSchema,
  StopCrawlerRequestSchema,
  StopCrawlerResponseSchema,
  StopCrawlerScheduleRequestSchema,
  StopCrawlerScheduleResponseSchema,
  StopSessionRequestSchema,
  StopSessionResponseSchema,
  StopTriggerRequestSchema,
  StopTriggerResponseSchema,
  StopWorkflowRunRequestSchema,
  StopWorkflowRunResponseSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TagsMapSchema,
  TaskRunFilterCriteriaSchema,
  TaskRunSortCriteriaSchema,
  TimestampSchema,
  TransactionIdStringSchema,
  TransformFilterCriteriaSchema,
  TransformSortCriteriaSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  UpdateBlueprintRequestSchema,
  UpdateBlueprintResponseSchema,
  UpdateClassifierRequestSchema,
  UpdateClassifierResponseSchema,
  UpdateColumnStatisticsForPartitionRequestSchema,
  UpdateColumnStatisticsForPartitionResponseSchema,
  UpdateColumnStatisticsForTableRequestSchema,
  UpdateColumnStatisticsForTableResponseSchema,
  UpdateConnectionRequestSchema,
  UpdateConnectionResponseSchema,
  UpdateCrawlerRequestSchema,
  UpdateCrawlerResponseSchema,
  UpdateCrawlerScheduleRequestSchema,
  UpdateCrawlerScheduleResponseSchema,
  UpdateDataQualityRulesetRequestSchema,
  UpdateDataQualityRulesetResponseSchema,
  UpdateDatabaseRequestSchema,
  UpdateDatabaseResponseSchema,
  UpdateDevEndpointRequestSchema,
  UpdateDevEndpointResponseSchema,
  UpdateJobFromSourceControlRequestSchema,
  UpdateJobFromSourceControlResponseSchema,
  UpdateJobRequestSchema,
  UpdateJobResponseSchema,
  UpdateMLTransformRequestSchema,
  UpdateMLTransformResponseSchema,
  UpdatePartitionRequestSchema,
  UpdatePartitionResponseSchema,
  UpdateRegistryInputSchema,
  UpdateRegistryResponseSchema,
  UpdateSchemaInputSchema,
  UpdateSchemaResponseSchema,
  UpdateSourceControlFromJobRequestSchema,
  UpdateSourceControlFromJobResponseSchema,
  UpdateTableRequestSchema,
  UpdateTableResponseSchema,
  UpdateTriggerRequestSchema,
  UpdateTriggerResponseSchema,
  UpdateUserDefinedFunctionRequestSchema,
  UpdateUserDefinedFunctionResponseSchema,
  UpdateWorkflowRequestSchema,
  UpdateWorkflowResponseSchema,
  ValueStringSchema,
} from './components'

export const contract = {
  postXAmzTargetAWSGlueBatchCreatePartition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.BatchCreatePartition',
      description: 'Creates one or more partitions in a batch operation.',
      successDescription: 'Success',
    })
    .input(BatchCreatePartitionRequestSchema)
    .output(BatchCreatePartitionResponseSchema),
  postXAmzTargetAWSGlueBatchDeleteConnection: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.BatchDeleteConnection',
      description: 'Deletes a list of connection definitions from the Data Catalog.',
      successDescription: 'Success',
    })
    .input(BatchDeleteConnectionRequestSchema)
    .output(BatchDeleteConnectionResponseSchema),
  postXAmzTargetAWSGlueBatchDeletePartition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.BatchDeletePartition',
      description: 'Deletes one or more partitions in a batch operation.',
      successDescription: 'Success',
    })
    .input(BatchDeletePartitionRequestSchema)
    .output(BatchDeletePartitionResponseSchema),
  postXAmzTargetAWSGlueBatchDeleteTable: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.BatchDeleteTable',
      description:
        '<p>Deletes multiple tables at once.</p> <note> <p>After completing this operation, you no longer have access to the table versions and partitions that belong to the deleted table. Glue deletes these "orphaned" resources asynchronously in a timely manner, at the discretion of the service.</p> <p>To ensure the immediate deletion of all related resources, before calling <code>BatchDeleteTable</code>, use <code>DeleteTableVersion</code> or <code>BatchDeleteTableVersion</code>, and <code>DeletePartition</code> or <code>BatchDeletePartition</code>, to delete any resources that belong to the table.</p> </note>',
      successDescription: 'Success',
    })
    .input(BatchDeleteTableRequestSchema)
    .output(BatchDeleteTableResponseSchema),
  postXAmzTargetAWSGlueBatchDeleteTableVersion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.BatchDeleteTableVersion',
      description: 'Deletes a specified batch of versions of a table.',
      successDescription: 'Success',
    })
    .input(BatchDeleteTableVersionRequestSchema)
    .output(BatchDeleteTableVersionResponseSchema),
  postXAmzTargetAWSGlueBatchGetBlueprints: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.BatchGetBlueprints',
      description: 'Retrieves information about a list of blueprints.',
      successDescription: 'Success',
    })
    .input(BatchGetBlueprintsRequestSchema)
    .output(BatchGetBlueprintsResponseSchema),
  postXAmzTargetAWSGlueBatchGetCrawlers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.BatchGetCrawlers',
      description:
        'Returns a list of resource metadata for a given list of crawler names. After calling the <code>ListCrawlers</code> operation, you can call this operation to access the data to which you have been granted permissions. This operation supports all IAM permissions, including permission conditions that uses tags.',
      successDescription: 'Success',
    })
    .input(BatchGetCrawlersRequestSchema)
    .output(BatchGetCrawlersResponseSchema),
  postXAmzTargetAWSGlueBatchGetCustomEntityTypes: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.BatchGetCustomEntityTypes',
      description: 'Retrieves the details for the custom patterns specified by a list of names.',
      successDescription: 'Success',
    })
    .input(BatchGetCustomEntityTypesRequestSchema)
    .output(BatchGetCustomEntityTypesResponseSchema),
  postXAmzTargetAWSGlueBatchGetDataQualityResult: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.BatchGetDataQualityResult',
      description: 'Retrieves a list of data quality results for the specified result IDs.',
      successDescription: 'Success',
    })
    .input(BatchGetDataQualityResultRequestSchema)
    .output(BatchGetDataQualityResultResponseSchema),
  postXAmzTargetAWSGlueBatchGetDevEndpoints: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.BatchGetDevEndpoints',
      description:
        'Returns a list of resource metadata for a given list of development endpoint names. After calling the <code>ListDevEndpoints</code> operation, you can call this operation to access the data to which you have been granted permissions. This operation supports all IAM permissions, including permission conditions that uses tags.',
      successDescription: 'Success',
    })
    .input(BatchGetDevEndpointsRequestSchema)
    .output(BatchGetDevEndpointsResponseSchema),
  postXAmzTargetAWSGlueBatchGetJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.BatchGetJobs',
      description:
        'Returns a list of resource metadata for a given list of job names. After calling the <code>ListJobs</code> operation, you can call this operation to access the data to which you have been granted permissions. This operation supports all IAM permissions, including permission conditions that uses tags. ',
      successDescription: 'Success',
    })
    .input(BatchGetJobsRequestSchema)
    .output(BatchGetJobsResponseSchema),
  postXAmzTargetAWSGlueBatchGetPartition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.BatchGetPartition',
      description: 'Retrieves partitions in a batch request.',
      successDescription: 'Success',
    })
    .input(BatchGetPartitionRequestSchema)
    .output(BatchGetPartitionResponseSchema),
  postXAmzTargetAWSGlueBatchGetTriggers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.BatchGetTriggers',
      description:
        'Returns a list of resource metadata for a given list of trigger names. After calling the <code>ListTriggers</code> operation, you can call this operation to access the data to which you have been granted permissions. This operation supports all IAM permissions, including permission conditions that uses tags.',
      successDescription: 'Success',
    })
    .input(BatchGetTriggersRequestSchema)
    .output(BatchGetTriggersResponseSchema),
  postXAmzTargetAWSGlueBatchGetWorkflows: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.BatchGetWorkflows',
      description:
        'Returns a list of resource metadata for a given list of workflow names. After calling the <code>ListWorkflows</code> operation, you can call this operation to access the data to which you have been granted permissions. This operation supports all IAM permissions, including permission conditions that uses tags.',
      successDescription: 'Success',
    })
    .input(BatchGetWorkflowsRequestSchema)
    .output(BatchGetWorkflowsResponseSchema),
  postXAmzTargetAWSGlueBatchStopJobRun: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.BatchStopJobRun',
      description: 'Stops one or more job runs for a specified job definition.',
      successDescription: 'Success',
    })
    .input(BatchStopJobRunRequestSchema)
    .output(BatchStopJobRunResponseSchema),
  postXAmzTargetAWSGlueBatchUpdatePartition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.BatchUpdatePartition',
      description: 'Updates one or more partitions in a batch operation.',
      successDescription: 'Success',
    })
    .input(BatchUpdatePartitionRequestSchema)
    .output(BatchUpdatePartitionResponseSchema),
  postXAmzTargetAWSGlueCancelDataQualityRuleRecommendationRun: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.CancelDataQualityRuleRecommendationRun',
      description:
        'Cancels the specified recommendation run that was being used to generate rules.',
      successDescription: 'Success',
    })
    .input(CancelDataQualityRuleRecommendationRunRequestSchema)
    .output(CancelDataQualityRuleRecommendationRunResponseSchema),
  postXAmzTargetAWSGlueCancelDataQualityRulesetEvaluationRun: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.CancelDataQualityRulesetEvaluationRun',
      description: 'Cancels a run where a ruleset is being evaluated against a data source.',
      successDescription: 'Success',
    })
    .input(CancelDataQualityRulesetEvaluationRunRequestSchema)
    .output(CancelDataQualityRulesetEvaluationRunResponseSchema),
  postXAmzTargetAWSGlueCancelMLTaskRun: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.CancelMLTaskRun',
      description:
        "Cancels (stops) a task run. Machine learning task runs are asynchronous tasks that Glue runs on your behalf as part of various machine learning workflows. You can cancel a machine learning task run at any time by calling <code>CancelMLTaskRun</code> with a task run's parent transform's <code>TransformID</code> and the task run's <code>TaskRunId</code>. ",
      successDescription: 'Success',
    })
    .input(CancelMLTaskRunRequestSchema)
    .output(CancelMLTaskRunResponseSchema),
  postXAmzTargetAWSGlueCancelStatement: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.CancelStatement',
      description: 'Cancels the statement.',
      successDescription: 'Success',
    })
    .input(CancelStatementRequestSchema)
    .output(CancelStatementResponseSchema),
  postXAmzTargetAWSGlueCheckSchemaVersionValidity: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.CheckSchemaVersionValidity',
      description:
        'Validates the supplied schema. This call has no side effects, it simply validates using the supplied schema using <code>DataFormat</code> as the format. Since it does not take a schema set name, no compatibility checks are performed.',
      successDescription: 'Success',
    })
    .input(CheckSchemaVersionValidityInputSchema)
    .output(CheckSchemaVersionValidityResponseSchema),
  postXAmzTargetAWSGlueCreateBlueprint: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.CreateBlueprint',
      description: 'Registers a blueprint with Glue.',
      successDescription: 'Success',
    })
    .input(CreateBlueprintRequestSchema)
    .output(CreateBlueprintResponseSchema),
  postXAmzTargetAWSGlueCreateClassifier: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.CreateClassifier',
      description:
        "Creates a classifier in the user's account. This can be a <code>GrokClassifier</code>, an <code>XMLClassifier</code>, a <code>JsonClassifier</code>, or a <code>CsvClassifier</code>, depending on which field of the request is present.",
      successDescription: 'Success',
    })
    .input(CreateClassifierRequestSchema)
    .output(CreateClassifierResponseSchema),
  postXAmzTargetAWSGlueCreateConnection: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.CreateConnection',
      description: 'Creates a connection definition in the Data Catalog.',
      successDescription: 'Success',
    })
    .input(CreateConnectionRequestSchema)
    .output(CreateConnectionResponseSchema),
  postXAmzTargetAWSGlueCreateCrawler: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.CreateCrawler',
      description:
        'Creates a new crawler with specified targets, role, configuration, and optional schedule. At least one crawl target must be specified, in the <code>s3Targets</code> field, the <code>jdbcTargets</code> field, or the <code>DynamoDBTargets</code> field.',
      successDescription: 'Success',
    })
    .input(CreateCrawlerRequestSchema)
    .output(CreateCrawlerResponseSchema),
  postXAmzTargetAWSGlueCreateCustomEntityType: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.CreateCustomEntityType',
      description:
        '<p>Creates a custom pattern that is used to detect sensitive data across the columns and rows of your structured data.</p> <p>Each custom pattern you create specifies a regular expression and an optional list of context words. If no context words are passed only a regular expression is checked.</p>',
      successDescription: 'Success',
    })
    .input(CreateCustomEntityTypeRequestSchema)
    .output(CreateCustomEntityTypeResponseSchema),
  postXAmzTargetAWSGlueCreateDataQualityRuleset: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.CreateDataQualityRuleset',
      description:
        '<p>Creates a data quality ruleset with DQDL rules applied to a specified Glue table.</p> <p>You create the ruleset using the Data Quality Definition Language (DQDL). For more information, see the Glue developer guide.</p>',
      successDescription: 'Success',
    })
    .input(CreateDataQualityRulesetRequestSchema)
    .output(CreateDataQualityRulesetResponseSchema),
  postXAmzTargetAWSGlueCreateDatabase: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.CreateDatabase',
      description: 'Creates a new database in a Data Catalog.',
      successDescription: 'Success',
    })
    .input(CreateDatabaseRequestSchema)
    .output(CreateDatabaseResponseSchema),
  postXAmzTargetAWSGlueCreateDevEndpoint: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.CreateDevEndpoint',
      description: 'Creates a new development endpoint.',
      successDescription: 'Success',
    })
    .input(CreateDevEndpointRequestSchema)
    .output(CreateDevEndpointResponseSchema),
  postXAmzTargetAWSGlueCreateJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.CreateJob',
      description: 'Creates a new job definition.',
      successDescription: 'Success',
    })
    .input(CreateJobRequestSchema)
    .output(CreateJobResponseSchema),
  postXAmzTargetAWSGlueCreateMLTransform: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.CreateMLTransform',
      description:
        '<p>Creates an Glue machine learning transform. This operation creates the transform and all the necessary parameters to train it.</p> <p>Call this operation as the first step in the process of using a machine learning transform (such as the <code>FindMatches</code> transform) for deduplicating data. You can provide an optional <code>Description</code>, in addition to the parameters that you want to use for your algorithm.</p> <p>You must also specify certain parameters for the tasks that Glue runs on your behalf as part of learning from your data and creating a high-quality machine learning transform. These parameters include <code>Role</code>, and optionally, <code>AllocatedCapacity</code>, <code>Timeout</code>, and <code>MaxRetries</code>. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-jobs-job.html">Jobs</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateMLTransformRequestSchema)
    .output(CreateMLTransformResponseSchema),
  postXAmzTargetAWSGlueCreatePartition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.CreatePartition',
      description: 'Creates a new partition.',
      successDescription: 'Success',
    })
    .input(CreatePartitionRequestSchema)
    .output(CreatePartitionResponseSchema),
  postXAmzTargetAWSGlueCreatePartitionIndex: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.CreatePartitionIndex',
      description: 'Creates a specified partition index in an existing table.',
      successDescription: 'Success',
    })
    .input(CreatePartitionIndexRequestSchema)
    .output(CreatePartitionIndexResponseSchema),
  postXAmzTargetAWSGlueCreateRegistry: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.CreateRegistry',
      description: 'Creates a new registry which may be used to hold a collection of schemas.',
      successDescription: 'Success',
    })
    .input(CreateRegistryInputSchema)
    .output(CreateRegistryResponseSchema),
  postXAmzTargetAWSGlueCreateSchema: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.CreateSchema',
      description:
        '<p>Creates a new schema set and registers the schema definition. Returns an error if the schema set already exists without actually registering the version.</p> <p>When the schema set is created, a version checkpoint will be set to the first version. Compatibility mode "DISABLED" restricts any additional schema versions from being added after the first schema version. For all other compatibility modes, validation of compatibility settings will be applied only from the second version onwards when the <code>RegisterSchemaVersion</code> API is used.</p> <p>When this API is called without a <code>RegistryId</code>, this will create an entry for a "default-registry" in the registry database tables, if it is not already present.</p>',
      successDescription: 'Success',
    })
    .input(CreateSchemaInputSchema)
    .output(CreateSchemaResponseSchema),
  postXAmzTargetAWSGlueCreateScript: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.CreateScript',
      description: 'Transforms a directed acyclic graph (DAG) into code.',
      successDescription: 'Success',
    })
    .input(CreateScriptRequestSchema)
    .output(CreateScriptResponseSchema),
  postXAmzTargetAWSGlueCreateSecurityConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.CreateSecurityConfiguration',
      description:
        'Creates a new security configuration. A security configuration is a set of security properties that can be used by Glue. You can use a security configuration to encrypt data at rest. For information about using security configurations in Glue, see <a href="https://docs.aws.amazon.com/glue/latest/dg/encryption-security-configuration.html">Encrypting Data Written by Crawlers, Jobs, and Development Endpoints</a>.',
      successDescription: 'Success',
    })
    .input(CreateSecurityConfigurationRequestSchema)
    .output(CreateSecurityConfigurationResponseSchema),
  postXAmzTargetAWSGlueCreateSession: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.CreateSession',
      description: 'Creates a new session.',
      successDescription: 'Success',
    })
    .input(CreateSessionRequestSchema)
    .output(CreateSessionResponseSchema),
  postXAmzTargetAWSGlueCreateTable: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.CreateTable',
      description: 'Creates a new table definition in the Data Catalog.',
      successDescription: 'Success',
    })
    .input(CreateTableRequestSchema)
    .output(CreateTableResponseSchema),
  postXAmzTargetAWSGlueCreateTrigger: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.CreateTrigger',
      description: 'Creates a new trigger.',
      successDescription: 'Success',
    })
    .input(CreateTriggerRequestSchema)
    .output(CreateTriggerResponseSchema),
  postXAmzTargetAWSGlueCreateUserDefinedFunction: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.CreateUserDefinedFunction',
      description: 'Creates a new function definition in the Data Catalog.',
      successDescription: 'Success',
    })
    .input(CreateUserDefinedFunctionRequestSchema)
    .output(CreateUserDefinedFunctionResponseSchema),
  postXAmzTargetAWSGlueCreateWorkflow: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.CreateWorkflow',
      description: 'Creates a new workflow.',
      successDescription: 'Success',
    })
    .input(CreateWorkflowRequestSchema)
    .output(CreateWorkflowResponseSchema),
  postXAmzTargetAWSGlueDeleteBlueprint: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.DeleteBlueprint',
      description: 'Deletes an existing blueprint.',
      successDescription: 'Success',
    })
    .input(DeleteBlueprintRequestSchema)
    .output(DeleteBlueprintResponseSchema),
  postXAmzTargetAWSGlueDeleteClassifier: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.DeleteClassifier',
      description: 'Removes a classifier from the Data Catalog.',
      successDescription: 'Success',
    })
    .input(DeleteClassifierRequestSchema)
    .output(DeleteClassifierResponseSchema),
  postXAmzTargetAWSGlueDeleteColumnStatisticsForPartition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForPartition',
      description:
        '<p>Delete the partition column statistics of a column.</p> <p>The Identity and Access Management (IAM) permission required for this operation is <code>DeletePartition</code>.</p>',
      successDescription: 'Success',
    })
    .input(DeleteColumnStatisticsForPartitionRequestSchema)
    .output(DeleteColumnStatisticsForPartitionResponseSchema),
  postXAmzTargetAWSGlueDeleteColumnStatisticsForTable: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForTable',
      description:
        '<p>Retrieves table statistics of columns.</p> <p>The Identity and Access Management (IAM) permission required for this operation is <code>DeleteTable</code>.</p>',
      successDescription: 'Success',
    })
    .input(DeleteColumnStatisticsForTableRequestSchema)
    .output(DeleteColumnStatisticsForTableResponseSchema),
  postXAmzTargetAWSGlueDeleteConnection: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.DeleteConnection',
      description: 'Deletes a connection from the Data Catalog.',
      successDescription: 'Success',
    })
    .input(DeleteConnectionRequestSchema)
    .output(DeleteConnectionResponseSchema),
  postXAmzTargetAWSGlueDeleteCrawler: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.DeleteCrawler',
      description:
        'Removes a specified crawler from the Glue Data Catalog, unless the crawler state is <code>RUNNING</code>.',
      successDescription: 'Success',
    })
    .input(DeleteCrawlerRequestSchema)
    .output(DeleteCrawlerResponseSchema),
  postXAmzTargetAWSGlueDeleteCustomEntityType: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.DeleteCustomEntityType',
      description: 'Deletes a custom pattern by specifying its name.',
      successDescription: 'Success',
    })
    .input(DeleteCustomEntityTypeRequestSchema)
    .output(DeleteCustomEntityTypeResponseSchema),
  postXAmzTargetAWSGlueDeleteDataQualityRuleset: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.DeleteDataQualityRuleset',
      description: 'Deletes a data quality ruleset.',
      successDescription: 'Success',
    })
    .input(DeleteDataQualityRulesetRequestSchema)
    .output(DeleteDataQualityRulesetResponseSchema),
  postXAmzTargetAWSGlueDeleteDatabase: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.DeleteDatabase',
      description:
        '<p>Removes a specified database from a Data Catalog.</p> <note> <p>After completing this operation, you no longer have access to the tables (and all table versions and partitions that might belong to the tables) and the user-defined functions in the deleted database. Glue deletes these "orphaned" resources asynchronously in a timely manner, at the discretion of the service.</p> <p>To ensure the immediate deletion of all related resources, before calling <code>DeleteDatabase</code>, use <code>DeleteTableVersion</code> or <code>BatchDeleteTableVersion</code>, <code>DeletePartition</code> or <code>BatchDeletePartition</code>, <code>DeleteUserDefinedFunction</code>, and <code>DeleteTable</code> or <code>BatchDeleteTable</code>, to delete any resources that belong to the database.</p> </note>',
      successDescription: 'Success',
    })
    .input(DeleteDatabaseRequestSchema)
    .output(DeleteDatabaseResponseSchema),
  postXAmzTargetAWSGlueDeleteDevEndpoint: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.DeleteDevEndpoint',
      description: 'Deletes a specified development endpoint.',
      successDescription: 'Success',
    })
    .input(DeleteDevEndpointRequestSchema)
    .output(DeleteDevEndpointResponseSchema),
  postXAmzTargetAWSGlueDeleteJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.DeleteJob',
      description:
        'Deletes a specified job definition. If the job definition is not found, no exception is thrown.',
      successDescription: 'Success',
    })
    .input(DeleteJobRequestSchema)
    .output(DeleteJobResponseSchema),
  postXAmzTargetAWSGlueDeleteMLTransform: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.DeleteMLTransform',
      description:
        'Deletes an Glue machine learning transform. Machine learning transforms are a special type of transform that use machine learning to learn the details of the transformation to be performed by learning from examples provided by humans. These transformations are then saved by Glue. If you no longer need a transform, you can delete it by calling <code>DeleteMLTransforms</code>. However, any Glue jobs that still reference the deleted transform will no longer succeed.',
      successDescription: 'Success',
    })
    .input(DeleteMLTransformRequestSchema)
    .output(DeleteMLTransformResponseSchema),
  postXAmzTargetAWSGlueDeletePartition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.DeletePartition',
      description: 'Deletes a specified partition.',
      successDescription: 'Success',
    })
    .input(DeletePartitionRequestSchema)
    .output(DeletePartitionResponseSchema),
  postXAmzTargetAWSGlueDeletePartitionIndex: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.DeletePartitionIndex',
      description: 'Deletes a specified partition index from an existing table.',
      successDescription: 'Success',
    })
    .input(DeletePartitionIndexRequestSchema)
    .output(DeletePartitionIndexResponseSchema),
  postXAmzTargetAWSGlueDeleteRegistry: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.DeleteRegistry',
      description:
        'Delete the entire registry including schema and all of its versions. To get the status of the delete operation, you can call the <code>GetRegistry</code> API after the asynchronous call. Deleting a registry will deactivate all online operations for the registry such as the <code>UpdateRegistry</code>, <code>CreateSchema</code>, <code>UpdateSchema</code>, and <code>RegisterSchemaVersion</code> APIs. ',
      successDescription: 'Success',
    })
    .input(DeleteRegistryInputSchema)
    .output(DeleteRegistryResponseSchema),
  postXAmzTargetAWSGlueDeleteResourcePolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.DeleteResourcePolicy',
      description: 'Deletes a specified policy.',
      successDescription: 'Success',
    })
    .input(DeleteResourcePolicyRequestSchema)
    .output(DeleteResourcePolicyResponseSchema),
  postXAmzTargetAWSGlueDeleteSchema: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.DeleteSchema',
      description:
        'Deletes the entire schema set, including the schema set and all of its versions. To get the status of the delete operation, you can call <code>GetSchema</code> API after the asynchronous call. Deleting a registry will deactivate all online operations for the schema, such as the <code>GetSchemaByDefinition</code>, and <code>RegisterSchemaVersion</code> APIs.',
      successDescription: 'Success',
    })
    .input(DeleteSchemaInputSchema)
    .output(DeleteSchemaResponseSchema),
  postXAmzTargetAWSGlueDeleteSchemaVersions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.DeleteSchemaVersions',
      description:
        '<p>Remove versions from the specified schema. A version number or range may be supplied. If the compatibility mode forbids deleting of a version that is necessary, such as BACKWARDS_FULL, an error is returned. Calling the <code>GetSchemaVersions</code> API after this call will list the status of the deleted versions.</p> <p>When the range of version numbers contain check pointed version, the API will return a 409 conflict and will not proceed with the deletion. You have to remove the checkpoint first using the <code>DeleteSchemaCheckpoint</code> API before using this API.</p> <p>You cannot use the <code>DeleteSchemaVersions</code> API to delete the first schema version in the schema set. The first schema version can only be deleted by the <code>DeleteSchema</code> API. This operation will also delete the attached <code>SchemaVersionMetadata</code> under the schema versions. Hard deletes will be enforced on the database.</p> <p>If the compatibility mode forbids deleting of a version that is necessary, such as BACKWARDS_FULL, an error is returned.</p>',
      successDescription: 'Success',
    })
    .input(DeleteSchemaVersionsInputSchema)
    .output(DeleteSchemaVersionsResponseSchema),
  postXAmzTargetAWSGlueDeleteSecurityConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.DeleteSecurityConfiguration',
      description: 'Deletes a specified security configuration.',
      successDescription: 'Success',
    })
    .input(DeleteSecurityConfigurationRequestSchema)
    .output(DeleteSecurityConfigurationResponseSchema),
  postXAmzTargetAWSGlueDeleteSession: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.DeleteSession',
      description: 'Deletes the session.',
      successDescription: 'Success',
    })
    .input(DeleteSessionRequestSchema)
    .output(DeleteSessionResponseSchema),
  postXAmzTargetAWSGlueDeleteTable: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.DeleteTable',
      description:
        '<p>Removes a table definition from the Data Catalog.</p> <note> <p>After completing this operation, you no longer have access to the table versions and partitions that belong to the deleted table. Glue deletes these "orphaned" resources asynchronously in a timely manner, at the discretion of the service.</p> <p>To ensure the immediate deletion of all related resources, before calling <code>DeleteTable</code>, use <code>DeleteTableVersion</code> or <code>BatchDeleteTableVersion</code>, and <code>DeletePartition</code> or <code>BatchDeletePartition</code>, to delete any resources that belong to the table.</p> </note>',
      successDescription: 'Success',
    })
    .input(DeleteTableRequestSchema)
    .output(DeleteTableResponseSchema),
  postXAmzTargetAWSGlueDeleteTableVersion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.DeleteTableVersion',
      description: 'Deletes a specified version of a table.',
      successDescription: 'Success',
    })
    .input(DeleteTableVersionRequestSchema)
    .output(DeleteTableVersionResponseSchema),
  postXAmzTargetAWSGlueDeleteTrigger: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.DeleteTrigger',
      description:
        'Deletes a specified trigger. If the trigger is not found, no exception is thrown.',
      successDescription: 'Success',
    })
    .input(DeleteTriggerRequestSchema)
    .output(DeleteTriggerResponseSchema),
  postXAmzTargetAWSGlueDeleteUserDefinedFunction: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.DeleteUserDefinedFunction',
      description: 'Deletes an existing function definition from the Data Catalog.',
      successDescription: 'Success',
    })
    .input(DeleteUserDefinedFunctionRequestSchema)
    .output(DeleteUserDefinedFunctionResponseSchema),
  postXAmzTargetAWSGlueDeleteWorkflow: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.DeleteWorkflow',
      description: 'Deletes a workflow.',
      successDescription: 'Success',
    })
    .input(DeleteWorkflowRequestSchema)
    .output(DeleteWorkflowResponseSchema),
  postXAmzTargetAWSGlueGetBlueprint: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetBlueprint',
      description: 'Retrieves the details of a blueprint.',
      successDescription: 'Success',
    })
    .input(GetBlueprintRequestSchema)
    .output(GetBlueprintResponseSchema),
  postXAmzTargetAWSGlueGetBlueprintRun: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetBlueprintRun',
      description: 'Retrieves the details of a blueprint run.',
      successDescription: 'Success',
    })
    .input(GetBlueprintRunRequestSchema)
    .output(GetBlueprintRunResponseSchema),
  postXAmzTargetAWSGlueGetBlueprintRuns: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetBlueprintRuns',
      description: 'Retrieves the details of blueprint runs for a specified blueprint.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        BlueprintName: z.intersection(
          NameStringSchema,
          z.any().meta({ description: 'The name of the blueprint.' }),
        ),
      }),
    )
    .output(GetBlueprintRunsResponseSchema),
  postXAmzTargetAWSGlueGetCatalogImportStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetCatalogImportStatus',
      description: 'Retrieves the status of a migration operation.',
      successDescription: 'Success',
    })
    .input(GetCatalogImportStatusRequestSchema)
    .output(GetCatalogImportStatusResponseSchema),
  postXAmzTargetAWSGlueGetClassifier: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetClassifier',
      description: 'Retrieve a classifier by name.',
      successDescription: 'Success',
    })
    .input(GetClassifierRequestSchema)
    .output(GetClassifierResponseSchema),
  postXAmzTargetAWSGlueGetClassifiers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetClassifiers',
      description: 'Lists all classifier objects in the Data Catalog.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(GetClassifiersResponseSchema),
  postXAmzTargetAWSGlueGetColumnStatisticsForPartition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetColumnStatisticsForPartition',
      description:
        '<p>Retrieves partition statistics of columns.</p> <p>The Identity and Access Management (IAM) permission required for this operation is <code>GetPartition</code>.</p>',
      successDescription: 'Success',
    })
    .input(GetColumnStatisticsForPartitionRequestSchema)
    .output(GetColumnStatisticsForPartitionResponseSchema),
  postXAmzTargetAWSGlueGetColumnStatisticsForTable: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetColumnStatisticsForTable',
      description:
        '<p>Retrieves table statistics of columns.</p> <p>The Identity and Access Management (IAM) permission required for this operation is <code>GetTable</code>.</p>',
      successDescription: 'Success',
    })
    .input(GetColumnStatisticsForTableRequestSchema)
    .output(GetColumnStatisticsForTableResponseSchema),
  postXAmzTargetAWSGlueGetConnection: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetConnection',
      description: 'Retrieves a connection definition from the Data Catalog.',
      successDescription: 'Success',
    })
    .input(GetConnectionRequestSchema)
    .output(GetConnectionResponseSchema),
  postXAmzTargetAWSGlueGetConnections: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetConnections',
      description: 'Retrieves a list of connection definitions from the Data Catalog.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CatalogId: z
          .intersection(
            CatalogIdStringSchema,
            z
              .any()
              .meta({
                description:
                  'The ID of the Data Catalog in which the connections reside. If none is provided, the Amazon Web Services account ID is used by default.',
              }),
          )
          .exactOptional(),
        Filter: z
          .intersection(
            GetConnectionsFilterSchema,
            z.any().meta({ description: 'A filter that controls which connections are returned.' }),
          )
          .exactOptional(),
        HidePassword: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Allows you to retrieve the connection metadata without returning the password. For instance, the Glue console uses this flag to retrieve the connection, and does not display the password. Set this parameter when the caller might not have permission to use the KMS key to decrypt the password, but it does have permission to access the rest of the connection properties.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetConnectionsResponseSchema),
  postXAmzTargetAWSGlueGetCrawler: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetCrawler',
      description: 'Retrieves metadata for a specified crawler.',
      successDescription: 'Success',
    })
    .input(GetCrawlerRequestSchema)
    .output(GetCrawlerResponseSchema),
  postXAmzTargetAWSGlueGetCrawlerMetrics: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetCrawlerMetrics',
      description: 'Retrieves metrics about specified crawlers.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CrawlerNameList: z
          .intersection(
            CrawlerNameListSchema,
            z
              .any()
              .meta({
                description: 'A list of the names of crawlers about which to retrieve metrics.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetCrawlerMetricsResponseSchema),
  postXAmzTargetAWSGlueGetCrawlers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetCrawlers',
      description: 'Retrieves metadata for all crawlers defined in the customer account.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(GetCrawlersResponseSchema),
  postXAmzTargetAWSGlueGetCustomEntityType: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetCustomEntityType',
      description: 'Retrieves the details of a custom pattern by specifying its name.',
      successDescription: 'Success',
    })
    .input(GetCustomEntityTypeRequestSchema)
    .output(GetCustomEntityTypeResponseSchema),
  postXAmzTargetAWSGlueGetDataCatalogEncryptionSettings: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetDataCatalogEncryptionSettings',
      description: 'Retrieves the security configuration for a specified catalog.',
      successDescription: 'Success',
    })
    .input(GetDataCatalogEncryptionSettingsRequestSchema)
    .output(GetDataCatalogEncryptionSettingsResponseSchema),
  postXAmzTargetAWSGlueGetDataQualityResult: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetDataQualityResult',
      description: 'Retrieves the result of a data quality rule evaluation.',
      successDescription: 'Success',
    })
    .input(GetDataQualityResultRequestSchema)
    .output(GetDataQualityResultResponseSchema),
  postXAmzTargetAWSGlueGetDataQualityRuleRecommendationRun: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetDataQualityRuleRecommendationRun',
      description: 'Gets the specified recommendation run that was used to generate rules.',
      successDescription: 'Success',
    })
    .input(GetDataQualityRuleRecommendationRunRequestSchema)
    .output(GetDataQualityRuleRecommendationRunResponseSchema),
  postXAmzTargetAWSGlueGetDataQualityRuleset: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetDataQualityRuleset',
      description: 'Returns an existing ruleset by identifier or name.',
      successDescription: 'Success',
    })
    .input(GetDataQualityRulesetRequestSchema)
    .output(GetDataQualityRulesetResponseSchema),
  postXAmzTargetAWSGlueGetDataQualityRulesetEvaluationRun: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetDataQualityRulesetEvaluationRun',
      description: 'Retrieves a specific run where a ruleset is evaluated against a data source.',
      successDescription: 'Success',
    })
    .input(GetDataQualityRulesetEvaluationRunRequestSchema)
    .output(GetDataQualityRulesetEvaluationRunResponseSchema),
  postXAmzTargetAWSGlueGetDatabase: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetDatabase',
      description: 'Retrieves the definition of a specified database.',
      successDescription: 'Success',
    })
    .input(GetDatabaseRequestSchema)
    .output(GetDatabaseResponseSchema),
  postXAmzTargetAWSGlueGetDatabases: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetDatabases',
      description: 'Retrieves all databases defined in a given Data Catalog.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CatalogId: z
          .intersection(
            CatalogIdStringSchema,
            z
              .any()
              .meta({
                description:
                  'The ID of the Data Catalog from which to retrieve <code>Databases</code>. If none is provided, the Amazon Web Services account ID is used by default.',
              }),
          )
          .exactOptional(),
        ResourceShareType: z
          .intersection(
            ResourceShareTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Allows you to specify that you want to list the databases shared with your account. The allowable values are <code>FEDERATED</code>, <code>FOREIGN</code> or <code>ALL</code>. </p> <ul> <li> <p>If set to <code>FEDERATED</code>, will list the federated databases (referencing an external entity) shared with your account.</p> </li> <li> <p>If set to <code>FOREIGN</code>, will list the databases shared with your account. </p> </li> <li> <p>If set to <code>ALL</code>, will list the databases shared with your account, as well as the databases in yor local account. </p> </li> </ul>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetDatabasesResponseSchema),
  postXAmzTargetAWSGlueGetDataflowGraph: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetDataflowGraph',
      description: 'Transforms a Python script into a directed acyclic graph (DAG). ',
      successDescription: 'Success',
    })
    .input(GetDataflowGraphRequestSchema)
    .output(GetDataflowGraphResponseSchema),
  postXAmzTargetAWSGlueGetDevEndpoint: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetDevEndpoint',
      description:
        '<p>Retrieves information about a specified development endpoint.</p> <note> <p>When you create a development endpoint in a virtual private cloud (VPC), Glue returns only a private IP address, and the public IP address field is not populated. When you create a non-VPC development endpoint, Glue returns only a public IP address.</p> </note>',
      successDescription: 'Success',
    })
    .input(GetDevEndpointRequestSchema)
    .output(GetDevEndpointResponseSchema),
  postXAmzTargetAWSGlueGetDevEndpoints: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetDevEndpoints',
      description:
        '<p>Retrieves all the development endpoints in this Amazon Web Services account.</p> <note> <p>When you create a development endpoint in a virtual private cloud (VPC), Glue returns only a private IP address and the public IP address field is not populated. When you create a non-VPC development endpoint, Glue returns only a public IP address.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(GetDevEndpointsResponseSchema),
  postXAmzTargetAWSGlueGetJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetJob',
      description: 'Retrieves an existing job definition.',
      successDescription: 'Success',
    })
    .input(GetJobRequestSchema)
    .output(GetJobResponseSchema),
  postXAmzTargetAWSGlueGetJobBookmark: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetJobBookmark',
      description:
        '<p>Returns information on a job bookmark entry.</p> <p>For more information about enabling and using job bookmarks, see:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html">Tracking processed data using job bookmarks</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html">Job parameters used by Glue</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-jobs-job.html#aws-glue-api-jobs-job-Job">Job structure</a> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(GetJobBookmarkRequestSchema)
    .output(GetJobBookmarkResponseSchema),
  postXAmzTargetAWSGlueGetJobRun: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetJobRun',
      description: 'Retrieves the metadata for a given job run.',
      successDescription: 'Success',
    })
    .input(GetJobRunRequestSchema)
    .output(GetJobRunResponseSchema),
  postXAmzTargetAWSGlueGetJobRuns: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetJobRuns',
      description: 'Retrieves metadata for all runs of a given job definition.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        JobName: z.intersection(
          NameStringSchema,
          z
            .any()
            .meta({
              description: 'The name of the job definition for which to retrieve all job runs.',
            }),
        ),
      }),
    )
    .output(GetJobRunsResponseSchema),
  postXAmzTargetAWSGlueGetJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetJobs',
      description: 'Retrieves all current job definitions.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(GetJobsResponseSchema),
  postXAmzTargetAWSGlueGetMLTaskRun: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetMLTaskRun',
      description:
        "Gets details for a specific task run on a machine learning transform. Machine learning task runs are asynchronous tasks that Glue runs on your behalf as part of various machine learning workflows. You can check the stats of any task run by calling <code>GetMLTaskRun</code> with the <code>TaskRunID</code> and its parent transform's <code>TransformID</code>.",
      successDescription: 'Success',
    })
    .input(GetMLTaskRunRequestSchema)
    .output(GetMLTaskRunResponseSchema),
  postXAmzTargetAWSGlueGetMLTaskRuns: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetMLTaskRuns',
      description:
        "<p>Gets a list of runs for a machine learning transform. Machine learning task runs are asynchronous tasks that Glue runs on your behalf as part of various machine learning workflows. You can get a sortable, filterable list of machine learning task runs by calling <code>GetMLTaskRuns</code> with their parent transform's <code>TransformID</code> and other optional parameters as documented in this section.</p> <p>This operation returns a list of historic runs and must be paginated.</p>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        TransformId: z.intersection(
          HashStringSchema,
          z.any().meta({ description: 'The unique identifier of the machine learning transform.' }),
        ),
        Filter: z
          .intersection(
            TaskRunFilterCriteriaSchema,
            z
              .any()
              .meta({
                description:
                  'The filter criteria, in the <code>TaskRunFilterCriteria</code> structure, for the task run.',
              }),
          )
          .exactOptional(),
        Sort: z
          .intersection(
            TaskRunSortCriteriaSchema,
            z
              .any()
              .meta({
                description:
                  'The sorting criteria, in the <code>TaskRunSortCriteria</code> structure, for the task run.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetMLTaskRunsResponseSchema),
  postXAmzTargetAWSGlueGetMLTransform: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetMLTransform',
      description:
        'Gets an Glue machine learning transform artifact and all its corresponding metadata. Machine learning transforms are a special type of transform that use machine learning to learn the details of the transformation to be performed by learning from examples provided by humans. These transformations are then saved by Glue. You can retrieve their metadata by calling <code>GetMLTransform</code>.',
      successDescription: 'Success',
    })
    .input(GetMLTransformRequestSchema)
    .output(GetMLTransformResponseSchema),
  postXAmzTargetAWSGlueGetMLTransforms: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetMLTransforms',
      description:
        'Gets a sortable, filterable list of existing Glue machine learning transforms. Machine learning transforms are a special type of transform that use machine learning to learn the details of the transformation to be performed by learning from examples provided by humans. These transformations are then saved by Glue, and you can retrieve their metadata by calling <code>GetMLTransforms</code>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            TransformFilterCriteriaSchema,
            z.any().meta({ description: 'The filter transformation criteria.' }),
          )
          .exactOptional(),
        Sort: z
          .intersection(
            TransformSortCriteriaSchema,
            z.any().meta({ description: 'The sorting criteria.' }),
          )
          .exactOptional(),
      }),
    )
    .output(GetMLTransformsResponseSchema),
  postXAmzTargetAWSGlueGetMapping: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetMapping',
      description: 'Creates mappings.',
      successDescription: 'Success',
    })
    .input(GetMappingRequestSchema)
    .output(GetMappingResponseSchema),
  postXAmzTargetAWSGlueGetPartition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetPartition',
      description: 'Retrieves information about a specified partition.',
      successDescription: 'Success',
    })
    .input(GetPartitionRequestSchema)
    .output(GetPartitionResponseSchema),
  postXAmzTargetAWSGlueGetPartitionIndexes: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetPartitionIndexes',
      description: 'Retrieves the partition indexes associated with a table.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        CatalogId: z
          .intersection(
            CatalogIdStringSchema,
            z.any().meta({ description: 'The catalog ID where the table resides.' }),
          )
          .exactOptional(),
        DatabaseName: z.intersection(
          NameStringSchema,
          z
            .any()
            .meta({
              description:
                'Specifies the name of a database from which you want to retrieve partition indexes.',
            }),
        ),
        TableName: z.intersection(
          NameStringSchema,
          z
            .any()
            .meta({
              description:
                'Specifies the name of a table for which you want to retrieve the partition indexes.',
            }),
        ),
      }),
    )
    .output(GetPartitionIndexesResponseSchema),
  postXAmzTargetAWSGlueGetPartitions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetPartitions',
      description: 'Retrieves information about the partitions in a table.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CatalogId: z
          .intersection(
            CatalogIdStringSchema,
            z
              .any()
              .meta({
                description:
                  'The ID of the Data Catalog where the partitions in question reside. If none is provided, the Amazon Web Services account ID is used by default.',
              }),
          )
          .exactOptional(),
        DatabaseName: z.intersection(
          NameStringSchema,
          z
            .any()
            .meta({ description: 'The name of the catalog database where the partitions reside.' }),
        ),
        TableName: z.intersection(
          NameStringSchema,
          z.any().meta({ description: "The name of the partitions' table." }),
        ),
        Expression: z
          .intersection(
            PredicateStringSchema,
            z
              .any()
              .meta({
                description:
                  "<p>An expression that filters the partitions to be returned.</p> <p>The expression uses SQL syntax similar to the SQL <code>WHERE</code> filter clause. The SQL statement parser <a href=\"http://jsqlparser.sourceforge.net/home.php\">JSQLParser</a> parses the expression. </p> <p> <i>Operators</i>: The following are the operators that you can use in the <code>Expression</code> API call:</p> <dl> <dt>=</dt> <dd> <p>Checks whether the values of the two operands are equal; if yes, then the condition becomes true.</p> <p>Example: Assume 'variable a' holds 10 and 'variable b' holds 20. </p> <p>(a = b) is not true.</p> </dd> <dt>&lt; &gt;</dt> <dd> <p>Checks whether the values of two operands are equal; if the values are not equal, then the condition becomes true.</p> <p>Example: (a &lt; &gt; b) is true.</p> </dd> <dt>&gt;</dt> <dd> <p>Checks whether the value of the left operand is greater than the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &gt; b) is not true.</p> </dd> <dt>&lt;</dt> <dd> <p>Checks whether the value of the left operand is less than the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &lt; b) is true.</p> </dd> <dt>&gt;=</dt> <dd> <p>Checks whether the value of the left operand is greater than or equal to the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &gt;= b) is not true.</p> </dd> <dt>&lt;=</dt> <dd> <p>Checks whether the value of the left operand is less than or equal to the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &lt;= b) is true.</p> </dd> <dt>AND, OR, IN, BETWEEN, LIKE, NOT, IS NULL</dt> <dd> <p>Logical operators.</p> </dd> </dl> <p> <i>Supported Partition Key Types</i>: The following are the supported partition keys.</p> <ul> <li> <p> <code>string</code> </p> </li> <li> <p> <code>date</code> </p> </li> <li> <p> <code>timestamp</code> </p> </li> <li> <p> <code>int</code> </p> </li> <li> <p> <code>bigint</code> </p> </li> <li> <p> <code>long</code> </p> </li> <li> <p> <code>tinyint</code> </p> </li> <li> <p> <code>smallint</code> </p> </li> <li> <p> <code>decimal</code> </p> </li> </ul> <p>If an type is encountered that is not valid, an exception is thrown. </p> <p>The following list shows the valid operators on each type. When you define a crawler, the <code>partitionKey</code> type is created as a <code>STRING</code>, to be compatible with the catalog partitions. </p> <p> <i>Sample API Call</i>: </p>",
              }),
          )
          .exactOptional(),
        Segment: z
          .intersection(
            SegmentSchema,
            z
              .any()
              .meta({
                description: "The segment of the table's partitions to scan in this request.",
              }),
          )
          .exactOptional(),
        ExcludeColumnSchema: z
          .intersection(
            BooleanNullableSchema,
            z
              .any()
              .meta({
                description:
                  'When true, specifies not returning the partition column schema. Useful when you are interested only in other partition attributes such as partition values or location. This approach avoids the problem of a large response by not returning duplicate data.',
              }),
          )
          .exactOptional(),
        TransactionId: z
          .intersection(
            TransactionIdStringSchema,
            z
              .any()
              .meta({ description: 'The transaction ID at which to read the partition contents.' }),
          )
          .exactOptional(),
        QueryAsOfTime: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'The time as of when to read the partition contents. If not set, the most recent transaction commit time will be used. Cannot be specified along with <code>TransactionId</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetPartitionsResponseSchema),
  postXAmzTargetAWSGlueGetPlan: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetPlan',
      description: 'Gets code to perform a specified mapping.',
      successDescription: 'Success',
    })
    .input(GetPlanRequestSchema)
    .output(GetPlanResponseSchema),
  postXAmzTargetAWSGlueGetRegistry: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetRegistry',
      description: 'Describes the specified registry in detail.',
      successDescription: 'Success',
    })
    .input(GetRegistryInputSchema)
    .output(GetRegistryResponseSchema),
  postXAmzTargetAWSGlueGetResourcePolicies: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetResourcePolicies',
      description:
        "<p>Retrieves the resource policies set on individual resources by Resource Access Manager during cross-account permission grants. Also retrieves the Data Catalog resource policy.</p> <p>If you enabled metadata encryption in Data Catalog settings, and you do not have permission on the KMS key, the operation can't return the Data Catalog resource policy.</p>",
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(GetResourcePoliciesResponseSchema),
  postXAmzTargetAWSGlueGetResourcePolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetResourcePolicy',
      description: 'Retrieves a specified resource policy.',
      successDescription: 'Success',
    })
    .input(GetResourcePolicyRequestSchema)
    .output(GetResourcePolicyResponseSchema),
  postXAmzTargetAWSGlueGetSchema: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetSchema',
      description: 'Describes the specified schema in detail.',
      successDescription: 'Success',
    })
    .input(GetSchemaInputSchema)
    .output(GetSchemaResponseSchema),
  postXAmzTargetAWSGlueGetSchemaByDefinition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetSchemaByDefinition',
      description:
        'Retrieves a schema by the <code>SchemaDefinition</code>. The schema definition is sent to the Schema Registry, canonicalized, and hashed. If the hash is matched within the scope of the <code>SchemaName</code> or ARN (or the default registry, if none is supplied), that schema’s metadata is returned. Otherwise, a 404 or NotFound error is returned. Schema versions in <code>Deleted</code> statuses will not be included in the results.',
      successDescription: 'Success',
    })
    .input(GetSchemaByDefinitionInputSchema)
    .output(GetSchemaByDefinitionResponseSchema),
  postXAmzTargetAWSGlueGetSchemaVersion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetSchemaVersion',
      description:
        'Get the specified schema by its unique ID assigned when a version of the schema is created or registered. Schema versions in Deleted status will not be included in the results.',
      successDescription: 'Success',
    })
    .input(GetSchemaVersionInputSchema)
    .output(GetSchemaVersionResponseSchema),
  postXAmzTargetAWSGlueGetSchemaVersionsDiff: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetSchemaVersionsDiff',
      description:
        '<p>Fetches the schema version difference in the specified difference type between two stored schema versions in the Schema Registry.</p> <p>This API allows you to compare two schema versions between two schema definitions under the same schema.</p>',
      successDescription: 'Success',
    })
    .input(GetSchemaVersionsDiffInputSchema)
    .output(GetSchemaVersionsDiffResponseSchema),
  postXAmzTargetAWSGlueGetSecurityConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetSecurityConfiguration',
      description: 'Retrieves a specified security configuration.',
      successDescription: 'Success',
    })
    .input(GetSecurityConfigurationRequestSchema)
    .output(GetSecurityConfigurationResponseSchema),
  postXAmzTargetAWSGlueGetSecurityConfigurations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetSecurityConfigurations',
      description: 'Retrieves a list of all security configurations.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(GetSecurityConfigurationsResponseSchema),
  postXAmzTargetAWSGlueGetSession: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetSession',
      description: 'Retrieves the session.',
      successDescription: 'Success',
    })
    .input(GetSessionRequestSchema)
    .output(GetSessionResponseSchema),
  postXAmzTargetAWSGlueGetStatement: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetStatement',
      description: 'Retrieves the statement.',
      successDescription: 'Success',
    })
    .input(GetStatementRequestSchema)
    .output(GetStatementResponseSchema),
  postXAmzTargetAWSGlueGetTable: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetTable',
      description:
        'Retrieves the <code>Table</code> definition in a Data Catalog for a specified table.',
      successDescription: 'Success',
    })
    .input(GetTableRequestSchema)
    .output(GetTableResponseSchema),
  postXAmzTargetAWSGlueGetTableVersion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetTableVersion',
      description: 'Retrieves a specified version of a table.',
      successDescription: 'Success',
    })
    .input(GetTableVersionRequestSchema)
    .output(GetTableVersionResponseSchema),
  postXAmzTargetAWSGlueGetTableVersions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetTableVersions',
      description:
        'Retrieves a list of strings that identify available versions of a specified table.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CatalogId: z
          .intersection(
            CatalogIdStringSchema,
            z
              .any()
              .meta({
                description:
                  'The ID of the Data Catalog where the tables reside. If none is provided, the Amazon Web Services account ID is used by default.',
              }),
          )
          .exactOptional(),
        DatabaseName: z.intersection(
          NameStringSchema,
          z
            .any()
            .meta({
              description:
                'The database in the catalog in which the table resides. For Hive compatibility, this name is entirely lowercase.',
            }),
        ),
        TableName: z.intersection(
          NameStringSchema,
          z
            .any()
            .meta({
              description:
                'The name of the table. For Hive compatibility, this name is entirely lowercase.',
            }),
        ),
      }),
    )
    .output(GetTableVersionsResponseSchema),
  postXAmzTargetAWSGlueGetTables: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetTables',
      description:
        'Retrieves the definitions of some or all of the tables in a given <code>Database</code>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CatalogId: z
          .intersection(
            CatalogIdStringSchema,
            z
              .any()
              .meta({
                description:
                  'The ID of the Data Catalog where the tables reside. If none is provided, the Amazon Web Services account ID is used by default.',
              }),
          )
          .exactOptional(),
        DatabaseName: z.intersection(
          NameStringSchema,
          z
            .any()
            .meta({
              description:
                'The database in the catalog whose tables to list. For Hive compatibility, this name is entirely lowercase.',
            }),
        ),
        Expression: z
          .intersection(
            FilterStringSchema,
            z
              .any()
              .meta({
                description:
                  'A regular expression pattern. If present, only those tables whose names match the pattern are returned.',
              }),
          )
          .exactOptional(),
        TransactionId: z
          .intersection(
            TransactionIdStringSchema,
            z
              .any()
              .meta({ description: 'The transaction ID at which to read the table contents.' }),
          )
          .exactOptional(),
        QueryAsOfTime: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'The time as of when to read the table contents. If not set, the most recent transaction commit time will be used. Cannot be specified along with <code>TransactionId</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetTablesResponseSchema),
  postXAmzTargetAWSGlueGetTags: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetTags',
      description: 'Retrieves a list of tags associated with a resource.',
      successDescription: 'Success',
    })
    .input(GetTagsRequestSchema)
    .output(GetTagsResponseSchema),
  postXAmzTargetAWSGlueGetTrigger: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetTrigger',
      description: 'Retrieves the definition of a trigger.',
      successDescription: 'Success',
    })
    .input(GetTriggerRequestSchema)
    .output(GetTriggerResponseSchema),
  postXAmzTargetAWSGlueGetTriggers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetTriggers',
      description: 'Gets all the triggers associated with a job.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DependentJobName: z
          .intersection(
            NameStringSchema,
            z
              .any()
              .meta({
                description:
                  'The name of the job to retrieve triggers for. The trigger that can start this job is returned, and if there is no such trigger, all triggers are returned.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetTriggersResponseSchema),
  postXAmzTargetAWSGlueGetUnfilteredPartitionMetadata: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetUnfilteredPartitionMetadata',
      description:
        '<p>Retrieves partition metadata from the Data Catalog that contains unfiltered metadata.</p> <p>For IAM authorization, the public IAM action associated with this API is <code>glue:GetPartition</code>.</p>',
      successDescription: 'Success',
    })
    .input(GetUnfilteredPartitionMetadataRequestSchema)
    .output(GetUnfilteredPartitionMetadataResponseSchema),
  postXAmzTargetAWSGlueGetUnfilteredPartitionsMetadata: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetUnfilteredPartitionsMetadata',
      description:
        '<p>Retrieves partition metadata from the Data Catalog that contains unfiltered metadata.</p> <p>For IAM authorization, the public IAM action associated with this API is <code>glue:GetPartitions</code>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CatalogId: z.intersection(
          CatalogIdStringSchema,
          z
            .any()
            .meta({
              description:
                'The ID of the Data Catalog where the partitions in question reside. If none is provided, the AWS account ID is used by default. ',
            }),
        ),
        DatabaseName: z.intersection(
          NameStringSchema,
          z
            .any()
            .meta({ description: 'The name of the catalog database where the partitions reside.' }),
        ),
        TableName: z.intersection(
          NameStringSchema,
          z.any().meta({ description: 'The name of the table that contains the partition.' }),
        ),
        Expression: z
          .intersection(
            PredicateStringSchema,
            z
              .any()
              .meta({
                description:
                  "<p>An expression that filters the partitions to be returned.</p> <p>The expression uses SQL syntax similar to the SQL <code>WHERE</code> filter clause. The SQL statement parser <a href=\"http://jsqlparser.sourceforge.net/home.php\">JSQLParser</a> parses the expression. </p> <p> <i>Operators</i>: The following are the operators that you can use in the <code>Expression</code> API call:</p> <dl> <dt>=</dt> <dd> <p>Checks whether the values of the two operands are equal; if yes, then the condition becomes true.</p> <p>Example: Assume 'variable a' holds 10 and 'variable b' holds 20. </p> <p>(a = b) is not true.</p> </dd> <dt>&lt; &gt;</dt> <dd> <p>Checks whether the values of two operands are equal; if the values are not equal, then the condition becomes true.</p> <p>Example: (a &lt; &gt; b) is true.</p> </dd> <dt>&gt;</dt> <dd> <p>Checks whether the value of the left operand is greater than the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &gt; b) is not true.</p> </dd> <dt>&lt;</dt> <dd> <p>Checks whether the value of the left operand is less than the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &lt; b) is true.</p> </dd> <dt>&gt;=</dt> <dd> <p>Checks whether the value of the left operand is greater than or equal to the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &gt;= b) is not true.</p> </dd> <dt>&lt;=</dt> <dd> <p>Checks whether the value of the left operand is less than or equal to the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &lt;= b) is true.</p> </dd> <dt>AND, OR, IN, BETWEEN, LIKE, NOT, IS NULL</dt> <dd> <p>Logical operators.</p> </dd> </dl> <p> <i>Supported Partition Key Types</i>: The following are the supported partition keys.</p> <ul> <li> <p> <code>string</code> </p> </li> <li> <p> <code>date</code> </p> </li> <li> <p> <code>timestamp</code> </p> </li> <li> <p> <code>int</code> </p> </li> <li> <p> <code>bigint</code> </p> </li> <li> <p> <code>long</code> </p> </li> <li> <p> <code>tinyint</code> </p> </li> <li> <p> <code>smallint</code> </p> </li> <li> <p> <code>decimal</code> </p> </li> </ul> <p>If an type is encountered that is not valid, an exception is thrown. </p>",
              }),
          )
          .exactOptional(),
        AuditContext: z
          .intersection(
            AuditContextSchema,
            z
              .any()
              .meta({
                description: 'A structure containing Lake Formation audit context information.',
              }),
          )
          .exactOptional(),
        SupportedPermissionTypes: z.intersection(
          PermissionTypeListSchema,
          z.any().meta({ description: 'A list of supported permission types. ' }),
        ),
        Segment: z
          .intersection(
            SegmentSchema,
            z
              .any()
              .meta({
                description: "The segment of the table's partitions to scan in this request.",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetUnfilteredPartitionsMetadataResponseSchema),
  postXAmzTargetAWSGlueGetUnfilteredTableMetadata: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetUnfilteredTableMetadata',
      description:
        '<p>Retrieves table metadata from the Data Catalog that contains unfiltered metadata.</p> <p>For IAM authorization, the public IAM action associated with this API is <code>glue:GetTable</code>.</p>',
      successDescription: 'Success',
    })
    .input(GetUnfilteredTableMetadataRequestSchema)
    .output(GetUnfilteredTableMetadataResponseSchema),
  postXAmzTargetAWSGlueGetUserDefinedFunction: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetUserDefinedFunction',
      description: 'Retrieves a specified function definition from the Data Catalog.',
      successDescription: 'Success',
    })
    .input(GetUserDefinedFunctionRequestSchema)
    .output(GetUserDefinedFunctionResponseSchema),
  postXAmzTargetAWSGlueGetUserDefinedFunctions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetUserDefinedFunctions',
      description: 'Retrieves multiple function definitions from the Data Catalog.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CatalogId: z
          .intersection(
            CatalogIdStringSchema,
            z
              .any()
              .meta({
                description:
                  'The ID of the Data Catalog where the functions to be retrieved are located. If none is provided, the Amazon Web Services account ID is used by default.',
              }),
          )
          .exactOptional(),
        DatabaseName: z
          .intersection(
            NameStringSchema,
            z
              .any()
              .meta({
                description:
                  'The name of the catalog database where the functions are located. If none is provided, functions from all the databases across the catalog will be returned.',
              }),
          )
          .exactOptional(),
        Pattern: z.intersection(
          NameStringSchema,
          z
            .any()
            .meta({
              description:
                'An optional function-name pattern string that filters the function definitions returned.',
            }),
        ),
      }),
    )
    .output(GetUserDefinedFunctionsResponseSchema),
  postXAmzTargetAWSGlueGetWorkflow: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetWorkflow',
      description: 'Retrieves resource metadata for a workflow.',
      successDescription: 'Success',
    })
    .input(GetWorkflowRequestSchema)
    .output(GetWorkflowResponseSchema),
  postXAmzTargetAWSGlueGetWorkflowRun: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetWorkflowRun',
      description: 'Retrieves the metadata for a given workflow run. ',
      successDescription: 'Success',
    })
    .input(GetWorkflowRunRequestSchema)
    .output(GetWorkflowRunResponseSchema),
  postXAmzTargetAWSGlueGetWorkflowRunProperties: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetWorkflowRunProperties',
      description: 'Retrieves the workflow run properties which were set during the run.',
      successDescription: 'Success',
    })
    .input(GetWorkflowRunPropertiesRequestSchema)
    .output(GetWorkflowRunPropertiesResponseSchema),
  postXAmzTargetAWSGlueGetWorkflowRuns: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.GetWorkflowRuns',
      description: 'Retrieves metadata for all runs of a given workflow.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Name: z.intersection(
          NameStringSchema,
          z
            .any()
            .meta({
              description: 'Name of the workflow whose metadata of runs should be returned.',
            }),
        ),
        IncludeGraph: z
          .intersection(
            NullableBooleanSchema,
            z
              .any()
              .meta({
                description: 'Specifies whether to include the workflow graph in response or not.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetWorkflowRunsResponseSchema),
  postXAmzTargetAWSGlueImportCatalogToGlue: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.ImportCatalogToGlue',
      description: 'Imports an existing Amazon Athena Data Catalog to Glue.',
      successDescription: 'Success',
    })
    .input(ImportCatalogToGlueRequestSchema)
    .output(ImportCatalogToGlueResponseSchema),
  postXAmzTargetAWSGlueListBlueprints: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.ListBlueprints',
      description: 'Lists all the blueprint names in an account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Tags: z
          .intersection(
            TagsMapSchema,
            z
              .any()
              .meta({ description: 'Filters the list by an Amazon Web Services resource tag.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListBlueprintsResponseSchema),
  postXAmzTargetAWSGlueListCrawlers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.ListCrawlers',
      description:
        '<p>Retrieves the names of all crawler resources in this Amazon Web Services account, or the resources with the specified tag. This operation allows you to see which resources are available in your account, and their names.</p> <p>This operation takes the optional <code>Tags</code> field, which you can use as a filter on the response so that tagged resources can be retrieved as a group. If you choose to use tags filtering, only resources with the tag are retrieved.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Tags: z
          .intersection(
            TagsMapSchema,
            z.any().meta({ description: 'Specifies to return only these tagged resources.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListCrawlersResponseSchema),
  postXAmzTargetAWSGlueListCrawls: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.ListCrawls',
      description:
        '<p>Returns all the crawls of a specified crawler. Returns only the crawls that have occurred since the launch date of the crawler history feature, and only retains up to 12 months of crawls. Older crawls will not be returned.</p> <p>You may use this API to:</p> <ul> <li> <p>Retrive all the crawls of a specified crawler.</p> </li> <li> <p>Retrieve all the crawls of a specified crawler within a limited count.</p> </li> <li> <p>Retrieve all the crawls of a specified crawler in a specific time range.</p> </li> <li> <p>Retrieve all the crawls of a specified crawler with a particular state, crawl ID, or DPU hour value.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(ListCrawlsRequestSchema)
    .output(ListCrawlsResponseSchema),
  postXAmzTargetAWSGlueListCustomEntityTypes: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.ListCustomEntityTypes',
      description: 'Lists all the custom patterns that have been created.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Tags: z
          .intersection(
            TagsMapSchema,
            z.any().meta({ description: 'A list of key-value pair tags.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListCustomEntityTypesResponseSchema),
  postXAmzTargetAWSGlueListDataQualityResults: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.ListDataQualityResults',
      description: 'Returns all data quality execution results for your account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            DataQualityResultFilterCriteriaSchema,
            z.any().meta({ description: 'The filter criteria.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDataQualityResultsResponseSchema),
  postXAmzTargetAWSGlueListDataQualityRuleRecommendationRuns: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.ListDataQualityRuleRecommendationRuns',
      description: 'Lists the recommendation runs meeting the filter criteria.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            DataQualityRuleRecommendationRunFilterSchema,
            z.any().meta({ description: 'The filter criteria.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDataQualityRuleRecommendationRunsResponseSchema),
  postXAmzTargetAWSGlueListDataQualityRulesetEvaluationRuns: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.ListDataQualityRulesetEvaluationRuns',
      description:
        'Lists all the runs meeting the filter criteria, where a ruleset is evaluated against a data source.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            DataQualityRulesetEvaluationRunFilterSchema,
            z.any().meta({ description: 'The filter criteria.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDataQualityRulesetEvaluationRunsResponseSchema),
  postXAmzTargetAWSGlueListDataQualityRulesets: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.ListDataQualityRulesets',
      description: 'Returns a paginated list of rulesets for the specified list of Glue tables.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            DataQualityRulesetFilterCriteriaSchema,
            z.any().meta({ description: 'The filter criteria. ' }),
          )
          .exactOptional(),
        Tags: z
          .intersection(
            TagsMapSchema,
            z.any().meta({ description: 'A list of key-value pair tags.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDataQualityRulesetsResponseSchema),
  postXAmzTargetAWSGlueListDevEndpoints: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.ListDevEndpoints',
      description:
        '<p>Retrieves the names of all <code>DevEndpoint</code> resources in this Amazon Web Services account, or the resources with the specified tag. This operation allows you to see which resources are available in your account, and their names.</p> <p>This operation takes the optional <code>Tags</code> field, which you can use as a filter on the response so that tagged resources can be retrieved as a group. If you choose to use tags filtering, only resources with the tag are retrieved.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Tags: z
          .intersection(
            TagsMapSchema,
            z.any().meta({ description: 'Specifies to return only these tagged resources.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDevEndpointsResponseSchema),
  postXAmzTargetAWSGlueListJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.ListJobs',
      description:
        '<p>Retrieves the names of all job resources in this Amazon Web Services account, or the resources with the specified tag. This operation allows you to see which resources are available in your account, and their names.</p> <p>This operation takes the optional <code>Tags</code> field, which you can use as a filter on the response so that tagged resources can be retrieved as a group. If you choose to use tags filtering, only resources with the tag are retrieved.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Tags: z
          .intersection(
            TagsMapSchema,
            z.any().meta({ description: 'Specifies to return only these tagged resources.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListJobsResponseSchema),
  postXAmzTargetAWSGlueListMLTransforms: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.ListMLTransforms',
      description:
        ' Retrieves a sortable, filterable list of existing Glue machine learning transforms in this Amazon Web Services account, or the resources with the specified tag. This operation takes the optional <code>Tags</code> field, which you can use as a filter of the responses so that tagged resources can be retrieved as a group. If you choose to use tag filtering, only resources with the tags are retrieved. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            TransformFilterCriteriaSchema,
            z
              .any()
              .meta({
                description:
                  'A <code>TransformFilterCriteria</code> used to filter the machine learning transforms.',
              }),
          )
          .exactOptional(),
        Sort: z
          .intersection(
            TransformSortCriteriaSchema,
            z
              .any()
              .meta({
                description:
                  'A <code>TransformSortCriteria</code> used to sort the machine learning transforms.',
              }),
          )
          .exactOptional(),
        Tags: z
          .intersection(
            TagsMapSchema,
            z.any().meta({ description: 'Specifies to return only these tagged resources.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListMLTransformsResponseSchema),
  postXAmzTargetAWSGlueListRegistries: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.ListRegistries',
      description:
        'Returns a list of registries that you have created, with minimal registry information. Registries in the <code>Deleting</code> status will not be included in the results. Empty results will be returned if there are no registries available.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListRegistriesResponseSchema),
  postXAmzTargetAWSGlueListSchemaVersions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.ListSchemaVersions',
      description:
        'Returns a list of schema versions that you have created, with minimal information. Schema versions in Deleted status will not be included in the results. Empty results will be returned if there are no schema versions available.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SchemaId: z.intersection(
          SchemaIdSchema,
          z
            .any()
            .meta({
              description:
                '<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> </ul>',
            }),
        ),
      }),
    )
    .output(ListSchemaVersionsResponseSchema),
  postXAmzTargetAWSGlueListSchemas: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.ListSchemas',
      description:
        '<p>Returns a list of schemas with minimal details. Schemas in Deleting status will not be included in the results. Empty results will be returned if there are no schemas available.</p> <p>When the <code>RegistryId</code> is not provided, all the schemas across registries will be part of the API response.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        RegistryId: z
          .intersection(
            RegistryIdSchema,
            z
              .any()
              .meta({
                description:
                  'A wrapper structure that may contain the registry name and Amazon Resource Name (ARN).',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListSchemasResponseSchema),
  postXAmzTargetAWSGlueListSessions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.ListSessions',
      description: 'Retrieve a list of sessions.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Tags: z
          .intersection(
            TagsMapSchema,
            z.any().meta({ description: 'Tags belonging to the session. ' }),
          )
          .exactOptional(),
        RequestOrigin: z
          .intersection(
            OrchestrationNameStringSchema,
            z.any().meta({ description: 'The origin of the request. ' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListSessionsResponseSchema),
  postXAmzTargetAWSGlueListStatements: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.ListStatements',
      description: 'Lists statements for the session.',
      successDescription: 'Success',
    })
    .input(ListStatementsRequestSchema)
    .output(ListStatementsResponseSchema),
  postXAmzTargetAWSGlueListTriggers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.ListTriggers',
      description:
        '<p>Retrieves the names of all trigger resources in this Amazon Web Services account, or the resources with the specified tag. This operation allows you to see which resources are available in your account, and their names.</p> <p>This operation takes the optional <code>Tags</code> field, which you can use as a filter on the response so that tagged resources can be retrieved as a group. If you choose to use tags filtering, only resources with the tag are retrieved.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DependentJobName: z
          .intersection(
            NameStringSchema,
            z
              .any()
              .meta({
                description:
                  ' The name of the job for which to retrieve triggers. The trigger that can start this job is returned. If there is no such trigger, all triggers are returned.',
              }),
          )
          .exactOptional(),
        Tags: z
          .intersection(
            TagsMapSchema,
            z.any().meta({ description: 'Specifies to return only these tagged resources.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListTriggersResponseSchema),
  postXAmzTargetAWSGlueListWorkflows: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.ListWorkflows',
      description: 'Lists names of workflows created in the account.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListWorkflowsResponseSchema),
  postXAmzTargetAWSGluePutDataCatalogEncryptionSettings: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.PutDataCatalogEncryptionSettings',
      description:
        'Sets the security configuration for a specified catalog. After the configuration has been set, the specified encryption is applied to every catalog write thereafter.',
      successDescription: 'Success',
    })
    .input(PutDataCatalogEncryptionSettingsRequestSchema)
    .output(PutDataCatalogEncryptionSettingsResponseSchema),
  postXAmzTargetAWSGluePutResourcePolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.PutResourcePolicy',
      description: 'Sets the Data Catalog resource policy for access control.',
      successDescription: 'Success',
    })
    .input(PutResourcePolicyRequestSchema)
    .output(PutResourcePolicyResponseSchema),
  postXAmzTargetAWSGluePutSchemaVersionMetadata: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.PutSchemaVersionMetadata',
      description:
        'Puts the metadata key value pair for a specified schema version ID. A maximum of 10 key value pairs will be allowed per schema version. They can be added over one or more calls.',
      successDescription: 'Success',
    })
    .input(PutSchemaVersionMetadataInputSchema)
    .output(PutSchemaVersionMetadataResponseSchema),
  postXAmzTargetAWSGluePutWorkflowRunProperties: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.PutWorkflowRunProperties',
      description:
        'Puts the specified workflow run properties for the given workflow run. If a property already exists for the specified run, then it overrides the value otherwise adds the property to existing properties.',
      successDescription: 'Success',
    })
    .input(PutWorkflowRunPropertiesRequestSchema)
    .output(PutWorkflowRunPropertiesResponseSchema),
  postXAmzTargetAWSGlueQuerySchemaVersionMetadata: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.QuerySchemaVersionMetadata',
      description: 'Queries for the schema version metadata information. ',
      successDescription: 'Success',
    })
    .input(QuerySchemaVersionMetadataInputSchema)
    .output(QuerySchemaVersionMetadataResponseSchema),
  postXAmzTargetAWSGlueRegisterSchemaVersion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.RegisterSchemaVersion',
      description:
        '<p>Adds a new version to the existing schema. Returns an error if new version of schema does not meet the compatibility requirements of the schema set. This API will not create a new schema set and will return a 404 error if the schema set is not already present in the Schema Registry.</p> <p>If this is the first schema definition to be registered in the Schema Registry, this API will store the schema version and return immediately. Otherwise, this call has the potential to run longer than other operations due to compatibility modes. You can call the <code>GetSchemaVersion</code> API with the <code>SchemaVersionId</code> to check compatibility modes.</p> <p>If the same schema definition is already stored in Schema Registry as a version, the schema ID of the existing schema is returned to the caller.</p>',
      successDescription: 'Success',
    })
    .input(RegisterSchemaVersionInputSchema)
    .output(RegisterSchemaVersionResponseSchema),
  postXAmzTargetAWSGlueRemoveSchemaVersionMetadata: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.RemoveSchemaVersionMetadata',
      description:
        'Removes a key value pair from the schema version metadata for the specified schema version ID.',
      successDescription: 'Success',
    })
    .input(RemoveSchemaVersionMetadataInputSchema)
    .output(RemoveSchemaVersionMetadataResponseSchema),
  postXAmzTargetAWSGlueResetJobBookmark: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.ResetJobBookmark',
      description:
        '<p>Resets a bookmark entry.</p> <p>For more information about enabling and using job bookmarks, see:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html">Tracking processed data using job bookmarks</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html">Job parameters used by Glue</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-jobs-job.html#aws-glue-api-jobs-job-Job">Job structure</a> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(ResetJobBookmarkRequestSchema)
    .output(ResetJobBookmarkResponseSchema),
  postXAmzTargetAWSGlueResumeWorkflowRun: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.ResumeWorkflowRun',
      description:
        'Restarts selected nodes of a previous partially completed workflow run and resumes the workflow run. The selected nodes and all nodes that are downstream from the selected nodes are run.',
      successDescription: 'Success',
    })
    .input(ResumeWorkflowRunRequestSchema)
    .output(ResumeWorkflowRunResponseSchema),
  postXAmzTargetAWSGlueRunStatement: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.RunStatement',
      description: 'Executes the statement.',
      successDescription: 'Success',
    })
    .input(RunStatementRequestSchema)
    .output(RunStatementResponseSchema),
  postXAmzTargetAWSGlueSearchTables: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.SearchTables',
      description:
        '<p>Searches a set of tables based on properties in the table metadata as well as on the parent database. You can search against text or filter conditions. </p> <p>You can only get tables that you have access to based on the security policies defined in Lake Formation. You need at least a read-only access to the table for it to be returned. If you do not have access to all the columns in the table, these columns will not be searched against when returning the list of tables back to you. If you have access to the columns but not the data in the columns, those columns and the associated metadata for those columns will be included in the search. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CatalogId: z
          .intersection(
            CatalogIdStringSchema,
            z
              .any()
              .meta({
                description: 'A unique identifier, consisting of <code> <i>account_id</i> </code>.',
              }),
          )
          .exactOptional(),
        Filters: z
          .intersection(
            SearchPropertyPredicatesSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A list of key-value pairs, and a comparator used to filter the search results. Returns all entities matching the predicate.</p> <p>The <code>Comparator</code> member of the <code>PropertyPredicate</code> struct is used only for time fields, and can be omitted for other field types. Also, when comparing string values, such as when <code>Key=Name</code>, a fuzzy match algorithm is used. The <code>Key</code> field (for example, the value of the <code>Name</code> field) is split on certain punctuation characters, for example, -, :, #, etc. into tokens. Then each token is exact-match compared with the <code>Value</code> member of <code>PropertyPredicate</code>. For example, if <code>Key=Name</code> and <code>Value=link</code>, tables named <code>customer-link</code> and <code>xx-link-yy</code> are returned, but <code>xxlinkyy</code> is not returned.</p>',
              }),
          )
          .exactOptional(),
        SearchText: z
          .intersection(
            ValueStringSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A string used for a text search.</p> <p>Specifying a value in quotes filters based on an exact match to the value.</p>',
              }),
          )
          .exactOptional(),
        SortCriteria: z
          .intersection(
            SortCriteriaSchema,
            z
              .any()
              .meta({
                description:
                  'A list of criteria for sorting the results by a field name, in an ascending or descending order.',
              }),
          )
          .exactOptional(),
        ResourceShareType: z
          .intersection(
            ResourceShareTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Allows you to specify that you want to search the tables shared with your account. The allowable values are <code>FOREIGN</code> or <code>ALL</code>. </p> <ul> <li> <p>If set to <code>FOREIGN</code>, will search the tables shared with your account. </p> </li> <li> <p>If set to <code>ALL</code>, will search the tables shared with your account, as well as the tables in yor local account. </p> </li> </ul>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(SearchTablesResponseSchema),
  postXAmzTargetAWSGlueStartBlueprintRun: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.StartBlueprintRun',
      description: 'Starts a new run of the specified blueprint.',
      successDescription: 'Success',
    })
    .input(StartBlueprintRunRequestSchema)
    .output(StartBlueprintRunResponseSchema),
  postXAmzTargetAWSGlueStartCrawler: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.StartCrawler',
      description:
        'Starts a crawl using the specified crawler, regardless of what is scheduled. If the crawler is already running, returns a <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-exceptions.html#aws-glue-api-exceptions-CrawlerRunningException">CrawlerRunningException</a>.',
      successDescription: 'Success',
    })
    .input(StartCrawlerRequestSchema)
    .output(StartCrawlerResponseSchema),
  postXAmzTargetAWSGlueStartCrawlerSchedule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.StartCrawlerSchedule',
      description:
        'Changes the schedule state of the specified crawler to <code>SCHEDULED</code>, unless the crawler is already running or the schedule state is already <code>SCHEDULED</code>.',
      successDescription: 'Success',
    })
    .input(StartCrawlerScheduleRequestSchema)
    .output(StartCrawlerScheduleResponseSchema),
  postXAmzTargetAWSGlueStartDataQualityRuleRecommendationRun: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.StartDataQualityRuleRecommendationRun',
      description:
        "Starts a recommendation run that is used to generate rules when you don't know what rules to write. Glue Data Quality analyzes the data and comes up with recommendations for a potential ruleset. You can then triage the ruleset and modify the generated ruleset to your liking.",
      successDescription: 'Success',
    })
    .input(StartDataQualityRuleRecommendationRunRequestSchema)
    .output(StartDataQualityRuleRecommendationRunResponseSchema),
  postXAmzTargetAWSGlueStartDataQualityRulesetEvaluationRun: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.StartDataQualityRulesetEvaluationRun',
      description:
        'Once you have a ruleset definition (either recommended or your own), you call this operation to evaluate the ruleset against a data source (Glue table). The evaluation computes results which you can retrieve with the <code>GetDataQualityResult</code> API.',
      successDescription: 'Success',
    })
    .input(StartDataQualityRulesetEvaluationRunRequestSchema)
    .output(StartDataQualityRulesetEvaluationRunResponseSchema),
  postXAmzTargetAWSGlueStartExportLabelsTaskRun: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.StartExportLabelsTaskRun',
      description:
        'Begins an asynchronous task to export all labeled data for a particular transform. This task is the only label-related API call that is not part of the typical active learning workflow. You typically use <code>StartExportLabelsTaskRun</code> when you want to work with all of your existing labels at the same time, such as when you want to remove or change labels that were previously submitted as truth. This API operation accepts the <code>TransformId</code> whose labels you want to export and an Amazon Simple Storage Service (Amazon S3) path to export the labels to. The operation returns a <code>TaskRunId</code>. You can check on the status of your task run by calling the <code>GetMLTaskRun</code> API.',
      successDescription: 'Success',
    })
    .input(StartExportLabelsTaskRunRequestSchema)
    .output(StartExportLabelsTaskRunResponseSchema),
  postXAmzTargetAWSGlueStartImportLabelsTaskRun: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.StartImportLabelsTaskRun',
      description:
        "<p>Enables you to provide additional labels (examples of truth) to be used to teach the machine learning transform and improve its quality. This API operation is generally used as part of the active learning workflow that starts with the <code>StartMLLabelingSetGenerationTaskRun</code> call and that ultimately results in improving the quality of your machine learning transform. </p> <p>After the <code>StartMLLabelingSetGenerationTaskRun</code> finishes, Glue machine learning will have generated a series of questions for humans to answer. (Answering these questions is often called 'labeling' in the machine learning workflows). In the case of the <code>FindMatches</code> transform, these questions are of the form, “What is the correct way to group these rows together into groups composed entirely of matching records?” After the labeling process is finished, users upload their answers/labels with a call to <code>StartImportLabelsTaskRun</code>. After <code>StartImportLabelsTaskRun</code> finishes, all future runs of the machine learning transform use the new and improved labels and perform a higher-quality transformation.</p> <p>By default, <code>StartMLLabelingSetGenerationTaskRun</code> continually learns from and combines all labels that you upload unless you set <code>Replace</code> to true. If you set <code>Replace</code> to true, <code>StartImportLabelsTaskRun</code> deletes and forgets all previously uploaded labels and learns only from the exact set that you upload. Replacing labels can be helpful if you realize that you previously uploaded incorrect labels, and you believe that they are having a negative effect on your transform quality.</p> <p>You can check on the status of your task run by calling the <code>GetMLTaskRun</code> operation. </p>",
      successDescription: 'Success',
    })
    .input(StartImportLabelsTaskRunRequestSchema)
    .output(StartImportLabelsTaskRunResponseSchema),
  postXAmzTargetAWSGlueStartJobRun: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.StartJobRun',
      description: 'Starts a job run using a job definition.',
      successDescription: 'Success',
    })
    .input(StartJobRunRequestSchema)
    .output(StartJobRunResponseSchema),
  postXAmzTargetAWSGlueStartMLEvaluationTaskRun: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.StartMLEvaluationTaskRun',
      description:
        '<p>Starts a task to estimate the quality of the transform. </p> <p>When you provide label sets as examples of truth, Glue machine learning uses some of those examples to learn from them. The rest of the labels are used as a test to estimate quality.</p> <p>Returns a unique identifier for the run. You can call <code>GetMLTaskRun</code> to get more information about the stats of the <code>EvaluationTaskRun</code>.</p>',
      successDescription: 'Success',
    })
    .input(StartMLEvaluationTaskRunRequestSchema)
    .output(StartMLEvaluationTaskRunResponseSchema),
  postXAmzTargetAWSGlueStartMLLabelingSetGenerationTaskRun: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.StartMLLabelingSetGenerationTaskRun',
      description:
        '<p>Starts the active learning workflow for your machine learning transform to improve the transform\'s quality by generating label sets and adding labels.</p> <p>When the <code>StartMLLabelingSetGenerationTaskRun</code> finishes, Glue will have generated a "labeling set" or a set of questions for humans to answer.</p> <p>In the case of the <code>FindMatches</code> transform, these questions are of the form, “What is the correct way to group these rows together into groups composed entirely of matching records?” </p> <p>After the labeling process is finished, you can upload your labels with a call to <code>StartImportLabelsTaskRun</code>. After <code>StartImportLabelsTaskRun</code> finishes, all future runs of the machine learning transform will use the new and improved labels and perform a higher-quality transformation.</p>',
      successDescription: 'Success',
    })
    .input(StartMLLabelingSetGenerationTaskRunRequestSchema)
    .output(StartMLLabelingSetGenerationTaskRunResponseSchema),
  postXAmzTargetAWSGlueStartTrigger: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.StartTrigger',
      description:
        'Starts an existing trigger. See <a href="https://docs.aws.amazon.com/glue/latest/dg/trigger-job.html">Triggering Jobs</a> for information about how different types of trigger are started.',
      successDescription: 'Success',
    })
    .input(StartTriggerRequestSchema)
    .output(StartTriggerResponseSchema),
  postXAmzTargetAWSGlueStartWorkflowRun: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.StartWorkflowRun',
      description: 'Starts a new run of the specified workflow.',
      successDescription: 'Success',
    })
    .input(StartWorkflowRunRequestSchema)
    .output(StartWorkflowRunResponseSchema),
  postXAmzTargetAWSGlueStopCrawler: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.StopCrawler',
      description: 'If the specified crawler is running, stops the crawl.',
      successDescription: 'Success',
    })
    .input(StopCrawlerRequestSchema)
    .output(StopCrawlerResponseSchema),
  postXAmzTargetAWSGlueStopCrawlerSchedule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.StopCrawlerSchedule',
      description:
        'Sets the schedule state of the specified crawler to <code>NOT_SCHEDULED</code>, but does not stop the crawler if it is already running.',
      successDescription: 'Success',
    })
    .input(StopCrawlerScheduleRequestSchema)
    .output(StopCrawlerScheduleResponseSchema),
  postXAmzTargetAWSGlueStopSession: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.StopSession',
      description: 'Stops the session.',
      successDescription: 'Success',
    })
    .input(StopSessionRequestSchema)
    .output(StopSessionResponseSchema),
  postXAmzTargetAWSGlueStopTrigger: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.StopTrigger',
      description: 'Stops a specified trigger.',
      successDescription: 'Success',
    })
    .input(StopTriggerRequestSchema)
    .output(StopTriggerResponseSchema),
  postXAmzTargetAWSGlueStopWorkflowRun: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.StopWorkflowRun',
      description: 'Stops the execution of the specified workflow run.',
      successDescription: 'Success',
    })
    .input(StopWorkflowRunRequestSchema)
    .output(StopWorkflowRunResponseSchema),
  postXAmzTargetAWSGlueTagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.TagResource',
      description:
        'Adds tags to a resource. A tag is a label you can assign to an Amazon Web Services resource. In Glue, you can tag only certain resources. For information about what resources you can tag, see <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-tags.html">Amazon Web Services Tags in Glue</a>.',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema),
  postXAmzTargetAWSGlueUntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.UntagResource',
      description: 'Removes tags from a resource.',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema),
  postXAmzTargetAWSGlueUpdateBlueprint: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.UpdateBlueprint',
      description: 'Updates a registered blueprint.',
      successDescription: 'Success',
    })
    .input(UpdateBlueprintRequestSchema)
    .output(UpdateBlueprintResponseSchema),
  postXAmzTargetAWSGlueUpdateClassifier: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.UpdateClassifier',
      description:
        'Modifies an existing classifier (a <code>GrokClassifier</code>, an <code>XMLClassifier</code>, a <code>JsonClassifier</code>, or a <code>CsvClassifier</code>, depending on which field is present).',
      successDescription: 'Success',
    })
    .input(UpdateClassifierRequestSchema)
    .output(UpdateClassifierResponseSchema),
  postXAmzTargetAWSGlueUpdateColumnStatisticsForPartition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForPartition',
      description:
        '<p>Creates or updates partition statistics of columns.</p> <p>The Identity and Access Management (IAM) permission required for this operation is <code>UpdatePartition</code>.</p>',
      successDescription: 'Success',
    })
    .input(UpdateColumnStatisticsForPartitionRequestSchema)
    .output(UpdateColumnStatisticsForPartitionResponseSchema),
  postXAmzTargetAWSGlueUpdateColumnStatisticsForTable: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForTable',
      description:
        '<p>Creates or updates table statistics of columns.</p> <p>The Identity and Access Management (IAM) permission required for this operation is <code>UpdateTable</code>.</p>',
      successDescription: 'Success',
    })
    .input(UpdateColumnStatisticsForTableRequestSchema)
    .output(UpdateColumnStatisticsForTableResponseSchema),
  postXAmzTargetAWSGlueUpdateConnection: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.UpdateConnection',
      description: 'Updates a connection definition in the Data Catalog.',
      successDescription: 'Success',
    })
    .input(UpdateConnectionRequestSchema)
    .output(UpdateConnectionResponseSchema),
  postXAmzTargetAWSGlueUpdateCrawler: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.UpdateCrawler',
      description:
        'Updates a crawler. If a crawler is running, you must stop it using <code>StopCrawler</code> before updating it.',
      successDescription: 'Success',
    })
    .input(UpdateCrawlerRequestSchema)
    .output(UpdateCrawlerResponseSchema),
  postXAmzTargetAWSGlueUpdateCrawlerSchedule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.UpdateCrawlerSchedule',
      description: 'Updates the schedule of a crawler using a <code>cron</code> expression. ',
      successDescription: 'Success',
    })
    .input(UpdateCrawlerScheduleRequestSchema)
    .output(UpdateCrawlerScheduleResponseSchema),
  postXAmzTargetAWSGlueUpdateDataQualityRuleset: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.UpdateDataQualityRuleset',
      description: 'Updates the specified data quality ruleset.',
      successDescription: 'Success',
    })
    .input(UpdateDataQualityRulesetRequestSchema)
    .output(UpdateDataQualityRulesetResponseSchema),
  postXAmzTargetAWSGlueUpdateDatabase: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.UpdateDatabase',
      description: 'Updates an existing database definition in a Data Catalog.',
      successDescription: 'Success',
    })
    .input(UpdateDatabaseRequestSchema)
    .output(UpdateDatabaseResponseSchema),
  postXAmzTargetAWSGlueUpdateDevEndpoint: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.UpdateDevEndpoint',
      description: 'Updates a specified development endpoint.',
      successDescription: 'Success',
    })
    .input(UpdateDevEndpointRequestSchema)
    .output(UpdateDevEndpointResponseSchema),
  postXAmzTargetAWSGlueUpdateJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.UpdateJob',
      description:
        'Updates an existing job definition. The previous job definition is completely overwritten by this information.',
      successDescription: 'Success',
    })
    .input(UpdateJobRequestSchema)
    .output(UpdateJobResponseSchema),
  postXAmzTargetAWSGlueUpdateJobFromSourceControl: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.UpdateJobFromSourceControl',
      description:
        '<p>Synchronizes a job from the source control repository. This operation takes the job artifacts that are located in the remote repository and updates the Glue internal stores with these artifacts.</p> <p>This API supports optional parameters which take in the repository information.</p>',
      successDescription: 'Success',
    })
    .input(UpdateJobFromSourceControlRequestSchema)
    .output(UpdateJobFromSourceControlResponseSchema),
  postXAmzTargetAWSGlueUpdateMLTransform: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.UpdateMLTransform',
      description:
        '<p>Updates an existing machine learning transform. Call this operation to tune the algorithm parameters to achieve better results.</p> <p>After calling this operation, you can call the <code>StartMLEvaluationTaskRun</code> operation to assess how well your new parameters achieved your goals (such as improving the quality of your machine learning transform, or making it more cost-effective).</p>',
      successDescription: 'Success',
    })
    .input(UpdateMLTransformRequestSchema)
    .output(UpdateMLTransformResponseSchema),
  postXAmzTargetAWSGlueUpdatePartition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.UpdatePartition',
      description: 'Updates a partition.',
      successDescription: 'Success',
    })
    .input(UpdatePartitionRequestSchema)
    .output(UpdatePartitionResponseSchema),
  postXAmzTargetAWSGlueUpdateRegistry: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.UpdateRegistry',
      description:
        'Updates an existing registry which is used to hold a collection of schemas. The updated properties relate to the registry, and do not modify any of the schemas within the registry. ',
      successDescription: 'Success',
    })
    .input(UpdateRegistryInputSchema)
    .output(UpdateRegistryResponseSchema),
  postXAmzTargetAWSGlueUpdateSchema: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.UpdateSchema',
      description:
        '<p>Updates the description, compatibility setting, or version checkpoint for a schema set.</p> <p>For updating the compatibility setting, the call will not validate compatibility for the entire set of schema versions with the new compatibility setting. If the value for <code>Compatibility</code> is provided, the <code>VersionNumber</code> (a checkpoint) is also required. The API will validate the checkpoint version number for consistency.</p> <p>If the value for the <code>VersionNumber</code> (checkpoint) is provided, <code>Compatibility</code> is optional and this can be used to set/reset a checkpoint for the schema.</p> <p>This update will happen only if the schema is in the AVAILABLE state.</p>',
      successDescription: 'Success',
    })
    .input(UpdateSchemaInputSchema)
    .output(UpdateSchemaResponseSchema),
  postXAmzTargetAWSGlueUpdateSourceControlFromJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.UpdateSourceControlFromJob',
      description:
        '<p>Synchronizes a job to the source control repository. This operation takes the job artifacts from the Glue internal stores and makes a commit to the remote repository that is configured on the job.</p> <p>This API supports optional parameters which take in the repository information.</p>',
      successDescription: 'Success',
    })
    .input(UpdateSourceControlFromJobRequestSchema)
    .output(UpdateSourceControlFromJobResponseSchema),
  postXAmzTargetAWSGlueUpdateTable: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.UpdateTable',
      description: 'Updates a metadata table in the Data Catalog.',
      successDescription: 'Success',
    })
    .input(UpdateTableRequestSchema)
    .output(UpdateTableResponseSchema),
  postXAmzTargetAWSGlueUpdateTrigger: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.UpdateTrigger',
      description: 'Updates a trigger definition.',
      successDescription: 'Success',
    })
    .input(UpdateTriggerRequestSchema)
    .output(UpdateTriggerResponseSchema),
  postXAmzTargetAWSGlueUpdateUserDefinedFunction: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.UpdateUserDefinedFunction',
      description: 'Updates an existing function definition in the Data Catalog.',
      successDescription: 'Success',
    })
    .input(UpdateUserDefinedFunctionRequestSchema)
    .output(UpdateUserDefinedFunctionResponseSchema),
  postXAmzTargetAWSGlueUpdateWorkflow: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSGlue.UpdateWorkflow',
      description: 'Updates an existing workflow.',
      successDescription: 'Success',
    })
    .input(UpdateWorkflowRequestSchema)
    .output(UpdateWorkflowResponseSchema),
}

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1AudioSpeech = os.postV1AudioSpeech.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Models = os.getV1Models.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ModelsModelId = os.getV1ModelsModelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ModelsModelId = os.deleteV1ModelsModelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Responses = os.postV1Responses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ResponsesInputTokens = os.postV1ResponsesInputTokens.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ClientSessions = os.postV1ClientSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ServiceAccounts = os.getV1ServiceAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ServiceAccounts = os.postV1ServiceAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ServiceAccountsAssignableRoles = os.getV1ServiceAccountsAssignableRoles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ServiceAccountsServiceAccountId = os.getV1ServiceAccountsServiceAccountId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ServiceAccountsServiceAccountId =
  os.deleteV1ServiceAccountsServiceAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ServiceAccountsServiceAccountId =
  os.patchV1ServiceAccountsServiceAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ServiceAccountsServiceAccountIdRoles =
  os.getV1ServiceAccountsServiceAccountIdRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ServiceAccountsServiceAccountIdRoles =
  os.putV1ServiceAccountsServiceAccountIdRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Conversations = os.getV1Conversations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Conversations = os.postV1Conversations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConversationsConversationId = os.getV1ConversationsConversationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConversationsConversationId = os.postV1ConversationsConversationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ConversationsConversationId = os.deleteV1ConversationsConversationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConversationsConversationIdHistory =
  os.getV1ConversationsConversationIdHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConversationsConversationIdMessages =
  os.getV1ConversationsConversationIdMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConversationsConversationIdRestart =
  os.postV1ConversationsConversationIdRestart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Agents = os.getV1Agents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Agents = os.postV1Agents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AgentsPages = os.getV1AgentsPages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AgentsAgentId = os.getV1AgentsAgentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1AgentsAgentId = os.deleteV1AgentsAgentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1AgentsAgentId = os.patchV1AgentsAgentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1AgentsAgentIdVersion = os.patchV1AgentsAgentIdVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AgentsAgentIdVersions = os.getV1AgentsAgentIdVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AgentsAgentIdVersionsVersion = os.getV1AgentsAgentIdVersionsVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AgentsAgentIdAliases = os.getV1AgentsAgentIdAliases.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1AgentsAgentIdAliases = os.putV1AgentsAgentIdAliases.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1AgentsAgentIdAliases = os.deleteV1AgentsAgentIdAliases.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConversationsStream = os.postV1ConversationsStream.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConversationsConversationIdStream =
  os.postV1ConversationsConversationIdStream.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConversationsConversationIdRestartStream =
  os.postV1ConversationsConversationIdRestartStream.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Files = os.getV1Files.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Files = os.postV1Files.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1FilesFileId = os.getV1FilesFileId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1FilesFileId = os.deleteV1FilesFileId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1FilesFileIdContent = os.getV1FilesFileIdContent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1FilesFileIdUrl = os.getV1FilesFileIdUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1FineTuningModelsModelId = os.patchV1FineTuningModelsModelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1FineTuningModelsModelIdArchive = os.postV1FineTuningModelsModelIdArchive.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1FineTuningModelsModelIdArchive =
  os.deleteV1FineTuningModelsModelIdArchive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BatchJobs = os.getV1BatchJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1BatchJobs = os.postV1BatchJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BatchJobsJobId = os.getV1BatchJobsJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1BatchJobsJobId = os.deleteV1BatchJobsJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1BatchJobsJobIdCancel = os.postV1BatchJobsJobIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ChatCompletions = os.postV1ChatCompletions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1FimCompletions = os.postV1FimCompletions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AgentsCompletions = os.postV1AgentsCompletions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Embeddings = os.postV1Embeddings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Moderations = os.postV1Moderations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ChatModerations = os.postV1ChatModerations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Ocr = os.postV1Ocr.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Classifications = os.postV1Classifications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ChatClassifications = os.postV1ChatClassifications.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AudioTranscriptions = os.postV1AudioTranscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AudioTranscriptionsStream = os.postV1AudioTranscriptionsStream.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Libraries = os.getV1Libraries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Libraries = os.postV1Libraries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1LibrariesLibraryId = os.getV1LibrariesLibraryId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1LibrariesLibraryId = os.putV1LibrariesLibraryId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1LibrariesLibraryId = os.deleteV1LibrariesLibraryId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1LibrariesLibraryId = os.patchV1LibrariesLibraryId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1LibrariesLibraryIdDocuments = os.getV1LibrariesLibraryIdDocuments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1LibrariesLibraryIdDocuments = os.postV1LibrariesLibraryIdDocuments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1LibrariesLibraryIdDocumentsDocumentId =
  os.getV1LibrariesLibraryIdDocumentsDocumentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1LibrariesLibraryIdDocumentsDocumentId =
  os.putV1LibrariesLibraryIdDocumentsDocumentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1LibrariesLibraryIdDocumentsDocumentId =
  os.deleteV1LibrariesLibraryIdDocumentsDocumentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1LibrariesLibraryIdDocumentsDocumentId =
  os.patchV1LibrariesLibraryIdDocumentsDocumentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1LibrariesLibraryIdDocumentsDocumentIdTextContent =
  os.getV1LibrariesLibraryIdDocumentsDocumentIdTextContent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1LibrariesLibraryIdDocumentsDocumentIdStatus =
  os.getV1LibrariesLibraryIdDocumentsDocumentIdStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1LibrariesLibraryIdDocumentsDocumentIdSignedUrl =
  os.getV1LibrariesLibraryIdDocumentsDocumentIdSignedUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1LibrariesLibraryIdDocumentsDocumentIdExtractedTextSignedUrl =
  os.getV1LibrariesLibraryIdDocumentsDocumentIdExtractedTextSignedUrl.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV1LibrariesLibraryIdDocumentsDocumentIdReprocess =
  os.postV1LibrariesLibraryIdDocumentsDocumentIdReprocess.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1LibrariesLibraryIdShare = os.getV1LibrariesLibraryIdShare.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1LibrariesLibraryIdShare = os.putV1LibrariesLibraryIdShare.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1LibrariesLibraryIdShare = os.deleteV1LibrariesLibraryIdShare.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ObservabilityDatasets = os.getV1ObservabilityDatasets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ObservabilityDatasets = os.postV1ObservabilityDatasets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ObservabilityDatasetsDatasetId = os.getV1ObservabilityDatasetsDatasetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ObservabilityDatasetsDatasetId =
  os.deleteV1ObservabilityDatasetsDatasetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ObservabilityDatasetsDatasetId =
  os.patchV1ObservabilityDatasetsDatasetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObservabilityDatasetsDatasetIdRecords =
  os.getV1ObservabilityDatasetsDatasetIdRecords.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ObservabilityDatasetsDatasetIdRecords =
  os.postV1ObservabilityDatasetsDatasetIdRecords.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ObservabilityDatasetsDatasetIdRecordsBulk =
  os.postV1ObservabilityDatasetsDatasetIdRecordsBulk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ObservabilityDatasetsDatasetIdImportsFromFile =
  os.postV1ObservabilityDatasetsDatasetIdImportsFromFile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ObservabilityDatasetsDatasetIdImportsFromSpans =
  os.postV1ObservabilityDatasetsDatasetIdImportsFromSpans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ObservabilityDatasetsDatasetIdImportsFromDataset =
  os.postV1ObservabilityDatasetsDatasetIdImportsFromDataset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObservabilityDatasetsDatasetIdExportsToJsonl =
  os.getV1ObservabilityDatasetsDatasetIdExportsToJsonl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObservabilityDatasetsDatasetIdTasksTaskId =
  os.getV1ObservabilityDatasetsDatasetIdTasksTaskId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObservabilityDatasetsDatasetIdTasks =
  os.getV1ObservabilityDatasetsDatasetIdTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObservabilityDatasetRecordsDatasetRecordId =
  os.getV1ObservabilityDatasetRecordsDatasetRecordId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ObservabilityDatasetRecordsDatasetRecordId =
  os.deleteV1ObservabilityDatasetRecordsDatasetRecordId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ObservabilityDatasetRecordsBulkDelete =
  os.postV1ObservabilityDatasetRecordsBulkDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ObservabilityDatasetRecordsDatasetRecordIdPayload =
  os.putV1ObservabilityDatasetRecordsDatasetRecordIdPayload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ObservabilityDatasetRecordsDatasetRecordIdProperties =
  os.putV1ObservabilityDatasetRecordsDatasetRecordIdProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObservabilityPipelines = os.getV1ObservabilityPipelines.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ObservabilityPipelines = os.postV1ObservabilityPipelines.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ObservabilityPipelinesPipelineId =
  os.getV1ObservabilityPipelinesPipelineId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ObservabilityPipelinesPipelineId =
  os.putV1ObservabilityPipelinesPipelineId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ObservabilityPipelinesPipelineId =
  os.deleteV1ObservabilityPipelinesPipelineId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ObservabilityLogsSearch = os.postV1ObservabilityLogsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ObservabilityTracesSearch = os.postV1ObservabilityTracesSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ObservabilityTracesAggregate = os.postV1ObservabilityTracesAggregate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ObservabilitySpansSearch = os.postV1ObservabilitySpansSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ObservabilitySpansAggregate = os.postV1ObservabilitySpansAggregate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ObservabilitySpansEvaluationsAggregate =
  os.postV1ObservabilitySpansEvaluationsAggregate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ObservabilitySpansEvaluationsSearch =
  os.postV1ObservabilitySpansEvaluationsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ObservabilitySpansEvaluationsSearchLatest =
  os.postV1ObservabilitySpansEvaluationsSearchLatest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ObservabilityPipelineResultsSearch =
  os.postV1ObservabilityPipelineResultsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObservabilityPipelinesPipelineIdResultsFields =
  os.getV1ObservabilityPipelinesPipelineIdResultsFields.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObservabilityTracesFields = os.getV1ObservabilityTracesFields.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ObservabilityTracesTraceId = os.getV1ObservabilityTracesTraceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ObservabilityTracesTraceIdSpans = os.getV1ObservabilityTracesTraceIdSpans.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ObservabilityLogsFields = os.getV1ObservabilityLogsFields.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ObservabilitySpansFields = os.getV1ObservabilitySpansFields.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ObservabilitySpansEvaluationsFields =
  os.getV1ObservabilitySpansEvaluationsFields.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObservabilityTracesFieldsFieldNameOptions =
  os.getV1ObservabilityTracesFieldsFieldNameOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObservabilityLogsFieldsFieldNameOptions =
  os.getV1ObservabilityLogsFieldsFieldNameOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObservabilitySpansFieldsFieldNameOptions =
  os.getV1ObservabilitySpansFieldsFieldNameOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObservabilitySpansEvaluationsFieldsFieldNameOptions =
  os.getV1ObservabilitySpansEvaluationsFieldsFieldNameOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObservabilityTracesTraceIdSpansSpanId =
  os.getV1ObservabilityTracesTraceIdSpansSpanId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObservabilityProjects = os.getV1ObservabilityProjects.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ObservabilityProjectsProjectSlug =
  os.getV1ObservabilityProjectsProjectSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObservabilityProjectsProjectSlugEvaluationsV2 =
  os.getV1ObservabilityProjectsProjectSlugEvaluationsV2.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObservabilityEvaluationsV2EvaluationSlug =
  os.getV1ObservabilityEvaluationsV2EvaluationSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ObservabilityEvaluationsV2EvaluationSlugRunsSearch =
  os.postV1ObservabilityEvaluationsV2EvaluationSlugRunsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ObservabilityEvaluationRunsV2Search =
  os.postV1ObservabilityEvaluationRunsV2Search.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObservabilityEvaluationRunsV2RunId =
  os.getV1ObservabilityEvaluationRunsV2RunId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObservabilityEvaluationRunsV2RunIdStatistics =
  os.getV1ObservabilityEvaluationRunsV2RunIdStatistics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ObservabilityEvaluationRunsV2RunIdStatisticsCompute =
  os.postV1ObservabilityEvaluationRunsV2RunIdStatisticsCompute.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObservabilityEvaluationRunsV2RunIdRecordsRecordId =
  os.getV1ObservabilityEvaluationRunsV2RunIdRecordsRecordId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ObservabilityEvaluationRunsV2RunIdRecordsSearch =
  os.postV1ObservabilityEvaluationRunsV2RunIdRecordsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObservabilityOptimizations = os.getV1ObservabilityOptimizations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ObservabilityOptimizationsOptimizationId =
  os.getV1ObservabilityOptimizationsOptimizationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObservabilityOptimizationsOptimizationIdTrials =
  os.getV1ObservabilityOptimizationsOptimizationIdTrials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObservabilityScorers = os.getV1ObservabilityScorers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ObservabilityScorers = os.postV1ObservabilityScorers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ObservabilityScorersScorerSlug = os.getV1ObservabilityScorersScorerSlug.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1ObservabilityScorersScorerSlug =
  os.patchV1ObservabilityScorersScorerSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Connectors = os.getV1Connectors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Connectors = os.postV1Connectors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConnectorsConnectorIdOrNameAuthUrl =
  os.getV1ConnectorsConnectorIdOrNameAuthUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ConnectorsConnectorIdShare = os.putV1ConnectorsConnectorIdShare.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ConnectorsConnectorIdShare = os.deleteV1ConnectorsConnectorIdShare.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ConnectorsConnectorIdOrganizationShare =
  os.putV1ConnectorsConnectorIdOrganizationShare.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ConnectorsConnectorIdOrganizationShare =
  os.deleteV1ConnectorsConnectorIdOrganizationShare.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectorsConnectorIdConsumerScopeActivate =
  os.postV1ConnectorsConnectorIdConsumerScopeActivate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectorsConnectorIdConsumerScopeDeactivate =
  os.postV1ConnectorsConnectorIdConsumerScopeDeactivate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectorsConnectorIdOrNameToolsToolNameCall =
  os.postV1ConnectorsConnectorIdOrNameToolsToolNameCall.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConnectorsConnectorIdOrNameTools =
  os.getV1ConnectorsConnectorIdOrNameTools.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConnectorsConnectorIdOrNameAuthenticationMethods =
  os.getV1ConnectorsConnectorIdOrNameAuthenticationMethods.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConnectorsConnectorIdOrNameOrganizationCredentials =
  os.getV1ConnectorsConnectorIdOrNameOrganizationCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConnectorsConnectorIdOrNameWorkspaceCredentials =
  os.getV1ConnectorsConnectorIdOrNameWorkspaceCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConnectorsConnectorIdOrNameUserCredentials =
  os.getV1ConnectorsConnectorIdOrNameUserCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ConnectorsConnectorIdOrNameUserCredentials =
  os.deleteV1ConnectorsConnectorIdOrNameUserCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectorsConnectorIdOrNameConsumerScopeCredentials =
  os.postV1ConnectorsConnectorIdOrNameConsumerScopeCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ConnectorsConnectorIdOrNameConsumerScopeCredentials =
  os.patchV1ConnectorsConnectorIdOrNameConsumerScopeCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsCredentialsName =
  os.deleteV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsCredentialsName.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1ConnectorsConnectorIdOrNameIdOrName =
  os.getV1ConnectorsConnectorIdOrNameIdOrName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ConnectorsConnectorIdId = os.deleteV1ConnectorsConnectorIdId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1ConnectorsConnectorIdId = os.patchV1ConnectorsConnectorIdId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AudioVoices = os.getV1AudioVoices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AudioVoices = os.postV1AudioVoices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AudioVoicesVoiceId = os.getV1AudioVoicesVoiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1AudioVoicesVoiceId = os.deleteV1AudioVoicesVoiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1AudioVoicesVoiceId = os.patchV1AudioVoicesVoiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AudioVoicesVoiceIdSample = os.getV1AudioVoicesVoiceIdSample.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AudioSessions = os.postV1AudioSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AudioSessionsSessionId = os.getV1AudioSessionsSessionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1AudioSessionsSessionId = os.deleteV1AudioSessionsSessionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1AudioSessionsSessionId = os.patchV1AudioSessionsSessionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AudioAgents = os.getV1AudioAgents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AudioAgents = os.postV1AudioAgents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AudioAgentsAgentId = os.getV1AudioAgentsAgentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1AudioAgentsAgentId = os.putV1AudioAgentsAgentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1AudioAgentsAgentId = os.deleteV1AudioAgentsAgentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AudioAgentsAgentIdVersions = os.getV1AudioAgentsAgentIdVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AudioAgentsAgentIdSessions = os.getV1AudioAgentsAgentIdSessions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1WorkflowsExecutionsExecutionId = os.getV1WorkflowsExecutionsExecutionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1WorkflowsExecutionsExecutionIdHistory =
  os.getV1WorkflowsExecutionsExecutionIdHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WorkflowsExecutionsExecutionIdSignals =
  os.postV1WorkflowsExecutionsExecutionIdSignals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WorkflowsExecutionsExecutionIdQueries =
  os.postV1WorkflowsExecutionsExecutionIdQueries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WorkflowsExecutionsExecutionIdTerminate =
  os.postV1WorkflowsExecutionsExecutionIdTerminate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WorkflowsExecutionsTerminate = os.postV1WorkflowsExecutionsTerminate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WorkflowsExecutionsExecutionIdCancel =
  os.postV1WorkflowsExecutionsExecutionIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WorkflowsExecutionsCancel = os.postV1WorkflowsExecutionsCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WorkflowsExecutionsExecutionIdReset =
  os.postV1WorkflowsExecutionsExecutionIdReset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WorkflowsExecutionsExecutionIdUpdates =
  os.postV1WorkflowsExecutionsExecutionIdUpdates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1WorkflowsExecutionsExecutionIdTraceInfo =
  os.getV1WorkflowsExecutionsExecutionIdTraceInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1WorkflowsExecutionsExecutionIdTraceOtel =
  os.getV1WorkflowsExecutionsExecutionIdTraceOtel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1WorkflowsExecutionsExecutionIdTraceSummary =
  os.getV1WorkflowsExecutionsExecutionIdTraceSummary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1WorkflowsExecutionsExecutionIdTraceEvents =
  os.getV1WorkflowsExecutionsExecutionIdTraceEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1WorkflowsExecutionsExecutionIdStream =
  os.getV1WorkflowsExecutionsExecutionIdStream.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1WorkflowsExecutionsExecutionIdLogs =
  os.getV1WorkflowsExecutionsExecutionIdLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1WorkflowsExecutionsExecutionIdLogsStream =
  os.getV1WorkflowsExecutionsExecutionIdLogsStream.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1WorkflowsWorkflowNameMetrics = os.getV1WorkflowsWorkflowNameMetrics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1WorkflowsRuns = os.getV1WorkflowsRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1WorkflowsRunsRunId = os.getV1WorkflowsRunsRunId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1WorkflowsRunsRunIdHistory = os.getV1WorkflowsRunsRunIdHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1WorkflowsSchedules = os.getV1WorkflowsSchedules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WorkflowsSchedules = os.postV1WorkflowsSchedules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1WorkflowsSchedulesScheduleId = os.getV1WorkflowsSchedulesScheduleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1WorkflowsSchedulesScheduleId = os.deleteV1WorkflowsSchedulesScheduleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1WorkflowsSchedulesScheduleId = os.patchV1WorkflowsSchedulesScheduleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WorkflowsSchedulesScheduleIdPause =
  os.postV1WorkflowsSchedulesScheduleIdPause.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WorkflowsSchedulesScheduleIdResume =
  os.postV1WorkflowsSchedulesScheduleIdResume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WorkflowsSchedulesScheduleIdTrigger =
  os.postV1WorkflowsSchedulesScheduleIdTrigger.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1WorkflowsEventsStream = os.getV1WorkflowsEventsStream.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1WorkflowsEventsList = os.getV1WorkflowsEventsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WorkflowsDeploymentsDeploymentIdUnharden =
  os.postV1WorkflowsDeploymentsDeploymentIdUnharden.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1WorkflowsDeployments = os.getV1WorkflowsDeployments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WorkflowsDeployments = os.postV1WorkflowsDeployments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1WorkflowsDeploymentsName = os.getV1WorkflowsDeploymentsName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1WorkflowsDeploymentsName = os.deleteV1WorkflowsDeploymentsName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1WorkflowsDeploymentsName = os.patchV1WorkflowsDeploymentsName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WorkflowsDeploymentsNameStop = os.postV1WorkflowsDeploymentsNameStop.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WorkflowsDeploymentsNameStart = os.postV1WorkflowsDeploymentsNameStart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WorkflowsDeploymentsNameRestart =
  os.postV1WorkflowsDeploymentsNameRestart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1WorkflowsDeploymentsNameWorkers = os.getV1WorkflowsDeploymentsNameWorkers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1WorkflowsDeploymentsNameArchive = os.getV1WorkflowsDeploymentsNameArchive.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WorkflowsDeploymentsArchives = os.postV1WorkflowsDeploymentsArchives.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1WorkflowsDeploymentsNameLogs = os.getV1WorkflowsDeploymentsNameLogs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1WorkflowsDeploymentsNameLogsStream =
  os.getV1WorkflowsDeploymentsNameLogsStream.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Workflows = os.getV1Workflows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1WorkflowsRegistrations = os.getV1WorkflowsRegistrations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WorkflowsWorkflowIdentifierExecute =
  os.postV1WorkflowsWorkflowIdentifierExecute.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WorkflowsRegistrationsWorkflowRegistrationIdExecute =
  os.postV1WorkflowsRegistrationsWorkflowRegistrationIdExecute.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1WorkflowsWorkflowIdentifier = os.getV1WorkflowsWorkflowIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1WorkflowsWorkflowIdentifier = os.putV1WorkflowsWorkflowIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1WorkflowsRegistrationsWorkflowRegistrationId =
  os.getV1WorkflowsRegistrationsWorkflowRegistrationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1WorkflowsArchive = os.putV1WorkflowsArchive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1WorkflowsUnarchive = os.putV1WorkflowsUnarchive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WorkflowsWorkflowIdentifierTags =
  os.postV1WorkflowsWorkflowIdentifierTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1WorkflowsWorkflowIdentifierArchive =
  os.putV1WorkflowsWorkflowIdentifierArchive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1WorkflowsWorkflowIdentifierUnarchive =
  os.putV1WorkflowsWorkflowIdentifierUnarchive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1RagIngestionPipelineConfigurations =
  os.getV1RagIngestionPipelineConfigurations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1RagIngestionPipelineConfigurations =
  os.putV1RagIngestionPipelineConfigurations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1RagIngestionPipelineConfigurationsIdRunInfo =
  os.putV1RagIngestionPipelineConfigurationsIdRunInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ContextSearchIndexes = os.getV1ContextSearchIndexes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ContextSearchIndexes = os.postV1ContextSearchIndexes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ContextSearchIndexesIndexName = os.getV1ContextSearchIndexesIndexName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ContextSearchIndexesIndexName = os.putV1ContextSearchIndexesIndexName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ContextSearchIndexesIndexName =
  os.deleteV1ContextSearchIndexesIndexName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ContextSearchIndexesIndexNameDocuments =
  os.postV1ContextSearchIndexesIndexNameDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ContextSearchIndexesIndexNameDocuments =
  os.deleteV1ContextSearchIndexesIndexNameDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ContextSearchIndexesIndexNameSearch =
  os.postV1ContextSearchIndexesIndexNameSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ContextSearchIndexesIndexNameNavigate =
  os.postV1ContextSearchIndexesIndexNameNavigate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ContextSearchIndexesIndexNameRead =
  os.postV1ContextSearchIndexesIndexNameRead.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ContextSearchIndexesIndexNameGrep =
  os.postV1ContextSearchIndexesIndexNameGrep.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ContextSearchIndexesIndexNameChunksChunkId =
  os.getV1ContextSearchIndexesIndexNameChunksChunkId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ContextSearchIndexesIndexNameSummaryFieldLanguage =
  os.getV1ContextSearchIndexesIndexNameSummaryFieldLanguage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ContextSearchIndexesIndexNameSummaryFieldLanguage =
  os.postV1ContextSearchIndexesIndexNameSummaryFieldLanguage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ContextSearchIndexesIndexNameSummaryFieldLanguage =
  os.putV1ContextSearchIndexesIndexNameSummaryFieldLanguage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Triggers = os.getV1Triggers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Triggers = os.postV1Triggers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1TriggersTriggerId = os.getV1TriggersTriggerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1TriggersTriggerId = os.deleteV1TriggersTriggerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1TriggersTriggerIdEvents = os.getV1TriggersTriggerIdEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Webhooks = os.getV1Webhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Webhooks = os.postV1Webhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1WebhooksWebhookId = os.getV1WebhooksWebhookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1WebhooksWebhookId = os.deleteV1WebhooksWebhookId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1WebhooksWebhookIdSigningSecret = os.getV1WebhooksWebhookIdSigningSecret.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1UsersMe = os.getV1UsersMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1UsersMeOrganizations = os.getV1UsersMeOrganizations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1UsersMeWorkspaces = os.getV1UsersMeWorkspaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Whoami = os.getV1Whoami.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BillingBudget = os.getV1BillingBudget.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BillingSubscription = os.getV1BillingSubscription.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AdminUsageQuery = os.postV1AdminUsageQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AdminSpendingLimits = os.getV1AdminSpendingLimits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AdminSpendingLimits = os.postV1AdminSpendingLimits.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AdminSpendingLimitsApplied = os.getV1AdminSpendingLimitsApplied.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AdminSpendingLimitsLimitId = os.getV1AdminSpendingLimitsLimitId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1AdminSpendingLimitsLimitId = os.deleteV1AdminSpendingLimitsLimitId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1AdminSpendingLimitsLimitId = os.patchV1AdminSpendingLimitsLimitId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AdminSpendingLimitsLimitIdApiKeys =
  os.getV1AdminSpendingLimitsLimitIdApiKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AdminSpendingLimitsLimitIdUsers = os.getV1AdminSpendingLimitsLimitIdUsers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AdminUsers = os.getV1AdminUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AdminUsers = os.postV1AdminUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AdminUsersInvite = os.getV1AdminUsersInvite.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AdminUsersInvite = os.postV1AdminUsersInvite.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1AdminUsersInviteInviteUuid = os.deleteV1AdminUsersInviteInviteUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AdminUsersUserId = os.getV1AdminUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1AdminUsersUserId = os.deleteV1AdminUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1AdminUsersUserId = os.patchV1AdminUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AdminUsersUserIdDeactivate = os.postV1AdminUsersUserIdDeactivate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AdminUsersUserIdReactivate = os.postV1AdminUsersUserIdReactivate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AdminUsersUserIdWorkspaces = os.getV1AdminUsersUserIdWorkspaces.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AdminRoles = os.getV1AdminRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AdminWorkspaces = os.getV1AdminWorkspaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AdminWorkspaces = os.postV1AdminWorkspaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1AdminWorkspacesWorkspaceUuid = os.deleteV1AdminWorkspacesWorkspaceUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1AdminWorkspacesWorkspaceUuid = os.patchV1AdminWorkspacesWorkspaceUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AdminWorkspacesWorkspaceUuidUsers =
  os.getV1AdminWorkspacesWorkspaceUuidUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1AdminWorkspacesWorkspaceUuidUsers =
  os.patchV1AdminWorkspacesWorkspaceUuidUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AdminWorkspacesWorkspaceUuidAddUsers =
  os.postV1AdminWorkspacesWorkspaceUuidAddUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1AdminWorkspacesWorkspaceUuidRemoveUsers =
  os.deleteV1AdminWorkspacesWorkspaceUuidRemoveUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AdminRateLimit = os.getV1AdminRateLimit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AdminSpendLimit = os.getV1AdminSpendLimit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AdminSpendLimit = os.postV1AdminSpendLimit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AdminUsage = os.getV1AdminUsage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AdminAuditLogs = os.getV1AdminAuditLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AdminUserGroups = os.getV1AdminUserGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AdminUserGroups = os.postV1AdminUserGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AdminUserGroupsProvisionWorkspace =
  os.postV1AdminUserGroupsProvisionWorkspace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AdminUserGroupsGroupUuid = os.getV1AdminUserGroupsGroupUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1AdminUserGroupsGroupUuid = os.deleteV1AdminUserGroupsGroupUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1AdminUserGroupsGroupUuid = os.patchV1AdminUserGroupsGroupUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AdminUserGroupsGroupUuidMembers = os.getV1AdminUserGroupsGroupUuidMembers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AdminUserGroupsGroupUuidMembers =
  os.postV1AdminUserGroupsGroupUuidMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1AdminUserGroupsGroupUuidMembers =
  os.deleteV1AdminUserGroupsGroupUuidMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AdminUserGroupsGroupUuidWorkspaces =
  os.getV1AdminUserGroupsGroupUuidWorkspaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AdminUserGroupsGroupUuidWorkspaces =
  os.postV1AdminUserGroupsGroupUuidWorkspaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuid =
  os.deleteV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuid =
  os.patchV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1AdminUserGroupsGroupUuidOrganizationRole =
  os.patchV1AdminUserGroupsGroupUuidOrganizationRole.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AdminApiKeys = os.getV1AdminApiKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AdminApiKeys = os.postV1AdminApiKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1AdminApiKeysKeyId = os.deleteV1AdminApiKeysKeyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AdminScimSync = os.postV1AdminScimSync.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AdminScimSyncRunId = os.getV1AdminScimSyncRunId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AdminAnalyticsVibeWorkUsageByUserStats =
  os.getV1AdminAnalyticsVibeWorkUsageByUserStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AdminAnalyticsVibeWorkUsageByAgentStats =
  os.getV1AdminAnalyticsVibeWorkUsageByAgentStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AdminAnalyticsVibeWorkUsageByTimeStats =
  os.getV1AdminAnalyticsVibeWorkUsageByTimeStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AdminAnalyticsVibeCodeUsageByWorkspace =
  os.getV1AdminAnalyticsVibeCodeUsageByWorkspace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AdminAnalyticsVibeCodeUsageByOrganization =
  os.getV1AdminAnalyticsVibeCodeUsageByOrganization.handler(async ({ input }) => { throw new Error('Not implemented') })

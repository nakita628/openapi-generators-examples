import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1AnnotationConfigs = os.getV1AnnotationConfigs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AnnotationConfigs = os.postV1AnnotationConfigs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AnnotationConfigsConfigIdentifier =
  os.getV1AnnotationConfigsConfigIdentifier.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1AnnotationConfigsConfigId = os.putV1AnnotationConfigsConfigId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1AnnotationConfigsConfigId = os.deleteV1AnnotationConfigsConfigId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsProjectIdentifierAnnotationConfigs =
  os.getV1ProjectsProjectIdentifierAnnotationConfigs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ProjectsProjectIdentifierAnnotationConfigs =
  os.putV1ProjectsProjectIdentifierAnnotationConfigs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifier =
  os.putV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifier.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifier =
  os.deleteV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifier.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1ProjectsProjectIdentifierSpanAnnotations =
  os.getV1ProjectsProjectIdentifierSpanAnnotations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ProjectsProjectIdentifierSpanAnnotations =
  os.deleteV1ProjectsProjectIdentifierSpanAnnotations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsProjectIdentifierTraceAnnotations =
  os.getV1ProjectsProjectIdentifierTraceAnnotations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ProjectsProjectIdentifierTraceAnnotations =
  os.deleteV1ProjectsProjectIdentifierTraceAnnotations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsProjectIdentifierSessionAnnotations =
  os.getV1ProjectsProjectIdentifierSessionAnnotations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ProjectsProjectIdentifierSessionAnnotations =
  os.deleteV1ProjectsProjectIdentifierSessionAnnotations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DatasetLabels = os.getV1DatasetLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DatasetLabels = os.postV1DatasetLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DatasetLabelsLabelId = os.getV1DatasetLabelsLabelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1DatasetLabelsLabelId = os.deleteV1DatasetLabelsLabelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1DatasetLabelsLabelId = os.patchV1DatasetLabelsLabelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1DatasetsDatasetIdentifierLabels = os.getV1DatasetsDatasetIdentifierLabels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1DatasetsDatasetIdentifierLabels = os.putV1DatasetsDatasetIdentifierLabels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1DatasetsDatasetIdentifierLabelsLabelId =
  os.putV1DatasetsDatasetIdentifierLabelsLabelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1DatasetsDatasetIdentifierLabelsLabelId =
  os.deleteV1DatasetsDatasetIdentifierLabelsLabelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Datasets = os.getV1Datasets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DatasetsId = os.getV1DatasetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1DatasetsId = os.deleteV1DatasetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DatasetsIdVersions = os.getV1DatasetsIdVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DatasetsUpload = os.postV1DatasetsUpload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DatasetsIdExamples = os.getV1DatasetsIdExamples.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1DatasetsIdExamples = os.deleteV1DatasetsIdExamples.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1DatasetsDatasetIdentifierSplits = os.getV1DatasetsDatasetIdentifierSplits.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DatasetsDatasetIdentifierSplits =
  os.postV1DatasetsDatasetIdentifierSplits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1DatasetsDatasetIdentifierSplitsSplitId =
  os.deleteV1DatasetsDatasetIdentifierSplitsSplitId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1DatasetsDatasetIdentifierSplitsSplitId =
  os.patchV1DatasetsDatasetIdentifierSplitsSplitId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DatasetsIdCsv = os.getV1DatasetsIdCsv.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DatasetsIdJsonl = os.getV1DatasetsIdJsonl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DatasetsIdJsonlOpenaiFt = os.getV1DatasetsIdJsonlOpenaiFt.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1DatasetsIdJsonlOpenaiEvals = os.getV1DatasetsIdJsonlOpenaiEvals.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1DatasetsDatasetIdExperiments = os.getV1DatasetsDatasetIdExperiments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DatasetsDatasetIdExperiments = os.postV1DatasetsDatasetIdExperiments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ExperimentsExperimentId = os.getV1ExperimentsExperimentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ExperimentsExperimentId = os.deleteV1ExperimentsExperimentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1ExperimentsExperimentId = os.patchV1ExperimentsExperimentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ExperimentsExperimentIdIncompleteRuns =
  os.getV1ExperimentsExperimentIdIncompleteRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ExperimentsExperimentIdJson = os.getV1ExperimentsExperimentIdJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ExperimentsExperimentIdCsv = os.getV1ExperimentsExperimentIdCsv.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ExperimentsExperimentIdTags = os.getV1ExperimentsExperimentIdTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ExperimentsExperimentIdTags = os.postV1ExperimentsExperimentIdTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ExperimentsExperimentIdTagsTagIdentifier =
  os.deleteV1ExperimentsExperimentIdTagsTagIdentifier.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ExperimentsExperimentIdRuns = os.getV1ExperimentsExperimentIdRuns.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ExperimentsExperimentIdRuns = os.postV1ExperimentsExperimentIdRuns.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ExperimentsExperimentIdIncompleteEvaluations =
  os.getV1ExperimentsExperimentIdIncompleteEvaluations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ExperimentEvaluations = os.postV1ExperimentEvaluations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsProjectIdentifierTraces = os.getV1ProjectsProjectIdentifierTraces.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ProjectsProjectIdentifierTraces =
  os.deleteV1ProjectsProjectIdentifierTraces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1TraceAnnotations = os.postV1TraceAnnotations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1TraceNotes = os.postV1TraceNotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1TracesTransfer = os.postV1TracesTransfer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1TracesTraceIdentifier = os.deleteV1TracesTraceIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsProjectIdentifierSpansOtlpv1 =
  os.getV1ProjectsProjectIdentifierSpansOtlpv1.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsProjectIdentifierSpans = os.getV1ProjectsProjectIdentifierSpans.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ProjectsProjectIdentifierSpans = os.postV1ProjectsProjectIdentifierSpans.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SpanAnnotations = os.postV1SpanAnnotations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SpanNotes = os.postV1SpanNotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SpansSpanIdentifier = os.getV1SpansSpanIdentifier.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1SpansSpanIdentifier = os.deleteV1SpansSpanIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Prompts = os.getV1Prompts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Prompts = os.postV1Prompts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1PromptsPromptIdentifierVersions = os.getV1PromptsPromptIdentifierVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1PromptsPromptIdentifierVersions =
  os.postV1PromptsPromptIdentifierVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1PromptVersionsPromptVersionId = os.getV1PromptVersionsPromptVersionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1PromptsPromptIdentifierTagsTagName =
  os.getV1PromptsPromptIdentifierTagsTagName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1PromptsPromptIdentifierLatest = os.getV1PromptsPromptIdentifierLatest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1PromptVersionsPromptVersionIdTags =
  os.getV1PromptVersionsPromptVersionIdTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PromptVersionsPromptVersionIdTags =
  os.postV1PromptVersionsPromptVersionIdTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1PromptVersionsPromptVersionIdTagsTagName =
  os.deleteV1PromptVersionsPromptVersionIdTagsTagName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1PromptsPromptIdentifier = os.deleteV1PromptsPromptIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1PromptsPromptIdentifier = os.patchV1PromptsPromptIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Projects = os.getV1Projects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Projects = os.postV1Projects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsProjectIdentifier = os.getV1ProjectsProjectIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ProjectsProjectIdentifier = os.putV1ProjectsProjectIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ProjectsProjectIdentifier = os.deleteV1ProjectsProjectIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1ProjectsProjectIdentifierRetention =
  os.patchV1ProjectsProjectIdentifierRetention.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ModelProviders = os.getV1ModelProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1CustomModelProviders = os.getV1CustomModelProviders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1SessionsSessionIdentifier = os.getV1SessionsSessionIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1SessionsSessionIdentifier = os.deleteV1SessionsSessionIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SessionsDelete = os.postV1SessionsDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsProjectIdentifierSessions =
  os.getV1ProjectsProjectIdentifierSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SessionAnnotations = os.postV1SessionAnnotations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SessionNotes = os.postV1SessionNotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DocumentAnnotations = os.postV1DocumentAnnotations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1User = os.getV1User.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Users = os.getV1Users.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Users = os.postV1Users.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1UsersUserId = os.deleteV1UsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1Secrets = os.putV1Secrets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1UserApiKeys = os.getV1UserApiKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1UserApiKeys = os.postV1UserApiKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1UsersApiKeys = os.getV1UsersApiKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1UserApiKeysApiKeyId = os.deleteV1UserApiKeysApiKeyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1SystemApiKeys = os.getV1SystemApiKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SystemApiKeys = os.postV1SystemApiKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1SystemApiKeysApiKeyId = os.deleteV1SystemApiKeysApiKeyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ChatCompletions = os.postV1ChatCompletions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AgentSessions = os.getV1AgentSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AgentSessions = os.postV1AgentSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AgentSessionsSessionId = os.getV1AgentSessionsSessionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1AgentSessionsSessionId = os.patchV1AgentSessionsSessionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AgentSessionsSessionIdMessages = os.getV1AgentSessionsSessionIdMessages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AgentSessionsSessionIdCompact = os.postV1AgentSessionsSessionIdCompact.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AgentSessionsSessionIdToolOutputs =
  os.postV1AgentSessionsSessionIdToolOutputs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AgentSessionsSessionIdToolApprovals =
  os.postV1AgentSessionsSessionIdToolApprovals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AgentSessionsSessionIdChat = os.postV1AgentSessionsSessionIdChat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

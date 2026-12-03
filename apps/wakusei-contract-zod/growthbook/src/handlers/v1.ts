import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Features = os.getV1Features.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Features = os.postV1Features.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1FeaturesId = os.getV1FeaturesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1FeaturesId = os.postV1FeaturesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1FeaturesId = os.deleteV1FeaturesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1FeaturesIdToggle = os.postV1FeaturesIdToggle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1FeaturesIdRevert = os.postV1FeaturesIdRevert.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1FeatureKeys = os.getV1FeatureKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1StaleFeatures = os.getV1StaleFeatures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Revisions = os.getV1Revisions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1FeaturesIdRevisions = os.getV1FeaturesIdRevisions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1FeaturesIdRevisions = os.postV1FeaturesIdRevisions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1FeaturesIdRevisionsLatest = os.getV1FeaturesIdRevisionsLatest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1FeaturesIdRevisionsVersion = os.getV1FeaturesIdRevisionsVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1FeaturesIdRevisionsVersionMetadata =
  os.putV1FeaturesIdRevisionsVersionMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1FeaturesIdRevisionsVersionDefaultValue =
  os.putV1FeaturesIdRevisionsVersionDefaultValue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1FeaturesIdRevisionsVersionPrerequisites =
  os.putV1FeaturesIdRevisionsVersionPrerequisites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1FeaturesIdRevisionsVersionHoldout =
  os.putV1FeaturesIdRevisionsVersionHoldout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1FeaturesIdRevisionsVersionArchive =
  os.putV1FeaturesIdRevisionsVersionArchive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1FeaturesIdRevisionsVersionToggle =
  os.postV1FeaturesIdRevisionsVersionToggle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1FeaturesIdRevisionsVersionRules =
  os.postV1FeaturesIdRevisionsVersionRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1FeaturesIdRevisionsVersionRulesRuleId =
  os.putV1FeaturesIdRevisionsVersionRulesRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1FeaturesIdRevisionsVersionRulesRuleId =
  os.deleteV1FeaturesIdRevisionsVersionRulesRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1FeaturesIdRevisionsVersionRulesReorder =
  os.postV1FeaturesIdRevisionsVersionRulesReorder.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1FeaturesIdRevisionsVersionRulesRuleIdRampSchedule =
  os.putV1FeaturesIdRevisionsVersionRulesRuleIdRampSchedule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1FeaturesIdRevisionsVersionRulesRuleIdRampSchedule =
  os.deleteV1FeaturesIdRevisionsVersionRulesRuleIdRampSchedule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1FeaturesIdRevisionsVersionRequestReview =
  os.postV1FeaturesIdRevisionsVersionRequestReview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1FeaturesIdRevisionsVersionSubmitReview =
  os.postV1FeaturesIdRevisionsVersionSubmitReview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1FeaturesIdRevisionsVersionMergeStatus =
  os.getV1FeaturesIdRevisionsVersionMergeStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1FeaturesIdRevisionsVersionRebase =
  os.postV1FeaturesIdRevisionsVersionRebase.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1FeaturesIdRevisionsVersionPublish =
  os.postV1FeaturesIdRevisionsVersionPublish.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1FeaturesIdRevisionsVersionDiscard =
  os.postV1FeaturesIdRevisionsVersionDiscard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1FeaturesIdRevisionsVersionRevert =
  os.postV1FeaturesIdRevisionsVersionRevert.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Archetypes = os.getV1Archetypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Archetypes = os.postV1Archetypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ArchetypesId = os.getV1ArchetypesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ArchetypesId = os.putV1ArchetypesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ArchetypesId = os.deleteV1ArchetypesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Experiments = os.getV1Experiments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Experiments = os.postV1Experiments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ExperimentsResults = os.getV1ExperimentsResults.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ExperimentsId = os.getV1ExperimentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ExperimentsId = os.postV1ExperimentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ExperimentsId = os.deleteV1ExperimentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ExperimentsIdStartChecklist = os.getV1ExperimentsIdStartChecklist.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ExperimentsIdResults = os.getV1ExperimentsIdResults.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ExperimentsIdArchive = os.postV1ExperimentsIdArchive.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ExperimentsIdUnarchive = os.postV1ExperimentsIdUnarchive.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ExperimentsIdStart = os.postV1ExperimentsIdStart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ExperimentsIdStartChecklistManualComplete =
  os.postV1ExperimentsIdStartChecklistManualComplete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ExperimentsIdStop = os.postV1ExperimentsIdStop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ExperimentsIdSchedule = os.putV1ExperimentsIdSchedule.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ExperimentsIdModifyTemporaryRollout =
  os.postV1ExperimentsIdModifyTemporaryRollout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ExperimentsIdSnapshot = os.postV1ExperimentsIdSnapshot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ExperimentsIdVariationVariationIdScreenshotUpload =
  os.postV1ExperimentsIdVariationVariationIdScreenshotUpload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ExperimentsIdVariationVariationIdScreenshot =
  os.deleteV1ExperimentsIdVariationVariationIdScreenshot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ExperimentNames = os.getV1ExperimentNames.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ExperimentsIdComment = os.postV1ExperimentsIdComment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ExperimentsIdVisualChangesets = os.getV1ExperimentsIdVisualChangesets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ExperimentsIdVisualChangesets = os.postV1ExperimentsIdVisualChangesets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ContextualBanditsIdCurrent = os.getV1ContextualBanditsIdCurrent.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ContextualBanditsIdSnapshots = os.getV1ContextualBanditsIdSnapshots.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ContextualBanditsIdSnapshotsSnapshotId =
  os.getV1ContextualBanditsIdSnapshotsSnapshotId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ContextualBanditsIdEvents = os.getV1ContextualBanditsIdEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ContextualBanditsIdEventsEventId =
  os.getV1ContextualBanditsIdEventsEventId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ContextualBanditsIdResults = os.getV1ContextualBanditsIdResults.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ContextualBanditsIdStatus = os.getV1ContextualBanditsIdStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ContextualBanditsIdLinkedFeatures =
  os.getV1ContextualBanditsIdLinkedFeatures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ContextualBanditsIdLinkedFeatureFeatureId =
  os.postV1ContextualBanditsIdLinkedFeatureFeatureId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ContextualBanditsIdLinkedFeatureFeatureId =
  os.putV1ContextualBanditsIdLinkedFeatureFeatureId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ContextualBanditsIdLinkedFeatureFeatureId =
  os.deleteV1ContextualBanditsIdLinkedFeatureFeatureId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SnapshotsId = os.getV1SnapshotsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Metrics = os.getV1Metrics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Metrics = os.postV1Metrics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1MetricsId = os.getV1MetricsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1MetricsId = os.putV1MetricsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1MetricsId = os.deleteV1MetricsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1MetricsIdExperiments = os.getV1MetricsIdExperiments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1UsageMetrics = os.getV1UsageMetrics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Segments = os.getV1Segments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Segments = os.postV1Segments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SegmentsId = os.getV1SegmentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SegmentsId = os.postV1SegmentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1SegmentsId = os.deleteV1SegmentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Dimensions = os.getV1Dimensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Dimensions = os.postV1Dimensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DimensionsId = os.getV1DimensionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DimensionsId = os.postV1DimensionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1DimensionsId = os.deleteV1DimensionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Projects = os.getV1Projects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Projects = os.postV1Projects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsId = os.getV1ProjectsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ProjectsId = os.putV1ProjectsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ProjectsId = os.deleteV1ProjectsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Environments = os.getV1Environments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Environments = os.postV1Environments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1EnvironmentsId = os.putV1EnvironmentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1EnvironmentsId = os.deleteV1EnvironmentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Attributes = os.getV1Attributes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Attributes = os.postV1Attributes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1AttributesProperty = os.putV1AttributesProperty.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1AttributesProperty = os.deleteV1AttributesProperty.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1SdkConnections = os.getV1SdkConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SdkConnections = os.postV1SdkConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SdkConnectionsId = os.getV1SdkConnectionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1SdkConnectionsId = os.putV1SdkConnectionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1SdkConnectionsId = os.deleteV1SdkConnectionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SdkConnectionsLookupKey = os.getV1SdkConnectionsLookupKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1SdkConnectionsRevisions = os.getV1SdkConnectionsRevisions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1SdkConnectionsRevisionsId = os.getV1SdkConnectionsRevisionsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SdkConnectionsRevisionsId = os.postV1SdkConnectionsRevisionsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1SdkConnectionsRevisionsIdLatest = os.getV1SdkConnectionsRevisionsIdLatest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1SdkConnectionsRevisionsIdVersion =
  os.getV1SdkConnectionsRevisionsIdVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SdkConnectionsRevisionsIdVersionMergeStatus =
  os.getV1SdkConnectionsRevisionsIdVersionMergeStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1SdkConnectionsRevisionsIdVersionSettings =
  os.putV1SdkConnectionsRevisionsIdVersionSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1SdkConnectionsRevisionsIdVersionArchive =
  os.putV1SdkConnectionsRevisionsIdVersionArchive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SdkConnectionsRevisionsIdVersionWebhooks =
  os.postV1SdkConnectionsRevisionsIdVersionWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1SdkConnectionsRevisionsIdVersionWebhooksWebhookId =
  os.putV1SdkConnectionsRevisionsIdVersionWebhooksWebhookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1SdkConnectionsRevisionsIdVersionWebhooksWebhookId =
  os.deleteV1SdkConnectionsRevisionsIdVersionWebhooksWebhookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SdkConnectionsRevisionsIdVersionRequestReview =
  os.postV1SdkConnectionsRevisionsIdVersionRequestReview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SdkConnectionsRevisionsIdVersionSubmitReview =
  os.postV1SdkConnectionsRevisionsIdVersionSubmitReview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SdkConnectionsRevisionsIdVersionRecallReview =
  os.postV1SdkConnectionsRevisionsIdVersionRecallReview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SdkConnectionsRevisionsIdVersionUndoReview =
  os.postV1SdkConnectionsRevisionsIdVersionUndoReview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SdkConnectionsRevisionsIdVersionReopen =
  os.postV1SdkConnectionsRevisionsIdVersionReopen.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SdkConnectionsRevisionsIdVersionSchedulePublish =
  os.postV1SdkConnectionsRevisionsIdVersionSchedulePublish.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SdkConnectionsRevisionsIdVersionRebase =
  os.postV1SdkConnectionsRevisionsIdVersionRebase.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SdkConnectionsRevisionsIdVersionPublish =
  os.postV1SdkConnectionsRevisionsIdVersionPublish.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SdkConnectionsRevisionsIdVersionDiscard =
  os.postV1SdkConnectionsRevisionsIdVersionDiscard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SdkConnectionsRevisionsIdVersionRevert =
  os.postV1SdkConnectionsRevisionsIdVersionRevert.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DataSources = os.getV1DataSources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DataSources = os.postV1DataSources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DataSourcesId = os.getV1DataSourcesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DataSourcesId = os.postV1DataSourcesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1DataSourcesId = os.deleteV1DataSourcesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DataSourcesDataSourceIdInformationSchema =
  os.getV1DataSourcesDataSourceIdInformationSchema.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DataSourcesIdInformationSchemaRefresh =
  os.postV1DataSourcesIdInformationSchemaRefresh.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DataSourcesIdSqlSearchTables = os.postV1DataSourcesIdSqlSearchTables.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DataSourcesIdSqlTableSchema = os.postV1DataSourcesIdSqlTableSchema.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DataSourcesIdSqlPreviewValues = os.postV1DataSourcesIdSqlPreviewValues.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DataSourcesIdSqlRunQuery = os.postV1DataSourcesIdSqlRunQuery.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1VisualChangesetsId = os.getV1VisualChangesetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1VisualChangesetsId = os.putV1VisualChangesetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1VisualChangesetsIdVisualChange = os.postV1VisualChangesetsIdVisualChange.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1VisualChangesetsIdVisualChangeVisualChangeId =
  os.putV1VisualChangesetsIdVisualChangeVisualChangeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SavedGroups = os.getV1SavedGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SavedGroups = os.postV1SavedGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SavedGroupsRevisions = os.getV1SavedGroupsRevisions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1SavedGroupsId = os.getV1SavedGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SavedGroupsId = os.postV1SavedGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1SavedGroupsId = os.deleteV1SavedGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SavedGroupsIdArchive = os.postV1SavedGroupsIdArchive.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SavedGroupsIdUnarchive = os.postV1SavedGroupsIdUnarchive.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1SavedGroupsIdReferences = os.getV1SavedGroupsIdReferences.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1SavedGroupsIdUploads = os.getV1SavedGroupsIdUploads.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SavedGroupsIdUploads = os.postV1SavedGroupsIdUploads.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SavedGroupsIdUploadUrl = os.postV1SavedGroupsIdUploadUrl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SavedGroupsIdUploadsVersionLoads =
  os.postV1SavedGroupsIdUploadsVersionLoads.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SavedGroupsIdUploadsVersion = os.getV1SavedGroupsIdUploadsVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1SavedGroupsIdUploadsVersion = os.deleteV1SavedGroupsIdUploadsVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1SavedGroupsRevisionsSavedGroupId =
  os.getV1SavedGroupsRevisionsSavedGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SavedGroupsRevisionsSavedGroupId =
  os.postV1SavedGroupsRevisionsSavedGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SavedGroupsRevisionsSavedGroupIdLatest =
  os.getV1SavedGroupsRevisionsSavedGroupIdLatest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SavedGroupsRevisionsSavedGroupIdVersion =
  os.getV1SavedGroupsRevisionsSavedGroupIdVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1SavedGroupsRevisionsSavedGroupIdVersionMetadata =
  os.putV1SavedGroupsRevisionsSavedGroupIdVersionMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1SavedGroupsRevisionsSavedGroupIdVersionCondition =
  os.putV1SavedGroupsRevisionsSavedGroupIdVersionCondition.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1SavedGroupsRevisionsSavedGroupIdVersionValues =
  os.putV1SavedGroupsRevisionsSavedGroupIdVersionValues.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1SavedGroupsRevisionsSavedGroupIdVersionUploadVersion =
  os.putV1SavedGroupsRevisionsSavedGroupIdVersionUploadVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1SavedGroupsRevisionsSavedGroupIdVersionArchive =
  os.putV1SavedGroupsRevisionsSavedGroupIdVersionArchive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SavedGroupsRevisionsSavedGroupIdVersionItemsAdd =
  os.postV1SavedGroupsRevisionsSavedGroupIdVersionItemsAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SavedGroupsRevisionsSavedGroupIdVersionItemsRemove =
  os.postV1SavedGroupsRevisionsSavedGroupIdVersionItemsRemove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SavedGroupsRevisionsSavedGroupIdVersionRequestReview =
  os.postV1SavedGroupsRevisionsSavedGroupIdVersionRequestReview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SavedGroupsRevisionsSavedGroupIdVersionSubmitReview =
  os.postV1SavedGroupsRevisionsSavedGroupIdVersionSubmitReview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SavedGroupsRevisionsSavedGroupIdVersionRecallReview =
  os.postV1SavedGroupsRevisionsSavedGroupIdVersionRecallReview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SavedGroupsRevisionsSavedGroupIdVersionReopen =
  os.postV1SavedGroupsRevisionsSavedGroupIdVersionReopen.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SavedGroupsRevisionsSavedGroupIdVersionSchedulePublish =
  os.postV1SavedGroupsRevisionsSavedGroupIdVersionSchedulePublish.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SavedGroupsRevisionsSavedGroupIdVersionUndoReview =
  os.postV1SavedGroupsRevisionsSavedGroupIdVersionUndoReview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SavedGroupsRevisionsSavedGroupIdVersionMergeStatus =
  os.getV1SavedGroupsRevisionsSavedGroupIdVersionMergeStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SavedGroupsRevisionsSavedGroupIdVersionRebase =
  os.postV1SavedGroupsRevisionsSavedGroupIdVersionRebase.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SavedGroupsRevisionsSavedGroupIdVersionPublish =
  os.postV1SavedGroupsRevisionsSavedGroupIdVersionPublish.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SavedGroupsRevisionsSavedGroupIdVersionDiscard =
  os.postV1SavedGroupsRevisionsSavedGroupIdVersionDiscard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SavedGroupsRevisionsSavedGroupIdVersionRevert =
  os.postV1SavedGroupsRevisionsSavedGroupIdVersionRevert.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Constants = os.getV1Constants.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Constants = os.postV1Constants.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConstantsRevisions = os.getV1ConstantsRevisions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConstantsKeyReferences = os.getV1ConstantsKeyReferences.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConstantsKey = os.getV1ConstantsKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConstantsKey = os.postV1ConstantsKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ConstantsKey = os.deleteV1ConstantsKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConstantsKeyArchive = os.postV1ConstantsKeyArchive.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConstantsKeyUnarchive = os.postV1ConstantsKeyUnarchive.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConstantsRevisionsKey = os.getV1ConstantsRevisionsKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConstantsRevisionsKey = os.postV1ConstantsRevisionsKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConstantsRevisionsKeyLatest = os.getV1ConstantsRevisionsKeyLatest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConstantsRevisionsKeyVersion = os.getV1ConstantsRevisionsKeyVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ConstantsRevisionsKeyVersionMetadata =
  os.putV1ConstantsRevisionsKeyVersionMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ConstantsRevisionsKeyVersionValue =
  os.putV1ConstantsRevisionsKeyVersionValue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ConstantsRevisionsKeyVersionArchive =
  os.putV1ConstantsRevisionsKeyVersionArchive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConstantsRevisionsKeyVersionRequestReview =
  os.postV1ConstantsRevisionsKeyVersionRequestReview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConstantsRevisionsKeyVersionSubmitReview =
  os.postV1ConstantsRevisionsKeyVersionSubmitReview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConstantsRevisionsKeyVersionRecallReview =
  os.postV1ConstantsRevisionsKeyVersionRecallReview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConstantsRevisionsKeyVersionReopen =
  os.postV1ConstantsRevisionsKeyVersionReopen.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConstantsRevisionsKeyVersionSchedulePublish =
  os.postV1ConstantsRevisionsKeyVersionSchedulePublish.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConstantsRevisionsKeyVersionUndoReview =
  os.postV1ConstantsRevisionsKeyVersionUndoReview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConstantsRevisionsKeyVersionMergeStatus =
  os.getV1ConstantsRevisionsKeyVersionMergeStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConstantsRevisionsKeyVersionRebase =
  os.postV1ConstantsRevisionsKeyVersionRebase.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConstantsRevisionsKeyVersionPublish =
  os.postV1ConstantsRevisionsKeyVersionPublish.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConstantsRevisionsKeyVersionDiscard =
  os.postV1ConstantsRevisionsKeyVersionDiscard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConstantsRevisionsKeyVersionRevert =
  os.postV1ConstantsRevisionsKeyVersionRevert.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Configs = os.getV1Configs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Configs = os.postV1Configs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConfigsRevisions = os.getV1ConfigsRevisions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConfigsKeyReferences = os.getV1ConfigsKeyReferences.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConfigsKeyKeyUsage = os.getV1ConfigsKeyKeyUsage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConfigsKeyLineage = os.getV1ConfigsKeyLineage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConfigsKeySchemaVerify = os.postV1ConfigsKeySchemaVerify.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConfigsKeySchema = os.getV1ConfigsKeySchema.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConfigsKey = os.getV1ConfigsKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConfigsKey = os.postV1ConfigsKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ConfigsKey = os.deleteV1ConfigsKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConfigsKeyArchive = os.postV1ConfigsKeyArchive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConfigsKeyUnarchive = os.postV1ConfigsKeyUnarchive.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConfigsKeyLock = os.postV1ConfigsKeyLock.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConfigsKeyUnlock = os.postV1ConfigsKeyUnlock.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConfigsRevisionsKey = os.getV1ConfigsRevisionsKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConfigsRevisionsKey = os.postV1ConfigsRevisionsKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConfigsRevisionsKeyLatest = os.getV1ConfigsRevisionsKeyLatest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConfigsRevisionsKeyVersion = os.getV1ConfigsRevisionsKeyVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ConfigsRevisionsKeyVersionMetadata =
  os.putV1ConfigsRevisionsKeyVersionMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ConfigsRevisionsKeyVersionValue = os.putV1ConfigsRevisionsKeyVersionValue.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ConfigsRevisionsKeyVersionProperty =
  os.putV1ConfigsRevisionsKeyVersionProperty.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ConfigsRevisionsKeyVersionProperty =
  os.deleteV1ConfigsRevisionsKeyVersionProperty.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ConfigsRevisionsKeyVersionSchema =
  os.putV1ConfigsRevisionsKeyVersionSchema.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ConfigsRevisionsKeyVersionProjection =
  os.putV1ConfigsRevisionsKeyVersionProjection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ConfigsRevisionsKeyVersionProjection =
  os.deleteV1ConfigsRevisionsKeyVersionProjection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ConfigsRevisionsKeyVersionArchive =
  os.putV1ConfigsRevisionsKeyVersionArchive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConfigsRevisionsKeyVersionRequestReview =
  os.postV1ConfigsRevisionsKeyVersionRequestReview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConfigsRevisionsKeyVersionSubmitReview =
  os.postV1ConfigsRevisionsKeyVersionSubmitReview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConfigsRevisionsKeyVersionUndoReview =
  os.postV1ConfigsRevisionsKeyVersionUndoReview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConfigsRevisionsKeyVersionRecallReview =
  os.postV1ConfigsRevisionsKeyVersionRecallReview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConfigsRevisionsKeyVersionReopen =
  os.postV1ConfigsRevisionsKeyVersionReopen.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConfigsRevisionsKeyVersionSchedulePublish =
  os.postV1ConfigsRevisionsKeyVersionSchedulePublish.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConfigsRevisionsKeyVersionMergeStatus =
  os.getV1ConfigsRevisionsKeyVersionMergeStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConfigsRevisionsKeyVersionRebase =
  os.postV1ConfigsRevisionsKeyVersionRebase.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConfigsRevisionsKeyVersionPublish =
  os.postV1ConfigsRevisionsKeyVersionPublish.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConfigsRevisionsKeyVersionDiscard =
  os.postV1ConfigsRevisionsKeyVersionDiscard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConfigsRevisionsKeyVersionRevert =
  os.postV1ConfigsRevisionsKeyVersionRevert.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ReleasesPublishRevisions = os.postV1ReleasesPublishRevisions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1CustomHooks = os.getV1CustomHooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1CustomHooks = os.postV1CustomHooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1CustomHooksTest = os.postV1CustomHooksTest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1CustomHooksId = os.getV1CustomHooksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1CustomHooksId = os.postV1CustomHooksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1CustomHooksId = os.deleteV1CustomHooksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1CustomHooksIdHistory = os.getV1CustomHooksIdHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1CustomHooksIdRevert = os.postV1CustomHooksIdRevert.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Organizations = os.getV1Organizations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Organizations = os.postV1Organizations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1OrganizationsId = os.putV1OrganizationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SdkPayloadKey = os.getV1SdkPayloadKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1FactTables = os.getV1FactTables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1FactTables = os.postV1FactTables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1FactTablesId = os.getV1FactTablesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1FactTablesId = os.postV1FactTablesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1FactTablesId = os.deleteV1FactTablesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1FactTablesFactTableIdFilters = os.getV1FactTablesFactTableIdFilters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1FactTablesFactTableIdFilters = os.postV1FactTablesFactTableIdFilters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1FactTablesFactTableIdFiltersId = os.getV1FactTablesFactTableIdFiltersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1FactTablesFactTableIdFiltersId = os.postV1FactTablesFactTableIdFiltersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1FactTablesFactTableIdFiltersId =
  os.deleteV1FactTablesFactTableIdFiltersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1FactTablesFactTableIdVirtualColumns =
  os.postV1FactTablesFactTableIdVirtualColumns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1FactTablesFactTableIdVirtualColumnsId =
  os.postV1FactTablesFactTableIdVirtualColumnsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1FactTablesFactTableIdVirtualColumnsId =
  os.deleteV1FactTablesFactTableIdVirtualColumnsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1FactTablesIdAggregatedTables = os.getV1FactTablesIdAggregatedTables.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1FactTablesIdAggregatedTablesRefresh =
  os.postV1FactTablesIdAggregatedTablesRefresh.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1FactTablesIdAggregatedTablesRuns =
  os.getV1FactTablesIdAggregatedTablesRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1FactTablesIdAggregatedTablesRunsRunId =
  os.getV1FactTablesIdAggregatedTablesRunsRunId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1FactMetrics = os.getV1FactMetrics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1FactMetrics = os.postV1FactMetrics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1FactMetricsId = os.getV1FactMetricsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1FactMetricsId = os.postV1FactMetricsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1FactMetricsId = os.deleteV1FactMetricsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1FactMetricsIdAnalysis = os.postV1FactMetricsIdAnalysis.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1BulkImportFacts = os.postV1BulkImportFacts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1CodeRefs = os.getV1CodeRefs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1CodeRefs = os.postV1CodeRefs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1CodeRefsId = os.getV1CodeRefsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Members = os.getV1Members.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1MembersIdRole = os.postV1MembersIdRole.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1MembersId = os.deleteV1MembersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1QueriesId = os.getV1QueriesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DataSourcesIdQueries = os.getV1DataSourcesIdQueries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1QueriesIdCancel = os.postV1QueriesIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Settings = os.getV1Settings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1SettingsApprovals = os.putV1SettingsApprovals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Version = os.getV1Version.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Confirmations = os.getV1Confirmations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConfirmationsId = os.getV1ConfirmationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1InformationSchemaTablesTableId = os.getV1InformationSchemaTablesTableId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1InformationSchemaTablesTableIdRefresh =
  os.postV1InformationSchemaTablesTableIdRefresh.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1RampSchedules = os.getV1RampSchedules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1RampSchedules = os.postV1RampSchedules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1RampSchedulesIdActionsStart = os.postV1RampSchedulesIdActionsStart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1RampSchedulesIdActionsPause = os.postV1RampSchedulesIdActionsPause.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1RampSchedulesIdActionsResume = os.postV1RampSchedulesIdActionsResume.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1RampSchedulesIdActionsRetry = os.postV1RampSchedulesIdActionsRetry.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1RampSchedulesIdActionsRollback = os.postV1RampSchedulesIdActionsRollback.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1RampSchedulesIdActionsRestart = os.postV1RampSchedulesIdActionsRestart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1RampSchedulesIdActionsJump = os.postV1RampSchedulesIdActionsJump.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1RampSchedulesIdActionsComplete = os.postV1RampSchedulesIdActionsComplete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1RampSchedulesIdActionsApproveStep =
  os.postV1RampSchedulesIdActionsApproveStep.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1RampSchedulesIdActionsAddTarget =
  os.postV1RampSchedulesIdActionsAddTarget.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1RampSchedulesIdActionsEjectTarget =
  os.postV1RampSchedulesIdActionsEjectTarget.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1RampSchedulesIdActionsAdvance = os.postV1RampSchedulesIdActionsAdvance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1RampSchedulesIdStatus = os.getV1RampSchedulesIdStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1RampSchedulesIdActionsSetMonitoringMode =
  os.postV1RampSchedulesIdActionsSetMonitoringMode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1RampSchedulesIdActionsSetAutoUpdate =
  os.postV1RampSchedulesIdActionsSetAutoUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1RampSchedulesIdMonitoring = os.putV1RampSchedulesIdMonitoring.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1RampSchedulesIdLockdown = os.putV1RampSchedulesIdLockdown.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1RampSchedulesIdSteps = os.putV1RampSchedulesIdSteps.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1RampSchedulesIdActionsRefreshMonitoring =
  os.postV1RampSchedulesIdActionsRefreshMonitoring.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1RampSchedulesActionsRollback = os.postV1RampSchedulesActionsRollback.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1RampSchedulesActionsPause = os.postV1RampSchedulesActionsPause.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Reports = os.getV1Reports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Reports = os.postV1Reports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ReportsId = os.getV1ReportsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ReportsIdRefresh = os.postV1ReportsIdRefresh.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ReportsIdMetadata = os.putV1ReportsIdMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ReportsIdSettings = os.putV1ReportsIdSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Namespaces = os.getV1Namespaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Namespaces = os.postV1Namespaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NamespacesId = os.getV1NamespacesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1NamespacesId = os.putV1NamespacesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1NamespacesId = os.deleteV1NamespacesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NamespacesIdMemberships = os.getV1NamespacesIdMemberships.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1NamespacesIdRotateSeed = os.postV1NamespacesIdRotateSeed.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1EventWebhooks = os.getV1EventWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1EventWebhooks = os.postV1EventWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1EventWebhooksId = os.getV1EventWebhooksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1EventWebhooksId = os.putV1EventWebhooksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1EventWebhooksId = os.deleteV1EventWebhooksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1EventWebhooksIdLogs = os.getV1EventWebhooksIdLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1EventWebhooksIdTest = os.postV1EventWebhooksIdTest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Audits = os.getV1Audits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Events = os.getV1Events.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1EventsId = os.getV1EventsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1TransformCopy = os.postV1TransformCopy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DashboardsId = os.getV1DashboardsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1DashboardsId = os.putV1DashboardsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1DashboardsId = os.deleteV1DashboardsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Dashboards = os.getV1Dashboards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Dashboards = os.postV1Dashboards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DashboardsByExperimentExperimentId =
  os.getV1DashboardsByExperimentExperimentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ContextualBanditsId = os.getV1ContextualBanditsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ContextualBanditsId = os.putV1ContextualBanditsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ContextualBanditsId = os.deleteV1ContextualBanditsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ContextualBandits = os.getV1ContextualBandits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ContextualBandits = os.postV1ContextualBandits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ContextualBanditsIdStart = os.postV1ContextualBanditsIdStart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ContextualBanditsIdStop = os.postV1ContextualBanditsIdStop.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ContextualBanditsIdRefresh = os.postV1ContextualBanditsIdRefresh.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ContextualBanditsIdVariations = os.postV1ContextualBanditsIdVariations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ContextualBanditsIdCancel = os.postV1ContextualBanditsIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ContextualBanditsIdVisualChangesets =
  os.getV1ContextualBanditsIdVisualChangesets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ContextualBanditsIdVisualChangesets =
  os.postV1ContextualBanditsIdVisualChangesets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ContextualBanditQueriesId = os.getV1ContextualBanditQueriesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ContextualBanditQueriesId = os.putV1ContextualBanditQueriesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ContextualBanditQueriesId = os.deleteV1ContextualBanditQueriesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ContextualBanditQueries = os.getV1ContextualBanditQueries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ContextualBanditQueries = os.postV1ContextualBanditQueries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1InterleavingExposureQueriesId = os.getV1InterleavingExposureQueriesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1InterleavingExposureQueriesId = os.putV1InterleavingExposureQueriesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1InterleavingExposureQueriesId =
  os.deleteV1InterleavingExposureQueriesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1InterleavingExposureQueries = os.getV1InterleavingExposureQueries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1InterleavingExposureQueries = os.postV1InterleavingExposureQueries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1InterleavingsId = os.getV1InterleavingsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1InterleavingsId = os.putV1InterleavingsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1InterleavingsId = os.deleteV1InterleavingsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Interleavings = os.getV1Interleavings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Interleavings = os.postV1Interleavings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1InterleavingsIdStart = os.postV1InterleavingsIdStart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1InterleavingsIdStop = os.postV1InterleavingsIdStop.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1InterleavingsIdRefresh = os.postV1InterleavingsIdRefresh.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1InterleavingsIdResults = os.getV1InterleavingsIdResults.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1InterleavingsIdStatus = os.getV1InterleavingsIdStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1InterleavingsIdSnapshots = os.getV1InterleavingsIdSnapshots.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1InterleavingsIdSnapshotsSnapshotId =
  os.getV1InterleavingsIdSnapshotsSnapshotId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1CustomFields = os.getV1CustomFields.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1CustomFields = os.postV1CustomFields.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1CustomFieldsId = os.getV1CustomFieldsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1CustomFieldsId = os.putV1CustomFieldsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1CustomFieldsId = os.deleteV1CustomFieldsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1MetricGroupsId = os.getV1MetricGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1MetricGroupsId = os.putV1MetricGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1MetricGroupsId = os.deleteV1MetricGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1MetricGroups = os.getV1MetricGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1MetricGroups = os.postV1MetricGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1TeamsId = os.getV1TeamsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1TeamsId = os.putV1TeamsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1TeamsId = os.deleteV1TeamsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Teams = os.getV1Teams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Teams = os.postV1Teams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1TeamsIdMembers = os.postV1TeamsIdMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1TeamsIdMembers = os.deleteV1TeamsIdMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ExperimentTemplatesId = os.getV1ExperimentTemplatesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ExperimentTemplatesId = os.putV1ExperimentTemplatesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ExperimentTemplatesId = os.deleteV1ExperimentTemplatesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ExperimentTemplates = os.getV1ExperimentTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ExperimentTemplates = os.postV1ExperimentTemplates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ExperimentTemplatesBulkImport = os.postV1ExperimentTemplatesBulkImport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ProductAnalyticsMetricExploration =
  os.postV1ProductAnalyticsMetricExploration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProductAnalyticsFactTableExploration =
  os.postV1ProductAnalyticsFactTableExploration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProductAnalyticsDataSourceExploration =
  os.postV1ProductAnalyticsDataSourceExploration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProductAnalyticsSqlExploration = os.postV1ProductAnalyticsSqlExploration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ProductAnalyticsFunnelExploration =
  os.postV1ProductAnalyticsFunnelExploration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProductAnalyticsJourneyExploration =
  os.postV1ProductAnalyticsJourneyExploration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProductAnalyticsSearch = os.getV1ProductAnalyticsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProductAnalyticsColumns = os.getV1ProductAnalyticsColumns.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ProductAnalyticsColumnValues = os.postV1ProductAnalyticsColumnValues.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProductAnalyticsExplorationsId = os.getV1ProductAnalyticsExplorationsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1RampScheduleTemplatesId = os.getV1RampScheduleTemplatesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1RampScheduleTemplatesId = os.putV1RampScheduleTemplatesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1RampScheduleTemplatesId = os.deleteV1RampScheduleTemplatesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1RampScheduleTemplates = os.getV1RampScheduleTemplates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1RampScheduleTemplates = os.postV1RampScheduleTemplates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1RampSchedulesId = os.getV1RampSchedulesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1RampSchedulesId = os.putV1RampSchedulesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1RampSchedulesId = os.deleteV1RampSchedulesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1LearningsId = os.getV1LearningsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1LearningsId = os.putV1LearningsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1LearningsId = os.deleteV1LearningsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Learnings = os.getV1Learnings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Learnings = os.postV1Learnings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1LearningsSearch = os.postV1LearningsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1HoldoutsId = os.getV1HoldoutsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1HoldoutsId = os.putV1HoldoutsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Holdouts = os.getV1Holdouts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Holdouts = os.postV1Holdouts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1HoldoutsIdStart = os.postV1HoldoutsIdStart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1HoldoutsIdStartAnalysis = os.postV1HoldoutsIdStartAnalysis.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1HoldoutsIdStop = os.postV1HoldoutsIdStop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AutoRuns = os.getV1AutoRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AutoRuns = os.postV1AutoRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AutoRunsId = os.getV1AutoRunsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1AutoRunsId = os.putV1AutoRunsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AutoRunsIdArtifacts = os.postV1AutoRunsIdArtifacts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Populations = os.getV1Populations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Populations = os.postV1Populations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1PopulationsId = os.getV1PopulationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1PopulationsId = os.putV1PopulationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1PopulationsId = os.deleteV1PopulationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1WebhookSecretsId = os.getV1WebhookSecretsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1WebhookSecretsId = os.deleteV1WebhookSecretsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1WebhookSecrets = os.getV1WebhookSecrets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SdkConnectionsIdWebhooks = os.getV1SdkConnectionsIdWebhooks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SdkConnectionsIdWebhooks = os.postV1SdkConnectionsIdWebhooks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1SdkWebhooksId = os.putV1SdkWebhooksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1SdkWebhooksId = os.deleteV1SdkWebhooksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SdkWebhooksIdTest = os.postV1SdkWebhooksIdTest.handler(async ({ input }) => { throw new Error('Not implemented') })

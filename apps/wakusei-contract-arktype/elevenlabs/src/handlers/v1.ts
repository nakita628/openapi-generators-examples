import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1History = os.getV1History.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1HistoryHistoryItemId = os.getV1HistoryHistoryItemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1HistoryHistoryItemId = os.deleteV1HistoryHistoryItemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1HistoryHistoryItemIdAudio = os.getV1HistoryHistoryItemIdAudio.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1HistoryDownload = os.postV1HistoryDownload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SoundGeneration = os.postV1SoundGeneration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AudioIsolation = os.postV1AudioIsolation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AudioIsolationHistory = os.getV1AudioIsolationHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1AudioIsolationHistoryHistoryItemId =
  os.deleteV1AudioIsolationHistoryHistoryItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AudioIsolationStream = os.postV1AudioIsolationStream.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AudioEffectsCatalog = os.getV1AudioEffectsCatalog.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1VoicesVoiceIdSamplesSampleId = os.deleteV1VoicesVoiceIdSamplesSampleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1VoicesVoiceIdSamplesSampleIdAudio =
  os.getV1VoicesVoiceIdSamplesSampleIdAudio.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1TextToSpeechVoiceId = os.postV1TextToSpeechVoiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1TextToSpeechVoiceIdWithTimestamps =
  os.postV1TextToSpeechVoiceIdWithTimestamps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1TextToSpeechVoiceIdStream = os.postV1TextToSpeechVoiceIdStream.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1TextToSpeechVoiceIdStreamWithTimestamps =
  os.postV1TextToSpeechVoiceIdStreamWithTimestamps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1TextToDialogue = os.postV1TextToDialogue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1TextToDialogueStream = os.postV1TextToDialogueStream.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1TextToDialogueStreamWithTimestamps =
  os.postV1TextToDialogueStreamWithTimestamps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1TextToDialogueWithTimestamps = os.postV1TextToDialogueWithTimestamps.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1VoiceChangerVoiceId = os.postV1VoiceChangerVoiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1VoiceChangerVoiceIdStream = os.postV1VoiceChangerVoiceIdStream.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1TextToVoiceCreatePreviews = os.postV1TextToVoiceCreatePreviews.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1TextToVoice = os.postV1TextToVoice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1TextToVoiceDesign = os.postV1TextToVoiceDesign.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1TextToVoiceVoiceIdRemix = os.postV1TextToVoiceVoiceIdRemix.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1TextToVoiceGeneratedVoiceIdStream =
  os.getV1TextToVoiceGeneratedVoiceIdStream.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1User = os.getV1User.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1UserSubscription = os.getV1UserSubscription.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1VoicesCollections = os.getV1VoicesCollections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1VoicesCollections = os.postV1VoicesCollections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1VoicesCollectionsCollectionId = os.getV1VoicesCollectionsCollectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1VoicesCollectionsCollectionId =
  os.deleteV1VoicesCollectionsCollectionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1VoicesCollectionsCollectionId = os.patchV1VoicesCollectionsCollectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1VoicesCollectionsCollectionIdVoiceVoiceId =
  os.postV1VoicesCollectionsCollectionIdVoiceVoiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1VoicesCollectionsCollectionIdVoiceVoiceId =
  os.deleteV1VoicesCollectionsCollectionIdVoiceVoiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1VoicesSettingsDefault = os.getV1VoicesSettingsDefault.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1VoicesVoiceIdSettings = os.getV1VoicesVoiceIdSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1VoicesVoiceIdSettingsEdit = os.postV1VoicesVoiceIdSettingsEdit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1VoicesAccents = os.getV1VoicesAccents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Voices = os.getV1Voices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1VoicesVoiceId = os.getV1VoicesVoiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1VoicesVoiceId = os.deleteV1VoicesVoiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1VoicesVoiceIdEdit = os.postV1VoicesVoiceIdEdit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1VoicesVoiceIdReplicateToIsolatedEnvironment =
  os.postV1VoicesVoiceIdReplicateToIsolatedEnvironment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1VoicesAdd = os.postV1VoicesAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1VoicesAddPublicUserIdVoiceId = os.postV1VoicesAddPublicUserIdVoiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1StudioPodcasts = os.postV1StudioPodcasts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1StudioProjectsProjectIdPronunciationDictionaries =
  os.postV1StudioProjectsProjectIdPronunciationDictionaries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1StudioProjects = os.getV1StudioProjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1StudioProjects = os.postV1StudioProjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1StudioProjectsProjectId = os.getV1StudioProjectsProjectId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1StudioProjectsProjectId = os.postV1StudioProjectsProjectId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1StudioProjectsProjectId = os.deleteV1StudioProjectsProjectId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1StudioProjectsProjectIdContent = os.postV1StudioProjectsProjectIdContent.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1StudioProjectsProjectIdConvert = os.postV1StudioProjectsProjectIdConvert.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1StudioProjectsProjectIdSnapshots =
  os.getV1StudioProjectsProjectIdSnapshots.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1StudioProjectsProjectIdSnapshotsProjectSnapshotId =
  os.getV1StudioProjectsProjectIdSnapshotsProjectSnapshotId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStream =
  os.postV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStream.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdArchive =
  os.postV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdArchive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1StudioProjectsProjectIdChapters = os.getV1StudioProjectsProjectIdChapters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1StudioProjectsProjectIdChapters =
  os.postV1StudioProjectsProjectIdChapters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1StudioProjectsProjectIdChaptersChapterId =
  os.getV1StudioProjectsProjectIdChaptersChapterId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1StudioProjectsProjectIdChaptersChapterId =
  os.postV1StudioProjectsProjectIdChaptersChapterId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1StudioProjectsProjectIdChaptersChapterId =
  os.deleteV1StudioProjectsProjectIdChaptersChapterId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1StudioProjectsProjectIdChaptersChapterIdConvert =
  os.postV1StudioProjectsProjectIdChaptersChapterIdConvert.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1StudioProjectsProjectIdChaptersChapterIdSnapshots =
  os.getV1StudioProjectsProjectIdChaptersChapterIdSnapshots.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotId =
  os.getV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStream =
  os.postV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStream.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1StudioProjectsProjectIdMutedTracks =
  os.getV1StudioProjectsProjectIdMutedTracks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AudioNative = os.postV1AudioNative.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AudioNativeProjectIdSettings = os.getV1AudioNativeProjectIdSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AudioNativeProjectIdContent = os.postV1AudioNativeProjectIdContent.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AudioNativeContent = os.postV1AudioNativeContent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DubbingProject = os.getV1DubbingProject.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DubbingProject = os.postV1DubbingProject.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DubbingProjectProjectId = os.getV1DubbingProjectProjectId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1DubbingProjectProjectId = os.deleteV1DubbingProjectProjectId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1DubbingProjectProjectIdLanguage = os.getV1DubbingProjectProjectIdLanguage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DubbingProjectProjectIdLanguage =
  os.postV1DubbingProjectProjectIdLanguage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DubbingProjectProjectIdLanguageLanguageId =
  os.getV1DubbingProjectProjectIdLanguageLanguageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1DubbingProjectProjectIdLanguageLanguageId =
  os.deleteV1DubbingProjectProjectIdLanguageLanguageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DubbingProjectProjectIdTranscript =
  os.getV1DubbingProjectProjectIdTranscript.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1DubbingProjectProjectIdTranscriptSegmentSegmentId =
  os.deleteV1DubbingProjectProjectIdTranscriptSegmentSegmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1DubbingProjectProjectIdTranscriptSegmentSegmentId =
  os.patchV1DubbingProjectProjectIdTranscriptSegmentSegmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1DubbingProjectProjectIdTranscriptSegments =
  os.patchV1DubbingProjectProjectIdTranscriptSegments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DubbingProjectProjectIdTranscriptSegment =
  os.postV1DubbingProjectProjectIdTranscriptSegment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DubbingProjectProjectIdLanguageLanguageIdTranscript =
  os.getV1DubbingProjectProjectIdLanguageLanguageIdTranscript.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1DubbingProjectProjectIdLanguageLanguageIdTranscriptSegmentSegmentId =
  os.patchV1DubbingProjectProjectIdLanguageLanguageIdTranscriptSegmentSegmentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchV1DubbingProjectProjectIdLanguageLanguageIdTranscriptSegments =
  os.patchV1DubbingProjectProjectIdLanguageLanguageIdTranscriptSegments.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegenerate =
  os.postV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegenerate.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1DubbingResourceDubbingId = os.getV1DubbingResourceDubbingId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DubbingResourceDubbingIdLanguage =
  os.postV1DubbingResourceDubbingIdLanguage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DubbingResourceDubbingIdSpeakerSpeakerIdSegment =
  os.postV1DubbingResourceDubbingIdSpeakerSpeakerIdSegment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1DubbingResourceDubbingIdSegmentSegmentIdLanguage =
  os.patchV1DubbingResourceDubbingIdSegmentSegmentIdLanguage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DubbingResourceDubbingIdMigrateSegments =
  os.postV1DubbingResourceDubbingIdMigrateSegments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1DubbingResourceDubbingIdSegmentSegmentId =
  os.deleteV1DubbingResourceDubbingIdSegmentSegmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DubbingResourceDubbingIdTranscribe =
  os.postV1DubbingResourceDubbingIdTranscribe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DubbingResourceDubbingIdTranslate =
  os.postV1DubbingResourceDubbingIdTranslate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DubbingResourceDubbingIdDub = os.postV1DubbingResourceDubbingIdDub.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1DubbingResourceDubbingIdSpeakerSpeakerId =
  os.patchV1DubbingResourceDubbingIdSpeakerSpeakerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DubbingResourceDubbingIdSpeaker =
  os.postV1DubbingResourceDubbingIdSpeaker.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DubbingResourceDubbingIdSpeakerSpeakerIdSimilarVoices =
  os.getV1DubbingResourceDubbingIdSpeakerSpeakerIdSimilarVoices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DubbingResourceDubbingIdRenderLanguage =
  os.postV1DubbingResourceDubbingIdRenderLanguage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Dubbing = os.getV1Dubbing.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Dubbing = os.postV1Dubbing.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DubbingDubbingId = os.getV1DubbingDubbingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1DubbingDubbingId = os.deleteV1DubbingDubbingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DubbingDubbingIdAudioLanguageCode =
  os.getV1DubbingDubbingIdAudioLanguageCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DubbingDubbingIdTranscriptLanguageCode =
  os.getV1DubbingDubbingIdTranscriptLanguageCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DubbingDubbingIdTranscriptsLanguageCodeFormatFormatType =
  os.getV1DubbingDubbingIdTranscriptsLanguageCodeFormatFormatType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Models = os.getV1Models.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ContentProvenanceWatermark = os.postV1ContentProvenanceWatermark.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SimilarVoices = os.postV1SimilarVoices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SharedVoices = os.getV1SharedVoices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1UsageCharacterStats = os.getV1UsageCharacterStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PronunciationDictionariesAddFromFile =
  os.postV1PronunciationDictionariesAddFromFile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PronunciationDictionariesAddFromRules =
  os.postV1PronunciationDictionariesAddFromRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1PronunciationDictionariesPronunciationDictionaryId =
  os.getV1PronunciationDictionariesPronunciationDictionaryId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1PronunciationDictionariesPronunciationDictionaryId =
  os.patchV1PronunciationDictionariesPronunciationDictionaryId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PronunciationDictionariesPronunciationDictionaryIdSetRules =
  os.postV1PronunciationDictionariesPronunciationDictionaryIdSetRules.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV1PronunciationDictionariesPronunciationDictionaryIdAddRules =
  os.postV1PronunciationDictionariesPronunciationDictionaryIdAddRules.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV1PronunciationDictionariesPronunciationDictionaryIdRemoveRules =
  os.postV1PronunciationDictionariesPronunciationDictionaryIdRemoveRules.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1PronunciationDictionariesDictionaryIdVersionIdDownload =
  os.getV1PronunciationDictionariesDictionaryIdVersionIdDownload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1PronunciationDictionaries = os.getV1PronunciationDictionaries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WorkspacesApiKeysDisable = os.postV1WorkspacesApiKeysDisable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WorkspacesApiKeysThirdPartyDisabling =
  os.postV1WorkspacesApiKeysThirdPartyDisabling.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ServiceAccountsServiceAccountUserIdApiKeys =
  os.getV1ServiceAccountsServiceAccountUserIdApiKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ServiceAccountsServiceAccountUserIdApiKeys =
  os.postV1ServiceAccountsServiceAccountUserIdApiKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyId =
  os.deleteV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyId =
  os.patchV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdDisable =
  os.postV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdDisable.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1WorkspaceAuditLogs = os.getV1WorkspaceAuditLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1WorkspaceAuthConnections = os.getV1WorkspaceAuthConnections.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WorkspaceAuthConnections = os.postV1WorkspaceAuthConnections.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1WorkspaceAuthConnectionsAuthConnectionId =
  os.deleteV1WorkspaceAuthConnectionsAuthConnectionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1WorkspaceAuthConnectionsAuthConnectionId =
  os.patchV1WorkspaceAuthConnectionsAuthConnectionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ServiceAccounts = os.getV1ServiceAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ServiceAccounts = os.postV1ServiceAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1WorkspaceGroups = os.getV1WorkspaceGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1WorkspaceGroupsSearch = os.getV1WorkspaceGroupsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1WorkspaceGroupsGroupIdUsageLimit =
  os.putV1WorkspaceGroupsGroupIdUsageLimit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WorkspaceGroupsGroupIdMembersRemove =
  os.postV1WorkspaceGroupsGroupIdMembersRemove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WorkspaceGroupsGroupIdMembers = os.postV1WorkspaceGroupsGroupIdMembers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WorkspaceInvitesAdd = os.postV1WorkspaceInvitesAdd.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WorkspaceInvitesAddBulk = os.postV1WorkspaceInvitesAddBulk.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1WorkspaceInvites = os.deleteV1WorkspaceInvites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1WorkspaceMembers = os.getV1WorkspaceMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WorkspaceMembers = os.postV1WorkspaceMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1WorkspaceMembersUserIdUsageLimit =
  os.getV1WorkspaceMembersUserIdUsageLimit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1WorkspaceMembersUserIdUsageLimit =
  os.putV1WorkspaceMembersUserIdUsageLimit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1WorkspaceResourcesResourceId = os.getV1WorkspaceResourcesResourceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WorkspaceResourcesResourceIdShare =
  os.postV1WorkspaceResourcesResourceIdShare.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WorkspaceResourcesResourceIdUnshare =
  os.postV1WorkspaceResourcesResourceIdUnshare.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1WorkspaceWebhooks = os.getV1WorkspaceWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WorkspaceWebhooks = os.postV1WorkspaceWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1WorkspaceWebhooksWebhookId = os.deleteV1WorkspaceWebhooksWebhookId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1WorkspaceWebhooksWebhookId = os.patchV1WorkspaceWebhooksWebhookId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1MusicVideoToMusic = os.postV1MusicVideoToMusic.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SpeechToText = os.postV1SpeechToText.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SpeechToTextTranscriptsTranscriptionId =
  os.getV1SpeechToTextTranscriptsTranscriptionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1SpeechToTextTranscriptsTranscriptionId =
  os.deleteV1SpeechToTextTranscriptsTranscriptionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SingleUseTokenTokenType = os.postV1SingleUseTokenTokenType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ForcedAlignment = os.postV1ForcedAlignment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiConversationGetSignedUrl = os.getV1ConvaiConversationGetSignedUrl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiConversationGetSignedUrl = os.getV1ConvaiConversationGetSignedUrl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiConversationToken = os.getV1ConvaiConversationToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConvaiTwilioOutboundCall = os.postV1ConvaiTwilioOutboundCall.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConvaiTwilioRegisterCall = os.postV1ConvaiTwilioRegisterCall.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConvaiExotelOutboundCall = os.postV1ConvaiExotelOutboundCall.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConvaiWhatsappOutboundCall = os.postV1ConvaiWhatsappOutboundCall.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConvaiWhatsappOutboundMessage = os.postV1ConvaiWhatsappOutboundMessage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConvaiAgentsCreate = os.postV1ConvaiAgentsCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiAgentsSummaries = os.getV1ConvaiAgentsSummaries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiAgentsAgentId = os.getV1ConvaiAgentsAgentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ConvaiAgentsAgentId = os.deleteV1ConvaiAgentsAgentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1ConvaiAgentsAgentId = os.patchV1ConvaiAgentsAgentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiAgentsAgentIdSubagentDependents =
  os.getV1ConvaiAgentsAgentIdSubagentDependents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiAgentsAgentIdWidget = os.getV1ConvaiAgentsAgentIdWidget.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiAgentsAgentIdLink = os.getV1ConvaiAgentsAgentIdLink.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConvaiAgentsAgentIdAvatar = os.postV1ConvaiAgentsAgentIdAvatar.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConvaiAgentsAgentIdHoldAudio = os.postV1ConvaiAgentsAgentIdHoldAudio.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ConvaiAgentsAgentIdHoldAudio = os.deleteV1ConvaiAgentsAgentIdHoldAudio.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiAgents = os.getV1ConvaiAgents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiAgentAgentIdKnowledgeBaseSize =
  os.getV1ConvaiAgentAgentIdKnowledgeBaseSize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiAgentAgentIdLlmUsageCalculate =
  os.postV1ConvaiAgentAgentIdLlmUsageCalculate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiAgentsAgentIdDuplicate = os.postV1ConvaiAgentsAgentIdDuplicate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConvaiAgentsAgentIdSimulateConversation =
  os.postV1ConvaiAgentsAgentIdSimulateConversation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiAgentsAgentIdSimulateConversationStream =
  os.postV1ConvaiAgentsAgentIdSimulateConversationStream.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiAgentTestingCreate = os.postV1ConvaiAgentTestingCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConvaiAgentTestingFolders = os.postV1ConvaiAgentTestingFolders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiAgentTestingFoldersFolderId =
  os.getV1ConvaiAgentTestingFoldersFolderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ConvaiAgentTestingFoldersFolderId =
  os.deleteV1ConvaiAgentTestingFoldersFolderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ConvaiAgentTestingFoldersFolderId =
  os.patchV1ConvaiAgentTestingFoldersFolderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiAgentTestingBulkMove = os.postV1ConvaiAgentTestingBulkMove.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiAgentTestingTestId = os.getV1ConvaiAgentTestingTestId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ConvaiAgentTestingTestId = os.putV1ConvaiAgentTestingTestId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ConvaiAgentTestingTestId = os.deleteV1ConvaiAgentTestingTestId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConvaiAgentTestingSummaries = os.postV1ConvaiAgentTestingSummaries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiAgentTesting = os.getV1ConvaiAgentTesting.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiTestInvocations = os.getV1ConvaiTestInvocations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConvaiAgentsAgentIdRunTests = os.postV1ConvaiAgentsAgentIdRunTests.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiTestInvocationsTestInvocationId =
  os.getV1ConvaiTestInvocationsTestInvocationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ConvaiTestInvocationsTestInvocationId =
  os.patchV1ConvaiTestInvocationsTestInvocationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiTestInvocationsTestInvocationIdCancel =
  os.postV1ConvaiTestInvocationsTestInvocationIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiTestInvocationsTestInvocationIdResubmit =
  os.postV1ConvaiTestInvocationsTestInvocationIdResubmit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiConversations = os.getV1ConvaiConversations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiConversations = os.postV1ConvaiConversations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiUsers = os.getV1ConvaiUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiConversationsResolve = os.getV1ConvaiConversationsResolve.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiConversationsConversationId =
  os.getV1ConvaiConversationsConversationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ConvaiConversationsConversationId =
  os.deleteV1ConvaiConversationsConversationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiConversationsConversationIdSummary =
  os.getV1ConvaiConversationsConversationIdSummary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiConversationsConversationIdSipMessages =
  os.getV1ConvaiConversationsConversationIdSipMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiConversationsConversationIdAudio =
  os.getV1ConvaiConversationsConversationIdAudio.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiConversationsConversationIdFilesFileId =
  os.getV1ConvaiConversationsConversationIdFilesFileId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ConvaiConversationsConversationIdFilesFileId =
  os.deleteV1ConvaiConversationsConversationIdFilesFileId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiConversationsConversationIdFeedback =
  os.postV1ConvaiConversationsConversationIdFeedback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiConversationsMessagesTextSearch =
  os.getV1ConvaiConversationsMessagesTextSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiConversationsMessagesSmartSearch =
  os.getV1ConvaiConversationsMessagesSmartSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiConversationsConversationIdTags =
  os.postV1ConvaiConversationsConversationIdTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ConvaiConversationsConversationIdTagsTagId =
  os.deleteV1ConvaiConversationsConversationIdTagsTagId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiTags = os.getV1ConvaiTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiTags = os.postV1ConvaiTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiTagsTagId = os.getV1ConvaiTagsTagId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ConvaiTagsTagId = os.deleteV1ConvaiTagsTagId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ConvaiTagsTagId = os.patchV1ConvaiTagsTagId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiAgentsAgentIdTriageTickets =
  os.getV1ConvaiAgentsAgentIdTriageTickets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiAgentsAgentIdTriageTickets =
  os.postV1ConvaiAgentsAgentIdTriageTickets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiTriageTickets = os.getV1ConvaiTriageTickets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiTriageTickets = os.postV1ConvaiTriageTickets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiAgentsAgentIdTriageTicketsAssignableUsers =
  os.getV1ConvaiAgentsAgentIdTriageTicketsAssignableUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiTriageTicketsAgentqaTicketId =
  os.getV1ConvaiTriageTicketsAgentqaTicketId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ConvaiTriageTicketsAgentqaTicketId =
  os.deleteV1ConvaiTriageTicketsAgentqaTicketId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ConvaiTriageTicketsAgentqaTicketId =
  os.patchV1ConvaiTriageTicketsAgentqaTicketId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiTriageTicketsAgentqaTicketIdComments =
  os.postV1ConvaiTriageTicketsAgentqaTicketIdComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiTriageTicketsAgentqaTicketIdMerge =
  os.postV1ConvaiTriageTicketsAgentqaTicketIdMerge.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiTriageTicketsAgentqaTicketIdTurnComments =
  os.postV1ConvaiTriageTicketsAgentqaTicketIdTurnComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiPhoneNumbers = os.getV1ConvaiPhoneNumbers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiPhoneNumbers = os.postV1ConvaiPhoneNumbers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiPhoneNumbersPhoneNumberId = os.getV1ConvaiPhoneNumbersPhoneNumberId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ConvaiPhoneNumbersPhoneNumberId =
  os.deleteV1ConvaiPhoneNumbersPhoneNumberId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ConvaiPhoneNumbersPhoneNumberId =
  os.patchV1ConvaiPhoneNumbersPhoneNumberId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiV2PhoneNumbers = os.getV1ConvaiV2PhoneNumbers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiPhoneNumbersPhoneNumberIdSipMessages =
  os.getV1ConvaiPhoneNumbersPhoneNumberIdSipMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiLlmUsageCalculate = os.postV1ConvaiLlmUsageCalculate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiLlmList = os.getV1ConvaiLlmList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiConversationsConversationIdFiles =
  os.postV1ConvaiConversationsConversationIdFiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiAnalyticsLiveCount = os.getV1ConvaiAnalyticsLiveCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiKnowledgeBaseSummaries = os.getV1ConvaiKnowledgeBaseSummaries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiKnowledgeBase = os.getV1ConvaiKnowledgeBase.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiKnowledgeBase = os.postV1ConvaiKnowledgeBase.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConvaiKnowledgeBaseUrl = os.postV1ConvaiKnowledgeBaseUrl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiKnowledgeBaseCrawl = os.getV1ConvaiKnowledgeBaseCrawl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConvaiKnowledgeBaseCrawl = os.postV1ConvaiKnowledgeBaseCrawl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiKnowledgeBaseCrawlCrawlJobId =
  os.getV1ConvaiKnowledgeBaseCrawlCrawlJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiKnowledgeBaseCrawlCrawlJobIdCancel =
  os.postV1ConvaiKnowledgeBaseCrawlCrawlJobIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiKnowledgeBaseFile = os.postV1ConvaiKnowledgeBaseFile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConvaiKnowledgeBaseText = os.postV1ConvaiKnowledgeBaseText.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConvaiKnowledgeBaseFolder = os.postV1ConvaiKnowledgeBaseFolder.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiKnowledgeBaseDocumentationId =
  os.getV1ConvaiKnowledgeBaseDocumentationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ConvaiKnowledgeBaseDocumentationId =
  os.deleteV1ConvaiKnowledgeBaseDocumentationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ConvaiKnowledgeBaseDocumentationId =
  os.patchV1ConvaiKnowledgeBaseDocumentationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiKnowledgeBaseDocumentationIdChunkingOverride =
  os.getV1ConvaiKnowledgeBaseDocumentationIdChunkingOverride.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ConvaiKnowledgeBaseDocumentationIdChunkingOverride =
  os.patchV1ConvaiKnowledgeBaseDocumentationIdChunkingOverride.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ConvaiKnowledgeBaseDocumentationIdUpdateFile =
  os.patchV1ConvaiKnowledgeBaseDocumentationIdUpdateFile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiKnowledgeBaseRagIndex = os.getV1ConvaiKnowledgeBaseRagIndex.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConvaiKnowledgeBaseRagIndex = os.postV1ConvaiKnowledgeBaseRagIndex.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConvaiKnowledgeBaseDocumentationIdRefresh =
  os.postV1ConvaiKnowledgeBaseDocumentationIdRefresh.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiKnowledgeBaseDocumentationIdRagIndex =
  os.getV1ConvaiKnowledgeBaseDocumentationIdRagIndex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiKnowledgeBaseDocumentationIdRagIndex =
  os.postV1ConvaiKnowledgeBaseDocumentationIdRagIndex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ConvaiKnowledgeBaseDocumentationIdRagIndexRagIndexId =
  os.deleteV1ConvaiKnowledgeBaseDocumentationIdRagIndexRagIndexId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiKnowledgeBaseSearch = os.getV1ConvaiKnowledgeBaseSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConvaiAgentsAgentIdKnowledgeBaseRagQuery =
  os.postV1ConvaiAgentsAgentIdKnowledgeBaseRagQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiKnowledgeBaseDocumentationIdDependentAgents =
  os.getV1ConvaiKnowledgeBaseDocumentationIdDependentAgents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiKnowledgeBaseDependentAgents =
  os.postV1ConvaiKnowledgeBaseDependentAgents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiKnowledgeBaseDocumentationIdContent =
  os.getV1ConvaiKnowledgeBaseDocumentationIdContent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiKnowledgeBaseDocumentationIdSourceFileUrl =
  os.getV1ConvaiKnowledgeBaseDocumentationIdSourceFileUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiKnowledgeBaseDocumentationIdChunkChunkId =
  os.getV1ConvaiKnowledgeBaseDocumentationIdChunkChunkId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiKnowledgeBaseDocumentationIdChunks =
  os.getV1ConvaiKnowledgeBaseDocumentationIdChunks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiKnowledgeBaseDocumentIdMove =
  os.postV1ConvaiKnowledgeBaseDocumentIdMove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiKnowledgeBaseBulkMove = os.postV1ConvaiKnowledgeBaseBulkMove.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConvaiKnowledgeBaseBulkDelete = os.postV1ConvaiKnowledgeBaseBulkDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiAgentsAgentIdTopics = os.getV1ConvaiAgentsAgentIdTopics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiTools = os.getV1ConvaiTools.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiTools = os.postV1ConvaiTools.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiToolsToolId = os.getV1ConvaiToolsToolId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ConvaiToolsToolId = os.deleteV1ConvaiToolsToolId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1ConvaiToolsToolId = os.patchV1ConvaiToolsToolId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiToolsToolIdDependentAgents =
  os.getV1ConvaiToolsToolIdDependentAgents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiToolsToolIdExecutions = os.getV1ConvaiToolsToolIdExecutions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiAnalysisItems = os.getV1ConvaiAnalysisItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiAnalysisItems = os.postV1ConvaiAnalysisItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1ConvaiAnalysisItemsAnalysisItemIdAttachments =
  os.patchV1ConvaiAnalysisItemsAnalysisItemIdAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiAnalysisItemsAnalysisItemId =
  os.getV1ConvaiAnalysisItemsAnalysisItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ConvaiAnalysisItemsAnalysisItemId =
  os.deleteV1ConvaiAnalysisItemsAnalysisItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ConvaiAnalysisItemsAnalysisItemId =
  os.patchV1ConvaiAnalysisItemsAnalysisItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiAnalysisItemsAnalysisItemIdVersions =
  os.getV1ConvaiAnalysisItemsAnalysisItemIdVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiAnalysisItemsAnalysisItemIdCopy =
  os.postV1ConvaiAnalysisItemsAnalysisItemIdCopy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiAnalysisItemsAnalysisItemIdDependentAgents =
  os.getV1ConvaiAnalysisItemsAnalysisItemIdDependentAgents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiSettings = os.getV1ConvaiSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ConvaiSettings = os.patchV1ConvaiSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiSettingsDashboard = os.getV1ConvaiSettingsDashboard.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1ConvaiSettingsDashboard = os.patchV1ConvaiSettingsDashboard.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiSecrets = os.getV1ConvaiSecrets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiSecrets = os.postV1ConvaiSecrets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiSecretsSecretId = os.getV1ConvaiSecretsSecretId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ConvaiSecretsSecretId = os.deleteV1ConvaiSecretsSecretId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1ConvaiSecretsSecretId = os.patchV1ConvaiSecretsSecretId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiSecretsSecretIdDependenciesResourceType =
  os.getV1ConvaiSecretsSecretIdDependenciesResourceType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiBatchCallingSubmit = os.postV1ConvaiBatchCallingSubmit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiBatchCallingWorkspace = os.getV1ConvaiBatchCallingWorkspace.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiBatchCallingBatchId = os.getV1ConvaiBatchCallingBatchId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ConvaiBatchCallingBatchId = os.deleteV1ConvaiBatchCallingBatchId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConvaiBatchCallingBatchIdCancel =
  os.postV1ConvaiBatchCallingBatchIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiBatchCallingBatchIdRetry = os.postV1ConvaiBatchCallingBatchIdRetry.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiBatchCallingBatchIdExport = os.getV1ConvaiBatchCallingBatchIdExport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConvaiSipTrunkOutboundCall = os.postV1ConvaiSipTrunkOutboundCall.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiMcpServers = os.getV1ConvaiMcpServers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiMcpServers = os.postV1ConvaiMcpServers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiMcpServersMcpServerId = os.getV1ConvaiMcpServersMcpServerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ConvaiMcpServersMcpServerId = os.deleteV1ConvaiMcpServersMcpServerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1ConvaiMcpServersMcpServerId = os.patchV1ConvaiMcpServersMcpServerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiMcpServersMcpServerIdTools =
  os.getV1ConvaiMcpServersMcpServerIdTools.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ConvaiMcpServersMcpServerIdApprovalPolicy =
  os.patchV1ConvaiMcpServersMcpServerIdApprovalPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiMcpServersMcpServerIdToolApprovals =
  os.postV1ConvaiMcpServersMcpServerIdToolApprovals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ConvaiMcpServersMcpServerIdToolApprovalsToolName =
  os.deleteV1ConvaiMcpServersMcpServerIdToolApprovalsToolName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiMcpServersMcpServerIdToolConfigs =
  os.postV1ConvaiMcpServersMcpServerIdToolConfigs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiMcpServersMcpServerIdToolConfigsToolName =
  os.getV1ConvaiMcpServersMcpServerIdToolConfigsToolName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ConvaiMcpServersMcpServerIdToolConfigsToolName =
  os.deleteV1ConvaiMcpServersMcpServerIdToolConfigsToolName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ConvaiMcpServersMcpServerIdToolConfigsToolName =
  os.patchV1ConvaiMcpServersMcpServerIdToolConfigsToolName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiWhatsappAccountsPhoneNumberId =
  os.getV1ConvaiWhatsappAccountsPhoneNumberId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ConvaiWhatsappAccountsPhoneNumberId =
  os.deleteV1ConvaiWhatsappAccountsPhoneNumberId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ConvaiWhatsappAccountsPhoneNumberId =
  os.patchV1ConvaiWhatsappAccountsPhoneNumberId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiWhatsappAccounts = os.getV1ConvaiWhatsappAccounts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiAgentsAgentIdBranches = os.getV1ConvaiAgentsAgentIdBranches.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConvaiAgentsAgentIdBranches = os.postV1ConvaiAgentsAgentIdBranches.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiAgentsAgentIdBranchesBranchId =
  os.getV1ConvaiAgentsAgentIdBranchesBranchId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ConvaiAgentsAgentIdBranchesBranchId =
  os.patchV1ConvaiAgentsAgentIdBranchesBranchId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiAgentsAgentIdVersionsVersionId =
  os.getV1ConvaiAgentsAgentIdVersionsVersionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePreview =
  os.getV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiAgentsAgentIdBranchesSourceBranchIdMerge =
  os.postV1ConvaiAgentsAgentIdBranchesSourceBranchIdMerge.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiAgentsAgentIdBranchesBranchIdRebasePreview =
  os.getV1ConvaiAgentsAgentIdBranchesBranchIdRebasePreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiAgentsAgentIdBranchesBranchIdRebase =
  os.postV1ConvaiAgentsAgentIdBranchesBranchIdRebase.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiAgentsAgentIdDeployments = os.getV1ConvaiAgentsAgentIdDeployments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConvaiAgentsAgentIdDeployments = os.postV1ConvaiAgentsAgentIdDeployments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConvaiAgentsAgentIdDrafts = os.postV1ConvaiAgentsAgentIdDrafts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ConvaiAgentsAgentIdDrafts = os.deleteV1ConvaiAgentsAgentIdDrafts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiAgentsAgentIdMergeProposals =
  os.getV1ConvaiAgentsAgentIdMergeProposals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiAgentsAgentIdMergeProposals =
  os.postV1ConvaiAgentsAgentIdMergeProposals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiAgentsAgentIdMergeProposalsMergeProposalId =
  os.getV1ConvaiAgentsAgentIdMergeProposalsMergeProposalId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ConvaiAgentsAgentIdMergeProposalsMergeProposalId =
  os.patchV1ConvaiAgentsAgentIdMergeProposalsMergeProposalId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviews =
  os.postV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviews.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdComments =
  os.postV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMerge =
  os.postV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMerge.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiOutboundCampaignsConfig = os.getV1ConvaiOutboundCampaignsConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ConvaiOutboundCampaignsConfig = os.putV1ConvaiOutboundCampaignsConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiOutboundCampaignsCampaigns =
  os.getV1ConvaiOutboundCampaignsCampaigns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiOutboundCampaignsCampaignsPauseAll =
  os.postV1ConvaiOutboundCampaignsCampaignsPauseAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiOutboundCampaignsCampaignsStopAll =
  os.postV1ConvaiOutboundCampaignsCampaignsStopAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiOutboundCampaignsCampaignsSubmit =
  os.postV1ConvaiOutboundCampaignsCampaignsSubmit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiOutboundCampaignsCampaignsCampaignIdLeads =
  os.getV1ConvaiOutboundCampaignsCampaignsCampaignIdLeads.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiOutboundCampaignsCampaignsCampaignIdLeads =
  os.postV1ConvaiOutboundCampaignsCampaignsCampaignIdLeads.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiOutboundCampaignsCampaignsCampaignId =
  os.getV1ConvaiOutboundCampaignsCampaignsCampaignId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiOutboundCampaignsCampaignsCampaignIdProgress =
  os.getV1ConvaiOutboundCampaignsCampaignsCampaignIdProgress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiOutboundCampaignsCampaignsCampaignIdCalls =
  os.getV1ConvaiOutboundCampaignsCampaignsCampaignIdCalls.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiOutboundCampaignsCampaignsCampaignIdFollowUpRequests =
  os.getV1ConvaiOutboundCampaignsCampaignsCampaignIdFollowUpRequests.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1ConvaiOutboundCampaignsCampaignsCampaignIdExport =
  os.getV1ConvaiOutboundCampaignsCampaignsCampaignIdExport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiOutboundCampaignsCampaignsCampaignIdLeadsLeadId =
  os.getV1ConvaiOutboundCampaignsCampaignsCampaignIdLeadsLeadId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ConvaiOutboundCampaignsCampaignsCampaignIdLeadsLeadId =
  os.deleteV1ConvaiOutboundCampaignsCampaignsCampaignIdLeadsLeadId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiOutboundCampaignsCampaignsCampaignIdPause =
  os.postV1ConvaiOutboundCampaignsCampaignsCampaignIdPause.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiOutboundCampaignsCampaignsCampaignIdResume =
  os.postV1ConvaiOutboundCampaignsCampaignsCampaignIdResume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiOutboundCampaignsCampaignsCampaignIdStop =
  os.postV1ConvaiOutboundCampaignsCampaignsCampaignIdStop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiOutboundCampaignsAttention =
  os.getV1ConvaiOutboundCampaignsAttention.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiOutboundCampaignsAttentionAttentionIdRetry =
  os.postV1ConvaiOutboundCampaignsAttentionAttentionIdRetry.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiOutboundCampaignsAttentionAttentionIdResolve =
  os.postV1ConvaiOutboundCampaignsAttentionAttentionIdResolve.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SpeechEngine = os.getV1SpeechEngine.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SpeechEngine = os.postV1SpeechEngine.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SpeechEngineSpeechEngineId = os.getV1SpeechEngineSpeechEngineId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1SpeechEngineSpeechEngineId = os.deleteV1SpeechEngineSpeechEngineId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1SpeechEngineSpeechEngineId = os.patchV1SpeechEngineSpeechEngineId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SpeechEngineSpeechEngineIdDuplicate =
  os.postV1SpeechEngineSpeechEngineIdDuplicate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiConversationsConversationIdMessages =
  os.postV1ConvaiConversationsConversationIdMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiConversationsConversationIdMessagesStream =
  os.postV1ConvaiConversationsConversationIdMessagesStream.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiConversationsConversationIdTurnsTurnId =
  os.getV1ConvaiConversationsConversationIdTurnsTurnId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiConversationsConversationIdStop =
  os.postV1ConvaiConversationsConversationIdStop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiConversationsConversationIdTurnsTurnIdEvents =
  os.getV1ConvaiConversationsConversationIdTurnsTurnIdEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiAgentsAgentIdBranchesBranchIdProcedures =
  os.getV1ConvaiAgentsAgentIdBranchesBranchIdProcedures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiAgentsAgentIdBranchesBranchIdProcedures =
  os.postV1ConvaiAgentsAgentIdBranchesBranchIdProcedures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiAgentsAgentIdBranchesBranchIdProceduresCompile =
  os.postV1ConvaiAgentsAgentIdBranchesBranchIdProceduresCompile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureId =
  os.getV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureId =
  os.deleteV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdDraft =
  os.getV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdDraft.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdDraft =
  os.deleteV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdDraft.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdDraft =
  os.patchV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdDraft.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdVisibility =
  os.patchV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdVisibility.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV1ConvaiConversationsConversationIdAnalysisRun =
  os.postV1ConvaiConversationsConversationIdAnalysisRun.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiConversationsConversationIdAnalysisEvaluationsRun =
  os.postV1ConvaiConversationsConversationIdAnalysisEvaluationsRun.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiAgentsAgentIdUserMemoryErase =
  os.postV1ConvaiAgentsAgentIdUserMemoryErase.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ConvaiAgentsAgentIdUserMemoryFactsFactId =
  os.deleteV1ConvaiAgentsAgentIdUserMemoryFactsFactId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ConvaiAgentsAgentIdUserMemoryEntitiesEntityId =
  os.deleteV1ConvaiAgentsAgentIdUserMemoryEntitiesEntityId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiAgentsAgentIdUserMemoryExport =
  os.postV1ConvaiAgentsAgentIdUserMemoryExport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiUsersFindByIdentity = os.postV1ConvaiUsersFindByIdentity.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiEnvironmentVariables = os.getV1ConvaiEnvironmentVariables.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConvaiEnvironmentVariables = os.postV1ConvaiEnvironmentVariables.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiEnvironmentVariablesEnvVarId =
  os.getV1ConvaiEnvironmentVariablesEnvVarId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ConvaiEnvironmentVariablesEnvVarId =
  os.deleteV1ConvaiEnvironmentVariablesEnvVarId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ConvaiEnvironmentVariablesEnvVarId =
  os.patchV1ConvaiEnvironmentVariablesEnvVarId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiEnvironments = os.getV1ConvaiEnvironments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiEnvironments = os.postV1ConvaiEnvironments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ConvaiEnvironmentsEnvironment =
  os.deleteV1ConvaiEnvironmentsEnvironment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SupportRequesters = os.getV1SupportRequesters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SupportRequestersSyncSlack = os.postV1SupportRequestersSyncSlack.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1SupportTags = os.getV1SupportTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SupportTags = os.postV1SupportTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1SupportTagsTagId = os.patchV1SupportTagsTagId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SupportSlaPolicies = os.getV1SupportSlaPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SupportSlaPolicies = os.postV1SupportSlaPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SupportSlaPoliciesPolicyId = os.getV1SupportSlaPoliciesPolicyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1SupportSlaPoliciesPolicyId = os.patchV1SupportSlaPoliciesPolicyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1SupportTickets = os.getV1SupportTickets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SupportTickets = os.postV1SupportTickets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SupportTicketsTicketIdMessages = os.postV1SupportTicketsTicketIdMessages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1SupportTicketsTicketId = os.getV1SupportTicketsTicketId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1SupportTicketsTicketId = os.deleteV1SupportTicketsTicketId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1SupportTicketsTicketId = os.patchV1SupportTicketsTicketId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConvaiRealtimeConversationGroups =
  os.getV1ConvaiRealtimeConversationGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConvaiRealtimeConversationGroups =
  os.postV1ConvaiRealtimeConversationGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConvaiRealtimeConversationGroupsConversationGroupId =
  os.getV1ConvaiRealtimeConversationGroupsConversationGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ConvaiRealtimeConversationGroupsConversationGroupId =
  os.deleteV1ConvaiRealtimeConversationGroupsConversationGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ConvaiRealtimeConversationGroupsConversationGroupId =
  os.patchV1ConvaiRealtimeConversationGroupsConversationGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ConvaiRealtimeConversationsConversationIdConversationGroup =
  os.putV1ConvaiRealtimeConversationsConversationIdConversationGroup.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteV1ConvaiRealtimeConversationsConversationIdConversationGroup =
  os.deleteV1ConvaiRealtimeConversationsConversationIdConversationGroup.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV1ConvaiRealtimeClientSecrets = os.postV1ConvaiRealtimeClientSecrets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1MusicPlan = os.postV1MusicPlan.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Music = os.postV1Music.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1MusicDetailed = os.postV1MusicDetailed.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1MusicDetailedStream = os.postV1MusicDetailedStream.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1MusicStream = os.postV1MusicStream.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1MusicUpload = os.postV1MusicUpload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1MusicStemSeparation = os.postV1MusicStemSeparation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1MusicFinetunes = os.getV1MusicFinetunes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1MusicFinetunes = os.postV1MusicFinetunes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1MusicFinetunesFinetuneId = os.getV1MusicFinetunesFinetuneId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1MusicFinetunesFinetuneId = os.deleteV1MusicFinetunesFinetuneId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1MusicFinetunesFinetuneId = os.patchV1MusicFinetunesFinetuneId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProductionsOrders = os.getV1ProductionsOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProductionsOrders = os.postV1ProductionsOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProductionsOrdersOrderId = os.getV1ProductionsOrdersOrderId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1ProductionsOrdersOrderId = os.patchV1ProductionsOrdersOrderId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ProductionsOrdersOrderIdMedia = os.postV1ProductionsOrdersOrderIdMedia.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProductionsOrdersOrderIdMediaMediaId =
  os.getV1ProductionsOrdersOrderIdMediaMediaId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProductionsOrdersOrderIdItems = os.postV1ProductionsOrdersOrderIdItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ProductionsOrdersOrderIdItemsItemId =
  os.deleteV1ProductionsOrdersOrderIdItemsItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProductionsOrdersOrderIdSubmit = os.postV1ProductionsOrdersOrderIdSubmit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProductionsOrdersOrderIdDeliverables =
  os.getV1ProductionsOrdersOrderIdDeliverables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProductionsOrdersLanguagesOrderItemKind =
  os.getV1ProductionsOrdersLanguagesOrderItemKind.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1VoicesPvc = os.postV1VoicesPvc.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1VoicesPvcVoiceId = os.postV1VoicesPvcVoiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1VoicesPvcVoiceIdSamples = os.postV1VoicesPvcVoiceIdSamples.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1VoicesPvcVoiceIdSamplesSampleId =
  os.postV1VoicesPvcVoiceIdSamplesSampleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1VoicesPvcVoiceIdSamplesSampleId =
  os.deleteV1VoicesPvcVoiceIdSamplesSampleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1VoicesPvcVoiceIdSamplesSampleIdAudio =
  os.getV1VoicesPvcVoiceIdSamplesSampleIdAudio.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1VoicesPvcVoiceIdSamplesSampleIdWaveform =
  os.getV1VoicesPvcVoiceIdSamplesSampleIdWaveform.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1VoicesPvcVoiceIdSamplesSampleIdSpeakers =
  os.getV1VoicesPvcVoiceIdSamplesSampleIdSpeakers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1VoicesPvcVoiceIdSamplesSampleIdSeparateSpeakers =
  os.postV1VoicesPvcVoiceIdSamplesSampleIdSeparateSpeakers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1VoicesPvcVoiceIdSamplesSampleIdSpeakersSpeakerIdAudio =
  os.getV1VoicesPvcVoiceIdSamplesSampleIdSpeakersSpeakerIdAudio.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1VoicesPvcVoiceIdCaptcha = os.getV1VoicesPvcVoiceIdCaptcha.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1VoicesPvcVoiceIdCaptcha = os.postV1VoicesPvcVoiceIdCaptcha.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1VoicesPvcVoiceIdTrain = os.postV1VoicesPvcVoiceIdTrain.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1VoicesPvcVoiceIdVerification = os.postV1VoicesPvcVoiceIdVerification.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1FlowsVideo = os.getV1FlowsVideo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1FlowsVideo = os.postV1FlowsVideo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1FlowsVideoGenerationId = os.getV1FlowsVideoGenerationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1FlowsImage = os.getV1FlowsImage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1FlowsImage = os.postV1FlowsImage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1FlowsImageGenerationId = os.getV1FlowsImageGenerationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1FlowsTextToSpeech = os.getV1FlowsTextToSpeech.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1FlowsTextToSpeech = os.postV1FlowsTextToSpeech.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1FlowsTextToSpeechGenerationId = os.getV1FlowsTextToSpeechGenerationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1FlowsTemplatesTemplateIdRuns = os.getV1FlowsTemplatesTemplateIdRuns.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1FlowsTemplatesTemplateIdRuns = os.postV1FlowsTemplatesTemplateIdRuns.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1FlowsTemplatesTemplateIdRunsRunId =
  os.getV1FlowsTemplatesTemplateIdRunsRunId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1FlowsTemplates = os.getV1FlowsTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1FlowsTemplatesTemplateId = os.getV1FlowsTemplatesTemplateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Assets = os.getV1Assets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Assets = os.postV1Assets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AssetsAssetId = os.getV1AssetsAssetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1AssetsAssetId = os.deleteV1AssetsAssetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WorkspaceAnalyticsQueryUsageByProductOverTime =
  os.postV1WorkspaceAnalyticsQueryUsageByProductOverTime.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WorkspaceAnalyticsUsage = os.postV1WorkspaceAnalyticsUsage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WorkspaceAnalyticsRequests = os.postV1WorkspaceAnalyticsRequests.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WorkspaceWebhooksWebhookIdTest = os.postV1WorkspaceWebhooksWebhookIdTest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WorkspaceWebhooksWebhookIdDeliveriesDeliveryIdRedeliver =
  os.postV1WorkspaceWebhooksWebhookIdDeliveriesDeliveryIdRedeliver.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ReceptionServices = os.getV1ReceptionServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ReceptionServices = os.postV1ReceptionServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ReceptionServicesServiceId = os.getV1ReceptionServicesServiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ReceptionServicesServiceId = os.putV1ReceptionServicesServiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ReceptionServicesServiceId = os.deleteV1ReceptionServicesServiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ReceptionServicesServiceIdConfirmUpdate =
  os.postV1ReceptionServicesServiceIdConfirmUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ReceptionAssets = os.getV1ReceptionAssets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ReceptionAssets = os.postV1ReceptionAssets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ReceptionAssetsAssetId = os.getV1ReceptionAssetsAssetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ReceptionAssetsAssetId = os.putV1ReceptionAssetsAssetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ReceptionAssetsAssetId = os.deleteV1ReceptionAssetsAssetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ReceptionProducts = os.getV1ReceptionProducts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ReceptionProducts = os.postV1ReceptionProducts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ReceptionProductsProductId = os.getV1ReceptionProductsProductId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ReceptionProductsProductId = os.putV1ReceptionProductsProductId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ReceptionProductsProductId = os.deleteV1ReceptionProductsProductId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1ReceptionProductsProductIdStock =
  os.patchV1ReceptionProductsProductIdStock.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ReceptionProductsProductIdStockAdjust =
  os.postV1ReceptionProductsProductIdStockAdjust.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ReceptionStaff = os.getV1ReceptionStaff.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ReceptionStaff = os.postV1ReceptionStaff.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ReceptionStaffStaffId = os.getV1ReceptionStaffStaffId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ReceptionStaffStaffId = os.putV1ReceptionStaffStaffId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ReceptionStaffStaffId = os.deleteV1ReceptionStaffStaffId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ReceptionCustomerFacingAgents = os.getV1ReceptionCustomerFacingAgents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1ReceptionCustomerFacingAgentsAgentId =
  os.patchV1ReceptionCustomerFacingAgentsAgentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ReceptionCustomerFacingAgentsAgentIdActivate =
  os.postV1ReceptionCustomerFacingAgentsAgentIdActivate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ReceptionCustomerFacingAgentsAgentIdRules =
  os.postV1ReceptionCustomerFacingAgentsAgentIdRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ReceptionCustomerFacingAgentsAgentIdRulesRuleId =
  os.putV1ReceptionCustomerFacingAgentsAgentIdRulesRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ReceptionCustomerFacingAgentsAgentIdRulesRuleId =
  os.deleteV1ReceptionCustomerFacingAgentsAgentIdRulesRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ReceptionCustomerFacingAgentsAgentIdProcedures =
  os.getV1ReceptionCustomerFacingAgentsAgentIdProcedures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ReceptionCustomerFacingAgentsAgentIdProcedures =
  os.postV1ReceptionCustomerFacingAgentsAgentIdProcedures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ReceptionCustomerFacingAgentsAgentIdProceduresProcedureId =
  os.putV1ReceptionCustomerFacingAgentsAgentIdProceduresProcedureId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ReceptionCustomerFacingAgentsAgentIdProceduresProcedureId =
  os.deleteV1ReceptionCustomerFacingAgentsAgentIdProceduresProcedureId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV1ReceptionCustomerFacingAgentsAgentIdTransferRules =
  os.postV1ReceptionCustomerFacingAgentsAgentIdTransferRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ReceptionCustomerFacingAgentsAgentIdTransferRulesRuleId =
  os.putV1ReceptionCustomerFacingAgentsAgentIdTransferRulesRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ReceptionCustomerFacingAgentsAgentIdTransferRulesRuleId =
  os.deleteV1ReceptionCustomerFacingAgentsAgentIdTransferRulesRuleId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1ReceptionPronunciationRules = os.getV1ReceptionPronunciationRules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ReceptionPronunciationRules = os.putV1ReceptionPronunciationRules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ReceptionPhoneNumbersAssignments =
  os.getV1ReceptionPhoneNumbersAssignments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ReceptionPhoneNumbersAssignments =
  os.postV1ReceptionPhoneNumbersAssignments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ReceptionPhoneNumbersAssignmentsPhoneAssignmentId =
  os.deleteV1ReceptionPhoneNumbersAssignmentsPhoneAssignmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ReceptionPhoneNumbersAssignmentsPhoneAssignmentId =
  os.patchV1ReceptionPhoneNumbersAssignmentsPhoneAssignmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ReceptionHolidays = os.getV1ReceptionHolidays.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ReceptionHolidays = os.postV1ReceptionHolidays.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ReceptionHolidaysHolidayId = os.getV1ReceptionHolidaysHolidayId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ReceptionHolidaysHolidayId = os.putV1ReceptionHolidaysHolidayId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ReceptionHolidaysHolidayId = os.deleteV1ReceptionHolidaysHolidayId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ReceptionLocations = os.getV1ReceptionLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ReceptionLocations = os.postV1ReceptionLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ReceptionLocationsLocationId = os.getV1ReceptionLocationsLocationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ReceptionLocationsLocationId = os.putV1ReceptionLocationsLocationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ReceptionLocationsLocationId = os.deleteV1ReceptionLocationsLocationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ReceptionAgentInfo = os.getV1ReceptionAgentInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ReceptionAgentInfo = os.putV1ReceptionAgentInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ReceptionKnowledgeSources = os.getV1ReceptionKnowledgeSources.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ReceptionKnowledgeSources = os.postV1ReceptionKnowledgeSources.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ReceptionKnowledgeSourcesSourceId =
  os.getV1ReceptionKnowledgeSourcesSourceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ReceptionKnowledgeSourcesSourceId =
  os.deleteV1ReceptionKnowledgeSourcesSourceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ReceptionKnowledgeSourcesUrls = os.postV1ReceptionKnowledgeSourcesUrls.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ReceptionResellerWorkspaces = os.getV1ReceptionResellerWorkspaces.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ReceptionResellerWorkspaces = os.postV1ReceptionResellerWorkspaces.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1ReceptionResellerWorkspacesWorkspaceId =
  os.patchV1ReceptionResellerWorkspacesWorkspaceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ReceptionResellerWorkspacesWorkspaceIdCompleteOnboarding =
  os.postV1ReceptionResellerWorkspacesWorkspaceIdCompleteOnboarding.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ReceptionResellerWorkspacesWorkspaceIdSubscription =
  os.postV1ReceptionResellerWorkspacesWorkspaceIdSubscription.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ReceptionResellerWorkspacesWorkspaceIdSubscription =
  os.deleteV1ReceptionResellerWorkspacesWorkspaceIdSubscription.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ReceptionResellerWorkspacesWorkspaceIdSubscription =
  os.patchV1ReceptionResellerWorkspacesWorkspaceIdSubscription.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ReceptionResellerWorkspacesWorkspaceIdSubscriptionRestore =
  os.postV1ReceptionResellerWorkspacesWorkspaceIdSubscriptionRestore.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV1ReceptionResellerWorkspacesWorkspaceIdSubscriptionCancelDowngrade =
  os.postV1ReceptionResellerWorkspacesWorkspaceIdSubscriptionCancelDowngrade.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1ReceptionResellerTierLadder = os.getV1ReceptionResellerTierLadder.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ReceptionResellerBillingInvoices =
  os.getV1ReceptionResellerBillingInvoices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ReceptionResellerBillingInvoicesInvoiceId =
  os.getV1ReceptionResellerBillingInvoicesInvoiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ReceptionResellerBillingUpcoming =
  os.getV1ReceptionResellerBillingUpcoming.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ReceptionTeamMembers = os.getV1ReceptionTeamMembers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ReceptionTeamInvites = os.getV1ReceptionTeamInvites.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ReceptionTeamInvites = os.postV1ReceptionTeamInvites.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ReceptionTeamInvites = os.deleteV1ReceptionTeamInvites.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ReceptionTeamMembersUserId = os.deleteV1ReceptionTeamMembersUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1ReceptionTeamMembersUserId = os.patchV1ReceptionTeamMembersUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

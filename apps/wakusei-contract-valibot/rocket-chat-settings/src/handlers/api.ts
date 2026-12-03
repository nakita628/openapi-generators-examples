import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiV1SettingsPublic = os.getApiV1SettingsPublic.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1SettingsOauth = os.getApiV1SettingsOauth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1Settings = os.getApiV1Settings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1Settings = os.postApiV1Settings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1SettingsAddCustomOAuth = os.postApiV1SettingsAddCustomOAuth.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1SettingsRemoveCustomOAuth = os.postApiV1SettingsRemoveCustomOAuth.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1SettingsRefreshOAuthServices =
  os.postApiV1SettingsRefreshOAuthServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1SettingsId = os.getApiV1SettingsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1SettingsId = os.postApiV1SettingsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1SetupWizardParameters = os.getApiV1SetupWizardParameters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1ServiceConfigurations = os.getApiV1ServiceConfigurations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1CloudConnectWorkspace = os.postApiV1CloudConnectWorkspace.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1CloudManualRegister = os.postApiV1CloudManualRegister.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1CloudRegistrationStatus = os.getApiV1CloudRegistrationStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1CloudWorkspaceRegisterData = os.getApiV1CloudWorkspaceRegisterData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1DnsResolveTxt = os.postApiV1DnsResolveTxt.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1DnsResolveSrv = os.postApiV1DnsResolveSrv.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1E2eFetchMyKeys = os.getApiV1E2eFetchMyKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1E2eGetUsersOfRoomWithoutKey = os.getApiV1E2eGetUsersOfRoomWithoutKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1E2eSetRoomKeyID = os.postApiV1E2eSetRoomKeyID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1E2eSetUserPublicAndPrivateKeys =
  os.postApiV1E2eSetUserPublicAndPrivateKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1E2eUpdateGroupKey = os.postApiV1E2eUpdateGroupKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1E2eRequestSubscriptionKeys = os.postApiV1E2eRequestSubscriptionKeys.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1E2eAcceptSuggestedGroupKey = os.postApiV1E2eAcceptSuggestedGroupKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1E2eRejectSuggestedGroupKey = os.postApiV1E2eRejectSuggestedGroupKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1E2eFetchUsersWaitingForGroupKey =
  os.getApiV1E2eFetchUsersWaitingForGroupKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1E2eProvideUsersSuggestedGroupKeys =
  os.postApiV1E2eProvideUsersSuggestedGroupKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1E2eResetRoomKey = os.postApiV1E2eResetRoomKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UploadImportFile = os.postApiV1UploadImportFile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1DownloadPublicImportFile = os.postApiV1DownloadPublicImportFile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1StartImport = os.postApiV1StartImport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1GetImportFileData = os.getApiV1GetImportFileData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1GetImportProgress = os.getApiV1GetImportProgress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1GetLatestImportOperations = os.getApiV1GetLatestImportOperations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1DownloadPendingFiles = os.postApiV1DownloadPendingFiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1DownloadPendingAvatars = os.postApiV1DownloadPendingAvatars.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1GetCurrentImportOperation = os.getApiV1GetCurrentImportOperation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1ImportersList = os.getApiV1ImportersList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1ImportNew = os.postApiV1ImportNew.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1ImportAddUsers = os.postApiV1ImportAddUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1ImportRun = os.postApiV1ImportRun.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1ImportStatus = os.getApiV1ImportStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1ImportClear = os.postApiV1ImportClear.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1InstancesGet = os.getApiV1InstancesGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1ModerationReportsByUsers = os.getApiV1ModerationReportsByUsers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1ModerationUserReportedMessages =
  os.getApiV1ModerationUserReportedMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1ModerationReports = os.getApiV1ModerationReports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1ModerationReportInfo = os.getApiV1ModerationReportInfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1ModerationDismissReports = os.postApiV1ModerationDismissReports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1ModerationUserDeleteReportedMessages =
  os.postApiV1ModerationUserDeleteReportedMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1ModerationDismissUserReports =
  os.postApiV1ModerationDismissUserReports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1ModerationUserReportsByUserId =
  os.getApiV1ModerationUserReportsByUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1ModerationUserReports = os.getApiV1ModerationUserReports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1SessionsList = os.getApiV1SessionsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1SessionsListAll = os.getApiV1SessionsListAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1SessionsInfo = os.getApiV1SessionsInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1SessionsInfoAdmin = os.getApiV1SessionsInfoAdmin.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1SessionsLogoutMe = os.postApiV1SessionsLogoutMe.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1SessionsLogout = os.postApiV1SessionsLogout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1PwGetPolicy = os.getApiV1PwGetPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VideoConferenceCapabilities = os.getApiV1VideoConferenceCapabilities.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1VideoConferenceList = os.getApiV1VideoConferenceList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1VideoConferenceInfo = os.getApiV1VideoConferenceInfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1VideoConferenceProviders = os.getApiV1VideoConferenceProviders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1VideoConferenceStart = os.postApiV1VideoConferenceStart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1VideoConferenceJoin = os.postApiV1VideoConferenceJoin.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1VideoConferenceCancel = os.postApiV1VideoConferenceCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1VideoConferenceDecline = os.postApiV1VideoConferenceDecline.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1VideoConferenceLeave = os.postApiV1VideoConferenceLeave.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1VideoConferenceHeartbeat = os.postApiV1VideoConferenceHeartbeat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1VideoConferenceRing = os.postApiV1VideoConferenceRing.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1VideoConferenceAddParticipants =
  os.postApiV1VideoConferenceAddParticipants.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideoConferenceRename = os.postApiV1VideoConferenceRename.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1VideoConferenceShareChat = os.postApiV1VideoConferenceShareChat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1VideoConferenceJoinable = os.getApiV1VideoConferenceJoinable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1MediaCallsState = os.getApiV1MediaCallsState.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1MediaCallsInfo = os.getApiV1MediaCallsInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1AuditAuditions = os.getApiV1AuditAuditions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1AuditMessages = os.postApiV1AuditMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1AuditOmnichannelMessages = os.postApiV1AuditOmnichannelMessages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

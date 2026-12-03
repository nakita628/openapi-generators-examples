import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV4AuthLogin = os.postV4AuthLogin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4AuthOpenidLogin = os.getV4AuthOpenidLogin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4AuthOpenidLogin = os.postV4AuthOpenidLogin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4AuthPing = os.getV4AuthPing.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4AuthRecoverUsername = os.postV4AuthRecoverUsername.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4AuthResetPassword = os.postV4AuthResetPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4AuthResetPasswordToken = os.getV4AuthResetPasswordToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4AuthResetPasswordToken = os.putV4AuthResetPasswordToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4ConfigInfoDefaults = os.getV4ConfigInfoDefaults.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4ConfigInfoGeneral = os.getV4ConfigInfoGeneral.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4ConfigInfoInfrastructure = os.getV4ConfigInfoInfrastructure.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4ConfigInfoNotificationsChannels = os.getV4ConfigInfoNotificationsChannels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4ConfigInfoPoliciesAlgorithms = os.getV4ConfigInfoPoliciesAlgorithms.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4ConfigInfoPoliciesClassifications =
  os.getV4ConfigInfoPoliciesClassifications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4ConfigInfoPoliciesGuestUsers = os.getV4ConfigInfoPoliciesGuestUsers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4ConfigInfoPoliciesPasswords = os.getV4ConfigInfoPoliciesPasswords.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4ConfigInfoProductPackages = os.getV4ConfigInfoProductPackages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4ConfigInfoProductPackagesCurrent =
  os.getV4ConfigInfoProductPackagesCurrent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4ConfigInfoS3Tags = os.getV4ConfigInfoS3Tags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4ConfigSettings = os.getV4ConfigSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV4ConfigSettings = os.putV4ConfigSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4DownloadsAvatarUserIdUuid = os.getV4DownloadsAvatarUserIdUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4DownloadsZipToken = os.getV4DownloadsZipToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4DownloadsToken = os.getV4DownloadsToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4EventlogAuditsNodeInfo = os.getV4EventlogAuditsNodeInfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4EventlogAuditsNodes = os.getV4EventlogAuditsNodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4EventlogEvents = os.getV4EventlogEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4EventlogOperations = os.getV4EventlogOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4Groups = os.getV4Groups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4Groups = os.postV4Groups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4GroupsGroupId = os.getV4GroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV4GroupsGroupId = os.putV4GroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV4GroupsGroupId = os.deleteV4GroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4GroupsGroupIdLastAdminRooms = os.getV4GroupsGroupIdLastAdminRooms.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4GroupsGroupIdRoles = os.getV4GroupsGroupIdRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4GroupsGroupIdRooms = os.getV4GroupsGroupIdRooms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4GroupsGroupIdUsers = os.getV4GroupsGroupIdUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4GroupsGroupIdUsers = os.postV4GroupsGroupIdUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV4GroupsGroupIdUsers = os.deleteV4GroupsGroupIdUsers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4InternalTenantSubscriptionPlan = os.getV4InternalTenantSubscriptionPlan.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4InternalTenantSubscriptionPlan = os.putV4InternalTenantSubscriptionPlan.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4Nodes = os.getV4Nodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV4Nodes = os.deleteV4Nodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV4NodesCommentsCommentId = os.putV4NodesCommentsCommentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV4NodesCommentsCommentId = os.deleteV4NodesCommentsCommentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV4NodesDeletedNodes = os.deleteV4NodesDeletedNodes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4NodesDeletedNodesActionsRestore =
  os.postV4NodesDeletedNodesActionsRestore.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4NodesDeletedNodesDeletedNodeId = os.getV4NodesDeletedNodesDeletedNodeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4NodesFavorites = os.putV4NodesFavorites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV4NodesFiles = os.putV4NodesFiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4NodesFilesKeys = os.postV4NodesFilesKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4NodesFilesUploads = os.postV4NodesFilesUploads.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4NodesFilesUploadsUploadId = os.getV4NodesFilesUploadsUploadId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4NodesFilesUploadsUploadId = os.postV4NodesFilesUploadsUploadId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4NodesFilesUploadsUploadId = os.putV4NodesFilesUploadsUploadId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV4NodesFilesUploadsUploadId = os.deleteV4NodesFilesUploadsUploadId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4NodesFilesUploadsUploadIdS3 = os.putV4NodesFilesUploadsUploadIdS3.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4NodesFilesUploadsUploadIdS3Urls =
  os.postV4NodesFilesUploadsUploadIdS3Urls.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4NodesFilesVersionsReferenceId = os.getV4NodesFilesVersionsReferenceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4NodesFilesFileId = os.putV4NodesFilesFileId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4NodesFilesFileIdDataRoomFileKey = os.getV4NodesFilesFileIdDataRoomFileKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4NodesFilesFileIdDataSpaceFileKey =
  os.getV4NodesFilesFileIdDataSpaceFileKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4NodesFilesFileIdDownloads = os.postV4NodesFilesFileIdDownloads.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4NodesFilesFileIdUserFileKey = os.getV4NodesFilesFileIdUserFileKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4NodesFolders = os.postV4NodesFolders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV4NodesFoldersFolderId = os.putV4NodesFoldersFolderId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4NodesMissingFileKeys = os.getV4NodesMissingFileKeys.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4NodesRooms = os.postV4NodesRooms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4NodesRoomsPending = os.getV4NodesRoomsPending.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV4NodesRoomsPending = os.putV4NodesRoomsPending.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV4NodesRoomsRoomId = os.putV4NodesRoomsRoomId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV4NodesRoomsRoomIdConfig = os.putV4NodesRoomsRoomIdConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4NodesRoomsRoomIdEncrypt = os.putV4NodesRoomsRoomIdEncrypt.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4NodesRoomsRoomIdEvents = os.getV4NodesRoomsRoomIdEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4NodesRoomsRoomIdGroups = os.getV4NodesRoomsRoomIdGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4NodesRoomsRoomIdGroups = os.putV4NodesRoomsRoomIdGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV4NodesRoomsRoomIdGroups = os.deleteV4NodesRoomsRoomIdGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4NodesRoomsRoomIdGuestUsers = os.putV4NodesRoomsRoomIdGuestUsers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4NodesRoomsRoomIdKeypair = os.getV4NodesRoomsRoomIdKeypair.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4NodesRoomsRoomIdKeypair = os.postV4NodesRoomsRoomIdKeypair.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV4NodesRoomsRoomIdKeypair = os.deleteV4NodesRoomsRoomIdKeypair.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4NodesRoomsRoomIdKeypairs = os.getV4NodesRoomsRoomIdKeypairs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4NodesRoomsRoomIdKeypairs = os.postV4NodesRoomsRoomIdKeypairs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4NodesRoomsRoomIdPolicies = os.getV4NodesRoomsRoomIdPolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4NodesRoomsRoomIdPolicies = os.putV4NodesRoomsRoomIdPolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4NodesRoomsRoomIdS3Tags = os.getV4NodesRoomsRoomIdS3Tags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4NodesRoomsRoomIdS3Tags = os.postV4NodesRoomsRoomIdS3Tags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4NodesRoomsRoomIdUsers = os.getV4NodesRoomsRoomIdUsers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4NodesRoomsRoomIdUsers = os.putV4NodesRoomsRoomIdUsers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV4NodesRoomsRoomIdUsers = os.deleteV4NodesRoomsRoomIdUsers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4NodesRoomsRoomIdWebhooks = os.getV4NodesRoomsRoomIdWebhooks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4NodesRoomsRoomIdWebhooks = os.putV4NodesRoomsRoomIdWebhooks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4NodesSearch = os.getV4NodesSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4NodesZip = os.postV4NodesZip.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4NodesZipDownload = os.postV4NodesZipDownload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4NodesNodeId = os.getV4NodesNodeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV4NodesNodeId = os.deleteV4NodesNodeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4NodesNodeIdComments = os.getV4NodesNodeIdComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4NodesNodeIdComments = os.postV4NodesNodeIdComments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4NodesNodeIdCopyTo = os.postV4NodesNodeIdCopyTo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4NodesNodeIdDeletedNodes = os.getV4NodesNodeIdDeletedNodes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV4NodesNodeIdDeletedNodes = os.deleteV4NodesNodeIdDeletedNodes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4NodesNodeIdDeletedNodesVersions = os.getV4NodesNodeIdDeletedNodesVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4NodesNodeIdFavorite = os.postV4NodesNodeIdFavorite.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV4NodesNodeIdFavorite = os.deleteV4NodesNodeIdFavorite.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4NodesNodeIdMoveTo = os.postV4NodesNodeIdMoveTo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4NodesNodeIdParents = os.getV4NodesNodeIdParents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4ProvisioningCustomers = os.getV4ProvisioningCustomers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4ProvisioningCustomers = os.postV4ProvisioningCustomers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4ProvisioningCustomersCustomerId = os.getV4ProvisioningCustomersCustomerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4ProvisioningCustomersCustomerId = os.putV4ProvisioningCustomersCustomerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV4ProvisioningCustomersCustomerId =
  os.deleteV4ProvisioningCustomersCustomerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4ProvisioningCustomersCustomerIdCustomerAttributes =
  os.getV4ProvisioningCustomersCustomerIdCustomerAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4ProvisioningCustomersCustomerIdCustomerAttributes =
  os.postV4ProvisioningCustomersCustomerIdCustomerAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV4ProvisioningCustomersCustomerIdCustomerAttributes =
  os.putV4ProvisioningCustomersCustomerIdCustomerAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV4ProvisioningCustomersCustomerIdCustomerAttributesKey =
  os.deleteV4ProvisioningCustomersCustomerIdCustomerAttributesKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4ProvisioningCustomersCustomerIdUsers =
  os.getV4ProvisioningCustomersCustomerIdUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4ProvisioningWebhooks = os.getV4ProvisioningWebhooks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4ProvisioningWebhooks = os.postV4ProvisioningWebhooks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4ProvisioningWebhooksEventTypes = os.getV4ProvisioningWebhooksEventTypes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4ProvisioningWebhooksWebhookId = os.getV4ProvisioningWebhooksWebhookId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4ProvisioningWebhooksWebhookId = os.putV4ProvisioningWebhooksWebhookId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV4ProvisioningWebhooksWebhookId =
  os.deleteV4ProvisioningWebhooksWebhookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4ProvisioningWebhooksWebhookIdResetLifetime =
  os.postV4ProvisioningWebhooksWebhookIdResetLifetime.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4PublicSharesDownloadsAccessKey = os.getV4PublicSharesDownloadsAccessKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4PublicSharesDownloadsAccessKey = os.postV4PublicSharesDownloadsAccessKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4PublicSharesDownloadsAccessKeyToken =
  os.getV4PublicSharesDownloadsAccessKeyToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4PublicSharesUploadsAccessKey = os.getV4PublicSharesUploadsAccessKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4PublicSharesUploadsAccessKey = os.postV4PublicSharesUploadsAccessKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4PublicSharesUploadsAccessKeyUploadId =
  os.getV4PublicSharesUploadsAccessKeyUploadId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4PublicSharesUploadsAccessKeyUploadId =
  os.postV4PublicSharesUploadsAccessKeyUploadId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV4PublicSharesUploadsAccessKeyUploadId =
  os.putV4PublicSharesUploadsAccessKeyUploadId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV4PublicSharesUploadsAccessKeyUploadId =
  os.deleteV4PublicSharesUploadsAccessKeyUploadId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV4PublicSharesUploadsAccessKeyUploadIdS3 =
  os.putV4PublicSharesUploadsAccessKeyUploadIdS3.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4PublicSharesUploadsAccessKeyUploadIdS3Urls =
  os.postV4PublicSharesUploadsAccessKeyUploadIdS3Urls.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4PublicSoftwareThirdPartyDependencies =
  os.getV4PublicSoftwareThirdPartyDependencies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4PublicSoftwareVersion = os.getV4PublicSoftwareVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4PublicSystemInfo = os.getV4PublicSystemInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4PublicSystemInfoAuthAd = os.getV4PublicSystemInfoAuthAd.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4PublicSystemInfoAuthOpenid = os.getV4PublicSystemInfoAuthOpenid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4PublicTime = os.getV4PublicTime.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4ResourcesUserNotificationsScopes =
  os.getV4ResourcesUserNotificationsScopes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4ResourcesUsersUserIdAvatarUuid = os.getV4ResourcesUsersUserIdAvatarUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4Roles = os.getV4Roles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4RolesRoleIdGroups = os.getV4RolesRoleIdGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4RolesRoleIdGroups = os.postV4RolesRoleIdGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV4RolesRoleIdGroups = os.deleteV4RolesRoleIdGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4RolesRoleIdUsers = os.getV4RolesRoleIdUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4RolesRoleIdUsers = os.postV4RolesRoleIdUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV4RolesRoleIdUsers = os.deleteV4RolesRoleIdUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4Settings = os.getV4Settings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV4Settings = os.putV4Settings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4SettingsKeypair = os.getV4SettingsKeypair.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4SettingsKeypair = os.postV4SettingsKeypair.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV4SettingsKeypair = os.deleteV4SettingsKeypair.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4SettingsKeypairs = os.getV4SettingsKeypairs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4SettingsKeypairs = os.postV4SettingsKeypairs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4SettingsNotificationsChannels = os.getV4SettingsNotificationsChannels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4SettingsNotificationsChannels = os.putV4SettingsNotificationsChannels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4SettingsWebhooks = os.getV4SettingsWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4SettingsWebhooks = os.postV4SettingsWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4SettingsWebhooksEventTypes = os.getV4SettingsWebhooksEventTypes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4SettingsWebhooksWebhookId = os.getV4SettingsWebhooksWebhookId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4SettingsWebhooksWebhookId = os.putV4SettingsWebhooksWebhookId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV4SettingsWebhooksWebhookId = os.deleteV4SettingsWebhooksWebhookId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4SettingsWebhooksWebhookIdResetLifetime =
  os.postV4SettingsWebhooksWebhookIdResetLifetime.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4SharesDownloads = os.getV4SharesDownloads.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4SharesDownloads = os.postV4SharesDownloads.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV4SharesDownloads = os.putV4SharesDownloads.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV4SharesDownloads = os.deleteV4SharesDownloads.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4SharesDownloadsShareId = os.getV4SharesDownloadsShareId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4SharesDownloadsShareId = os.putV4SharesDownloadsShareId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV4SharesDownloadsShareId = os.deleteV4SharesDownloadsShareId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4SharesDownloadsShareIdEmail = os.postV4SharesDownloadsShareIdEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4SharesDownloadsShareIdQr = os.getV4SharesDownloadsShareIdQr.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4SharesUploads = os.getV4SharesUploads.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4SharesUploads = os.postV4SharesUploads.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV4SharesUploads = os.putV4SharesUploads.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV4SharesUploads = os.deleteV4SharesUploads.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4SharesUploadsShareId = os.getV4SharesUploadsShareId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4SharesUploadsShareId = os.putV4SharesUploadsShareId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV4SharesUploadsShareId = os.deleteV4SharesUploadsShareId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4SharesUploadsShareIdEmail = os.postV4SharesUploadsShareIdEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4SharesUploadsShareIdQr = os.getV4SharesUploadsShareIdQr.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4SystemConfigActionsTestAd = os.postV4SystemConfigActionsTestAd.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4SystemConfigActionsTestRadius = os.postV4SystemConfigActionsTestRadius.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4SystemConfigAuthAds = os.getV4SystemConfigAuthAds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4SystemConfigAuthAds = os.postV4SystemConfigAuthAds.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4SystemConfigAuthAdsAdId = os.getV4SystemConfigAuthAdsAdId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4SystemConfigAuthAdsAdId = os.putV4SystemConfigAuthAdsAdId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV4SystemConfigAuthAdsAdId = os.deleteV4SystemConfigAuthAdsAdId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4SystemConfigAuthOpenidIdps = os.getV4SystemConfigAuthOpenidIdps.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4SystemConfigAuthOpenidIdps = os.postV4SystemConfigAuthOpenidIdps.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4SystemConfigAuthOpenidIdpsIdpId = os.getV4SystemConfigAuthOpenidIdpsIdpId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4SystemConfigAuthOpenidIdpsIdpId = os.putV4SystemConfigAuthOpenidIdpsIdpId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV4SystemConfigAuthOpenidIdpsIdpId =
  os.deleteV4SystemConfigAuthOpenidIdpsIdpId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4SystemConfigAuthRadius = os.getV4SystemConfigAuthRadius.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4SystemConfigAuthRadius = os.postV4SystemConfigAuthRadius.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4SystemConfigAuthRadius = os.putV4SystemConfigAuthRadius.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV4SystemConfigAuthRadius = os.deleteV4SystemConfigAuthRadius.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4SystemConfigOauthClients = os.getV4SystemConfigOauthClients.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4SystemConfigOauthClients = os.postV4SystemConfigOauthClients.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4SystemConfigOauthClientsClientId =
  os.getV4SystemConfigOauthClientsClientId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV4SystemConfigOauthClientsClientId =
  os.putV4SystemConfigOauthClientsClientId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV4SystemConfigOauthClientsClientId =
  os.deleteV4SystemConfigOauthClientsClientId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4SystemConfigPoliciesClassifications =
  os.getV4SystemConfigPoliciesClassifications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV4SystemConfigPoliciesClassifications =
  os.putV4SystemConfigPoliciesClassifications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4SystemConfigPoliciesGuestUsers = os.getV4SystemConfigPoliciesGuestUsers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4SystemConfigPoliciesGuestUsers = os.putV4SystemConfigPoliciesGuestUsers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4SystemConfigPoliciesMfa = os.getV4SystemConfigPoliciesMfa.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4SystemConfigPoliciesMfa = os.putV4SystemConfigPoliciesMfa.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4SystemConfigPoliciesPasswords = os.getV4SystemConfigPoliciesPasswords.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4SystemConfigPoliciesPasswords = os.putV4SystemConfigPoliciesPasswords.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4SystemConfigPoliciesPasswordsEnforceChange =
  os.postV4SystemConfigPoliciesPasswordsEnforceChange.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4SystemConfigPoliciesPasswordsPasswordType =
  os.getV4SystemConfigPoliciesPasswordsPasswordType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4SystemConfigSettingsAuth = os.getV4SystemConfigSettingsAuth.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4SystemConfigSettingsAuth = os.putV4SystemConfigSettingsAuth.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4SystemConfigSettingsDefaults = os.getV4SystemConfigSettingsDefaults.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4SystemConfigSettingsDefaults = os.putV4SystemConfigSettingsDefaults.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4SystemConfigSettingsEventlog = os.getV4SystemConfigSettingsEventlog.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4SystemConfigSettingsEventlog = os.putV4SystemConfigSettingsEventlog.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4SystemConfigSettingsGeneral = os.getV4SystemConfigSettingsGeneral.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4SystemConfigSettingsGeneral = os.putV4SystemConfigSettingsGeneral.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4SystemConfigSettingsInfrastructure =
  os.getV4SystemConfigSettingsInfrastructure.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4SystemConfigSettingsSyslog = os.getV4SystemConfigSettingsSyslog.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4SystemConfigSettingsSyslog = os.putV4SystemConfigSettingsSyslog.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4SystemConfigStorageS3 = os.getV4SystemConfigStorageS3.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4SystemConfigStorageS3 = os.postV4SystemConfigStorageS3.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4SystemConfigStorageS3 = os.putV4SystemConfigStorageS3.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4SystemConfigStorageS3Tags = os.getV4SystemConfigStorageS3Tags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4SystemConfigStorageS3Tags = os.postV4SystemConfigStorageS3Tags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4SystemConfigStorageS3TagsId = os.getV4SystemConfigStorageS3TagsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV4SystemConfigStorageS3TagsId = os.deleteV4SystemConfigStorageS3TagsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4UploadsToken = os.postV4UploadsToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV4UploadsToken = os.putV4UploadsToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV4UploadsToken = os.deleteV4UploadsToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4UserAccount = os.getV4UserAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV4UserAccount = os.putV4UserAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4UserAccountAvatar = os.getV4UserAccountAvatar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4UserAccountAvatar = os.postV4UserAccountAvatar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV4UserAccountAvatar = os.deleteV4UserAccountAvatar.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4UserAccountCustomer = os.getV4UserAccountCustomer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV4UserAccountCustomer = os.putV4UserAccountCustomer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4UserAccountCustomerKeypair = os.getV4UserAccountCustomerKeypair.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4UserAccountKeypair = os.getV4UserAccountKeypair.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4UserAccountKeypair = os.postV4UserAccountKeypair.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV4UserAccountKeypair = os.deleteV4UserAccountKeypair.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4UserAccountKeypairs = os.getV4UserAccountKeypairs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4UserAccountKeypairs = os.postV4UserAccountKeypairs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4UserAccountMfa = os.getV4UserAccountMfa.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV4UserAccountMfa = os.deleteV4UserAccountMfa.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4UserAccountMfaTotp = os.getV4UserAccountMfaTotp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4UserAccountMfaTotp = os.postV4UserAccountMfaTotp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV4UserAccountMfaTotpId = os.deleteV4UserAccountMfaTotpId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4UserAccountPassword = os.putV4UserAccountPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4UserLogout = os.postV4UserLogout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4UserNotificationsConfig = os.getV4UserNotificationsConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4UserNotificationsConfigId = os.putV4UserNotificationsConfigId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4UserOauthApprovals = os.getV4UserOauthApprovals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV4UserOauthApprovalsClientId = os.deleteV4UserOauthApprovalsClientId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4UserOauthAuthorizations = os.getV4UserOauthAuthorizations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV4UserOauthAuthorizationsClientId =
  os.deleteV4UserOauthAuthorizationsClientId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV4UserOauthAuthorizationsClientIdAuthorizationId =
  os.deleteV4UserOauthAuthorizationsClientIdAuthorizationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4UserPing = os.getV4UserPing.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4UserProfileAttributes = os.getV4UserProfileAttributes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4UserProfileAttributes = os.postV4UserProfileAttributes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4UserProfileAttributes = os.putV4UserProfileAttributes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV4UserProfileAttributesKey = os.deleteV4UserProfileAttributesKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4UserSubscriptionsDownloadShares = os.getV4UserSubscriptionsDownloadShares.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4UserSubscriptionsDownloadShares = os.putV4UserSubscriptionsDownloadShares.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4UserSubscriptionsDownloadSharesShareId =
  os.postV4UserSubscriptionsDownloadSharesShareId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV4UserSubscriptionsDownloadSharesShareId =
  os.deleteV4UserSubscriptionsDownloadSharesShareId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4UserSubscriptionsNodes = os.getV4UserSubscriptionsNodes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4UserSubscriptionsNodes = os.putV4UserSubscriptionsNodes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4UserSubscriptionsNodesNodeId = os.postV4UserSubscriptionsNodesNodeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV4UserSubscriptionsNodesNodeId = os.deleteV4UserSubscriptionsNodesNodeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4UserSubscriptionsUploadShares = os.getV4UserSubscriptionsUploadShares.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4UserSubscriptionsUploadShares = os.putV4UserSubscriptionsUploadShares.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4UserSubscriptionsUploadSharesShareId =
  os.postV4UserSubscriptionsUploadSharesShareId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV4UserSubscriptionsUploadSharesShareId =
  os.deleteV4UserSubscriptionsUploadSharesShareId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4Users = os.getV4Users.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4Users = os.postV4Users.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4UsersUserId = os.getV4UsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV4UsersUserId = os.putV4UsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV4UsersUserId = os.deleteV4UsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4UsersUserIdGroups = os.getV4UsersUserIdGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4UsersUserIdLastAdminRooms = os.getV4UsersUserIdLastAdminRooms.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4UsersUserIdMfaEmergencyCode = os.postV4UsersUserIdMfaEmergencyCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4UsersUserIdRoles = os.getV4UsersUserIdRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4UsersUserIdRooms = os.getV4UsersUserIdRooms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4UsersUserIdUserAttributes = os.getV4UsersUserIdUserAttributes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4UsersUserIdUserAttributes = os.postV4UsersUserIdUserAttributes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV4UsersUserIdUserAttributes = os.putV4UsersUserIdUserAttributes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV4UsersUserIdUserAttributesKey = os.deleteV4UsersUserIdUserAttributesKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

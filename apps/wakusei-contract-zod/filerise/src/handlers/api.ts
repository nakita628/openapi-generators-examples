import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiAdminAclGetGrantsPhp = os.getApiAdminAclGetGrantsPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiAdminAclSaveGrantsPhp = os.postApiAdminAclSaveGrantsPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiAdminAddUserPhp = os.postApiAdminAddUserPhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAdminChangeUserPasswordPhp = os.postApiAdminChangeUserPasswordPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiAdminClamavTestPhp = os.postApiAdminClamavTestPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiAdminDiskUsageDeleteSnapshotPhp =
  os.postApiAdminDiskUsageDeleteSnapshotPhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAdminDiskUsageSummaryPhp = os.getApiAdminDiskUsageSummaryPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiAdminDiskUsageTriggerScanPhp = os.postApiAdminDiskUsageTriggerScanPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiAdminDownloadProBundlePhp = os.postApiAdminDownloadProBundlePhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiAdminGetConfigPhp = os.getApiAdminGetConfigPhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAdminGetUsersPhp = os.getApiAdminGetUsersPhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAdminInstallProBundlePhp = os.postApiAdminInstallProBundlePhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiAdminOidcDebugInfoPhp = os.getApiAdminOidcDebugInfoPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiAdminOidcTestPhp = os.postApiAdminOidcTestPhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAdminReadMetadataPhp = os.getApiAdminReadMetadataPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiAdminRemoveUserPhp = os.deleteApiAdminRemoveUserPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiAdminResumableCleanupPhp = os.postApiAdminResumableCleanupPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiAdminSetEncryptionKeyPhp = os.postApiAdminSetEncryptionKeyPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiAdminSetLicensePhp = os.postApiAdminSetLicensePhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiAdminUpdateConfigPhp = os.putApiAdminUpdateConfigPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiAdminUpdateUserPermissionsPhp = os.putApiAdminUpdateUserPermissionsPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiAdminVirusLogPhp = os.getApiAdminVirusLogPhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAuthAuthPhp = os.postApiAuthAuthPhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAuthCheckAuthPhp = os.getApiAuthCheckAuthPhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAuthLoginBasicPhp = os.getApiAuthLoginBasicPhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAuthLogoutPhp = os.postApiAuthLogoutPhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAuthTokenPhp = os.getApiAuthTokenPhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiFileCopyFilesPhp = os.postApiFileCopyFilesPhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiFileCreateFilePhp = os.postApiFileCreateFilePhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiFileCreateShareLinkPhp = os.postApiFileCreateShareLinkPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiFileDeleteFilesPhp = os.postApiFileDeleteFilesPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiFileDeleteShareLinkPhp = os.postApiFileDeleteShareLinkPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiFileDeleteTrashFilesPhp = os.postApiFileDeleteTrashFilesPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiFileDownloadPhp = os.getApiFileDownloadPhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiFileDownloadZipPhp = os.postApiFileDownloadZipPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiFileDownloadZipFilePhp = os.getApiFileDownloadZipFilePhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiFileExtractZipPhp = os.postApiFileExtractZipPhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiFileGetFileListPhp = os.getApiFileGetFileListPhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiFileGetFileTagPhp = os.getApiFileGetFileTagPhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiFileGetShareLinksPhp = os.getApiFileGetShareLinksPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiFileGetTrashItemsPhp = os.getApiFileGetTrashItemsPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiFileMoveFilesPhp = os.postApiFileMoveFilesPhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiFileRenameFilePhp = os.putApiFileRenameFilePhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiFileRestoreFilesPhp = os.postApiFileRestoreFilesPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiFileSaveFilePhp = os.putApiFileSaveFilePhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiFileSaveFileTagPhp = os.postApiFileSaveFileTagPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiFileSharePhp = os.getApiFileSharePhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiFileSnippetPhp = os.getApiFileSnippetPhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiFileThumbnailPhp = os.getApiFileThumbnailPhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiFileZipStatusPhp = os.getApiFileZipStatusPhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiFolderCapabilitiesPhp = os.getApiFolderCapabilitiesPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiFolderCreateFolderPhp = os.postApiFolderCreateFolderPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiFolderCreateShareFolderLinkPhp =
  os.postApiFolderCreateShareFolderLinkPhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiFolderDeleteFolderPhp = os.postApiFolderDeleteFolderPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiFolderDeleteShareFolderLinkPhp =
  os.postApiFolderDeleteShareFolderLinkPhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiFolderDownloadSharedFilePhp = os.getApiFolderDownloadSharedFilePhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiFolderDownloadSharedFolderPhp = os.getApiFolderDownloadSharedFolderPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiFolderEncryptionJobStartPhp = os.postApiFolderEncryptionJobStartPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiFolderEncryptionJobStatusPhp = os.getApiFolderEncryptionJobStatusPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiFolderEncryptionJobTickPhp = os.postApiFolderEncryptionJobTickPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiFolderEncryptionPlanPhp = os.getApiFolderEncryptionPlanPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiFolderGetFolderColorsPhp = os.getApiFolderGetFolderColorsPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiFolderGetFolderEncryptionPhp = os.getApiFolderGetFolderEncryptionPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiFolderGetFolderListPhp = os.getApiFolderGetFolderListPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiFolderGetShareFolderLinksPhp = os.getApiFolderGetShareFolderLinksPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiFolderIsEmptyPhp = os.getApiFolderIsEmptyPhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiFolderListChildrenPhp = os.getApiFolderListChildrenPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiFolderMoveFolderPhp = os.postApiFolderMoveFolderPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiFolderRenameFolderPhp = os.postApiFolderRenameFolderPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiFolderSaveFolderColorPhp = os.postApiFolderSaveFolderColorPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiFolderSetFolderEncryptionPhp = os.postApiFolderSetFolderEncryptionPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiFolderShareFolderPhp = os.getApiFolderShareFolderPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiFolderUploadToSharedFolderPhp = os.postApiFolderUploadToSharedFolderPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiMediaGetProgressPhp = os.getApiMediaGetProgressPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiMediaGetViewedMapPhp = os.getApiMediaGetViewedMapPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiMediaUpdateProgressPhp = os.postApiMediaUpdateProgressPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiOnlyofficeCallbackPhp = os.postApiOnlyofficeCallbackPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiOnlyofficeConfigPhp = os.getApiOnlyofficeConfigPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiOnlyofficeSignedDownloadPhp = os.getApiOnlyofficeSignedDownloadPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiOnlyofficeStatusPhp = os.getApiOnlyofficeStatusPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiProAuditExportCsvPhp = os.getApiProAuditExportCsvPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiProAuditListPhp = os.getApiProAuditListPhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiProDiskUsageChildrenPhp = os.getApiProDiskUsageChildrenPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiProDiskUsageDeleteFilePermanentPhp =
  os.postApiProDiskUsageDeleteFilePermanentPhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiProDiskUsageDeleteFolderRecursivePhp =
  os.postApiProDiskUsageDeleteFolderRecursivePhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiProDiskUsageTopFilesPhp = os.getApiProDiskUsageTopFilesPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiProGroupsListPhp = os.getApiProGroupsListPhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiProGroupsSavePhp = os.postApiProGroupsSavePhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiProPortalsGetPhp = os.getApiProPortalsGetPhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiProPortalsListPhp = os.getApiProPortalsListPhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiProPortalsPublicMetaPhp = os.getApiProPortalsPublicMetaPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiProPortalsSavePhp = os.postApiProPortalsSavePhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiProPortalsSubmissionsPhp = os.getApiProPortalsSubmissionsPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiProPortalsSubmitFormPhp = os.postApiProPortalsSubmitFormPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiProPortalsUploadLogoPhp = os.postApiProPortalsUploadLogoPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiProSearchQueryPhp = os.getApiProSearchQueryPhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiProUploadBrandLogoPhp = os.postApiProUploadBrandLogoPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiProfileChangePasswordPhp = os.postApiProfileChangePasswordPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiProfileGetCurrentUserPhp = os.getApiProfileGetCurrentUserPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiProfileGetUserPermissionsPhp = os.getApiProfileGetUserPermissionsPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiProfileTotpDisablePhp = os.putApiProfileTotpDisablePhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiProfileTotpRecoverPhp = os.postApiProfileTotpRecoverPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiProfileTotpSaveCodePhp = os.postApiProfileTotpSaveCodePhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiProfileTotpSetupPhp = os.getApiProfileTotpSetupPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiProfileTotpVerifyPhp = os.postApiProfileTotpVerifyPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiProfileUpdateUserPanelPhp = os.putApiProfileUpdateUserPanelPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiProfileUploadPicturePhp = os.postApiProfileUploadPicturePhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiPublicSiteConfigPhp = os.getApiPublicSiteConfigPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiUploadCheckExistingPhp = os.postApiUploadCheckExistingPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiUploadRemoveChunksPhp = os.postApiUploadRemoveChunksPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiUploadUploadPhp = os.postApiUploadUploadPhp.handler(async ({ input }) => { throw new Error('Not implemented') })

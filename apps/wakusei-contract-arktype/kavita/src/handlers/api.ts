import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiAccountOidcAuthenticated = os.getApiAccountOidcAuthenticated.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiAccountClearOidcLink = os.postApiAccountClearOidcLink.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiAccount = os.getApiAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAccountResetPassword = os.postApiAccountResetPassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiAccountRegister = os.postApiAccountRegister.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAccountLogin = os.postApiAccountLogin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAccountRefreshAccount = os.getApiAccountRefreshAccount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiAccountRefreshToken = os.postApiAccountRefreshToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiAccountRoles = os.getApiAccountRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAccountUpdateUsername = os.postApiAccountUpdateUsername.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiAccountUpdateEmail = os.postApiAccountUpdateEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiAccountUpdateAgeRestriction = os.postApiAccountUpdateAgeRestriction.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiAccountUpdate = os.postApiAccountUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAccountInviteUrl = os.getApiAccountInviteUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAccountInvite = os.postApiAccountInvite.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAccountConfirmEmail = os.postApiAccountConfirmEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiAccountConfirmEmailUpdate = os.postApiAccountConfirmEmailUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiAccountConfirmPasswordReset = os.postApiAccountConfirmPasswordReset.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiAccountForgotPassword = os.postApiAccountForgotPassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiAccountEmailConfirmed = os.getApiAccountEmailConfirmed.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiAccountConfirmMigrationEmail = os.postApiAccountConfirmMigrationEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiAccountResendConfirmationEmail =
  os.postApiAccountResendConfirmationEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAccountOpdsUrl = os.getApiAccountOpdsUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAccountIsEmailValid = os.getApiAccountIsEmailValid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiAccountAuthKeys = os.getApiAccountAuthKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAccountRotateAuthKey = os.postApiAccountRotateAuthKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiAccountCreateAuthKey = os.postApiAccountCreateAuthKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiAccountAuthKey = os.deleteApiAccountAuthKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiActivityCurrent = os.getApiActivityCurrent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAdminExists = os.getApiAdminExists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAnnotationAllFiltered = os.postApiAnnotationAllFiltered.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiAnnotationAll = os.getApiAnnotationAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAnnotationAllForSeries = os.getApiAnnotationAllForSeries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiAnnotationAnnotationId = os.getApiAnnotationAnnotationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiAnnotationCreate = os.postApiAnnotationCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAnnotationUpdate = os.postApiAnnotationUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAnnotationLike = os.postApiAnnotationLike.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAnnotationUnlike = os.postApiAnnotationUnlike.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiAnnotation = os.deleteApiAnnotation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAnnotationBulkDelete = os.postApiAnnotationBulkDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiAnnotationExportFilter = os.postApiAnnotationExportFilter.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiAnnotationExport = os.postApiAnnotationExport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiBookChapterIdBookInfo = os.getApiBookChapterIdBookInfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiBookChapterIdBookResources = os.getApiBookChapterIdBookResources.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiBookChapterIdChapters = os.getApiBookChapterIdChapters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiBookChapterIdBookPage = os.getApiBookChapterIdBookPage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiCblSync = os.postApiCblSync.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiCblFileImport = os.postApiCblFileImport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiCblUploadCblFile = os.postApiCblUploadCblFile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiCblRepoImport = os.postApiCblRepoImport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiCblReValidate = os.postApiCblReValidate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiCblFinalizeImport = os.postApiCblFinalizeImport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiCblRemapRules = os.getApiCblRemapRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiCblRemapRules = os.postApiCblRemapRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiCblRemapRulesAll = os.getApiCblRemapRulesAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiCblRemapRulesIdPromote = os.postApiCblRemapRulesIdPromote.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiCblRemapRulesIdDemote = os.postApiCblRemapRulesIdDemote.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiCblRemapRulesId = os.postApiCblRemapRulesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiCblRemapRulesId = os.deleteApiCblRemapRulesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiCblBrowse = os.getApiCblBrowse.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiChapter = os.getApiChapter.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiChapter = os.deleteApiChapter.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiChapterRestoreInfo = os.getApiChapterRestoreInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiChapterDeleteMultiple = os.postApiChapterDeleteMultiple.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiChapterUpdate = os.postApiChapterUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiChapterChapterDetailPlus = os.getApiChapterChapterDetailPlus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiCollection = os.getApiCollection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiCollection = os.deleteApiCollection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiCollectionSingle = os.getApiCollectionSingle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiCollectionAllSeries = os.getApiCollectionAllSeries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiCollectionNameExists = os.getApiCollectionNameExists.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiCollectionUpdate = os.postApiCollectionUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiCollectionPromoteMultiple = os.postApiCollectionPromoteMultiple.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiCollectionDeleteMultiple = os.postApiCollectionDeleteMultiple.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiCollectionUpdateForSeries = os.postApiCollectionUpdateForSeries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiCollectionUpdateSeries = os.postApiCollectionUpdateSeries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiCollectionMalStacks = os.getApiCollectionMalStacks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiCollectionImportStack = os.postApiCollectionImportStack.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiColorScapeSeries = os.getApiColorScapeSeries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiColorScapeVolume = os.getApiColorScapeVolume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiColorScapeChapter = os.getApiColorScapeChapter.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiColorScapePerson = os.getApiColorScapePerson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiColorScapeReadingList = os.getApiColorScapeReadingList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiColorScapeCollection = os.getApiColorScapeCollection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiDeviceCreate = os.postApiDeviceCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiDeviceUpdate = os.postApiDeviceUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiDevice = os.getApiDevice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiDevice = os.deleteApiDevice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiDeviceSendTo = os.postApiDeviceSendTo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiDeviceSendSeriesTo = os.postApiDeviceSendSeriesTo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiDeviceClientDevices = os.getApiDeviceClientDevices.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiDeviceClientAllDevices = os.getApiDeviceClientAllDevices.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiDeviceClientDevice = os.deleteApiDeviceClientDevice.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiDeviceClientUpdateName = os.postApiDeviceClientUpdateName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiDownloadVolumeSize = os.getApiDownloadVolumeSize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiDownloadBulkVolumeSize = os.postApiDownloadBulkVolumeSize.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiDownloadChapterSize = os.getApiDownloadChapterSize.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiDownloadBulkChapterSize = os.postApiDownloadBulkChapterSize.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiDownloadSeriesSize = os.getApiDownloadSeriesSize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiDownloadReadinglistSize = os.getApiDownloadReadinglistSize.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiDownloadBulkReadinglistSize = os.postApiDownloadBulkReadinglistSize.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiDownloadBulkSeriesSize = os.postApiDownloadBulkSeriesSize.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiDownloadVolume = os.getApiDownloadVolume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiDownloadChapter = os.getApiDownloadChapter.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiDownloadSeries = os.getApiDownloadSeries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiDownloadBookmarks = os.postApiDownloadBookmarks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiEmailAll = os.getApiEmailAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiFilterUpdateSeries = os.postApiFilterUpdateSeries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiFilterUpdateReadingList = os.postApiFilterUpdateReadingList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiFilterUpdatePerson = os.postApiFilterUpdatePerson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiFilterUpdateAnnotation = os.postApiFilterUpdateAnnotation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiFilter = os.getApiFilter.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiFilter = os.deleteApiFilter.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiFilterEncodeSeries = os.postApiFilterEncodeSeries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiFilterEncodeReadingList = os.postApiFilterEncodeReadingList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiFilterEncodePerson = os.postApiFilterEncodePerson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiFilterEncodeAnnotation = os.postApiFilterEncodeAnnotation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiFilterDecode = os.postApiFilterDecode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiFilterRename = os.postApiFilterRename.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiFontAll = os.getApiFontAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiFont = os.getApiFont.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiFont = os.deleteApiFont.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiFontUpload = os.postApiFontUpload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiFontUploadByUrl = os.postApiFontUploadByUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiHealth = os.getApiHealth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiImageChapterCover = os.getApiImageChapterCover.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiImageLibraryCover = os.getApiImageLibraryCover.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiImageVolumeCover = os.getApiImageVolumeCover.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiImageSeriesCover = os.getApiImageSeriesCover.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiImageCollectionCover = os.getApiImageCollectionCover.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiImageReadinglistCover = os.getApiImageReadinglistCover.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiImageBookmark = os.getApiImageBookmark.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiImageWebLink = os.getApiImageWebLink.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiImagePublisher = os.getApiImagePublisher.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiImagePersonCover = os.getApiImagePersonCover.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiImageUserCover = os.getApiImageUserCover.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiImageCoverUpload = os.getApiImageCoverUpload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiImageExternalSeries = os.getApiImageExternalSeries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiImageExternalVolume = os.getApiImageExternalVolume.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiImageExternalChapter = os.getApiImageExternalChapter.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiKavitaPlusAuditEntries = os.postApiKavitaPlusAuditEntries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiKavitaPlusAuditEntriesSeriesSeriesId =
  os.getApiKavitaPlusAuditEntriesSeriesSeriesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiKavitaPlusAuditStats = os.getApiKavitaPlusAuditStats.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiKavitaPlusAuditMyStats = os.getApiKavitaPlusAuditMyStats.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiKavitaPlusAuditMyActivity = os.postApiKavitaPlusAuditMyActivity.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiKavitaPlusAuditFailedScrobbleEvents =
  os.getApiKavitaPlusAuditFailedScrobbleEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV3ContentBookIdAnnotations = os.getApiV3ContentBookIdAnnotations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchApiV3ContentBookIdAnnotations = os.patchApiV3ContentBookIdAnnotations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV3ContentCheckforchanges = os.postApiV3ContentCheckforchanges.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiKoreaderApiKeyUsersAuth = os.getApiKoreaderApiKeyUsersAuth.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiKoreaderApiKeySyncsProgress = os.putApiKoreaderApiKeySyncsProgress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiKoreaderApiKeySyncsProgressEbookHash =
  os.getApiKoreaderApiKeySyncsProgressEbookHash.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiLibraryCreate = os.postApiLibraryCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiLibraryList = os.getApiLibraryList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiLibraryHasFilesAtRoot = os.postApiLibraryHasFilesAtRoot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiLibrary = os.getApiLibrary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiLibraryLibraries = os.getApiLibraryLibraries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiLibraryUserLibraries = os.getApiLibraryUserLibraries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiLibraryJumpBar = os.getApiLibraryJumpBar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiLibraryGrantAccess = os.postApiLibraryGrantAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiLibraryScan = os.postApiLibraryScan.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiLibraryFolderWatchRetry = os.postApiLibraryFolderWatchRetry.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiLibraryWatchStatus = os.getApiLibraryWatchStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiLibraryScanMultiple = os.postApiLibraryScanMultiple.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiLibraryScanAll = os.postApiLibraryScanAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiLibraryRefreshMetadata = os.postApiLibraryRefreshMetadata.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiLibraryRefreshMetadataMultiple =
  os.postApiLibraryRefreshMetadataMultiple.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiLibraryCopySettingsFrom = os.postApiLibraryCopySettingsFrom.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiLibraryScanFolder = os.postApiLibraryScanFolder.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiLibraryDelete = os.deleteApiLibraryDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiLibraryDeleteMultiple = os.deleteApiLibraryDeleteMultiple.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiLibraryNameExists = os.getApiLibraryNameExists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiLibraryUpdate = os.postApiLibraryUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiLibraryMetadataProviders = os.getApiLibraryMetadataProviders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiLibraryMetadataEnabledLibraries =
  os.getApiLibraryMetadataEnabledLibraries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiLibraryScrobbleEnabledLibraries =
  os.getApiLibraryScrobbleEnabledLibraries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiLibraryType = os.getApiLibraryType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiLicenseValidLicense = os.getApiLicenseValidLicense.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiLicenseHasLicense = os.getApiLicenseHasLicense.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiLicenseInfo = os.getApiLicenseInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiLicense = os.postApiLicense.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiLicense = os.deleteApiLicense.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiLicenseReset = os.postApiLicenseReset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiLicenseResendLicense = os.postApiLicenseResendLicense.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiLicenseProviderHealth = os.getApiLicenseProviderHealth.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiLicenseStats = os.getApiLicenseStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiLicenseCancel = os.deleteApiLicenseCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiLicenseProducts = os.getApiLicenseProducts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiLicenseRenew = os.postApiLicenseRenew.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiLicenseChangeEmail = os.postApiLicenseChangeEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiLocale = os.getApiLocale.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiManageSeriesMetadata = os.postApiManageSeriesMetadata.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiManageMatchedSeriesCounts = os.getApiManageMatchedSeriesCounts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiMetadataGenres = os.getApiMetadataGenres.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiMetadataGenresWithCounts = os.postApiMetadataGenresWithCounts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiMetadataPeopleByRole = os.getApiMetadataPeopleByRole.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiMetadataPeople = os.getApiMetadataPeople.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiMetadataTags = os.getApiMetadataTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiMetadataReadinglistTags = os.getApiMetadataReadinglistTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiMetadataTagsWithCounts = os.postApiMetadataTagsWithCounts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiMetadataAgeRatings = os.getApiMetadataAgeRatings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiMetadataPublicationStatus = os.getApiMetadataPublicationStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiMetadataLanguages = os.getApiMetadataLanguages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiMetadataAllLanguages = os.getApiMetadataAllLanguages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiMetadataAllBcp47Languages = os.getApiMetadataAllBcp47Languages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiMetadataLanguageTitle = os.getApiMetadataLanguageTitle.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiMetadataSeriesDetailPlus = os.getApiMetadataSeriesDetailPlus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiOAuthStart = os.getApiOAuthStart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiOAuthCallback = os.getApiOAuthCallback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiOpdsApiKey = os.getApiOpdsApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiOpdsApiKey = os.postApiOpdsApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiOpdsApiKeySmartFiltersFilterId = os.getApiOpdsApiKeySmartFiltersFilterId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiOpdsApiKeySmartFilters = os.getApiOpdsApiKeySmartFilters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiOpdsApiKeyLibraries = os.getApiOpdsApiKeyLibraries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiOpdsApiKeyWantToRead = os.getApiOpdsApiKeyWantToRead.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiOpdsApiKeyCollections = os.getApiOpdsApiKeyCollections.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiOpdsApiKeyCollectionsCollectionId =
  os.getApiOpdsApiKeyCollectionsCollectionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiOpdsApiKeyReadingList = os.getApiOpdsApiKeyReadingList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiOpdsApiKeyReadingListReadingListId =
  os.getApiOpdsApiKeyReadingListReadingListId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiOpdsApiKeyLibrariesLibraryId = os.getApiOpdsApiKeyLibrariesLibraryId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiOpdsApiKeyRecentlyAdded = os.getApiOpdsApiKeyRecentlyAdded.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiOpdsApiKeyRecentlyUpdated = os.getApiOpdsApiKeyRecentlyUpdated.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiOpdsApiKeyOnDeck = os.getApiOpdsApiKeyOnDeck.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiOpdsApiKeySeries = os.getApiOpdsApiKeySeries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiOpdsApiKeySearch = os.getApiOpdsApiKeySearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiOpdsApiKeySeriesSeriesId = os.getApiOpdsApiKeySeriesSeriesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiOpdsApiKeySeriesSeriesIdVolumeVolumeId =
  os.getApiOpdsApiKeySeriesSeriesIdVolumeVolumeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiOpdsApiKeySeriesSeriesIdVolumeVolumeIdChapterChapterId =
  os.getApiOpdsApiKeySeriesSeriesIdVolumeVolumeIdChapterChapterId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiOpdsApiKeySeriesSeriesIdVolumeVolumeIdChapterChapterIdDownloadFilename =
  os.getApiOpdsApiKeySeriesSeriesIdVolumeVolumeIdChapterChapterIdDownloadFilename.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getApiOpdsApiKeyImage = os.getApiOpdsApiKeyImage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiOpdsApiKeyFavicon = os.getApiOpdsApiKeyFavicon.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiPanelsSaveProgress = os.postApiPanelsSaveProgress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiPanelsGetProgress = os.getApiPanelsGetProgress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPerson = os.getApiPerson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPersonSearch = os.getApiPersonSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPersonRoles = os.getApiPersonRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiPersonAll = os.postApiPersonAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiPersonUpdate = os.postApiPersonUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPersonCoversdbImage = os.getApiPersonCoversdbImage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiPersonSeriesKnownFor = os.getApiPersonSeriesKnownFor.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiPersonChaptersByRole = os.getApiPersonChaptersByRole.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiPersonMerge = os.postApiPersonMerge.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiPersonValidAlias = os.postApiPersonValidAlias.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiPluginAuthenticate = os.postApiPluginAuthenticate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiPluginVersion = os.getApiPluginVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPluginAuthkeyExpires = os.getApiPluginAuthkeyExpires.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiPluginParse = os.getApiPluginParse.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiPluginParseBulk = os.postApiPluginParseBulk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiRatingSeries = os.postApiRatingSeries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiRatingChapter = os.postApiRatingChapter.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiRatingOverallSeries = os.getApiRatingOverallSeries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiRatingOverallChapter = os.getApiRatingOverallChapter.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiReaderPdf = os.getApiReaderPdf.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiReaderImage = os.getApiReaderImage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiReaderThumbnail = os.getApiReaderThumbnail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiReaderBookmarkImage = os.getApiReaderBookmarkImage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiReaderFileDimensions = os.getApiReaderFileDimensions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiReaderChapterInfo = os.getApiReaderChapterInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiReaderBookmarkInfo = os.getApiReaderBookmarkInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiReaderMarkChapterRead = os.postApiReaderMarkChapterRead.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiReaderMarkRead = os.postApiReaderMarkRead.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiReaderMarkUnread = os.postApiReaderMarkUnread.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiReaderMarkVolumeUnread = os.postApiReaderMarkVolumeUnread.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiReaderMarkVolumeRead = os.postApiReaderMarkVolumeRead.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiReaderMarkMultipleRead = os.postApiReaderMarkMultipleRead.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiReaderMarkMultipleUnread = os.postApiReaderMarkMultipleUnread.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiReaderMarkMultipleSeriesRead = os.postApiReaderMarkMultipleSeriesRead.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiReaderMarkMultipleSeriesUnread =
  os.postApiReaderMarkMultipleSeriesUnread.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiReaderGetProgress = os.getApiReaderGetProgress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiReaderProgress = os.postApiReaderProgress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiReaderContinuePoint = os.getApiReaderContinuePoint.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiReaderHasProgress = os.getApiReaderHasProgress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiReaderChapterBookmarks = os.getApiReaderChapterBookmarks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiReaderAllBookmarks = os.postApiReaderAllBookmarks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiReaderRemoveBookmarks = os.postApiReaderRemoveBookmarks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiReaderBulkRemoveBookmarks = os.postApiReaderBulkRemoveBookmarks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiReaderVolumeBookmarks = os.getApiReaderVolumeBookmarks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiReaderSeriesBookmarks = os.getApiReaderSeriesBookmarks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiReaderBookmark = os.postApiReaderBookmark.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiReaderUnbookmark = os.postApiReaderUnbookmark.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiReaderNextChapter = os.getApiReaderNextChapter.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiReaderPrevChapter = os.getApiReaderPrevChapter.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiReaderTimeLeft = os.getApiReaderTimeLeft.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiReaderTimeLeftForChapter = os.getApiReaderTimeLeftForChapter.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiReaderPtoc = os.getApiReaderPtoc.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiReaderPtoc = os.deleteApiReaderPtoc.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiReaderCreatePtoc = os.postApiReaderCreatePtoc.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiReaderPromptRereadSeries = os.getApiReaderPromptRereadSeries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiReaderPromptRereadVolume = os.getApiReaderPromptRereadVolume.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiReaderPromptRereadChapter = os.getApiReaderPromptRereadChapter.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiReaderFirstProgressDate = os.getApiReaderFirstProgressDate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiReadingList = os.getApiReadingList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiReadingList = os.deleteApiReadingList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiReadingListLists = os.postApiReadingListLists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiReadingListAll = os.postApiReadingListAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiReadingListListsForSeries = os.getApiReadingListListsForSeries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiReadingListListsForChapter = os.getApiReadingListListsForChapter.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiReadingListItems = os.getApiReadingListItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiReadingListUpdatePosition = os.postApiReadingListUpdatePosition.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiReadingListDeleteItem = os.postApiReadingListDeleteItem.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiReadingListRemoveRead = os.postApiReadingListRemoveRead.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiReadingListCreate = os.postApiReadingListCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiReadingListUpdate = os.postApiReadingListUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiReadingListUpdateBySeries = os.postApiReadingListUpdateBySeries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiReadingListUpdateByMultiple = os.postApiReadingListUpdateByMultiple.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiReadingListUpdateByMultipleSeries =
  os.postApiReadingListUpdateByMultipleSeries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiReadingListUpdateByVolume = os.postApiReadingListUpdateByVolume.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiReadingListUpdateByChapter = os.postApiReadingListUpdateByChapter.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiReadingListPeople = os.getApiReadingListPeople.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiReadingListAllPeople = os.getApiReadingListAllPeople.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiReadingListNextChapter = os.getApiReadingListNextChapter.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiReadingListPrevChapter = os.getApiReadingListPrevChapter.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiReadingListNameExists = os.getApiReadingListNameExists.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiReadingListPromoteMultiple = os.postApiReadingListPromoteMultiple.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiReadingListDeleteMultiple = os.postApiReadingListDeleteMultiple.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiReadingListInfo = os.getApiReadingListInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiReadingListExportAsCbl = os.postApiReadingListExportAsCbl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiReadingListRegenerateCover = os.postApiReadingListRegenerateCover.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiReadingProfileAll = os.getApiReadingProfileAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiReadingProfileLibraryIdSeriesId =
  os.getApiReadingProfileLibraryIdSeriesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiReadingProfileSeries = os.getApiReadingProfileSeries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiReadingProfileSeries = os.postApiReadingProfileSeries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiReadingProfileLibrary = os.getApiReadingProfileLibrary.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiReadingProfileCreate = os.postApiReadingProfileCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiReadingProfilePromote = os.postApiReadingProfilePromote.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiReadingProfileUpdateParent = os.postApiReadingProfileUpdateParent.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiReadingProfile = os.postApiReadingProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiReadingProfile = os.deleteApiReadingProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiReadingProfileSeriesSeriesId = os.postApiReadingProfileSeriesSeriesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiReadingProfileSeriesSeriesId =
  os.deleteApiReadingProfileSeriesSeriesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiReadingProfileLibraryLibraryId =
  os.postApiReadingProfileLibraryLibraryId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiReadingProfileLibraryLibraryId =
  os.deleteApiReadingProfileLibraryLibraryId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiReadingProfileBulk = os.postApiReadingProfileBulk.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiReadingProfileSetDevices = os.postApiReadingProfileSetDevices.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiReviewSeries = os.postApiReviewSeries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiReviewSeries = os.deleteApiReviewSeries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiReviewChapter = os.postApiReviewChapter.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiReviewChapter = os.deleteApiReviewChapter.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiReviewAll = os.getApiReviewAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiReviewMySeries = os.getApiReviewMySeries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiScrobblingScrobbleSettings = os.getApiScrobblingScrobbleSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiScrobblingUpdateScrobbleSettings =
  os.postApiScrobblingUpdateScrobbleSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiScrobblingUpdateUserScrobbleProvider =
  os.postApiScrobblingUpdateUserScrobbleProvider.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiScrobblingGenerateScrobbleEvents =
  os.postApiScrobblingGenerateScrobbleEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiScrobblingGenerateScrobbleEventsAll =
  os.postApiScrobblingGenerateScrobbleEventsAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiScrobblingTokenExpired = os.getApiScrobblingTokenExpired.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiScrobblingExpiredTokens = os.getApiScrobblingExpiredTokens.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiScrobblingScrobbleErrors = os.getApiScrobblingScrobbleErrors.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiScrobblingClearErrors = os.postApiScrobblingClearErrors.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiScrobblingScrobbleEvents = os.postApiScrobblingScrobbleEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiScrobblingHolds = os.getApiScrobblingHolds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiScrobblingHasHold = os.getApiScrobblingHasHold.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiScrobblingLibraryAllowsScrobbling =
  os.getApiScrobblingLibraryAllowsScrobbling.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiScrobblingAddHold = os.postApiScrobblingAddHold.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiScrobblingRemoveHold = os.deleteApiScrobblingRemoveHold.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiScrobblingBulkRemoveEvents = os.postApiScrobblingBulkRemoveEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiScrobblingRemoveErrorId = os.deleteApiScrobblingRemoveErrorId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiScrobblingRetryScrobble = os.postApiScrobblingRetryScrobble.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiScrobblingNextScrobbleTime = os.getApiScrobblingNextScrobbleTime.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiSearchSeriesForMangafile = os.getApiSearchSeriesForMangafile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiSearchSeriesForChapter = os.getApiSearchSeriesForChapter.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiSearchSearch = os.getApiSearchSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSearchChaptersBySeries = os.getApiSearchChaptersBySeries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiSeriesV2 = os.postApiSeriesV2.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSeriesSeriesId = os.getApiSeriesSeriesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiSeriesSeriesId = os.deleteApiSeriesSeriesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiSeriesDeleteMultiple = os.postApiSeriesDeleteMultiple.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiSeriesVolumes = os.getApiSeriesVolumes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSeriesVolume = os.getApiSeriesVolume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSeriesChapter = os.getApiSeriesChapter.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiSeriesUpdate = os.postApiSeriesUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiSeriesRecentlyAddedV2 = os.postApiSeriesRecentlyAddedV2.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiSeriesRecentlyUpdatedSeries = os.postApiSeriesRecentlyUpdatedSeries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiSeriesAllV2 = os.postApiSeriesAllV2.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiSeriesOnDeck = os.postApiSeriesOnDeck.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiSeriesRemoveFromOnDeck = os.postApiSeriesRemoveFromOnDeck.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiSeriesCurrentlyReading = os.getApiSeriesCurrentlyReading.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiSeriesRefreshMetadata = os.postApiSeriesRefreshMetadata.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiSeriesScan = os.postApiSeriesScan.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiSeriesAnalyze = os.postApiSeriesAnalyze.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSeriesMetadata = os.getApiSeriesMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiSeriesMetadata = os.postApiSeriesMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSeriesSeriesByCollection = os.getApiSeriesSeriesByCollection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiSeriesSeriesByIds = os.postApiSeriesSeriesByIds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSeriesAgeRating = os.getApiSeriesAgeRating.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSeriesSeriesDetail = os.getApiSeriesSeriesDetail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSeriesRelated = os.getApiSeriesRelated.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSeriesAllRelated = os.getApiSeriesAllRelated.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiSeriesUpdateRelated = os.postApiSeriesUpdateRelated.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiSeriesExternalSeriesDetail = os.getApiSeriesExternalSeriesDetail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiSeriesNextExpected = os.getApiSeriesNextExpected.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiSeriesMatch = os.postApiSeriesMatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiSeriesUpdateMatch = os.postApiSeriesUpdateMatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiSeriesDontMatch = os.postApiSeriesDontMatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSeriesMatchInfo = os.getApiSeriesMatchInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSeriesSeriesWithAnnotations = os.getApiSeriesSeriesWithAnnotations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiServerClearCache = os.postApiServerClearCache.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiServerCleanupWantToRead = os.postApiServerCleanupWantToRead.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiServerCleanup = os.postApiServerCleanup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiServerBackupDb = os.postApiServerBackupDb.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiServerAnalyzeFiles = os.postApiServerAnalyzeFiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiServerServerInfoSlim = os.getApiServerServerInfoSlim.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiServerConvertMedia = os.postApiServerConvertMedia.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiServerLogs = os.getApiServerLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiServerDebugExport = os.postApiServerDebugExport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiServerDebugExportExportId = os.getApiServerDebugExportExportId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiServerCheckForUpdates = os.getApiServerCheckForUpdates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiServerCheckUpdate = os.getApiServerCheckUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiServerCheckOutOfDate = os.getApiServerCheckOutOfDate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiServerChangelog = os.getApiServerChangelog.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiServerJobs = os.getApiServerJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiServerActivity = os.getApiServerActivity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiServerMediaErrors = os.getApiServerMediaErrors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiServerMediaErrorsDismiss = os.postApiServerMediaErrorsDismiss.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiServerMediaErrorsUndismiss = os.postApiServerMediaErrorsUndismiss.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiServerMediaErrorsForSeries = os.getApiServerMediaErrorsForSeries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiServerClearMediaAlerts = os.postApiServerClearMediaAlerts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiServerBustKavitaplusCache = os.postApiServerBustKavitaplusCache.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiServerSyncThemes = os.postApiServerSyncThemes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiServerIsTaskRunning = os.getApiServerIsTaskRunning.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiSettingsBaseUrl = os.getApiSettingsBaseUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSettings = os.getApiSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiSettings = os.postApiSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiSettingsReset = os.postApiSettingsReset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiSettingsResetIpAddresses = os.postApiSettingsResetIpAddresses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiSettingsResetBaseUrl = os.postApiSettingsResetBaseUrl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiSettingsIsEmailSetup = os.getApiSettingsIsEmailSetup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiSettingsTaskFrequencies = os.getApiSettingsTaskFrequencies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiSettingsLibraryTypes = os.getApiSettingsLibraryTypes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiSettingsLogLevels = os.getApiSettingsLogLevels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSettingsOpdsEnabled = os.getApiSettingsOpdsEnabled.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiSettingsKoboEnabled = os.getApiSettingsKoboEnabled.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiSettingsKepubifySupported = os.getApiSettingsKepubifySupported.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiSettingsKepubify = os.postApiSettingsKepubify.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSettingsIsValidCron = os.getApiSettingsIsValidCron.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiSettingsTestEmailUrl = os.postApiSettingsTestEmailUrl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiSettingsMetadataSettings = os.getApiSettingsMetadataSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiSettingsMetadataSettings = os.postApiSettingsMetadataSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiSettingsRunMetadataMappings = os.postApiSettingsRunMetadataMappings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiSettingsImportFieldMappings = os.postApiSettingsImportFieldMappings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiSettingsOidc = os.getApiSettingsOidc.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiSettingsResetExternalIds = os.postApiSettingsResetExternalIds.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiSettingsIsValidAuthority = os.postApiSettingsIsValidAuthority.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiStatsServerStats = os.getApiStatsServerStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiStatsServerCountPublicationStatus =
  os.getApiStatsServerCountPublicationStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiStatsServerCountMangaFormat = os.getApiStatsServerCountMangaFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiStatsPopularDecades = os.getApiStatsPopularDecades.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiStatsPopularLibraries = os.getApiStatsPopularLibraries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiStatsPopularSeries = os.getApiStatsPopularSeries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiStatsPopularReadingList = os.getApiStatsPopularReadingList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiStatsPopularGenres = os.getApiStatsPopularGenres.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiStatsPopularTags = os.getApiStatsPopularTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiStatsPopularPeople = os.getApiStatsPopularPeople.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiStatsMostActiveUsers = os.getApiStatsMostActiveUsers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiStatsServerFileBreakdown = os.getApiStatsServerFileBreakdown.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiStatsServerFileExtension = os.getApiStatsServerFileExtension.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiStatsReadingCounts = os.getApiStatsReadingCounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiStatsDayBreakdown = os.getApiStatsDayBreakdown.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiStatsPagesPerYear = os.getApiStatsPagesPerYear.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiStatsWordsPerYear = os.getApiStatsWordsPerYear.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiStatsFilesAddedOverTime = os.getApiStatsFilesAddedOverTime.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiStatsDeviceClientType = os.getApiStatsDeviceClientType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiStatsDeviceDeviceType = os.getApiStatsDeviceDeviceType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiStatsReadingActivity = os.getApiStatsReadingActivity.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiStatsReadingPace = os.getApiStatsReadingPace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiStatsGenreBreakdown = os.getApiStatsGenreBreakdown.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiStatsTagBreakdown = os.getApiStatsTagBreakdown.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiStatsPageSpread = os.getApiStatsPageSpread.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiStatsWordSpread = os.getApiStatsWordSpread.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiStatsFavoriteAuthors = os.getApiStatsFavoriteAuthors.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiStatsAvgTimeByHour = os.getApiStatsAvgTimeByHour.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiStatsReadsByMonth = os.getApiStatsReadsByMonth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiStatsTotalReads = os.getApiStatsTotalReads.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiStatsUserStats = os.getApiStatsUserStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiStatsUserRead = os.getApiStatsUserRead.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiStatsReadingHistory = os.getApiStatsReadingHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiStatsReadingHistorySeriesSeriesId =
  os.getApiStatsReadingHistorySeriesSeriesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiStreamDashboard = os.getApiStreamDashboard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiStreamSidenav = os.getApiStreamSidenav.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiStreamExternalSources = os.getApiStreamExternalSources.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiStreamCreateExternalSource = os.postApiStreamCreateExternalSource.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiStreamUpdateExternalSource = os.postApiStreamUpdateExternalSource.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiStreamExternalSourceExists = os.postApiStreamExternalSourceExists.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiStreamDeleteExternalSource = os.deleteApiStreamDeleteExternalSource.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiStreamAddDashboardStream = os.postApiStreamAddDashboardStream.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiStreamUpdateDashboardStream = os.postApiStreamUpdateDashboardStream.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiStreamUpdateDashboardPosition = os.postApiStreamUpdateDashboardPosition.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiStreamAddSidenavStream = os.postApiStreamAddSidenavStream.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiStreamAddSidenavStreamFromExternalSource =
  os.postApiStreamAddSidenavStreamFromExternalSource.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiStreamUpdateSidenavStream = os.postApiStreamUpdateSidenavStream.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiStreamUpdateSidenavPosition = os.postApiStreamUpdateSidenavPosition.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiStreamBulkSidenavStreamVisibility =
  os.postApiStreamBulkSidenavStreamVisibility.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiStreamSmartFilterSideNavStream =
  os.deleteApiStreamSmartFilterSideNavStream.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiStreamSmartFilterDashboardStream =
  os.deleteApiStreamSmartFilterDashboardStream.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiTachiyomiLatestChapter = os.getApiTachiyomiLatestChapter.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiTachiyomiMarkChapterUntilAsRead =
  os.postApiTachiyomiMarkChapterUntilAsRead.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiTheme = os.getApiTheme.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiTheme = os.deleteApiTheme.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiThemeUpdateDefault = os.postApiThemeUpdateDefault.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiThemeDownloadContent = os.getApiThemeDownloadContent.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiThemeBrowse = os.getApiThemeBrowse.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiThemeDownloadTheme = os.postApiThemeDownloadTheme.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiThemeUploadTheme = os.postApiThemeUploadTheme.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiUploadUploadByUrl = os.postApiUploadUploadByUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiUploadUploadChapterCover = os.postApiUploadUploadChapterCover.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiUploadUploadVolumeCover = os.postApiUploadUploadVolumeCover.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiUploadUploadSeriesCover = os.postApiUploadUploadSeriesCover.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiUploadUploadByFile = os.postApiUploadUploadByFile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiUploadSeries = os.postApiUploadSeries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiUploadCollection = os.postApiUploadCollection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiUploadReadingList = os.postApiUploadReadingList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiUploadChapter = os.postApiUploadChapter.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiUploadVolume = os.postApiUploadVolume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiUploadLibrary = os.postApiUploadLibrary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiUploadPerson = os.postApiUploadPerson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiUploadUser = os.postApiUploadUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiUsersDeleteUser = os.deleteApiUsersDeleteUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiUsers = os.getApiUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiUsersProfileInfo = os.getApiUsersProfileInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiUsersHasProfileShared = os.getApiUsersHasProfileShared.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiUsersHasReadingProgress = os.getApiUsersHasReadingProgress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiUsersHasLibraryAccess = os.getApiUsersHasLibraryAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiUsersUpdatePreferences = os.postApiUsersUpdatePreferences.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiUsersGetPreferences = os.getApiUsersGetPreferences.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiUsersKoboSyncPoints = os.getApiUsersKoboSyncPoints.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiUsersKoboSyncPoint = os.deleteApiUsersKoboSyncPoint.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiUsersKoboSyncPointUndoRemoveBooks =
  os.postApiUsersKoboSyncPointUndoRemoveBooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiUsersNames = os.getApiUsersNames.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiUsersTokens = os.getApiUsersTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiVolume = os.getApiVolume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiVolume = os.deleteApiVolume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiVolumeUpdate = os.postApiVolumeUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiVolumeMultiple = os.postApiVolumeMultiple.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiWantToReadV2 = os.postApiWantToReadV2.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiWantToRead = os.getApiWantToRead.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiWantToReadAddSeries = os.postApiWantToReadAddSeries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiWantToReadRemoveSeries = os.postApiWantToReadRemoveSeries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

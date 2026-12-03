import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const patchV1AgeRatingDeclarationsId = os.patchV1AgeRatingDeclarationsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AppCategories = os.getV1AppCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AppCategoriesId = os.getV1AppCategoriesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AppCategoriesIdParent = os.getV1AppCategoriesIdParent.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AppCategoriesIdSubcategories = os.getV1AppCategoriesIdSubcategories.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AppEncryptionDeclarations = os.getV1AppEncryptionDeclarations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AppEncryptionDeclarationsId = os.getV1AppEncryptionDeclarationsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AppEncryptionDeclarationsIdApp = os.getV1AppEncryptionDeclarationsIdApp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AppEncryptionDeclarationsIdRelationshipsBuilds =
  os.postV1AppEncryptionDeclarationsIdRelationshipsBuilds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AppInfoLocalizations = os.postV1AppInfoLocalizations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AppInfoLocalizationsId = os.getV1AppInfoLocalizationsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1AppInfoLocalizationsId = os.deleteV1AppInfoLocalizationsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1AppInfoLocalizationsId = os.patchV1AppInfoLocalizationsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AppInfosId = os.getV1AppInfosId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1AppInfosId = os.patchV1AppInfosId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AppInfosIdAgeRatingDeclaration = os.getV1AppInfosIdAgeRatingDeclaration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AppInfosIdAppInfoLocalizations = os.getV1AppInfosIdAppInfoLocalizations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AppInfosIdPrimaryCategory = os.getV1AppInfosIdPrimaryCategory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AppInfosIdPrimarySubcategoryOne = os.getV1AppInfosIdPrimarySubcategoryOne.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AppInfosIdPrimarySubcategoryTwo = os.getV1AppInfosIdPrimarySubcategoryTwo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AppInfosIdSecondaryCategory = os.getV1AppInfosIdSecondaryCategory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AppInfosIdSecondarySubcategoryOne =
  os.getV1AppInfosIdSecondarySubcategoryOne.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AppInfosIdSecondarySubcategoryTwo =
  os.getV1AppInfosIdSecondarySubcategoryTwo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AppPreOrders = os.postV1AppPreOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AppPreOrdersId = os.getV1AppPreOrdersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1AppPreOrdersId = os.deleteV1AppPreOrdersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1AppPreOrdersId = os.patchV1AppPreOrdersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AppPreviewSets = os.postV1AppPreviewSets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AppPreviewSetsId = os.getV1AppPreviewSetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1AppPreviewSetsId = os.deleteV1AppPreviewSetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AppPreviewSetsIdAppPreviews = os.getV1AppPreviewSetsIdAppPreviews.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AppPreviewSetsIdRelationshipsAppPreviews =
  os.getV1AppPreviewSetsIdRelationshipsAppPreviews.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1AppPreviewSetsIdRelationshipsAppPreviews =
  os.patchV1AppPreviewSetsIdRelationshipsAppPreviews.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AppPreviews = os.postV1AppPreviews.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AppPreviewsId = os.getV1AppPreviewsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1AppPreviewsId = os.deleteV1AppPreviewsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1AppPreviewsId = os.patchV1AppPreviewsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AppPricePoints = os.getV1AppPricePoints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AppPricePointsId = os.getV1AppPricePointsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AppPricePointsIdTerritory = os.getV1AppPricePointsIdTerritory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AppPriceTiers = os.getV1AppPriceTiers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AppPriceTiersId = os.getV1AppPriceTiersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AppPriceTiersIdPricePoints = os.getV1AppPriceTiersIdPricePoints.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AppPricesId = os.getV1AppPricesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AppScreenshotSets = os.postV1AppScreenshotSets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AppScreenshotSetsId = os.getV1AppScreenshotSetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1AppScreenshotSetsId = os.deleteV1AppScreenshotSetsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AppScreenshotSetsIdAppScreenshots =
  os.getV1AppScreenshotSetsIdAppScreenshots.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AppScreenshotSetsIdRelationshipsAppScreenshots =
  os.getV1AppScreenshotSetsIdRelationshipsAppScreenshots.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1AppScreenshotSetsIdRelationshipsAppScreenshots =
  os.patchV1AppScreenshotSetsIdRelationshipsAppScreenshots.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AppScreenshots = os.postV1AppScreenshots.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AppScreenshotsId = os.getV1AppScreenshotsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1AppScreenshotsId = os.deleteV1AppScreenshotsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1AppScreenshotsId = os.patchV1AppScreenshotsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AppStoreReviewAttachments = os.postV1AppStoreReviewAttachments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AppStoreReviewAttachmentsId = os.getV1AppStoreReviewAttachmentsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1AppStoreReviewAttachmentsId = os.deleteV1AppStoreReviewAttachmentsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1AppStoreReviewAttachmentsId = os.patchV1AppStoreReviewAttachmentsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AppStoreReviewDetails = os.postV1AppStoreReviewDetails.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AppStoreReviewDetailsId = os.getV1AppStoreReviewDetailsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1AppStoreReviewDetailsId = os.patchV1AppStoreReviewDetailsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AppStoreReviewDetailsIdAppStoreReviewAttachments =
  os.getV1AppStoreReviewDetailsIdAppStoreReviewAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AppStoreVersionLocalizations = os.postV1AppStoreVersionLocalizations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AppStoreVersionLocalizationsId = os.getV1AppStoreVersionLocalizationsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1AppStoreVersionLocalizationsId =
  os.deleteV1AppStoreVersionLocalizationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1AppStoreVersionLocalizationsId =
  os.patchV1AppStoreVersionLocalizationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AppStoreVersionLocalizationsIdAppPreviewSets =
  os.getV1AppStoreVersionLocalizationsIdAppPreviewSets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AppStoreVersionLocalizationsIdAppScreenshotSets =
  os.getV1AppStoreVersionLocalizationsIdAppScreenshotSets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AppStoreVersionPhasedReleases = os.postV1AppStoreVersionPhasedReleases.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1AppStoreVersionPhasedReleasesId =
  os.deleteV1AppStoreVersionPhasedReleasesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1AppStoreVersionPhasedReleasesId =
  os.patchV1AppStoreVersionPhasedReleasesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AppStoreVersionSubmissions = os.postV1AppStoreVersionSubmissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1AppStoreVersionSubmissionsId = os.deleteV1AppStoreVersionSubmissionsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AppStoreVersions = os.postV1AppStoreVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AppStoreVersionsId = os.getV1AppStoreVersionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1AppStoreVersionsId = os.deleteV1AppStoreVersionsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1AppStoreVersionsId = os.patchV1AppStoreVersionsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AppStoreVersionsIdAgeRatingDeclaration =
  os.getV1AppStoreVersionsIdAgeRatingDeclaration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AppStoreVersionsIdAppStoreReviewDetail =
  os.getV1AppStoreVersionsIdAppStoreReviewDetail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AppStoreVersionsIdAppStoreVersionLocalizations =
  os.getV1AppStoreVersionsIdAppStoreVersionLocalizations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AppStoreVersionsIdAppStoreVersionPhasedRelease =
  os.getV1AppStoreVersionsIdAppStoreVersionPhasedRelease.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AppStoreVersionsIdAppStoreVersionSubmission =
  os.getV1AppStoreVersionsIdAppStoreVersionSubmission.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AppStoreVersionsIdBuild = os.getV1AppStoreVersionsIdBuild.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AppStoreVersionsIdIdfaDeclaration =
  os.getV1AppStoreVersionsIdIdfaDeclaration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AppStoreVersionsIdRelationshipsBuild =
  os.getV1AppStoreVersionsIdRelationshipsBuild.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1AppStoreVersionsIdRelationshipsBuild =
  os.patchV1AppStoreVersionsIdRelationshipsBuild.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AppStoreVersionsIdRoutingAppCoverage =
  os.getV1AppStoreVersionsIdRoutingAppCoverage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Apps = os.getV1Apps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AppsId = os.getV1AppsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1AppsId = os.patchV1AppsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AppsIdAppInfos = os.getV1AppsIdAppInfos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AppsIdAppStoreVersions = os.getV1AppsIdAppStoreVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AppsIdAvailableTerritories = os.getV1AppsIdAvailableTerritories.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AppsIdBetaAppLocalizations = os.getV1AppsIdBetaAppLocalizations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AppsIdBetaAppReviewDetail = os.getV1AppsIdBetaAppReviewDetail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AppsIdBetaGroups = os.getV1AppsIdBetaGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AppsIdBetaLicenseAgreement = os.getV1AppsIdBetaLicenseAgreement.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AppsIdBuilds = os.getV1AppsIdBuilds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AppsIdEndUserLicenseAgreement = os.getV1AppsIdEndUserLicenseAgreement.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AppsIdGameCenterEnabledVersions = os.getV1AppsIdGameCenterEnabledVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AppsIdInAppPurchases = os.getV1AppsIdInAppPurchases.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AppsIdPerfPowerMetrics = os.getV1AppsIdPerfPowerMetrics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AppsIdPreOrder = os.getV1AppsIdPreOrder.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AppsIdPreReleaseVersions = os.getV1AppsIdPreReleaseVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AppsIdPrices = os.getV1AppsIdPrices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1AppsIdRelationshipsBetaTesters =
  os.deleteV1AppsIdRelationshipsBetaTesters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BetaAppLocalizations = os.getV1BetaAppLocalizations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1BetaAppLocalizations = os.postV1BetaAppLocalizations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1BetaAppLocalizationsId = os.getV1BetaAppLocalizationsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1BetaAppLocalizationsId = os.deleteV1BetaAppLocalizationsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1BetaAppLocalizationsId = os.patchV1BetaAppLocalizationsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1BetaAppLocalizationsIdApp = os.getV1BetaAppLocalizationsIdApp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1BetaAppReviewDetails = os.getV1BetaAppReviewDetails.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1BetaAppReviewDetailsId = os.getV1BetaAppReviewDetailsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1BetaAppReviewDetailsId = os.patchV1BetaAppReviewDetailsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1BetaAppReviewDetailsIdApp = os.getV1BetaAppReviewDetailsIdApp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1BetaAppReviewSubmissions = os.getV1BetaAppReviewSubmissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1BetaAppReviewSubmissions = os.postV1BetaAppReviewSubmissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1BetaAppReviewSubmissionsId = os.getV1BetaAppReviewSubmissionsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1BetaAppReviewSubmissionsIdBuild = os.getV1BetaAppReviewSubmissionsIdBuild.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1BetaBuildLocalizations = os.getV1BetaBuildLocalizations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1BetaBuildLocalizations = os.postV1BetaBuildLocalizations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1BetaBuildLocalizationsId = os.getV1BetaBuildLocalizationsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1BetaBuildLocalizationsId = os.deleteV1BetaBuildLocalizationsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1BetaBuildLocalizationsId = os.patchV1BetaBuildLocalizationsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1BetaBuildLocalizationsIdBuild = os.getV1BetaBuildLocalizationsIdBuild.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1BetaGroups = os.getV1BetaGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1BetaGroups = os.postV1BetaGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BetaGroupsId = os.getV1BetaGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1BetaGroupsId = os.deleteV1BetaGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1BetaGroupsId = os.patchV1BetaGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BetaGroupsIdApp = os.getV1BetaGroupsIdApp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BetaGroupsIdBetaTesters = os.getV1BetaGroupsIdBetaTesters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1BetaGroupsIdBuilds = os.getV1BetaGroupsIdBuilds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BetaGroupsIdRelationshipsBetaTesters =
  os.getV1BetaGroupsIdRelationshipsBetaTesters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1BetaGroupsIdRelationshipsBetaTesters =
  os.postV1BetaGroupsIdRelationshipsBetaTesters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1BetaGroupsIdRelationshipsBetaTesters =
  os.deleteV1BetaGroupsIdRelationshipsBetaTesters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BetaGroupsIdRelationshipsBuilds = os.getV1BetaGroupsIdRelationshipsBuilds.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1BetaGroupsIdRelationshipsBuilds =
  os.postV1BetaGroupsIdRelationshipsBuilds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1BetaGroupsIdRelationshipsBuilds =
  os.deleteV1BetaGroupsIdRelationshipsBuilds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BetaLicenseAgreements = os.getV1BetaLicenseAgreements.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1BetaLicenseAgreementsId = os.getV1BetaLicenseAgreementsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1BetaLicenseAgreementsId = os.patchV1BetaLicenseAgreementsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1BetaLicenseAgreementsIdApp = os.getV1BetaLicenseAgreementsIdApp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1BetaTesterInvitations = os.postV1BetaTesterInvitations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1BetaTesters = os.getV1BetaTesters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1BetaTesters = os.postV1BetaTesters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BetaTestersId = os.getV1BetaTestersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1BetaTestersId = os.deleteV1BetaTestersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BetaTestersIdApps = os.getV1BetaTestersIdApps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BetaTestersIdBetaGroups = os.getV1BetaTestersIdBetaGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1BetaTestersIdBuilds = os.getV1BetaTestersIdBuilds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BetaTestersIdRelationshipsApps = os.getV1BetaTestersIdRelationshipsApps.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1BetaTestersIdRelationshipsApps =
  os.deleteV1BetaTestersIdRelationshipsApps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BetaTestersIdRelationshipsBetaGroups =
  os.getV1BetaTestersIdRelationshipsBetaGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1BetaTestersIdRelationshipsBetaGroups =
  os.postV1BetaTestersIdRelationshipsBetaGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1BetaTestersIdRelationshipsBetaGroups =
  os.deleteV1BetaTestersIdRelationshipsBetaGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BetaTestersIdRelationshipsBuilds =
  os.getV1BetaTestersIdRelationshipsBuilds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1BetaTestersIdRelationshipsBuilds =
  os.postV1BetaTestersIdRelationshipsBuilds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1BetaTestersIdRelationshipsBuilds =
  os.deleteV1BetaTestersIdRelationshipsBuilds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BuildBetaDetails = os.getV1BuildBetaDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BuildBetaDetailsId = os.getV1BuildBetaDetailsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1BuildBetaDetailsId = os.patchV1BuildBetaDetailsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1BuildBetaDetailsIdBuild = os.getV1BuildBetaDetailsIdBuild.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1BuildBetaNotifications = os.postV1BuildBetaNotifications.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Builds = os.getV1Builds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BuildsId = os.getV1BuildsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1BuildsId = os.patchV1BuildsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BuildsIdApp = os.getV1BuildsIdApp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BuildsIdAppEncryptionDeclaration =
  os.getV1BuildsIdAppEncryptionDeclaration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BuildsIdAppStoreVersion = os.getV1BuildsIdAppStoreVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1BuildsIdBetaAppReviewSubmission = os.getV1BuildsIdBetaAppReviewSubmission.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1BuildsIdBetaBuildLocalizations = os.getV1BuildsIdBetaBuildLocalizations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1BuildsIdBuildBetaDetail = os.getV1BuildsIdBuildBetaDetail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1BuildsIdDiagnosticSignatures = os.getV1BuildsIdDiagnosticSignatures.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1BuildsIdIcons = os.getV1BuildsIdIcons.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BuildsIdIndividualTesters = os.getV1BuildsIdIndividualTesters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1BuildsIdPerfPowerMetrics = os.getV1BuildsIdPerfPowerMetrics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1BuildsIdPreReleaseVersion = os.getV1BuildsIdPreReleaseVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1BuildsIdRelationshipsAppEncryptionDeclaration =
  os.getV1BuildsIdRelationshipsAppEncryptionDeclaration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1BuildsIdRelationshipsAppEncryptionDeclaration =
  os.patchV1BuildsIdRelationshipsAppEncryptionDeclaration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1BuildsIdRelationshipsBetaGroups =
  os.postV1BuildsIdRelationshipsBetaGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1BuildsIdRelationshipsBetaGroups =
  os.deleteV1BuildsIdRelationshipsBetaGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BuildsIdRelationshipsIndividualTesters =
  os.getV1BuildsIdRelationshipsIndividualTesters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1BuildsIdRelationshipsIndividualTesters =
  os.postV1BuildsIdRelationshipsIndividualTesters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1BuildsIdRelationshipsIndividualTesters =
  os.deleteV1BuildsIdRelationshipsIndividualTesters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1BundleIdCapabilities = os.postV1BundleIdCapabilities.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1BundleIdCapabilitiesId = os.deleteV1BundleIdCapabilitiesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1BundleIdCapabilitiesId = os.patchV1BundleIdCapabilitiesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1BundleIds = os.getV1BundleIds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1BundleIds = os.postV1BundleIds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BundleIdsId = os.getV1BundleIdsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1BundleIdsId = os.deleteV1BundleIdsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1BundleIdsId = os.patchV1BundleIdsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BundleIdsIdApp = os.getV1BundleIdsIdApp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BundleIdsIdBundleIdCapabilities = os.getV1BundleIdsIdBundleIdCapabilities.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1BundleIdsIdProfiles = os.getV1BundleIdsIdProfiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Certificates = os.getV1Certificates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Certificates = os.postV1Certificates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1CertificatesId = os.getV1CertificatesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1CertificatesId = os.deleteV1CertificatesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Devices = os.getV1Devices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Devices = os.postV1Devices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DevicesId = os.getV1DevicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1DevicesId = os.patchV1DevicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DiagnosticSignaturesIdLogs = os.getV1DiagnosticSignaturesIdLogs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1EndUserLicenseAgreements = os.postV1EndUserLicenseAgreements.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1EndUserLicenseAgreementsId = os.getV1EndUserLicenseAgreementsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1EndUserLicenseAgreementsId = os.deleteV1EndUserLicenseAgreementsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1EndUserLicenseAgreementsId = os.patchV1EndUserLicenseAgreementsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1EndUserLicenseAgreementsIdTerritories =
  os.getV1EndUserLicenseAgreementsIdTerritories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1FinanceReports = os.getV1FinanceReports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1GameCenterEnabledVersionsIdCompatibleVersions =
  os.getV1GameCenterEnabledVersionsIdCompatibleVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions =
  os.getV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions =
  os.postV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions =
  os.deleteV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions =
  os.patchV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV1IdfaDeclarations = os.postV1IdfaDeclarations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1IdfaDeclarationsId = os.deleteV1IdfaDeclarationsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1IdfaDeclarationsId = os.patchV1IdfaDeclarationsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1InAppPurchasesId = os.getV1InAppPurchasesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1PreReleaseVersions = os.getV1PreReleaseVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1PreReleaseVersionsId = os.getV1PreReleaseVersionsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1PreReleaseVersionsIdApp = os.getV1PreReleaseVersionsIdApp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1PreReleaseVersionsIdBuilds = os.getV1PreReleaseVersionsIdBuilds.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Profiles = os.getV1Profiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Profiles = os.postV1Profiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProfilesId = os.getV1ProfilesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ProfilesId = os.deleteV1ProfilesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProfilesIdBundleId = os.getV1ProfilesIdBundleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProfilesIdCertificates = os.getV1ProfilesIdCertificates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProfilesIdDevices = os.getV1ProfilesIdDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1RoutingAppCoverages = os.postV1RoutingAppCoverages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1RoutingAppCoveragesId = os.getV1RoutingAppCoveragesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1RoutingAppCoveragesId = os.deleteV1RoutingAppCoveragesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1RoutingAppCoveragesId = os.patchV1RoutingAppCoveragesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1SalesReports = os.getV1SalesReports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Territories = os.getV1Territories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1UserInvitations = os.getV1UserInvitations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1UserInvitations = os.postV1UserInvitations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1UserInvitationsId = os.getV1UserInvitationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1UserInvitationsId = os.deleteV1UserInvitationsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1UserInvitationsIdVisibleApps = os.getV1UserInvitationsIdVisibleApps.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Users = os.getV1Users.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1UsersId = os.getV1UsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1UsersId = os.deleteV1UsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1UsersId = os.patchV1UsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1UsersIdRelationshipsVisibleApps = os.getV1UsersIdRelationshipsVisibleApps.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1UsersIdRelationshipsVisibleApps =
  os.postV1UsersIdRelationshipsVisibleApps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1UsersIdRelationshipsVisibleApps =
  os.deleteV1UsersIdRelationshipsVisibleApps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1UsersIdRelationshipsVisibleApps =
  os.patchV1UsersIdRelationshipsVisibleApps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1UsersIdVisibleApps = os.getV1UsersIdVisibleApps.handler(async ({ input }) => { throw new Error('Not implemented') })

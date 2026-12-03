import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AgeRatingDeclarationResponseSchema,
  AppCategoriesResponseSchema,
  AppCategoryResponseSchema,
  AppEncryptionDeclarationResponseSchema,
  AppEncryptionDeclarationsResponseSchema,
  AppInfoLocalizationCreateRequestSchema,
  AppInfoLocalizationResponseSchema,
  AppInfoLocalizationsResponseSchema,
  AppInfoResponseSchema,
  AppInfosResponseSchema,
  AppPreOrderCreateRequestSchema,
  AppPreOrderResponseSchema,
  AppPreviewCreateRequestSchema,
  AppPreviewResponseSchema,
  AppPreviewSetAppPreviewsLinkagesResponseSchema,
  AppPreviewSetCreateRequestSchema,
  AppPreviewSetResponseSchema,
  AppPreviewSetsResponseSchema,
  AppPreviewsResponseSchema,
  AppPricePointResponseSchema,
  AppPricePointsResponseSchema,
  AppPriceResponseSchema,
  AppPriceTierResponseSchema,
  AppPriceTiersResponseSchema,
  AppPricesResponseSchema,
  AppResponseSchema,
  AppScreenshotCreateRequestSchema,
  AppScreenshotResponseSchema,
  AppScreenshotSetAppScreenshotsLinkagesResponseSchema,
  AppScreenshotSetCreateRequestSchema,
  AppScreenshotSetResponseSchema,
  AppScreenshotSetsResponseSchema,
  AppScreenshotsResponseSchema,
  AppStoreReviewAttachmentCreateRequestSchema,
  AppStoreReviewAttachmentResponseSchema,
  AppStoreReviewAttachmentsResponseSchema,
  AppStoreReviewDetailCreateRequestSchema,
  AppStoreReviewDetailResponseSchema,
  AppStoreVersionBuildLinkageResponseSchema,
  AppStoreVersionCreateRequestSchema,
  AppStoreVersionLocalizationCreateRequestSchema,
  AppStoreVersionLocalizationResponseSchema,
  AppStoreVersionLocalizationsResponseSchema,
  AppStoreVersionPhasedReleaseCreateRequestSchema,
  AppStoreVersionPhasedReleaseResponseSchema,
  AppStoreVersionResponseSchema,
  AppStoreVersionSubmissionCreateRequestSchema,
  AppStoreVersionSubmissionResponseSchema,
  AppStoreVersionsResponseSchema,
  AppsResponseSchema,
  BetaAppLocalizationCreateRequestSchema,
  BetaAppLocalizationResponseSchema,
  BetaAppLocalizationsResponseSchema,
  BetaAppReviewDetailResponseSchema,
  BetaAppReviewDetailsResponseSchema,
  BetaAppReviewSubmissionCreateRequestSchema,
  BetaAppReviewSubmissionResponseSchema,
  BetaAppReviewSubmissionsResponseSchema,
  BetaBuildLocalizationCreateRequestSchema,
  BetaBuildLocalizationResponseSchema,
  BetaBuildLocalizationsResponseSchema,
  BetaGroupBetaTestersLinkagesResponseSchema,
  BetaGroupBuildsLinkagesResponseSchema,
  BetaGroupCreateRequestSchema,
  BetaGroupResponseSchema,
  BetaGroupsResponseSchema,
  BetaLicenseAgreementResponseSchema,
  BetaLicenseAgreementsResponseSchema,
  BetaTesterAppsLinkagesResponseSchema,
  BetaTesterBetaGroupsLinkagesResponseSchema,
  BetaTesterBuildsLinkagesResponseSchema,
  BetaTesterCreateRequestSchema,
  BetaTesterInvitationCreateRequestSchema,
  BetaTesterInvitationResponseSchema,
  BetaTesterResponseSchema,
  BetaTestersResponseSchema,
  BuildAppEncryptionDeclarationLinkageResponseSchema,
  BuildBetaDetailResponseSchema,
  BuildBetaDetailsResponseSchema,
  BuildBetaNotificationCreateRequestSchema,
  BuildBetaNotificationResponseSchema,
  BuildIconsResponseSchema,
  BuildIndividualTestersLinkagesResponseSchema,
  BuildResponseSchema,
  BuildsResponseSchema,
  BundleIdCapabilitiesResponseSchema,
  BundleIdCapabilityCreateRequestSchema,
  BundleIdCapabilityResponseSchema,
  BundleIdCreateRequestSchema,
  BundleIdResponseSchema,
  BundleIdsResponseSchema,
  CapabilitySettingSchema,
  CapabilityTypeSchema,
  CertificateCreateRequestSchema,
  CertificateResponseSchema,
  CertificatesResponseSchema,
  DeviceCreateRequestSchema,
  DeviceResponseSchema,
  DevicesResponseSchema,
  DiagnosticLogsResponseSchema,
  DiagnosticSignaturesResponseSchema,
  EndUserLicenseAgreementCreateRequestSchema,
  EndUserLicenseAgreementResponseSchema,
  GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema,
  GameCenterEnabledVersionsResponseSchema,
  IdfaDeclarationCreateRequestSchema,
  IdfaDeclarationResponseSchema,
  InAppPurchaseResponseSchema,
  InAppPurchasesResponseSchema,
  KidsAgeBandSchema,
  PerfPowerMetricsResponseSchema,
  PhasedReleaseStateSchema,
  PreReleaseVersionsResponseSchema,
  PrereleaseVersionResponseSchema,
  ProfileCreateRequestSchema,
  ProfileResponseSchema,
  ProfilesResponseSchema,
  RoutingAppCoverageCreateRequestSchema,
  RoutingAppCoverageResponseSchema,
  TerritoriesResponseSchema,
  TerritoryResponseSchema,
  UserInvitationCreateRequestSchema,
  UserInvitationResponseSchema,
  UserInvitationsResponseSchema,
  UserResponseSchema,
  UserRoleSchema,
  UserVisibleAppsLinkagesResponseSchema,
  UsersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  patchV1AgeRatingDeclarationsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.object({
          attributes: z
            .object({
              alcoholTobaccoOrDrugUseOrReferences: z
                .enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'])
                .exactOptional(),
              contests: z
                .enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'])
                .exactOptional(),
              gambling: z.boolean().exactOptional(),
              gamblingAndContests: z.boolean().meta({ deprecated: true }).exactOptional(),
              gamblingSimulated: z
                .enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'])
                .exactOptional(),
              horrorOrFearThemes: z
                .enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'])
                .exactOptional(),
              kidsAgeBand: KidsAgeBandSchema.exactOptional(),
              matureOrSuggestiveThemes: z
                .enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'])
                .exactOptional(),
              medicalOrTreatmentInformation: z
                .enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'])
                .exactOptional(),
              profanityOrCrudeHumor: z
                .enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'])
                .exactOptional(),
              seventeenPlus: z.boolean().exactOptional(),
              sexualContentGraphicAndNudity: z
                .enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'])
                .exactOptional(),
              sexualContentOrNudity: z
                .enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'])
                .exactOptional(),
              unrestrictedWebAccess: z.boolean().exactOptional(),
              violenceCartoonOrFantasy: z
                .enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'])
                .exactOptional(),
              violenceRealistic: z
                .enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'])
                .exactOptional(),
              violenceRealisticProlongedGraphicOrSadistic: z
                .enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'])
                .exactOptional(),
            })
            .exactOptional(),
          id: z.string(),
          type: z.literal('ageRatingDeclarations'),
        }),
      }),
    )
    .output(AgeRatingDeclarationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppCategories: t.procedure
    .input(
      z.object({
        'filter[platforms]': z.array(z.enum(['IOS', 'MAC_OS', 'TV_OS'])).exactOptional(),
        'exists[parent]': z.array(z.string()).exactOptional(),
        'fields[appCategories]': z
          .array(z.enum(['parent', 'platforms', 'subcategories']))
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
        include: z.array(z.enum(['parent', 'subcategories'])).exactOptional(),
        'limit[subcategories]': z.int().max(50).exactOptional(),
      }),
    )
    .output(AppCategoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppCategoriesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[appCategories]': z
          .array(z.enum(['parent', 'platforms', 'subcategories']))
          .exactOptional(),
        include: z.array(z.enum(['parent', 'subcategories'])).exactOptional(),
        'limit[subcategories]': z.int().max(50).exactOptional(),
      }),
    )
    .output(AppCategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppCategoriesIdParent: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[appCategories]': z
          .array(z.enum(['parent', 'platforms', 'subcategories']))
          .exactOptional(),
      }),
    )
    .output(AppCategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppCategoriesIdSubcategories: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[appCategories]': z
          .array(z.enum(['parent', 'platforms', 'subcategories']))
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
      }),
    )
    .output(AppCategoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppEncryptionDeclarations: t.procedure
    .input(
      z.object({
        'filter[platform]': z.array(z.enum(['IOS', 'MAC_OS', 'TV_OS'])).exactOptional(),
        'filter[app]': z.array(z.string()).exactOptional(),
        'filter[builds]': z.array(z.string()).exactOptional(),
        'fields[appEncryptionDeclarations]': z
          .array(
            z.enum([
              'app',
              'appEncryptionDeclarationState',
              'availableOnFrenchStore',
              'builds',
              'codeValue',
              'containsProprietaryCryptography',
              'containsThirdPartyCryptography',
              'documentName',
              'documentType',
              'documentUrl',
              'exempt',
              'platform',
              'uploadedDate',
              'usesEncryption',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
        include: z.array(z.literal('app')).exactOptional(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(AppEncryptionDeclarationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppEncryptionDeclarationsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[appEncryptionDeclarations]': z
          .array(
            z.enum([
              'app',
              'appEncryptionDeclarationState',
              'availableOnFrenchStore',
              'builds',
              'codeValue',
              'containsProprietaryCryptography',
              'containsThirdPartyCryptography',
              'documentName',
              'documentType',
              'documentUrl',
              'exempt',
              'platform',
              'uploadedDate',
              'usesEncryption',
            ]),
          )
          .exactOptional(),
        include: z.array(z.literal('app')).exactOptional(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(AppEncryptionDeclarationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppEncryptionDeclarationsIdApp: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(AppResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppEncryptionDeclarationsIdRelationshipsBuilds: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('builds') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppInfoLocalizations: t.procedure
    .input(AppInfoLocalizationCreateRequestSchema)
    .output(AppInfoLocalizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfoLocalizationsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[appInfoLocalizations]': z
          .array(
            z.enum([
              'appInfo',
              'locale',
              'name',
              'privacyPolicyText',
              'privacyPolicyUrl',
              'subtitle',
            ]),
          )
          .exactOptional(),
        include: z.array(z.literal('appInfo')).exactOptional(),
      }),
    )
    .output(AppInfoLocalizationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppInfoLocalizationsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1AppInfoLocalizationsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.object({
          attributes: z
            .object({
              name: z.string().exactOptional(),
              privacyPolicyText: z.string().exactOptional(),
              privacyPolicyUrl: z.string().exactOptional(),
              subtitle: z.string().exactOptional(),
            })
            .exactOptional(),
          id: z.string(),
          type: z.literal('appInfoLocalizations'),
        }),
      }),
    )
    .output(AppInfoLocalizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfosId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[appInfos]': z
          .array(
            z.enum([
              'ageRatingDeclaration',
              'app',
              'appInfoLocalizations',
              'appStoreAgeRating',
              'appStoreState',
              'brazilAgeRating',
              'kidsAgeBand',
              'primaryCategory',
              'primarySubcategoryOne',
              'primarySubcategoryTwo',
              'secondaryCategory',
              'secondarySubcategoryOne',
              'secondarySubcategoryTwo',
            ]),
          )
          .exactOptional(),
        include: z
          .array(
            z.enum([
              'ageRatingDeclaration',
              'app',
              'appInfoLocalizations',
              'primaryCategory',
              'primarySubcategoryOne',
              'primarySubcategoryTwo',
              'secondaryCategory',
              'secondarySubcategoryOne',
              'secondarySubcategoryTwo',
            ]),
          )
          .exactOptional(),
        'fields[ageRatingDeclarations]': z
          .array(
            z.enum([
              'alcoholTobaccoOrDrugUseOrReferences',
              'contests',
              'gambling',
              'gamblingAndContests',
              'gamblingSimulated',
              'horrorOrFearThemes',
              'kidsAgeBand',
              'matureOrSuggestiveThemes',
              'medicalOrTreatmentInformation',
              'profanityOrCrudeHumor',
              'seventeenPlus',
              'sexualContentGraphicAndNudity',
              'sexualContentOrNudity',
              'unrestrictedWebAccess',
              'violenceCartoonOrFantasy',
              'violenceRealistic',
              'violenceRealisticProlongedGraphicOrSadistic',
            ]),
          )
          .exactOptional(),
        'fields[appCategories]': z
          .array(z.enum(['parent', 'platforms', 'subcategories']))
          .exactOptional(),
        'fields[appInfoLocalizations]': z
          .array(
            z.enum([
              'appInfo',
              'locale',
              'name',
              'privacyPolicyText',
              'privacyPolicyUrl',
              'subtitle',
            ]),
          )
          .exactOptional(),
        'limit[appInfoLocalizations]': z.int().max(50).exactOptional(),
      }),
    )
    .output(AppInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppInfosId: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.object({
          id: z.string(),
          relationships: z
            .object({
              primaryCategory: z
                .object({
                  data: z
                    .object({ id: z.string(), type: z.literal('appCategories') })
                    .exactOptional(),
                })
                .exactOptional(),
              primarySubcategoryOne: z
                .object({
                  data: z
                    .object({ id: z.string(), type: z.literal('appCategories') })
                    .exactOptional(),
                })
                .exactOptional(),
              primarySubcategoryTwo: z
                .object({
                  data: z
                    .object({ id: z.string(), type: z.literal('appCategories') })
                    .exactOptional(),
                })
                .exactOptional(),
              secondaryCategory: z
                .object({
                  data: z
                    .object({ id: z.string(), type: z.literal('appCategories') })
                    .exactOptional(),
                })
                .exactOptional(),
              secondarySubcategoryOne: z
                .object({
                  data: z
                    .object({ id: z.string(), type: z.literal('appCategories') })
                    .exactOptional(),
                })
                .exactOptional(),
              secondarySubcategoryTwo: z
                .object({
                  data: z
                    .object({ id: z.string(), type: z.literal('appCategories') })
                    .exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          type: z.literal('appInfos'),
        }),
      }),
    )
    .output(AppInfoResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfosIdAgeRatingDeclaration: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[ageRatingDeclarations]': z
          .array(
            z.enum([
              'alcoholTobaccoOrDrugUseOrReferences',
              'contests',
              'gambling',
              'gamblingAndContests',
              'gamblingSimulated',
              'horrorOrFearThemes',
              'kidsAgeBand',
              'matureOrSuggestiveThemes',
              'medicalOrTreatmentInformation',
              'profanityOrCrudeHumor',
              'seventeenPlus',
              'sexualContentGraphicAndNudity',
              'sexualContentOrNudity',
              'unrestrictedWebAccess',
              'violenceCartoonOrFantasy',
              'violenceRealistic',
              'violenceRealisticProlongedGraphicOrSadistic',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(AgeRatingDeclarationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfosIdAppInfoLocalizations: t.procedure
    .input(
      z.object({
        id: z.string(),
        'filter[locale]': z.array(z.string()).exactOptional(),
        'fields[appInfos]': z
          .array(
            z.enum([
              'ageRatingDeclaration',
              'app',
              'appInfoLocalizations',
              'appStoreAgeRating',
              'appStoreState',
              'brazilAgeRating',
              'kidsAgeBand',
              'primaryCategory',
              'primarySubcategoryOne',
              'primarySubcategoryTwo',
              'secondaryCategory',
              'secondarySubcategoryOne',
              'secondarySubcategoryTwo',
            ]),
          )
          .exactOptional(),
        'fields[appInfoLocalizations]': z
          .array(
            z.enum([
              'appInfo',
              'locale',
              'name',
              'privacyPolicyText',
              'privacyPolicyUrl',
              'subtitle',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
        include: z.array(z.literal('appInfo')).exactOptional(),
      }),
    )
    .output(AppInfoLocalizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfosIdPrimaryCategory: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[appCategories]': z
          .array(z.enum(['parent', 'platforms', 'subcategories']))
          .exactOptional(),
      }),
    )
    .output(AppCategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfosIdPrimarySubcategoryOne: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[appCategories]': z
          .array(z.enum(['parent', 'platforms', 'subcategories']))
          .exactOptional(),
      }),
    )
    .output(AppCategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfosIdPrimarySubcategoryTwo: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[appCategories]': z
          .array(z.enum(['parent', 'platforms', 'subcategories']))
          .exactOptional(),
      }),
    )
    .output(AppCategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfosIdSecondaryCategory: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[appCategories]': z
          .array(z.enum(['parent', 'platforms', 'subcategories']))
          .exactOptional(),
      }),
    )
    .output(AppCategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfosIdSecondarySubcategoryOne: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[appCategories]': z
          .array(z.enum(['parent', 'platforms', 'subcategories']))
          .exactOptional(),
      }),
    )
    .output(AppCategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfosIdSecondarySubcategoryTwo: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[appCategories]': z
          .array(z.enum(['parent', 'platforms', 'subcategories']))
          .exactOptional(),
      }),
    )
    .output(AppCategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppPreOrders: t.procedure
    .input(AppPreOrderCreateRequestSchema)
    .output(AppPreOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPreOrdersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[appPreOrders]': z
          .array(z.enum(['app', 'appReleaseDate', 'preOrderAvailableDate']))
          .exactOptional(),
        include: z.array(z.literal('app')).exactOptional(),
      }),
    )
    .output(AppPreOrderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppPreOrdersId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1AppPreOrdersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.object({
          attributes: z.object({ appReleaseDate: z.iso.date().exactOptional() }).exactOptional(),
          id: z.string(),
          type: z.literal('appPreOrders'),
        }),
      }),
    )
    .output(AppPreOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppPreviewSets: t.procedure
    .input(AppPreviewSetCreateRequestSchema)
    .output(AppPreviewSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPreviewSetsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[appPreviewSets]': z
          .array(z.enum(['appPreviews', 'appStoreVersionLocalization', 'previewType']))
          .exactOptional(),
        include: z.array(z.enum(['appPreviews', 'appStoreVersionLocalization'])).exactOptional(),
        'fields[appPreviews]': z
          .array(
            z.enum([
              'appPreviewSet',
              'assetDeliveryState',
              'fileName',
              'fileSize',
              'mimeType',
              'previewFrameTimeCode',
              'previewImage',
              'sourceFileChecksum',
              'uploadOperations',
              'uploaded',
              'videoUrl',
            ]),
          )
          .exactOptional(),
        'limit[appPreviews]': z.int().max(50).exactOptional(),
      }),
    )
    .output(AppPreviewSetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppPreviewSetsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AppPreviewSetsIdAppPreviews: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[appPreviews]': z
          .array(
            z.enum([
              'appPreviewSet',
              'assetDeliveryState',
              'fileName',
              'fileSize',
              'mimeType',
              'previewFrameTimeCode',
              'previewImage',
              'sourceFileChecksum',
              'uploadOperations',
              'uploaded',
              'videoUrl',
            ]),
          )
          .exactOptional(),
        'fields[appPreviewSets]': z
          .array(z.enum(['appPreviews', 'appStoreVersionLocalization', 'previewType']))
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
        include: z.array(z.literal('appPreviewSet')).exactOptional(),
      }),
    )
    .output(AppPreviewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPreviewSetsIdRelationshipsAppPreviews: t.procedure
    .input(z.object({ id: z.string(), limit: z.int().max(200).exactOptional() }))
    .output(AppPreviewSetAppPreviewsLinkagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppPreviewSetsIdRelationshipsAppPreviews: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('appPreviews') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppPreviews: t.procedure
    .input(AppPreviewCreateRequestSchema)
    .output(AppPreviewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPreviewsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[appPreviews]': z
          .array(
            z.enum([
              'appPreviewSet',
              'assetDeliveryState',
              'fileName',
              'fileSize',
              'mimeType',
              'previewFrameTimeCode',
              'previewImage',
              'sourceFileChecksum',
              'uploadOperations',
              'uploaded',
              'videoUrl',
            ]),
          )
          .exactOptional(),
        include: z.array(z.literal('appPreviewSet')).exactOptional(),
      }),
    )
    .output(AppPreviewResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppPreviewsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1AppPreviewsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.object({
          attributes: z
            .object({
              previewFrameTimeCode: z.string().exactOptional(),
              sourceFileChecksum: z.string().exactOptional(),
              uploaded: z.boolean().exactOptional(),
            })
            .exactOptional(),
          id: z.string(),
          type: z.literal('appPreviews'),
        }),
      }),
    )
    .output(AppPreviewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPricePoints: t.procedure
    .input(
      z.object({
        'filter[priceTier]': z.array(z.string()).exactOptional(),
        'filter[territory]': z.array(z.string()).exactOptional(),
        'fields[appPricePoints]': z
          .array(z.enum(['customerPrice', 'priceTier', 'proceeds', 'territory']))
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
        include: z.array(z.enum(['priceTier', 'territory'])).exactOptional(),
        'fields[territories]': z.array(z.literal('currency')).exactOptional(),
      }),
    )
    .output(AppPricePointsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPricePointsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[appPricePoints]': z
          .array(z.enum(['customerPrice', 'priceTier', 'proceeds', 'territory']))
          .exactOptional(),
        include: z.array(z.enum(['priceTier', 'territory'])).exactOptional(),
        'fields[territories]': z.array(z.literal('currency')).exactOptional(),
      }),
    )
    .output(AppPricePointResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPricePointsIdTerritory: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[territories]': z.array(z.literal('currency')).exactOptional(),
      }),
    )
    .output(TerritoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPriceTiers: t.procedure
    .input(
      z.object({
        'filter[id]': z.array(z.string()).exactOptional(),
        'fields[appPriceTiers]': z.array(z.literal('pricePoints')).exactOptional(),
        limit: z.int().max(200).exactOptional(),
        include: z.array(z.literal('pricePoints')).exactOptional(),
        'fields[appPricePoints]': z
          .array(z.enum(['customerPrice', 'priceTier', 'proceeds', 'territory']))
          .exactOptional(),
        'limit[pricePoints]': z.int().max(50).exactOptional(),
      }),
    )
    .output(AppPriceTiersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPriceTiersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[appPriceTiers]': z.array(z.literal('pricePoints')).exactOptional(),
        include: z.array(z.literal('pricePoints')).exactOptional(),
        'fields[appPricePoints]': z
          .array(z.enum(['customerPrice', 'priceTier', 'proceeds', 'territory']))
          .exactOptional(),
        'limit[pricePoints]': z.int().max(50).exactOptional(),
      }),
    )
    .output(AppPriceTierResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPriceTiersIdPricePoints: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[appPricePoints]': z
          .array(z.enum(['customerPrice', 'priceTier', 'proceeds', 'territory']))
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
      }),
    )
    .output(AppPricePointsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPricesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[appPrices]': z.array(z.enum(['app', 'priceTier'])).exactOptional(),
        include: z.array(z.enum(['app', 'priceTier'])).exactOptional(),
      }),
    )
    .output(AppPriceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppScreenshotSets: t.procedure
    .input(AppScreenshotSetCreateRequestSchema)
    .output(AppScreenshotSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppScreenshotSetsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[appScreenshotSets]': z
          .array(z.enum(['appScreenshots', 'appStoreVersionLocalization', 'screenshotDisplayType']))
          .exactOptional(),
        include: z.array(z.enum(['appScreenshots', 'appStoreVersionLocalization'])).exactOptional(),
        'fields[appScreenshots]': z
          .array(
            z.enum([
              'appScreenshotSet',
              'assetDeliveryState',
              'assetToken',
              'assetType',
              'fileName',
              'fileSize',
              'imageAsset',
              'sourceFileChecksum',
              'uploadOperations',
              'uploaded',
            ]),
          )
          .exactOptional(),
        'limit[appScreenshots]': z.int().max(50).exactOptional(),
      }),
    )
    .output(AppScreenshotSetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppScreenshotSetsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AppScreenshotSetsIdAppScreenshots: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[appScreenshotSets]': z
          .array(z.enum(['appScreenshots', 'appStoreVersionLocalization', 'screenshotDisplayType']))
          .exactOptional(),
        'fields[appScreenshots]': z
          .array(
            z.enum([
              'appScreenshotSet',
              'assetDeliveryState',
              'assetToken',
              'assetType',
              'fileName',
              'fileSize',
              'imageAsset',
              'sourceFileChecksum',
              'uploadOperations',
              'uploaded',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
        include: z.array(z.literal('appScreenshotSet')).exactOptional(),
      }),
    )
    .output(AppScreenshotsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppScreenshotSetsIdRelationshipsAppScreenshots: t.procedure
    .input(z.object({ id: z.string(), limit: z.int().max(200).exactOptional() }))
    .output(AppScreenshotSetAppScreenshotsLinkagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppScreenshotSetsIdRelationshipsAppScreenshots: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('appScreenshots') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppScreenshots: t.procedure
    .input(AppScreenshotCreateRequestSchema)
    .output(AppScreenshotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppScreenshotsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[appScreenshots]': z
          .array(
            z.enum([
              'appScreenshotSet',
              'assetDeliveryState',
              'assetToken',
              'assetType',
              'fileName',
              'fileSize',
              'imageAsset',
              'sourceFileChecksum',
              'uploadOperations',
              'uploaded',
            ]),
          )
          .exactOptional(),
        include: z.array(z.literal('appScreenshotSet')).exactOptional(),
      }),
    )
    .output(AppScreenshotResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppScreenshotsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1AppScreenshotsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.object({
          attributes: z
            .object({
              sourceFileChecksum: z.string().exactOptional(),
              uploaded: z.boolean().exactOptional(),
            })
            .exactOptional(),
          id: z.string(),
          type: z.literal('appScreenshots'),
        }),
      }),
    )
    .output(AppScreenshotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppStoreReviewAttachments: t.procedure
    .input(AppStoreReviewAttachmentCreateRequestSchema)
    .output(AppStoreReviewAttachmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreReviewAttachmentsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[appStoreReviewAttachments]': z
          .array(
            z.enum([
              'appStoreReviewDetail',
              'assetDeliveryState',
              'fileName',
              'fileSize',
              'sourceFileChecksum',
              'uploadOperations',
              'uploaded',
            ]),
          )
          .exactOptional(),
        include: z.array(z.literal('appStoreReviewDetail')).exactOptional(),
      }),
    )
    .output(AppStoreReviewAttachmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppStoreReviewAttachmentsId: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppStoreReviewAttachmentsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.object({
          attributes: z
            .object({
              sourceFileChecksum: z.string().exactOptional(),
              uploaded: z.boolean().exactOptional(),
            })
            .exactOptional(),
          id: z.string(),
          type: z.literal('appStoreReviewAttachments'),
        }),
      }),
    )
    .output(AppStoreReviewAttachmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppStoreReviewDetails: t.procedure
    .input(AppStoreReviewDetailCreateRequestSchema)
    .output(AppStoreReviewDetailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreReviewDetailsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[appStoreReviewDetails]': z
          .array(
            z.enum([
              'appStoreReviewAttachments',
              'appStoreVersion',
              'contactEmail',
              'contactFirstName',
              'contactLastName',
              'contactPhone',
              'demoAccountName',
              'demoAccountPassword',
              'demoAccountRequired',
              'notes',
            ]),
          )
          .exactOptional(),
        include: z.array(z.enum(['appStoreReviewAttachments', 'appStoreVersion'])).exactOptional(),
        'fields[appStoreReviewAttachments]': z
          .array(
            z.enum([
              'appStoreReviewDetail',
              'assetDeliveryState',
              'fileName',
              'fileSize',
              'sourceFileChecksum',
              'uploadOperations',
              'uploaded',
            ]),
          )
          .exactOptional(),
        'limit[appStoreReviewAttachments]': z.int().max(50).exactOptional(),
      }),
    )
    .output(AppStoreReviewDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppStoreReviewDetailsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.object({
          attributes: z
            .object({
              contactEmail: z.string().exactOptional(),
              contactFirstName: z.string().exactOptional(),
              contactLastName: z.string().exactOptional(),
              contactPhone: z.string().exactOptional(),
              demoAccountName: z.string().exactOptional(),
              demoAccountPassword: z.string().exactOptional(),
              demoAccountRequired: z.boolean().exactOptional(),
              notes: z.string().exactOptional(),
            })
            .exactOptional(),
          id: z.string(),
          type: z.literal('appStoreReviewDetails'),
        }),
      }),
    )
    .output(AppStoreReviewDetailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreReviewDetailsIdAppStoreReviewAttachments: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[appStoreReviewDetails]': z
          .array(
            z.enum([
              'appStoreReviewAttachments',
              'appStoreVersion',
              'contactEmail',
              'contactFirstName',
              'contactLastName',
              'contactPhone',
              'demoAccountName',
              'demoAccountPassword',
              'demoAccountRequired',
              'notes',
            ]),
          )
          .exactOptional(),
        'fields[appStoreReviewAttachments]': z
          .array(
            z.enum([
              'appStoreReviewDetail',
              'assetDeliveryState',
              'fileName',
              'fileSize',
              'sourceFileChecksum',
              'uploadOperations',
              'uploaded',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
        include: z.array(z.literal('appStoreReviewDetail')).exactOptional(),
      }),
    )
    .output(AppStoreReviewAttachmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppStoreVersionLocalizations: t.procedure
    .input(AppStoreVersionLocalizationCreateRequestSchema)
    .output(AppStoreVersionLocalizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionLocalizationsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[appStoreVersionLocalizations]': z
          .array(
            z.enum([
              'appPreviewSets',
              'appScreenshotSets',
              'appStoreVersion',
              'description',
              'keywords',
              'locale',
              'marketingUrl',
              'promotionalText',
              'supportUrl',
              'whatsNew',
            ]),
          )
          .exactOptional(),
        include: z
          .array(z.enum(['appPreviewSets', 'appScreenshotSets', 'appStoreVersion']))
          .exactOptional(),
        'fields[appScreenshotSets]': z
          .array(z.enum(['appScreenshots', 'appStoreVersionLocalization', 'screenshotDisplayType']))
          .exactOptional(),
        'fields[appPreviewSets]': z
          .array(z.enum(['appPreviews', 'appStoreVersionLocalization', 'previewType']))
          .exactOptional(),
        'limit[appPreviewSets]': z.int().max(50).exactOptional(),
        'limit[appScreenshotSets]': z.int().max(50).exactOptional(),
      }),
    )
    .output(AppStoreVersionLocalizationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppStoreVersionLocalizationsId: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppStoreVersionLocalizationsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.object({
          attributes: z
            .object({
              description: z.string().exactOptional(),
              keywords: z.string().exactOptional(),
              marketingUrl: z.url().exactOptional(),
              promotionalText: z.string().exactOptional(),
              supportUrl: z.url().exactOptional(),
              whatsNew: z.string().exactOptional(),
            })
            .exactOptional(),
          id: z.string(),
          type: z.literal('appStoreVersionLocalizations'),
        }),
      }),
    )
    .output(AppStoreVersionLocalizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionLocalizationsIdAppPreviewSets: t.procedure
    .input(
      z.object({
        id: z.string(),
        'filter[previewType]': z
          .array(
            z.enum([
              'IPHONE_65',
              'IPHONE_58',
              'IPHONE_55',
              'IPHONE_47',
              'IPHONE_40',
              'IPHONE_35',
              'IPAD_PRO_3GEN_129',
              'IPAD_PRO_3GEN_11',
              'IPAD_PRO_129',
              'IPAD_105',
              'IPAD_97',
              'DESKTOP',
              'WATCH_SERIES_4',
              'WATCH_SERIES_3',
              'APPLE_TV',
            ]),
          )
          .exactOptional(),
        'fields[appStoreVersionLocalizations]': z
          .array(
            z.enum([
              'appPreviewSets',
              'appScreenshotSets',
              'appStoreVersion',
              'description',
              'keywords',
              'locale',
              'marketingUrl',
              'promotionalText',
              'supportUrl',
              'whatsNew',
            ]),
          )
          .exactOptional(),
        'fields[appPreviews]': z
          .array(
            z.enum([
              'appPreviewSet',
              'assetDeliveryState',
              'fileName',
              'fileSize',
              'mimeType',
              'previewFrameTimeCode',
              'previewImage',
              'sourceFileChecksum',
              'uploadOperations',
              'uploaded',
              'videoUrl',
            ]),
          )
          .exactOptional(),
        'fields[appPreviewSets]': z
          .array(z.enum(['appPreviews', 'appStoreVersionLocalization', 'previewType']))
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
        include: z.array(z.enum(['appPreviews', 'appStoreVersionLocalization'])).exactOptional(),
      }),
    )
    .output(AppPreviewSetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionLocalizationsIdAppScreenshotSets: t.procedure
    .input(
      z.object({
        id: z.string(),
        'filter[screenshotDisplayType]': z
          .array(
            z.enum([
              'APP_IPHONE_65',
              'APP_IPHONE_58',
              'APP_IPHONE_55',
              'APP_IPHONE_47',
              'APP_IPHONE_40',
              'APP_IPHONE_35',
              'APP_IPAD_PRO_3GEN_129',
              'APP_IPAD_PRO_3GEN_11',
              'APP_IPAD_PRO_129',
              'APP_IPAD_105',
              'APP_IPAD_97',
              'APP_DESKTOP',
              'APP_WATCH_SERIES_4',
              'APP_WATCH_SERIES_3',
              'APP_APPLE_TV',
              'IMESSAGE_APP_IPHONE_65',
              'IMESSAGE_APP_IPHONE_58',
              'IMESSAGE_APP_IPHONE_55',
              'IMESSAGE_APP_IPHONE_47',
              'IMESSAGE_APP_IPHONE_40',
              'IMESSAGE_APP_IPAD_PRO_3GEN_129',
              'IMESSAGE_APP_IPAD_PRO_3GEN_11',
              'IMESSAGE_APP_IPAD_PRO_129',
              'IMESSAGE_APP_IPAD_105',
              'IMESSAGE_APP_IPAD_97',
            ]),
          )
          .exactOptional(),
        'fields[appStoreVersionLocalizations]': z
          .array(
            z.enum([
              'appPreviewSets',
              'appScreenshotSets',
              'appStoreVersion',
              'description',
              'keywords',
              'locale',
              'marketingUrl',
              'promotionalText',
              'supportUrl',
              'whatsNew',
            ]),
          )
          .exactOptional(),
        'fields[appScreenshotSets]': z
          .array(z.enum(['appScreenshots', 'appStoreVersionLocalization', 'screenshotDisplayType']))
          .exactOptional(),
        'fields[appScreenshots]': z
          .array(
            z.enum([
              'appScreenshotSet',
              'assetDeliveryState',
              'assetToken',
              'assetType',
              'fileName',
              'fileSize',
              'imageAsset',
              'sourceFileChecksum',
              'uploadOperations',
              'uploaded',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
        include: z.array(z.enum(['appScreenshots', 'appStoreVersionLocalization'])).exactOptional(),
      }),
    )
    .output(AppScreenshotSetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppStoreVersionPhasedReleases: t.procedure
    .input(AppStoreVersionPhasedReleaseCreateRequestSchema)
    .output(AppStoreVersionPhasedReleaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppStoreVersionPhasedReleasesId: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppStoreVersionPhasedReleasesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.object({
          attributes: z
            .object({ phasedReleaseState: PhasedReleaseStateSchema.exactOptional() })
            .exactOptional(),
          id: z.string(),
          type: z.literal('appStoreVersionPhasedReleases'),
        }),
      }),
    )
    .output(AppStoreVersionPhasedReleaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppStoreVersionSubmissions: t.procedure
    .input(AppStoreVersionSubmissionCreateRequestSchema)
    .output(AppStoreVersionSubmissionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppStoreVersionSubmissionsId: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppStoreVersions: t.procedure
    .input(AppStoreVersionCreateRequestSchema)
    .output(AppStoreVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[appStoreVersions]': z
          .array(
            z.enum([
              'ageRatingDeclaration',
              'app',
              'appStoreReviewDetail',
              'appStoreState',
              'appStoreVersionLocalizations',
              'appStoreVersionPhasedRelease',
              'appStoreVersionSubmission',
              'build',
              'copyright',
              'createdDate',
              'downloadable',
              'earliestReleaseDate',
              'idfaDeclaration',
              'platform',
              'releaseType',
              'routingAppCoverage',
              'usesIdfa',
              'versionString',
            ]),
          )
          .exactOptional(),
        include: z
          .array(
            z.enum([
              'ageRatingDeclaration',
              'app',
              'appStoreReviewDetail',
              'appStoreVersionLocalizations',
              'appStoreVersionPhasedRelease',
              'appStoreVersionSubmission',
              'build',
              'idfaDeclaration',
              'routingAppCoverage',
            ]),
          )
          .exactOptional(),
        'fields[appStoreVersionLocalizations]': z
          .array(
            z.enum([
              'appPreviewSets',
              'appScreenshotSets',
              'appStoreVersion',
              'description',
              'keywords',
              'locale',
              'marketingUrl',
              'promotionalText',
              'supportUrl',
              'whatsNew',
            ]),
          )
          .exactOptional(),
        'fields[idfaDeclarations]': z
          .array(
            z.enum([
              'appStoreVersion',
              'attributesActionWithPreviousAd',
              'attributesAppInstallationToPreviousAd',
              'honorsLimitedAdTracking',
              'servesAds',
            ]),
          )
          .exactOptional(),
        'fields[routingAppCoverages]': z
          .array(
            z.enum([
              'appStoreVersion',
              'assetDeliveryState',
              'fileName',
              'fileSize',
              'sourceFileChecksum',
              'uploadOperations',
              'uploaded',
            ]),
          )
          .exactOptional(),
        'fields[appStoreVersionPhasedReleases]': z
          .array(
            z.enum([
              'appStoreVersion',
              'currentDayNumber',
              'phasedReleaseState',
              'startDate',
              'totalPauseDuration',
            ]),
          )
          .exactOptional(),
        'fields[ageRatingDeclarations]': z
          .array(
            z.enum([
              'alcoholTobaccoOrDrugUseOrReferences',
              'gamblingAndContests',
              'gamblingSimulated',
              'horrorOrFearThemes',
              'kidsAgeBand',
              'matureOrSuggestiveThemes',
              'medicalOrTreatmentInformation',
              'profanityOrCrudeHumor',
              'sexualContentGraphicAndNudity',
              'sexualContentOrNudity',
              'unrestrictedWebAccess',
              'violenceCartoonOrFantasy',
              'violenceRealistic',
              'violenceRealisticProlongedGraphicOrSadistic',
            ]),
          )
          .exactOptional(),
        'fields[appStoreReviewDetails]': z
          .array(
            z.enum([
              'appStoreReviewAttachments',
              'appStoreVersion',
              'contactEmail',
              'contactFirstName',
              'contactLastName',
              'contactPhone',
              'demoAccountName',
              'demoAccountPassword',
              'demoAccountRequired',
              'notes',
            ]),
          )
          .exactOptional(),
        'fields[builds]': z
          .array(
            z.enum([
              'app',
              'appEncryptionDeclaration',
              'appStoreVersion',
              'betaAppReviewSubmission',
              'betaBuildLocalizations',
              'betaGroups',
              'buildBetaDetail',
              'diagnosticSignatures',
              'expirationDate',
              'expired',
              'iconAssetToken',
              'icons',
              'individualTesters',
              'minOsVersion',
              'perfPowerMetrics',
              'preReleaseVersion',
              'processingState',
              'uploadedDate',
              'usesNonExemptEncryption',
              'version',
            ]),
          )
          .exactOptional(),
        'fields[appStoreVersionSubmissions]': z.array(z.literal('appStoreVersion')).exactOptional(),
        'limit[appStoreVersionLocalizations]': z.int().max(50).exactOptional(),
      }),
    )
    .output(AppStoreVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppStoreVersionsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1AppStoreVersionsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.object({
          attributes: z
            .object({
              copyright: z.string().exactOptional(),
              downloadable: z.boolean().exactOptional(),
              earliestReleaseDate: z.iso.datetime({ offset: true }).exactOptional(),
              releaseType: z.enum(['MANUAL', 'AFTER_APPROVAL', 'SCHEDULED']).exactOptional(),
              usesIdfa: z.boolean().exactOptional(),
              versionString: z.string().exactOptional(),
            })
            .exactOptional(),
          id: z.string(),
          relationships: z
            .object({
              build: z
                .object({
                  data: z.object({ id: z.string(), type: z.literal('builds') }).exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          type: z.literal('appStoreVersions'),
        }),
      }),
    )
    .output(AppStoreVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsIdAgeRatingDeclaration: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[ageRatingDeclarations]': z
          .array(
            z.enum([
              'alcoholTobaccoOrDrugUseOrReferences',
              'gamblingAndContests',
              'gamblingSimulated',
              'horrorOrFearThemes',
              'kidsAgeBand',
              'matureOrSuggestiveThemes',
              'medicalOrTreatmentInformation',
              'profanityOrCrudeHumor',
              'sexualContentGraphicAndNudity',
              'sexualContentOrNudity',
              'unrestrictedWebAccess',
              'violenceCartoonOrFantasy',
              'violenceRealistic',
              'violenceRealisticProlongedGraphicOrSadistic',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(AgeRatingDeclarationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsIdAppStoreReviewDetail: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[appStoreReviewDetails]': z
          .array(
            z.enum([
              'appStoreReviewAttachments',
              'appStoreVersion',
              'contactEmail',
              'contactFirstName',
              'contactLastName',
              'contactPhone',
              'demoAccountName',
              'demoAccountPassword',
              'demoAccountRequired',
              'notes',
            ]),
          )
          .exactOptional(),
        'fields[appStoreVersions]': z
          .array(
            z.enum([
              'ageRatingDeclaration',
              'app',
              'appStoreReviewDetail',
              'appStoreState',
              'appStoreVersionLocalizations',
              'appStoreVersionPhasedRelease',
              'appStoreVersionSubmission',
              'build',
              'copyright',
              'createdDate',
              'downloadable',
              'earliestReleaseDate',
              'idfaDeclaration',
              'platform',
              'releaseType',
              'routingAppCoverage',
              'usesIdfa',
              'versionString',
            ]),
          )
          .exactOptional(),
        'fields[appStoreReviewAttachments]': z
          .array(
            z.enum([
              'appStoreReviewDetail',
              'assetDeliveryState',
              'fileName',
              'fileSize',
              'sourceFileChecksum',
              'uploadOperations',
              'uploaded',
            ]),
          )
          .exactOptional(),
        include: z.array(z.enum(['appStoreReviewAttachments', 'appStoreVersion'])).exactOptional(),
      }),
    )
    .output(AppStoreReviewDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsIdAppStoreVersionLocalizations: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[appStoreVersionLocalizations]': z
          .array(
            z.enum([
              'appPreviewSets',
              'appScreenshotSets',
              'appStoreVersion',
              'description',
              'keywords',
              'locale',
              'marketingUrl',
              'promotionalText',
              'supportUrl',
              'whatsNew',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
      }),
    )
    .output(AppStoreVersionLocalizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsIdAppStoreVersionPhasedRelease: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[appStoreVersionPhasedReleases]': z
          .array(
            z.enum([
              'appStoreVersion',
              'currentDayNumber',
              'phasedReleaseState',
              'startDate',
              'totalPauseDuration',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(AppStoreVersionPhasedReleaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsIdAppStoreVersionSubmission: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[appStoreVersions]': z
          .array(
            z.enum([
              'ageRatingDeclaration',
              'app',
              'appStoreReviewDetail',
              'appStoreState',
              'appStoreVersionLocalizations',
              'appStoreVersionPhasedRelease',
              'appStoreVersionSubmission',
              'build',
              'copyright',
              'createdDate',
              'downloadable',
              'earliestReleaseDate',
              'idfaDeclaration',
              'platform',
              'releaseType',
              'routingAppCoverage',
              'usesIdfa',
              'versionString',
            ]),
          )
          .exactOptional(),
        'fields[appStoreVersionSubmissions]': z.array(z.literal('appStoreVersion')).exactOptional(),
        include: z.array(z.literal('appStoreVersion')).exactOptional(),
      }),
    )
    .output(AppStoreVersionSubmissionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsIdBuild: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[builds]': z
          .array(
            z.enum([
              'app',
              'appEncryptionDeclaration',
              'appStoreVersion',
              'betaAppReviewSubmission',
              'betaBuildLocalizations',
              'betaGroups',
              'buildBetaDetail',
              'diagnosticSignatures',
              'expirationDate',
              'expired',
              'iconAssetToken',
              'icons',
              'individualTesters',
              'minOsVersion',
              'perfPowerMetrics',
              'preReleaseVersion',
              'processingState',
              'uploadedDate',
              'usesNonExemptEncryption',
              'version',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(BuildResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsIdIdfaDeclaration: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[idfaDeclarations]': z
          .array(
            z.enum([
              'appStoreVersion',
              'attributesActionWithPreviousAd',
              'attributesAppInstallationToPreviousAd',
              'honorsLimitedAdTracking',
              'servesAds',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(IdfaDeclarationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsIdRelationshipsBuild: t.procedure
    .input(z.object({ id: z.string() }))
    .output(AppStoreVersionBuildLinkageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppStoreVersionsIdRelationshipsBuild: t.procedure
    .input(
      z.object({ id: z.string(), data: z.object({ id: z.string(), type: z.literal('builds') }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsIdRoutingAppCoverage: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[routingAppCoverages]': z
          .array(
            z.enum([
              'appStoreVersion',
              'assetDeliveryState',
              'fileName',
              'fileSize',
              'sourceFileChecksum',
              'uploadOperations',
              'uploaded',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(RoutingAppCoverageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Apps: t.procedure
    .input(
      z.object({
        'filter[appStoreVersions.appStoreState]': z
          .array(
            z.enum([
              'DEVELOPER_REMOVED_FROM_SALE',
              'DEVELOPER_REJECTED',
              'IN_REVIEW',
              'INVALID_BINARY',
              'METADATA_REJECTED',
              'PENDING_APPLE_RELEASE',
              'PENDING_CONTRACT',
              'PENDING_DEVELOPER_RELEASE',
              'PREPARE_FOR_SUBMISSION',
              'PREORDER_READY_FOR_SALE',
              'PROCESSING_FOR_APP_STORE',
              'READY_FOR_SALE',
              'REJECTED',
              'REMOVED_FROM_SALE',
              'WAITING_FOR_EXPORT_COMPLIANCE',
              'WAITING_FOR_REVIEW',
              'REPLACED_WITH_NEW_VERSION',
            ]),
          )
          .exactOptional(),
        'filter[appStoreVersions.platform]': z
          .array(z.enum(['IOS', 'MAC_OS', 'TV_OS']))
          .exactOptional(),
        'filter[bundleId]': z.array(z.string()).exactOptional(),
        'filter[name]': z.array(z.string()).exactOptional(),
        'filter[sku]': z.array(z.string()).exactOptional(),
        'filter[appStoreVersions]': z.array(z.string()).exactOptional(),
        'filter[id]': z.array(z.string()).exactOptional(),
        'exists[gameCenterEnabledVersions]': z.array(z.string()).exactOptional(),
        sort: z
          .array(z.enum(['bundleId', '-bundleId', 'name', '-name', 'sku', '-sku']))
          .exactOptional(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
        include: z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'builds',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'preOrder',
              'preReleaseVersions',
              'prices',
            ]),
          )
          .exactOptional(),
        'fields[betaGroups]': z
          .array(
            z.enum([
              'app',
              'betaTesters',
              'builds',
              'createdDate',
              'feedbackEnabled',
              'isInternalGroup',
              'name',
              'publicLink',
              'publicLinkEnabled',
              'publicLinkId',
              'publicLinkLimit',
              'publicLinkLimitEnabled',
            ]),
          )
          .exactOptional(),
        'fields[perfPowerMetrics]': z
          .array(z.enum(['deviceType', 'metricType', 'platform']))
          .exactOptional(),
        'fields[appInfos]': z
          .array(
            z.enum([
              'ageRatingDeclaration',
              'app',
              'appInfoLocalizations',
              'appStoreAgeRating',
              'appStoreState',
              'brazilAgeRating',
              'kidsAgeBand',
              'primaryCategory',
              'primarySubcategoryOne',
              'primarySubcategoryTwo',
              'secondaryCategory',
              'secondarySubcategoryOne',
              'secondarySubcategoryTwo',
            ]),
          )
          .exactOptional(),
        'fields[appPreOrders]': z
          .array(z.enum(['app', 'appReleaseDate', 'preOrderAvailableDate']))
          .exactOptional(),
        'fields[preReleaseVersions]': z
          .array(z.enum(['app', 'builds', 'platform', 'version']))
          .exactOptional(),
        'fields[appPrices]': z.array(z.enum(['app', 'priceTier'])).exactOptional(),
        'fields[inAppPurchases]': z
          .array(z.enum(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state']))
          .exactOptional(),
        'fields[betaAppReviewDetails]': z
          .array(
            z.enum([
              'app',
              'contactEmail',
              'contactFirstName',
              'contactLastName',
              'contactPhone',
              'demoAccountName',
              'demoAccountPassword',
              'demoAccountRequired',
              'notes',
            ]),
          )
          .exactOptional(),
        'fields[territories]': z.array(z.literal('currency')).exactOptional(),
        'fields[gameCenterEnabledVersions]': z
          .array(z.enum(['app', 'compatibleVersions', 'iconAsset', 'platform', 'versionString']))
          .exactOptional(),
        'fields[appStoreVersions]': z
          .array(
            z.enum([
              'ageRatingDeclaration',
              'app',
              'appStoreReviewDetail',
              'appStoreState',
              'appStoreVersionLocalizations',
              'appStoreVersionPhasedRelease',
              'appStoreVersionSubmission',
              'build',
              'copyright',
              'createdDate',
              'downloadable',
              'earliestReleaseDate',
              'idfaDeclaration',
              'platform',
              'releaseType',
              'routingAppCoverage',
              'usesIdfa',
              'versionString',
            ]),
          )
          .exactOptional(),
        'fields[builds]': z
          .array(
            z.enum([
              'app',
              'appEncryptionDeclaration',
              'appStoreVersion',
              'betaAppReviewSubmission',
              'betaBuildLocalizations',
              'betaGroups',
              'buildBetaDetail',
              'diagnosticSignatures',
              'expirationDate',
              'expired',
              'iconAssetToken',
              'icons',
              'individualTesters',
              'minOsVersion',
              'perfPowerMetrics',
              'preReleaseVersion',
              'processingState',
              'uploadedDate',
              'usesNonExemptEncryption',
              'version',
            ]),
          )
          .exactOptional(),
        'fields[betaAppLocalizations]': z
          .array(
            z.enum([
              'app',
              'description',
              'feedbackEmail',
              'locale',
              'marketingUrl',
              'privacyPolicyUrl',
              'tvOsPrivacyPolicy',
            ]),
          )
          .exactOptional(),
        'fields[betaLicenseAgreements]': z.array(z.enum(['agreementText', 'app'])).exactOptional(),
        'fields[endUserLicenseAgreements]': z
          .array(z.enum(['agreementText', 'app', 'territories']))
          .exactOptional(),
        'limit[appInfos]': z.int().max(50).exactOptional(),
        'limit[appStoreVersions]': z.int().max(50).exactOptional(),
        'limit[availableTerritories]': z.int().max(50).exactOptional(),
        'limit[betaAppLocalizations]': z.int().max(50).exactOptional(),
        'limit[betaGroups]': z.int().max(50).exactOptional(),
        'limit[builds]': z.int().max(50).exactOptional(),
        'limit[gameCenterEnabledVersions]': z.int().max(50).exactOptional(),
        'limit[inAppPurchases]': z.int().max(50).exactOptional(),
        'limit[preReleaseVersions]': z.int().max(50).exactOptional(),
        'limit[prices]': z.int().max(50).exactOptional(),
      }),
    )
    .output(AppsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
        include: z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'builds',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'preOrder',
              'preReleaseVersions',
              'prices',
            ]),
          )
          .exactOptional(),
        'fields[betaGroups]': z
          .array(
            z.enum([
              'app',
              'betaTesters',
              'builds',
              'createdDate',
              'feedbackEnabled',
              'isInternalGroup',
              'name',
              'publicLink',
              'publicLinkEnabled',
              'publicLinkId',
              'publicLinkLimit',
              'publicLinkLimitEnabled',
            ]),
          )
          .exactOptional(),
        'fields[perfPowerMetrics]': z
          .array(z.enum(['deviceType', 'metricType', 'platform']))
          .exactOptional(),
        'fields[appInfos]': z
          .array(
            z.enum([
              'ageRatingDeclaration',
              'app',
              'appInfoLocalizations',
              'appStoreAgeRating',
              'appStoreState',
              'brazilAgeRating',
              'kidsAgeBand',
              'primaryCategory',
              'primarySubcategoryOne',
              'primarySubcategoryTwo',
              'secondaryCategory',
              'secondarySubcategoryOne',
              'secondarySubcategoryTwo',
            ]),
          )
          .exactOptional(),
        'fields[appPreOrders]': z
          .array(z.enum(['app', 'appReleaseDate', 'preOrderAvailableDate']))
          .exactOptional(),
        'fields[preReleaseVersions]': z
          .array(z.enum(['app', 'builds', 'platform', 'version']))
          .exactOptional(),
        'fields[appPrices]': z.array(z.enum(['app', 'priceTier'])).exactOptional(),
        'fields[inAppPurchases]': z
          .array(z.enum(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state']))
          .exactOptional(),
        'fields[betaAppReviewDetails]': z
          .array(
            z.enum([
              'app',
              'contactEmail',
              'contactFirstName',
              'contactLastName',
              'contactPhone',
              'demoAccountName',
              'demoAccountPassword',
              'demoAccountRequired',
              'notes',
            ]),
          )
          .exactOptional(),
        'fields[territories]': z.array(z.literal('currency')).exactOptional(),
        'fields[gameCenterEnabledVersions]': z
          .array(z.enum(['app', 'compatibleVersions', 'iconAsset', 'platform', 'versionString']))
          .exactOptional(),
        'fields[appStoreVersions]': z
          .array(
            z.enum([
              'ageRatingDeclaration',
              'app',
              'appStoreReviewDetail',
              'appStoreState',
              'appStoreVersionLocalizations',
              'appStoreVersionPhasedRelease',
              'appStoreVersionSubmission',
              'build',
              'copyright',
              'createdDate',
              'downloadable',
              'earliestReleaseDate',
              'idfaDeclaration',
              'platform',
              'releaseType',
              'routingAppCoverage',
              'usesIdfa',
              'versionString',
            ]),
          )
          .exactOptional(),
        'fields[builds]': z
          .array(
            z.enum([
              'app',
              'appEncryptionDeclaration',
              'appStoreVersion',
              'betaAppReviewSubmission',
              'betaBuildLocalizations',
              'betaGroups',
              'buildBetaDetail',
              'diagnosticSignatures',
              'expirationDate',
              'expired',
              'iconAssetToken',
              'icons',
              'individualTesters',
              'minOsVersion',
              'perfPowerMetrics',
              'preReleaseVersion',
              'processingState',
              'uploadedDate',
              'usesNonExemptEncryption',
              'version',
            ]),
          )
          .exactOptional(),
        'fields[betaAppLocalizations]': z
          .array(
            z.enum([
              'app',
              'description',
              'feedbackEmail',
              'locale',
              'marketingUrl',
              'privacyPolicyUrl',
              'tvOsPrivacyPolicy',
            ]),
          )
          .exactOptional(),
        'fields[betaLicenseAgreements]': z.array(z.enum(['agreementText', 'app'])).exactOptional(),
        'fields[endUserLicenseAgreements]': z
          .array(z.enum(['agreementText', 'app', 'territories']))
          .exactOptional(),
        'limit[appInfos]': z.int().max(50).exactOptional(),
        'limit[appStoreVersions]': z.int().max(50).exactOptional(),
        'limit[availableTerritories]': z.int().max(50).exactOptional(),
        'limit[betaAppLocalizations]': z.int().max(50).exactOptional(),
        'limit[betaGroups]': z.int().max(50).exactOptional(),
        'limit[builds]': z.int().max(50).exactOptional(),
        'limit[gameCenterEnabledVersions]': z.int().max(50).exactOptional(),
        'limit[inAppPurchases]': z.int().max(50).exactOptional(),
        'limit[preReleaseVersions]': z.int().max(50).exactOptional(),
        'limit[prices]': z.int().max(50).exactOptional(),
      }),
    )
    .output(AppResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.object({
          attributes: z
            .object({
              availableInNewTerritories: z.boolean().exactOptional(),
              bundleId: z.string().exactOptional(),
              contentRightsDeclaration: z
                .enum(['DOES_NOT_USE_THIRD_PARTY_CONTENT', 'USES_THIRD_PARTY_CONTENT'])
                .exactOptional(),
              primaryLocale: z.string().exactOptional(),
            })
            .exactOptional(),
          id: z.string(),
          relationships: z
            .object({
              availableTerritories: z
                .object({
                  data: z
                    .array(z.object({ id: z.string(), type: z.literal('territories') }))
                    .exactOptional(),
                })
                .exactOptional(),
              prices: z
                .object({
                  data: z
                    .array(z.object({ id: z.string(), type: z.literal('appPrices') }))
                    .exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          type: z.literal('apps'),
        }),
      }),
    )
    .output(AppResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdAppInfos: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[ageRatingDeclarations]': z
          .array(
            z.enum([
              'alcoholTobaccoOrDrugUseOrReferences',
              'contests',
              'gambling',
              'gamblingAndContests',
              'gamblingSimulated',
              'horrorOrFearThemes',
              'kidsAgeBand',
              'matureOrSuggestiveThemes',
              'medicalOrTreatmentInformation',
              'profanityOrCrudeHumor',
              'seventeenPlus',
              'sexualContentGraphicAndNudity',
              'sexualContentOrNudity',
              'unrestrictedWebAccess',
              'violenceCartoonOrFantasy',
              'violenceRealistic',
              'violenceRealisticProlongedGraphicOrSadistic',
            ]),
          )
          .exactOptional(),
        'fields[appInfos]': z
          .array(
            z.enum([
              'ageRatingDeclaration',
              'app',
              'appInfoLocalizations',
              'appStoreAgeRating',
              'appStoreState',
              'brazilAgeRating',
              'kidsAgeBand',
              'primaryCategory',
              'primarySubcategoryOne',
              'primarySubcategoryTwo',
              'secondaryCategory',
              'secondarySubcategoryOne',
              'secondarySubcategoryTwo',
            ]),
          )
          .exactOptional(),
        'fields[appCategories]': z
          .array(z.enum(['parent', 'platforms', 'subcategories']))
          .exactOptional(),
        'fields[appInfoLocalizations]': z
          .array(
            z.enum([
              'appInfo',
              'locale',
              'name',
              'privacyPolicyText',
              'privacyPolicyUrl',
              'subtitle',
            ]),
          )
          .exactOptional(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
        include: z
          .array(
            z.enum([
              'app',
              'appInfoLocalizations',
              'primaryCategory',
              'primarySubcategoryOne',
              'primarySubcategoryTwo',
              'secondaryCategory',
              'secondarySubcategoryOne',
              'secondarySubcategoryTwo',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(AppInfosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdAppStoreVersions: t.procedure
    .input(
      z.object({
        id: z.string(),
        'filter[appStoreState]': z
          .array(
            z.enum([
              'DEVELOPER_REMOVED_FROM_SALE',
              'DEVELOPER_REJECTED',
              'IN_REVIEW',
              'INVALID_BINARY',
              'METADATA_REJECTED',
              'PENDING_APPLE_RELEASE',
              'PENDING_CONTRACT',
              'PENDING_DEVELOPER_RELEASE',
              'PREPARE_FOR_SUBMISSION',
              'PREORDER_READY_FOR_SALE',
              'PROCESSING_FOR_APP_STORE',
              'READY_FOR_SALE',
              'REJECTED',
              'REMOVED_FROM_SALE',
              'WAITING_FOR_EXPORT_COMPLIANCE',
              'WAITING_FOR_REVIEW',
              'REPLACED_WITH_NEW_VERSION',
            ]),
          )
          .exactOptional(),
        'filter[platform]': z.array(z.enum(['IOS', 'MAC_OS', 'TV_OS'])).exactOptional(),
        'filter[versionString]': z.array(z.string()).exactOptional(),
        'filter[id]': z.array(z.string()).exactOptional(),
        'fields[idfaDeclarations]': z
          .array(
            z.enum([
              'appStoreVersion',
              'attributesActionWithPreviousAd',
              'attributesAppInstallationToPreviousAd',
              'honorsLimitedAdTracking',
              'servesAds',
            ]),
          )
          .exactOptional(),
        'fields[appStoreVersionLocalizations]': z
          .array(
            z.enum([
              'appPreviewSets',
              'appScreenshotSets',
              'appStoreVersion',
              'description',
              'keywords',
              'locale',
              'marketingUrl',
              'promotionalText',
              'supportUrl',
              'whatsNew',
            ]),
          )
          .exactOptional(),
        'fields[routingAppCoverages]': z
          .array(
            z.enum([
              'appStoreVersion',
              'assetDeliveryState',
              'fileName',
              'fileSize',
              'sourceFileChecksum',
              'uploadOperations',
              'uploaded',
            ]),
          )
          .exactOptional(),
        'fields[appStoreVersionPhasedReleases]': z
          .array(
            z.enum([
              'appStoreVersion',
              'currentDayNumber',
              'phasedReleaseState',
              'startDate',
              'totalPauseDuration',
            ]),
          )
          .exactOptional(),
        'fields[ageRatingDeclarations]': z
          .array(
            z.enum([
              'alcoholTobaccoOrDrugUseOrReferences',
              'gamblingAndContests',
              'gamblingSimulated',
              'horrorOrFearThemes',
              'kidsAgeBand',
              'matureOrSuggestiveThemes',
              'medicalOrTreatmentInformation',
              'profanityOrCrudeHumor',
              'sexualContentGraphicAndNudity',
              'sexualContentOrNudity',
              'unrestrictedWebAccess',
              'violenceCartoonOrFantasy',
              'violenceRealistic',
              'violenceRealisticProlongedGraphicOrSadistic',
            ]),
          )
          .exactOptional(),
        'fields[appStoreReviewDetails]': z
          .array(
            z.enum([
              'appStoreReviewAttachments',
              'appStoreVersion',
              'contactEmail',
              'contactFirstName',
              'contactLastName',
              'contactPhone',
              'demoAccountName',
              'demoAccountPassword',
              'demoAccountRequired',
              'notes',
            ]),
          )
          .exactOptional(),
        'fields[appStoreVersions]': z
          .array(
            z.enum([
              'ageRatingDeclaration',
              'app',
              'appStoreReviewDetail',
              'appStoreState',
              'appStoreVersionLocalizations',
              'appStoreVersionPhasedRelease',
              'appStoreVersionSubmission',
              'build',
              'copyright',
              'createdDate',
              'downloadable',
              'earliestReleaseDate',
              'idfaDeclaration',
              'platform',
              'releaseType',
              'routingAppCoverage',
              'usesIdfa',
              'versionString',
            ]),
          )
          .exactOptional(),
        'fields[builds]': z
          .array(
            z.enum([
              'app',
              'appEncryptionDeclaration',
              'appStoreVersion',
              'betaAppReviewSubmission',
              'betaBuildLocalizations',
              'betaGroups',
              'buildBetaDetail',
              'diagnosticSignatures',
              'expirationDate',
              'expired',
              'iconAssetToken',
              'icons',
              'individualTesters',
              'minOsVersion',
              'perfPowerMetrics',
              'preReleaseVersion',
              'processingState',
              'uploadedDate',
              'usesNonExemptEncryption',
              'version',
            ]),
          )
          .exactOptional(),
        'fields[appStoreVersionSubmissions]': z.array(z.literal('appStoreVersion')).exactOptional(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
        include: z
          .array(
            z.enum([
              'ageRatingDeclaration',
              'app',
              'appStoreReviewDetail',
              'appStoreVersionLocalizations',
              'appStoreVersionPhasedRelease',
              'appStoreVersionSubmission',
              'build',
              'idfaDeclaration',
              'routingAppCoverage',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(AppStoreVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdAvailableTerritories: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[territories]': z.array(z.literal('currency')).exactOptional(),
        limit: z.int().max(200).exactOptional(),
      }),
    )
    .output(TerritoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdBetaAppLocalizations: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[betaAppLocalizations]': z
          .array(
            z.enum([
              'app',
              'description',
              'feedbackEmail',
              'locale',
              'marketingUrl',
              'privacyPolicyUrl',
              'tvOsPrivacyPolicy',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
      }),
    )
    .output(BetaAppLocalizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdBetaAppReviewDetail: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[betaAppReviewDetails]': z
          .array(
            z.enum([
              'app',
              'contactEmail',
              'contactFirstName',
              'contactLastName',
              'contactPhone',
              'demoAccountName',
              'demoAccountPassword',
              'demoAccountRequired',
              'notes',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(BetaAppReviewDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdBetaGroups: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[betaGroups]': z
          .array(
            z.enum([
              'app',
              'betaTesters',
              'builds',
              'createdDate',
              'feedbackEnabled',
              'isInternalGroup',
              'name',
              'publicLink',
              'publicLinkEnabled',
              'publicLinkId',
              'publicLinkLimit',
              'publicLinkLimitEnabled',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
      }),
    )
    .output(BetaGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdBetaLicenseAgreement: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[betaLicenseAgreements]': z.array(z.enum(['agreementText', 'app'])).exactOptional(),
      }),
    )
    .output(BetaLicenseAgreementResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdBuilds: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[builds]': z
          .array(
            z.enum([
              'app',
              'appEncryptionDeclaration',
              'appStoreVersion',
              'betaAppReviewSubmission',
              'betaBuildLocalizations',
              'betaGroups',
              'buildBetaDetail',
              'diagnosticSignatures',
              'expirationDate',
              'expired',
              'iconAssetToken',
              'icons',
              'individualTesters',
              'minOsVersion',
              'perfPowerMetrics',
              'preReleaseVersion',
              'processingState',
              'uploadedDate',
              'usesNonExemptEncryption',
              'version',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
      }),
    )
    .output(BuildsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdEndUserLicenseAgreement: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[endUserLicenseAgreements]': z
          .array(z.enum(['agreementText', 'app', 'territories']))
          .exactOptional(),
      }),
    )
    .output(EndUserLicenseAgreementResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdGameCenterEnabledVersions: t.procedure
    .input(
      z.object({
        id: z.string(),
        'filter[platform]': z.array(z.enum(['IOS', 'MAC_OS', 'TV_OS'])).exactOptional(),
        'filter[versionString]': z.array(z.string()).exactOptional(),
        'filter[id]': z.array(z.string()).exactOptional(),
        sort: z.array(z.enum(['versionString', '-versionString'])).exactOptional(),
        'fields[gameCenterEnabledVersions]': z
          .array(z.enum(['app', 'compatibleVersions', 'iconAsset', 'platform', 'versionString']))
          .exactOptional(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
        include: z.array(z.enum(['app', 'compatibleVersions'])).exactOptional(),
      }),
    )
    .output(GameCenterEnabledVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdInAppPurchases: t.procedure
    .input(
      z.object({
        id: z.string(),
        'filter[inAppPurchaseType]': z
          .array(
            z.enum([
              'AUTOMATICALLY_RENEWABLE_SUBSCRIPTION',
              'NON_CONSUMABLE',
              'CONSUMABLE',
              'NON_RENEWING_SUBSCRIPTION',
              'FREE_SUBSCRIPTION',
            ]),
          )
          .exactOptional(),
        'filter[canBeSubmitted]': z.array(z.string()).exactOptional(),
        sort: z
          .array(
            z.enum([
              'inAppPurchaseType',
              '-inAppPurchaseType',
              'productId',
              '-productId',
              'referenceName',
              '-referenceName',
            ]),
          )
          .exactOptional(),
        'fields[inAppPurchases]': z
          .array(z.enum(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state']))
          .exactOptional(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
        include: z.array(z.literal('apps')).exactOptional(),
      }),
    )
    .output(InAppPurchasesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdPerfPowerMetrics: t.procedure
    .input(
      z.object({
        id: z.string(),
        'filter[deviceType]': z.array(z.string()).exactOptional(),
        'filter[metricType]': z
          .array(
            z.enum(['DISK', 'HANG', 'BATTERY', 'LAUNCH', 'MEMORY', 'ANIMATION', 'TERMINATION']),
          )
          .exactOptional(),
        'filter[platform]': z.array(z.literal('IOS')).exactOptional(),
      }),
    )
    .output(PerfPowerMetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdPreOrder: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[appPreOrders]': z
          .array(z.enum(['app', 'appReleaseDate', 'preOrderAvailableDate']))
          .exactOptional(),
      }),
    )
    .output(AppPreOrderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdPreReleaseVersions: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[preReleaseVersions]': z
          .array(z.enum(['app', 'builds', 'platform', 'version']))
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
      }),
    )
    .output(PreReleaseVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdPrices: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[appPrices]': z.array(z.enum(['app', 'priceTier'])).exactOptional(),
        'fields[appPriceTiers]': z.array(z.literal('pricePoints')).exactOptional(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
        include: z.array(z.enum(['app', 'priceTier'])).exactOptional(),
      }),
    )
    .output(AppPricesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppsIdRelationshipsBetaTesters: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('betaTesters') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaAppLocalizations: t.procedure
    .input(
      z.object({
        'filter[locale]': z.array(z.string()).exactOptional(),
        'filter[app]': z.array(z.string()).exactOptional(),
        'fields[betaAppLocalizations]': z
          .array(
            z.enum([
              'app',
              'description',
              'feedbackEmail',
              'locale',
              'marketingUrl',
              'privacyPolicyUrl',
              'tvOsPrivacyPolicy',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
        include: z.array(z.literal('app')).exactOptional(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(BetaAppLocalizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BetaAppLocalizations: t.procedure
    .input(BetaAppLocalizationCreateRequestSchema)
    .output(BetaAppLocalizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaAppLocalizationsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[betaAppLocalizations]': z
          .array(
            z.enum([
              'app',
              'description',
              'feedbackEmail',
              'locale',
              'marketingUrl',
              'privacyPolicyUrl',
              'tvOsPrivacyPolicy',
            ]),
          )
          .exactOptional(),
        include: z.array(z.literal('app')).exactOptional(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(BetaAppLocalizationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BetaAppLocalizationsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1BetaAppLocalizationsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.object({
          attributes: z
            .object({
              description: z.string().exactOptional(),
              feedbackEmail: z.string().exactOptional(),
              marketingUrl: z.string().exactOptional(),
              privacyPolicyUrl: z.string().exactOptional(),
              tvOsPrivacyPolicy: z.string().exactOptional(),
            })
            .exactOptional(),
          id: z.string(),
          type: z.literal('betaAppLocalizations'),
        }),
      }),
    )
    .output(BetaAppLocalizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaAppLocalizationsIdApp: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(AppResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaAppReviewDetails: t.procedure
    .input(
      z.object({
        'filter[app]': z.array(z.string()),
        'fields[betaAppReviewDetails]': z
          .array(
            z.enum([
              'app',
              'contactEmail',
              'contactFirstName',
              'contactLastName',
              'contactPhone',
              'demoAccountName',
              'demoAccountPassword',
              'demoAccountRequired',
              'notes',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
        include: z.array(z.literal('app')).exactOptional(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(BetaAppReviewDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaAppReviewDetailsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[betaAppReviewDetails]': z
          .array(
            z.enum([
              'app',
              'contactEmail',
              'contactFirstName',
              'contactLastName',
              'contactPhone',
              'demoAccountName',
              'demoAccountPassword',
              'demoAccountRequired',
              'notes',
            ]),
          )
          .exactOptional(),
        include: z.array(z.literal('app')).exactOptional(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(BetaAppReviewDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BetaAppReviewDetailsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.object({
          attributes: z
            .object({
              contactEmail: z.string().exactOptional(),
              contactFirstName: z.string().exactOptional(),
              contactLastName: z.string().exactOptional(),
              contactPhone: z.string().exactOptional(),
              demoAccountName: z.string().exactOptional(),
              demoAccountPassword: z.string().exactOptional(),
              demoAccountRequired: z.boolean().exactOptional(),
              notes: z.string().exactOptional(),
            })
            .exactOptional(),
          id: z.string(),
          type: z.literal('betaAppReviewDetails'),
        }),
      }),
    )
    .output(BetaAppReviewDetailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaAppReviewDetailsIdApp: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(AppResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaAppReviewSubmissions: t.procedure
    .input(
      z.object({
        'filter[betaReviewState]': z
          .array(z.enum(['WAITING_FOR_REVIEW', 'IN_REVIEW', 'REJECTED', 'APPROVED']))
          .exactOptional(),
        'filter[build]': z.array(z.string()),
        'fields[betaAppReviewSubmissions]': z
          .array(z.enum(['betaReviewState', 'build']))
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
        include: z.array(z.literal('build')).exactOptional(),
        'fields[builds]': z
          .array(
            z.enum([
              'app',
              'appEncryptionDeclaration',
              'appStoreVersion',
              'betaAppReviewSubmission',
              'betaBuildLocalizations',
              'betaGroups',
              'buildBetaDetail',
              'diagnosticSignatures',
              'expirationDate',
              'expired',
              'iconAssetToken',
              'icons',
              'individualTesters',
              'minOsVersion',
              'perfPowerMetrics',
              'preReleaseVersion',
              'processingState',
              'uploadedDate',
              'usesNonExemptEncryption',
              'version',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(BetaAppReviewSubmissionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BetaAppReviewSubmissions: t.procedure
    .input(BetaAppReviewSubmissionCreateRequestSchema)
    .output(BetaAppReviewSubmissionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaAppReviewSubmissionsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[betaAppReviewSubmissions]': z
          .array(z.enum(['betaReviewState', 'build']))
          .exactOptional(),
        include: z.array(z.literal('build')).exactOptional(),
        'fields[builds]': z
          .array(
            z.enum([
              'app',
              'appEncryptionDeclaration',
              'appStoreVersion',
              'betaAppReviewSubmission',
              'betaBuildLocalizations',
              'betaGroups',
              'buildBetaDetail',
              'diagnosticSignatures',
              'expirationDate',
              'expired',
              'iconAssetToken',
              'icons',
              'individualTesters',
              'minOsVersion',
              'perfPowerMetrics',
              'preReleaseVersion',
              'processingState',
              'uploadedDate',
              'usesNonExemptEncryption',
              'version',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(BetaAppReviewSubmissionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaAppReviewSubmissionsIdBuild: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[builds]': z
          .array(
            z.enum([
              'app',
              'appEncryptionDeclaration',
              'appStoreVersion',
              'betaAppReviewSubmission',
              'betaBuildLocalizations',
              'betaGroups',
              'buildBetaDetail',
              'diagnosticSignatures',
              'expirationDate',
              'expired',
              'iconAssetToken',
              'icons',
              'individualTesters',
              'minOsVersion',
              'perfPowerMetrics',
              'preReleaseVersion',
              'processingState',
              'uploadedDate',
              'usesNonExemptEncryption',
              'version',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(BuildResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaBuildLocalizations: t.procedure
    .input(
      z.object({
        'filter[locale]': z.array(z.string()).exactOptional(),
        'filter[build]': z.array(z.string()).exactOptional(),
        'fields[betaBuildLocalizations]': z
          .array(z.enum(['build', 'locale', 'whatsNew']))
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
        include: z.array(z.literal('build')).exactOptional(),
        'fields[builds]': z
          .array(
            z.enum([
              'app',
              'appEncryptionDeclaration',
              'appStoreVersion',
              'betaAppReviewSubmission',
              'betaBuildLocalizations',
              'betaGroups',
              'buildBetaDetail',
              'diagnosticSignatures',
              'expirationDate',
              'expired',
              'iconAssetToken',
              'icons',
              'individualTesters',
              'minOsVersion',
              'perfPowerMetrics',
              'preReleaseVersion',
              'processingState',
              'uploadedDate',
              'usesNonExemptEncryption',
              'version',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(BetaBuildLocalizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BetaBuildLocalizations: t.procedure
    .input(BetaBuildLocalizationCreateRequestSchema)
    .output(BetaBuildLocalizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaBuildLocalizationsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[betaBuildLocalizations]': z
          .array(z.enum(['build', 'locale', 'whatsNew']))
          .exactOptional(),
        include: z.array(z.literal('build')).exactOptional(),
        'fields[builds]': z
          .array(
            z.enum([
              'app',
              'appEncryptionDeclaration',
              'appStoreVersion',
              'betaAppReviewSubmission',
              'betaBuildLocalizations',
              'betaGroups',
              'buildBetaDetail',
              'diagnosticSignatures',
              'expirationDate',
              'expired',
              'iconAssetToken',
              'icons',
              'individualTesters',
              'minOsVersion',
              'perfPowerMetrics',
              'preReleaseVersion',
              'processingState',
              'uploadedDate',
              'usesNonExemptEncryption',
              'version',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(BetaBuildLocalizationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BetaBuildLocalizationsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1BetaBuildLocalizationsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.object({
          attributes: z.object({ whatsNew: z.string().exactOptional() }).exactOptional(),
          id: z.string(),
          type: z.literal('betaBuildLocalizations'),
        }),
      }),
    )
    .output(BetaBuildLocalizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaBuildLocalizationsIdBuild: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[builds]': z
          .array(
            z.enum([
              'app',
              'appEncryptionDeclaration',
              'appStoreVersion',
              'betaAppReviewSubmission',
              'betaBuildLocalizations',
              'betaGroups',
              'buildBetaDetail',
              'diagnosticSignatures',
              'expirationDate',
              'expired',
              'iconAssetToken',
              'icons',
              'individualTesters',
              'minOsVersion',
              'perfPowerMetrics',
              'preReleaseVersion',
              'processingState',
              'uploadedDate',
              'usesNonExemptEncryption',
              'version',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(BuildResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaGroups: t.procedure
    .input(
      z.object({
        'filter[isInternalGroup]': z.array(z.string()).exactOptional(),
        'filter[name]': z.array(z.string()).exactOptional(),
        'filter[publicLink]': z.array(z.string()).exactOptional(),
        'filter[publicLinkEnabled]': z.array(z.string()).exactOptional(),
        'filter[publicLinkLimitEnabled]': z.array(z.string()).exactOptional(),
        'filter[app]': z.array(z.string()).exactOptional(),
        'filter[builds]': z.array(z.string()).exactOptional(),
        'filter[id]': z.array(z.string()).exactOptional(),
        sort: z
          .array(
            z.enum([
              'createdDate',
              '-createdDate',
              'name',
              '-name',
              'publicLinkEnabled',
              '-publicLinkEnabled',
              'publicLinkLimit',
              '-publicLinkLimit',
            ]),
          )
          .exactOptional(),
        'fields[betaGroups]': z
          .array(
            z.enum([
              'app',
              'betaTesters',
              'builds',
              'createdDate',
              'feedbackEnabled',
              'isInternalGroup',
              'name',
              'publicLink',
              'publicLinkEnabled',
              'publicLinkId',
              'publicLinkLimit',
              'publicLinkLimitEnabled',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
        include: z.array(z.enum(['app', 'betaTesters', 'builds'])).exactOptional(),
        'fields[builds]': z
          .array(
            z.enum([
              'app',
              'appEncryptionDeclaration',
              'appStoreVersion',
              'betaAppReviewSubmission',
              'betaBuildLocalizations',
              'betaGroups',
              'buildBetaDetail',
              'diagnosticSignatures',
              'expirationDate',
              'expired',
              'iconAssetToken',
              'icons',
              'individualTesters',
              'minOsVersion',
              'perfPowerMetrics',
              'preReleaseVersion',
              'processingState',
              'uploadedDate',
              'usesNonExemptEncryption',
              'version',
            ]),
          )
          .exactOptional(),
        'fields[betaTesters]': z
          .array(
            z.enum([
              'apps',
              'betaGroups',
              'builds',
              'email',
              'firstName',
              'inviteType',
              'lastName',
            ]),
          )
          .exactOptional(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
        'limit[betaTesters]': z.int().max(50).exactOptional(),
        'limit[builds]': z.int().max(1000).exactOptional(),
      }),
    )
    .output(BetaGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BetaGroups: t.procedure
    .input(BetaGroupCreateRequestSchema)
    .output(BetaGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaGroupsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[betaGroups]': z
          .array(
            z.enum([
              'app',
              'betaTesters',
              'builds',
              'createdDate',
              'feedbackEnabled',
              'isInternalGroup',
              'name',
              'publicLink',
              'publicLinkEnabled',
              'publicLinkId',
              'publicLinkLimit',
              'publicLinkLimitEnabled',
            ]),
          )
          .exactOptional(),
        include: z.array(z.enum(['app', 'betaTesters', 'builds'])).exactOptional(),
        'fields[builds]': z
          .array(
            z.enum([
              'app',
              'appEncryptionDeclaration',
              'appStoreVersion',
              'betaAppReviewSubmission',
              'betaBuildLocalizations',
              'betaGroups',
              'buildBetaDetail',
              'diagnosticSignatures',
              'expirationDate',
              'expired',
              'iconAssetToken',
              'icons',
              'individualTesters',
              'minOsVersion',
              'perfPowerMetrics',
              'preReleaseVersion',
              'processingState',
              'uploadedDate',
              'usesNonExemptEncryption',
              'version',
            ]),
          )
          .exactOptional(),
        'fields[betaTesters]': z
          .array(
            z.enum([
              'apps',
              'betaGroups',
              'builds',
              'email',
              'firstName',
              'inviteType',
              'lastName',
            ]),
          )
          .exactOptional(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
        'limit[betaTesters]': z.int().max(50).exactOptional(),
        'limit[builds]': z.int().max(1000).exactOptional(),
      }),
    )
    .output(BetaGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BetaGroupsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1BetaGroupsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.object({
          attributes: z
            .object({
              feedbackEnabled: z.boolean().exactOptional(),
              name: z.string().exactOptional(),
              publicLinkEnabled: z.boolean().exactOptional(),
              publicLinkLimit: z.int().exactOptional(),
              publicLinkLimitEnabled: z.boolean().exactOptional(),
            })
            .exactOptional(),
          id: z.string(),
          type: z.literal('betaGroups'),
        }),
      }),
    )
    .output(BetaGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaGroupsIdApp: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(AppResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaGroupsIdBetaTesters: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[betaTesters]': z
          .array(
            z.enum([
              'apps',
              'betaGroups',
              'builds',
              'email',
              'firstName',
              'inviteType',
              'lastName',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
      }),
    )
    .output(BetaTestersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaGroupsIdBuilds: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[builds]': z
          .array(
            z.enum([
              'app',
              'appEncryptionDeclaration',
              'appStoreVersion',
              'betaAppReviewSubmission',
              'betaBuildLocalizations',
              'betaGroups',
              'buildBetaDetail',
              'diagnosticSignatures',
              'expirationDate',
              'expired',
              'iconAssetToken',
              'icons',
              'individualTesters',
              'minOsVersion',
              'perfPowerMetrics',
              'preReleaseVersion',
              'processingState',
              'uploadedDate',
              'usesNonExemptEncryption',
              'version',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
      }),
    )
    .output(BuildsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaGroupsIdRelationshipsBetaTesters: t.procedure
    .input(z.object({ id: z.string(), limit: z.int().max(200).exactOptional() }))
    .output(BetaGroupBetaTestersLinkagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BetaGroupsIdRelationshipsBetaTesters: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('betaTesters') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BetaGroupsIdRelationshipsBetaTesters: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('betaTesters') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaGroupsIdRelationshipsBuilds: t.procedure
    .input(z.object({ id: z.string(), limit: z.int().max(200).exactOptional() }))
    .output(BetaGroupBuildsLinkagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BetaGroupsIdRelationshipsBuilds: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('builds') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BetaGroupsIdRelationshipsBuilds: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('builds') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaLicenseAgreements: t.procedure
    .input(
      z.object({
        'filter[app]': z.array(z.string()).exactOptional(),
        'fields[betaLicenseAgreements]': z.array(z.enum(['agreementText', 'app'])).exactOptional(),
        limit: z.int().max(200).exactOptional(),
        include: z.array(z.literal('app')).exactOptional(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(BetaLicenseAgreementsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaLicenseAgreementsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[betaLicenseAgreements]': z.array(z.enum(['agreementText', 'app'])).exactOptional(),
        include: z.array(z.literal('app')).exactOptional(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(BetaLicenseAgreementResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BetaLicenseAgreementsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.object({
          attributes: z.object({ agreementText: z.string().exactOptional() }).exactOptional(),
          id: z.string(),
          type: z.literal('betaLicenseAgreements'),
        }),
      }),
    )
    .output(BetaLicenseAgreementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaLicenseAgreementsIdApp: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(AppResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BetaTesterInvitations: t.procedure
    .input(BetaTesterInvitationCreateRequestSchema)
    .output(BetaTesterInvitationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaTesters: t.procedure
    .input(
      z.object({
        'filter[email]': z.array(z.string()).exactOptional(),
        'filter[firstName]': z.array(z.string()).exactOptional(),
        'filter[inviteType]': z.array(z.enum(['EMAIL', 'PUBLIC_LINK'])).exactOptional(),
        'filter[lastName]': z.array(z.string()).exactOptional(),
        'filter[apps]': z.array(z.string()).exactOptional(),
        'filter[betaGroups]': z.array(z.string()).exactOptional(),
        'filter[builds]': z.array(z.string()).exactOptional(),
        sort: z
          .array(
            z.enum([
              'email',
              '-email',
              'firstName',
              '-firstName',
              'inviteType',
              '-inviteType',
              'lastName',
              '-lastName',
            ]),
          )
          .exactOptional(),
        'fields[betaTesters]': z
          .array(
            z.enum([
              'apps',
              'betaGroups',
              'builds',
              'email',
              'firstName',
              'inviteType',
              'lastName',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
        include: z.array(z.enum(['apps', 'betaGroups', 'builds'])).exactOptional(),
        'fields[betaGroups]': z
          .array(
            z.enum([
              'app',
              'betaTesters',
              'builds',
              'createdDate',
              'feedbackEnabled',
              'isInternalGroup',
              'name',
              'publicLink',
              'publicLinkEnabled',
              'publicLinkId',
              'publicLinkLimit',
              'publicLinkLimitEnabled',
            ]),
          )
          .exactOptional(),
        'fields[builds]': z
          .array(
            z.enum([
              'app',
              'appEncryptionDeclaration',
              'appStoreVersion',
              'betaAppReviewSubmission',
              'betaBuildLocalizations',
              'betaGroups',
              'buildBetaDetail',
              'diagnosticSignatures',
              'expirationDate',
              'expired',
              'iconAssetToken',
              'icons',
              'individualTesters',
              'minOsVersion',
              'perfPowerMetrics',
              'preReleaseVersion',
              'processingState',
              'uploadedDate',
              'usesNonExemptEncryption',
              'version',
            ]),
          )
          .exactOptional(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
        'limit[apps]': z.int().max(50).exactOptional(),
        'limit[betaGroups]': z.int().max(50).exactOptional(),
        'limit[builds]': z.int().max(50).exactOptional(),
      }),
    )
    .output(BetaTestersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BetaTesters: t.procedure
    .input(BetaTesterCreateRequestSchema)
    .output(BetaTesterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaTestersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[betaTesters]': z
          .array(
            z.enum([
              'apps',
              'betaGroups',
              'builds',
              'email',
              'firstName',
              'inviteType',
              'lastName',
            ]),
          )
          .exactOptional(),
        include: z.array(z.enum(['apps', 'betaGroups', 'builds'])).exactOptional(),
        'fields[betaGroups]': z
          .array(
            z.enum([
              'app',
              'betaTesters',
              'builds',
              'createdDate',
              'feedbackEnabled',
              'isInternalGroup',
              'name',
              'publicLink',
              'publicLinkEnabled',
              'publicLinkId',
              'publicLinkLimit',
              'publicLinkLimitEnabled',
            ]),
          )
          .exactOptional(),
        'fields[builds]': z
          .array(
            z.enum([
              'app',
              'appEncryptionDeclaration',
              'appStoreVersion',
              'betaAppReviewSubmission',
              'betaBuildLocalizations',
              'betaGroups',
              'buildBetaDetail',
              'diagnosticSignatures',
              'expirationDate',
              'expired',
              'iconAssetToken',
              'icons',
              'individualTesters',
              'minOsVersion',
              'perfPowerMetrics',
              'preReleaseVersion',
              'processingState',
              'uploadedDate',
              'usesNonExemptEncryption',
              'version',
            ]),
          )
          .exactOptional(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
        'limit[apps]': z.int().max(50).exactOptional(),
        'limit[betaGroups]': z.int().max(50).exactOptional(),
        'limit[builds]': z.int().max(50).exactOptional(),
      }),
    )
    .output(BetaTesterResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BetaTestersId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1BetaTestersIdApps: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
      }),
    )
    .output(AppsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaTestersIdBetaGroups: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[betaGroups]': z
          .array(
            z.enum([
              'app',
              'betaTesters',
              'builds',
              'createdDate',
              'feedbackEnabled',
              'isInternalGroup',
              'name',
              'publicLink',
              'publicLinkEnabled',
              'publicLinkId',
              'publicLinkLimit',
              'publicLinkLimitEnabled',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
      }),
    )
    .output(BetaGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaTestersIdBuilds: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[builds]': z
          .array(
            z.enum([
              'app',
              'appEncryptionDeclaration',
              'appStoreVersion',
              'betaAppReviewSubmission',
              'betaBuildLocalizations',
              'betaGroups',
              'buildBetaDetail',
              'diagnosticSignatures',
              'expirationDate',
              'expired',
              'iconAssetToken',
              'icons',
              'individualTesters',
              'minOsVersion',
              'perfPowerMetrics',
              'preReleaseVersion',
              'processingState',
              'uploadedDate',
              'usesNonExemptEncryption',
              'version',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
      }),
    )
    .output(BuildsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaTestersIdRelationshipsApps: t.procedure
    .input(z.object({ id: z.string(), limit: z.int().max(200).exactOptional() }))
    .output(BetaTesterAppsLinkagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BetaTestersIdRelationshipsApps: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('apps') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaTestersIdRelationshipsBetaGroups: t.procedure
    .input(z.object({ id: z.string(), limit: z.int().max(200).exactOptional() }))
    .output(BetaTesterBetaGroupsLinkagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BetaTestersIdRelationshipsBetaGroups: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('betaGroups') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BetaTestersIdRelationshipsBetaGroups: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('betaGroups') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaTestersIdRelationshipsBuilds: t.procedure
    .input(z.object({ id: z.string(), limit: z.int().max(200).exactOptional() }))
    .output(BetaTesterBuildsLinkagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BetaTestersIdRelationshipsBuilds: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('builds') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BetaTestersIdRelationshipsBuilds: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('builds') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildBetaDetails: t.procedure
    .input(
      z.object({
        'filter[build]': z.array(z.string()).exactOptional(),
        'filter[id]': z.array(z.string()).exactOptional(),
        'fields[buildBetaDetails]': z
          .array(z.enum(['autoNotifyEnabled', 'build', 'externalBuildState', 'internalBuildState']))
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
        include: z.array(z.literal('build')).exactOptional(),
        'fields[builds]': z
          .array(
            z.enum([
              'app',
              'appEncryptionDeclaration',
              'appStoreVersion',
              'betaAppReviewSubmission',
              'betaBuildLocalizations',
              'betaGroups',
              'buildBetaDetail',
              'diagnosticSignatures',
              'expirationDate',
              'expired',
              'iconAssetToken',
              'icons',
              'individualTesters',
              'minOsVersion',
              'perfPowerMetrics',
              'preReleaseVersion',
              'processingState',
              'uploadedDate',
              'usesNonExemptEncryption',
              'version',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(BuildBetaDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildBetaDetailsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[buildBetaDetails]': z
          .array(z.enum(['autoNotifyEnabled', 'build', 'externalBuildState', 'internalBuildState']))
          .exactOptional(),
        include: z.array(z.literal('build')).exactOptional(),
        'fields[builds]': z
          .array(
            z.enum([
              'app',
              'appEncryptionDeclaration',
              'appStoreVersion',
              'betaAppReviewSubmission',
              'betaBuildLocalizations',
              'betaGroups',
              'buildBetaDetail',
              'diagnosticSignatures',
              'expirationDate',
              'expired',
              'iconAssetToken',
              'icons',
              'individualTesters',
              'minOsVersion',
              'perfPowerMetrics',
              'preReleaseVersion',
              'processingState',
              'uploadedDate',
              'usesNonExemptEncryption',
              'version',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(BuildBetaDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BuildBetaDetailsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.object({
          attributes: z.object({ autoNotifyEnabled: z.boolean().exactOptional() }).exactOptional(),
          id: z.string(),
          type: z.literal('buildBetaDetails'),
        }),
      }),
    )
    .output(BuildBetaDetailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildBetaDetailsIdBuild: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[builds]': z
          .array(
            z.enum([
              'app',
              'appEncryptionDeclaration',
              'appStoreVersion',
              'betaAppReviewSubmission',
              'betaBuildLocalizations',
              'betaGroups',
              'buildBetaDetail',
              'diagnosticSignatures',
              'expirationDate',
              'expired',
              'iconAssetToken',
              'icons',
              'individualTesters',
              'minOsVersion',
              'perfPowerMetrics',
              'preReleaseVersion',
              'processingState',
              'uploadedDate',
              'usesNonExemptEncryption',
              'version',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(BuildResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BuildBetaNotifications: t.procedure
    .input(BuildBetaNotificationCreateRequestSchema)
    .output(BuildBetaNotificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Builds: t.procedure
    .input(
      z.object({
        'filter[betaAppReviewSubmission.betaReviewState]': z
          .array(z.enum(['WAITING_FOR_REVIEW', 'IN_REVIEW', 'REJECTED', 'APPROVED']))
          .exactOptional(),
        'filter[expired]': z.array(z.string()).exactOptional(),
        'filter[preReleaseVersion.platform]': z
          .array(z.enum(['IOS', 'MAC_OS', 'TV_OS']))
          .exactOptional(),
        'filter[preReleaseVersion.version]': z.array(z.string()).exactOptional(),
        'filter[processingState]': z
          .array(z.enum(['PROCESSING', 'FAILED', 'INVALID', 'VALID']))
          .exactOptional(),
        'filter[usesNonExemptEncryption]': z.array(z.string()).exactOptional(),
        'filter[version]': z.array(z.string()).exactOptional(),
        'filter[app]': z.array(z.string()).exactOptional(),
        'filter[appStoreVersion]': z.array(z.string()).exactOptional(),
        'filter[betaGroups]': z.array(z.string()).exactOptional(),
        'filter[preReleaseVersion]': z.array(z.string()).exactOptional(),
        'filter[id]': z.array(z.string()).exactOptional(),
        sort: z
          .array(
            z.enum([
              'preReleaseVersion',
              '-preReleaseVersion',
              'uploadedDate',
              '-uploadedDate',
              'version',
              '-version',
            ]),
          )
          .exactOptional(),
        'fields[builds]': z
          .array(
            z.enum([
              'app',
              'appEncryptionDeclaration',
              'appStoreVersion',
              'betaAppReviewSubmission',
              'betaBuildLocalizations',
              'betaGroups',
              'buildBetaDetail',
              'diagnosticSignatures',
              'expirationDate',
              'expired',
              'iconAssetToken',
              'icons',
              'individualTesters',
              'minOsVersion',
              'perfPowerMetrics',
              'preReleaseVersion',
              'processingState',
              'uploadedDate',
              'usesNonExemptEncryption',
              'version',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
        include: z
          .array(
            z.enum([
              'app',
              'appEncryptionDeclaration',
              'appStoreVersion',
              'betaAppReviewSubmission',
              'betaBuildLocalizations',
              'buildBetaDetail',
              'icons',
              'individualTesters',
              'preReleaseVersion',
            ]),
          )
          .exactOptional(),
        'fields[appEncryptionDeclarations]': z
          .array(
            z.enum([
              'app',
              'appEncryptionDeclarationState',
              'availableOnFrenchStore',
              'builds',
              'codeValue',
              'containsProprietaryCryptography',
              'containsThirdPartyCryptography',
              'documentName',
              'documentType',
              'documentUrl',
              'exempt',
              'platform',
              'uploadedDate',
              'usesEncryption',
            ]),
          )
          .exactOptional(),
        'fields[betaAppReviewSubmissions]': z
          .array(z.enum(['betaReviewState', 'build']))
          .exactOptional(),
        'fields[buildBetaDetails]': z
          .array(z.enum(['autoNotifyEnabled', 'build', 'externalBuildState', 'internalBuildState']))
          .exactOptional(),
        'fields[buildIcons]': z.array(z.enum(['iconAsset', 'iconType'])).exactOptional(),
        'fields[perfPowerMetrics]': z
          .array(z.enum(['deviceType', 'metricType', 'platform']))
          .exactOptional(),
        'fields[preReleaseVersions]': z
          .array(z.enum(['app', 'builds', 'platform', 'version']))
          .exactOptional(),
        'fields[appStoreVersions]': z
          .array(
            z.enum([
              'ageRatingDeclaration',
              'app',
              'appStoreReviewDetail',
              'appStoreState',
              'appStoreVersionLocalizations',
              'appStoreVersionPhasedRelease',
              'appStoreVersionSubmission',
              'build',
              'copyright',
              'createdDate',
              'downloadable',
              'earliestReleaseDate',
              'idfaDeclaration',
              'platform',
              'releaseType',
              'routingAppCoverage',
              'usesIdfa',
              'versionString',
            ]),
          )
          .exactOptional(),
        'fields[diagnosticSignatures]': z
          .array(z.enum(['diagnosticType', 'logs', 'signature', 'weight']))
          .exactOptional(),
        'fields[betaTesters]': z
          .array(
            z.enum([
              'apps',
              'betaGroups',
              'builds',
              'email',
              'firstName',
              'inviteType',
              'lastName',
            ]),
          )
          .exactOptional(),
        'fields[betaBuildLocalizations]': z
          .array(z.enum(['build', 'locale', 'whatsNew']))
          .exactOptional(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
        'limit[betaBuildLocalizations]': z.int().max(50).exactOptional(),
        'limit[icons]': z.int().max(50).exactOptional(),
        'limit[individualTesters]': z.int().max(50).exactOptional(),
      }),
    )
    .output(BuildsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[builds]': z
          .array(
            z.enum([
              'app',
              'appEncryptionDeclaration',
              'appStoreVersion',
              'betaAppReviewSubmission',
              'betaBuildLocalizations',
              'betaGroups',
              'buildBetaDetail',
              'diagnosticSignatures',
              'expirationDate',
              'expired',
              'iconAssetToken',
              'icons',
              'individualTesters',
              'minOsVersion',
              'perfPowerMetrics',
              'preReleaseVersion',
              'processingState',
              'uploadedDate',
              'usesNonExemptEncryption',
              'version',
            ]),
          )
          .exactOptional(),
        include: z
          .array(
            z.enum([
              'app',
              'appEncryptionDeclaration',
              'appStoreVersion',
              'betaAppReviewSubmission',
              'betaBuildLocalizations',
              'buildBetaDetail',
              'icons',
              'individualTesters',
              'preReleaseVersion',
            ]),
          )
          .exactOptional(),
        'fields[appEncryptionDeclarations]': z
          .array(
            z.enum([
              'app',
              'appEncryptionDeclarationState',
              'availableOnFrenchStore',
              'builds',
              'codeValue',
              'containsProprietaryCryptography',
              'containsThirdPartyCryptography',
              'documentName',
              'documentType',
              'documentUrl',
              'exempt',
              'platform',
              'uploadedDate',
              'usesEncryption',
            ]),
          )
          .exactOptional(),
        'fields[betaAppReviewSubmissions]': z
          .array(z.enum(['betaReviewState', 'build']))
          .exactOptional(),
        'fields[buildBetaDetails]': z
          .array(z.enum(['autoNotifyEnabled', 'build', 'externalBuildState', 'internalBuildState']))
          .exactOptional(),
        'fields[buildIcons]': z.array(z.enum(['iconAsset', 'iconType'])).exactOptional(),
        'fields[perfPowerMetrics]': z
          .array(z.enum(['deviceType', 'metricType', 'platform']))
          .exactOptional(),
        'fields[preReleaseVersions]': z
          .array(z.enum(['app', 'builds', 'platform', 'version']))
          .exactOptional(),
        'fields[appStoreVersions]': z
          .array(
            z.enum([
              'ageRatingDeclaration',
              'app',
              'appStoreReviewDetail',
              'appStoreState',
              'appStoreVersionLocalizations',
              'appStoreVersionPhasedRelease',
              'appStoreVersionSubmission',
              'build',
              'copyright',
              'createdDate',
              'downloadable',
              'earliestReleaseDate',
              'idfaDeclaration',
              'platform',
              'releaseType',
              'routingAppCoverage',
              'usesIdfa',
              'versionString',
            ]),
          )
          .exactOptional(),
        'fields[diagnosticSignatures]': z
          .array(z.enum(['diagnosticType', 'logs', 'signature', 'weight']))
          .exactOptional(),
        'fields[betaTesters]': z
          .array(
            z.enum([
              'apps',
              'betaGroups',
              'builds',
              'email',
              'firstName',
              'inviteType',
              'lastName',
            ]),
          )
          .exactOptional(),
        'fields[betaBuildLocalizations]': z
          .array(z.enum(['build', 'locale', 'whatsNew']))
          .exactOptional(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
        'limit[betaBuildLocalizations]': z.int().max(50).exactOptional(),
        'limit[icons]': z.int().max(50).exactOptional(),
        'limit[individualTesters]': z.int().max(50).exactOptional(),
      }),
    )
    .output(BuildResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BuildsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.object({
          attributes: z
            .object({
              expired: z.boolean().exactOptional(),
              usesNonExemptEncryption: z.boolean().exactOptional(),
            })
            .exactOptional(),
          id: z.string(),
          relationships: z
            .object({
              appEncryptionDeclaration: z
                .object({
                  data: z
                    .object({ id: z.string(), type: z.literal('appEncryptionDeclarations') })
                    .exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          type: z.literal('builds'),
        }),
      }),
    )
    .output(BuildResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdApp: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(AppResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdAppEncryptionDeclaration: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[appEncryptionDeclarations]': z
          .array(
            z.enum([
              'app',
              'appEncryptionDeclarationState',
              'availableOnFrenchStore',
              'builds',
              'codeValue',
              'containsProprietaryCryptography',
              'containsThirdPartyCryptography',
              'documentName',
              'documentType',
              'documentUrl',
              'exempt',
              'platform',
              'uploadedDate',
              'usesEncryption',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(AppEncryptionDeclarationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdAppStoreVersion: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[appStoreVersions]': z
          .array(
            z.enum([
              'ageRatingDeclaration',
              'app',
              'appStoreReviewDetail',
              'appStoreState',
              'appStoreVersionLocalizations',
              'appStoreVersionPhasedRelease',
              'appStoreVersionSubmission',
              'build',
              'copyright',
              'createdDate',
              'downloadable',
              'earliestReleaseDate',
              'idfaDeclaration',
              'platform',
              'releaseType',
              'routingAppCoverage',
              'usesIdfa',
              'versionString',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(AppStoreVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdBetaAppReviewSubmission: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[betaAppReviewSubmissions]': z
          .array(z.enum(['betaReviewState', 'build']))
          .exactOptional(),
      }),
    )
    .output(BetaAppReviewSubmissionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdBetaBuildLocalizations: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[betaBuildLocalizations]': z
          .array(z.enum(['build', 'locale', 'whatsNew']))
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
      }),
    )
    .output(BetaBuildLocalizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdBuildBetaDetail: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[buildBetaDetails]': z
          .array(z.enum(['autoNotifyEnabled', 'build', 'externalBuildState', 'internalBuildState']))
          .exactOptional(),
      }),
    )
    .output(BuildBetaDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdDiagnosticSignatures: t.procedure
    .input(
      z.object({
        id: z.string(),
        'filter[diagnosticType]': z.array(z.literal('DISK_WRITES')).exactOptional(),
        'fields[diagnosticSignatures]': z
          .array(z.enum(['diagnosticType', 'logs', 'signature', 'weight']))
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
      }),
    )
    .output(DiagnosticSignaturesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdIcons: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[buildIcons]': z.array(z.enum(['iconAsset', 'iconType'])).exactOptional(),
        limit: z.int().max(200).exactOptional(),
      }),
    )
    .output(BuildIconsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdIndividualTesters: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[betaTesters]': z
          .array(
            z.enum([
              'apps',
              'betaGroups',
              'builds',
              'email',
              'firstName',
              'inviteType',
              'lastName',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
      }),
    )
    .output(BetaTestersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdPerfPowerMetrics: t.procedure
    .input(
      z.object({
        id: z.string(),
        'filter[deviceType]': z.array(z.string()).exactOptional(),
        'filter[metricType]': z
          .array(
            z.enum(['DISK', 'HANG', 'BATTERY', 'LAUNCH', 'MEMORY', 'ANIMATION', 'TERMINATION']),
          )
          .exactOptional(),
        'filter[platform]': z.array(z.literal('IOS')).exactOptional(),
      }),
    )
    .output(PerfPowerMetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdPreReleaseVersion: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[preReleaseVersions]': z
          .array(z.enum(['app', 'builds', 'platform', 'version']))
          .exactOptional(),
      }),
    )
    .output(PrereleaseVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdRelationshipsAppEncryptionDeclaration: t.procedure
    .input(z.object({ id: z.string() }))
    .output(BuildAppEncryptionDeclarationLinkageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BuildsIdRelationshipsAppEncryptionDeclaration: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.object({ id: z.string(), type: z.literal('appEncryptionDeclarations') }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BuildsIdRelationshipsBetaGroups: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('betaGroups') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BuildsIdRelationshipsBetaGroups: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('betaGroups') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdRelationshipsIndividualTesters: t.procedure
    .input(z.object({ id: z.string(), limit: z.int().max(200).exactOptional() }))
    .output(BuildIndividualTestersLinkagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BuildsIdRelationshipsIndividualTesters: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('betaTesters') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BuildsIdRelationshipsIndividualTesters: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('betaTesters') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BundleIdCapabilities: t.procedure
    .input(BundleIdCapabilityCreateRequestSchema)
    .output(BundleIdCapabilityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BundleIdCapabilitiesId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1BundleIdCapabilitiesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.object({
          attributes: z
            .object({
              capabilityType: CapabilityTypeSchema.exactOptional(),
              settings: z.array(CapabilitySettingSchema).exactOptional(),
            })
            .exactOptional(),
          id: z.string(),
          type: z.literal('bundleIdCapabilities'),
        }),
      }),
    )
    .output(BundleIdCapabilityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BundleIds: t.procedure
    .input(
      z.object({
        'filter[identifier]': z.array(z.string()).exactOptional(),
        'filter[name]': z.array(z.string()).exactOptional(),
        'filter[platform]': z.array(z.enum(['IOS', 'MAC_OS'])).exactOptional(),
        'filter[seedId]': z.array(z.string()).exactOptional(),
        'filter[id]': z.array(z.string()).exactOptional(),
        sort: z
          .array(
            z.enum([
              'id',
              '-id',
              'identifier',
              '-identifier',
              'name',
              '-name',
              'platform',
              '-platform',
              'seedId',
              '-seedId',
            ]),
          )
          .exactOptional(),
        'fields[bundleIds]': z
          .array(
            z.enum([
              'app',
              'bundleIdCapabilities',
              'identifier',
              'name',
              'platform',
              'profiles',
              'seedId',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
        include: z.array(z.enum(['app', 'bundleIdCapabilities', 'profiles'])).exactOptional(),
        'fields[bundleIdCapabilities]': z
          .array(z.enum(['bundleId', 'capabilityType', 'settings']))
          .exactOptional(),
        'fields[profiles]': z
          .array(
            z.enum([
              'bundleId',
              'certificates',
              'createdDate',
              'devices',
              'expirationDate',
              'name',
              'platform',
              'profileContent',
              'profileState',
              'profileType',
              'uuid',
            ]),
          )
          .exactOptional(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
        'limit[bundleIdCapabilities]': z.int().max(50).exactOptional(),
        'limit[profiles]': z.int().max(50).exactOptional(),
      }),
    )
    .output(BundleIdsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BundleIds: t.procedure
    .input(BundleIdCreateRequestSchema)
    .output(BundleIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BundleIdsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[bundleIds]': z
          .array(
            z.enum([
              'app',
              'bundleIdCapabilities',
              'identifier',
              'name',
              'platform',
              'profiles',
              'seedId',
            ]),
          )
          .exactOptional(),
        include: z.array(z.enum(['app', 'bundleIdCapabilities', 'profiles'])).exactOptional(),
        'fields[bundleIdCapabilities]': z
          .array(z.enum(['bundleId', 'capabilityType', 'settings']))
          .exactOptional(),
        'fields[profiles]': z
          .array(
            z.enum([
              'bundleId',
              'certificates',
              'createdDate',
              'devices',
              'expirationDate',
              'name',
              'platform',
              'profileContent',
              'profileState',
              'profileType',
              'uuid',
            ]),
          )
          .exactOptional(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
        'limit[bundleIdCapabilities]': z.int().max(50).exactOptional(),
        'limit[profiles]': z.int().max(50).exactOptional(),
      }),
    )
    .output(BundleIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BundleIdsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1BundleIdsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.object({
          attributes: z.object({ name: z.string().exactOptional() }).exactOptional(),
          id: z.string(),
          type: z.literal('bundleIds'),
        }),
      }),
    )
    .output(BundleIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BundleIdsIdApp: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(AppResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BundleIdsIdBundleIdCapabilities: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[bundleIdCapabilities]': z
          .array(z.enum(['bundleId', 'capabilityType', 'settings']))
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
      }),
    )
    .output(BundleIdCapabilitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BundleIdsIdProfiles: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[profiles]': z
          .array(
            z.enum([
              'bundleId',
              'certificates',
              'createdDate',
              'devices',
              'expirationDate',
              'name',
              'platform',
              'profileContent',
              'profileState',
              'profileType',
              'uuid',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
      }),
    )
    .output(ProfilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Certificates: t.procedure
    .input(
      z.object({
        'filter[certificateType]': z
          .array(
            z.enum([
              'IOS_DEVELOPMENT',
              'IOS_DISTRIBUTION',
              'MAC_APP_DISTRIBUTION',
              'MAC_INSTALLER_DISTRIBUTION',
              'MAC_APP_DEVELOPMENT',
              'DEVELOPER_ID_KEXT',
              'DEVELOPER_ID_APPLICATION',
              'DEVELOPMENT',
              'DISTRIBUTION',
            ]),
          )
          .exactOptional(),
        'filter[displayName]': z.array(z.string()).exactOptional(),
        'filter[serialNumber]': z.array(z.string()).exactOptional(),
        'filter[id]': z.array(z.string()).exactOptional(),
        sort: z
          .array(
            z.enum([
              'certificateType',
              '-certificateType',
              'displayName',
              '-displayName',
              'id',
              '-id',
              'serialNumber',
              '-serialNumber',
            ]),
          )
          .exactOptional(),
        'fields[certificates]': z
          .array(
            z.enum([
              'certificateContent',
              'certificateType',
              'csrContent',
              'displayName',
              'expirationDate',
              'name',
              'platform',
              'serialNumber',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
      }),
    )
    .output(CertificatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Certificates: t.procedure
    .input(CertificateCreateRequestSchema)
    .output(CertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CertificatesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[certificates]': z
          .array(
            z.enum([
              'certificateContent',
              'certificateType',
              'csrContent',
              'displayName',
              'expirationDate',
              'name',
              'platform',
              'serialNumber',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(CertificateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CertificatesId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Devices: t.procedure
    .input(
      z.object({
        'filter[name]': z.array(z.string()).exactOptional(),
        'filter[platform]': z.array(z.enum(['IOS', 'MAC_OS'])).exactOptional(),
        'filter[status]': z.array(z.enum(['ENABLED', 'DISABLED'])).exactOptional(),
        'filter[udid]': z.array(z.string()).exactOptional(),
        'filter[id]': z.array(z.string()).exactOptional(),
        sort: z
          .array(
            z.enum([
              'id',
              '-id',
              'name',
              '-name',
              'platform',
              '-platform',
              'status',
              '-status',
              'udid',
              '-udid',
            ]),
          )
          .exactOptional(),
        'fields[devices]': z
          .array(
            z.enum(['addedDate', 'deviceClass', 'model', 'name', 'platform', 'status', 'udid']),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
      }),
    )
    .output(DevicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Devices: t.procedure
    .input(DeviceCreateRequestSchema)
    .output(DeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DevicesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[devices]': z
          .array(
            z.enum(['addedDate', 'deviceClass', 'model', 'name', 'platform', 'status', 'udid']),
          )
          .exactOptional(),
      }),
    )
    .output(DeviceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DevicesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.object({
          attributes: z
            .object({
              name: z.string().exactOptional(),
              status: z.enum(['ENABLED', 'DISABLED']).exactOptional(),
            })
            .exactOptional(),
          id: z.string(),
          type: z.literal('devices'),
        }),
      }),
    )
    .output(DeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DiagnosticSignaturesIdLogs: t.procedure
    .input(z.object({ id: z.string(), limit: z.int().max(200).exactOptional() }))
    .output(DiagnosticLogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EndUserLicenseAgreements: t.procedure
    .input(EndUserLicenseAgreementCreateRequestSchema)
    .output(EndUserLicenseAgreementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EndUserLicenseAgreementsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[endUserLicenseAgreements]': z
          .array(z.enum(['agreementText', 'app', 'territories']))
          .exactOptional(),
        include: z.array(z.enum(['app', 'territories'])).exactOptional(),
        'fields[territories]': z.array(z.literal('currency')).exactOptional(),
        'limit[territories]': z.int().max(50).exactOptional(),
      }),
    )
    .output(EndUserLicenseAgreementResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1EndUserLicenseAgreementsId: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1EndUserLicenseAgreementsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.object({
          attributes: z.object({ agreementText: z.string().exactOptional() }).exactOptional(),
          id: z.string(),
          relationships: z
            .object({
              territories: z
                .object({
                  data: z
                    .array(z.object({ id: z.string(), type: z.literal('territories') }))
                    .exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          type: z.literal('endUserLicenseAgreements'),
        }),
      }),
    )
    .output(EndUserLicenseAgreementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EndUserLicenseAgreementsIdTerritories: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[territories]': z.array(z.literal('currency')).exactOptional(),
        limit: z.int().max(200).exactOptional(),
      }),
    )
    .output(TerritoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FinanceReports: t.procedure
    .input(
      z.object({
        'filter[regionCode]': z.array(z.string()),
        'filter[reportDate]': z.array(z.string()),
        'filter[reportType]': z.array(z.enum(['FINANCIAL', 'FINANCE_DETAIL'])),
        'filter[vendorNumber]': z.array(z.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GameCenterEnabledVersionsIdCompatibleVersions: t.procedure
    .input(
      z.object({
        id: z.string(),
        'filter[platform]': z.array(z.enum(['IOS', 'MAC_OS', 'TV_OS'])).exactOptional(),
        'filter[versionString]': z.array(z.string()).exactOptional(),
        'filter[app]': z.array(z.string()).exactOptional(),
        'filter[id]': z.array(z.string()).exactOptional(),
        sort: z.array(z.enum(['versionString', '-versionString'])).exactOptional(),
        'fields[gameCenterEnabledVersions]': z
          .array(z.enum(['app', 'compatibleVersions', 'iconAsset', 'platform', 'versionString']))
          .exactOptional(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
        include: z.array(z.enum(['app', 'compatibleVersions'])).exactOptional(),
      }),
    )
    .output(GameCenterEnabledVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions: t.procedure
    .input(z.object({ id: z.string(), limit: z.int().max(200).exactOptional() }))
    .output(GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('gameCenterEnabledVersions') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('gameCenterEnabledVersions') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('gameCenterEnabledVersions') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IdfaDeclarations: t.procedure
    .input(IdfaDeclarationCreateRequestSchema)
    .output(IdfaDeclarationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1IdfaDeclarationsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1IdfaDeclarationsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.object({
          attributes: z
            .object({
              attributesActionWithPreviousAd: z.boolean().exactOptional(),
              attributesAppInstallationToPreviousAd: z.boolean().exactOptional(),
              honorsLimitedAdTracking: z.boolean().exactOptional(),
              servesAds: z.boolean().exactOptional(),
            })
            .exactOptional(),
          id: z.string(),
          type: z.literal('idfaDeclarations'),
        }),
      }),
    )
    .output(IdfaDeclarationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InAppPurchasesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[inAppPurchases]': z
          .array(z.enum(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state']))
          .exactOptional(),
        include: z.array(z.literal('apps')).exactOptional(),
        'limit[apps]': z.int().max(50).exactOptional(),
      }),
    )
    .output(InAppPurchaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PreReleaseVersions: t.procedure
    .input(
      z.object({
        'filter[builds.expired]': z.array(z.string()).exactOptional(),
        'filter[builds.processingState]': z
          .array(z.enum(['PROCESSING', 'FAILED', 'INVALID', 'VALID']))
          .exactOptional(),
        'filter[platform]': z.array(z.enum(['IOS', 'MAC_OS', 'TV_OS'])).exactOptional(),
        'filter[version]': z.array(z.string()).exactOptional(),
        'filter[app]': z.array(z.string()).exactOptional(),
        'filter[builds]': z.array(z.string()).exactOptional(),
        sort: z.array(z.enum(['version', '-version'])).exactOptional(),
        'fields[preReleaseVersions]': z
          .array(z.enum(['app', 'builds', 'platform', 'version']))
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
        include: z.array(z.enum(['app', 'builds'])).exactOptional(),
        'fields[builds]': z
          .array(
            z.enum([
              'app',
              'appEncryptionDeclaration',
              'appStoreVersion',
              'betaAppReviewSubmission',
              'betaBuildLocalizations',
              'betaGroups',
              'buildBetaDetail',
              'diagnosticSignatures',
              'expirationDate',
              'expired',
              'iconAssetToken',
              'icons',
              'individualTesters',
              'minOsVersion',
              'perfPowerMetrics',
              'preReleaseVersion',
              'processingState',
              'uploadedDate',
              'usesNonExemptEncryption',
              'version',
            ]),
          )
          .exactOptional(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
        'limit[builds]': z.int().max(50).exactOptional(),
      }),
    )
    .output(PreReleaseVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PreReleaseVersionsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[preReleaseVersions]': z
          .array(z.enum(['app', 'builds', 'platform', 'version']))
          .exactOptional(),
        include: z.array(z.enum(['app', 'builds'])).exactOptional(),
        'fields[builds]': z
          .array(
            z.enum([
              'app',
              'appEncryptionDeclaration',
              'appStoreVersion',
              'betaAppReviewSubmission',
              'betaBuildLocalizations',
              'betaGroups',
              'buildBetaDetail',
              'diagnosticSignatures',
              'expirationDate',
              'expired',
              'iconAssetToken',
              'icons',
              'individualTesters',
              'minOsVersion',
              'perfPowerMetrics',
              'preReleaseVersion',
              'processingState',
              'uploadedDate',
              'usesNonExemptEncryption',
              'version',
            ]),
          )
          .exactOptional(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
        'limit[builds]': z.int().max(50).exactOptional(),
      }),
    )
    .output(PrereleaseVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PreReleaseVersionsIdApp: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(AppResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PreReleaseVersionsIdBuilds: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[builds]': z
          .array(
            z.enum([
              'app',
              'appEncryptionDeclaration',
              'appStoreVersion',
              'betaAppReviewSubmission',
              'betaBuildLocalizations',
              'betaGroups',
              'buildBetaDetail',
              'diagnosticSignatures',
              'expirationDate',
              'expired',
              'iconAssetToken',
              'icons',
              'individualTesters',
              'minOsVersion',
              'perfPowerMetrics',
              'preReleaseVersion',
              'processingState',
              'uploadedDate',
              'usesNonExemptEncryption',
              'version',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
      }),
    )
    .output(BuildsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Profiles: t.procedure
    .input(
      z.object({
        'filter[name]': z.array(z.string()).exactOptional(),
        'filter[profileState]': z.array(z.enum(['ACTIVE', 'INVALID'])).exactOptional(),
        'filter[profileType]': z
          .array(
            z.enum([
              'IOS_APP_DEVELOPMENT',
              'IOS_APP_STORE',
              'IOS_APP_ADHOC',
              'IOS_APP_INHOUSE',
              'MAC_APP_DEVELOPMENT',
              'MAC_APP_STORE',
              'MAC_APP_DIRECT',
              'TVOS_APP_DEVELOPMENT',
              'TVOS_APP_STORE',
              'TVOS_APP_ADHOC',
              'TVOS_APP_INHOUSE',
              'MAC_CATALYST_APP_DEVELOPMENT',
              'MAC_CATALYST_APP_STORE',
              'MAC_CATALYST_APP_DIRECT',
            ]),
          )
          .exactOptional(),
        'filter[id]': z.array(z.string()).exactOptional(),
        sort: z
          .array(
            z.enum([
              'id',
              '-id',
              'name',
              '-name',
              'profileState',
              '-profileState',
              'profileType',
              '-profileType',
            ]),
          )
          .exactOptional(),
        'fields[profiles]': z
          .array(
            z.enum([
              'bundleId',
              'certificates',
              'createdDate',
              'devices',
              'expirationDate',
              'name',
              'platform',
              'profileContent',
              'profileState',
              'profileType',
              'uuid',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
        include: z.array(z.enum(['bundleId', 'certificates', 'devices'])).exactOptional(),
        'fields[certificates]': z
          .array(
            z.enum([
              'certificateContent',
              'certificateType',
              'csrContent',
              'displayName',
              'expirationDate',
              'name',
              'platform',
              'serialNumber',
            ]),
          )
          .exactOptional(),
        'fields[devices]': z
          .array(
            z.enum(['addedDate', 'deviceClass', 'model', 'name', 'platform', 'status', 'udid']),
          )
          .exactOptional(),
        'fields[bundleIds]': z
          .array(
            z.enum([
              'app',
              'bundleIdCapabilities',
              'identifier',
              'name',
              'platform',
              'profiles',
              'seedId',
            ]),
          )
          .exactOptional(),
        'limit[certificates]': z.int().max(50).exactOptional(),
        'limit[devices]': z.int().max(50).exactOptional(),
      }),
    )
    .output(ProfilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Profiles: t.procedure
    .input(ProfileCreateRequestSchema)
    .output(ProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProfilesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[profiles]': z
          .array(
            z.enum([
              'bundleId',
              'certificates',
              'createdDate',
              'devices',
              'expirationDate',
              'name',
              'platform',
              'profileContent',
              'profileState',
              'profileType',
              'uuid',
            ]),
          )
          .exactOptional(),
        include: z.array(z.enum(['bundleId', 'certificates', 'devices'])).exactOptional(),
        'fields[certificates]': z
          .array(
            z.enum([
              'certificateContent',
              'certificateType',
              'csrContent',
              'displayName',
              'expirationDate',
              'name',
              'platform',
              'serialNumber',
            ]),
          )
          .exactOptional(),
        'fields[devices]': z
          .array(
            z.enum(['addedDate', 'deviceClass', 'model', 'name', 'platform', 'status', 'udid']),
          )
          .exactOptional(),
        'fields[bundleIds]': z
          .array(
            z.enum([
              'app',
              'bundleIdCapabilities',
              'identifier',
              'name',
              'platform',
              'profiles',
              'seedId',
            ]),
          )
          .exactOptional(),
        'limit[certificates]': z.int().max(50).exactOptional(),
        'limit[devices]': z.int().max(50).exactOptional(),
      }),
    )
    .output(ProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProfilesId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ProfilesIdBundleId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[bundleIds]': z
          .array(
            z.enum([
              'app',
              'bundleIdCapabilities',
              'identifier',
              'name',
              'platform',
              'profiles',
              'seedId',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(BundleIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProfilesIdCertificates: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[certificates]': z
          .array(
            z.enum([
              'certificateContent',
              'certificateType',
              'csrContent',
              'displayName',
              'expirationDate',
              'name',
              'platform',
              'serialNumber',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
      }),
    )
    .output(CertificatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProfilesIdDevices: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[devices]': z
          .array(
            z.enum(['addedDate', 'deviceClass', 'model', 'name', 'platform', 'status', 'udid']),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
      }),
    )
    .output(DevicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RoutingAppCoverages: t.procedure
    .input(RoutingAppCoverageCreateRequestSchema)
    .output(RoutingAppCoverageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RoutingAppCoveragesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[routingAppCoverages]': z
          .array(
            z.enum([
              'appStoreVersion',
              'assetDeliveryState',
              'fileName',
              'fileSize',
              'sourceFileChecksum',
              'uploadOperations',
              'uploaded',
            ]),
          )
          .exactOptional(),
        include: z.array(z.literal('appStoreVersion')).exactOptional(),
      }),
    )
    .output(RoutingAppCoverageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RoutingAppCoveragesId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1RoutingAppCoveragesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.object({
          attributes: z
            .object({
              sourceFileChecksum: z.string().exactOptional(),
              uploaded: z.boolean().exactOptional(),
            })
            .exactOptional(),
          id: z.string(),
          type: z.literal('routingAppCoverages'),
        }),
      }),
    )
    .output(RoutingAppCoverageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SalesReports: t.procedure
    .input(
      z.object({
        'filter[frequency]': z.array(z.enum(['DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY'])),
        'filter[reportDate]': z.array(z.string()).exactOptional(),
        'filter[reportSubType]': z.array(z.enum(['SUMMARY', 'DETAILED', 'OPT_IN'])),
        'filter[reportType]': z.array(
          z.enum([
            'SALES',
            'PRE_ORDER',
            'NEWSSTAND',
            'SUBSCRIPTION',
            'SUBSCRIPTION_EVENT',
            'SUBSCRIBER',
          ]),
        ),
        'filter[vendorNumber]': z.array(z.string()),
        'filter[version]': z.array(z.string()).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Territories: t.procedure
    .input(
      z.object({
        'fields[territories]': z.array(z.literal('currency')).exactOptional(),
        limit: z.int().max(200).exactOptional(),
      }),
    )
    .output(TerritoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UserInvitations: t.procedure
    .input(
      z.object({
        'filter[email]': z.array(z.string()).exactOptional(),
        'filter[roles]': z
          .array(
            z.enum([
              'ADMIN',
              'FINANCE',
              'TECHNICAL',
              'ACCOUNT_HOLDER',
              'READ_ONLY',
              'SALES',
              'MARKETING',
              'APP_MANAGER',
              'DEVELOPER',
              'ACCESS_TO_REPORTS',
              'CUSTOMER_SUPPORT',
              'CREATE_APPS',
              'CLOUD_MANAGED_DEVELOPER_ID',
              'CLOUD_MANAGED_APP_DISTRIBUTION',
            ]),
          )
          .exactOptional(),
        'filter[visibleApps]': z.array(z.string()).exactOptional(),
        sort: z.array(z.enum(['email', '-email', 'lastName', '-lastName'])).exactOptional(),
        'fields[userInvitations]': z
          .array(
            z.enum([
              'allAppsVisible',
              'email',
              'expirationDate',
              'firstName',
              'lastName',
              'provisioningAllowed',
              'roles',
              'visibleApps',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
        include: z.array(z.literal('visibleApps')).exactOptional(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
        'limit[visibleApps]': z.int().max(50).exactOptional(),
      }),
    )
    .output(UserInvitationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UserInvitations: t.procedure
    .input(UserInvitationCreateRequestSchema)
    .output(UserInvitationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UserInvitationsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[userInvitations]': z
          .array(
            z.enum([
              'allAppsVisible',
              'email',
              'expirationDate',
              'firstName',
              'lastName',
              'provisioningAllowed',
              'roles',
              'visibleApps',
            ]),
          )
          .exactOptional(),
        include: z.array(z.literal('visibleApps')).exactOptional(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
        'limit[visibleApps]': z.int().max(50).exactOptional(),
      }),
    )
    .output(UserInvitationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UserInvitationsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1UserInvitationsIdVisibleApps: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
      }),
    )
    .output(AppsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Users: t.procedure
    .input(
      z.object({
        'filter[roles]': z
          .array(
            z.enum([
              'ADMIN',
              'FINANCE',
              'TECHNICAL',
              'ACCOUNT_HOLDER',
              'READ_ONLY',
              'SALES',
              'MARKETING',
              'APP_MANAGER',
              'DEVELOPER',
              'ACCESS_TO_REPORTS',
              'CUSTOMER_SUPPORT',
              'CREATE_APPS',
              'CLOUD_MANAGED_DEVELOPER_ID',
              'CLOUD_MANAGED_APP_DISTRIBUTION',
            ]),
          )
          .exactOptional(),
        'filter[username]': z.array(z.string()).exactOptional(),
        'filter[visibleApps]': z.array(z.string()).exactOptional(),
        sort: z.array(z.enum(['lastName', '-lastName', 'username', '-username'])).exactOptional(),
        'fields[users]': z
          .array(
            z.enum([
              'allAppsVisible',
              'firstName',
              'lastName',
              'provisioningAllowed',
              'roles',
              'username',
              'visibleApps',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
        include: z.array(z.literal('visibleApps')).exactOptional(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
        'limit[visibleApps]': z.int().max(50).exactOptional(),
      }),
    )
    .output(UsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[users]': z
          .array(
            z.enum([
              'allAppsVisible',
              'firstName',
              'lastName',
              'provisioningAllowed',
              'roles',
              'username',
              'visibleApps',
            ]),
          )
          .exactOptional(),
        include: z.array(z.literal('visibleApps')).exactOptional(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
        'limit[visibleApps]': z.int().max(50).exactOptional(),
      }),
    )
    .output(UserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UsersId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1UsersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.object({
          attributes: z
            .object({
              allAppsVisible: z.boolean().exactOptional(),
              provisioningAllowed: z.boolean().exactOptional(),
              roles: z.array(UserRoleSchema).exactOptional(),
            })
            .exactOptional(),
          id: z.string(),
          relationships: z
            .object({
              visibleApps: z
                .object({
                  data: z
                    .array(z.object({ id: z.string(), type: z.literal('apps') }))
                    .exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          type: z.literal('users'),
        }),
      }),
    )
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersIdRelationshipsVisibleApps: t.procedure
    .input(z.object({ id: z.string(), limit: z.int().max(200).exactOptional() }))
    .output(UserVisibleAppsLinkagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersIdRelationshipsVisibleApps: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('apps') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UsersIdRelationshipsVisibleApps: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('apps') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1UsersIdRelationshipsVisibleApps: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('apps') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersIdVisibleApps: t.procedure
    .input(
      z.object({
        id: z.string(),
        'fields[apps]': z
          .array(
            z.enum([
              'appInfos',
              'appStoreVersions',
              'availableInNewTerritories',
              'availableTerritories',
              'betaAppLocalizations',
              'betaAppReviewDetail',
              'betaGroups',
              'betaLicenseAgreement',
              'betaTesters',
              'builds',
              'bundleId',
              'contentRightsDeclaration',
              'endUserLicenseAgreement',
              'gameCenterEnabledVersions',
              'inAppPurchases',
              'isOrEverWasMadeForKids',
              'name',
              'perfPowerMetrics',
              'preOrder',
              'preReleaseVersions',
              'prices',
              'primaryLocale',
              'sku',
            ]),
          )
          .exactOptional(),
        limit: z.int().max(200).exactOptional(),
      }),
    )
    .output(AppsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

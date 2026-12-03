import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  patchV1AgeRatingDeclarationsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/ageRatingDeclarations/{id}',
      tags: ['AgeRatingDeclarations'],
      successDescription: 'Single AgeRatingDeclaration',
    })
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
    .output(AgeRatingDeclarationResponseSchema),
  getV1AppCategories: oc
    .route({
      method: 'GET',
      path: '/v1/appCategories',
      tags: ['AppCategories'],
      successDescription: 'List of AppCategories',
    })
    .input(
      z.object({
        'filter[platforms]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['IOS', 'MAC_OS', 'TV_OS'])),
            ),
          )
          .exactOptional(),
        'exists[parent]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'fields[appCategories]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['parent', 'platforms', 'subcategories'])),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['parent', 'subcategories'])),
            ),
          )
          .exactOptional(),
        'limit[subcategories]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
      }),
    )
    .output(AppCategoriesResponseSchema),
  getV1AppCategoriesId: oc
    .route({
      method: 'GET',
      path: '/v1/appCategories/{id}',
      tags: ['AppCategories'],
      successDescription: 'Single AppCategory',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[appCategories]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['parent', 'platforms', 'subcategories'])),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['parent', 'subcategories'])),
            ),
          )
          .exactOptional(),
        'limit[subcategories]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
      }),
    )
    .output(AppCategoryResponseSchema),
  getV1AppCategoriesIdParent: oc
    .route({
      method: 'GET',
      path: '/v1/appCategories/{id}/parent',
      tags: ['AppCategories'],
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[appCategories]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['parent', 'platforms', 'subcategories'])),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppCategoryResponseSchema),
  getV1AppCategoriesIdSubcategories: oc
    .route({
      method: 'GET',
      path: '/v1/appCategories/{id}/subcategories',
      tags: ['AppCategories'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[appCategories]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['parent', 'platforms', 'subcategories'])),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(AppCategoriesResponseSchema),
  getV1AppEncryptionDeclarations: oc
    .route({
      method: 'GET',
      path: '/v1/appEncryptionDeclarations',
      tags: ['AppEncryptionDeclarations'],
      successDescription: 'List of AppEncryptionDeclarations',
    })
    .input(
      z.object({
        'filter[platform]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['IOS', 'MAC_OS', 'TV_OS'])),
            ),
          )
          .exactOptional(),
        'filter[app]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[builds]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'fields[appEncryptionDeclarations]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('app')),
            ),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppEncryptionDeclarationsResponseSchema),
  getV1AppEncryptionDeclarationsId: oc
    .route({
      method: 'GET',
      path: '/v1/appEncryptionDeclarations/{id}',
      tags: ['AppEncryptionDeclarations'],
      successDescription: 'Single AppEncryptionDeclaration',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[appEncryptionDeclarations]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('app')),
            ),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppEncryptionDeclarationResponseSchema),
  getV1AppEncryptionDeclarationsIdApp: oc
    .route({
      method: 'GET',
      path: '/v1/appEncryptionDeclarations/{id}/app',
      tags: ['AppEncryptionDeclarations'],
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppResponseSchema),
  postV1AppEncryptionDeclarationsIdRelationshipsBuilds: oc
    .route({
      method: 'POST',
      path: '/v1/appEncryptionDeclarations/{id}/relationships/builds',
      tags: ['AppEncryptionDeclarations'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('builds') })),
      }),
    ),
  postV1AppInfoLocalizations: oc
    .route({
      method: 'POST',
      path: '/v1/appInfoLocalizations',
      tags: ['AppInfoLocalizations'],
      successStatus: 201,
      successDescription: 'Single AppInfoLocalization',
    })
    .input(AppInfoLocalizationCreateRequestSchema)
    .output(AppInfoLocalizationResponseSchema),
  getV1AppInfoLocalizationsId: oc
    .route({
      method: 'GET',
      path: '/v1/appInfoLocalizations/{id}',
      tags: ['AppInfoLocalizations'],
      successDescription: 'Single AppInfoLocalization',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[appInfoLocalizations]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'appInfo',
                  'locale',
                  'name',
                  'privacyPolicyText',
                  'privacyPolicyUrl',
                  'subtitle',
                ]),
              ),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('appInfo')),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppInfoLocalizationResponseSchema),
  deleteV1AppInfoLocalizationsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/appInfoLocalizations/{id}',
      tags: ['AppInfoLocalizations'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(z.object({ id: z.string() })),
  patchV1AppInfoLocalizationsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/appInfoLocalizations/{id}',
      tags: ['AppInfoLocalizations'],
      successDescription: 'Single AppInfoLocalization',
    })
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
    .output(AppInfoLocalizationResponseSchema),
  getV1AppInfosId: oc
    .route({
      method: 'GET',
      path: '/v1/appInfos/{id}',
      tags: ['AppInfos'],
      successDescription: 'Single AppInfo',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[appInfos]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[ageRatingDeclarations]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[appCategories]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['parent', 'platforms', 'subcategories'])),
            ),
          )
          .exactOptional(),
        'fields[appInfoLocalizations]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'appInfo',
                  'locale',
                  'name',
                  'privacyPolicyText',
                  'privacyPolicyUrl',
                  'subtitle',
                ]),
              ),
            ),
          )
          .exactOptional(),
        'limit[appInfoLocalizations]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
      }),
    )
    .output(AppInfoResponseSchema),
  patchV1AppInfosId: oc
    .route({
      method: 'PATCH',
      path: '/v1/appInfos/{id}',
      tags: ['AppInfos'],
      successDescription: 'Single AppInfo',
    })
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
    .output(AppInfoResponseSchema),
  getV1AppInfosIdAgeRatingDeclaration: oc
    .route({
      method: 'GET',
      path: '/v1/appInfos/{id}/ageRatingDeclaration',
      tags: ['AppInfos'],
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[ageRatingDeclarations]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AgeRatingDeclarationResponseSchema),
  getV1AppInfosIdAppInfoLocalizations: oc
    .route({
      method: 'GET',
      path: '/v1/appInfos/{id}/appInfoLocalizations',
      tags: ['AppInfos'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'filter[locale]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'fields[appInfos]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[appInfoLocalizations]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'appInfo',
                  'locale',
                  'name',
                  'privacyPolicyText',
                  'privacyPolicyUrl',
                  'subtitle',
                ]),
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('appInfo')),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppInfoLocalizationsResponseSchema),
  getV1AppInfosIdPrimaryCategory: oc
    .route({
      method: 'GET',
      path: '/v1/appInfos/{id}/primaryCategory',
      tags: ['AppInfos'],
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[appCategories]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['parent', 'platforms', 'subcategories'])),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppCategoryResponseSchema),
  getV1AppInfosIdPrimarySubcategoryOne: oc
    .route({
      method: 'GET',
      path: '/v1/appInfos/{id}/primarySubcategoryOne',
      tags: ['AppInfos'],
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[appCategories]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['parent', 'platforms', 'subcategories'])),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppCategoryResponseSchema),
  getV1AppInfosIdPrimarySubcategoryTwo: oc
    .route({
      method: 'GET',
      path: '/v1/appInfos/{id}/primarySubcategoryTwo',
      tags: ['AppInfos'],
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[appCategories]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['parent', 'platforms', 'subcategories'])),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppCategoryResponseSchema),
  getV1AppInfosIdSecondaryCategory: oc
    .route({
      method: 'GET',
      path: '/v1/appInfos/{id}/secondaryCategory',
      tags: ['AppInfos'],
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[appCategories]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['parent', 'platforms', 'subcategories'])),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppCategoryResponseSchema),
  getV1AppInfosIdSecondarySubcategoryOne: oc
    .route({
      method: 'GET',
      path: '/v1/appInfos/{id}/secondarySubcategoryOne',
      tags: ['AppInfos'],
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[appCategories]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['parent', 'platforms', 'subcategories'])),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppCategoryResponseSchema),
  getV1AppInfosIdSecondarySubcategoryTwo: oc
    .route({
      method: 'GET',
      path: '/v1/appInfos/{id}/secondarySubcategoryTwo',
      tags: ['AppInfos'],
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[appCategories]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['parent', 'platforms', 'subcategories'])),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppCategoryResponseSchema),
  postV1AppPreOrders: oc
    .route({
      method: 'POST',
      path: '/v1/appPreOrders',
      tags: ['AppPreOrders'],
      successStatus: 201,
      successDescription: 'Single AppPreOrder',
    })
    .input(AppPreOrderCreateRequestSchema)
    .output(AppPreOrderResponseSchema),
  getV1AppPreOrdersId: oc
    .route({
      method: 'GET',
      path: '/v1/appPreOrders/{id}',
      tags: ['AppPreOrders'],
      successDescription: 'Single AppPreOrder',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[appPreOrders]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('app')),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppPreOrderResponseSchema),
  deleteV1AppPreOrdersId: oc
    .route({
      method: 'DELETE',
      path: '/v1/appPreOrders/{id}',
      tags: ['AppPreOrders'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(z.object({ id: z.string() })),
  patchV1AppPreOrdersId: oc
    .route({
      method: 'PATCH',
      path: '/v1/appPreOrders/{id}',
      tags: ['AppPreOrders'],
      successDescription: 'Single AppPreOrder',
    })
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
    .output(AppPreOrderResponseSchema),
  postV1AppPreviewSets: oc
    .route({
      method: 'POST',
      path: '/v1/appPreviewSets',
      tags: ['AppPreviewSets'],
      successStatus: 201,
      successDescription: 'Single AppPreviewSet',
    })
    .input(AppPreviewSetCreateRequestSchema)
    .output(AppPreviewSetResponseSchema),
  getV1AppPreviewSetsId: oc
    .route({
      method: 'GET',
      path: '/v1/appPreviewSets/{id}',
      tags: ['AppPreviewSets'],
      successDescription: 'Single AppPreviewSet',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[appPreviewSets]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['appPreviews', 'appStoreVersionLocalization', 'previewType'])),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['appPreviews', 'appStoreVersionLocalization'])),
            ),
          )
          .exactOptional(),
        'fields[appPreviews]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'limit[appPreviews]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
      }),
    )
    .output(AppPreviewSetResponseSchema),
  deleteV1AppPreviewSetsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/appPreviewSets/{id}',
      tags: ['AppPreviewSets'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(z.object({ id: z.string() })),
  getV1AppPreviewSetsIdAppPreviews: oc
    .route({
      method: 'GET',
      path: '/v1/appPreviewSets/{id}/appPreviews',
      tags: ['AppPreviewSets'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[appPreviews]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[appPreviewSets]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['appPreviews', 'appStoreVersionLocalization', 'previewType'])),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('appPreviewSet')),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppPreviewsResponseSchema),
  getV1AppPreviewSetsIdRelationshipsAppPreviews: oc
    .route({
      method: 'GET',
      path: '/v1/appPreviewSets/{id}/relationships/appPreviews',
      tags: ['AppPreviewSets'],
      successDescription: 'List of related linkages',
    })
    .input(
      z.object({
        id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(AppPreviewSetAppPreviewsLinkagesResponseSchema),
  patchV1AppPreviewSetsIdRelationshipsAppPreviews: oc
    .route({
      method: 'PATCH',
      path: '/v1/appPreviewSets/{id}/relationships/appPreviews',
      tags: ['AppPreviewSets'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('appPreviews') })),
      }),
    ),
  postV1AppPreviews: oc
    .route({
      method: 'POST',
      path: '/v1/appPreviews',
      tags: ['AppPreviews'],
      successStatus: 201,
      successDescription: 'Single AppPreview',
    })
    .input(AppPreviewCreateRequestSchema)
    .output(AppPreviewResponseSchema),
  getV1AppPreviewsId: oc
    .route({
      method: 'GET',
      path: '/v1/appPreviews/{id}',
      tags: ['AppPreviews'],
      successDescription: 'Single AppPreview',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[appPreviews]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('appPreviewSet')),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppPreviewResponseSchema),
  deleteV1AppPreviewsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/appPreviews/{id}',
      tags: ['AppPreviews'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(z.object({ id: z.string() })),
  patchV1AppPreviewsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/appPreviews/{id}',
      tags: ['AppPreviews'],
      successDescription: 'Single AppPreview',
    })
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
    .output(AppPreviewResponseSchema),
  getV1AppPricePoints: oc
    .route({
      method: 'GET',
      path: '/v1/appPricePoints',
      tags: ['AppPricePoints'],
      successDescription: 'List of AppPricePoints',
    })
    .input(
      z.object({
        'filter[priceTier]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[territory]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'fields[appPricePoints]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['priceTier', 'territory'])),
            ),
          )
          .exactOptional(),
        'fields[territories]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('currency')),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppPricePointsResponseSchema),
  getV1AppPricePointsId: oc
    .route({
      method: 'GET',
      path: '/v1/appPricePoints/{id}',
      tags: ['AppPricePoints'],
      successDescription: 'Single AppPricePoint',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[appPricePoints]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['priceTier', 'territory'])),
            ),
          )
          .exactOptional(),
        'fields[territories]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('currency')),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppPricePointResponseSchema),
  getV1AppPricePointsIdTerritory: oc
    .route({
      method: 'GET',
      path: '/v1/appPricePoints/{id}/territory',
      tags: ['AppPricePoints'],
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[territories]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('currency')),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(TerritoryResponseSchema),
  getV1AppPriceTiers: oc
    .route({
      method: 'GET',
      path: '/v1/appPriceTiers',
      tags: ['AppPriceTiers'],
      successDescription: 'List of AppPriceTiers',
    })
    .input(
      z.object({
        'filter[id]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'fields[appPriceTiers]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('pricePoints')),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('pricePoints')),
            ),
          )
          .exactOptional(),
        'fields[appPricePoints]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
            ),
          )
          .exactOptional(),
        'limit[pricePoints]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
      }),
    )
    .output(AppPriceTiersResponseSchema),
  getV1AppPriceTiersId: oc
    .route({
      method: 'GET',
      path: '/v1/appPriceTiers/{id}',
      tags: ['AppPriceTiers'],
      successDescription: 'Single AppPriceTier',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[appPriceTiers]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('pricePoints')),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('pricePoints')),
            ),
          )
          .exactOptional(),
        'fields[appPricePoints]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
            ),
          )
          .exactOptional(),
        'limit[pricePoints]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
      }),
    )
    .output(AppPriceTierResponseSchema),
  getV1AppPriceTiersIdPricePoints: oc
    .route({
      method: 'GET',
      path: '/v1/appPriceTiers/{id}/pricePoints',
      tags: ['AppPriceTiers'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[appPricePoints]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(AppPricePointsResponseSchema),
  getV1AppPricesId: oc
    .route({
      method: 'GET',
      path: '/v1/appPrices/{id}',
      tags: ['AppPrices'],
      successDescription: 'Single AppPrice',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[appPrices]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['app', 'priceTier'])),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['app', 'priceTier'])),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppPriceResponseSchema),
  postV1AppScreenshotSets: oc
    .route({
      method: 'POST',
      path: '/v1/appScreenshotSets',
      tags: ['AppScreenshotSets'],
      successStatus: 201,
      successDescription: 'Single AppScreenshotSet',
    })
    .input(AppScreenshotSetCreateRequestSchema)
    .output(AppScreenshotSetResponseSchema),
  getV1AppScreenshotSetsId: oc
    .route({
      method: 'GET',
      path: '/v1/appScreenshotSets/{id}',
      tags: ['AppScreenshotSets'],
      successDescription: 'Single AppScreenshotSet',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[appScreenshotSets]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum(['appScreenshots', 'appStoreVersionLocalization', 'screenshotDisplayType']),
              ),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['appScreenshots', 'appStoreVersionLocalization'])),
            ),
          )
          .exactOptional(),
        'fields[appScreenshots]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'limit[appScreenshots]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
      }),
    )
    .output(AppScreenshotSetResponseSchema),
  deleteV1AppScreenshotSetsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/appScreenshotSets/{id}',
      tags: ['AppScreenshotSets'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(z.object({ id: z.string() })),
  getV1AppScreenshotSetsIdAppScreenshots: oc
    .route({
      method: 'GET',
      path: '/v1/appScreenshotSets/{id}/appScreenshots',
      tags: ['AppScreenshotSets'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[appScreenshotSets]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum(['appScreenshots', 'appStoreVersionLocalization', 'screenshotDisplayType']),
              ),
            ),
          )
          .exactOptional(),
        'fields[appScreenshots]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('appScreenshotSet')),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppScreenshotsResponseSchema),
  getV1AppScreenshotSetsIdRelationshipsAppScreenshots: oc
    .route({
      method: 'GET',
      path: '/v1/appScreenshotSets/{id}/relationships/appScreenshots',
      tags: ['AppScreenshotSets'],
      successDescription: 'List of related linkages',
    })
    .input(
      z.object({
        id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(AppScreenshotSetAppScreenshotsLinkagesResponseSchema),
  patchV1AppScreenshotSetsIdRelationshipsAppScreenshots: oc
    .route({
      method: 'PATCH',
      path: '/v1/appScreenshotSets/{id}/relationships/appScreenshots',
      tags: ['AppScreenshotSets'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('appScreenshots') })),
      }),
    ),
  postV1AppScreenshots: oc
    .route({
      method: 'POST',
      path: '/v1/appScreenshots',
      tags: ['AppScreenshots'],
      successStatus: 201,
      successDescription: 'Single AppScreenshot',
    })
    .input(AppScreenshotCreateRequestSchema)
    .output(AppScreenshotResponseSchema),
  getV1AppScreenshotsId: oc
    .route({
      method: 'GET',
      path: '/v1/appScreenshots/{id}',
      tags: ['AppScreenshots'],
      successDescription: 'Single AppScreenshot',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[appScreenshots]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('appScreenshotSet')),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppScreenshotResponseSchema),
  deleteV1AppScreenshotsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/appScreenshots/{id}',
      tags: ['AppScreenshots'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(z.object({ id: z.string() })),
  patchV1AppScreenshotsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/appScreenshots/{id}',
      tags: ['AppScreenshots'],
      successDescription: 'Single AppScreenshot',
    })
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
    .output(AppScreenshotResponseSchema),
  postV1AppStoreReviewAttachments: oc
    .route({
      method: 'POST',
      path: '/v1/appStoreReviewAttachments',
      tags: ['AppStoreReviewAttachments'],
      successStatus: 201,
      successDescription: 'Single AppStoreReviewAttachment',
    })
    .input(AppStoreReviewAttachmentCreateRequestSchema)
    .output(AppStoreReviewAttachmentResponseSchema),
  getV1AppStoreReviewAttachmentsId: oc
    .route({
      method: 'GET',
      path: '/v1/appStoreReviewAttachments/{id}',
      tags: ['AppStoreReviewAttachments'],
      successDescription: 'Single AppStoreReviewAttachment',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[appStoreReviewAttachments]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'appStoreReviewDetail',
                  'assetDeliveryState',
                  'fileName',
                  'fileSize',
                  'sourceFileChecksum',
                  'uploadOperations',
                  'uploaded',
                ]),
              ),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('appStoreReviewDetail')),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppStoreReviewAttachmentResponseSchema),
  deleteV1AppStoreReviewAttachmentsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/appStoreReviewAttachments/{id}',
      tags: ['AppStoreReviewAttachments'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(z.object({ id: z.string() })),
  patchV1AppStoreReviewAttachmentsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/appStoreReviewAttachments/{id}',
      tags: ['AppStoreReviewAttachments'],
      successDescription: 'Single AppStoreReviewAttachment',
    })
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
    .output(AppStoreReviewAttachmentResponseSchema),
  postV1AppStoreReviewDetails: oc
    .route({
      method: 'POST',
      path: '/v1/appStoreReviewDetails',
      tags: ['AppStoreReviewDetails'],
      successStatus: 201,
      successDescription: 'Single AppStoreReviewDetail',
    })
    .input(AppStoreReviewDetailCreateRequestSchema)
    .output(AppStoreReviewDetailResponseSchema),
  getV1AppStoreReviewDetailsId: oc
    .route({
      method: 'GET',
      path: '/v1/appStoreReviewDetails/{id}',
      tags: ['AppStoreReviewDetails'],
      successDescription: 'Single AppStoreReviewDetail',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[appStoreReviewDetails]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['appStoreReviewAttachments', 'appStoreVersion'])),
            ),
          )
          .exactOptional(),
        'fields[appStoreReviewAttachments]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'appStoreReviewDetail',
                  'assetDeliveryState',
                  'fileName',
                  'fileSize',
                  'sourceFileChecksum',
                  'uploadOperations',
                  'uploaded',
                ]),
              ),
            ),
          )
          .exactOptional(),
        'limit[appStoreReviewAttachments]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
      }),
    )
    .output(AppStoreReviewDetailResponseSchema),
  patchV1AppStoreReviewDetailsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/appStoreReviewDetails/{id}',
      tags: ['AppStoreReviewDetails'],
      successDescription: 'Single AppStoreReviewDetail',
    })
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
    .output(AppStoreReviewDetailResponseSchema),
  getV1AppStoreReviewDetailsIdAppStoreReviewAttachments: oc
    .route({
      method: 'GET',
      path: '/v1/appStoreReviewDetails/{id}/appStoreReviewAttachments',
      tags: ['AppStoreReviewDetails'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[appStoreReviewDetails]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[appStoreReviewAttachments]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'appStoreReviewDetail',
                  'assetDeliveryState',
                  'fileName',
                  'fileSize',
                  'sourceFileChecksum',
                  'uploadOperations',
                  'uploaded',
                ]),
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('appStoreReviewDetail')),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppStoreReviewAttachmentsResponseSchema),
  postV1AppStoreVersionLocalizations: oc
    .route({
      method: 'POST',
      path: '/v1/appStoreVersionLocalizations',
      tags: ['AppStoreVersionLocalizations'],
      successStatus: 201,
      successDescription: 'Single AppStoreVersionLocalization',
    })
    .input(AppStoreVersionLocalizationCreateRequestSchema)
    .output(AppStoreVersionLocalizationResponseSchema),
  getV1AppStoreVersionLocalizationsId: oc
    .route({
      method: 'GET',
      path: '/v1/appStoreVersionLocalizations/{id}',
      tags: ['AppStoreVersionLocalizations'],
      successDescription: 'Single AppStoreVersionLocalization',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[appStoreVersionLocalizations]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['appPreviewSets', 'appScreenshotSets', 'appStoreVersion'])),
            ),
          )
          .exactOptional(),
        'fields[appScreenshotSets]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum(['appScreenshots', 'appStoreVersionLocalization', 'screenshotDisplayType']),
              ),
            ),
          )
          .exactOptional(),
        'fields[appPreviewSets]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['appPreviews', 'appStoreVersionLocalization', 'previewType'])),
            ),
          )
          .exactOptional(),
        'limit[appPreviewSets]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[appScreenshotSets]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
      }),
    )
    .output(AppStoreVersionLocalizationResponseSchema),
  deleteV1AppStoreVersionLocalizationsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/appStoreVersionLocalizations/{id}',
      tags: ['AppStoreVersionLocalizations'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(z.object({ id: z.string() })),
  patchV1AppStoreVersionLocalizationsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/appStoreVersionLocalizations/{id}',
      tags: ['AppStoreVersionLocalizations'],
      successDescription: 'Single AppStoreVersionLocalization',
    })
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
    .output(AppStoreVersionLocalizationResponseSchema),
  getV1AppStoreVersionLocalizationsIdAppPreviewSets: oc
    .route({
      method: 'GET',
      path: '/v1/appStoreVersionLocalizations/{id}/appPreviewSets',
      tags: ['AppStoreVersionLocalizations'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'filter[previewType]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[appStoreVersionLocalizations]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[appPreviews]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[appPreviewSets]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['appPreviews', 'appStoreVersionLocalization', 'previewType'])),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['appPreviews', 'appStoreVersionLocalization'])),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppPreviewSetsResponseSchema),
  getV1AppStoreVersionLocalizationsIdAppScreenshotSets: oc
    .route({
      method: 'GET',
      path: '/v1/appStoreVersionLocalizations/{id}/appScreenshotSets',
      tags: ['AppStoreVersionLocalizations'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'filter[screenshotDisplayType]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[appStoreVersionLocalizations]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[appScreenshotSets]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum(['appScreenshots', 'appStoreVersionLocalization', 'screenshotDisplayType']),
              ),
            ),
          )
          .exactOptional(),
        'fields[appScreenshots]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['appScreenshots', 'appStoreVersionLocalization'])),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppScreenshotSetsResponseSchema),
  postV1AppStoreVersionPhasedReleases: oc
    .route({
      method: 'POST',
      path: '/v1/appStoreVersionPhasedReleases',
      tags: ['AppStoreVersionPhasedReleases'],
      successStatus: 201,
      successDescription: 'Single AppStoreVersionPhasedRelease',
    })
    .input(AppStoreVersionPhasedReleaseCreateRequestSchema)
    .output(AppStoreVersionPhasedReleaseResponseSchema),
  deleteV1AppStoreVersionPhasedReleasesId: oc
    .route({
      method: 'DELETE',
      path: '/v1/appStoreVersionPhasedReleases/{id}',
      tags: ['AppStoreVersionPhasedReleases'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(z.object({ id: z.string() })),
  patchV1AppStoreVersionPhasedReleasesId: oc
    .route({
      method: 'PATCH',
      path: '/v1/appStoreVersionPhasedReleases/{id}',
      tags: ['AppStoreVersionPhasedReleases'],
      successDescription: 'Single AppStoreVersionPhasedRelease',
    })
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
    .output(AppStoreVersionPhasedReleaseResponseSchema),
  postV1AppStoreVersionSubmissions: oc
    .route({
      method: 'POST',
      path: '/v1/appStoreVersionSubmissions',
      tags: ['AppStoreVersionSubmissions'],
      successStatus: 201,
      successDescription: 'Single AppStoreVersionSubmission',
    })
    .input(AppStoreVersionSubmissionCreateRequestSchema)
    .output(AppStoreVersionSubmissionResponseSchema),
  deleteV1AppStoreVersionSubmissionsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/appStoreVersionSubmissions/{id}',
      tags: ['AppStoreVersionSubmissions'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(z.object({ id: z.string() })),
  postV1AppStoreVersions: oc
    .route({
      method: 'POST',
      path: '/v1/appStoreVersions',
      tags: ['AppStoreVersions'],
      successStatus: 201,
      successDescription: 'Single AppStoreVersion',
    })
    .input(AppStoreVersionCreateRequestSchema)
    .output(AppStoreVersionResponseSchema),
  getV1AppStoreVersionsId: oc
    .route({
      method: 'GET',
      path: '/v1/appStoreVersions/{id}',
      tags: ['AppStoreVersions'],
      successDescription: 'Single AppStoreVersion',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[appStoreVersions]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[appStoreVersionLocalizations]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[idfaDeclarations]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'appStoreVersion',
                  'attributesActionWithPreviousAd',
                  'attributesAppInstallationToPreviousAd',
                  'honorsLimitedAdTracking',
                  'servesAds',
                ]),
              ),
            ),
          )
          .exactOptional(),
        'fields[routingAppCoverages]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'appStoreVersion',
                  'assetDeliveryState',
                  'fileName',
                  'fileSize',
                  'sourceFileChecksum',
                  'uploadOperations',
                  'uploaded',
                ]),
              ),
            ),
          )
          .exactOptional(),
        'fields[appStoreVersionPhasedReleases]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'appStoreVersion',
                  'currentDayNumber',
                  'phasedReleaseState',
                  'startDate',
                  'totalPauseDuration',
                ]),
              ),
            ),
          )
          .exactOptional(),
        'fields[ageRatingDeclarations]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[appStoreReviewDetails]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[builds]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[appStoreVersionSubmissions]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('appStoreVersion')),
            ),
          )
          .exactOptional(),
        'limit[appStoreVersionLocalizations]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
      }),
    )
    .output(AppStoreVersionResponseSchema),
  deleteV1AppStoreVersionsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/appStoreVersions/{id}',
      tags: ['AppStoreVersions'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(z.object({ id: z.string() })),
  patchV1AppStoreVersionsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/appStoreVersions/{id}',
      tags: ['AppStoreVersions'],
      successDescription: 'Single AppStoreVersion',
    })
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
    .output(AppStoreVersionResponseSchema),
  getV1AppStoreVersionsIdAgeRatingDeclaration: oc
    .route({
      method: 'GET',
      path: '/v1/appStoreVersions/{id}/ageRatingDeclaration',
      tags: ['AppStoreVersions'],
      deprecated: true,
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[ageRatingDeclarations]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AgeRatingDeclarationResponseSchema),
  getV1AppStoreVersionsIdAppStoreReviewDetail: oc
    .route({
      method: 'GET',
      path: '/v1/appStoreVersions/{id}/appStoreReviewDetail',
      tags: ['AppStoreVersions'],
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[appStoreReviewDetails]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[appStoreVersions]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[appStoreReviewAttachments]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'appStoreReviewDetail',
                  'assetDeliveryState',
                  'fileName',
                  'fileSize',
                  'sourceFileChecksum',
                  'uploadOperations',
                  'uploaded',
                ]),
              ),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['appStoreReviewAttachments', 'appStoreVersion'])),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppStoreReviewDetailResponseSchema),
  getV1AppStoreVersionsIdAppStoreVersionLocalizations: oc
    .route({
      method: 'GET',
      path: '/v1/appStoreVersions/{id}/appStoreVersionLocalizations',
      tags: ['AppStoreVersions'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[appStoreVersionLocalizations]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(AppStoreVersionLocalizationsResponseSchema),
  getV1AppStoreVersionsIdAppStoreVersionPhasedRelease: oc
    .route({
      method: 'GET',
      path: '/v1/appStoreVersions/{id}/appStoreVersionPhasedRelease',
      tags: ['AppStoreVersions'],
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[appStoreVersionPhasedReleases]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'appStoreVersion',
                  'currentDayNumber',
                  'phasedReleaseState',
                  'startDate',
                  'totalPauseDuration',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppStoreVersionPhasedReleaseResponseSchema),
  getV1AppStoreVersionsIdAppStoreVersionSubmission: oc
    .route({
      method: 'GET',
      path: '/v1/appStoreVersions/{id}/appStoreVersionSubmission',
      tags: ['AppStoreVersions'],
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[appStoreVersions]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[appStoreVersionSubmissions]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('appStoreVersion')),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('appStoreVersion')),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppStoreVersionSubmissionResponseSchema),
  getV1AppStoreVersionsIdBuild: oc
    .route({
      method: 'GET',
      path: '/v1/appStoreVersions/{id}/build',
      tags: ['AppStoreVersions'],
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[builds]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(BuildResponseSchema),
  getV1AppStoreVersionsIdIdfaDeclaration: oc
    .route({
      method: 'GET',
      path: '/v1/appStoreVersions/{id}/idfaDeclaration',
      tags: ['AppStoreVersions'],
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[idfaDeclarations]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'appStoreVersion',
                  'attributesActionWithPreviousAd',
                  'attributesAppInstallationToPreviousAd',
                  'honorsLimitedAdTracking',
                  'servesAds',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(IdfaDeclarationResponseSchema),
  getV1AppStoreVersionsIdRelationshipsBuild: oc
    .route({
      method: 'GET',
      path: '/v1/appStoreVersions/{id}/relationships/build',
      tags: ['AppStoreVersions'],
      successDescription: 'Related linkage',
    })
    .input(z.object({ id: z.string() }))
    .output(AppStoreVersionBuildLinkageResponseSchema),
  patchV1AppStoreVersionsIdRelationshipsBuild: oc
    .route({
      method: 'PATCH',
      path: '/v1/appStoreVersions/{id}/relationships/build',
      tags: ['AppStoreVersions'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(
      z.object({ id: z.string(), data: z.object({ id: z.string(), type: z.literal('builds') }) }),
    ),
  getV1AppStoreVersionsIdRoutingAppCoverage: oc
    .route({
      method: 'GET',
      path: '/v1/appStoreVersions/{id}/routingAppCoverage',
      tags: ['AppStoreVersions'],
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[routingAppCoverages]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'appStoreVersion',
                  'assetDeliveryState',
                  'fileName',
                  'fileSize',
                  'sourceFileChecksum',
                  'uploadOperations',
                  'uploaded',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(RoutingAppCoverageResponseSchema),
  getV1Apps: oc
    .route({ method: 'GET', path: '/v1/apps', tags: ['Apps'], successDescription: 'List of Apps' })
    .input(
      z.object({
        'filter[appStoreVersions.appStoreState]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'filter[appStoreVersions.platform]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['IOS', 'MAC_OS', 'TV_OS'])),
            ),
          )
          .exactOptional(),
        'filter[bundleId]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[name]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[sku]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[appStoreVersions]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[id]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'exists[gameCenterEnabledVersions]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['bundleId', '-bundleId', 'name', '-name', 'sku', '-sku'])),
            ),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[betaGroups]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[perfPowerMetrics]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['deviceType', 'metricType', 'platform'])),
            ),
          )
          .exactOptional(),
        'fields[appInfos]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[appPreOrders]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
            ),
          )
          .exactOptional(),
        'fields[preReleaseVersions]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['app', 'builds', 'platform', 'version'])),
            ),
          )
          .exactOptional(),
        'fields[appPrices]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['app', 'priceTier'])),
            ),
          )
          .exactOptional(),
        'fields[inAppPurchases]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state'])),
            ),
          )
          .exactOptional(),
        'fields[betaAppReviewDetails]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[territories]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('currency')),
            ),
          )
          .exactOptional(),
        'fields[gameCenterEnabledVersions]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum(['app', 'compatibleVersions', 'iconAsset', 'platform', 'versionString']),
              ),
            ),
          )
          .exactOptional(),
        'fields[appStoreVersions]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[builds]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[betaAppLocalizations]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'app',
                  'description',
                  'feedbackEmail',
                  'locale',
                  'marketingUrl',
                  'privacyPolicyUrl',
                  'tvOsPrivacyPolicy',
                ]),
              ),
            ),
          )
          .exactOptional(),
        'fields[betaLicenseAgreements]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['agreementText', 'app'])),
            ),
          )
          .exactOptional(),
        'fields[endUserLicenseAgreements]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['agreementText', 'app', 'territories'])),
            ),
          )
          .exactOptional(),
        'limit[appInfos]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[appStoreVersions]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[availableTerritories]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[betaAppLocalizations]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[betaGroups]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[builds]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[gameCenterEnabledVersions]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[inAppPurchases]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[preReleaseVersions]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[prices]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
      }),
    )
    .output(AppsResponseSchema),
  getV1AppsId: oc
    .route({
      method: 'GET',
      path: '/v1/apps/{id}',
      tags: ['Apps'],
      successDescription: 'Single App',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[betaGroups]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[perfPowerMetrics]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['deviceType', 'metricType', 'platform'])),
            ),
          )
          .exactOptional(),
        'fields[appInfos]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[appPreOrders]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
            ),
          )
          .exactOptional(),
        'fields[preReleaseVersions]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['app', 'builds', 'platform', 'version'])),
            ),
          )
          .exactOptional(),
        'fields[appPrices]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['app', 'priceTier'])),
            ),
          )
          .exactOptional(),
        'fields[inAppPurchases]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state'])),
            ),
          )
          .exactOptional(),
        'fields[betaAppReviewDetails]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[territories]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('currency')),
            ),
          )
          .exactOptional(),
        'fields[gameCenterEnabledVersions]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum(['app', 'compatibleVersions', 'iconAsset', 'platform', 'versionString']),
              ),
            ),
          )
          .exactOptional(),
        'fields[appStoreVersions]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[builds]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[betaAppLocalizations]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'app',
                  'description',
                  'feedbackEmail',
                  'locale',
                  'marketingUrl',
                  'privacyPolicyUrl',
                  'tvOsPrivacyPolicy',
                ]),
              ),
            ),
          )
          .exactOptional(),
        'fields[betaLicenseAgreements]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['agreementText', 'app'])),
            ),
          )
          .exactOptional(),
        'fields[endUserLicenseAgreements]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['agreementText', 'app', 'territories'])),
            ),
          )
          .exactOptional(),
        'limit[appInfos]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[appStoreVersions]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[availableTerritories]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[betaAppLocalizations]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[betaGroups]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[builds]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[gameCenterEnabledVersions]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[inAppPurchases]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[preReleaseVersions]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[prices]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
      }),
    )
    .output(AppResponseSchema),
  patchV1AppsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/apps/{id}',
      tags: ['Apps'],
      successDescription: 'Single App',
    })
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
    .output(AppResponseSchema),
  getV1AppsIdAppInfos: oc
    .route({
      method: 'GET',
      path: '/v1/apps/{id}/appInfos',
      tags: ['Apps'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[ageRatingDeclarations]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[appInfos]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[appCategories]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['parent', 'platforms', 'subcategories'])),
            ),
          )
          .exactOptional(),
        'fields[appInfoLocalizations]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'appInfo',
                  'locale',
                  'name',
                  'privacyPolicyText',
                  'privacyPolicyUrl',
                  'subtitle',
                ]),
              ),
            ),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppInfosResponseSchema),
  getV1AppsIdAppStoreVersions: oc
    .route({
      method: 'GET',
      path: '/v1/apps/{id}/appStoreVersions',
      tags: ['Apps'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'filter[appStoreState]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'filter[platform]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['IOS', 'MAC_OS', 'TV_OS'])),
            ),
          )
          .exactOptional(),
        'filter[versionString]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[id]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'fields[idfaDeclarations]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'appStoreVersion',
                  'attributesActionWithPreviousAd',
                  'attributesAppInstallationToPreviousAd',
                  'honorsLimitedAdTracking',
                  'servesAds',
                ]),
              ),
            ),
          )
          .exactOptional(),
        'fields[appStoreVersionLocalizations]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[routingAppCoverages]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'appStoreVersion',
                  'assetDeliveryState',
                  'fileName',
                  'fileSize',
                  'sourceFileChecksum',
                  'uploadOperations',
                  'uploaded',
                ]),
              ),
            ),
          )
          .exactOptional(),
        'fields[appStoreVersionPhasedReleases]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'appStoreVersion',
                  'currentDayNumber',
                  'phasedReleaseState',
                  'startDate',
                  'totalPauseDuration',
                ]),
              ),
            ),
          )
          .exactOptional(),
        'fields[ageRatingDeclarations]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[appStoreReviewDetails]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[appStoreVersions]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[builds]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[appStoreVersionSubmissions]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('appStoreVersion')),
            ),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppStoreVersionsResponseSchema),
  getV1AppsIdAvailableTerritories: oc
    .route({
      method: 'GET',
      path: '/v1/apps/{id}/availableTerritories',
      tags: ['Apps'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[territories]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('currency')),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(TerritoriesResponseSchema),
  getV1AppsIdBetaAppLocalizations: oc
    .route({
      method: 'GET',
      path: '/v1/apps/{id}/betaAppLocalizations',
      tags: ['Apps'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[betaAppLocalizations]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'app',
                  'description',
                  'feedbackEmail',
                  'locale',
                  'marketingUrl',
                  'privacyPolicyUrl',
                  'tvOsPrivacyPolicy',
                ]),
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(BetaAppLocalizationsResponseSchema),
  getV1AppsIdBetaAppReviewDetail: oc
    .route({
      method: 'GET',
      path: '/v1/apps/{id}/betaAppReviewDetail',
      tags: ['Apps'],
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[betaAppReviewDetails]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(BetaAppReviewDetailResponseSchema),
  getV1AppsIdBetaGroups: oc
    .route({
      method: 'GET',
      path: '/v1/apps/{id}/betaGroups',
      tags: ['Apps'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[betaGroups]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(BetaGroupsResponseSchema),
  getV1AppsIdBetaLicenseAgreement: oc
    .route({
      method: 'GET',
      path: '/v1/apps/{id}/betaLicenseAgreement',
      tags: ['Apps'],
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[betaLicenseAgreements]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['agreementText', 'app'])),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(BetaLicenseAgreementResponseSchema),
  getV1AppsIdBuilds: oc
    .route({
      method: 'GET',
      path: '/v1/apps/{id}/builds',
      tags: ['Apps'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[builds]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(BuildsResponseSchema),
  getV1AppsIdEndUserLicenseAgreement: oc
    .route({
      method: 'GET',
      path: '/v1/apps/{id}/endUserLicenseAgreement',
      tags: ['Apps'],
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[endUserLicenseAgreements]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['agreementText', 'app', 'territories'])),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(EndUserLicenseAgreementResponseSchema),
  getV1AppsIdGameCenterEnabledVersions: oc
    .route({
      method: 'GET',
      path: '/v1/apps/{id}/gameCenterEnabledVersions',
      tags: ['Apps'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'filter[platform]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['IOS', 'MAC_OS', 'TV_OS'])),
            ),
          )
          .exactOptional(),
        'filter[versionString]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[id]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['versionString', '-versionString'])),
            ),
          )
          .exactOptional(),
        'fields[gameCenterEnabledVersions]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum(['app', 'compatibleVersions', 'iconAsset', 'platform', 'versionString']),
              ),
            ),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['app', 'compatibleVersions'])),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(GameCenterEnabledVersionsResponseSchema),
  getV1AppsIdInAppPurchases: oc
    .route({
      method: 'GET',
      path: '/v1/apps/{id}/inAppPurchases',
      tags: ['Apps'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'filter[inAppPurchaseType]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'AUTOMATICALLY_RENEWABLE_SUBSCRIPTION',
                  'NON_CONSUMABLE',
                  'CONSUMABLE',
                  'NON_RENEWING_SUBSCRIPTION',
                  'FREE_SUBSCRIPTION',
                ]),
              ),
            ),
          )
          .exactOptional(),
        'filter[canBeSubmitted]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'inAppPurchaseType',
                  '-inAppPurchaseType',
                  'productId',
                  '-productId',
                  'referenceName',
                  '-referenceName',
                ]),
              ),
            ),
          )
          .exactOptional(),
        'fields[inAppPurchases]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state'])),
            ),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('apps')),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(InAppPurchasesResponseSchema),
  getV1AppsIdPerfPowerMetrics: oc
    .route({
      method: 'GET',
      path: '/v1/apps/{id}/perfPowerMetrics',
      tags: ['Apps'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'filter[deviceType]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[metricType]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum(['DISK', 'HANG', 'BATTERY', 'LAUNCH', 'MEMORY', 'ANIMATION', 'TERMINATION']),
              ),
            ),
          )
          .exactOptional(),
        'filter[platform]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('IOS')),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(PerfPowerMetricsResponseSchema),
  getV1AppsIdPreOrder: oc
    .route({
      method: 'GET',
      path: '/v1/apps/{id}/preOrder',
      tags: ['Apps'],
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[appPreOrders]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppPreOrderResponseSchema),
  getV1AppsIdPreReleaseVersions: oc
    .route({
      method: 'GET',
      path: '/v1/apps/{id}/preReleaseVersions',
      tags: ['Apps'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[preReleaseVersions]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['app', 'builds', 'platform', 'version'])),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(PreReleaseVersionsResponseSchema),
  getV1AppsIdPrices: oc
    .route({
      method: 'GET',
      path: '/v1/apps/{id}/prices',
      tags: ['Apps'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[appPrices]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['app', 'priceTier'])),
            ),
          )
          .exactOptional(),
        'fields[appPriceTiers]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('pricePoints')),
            ),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['app', 'priceTier'])),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppPricesResponseSchema),
  deleteV1AppsIdRelationshipsBetaTesters: oc
    .route({
      method: 'DELETE',
      path: '/v1/apps/{id}/relationships/betaTesters',
      tags: ['Apps'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('betaTesters') })),
      }),
    ),
  getV1BetaAppLocalizations: oc
    .route({
      method: 'GET',
      path: '/v1/betaAppLocalizations',
      tags: ['BetaAppLocalizations'],
      successDescription: 'List of BetaAppLocalizations',
    })
    .input(
      z.object({
        'filter[locale]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[app]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'fields[betaAppLocalizations]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'app',
                  'description',
                  'feedbackEmail',
                  'locale',
                  'marketingUrl',
                  'privacyPolicyUrl',
                  'tvOsPrivacyPolicy',
                ]),
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('app')),
            ),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(BetaAppLocalizationsResponseSchema),
  postV1BetaAppLocalizations: oc
    .route({
      method: 'POST',
      path: '/v1/betaAppLocalizations',
      tags: ['BetaAppLocalizations'],
      successStatus: 201,
      successDescription: 'Single BetaAppLocalization',
    })
    .input(BetaAppLocalizationCreateRequestSchema)
    .output(BetaAppLocalizationResponseSchema),
  getV1BetaAppLocalizationsId: oc
    .route({
      method: 'GET',
      path: '/v1/betaAppLocalizations/{id}',
      tags: ['BetaAppLocalizations'],
      successDescription: 'Single BetaAppLocalization',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[betaAppLocalizations]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'app',
                  'description',
                  'feedbackEmail',
                  'locale',
                  'marketingUrl',
                  'privacyPolicyUrl',
                  'tvOsPrivacyPolicy',
                ]),
              ),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('app')),
            ),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(BetaAppLocalizationResponseSchema),
  deleteV1BetaAppLocalizationsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/betaAppLocalizations/{id}',
      tags: ['BetaAppLocalizations'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(z.object({ id: z.string() })),
  patchV1BetaAppLocalizationsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/betaAppLocalizations/{id}',
      tags: ['BetaAppLocalizations'],
      successDescription: 'Single BetaAppLocalization',
    })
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
    .output(BetaAppLocalizationResponseSchema),
  getV1BetaAppLocalizationsIdApp: oc
    .route({
      method: 'GET',
      path: '/v1/betaAppLocalizations/{id}/app',
      tags: ['BetaAppLocalizations'],
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppResponseSchema),
  getV1BetaAppReviewDetails: oc
    .route({
      method: 'GET',
      path: '/v1/betaAppReviewDetails',
      tags: ['BetaAppReviewDetails'],
      successDescription: 'List of BetaAppReviewDetails',
    })
    .input(
      z.object({
        'filter[app]': z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
        'fields[betaAppReviewDetails]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('app')),
            ),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(BetaAppReviewDetailsResponseSchema),
  getV1BetaAppReviewDetailsId: oc
    .route({
      method: 'GET',
      path: '/v1/betaAppReviewDetails/{id}',
      tags: ['BetaAppReviewDetails'],
      successDescription: 'Single BetaAppReviewDetail',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[betaAppReviewDetails]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('app')),
            ),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(BetaAppReviewDetailResponseSchema),
  patchV1BetaAppReviewDetailsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/betaAppReviewDetails/{id}',
      tags: ['BetaAppReviewDetails'],
      successDescription: 'Single BetaAppReviewDetail',
    })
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
    .output(BetaAppReviewDetailResponseSchema),
  getV1BetaAppReviewDetailsIdApp: oc
    .route({
      method: 'GET',
      path: '/v1/betaAppReviewDetails/{id}/app',
      tags: ['BetaAppReviewDetails'],
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppResponseSchema),
  getV1BetaAppReviewSubmissions: oc
    .route({
      method: 'GET',
      path: '/v1/betaAppReviewSubmissions',
      tags: ['BetaAppReviewSubmissions'],
      successDescription: 'List of BetaAppReviewSubmissions',
    })
    .input(
      z.object({
        'filter[betaReviewState]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['WAITING_FOR_REVIEW', 'IN_REVIEW', 'REJECTED', 'APPROVED'])),
            ),
          )
          .exactOptional(),
        'filter[build]': z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
        'fields[betaAppReviewSubmissions]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['betaReviewState', 'build'])),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('build')),
            ),
          )
          .exactOptional(),
        'fields[builds]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(BetaAppReviewSubmissionsResponseSchema),
  postV1BetaAppReviewSubmissions: oc
    .route({
      method: 'POST',
      path: '/v1/betaAppReviewSubmissions',
      tags: ['BetaAppReviewSubmissions'],
      successStatus: 201,
      successDescription: 'Single BetaAppReviewSubmission',
    })
    .input(BetaAppReviewSubmissionCreateRequestSchema)
    .output(BetaAppReviewSubmissionResponseSchema),
  getV1BetaAppReviewSubmissionsId: oc
    .route({
      method: 'GET',
      path: '/v1/betaAppReviewSubmissions/{id}',
      tags: ['BetaAppReviewSubmissions'],
      successDescription: 'Single BetaAppReviewSubmission',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[betaAppReviewSubmissions]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['betaReviewState', 'build'])),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('build')),
            ),
          )
          .exactOptional(),
        'fields[builds]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(BetaAppReviewSubmissionResponseSchema),
  getV1BetaAppReviewSubmissionsIdBuild: oc
    .route({
      method: 'GET',
      path: '/v1/betaAppReviewSubmissions/{id}/build',
      tags: ['BetaAppReviewSubmissions'],
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[builds]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(BuildResponseSchema),
  getV1BetaBuildLocalizations: oc
    .route({
      method: 'GET',
      path: '/v1/betaBuildLocalizations',
      tags: ['BetaBuildLocalizations'],
      successDescription: 'List of BetaBuildLocalizations',
    })
    .input(
      z.object({
        'filter[locale]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[build]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'fields[betaBuildLocalizations]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['build', 'locale', 'whatsNew'])),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('build')),
            ),
          )
          .exactOptional(),
        'fields[builds]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(BetaBuildLocalizationsResponseSchema),
  postV1BetaBuildLocalizations: oc
    .route({
      method: 'POST',
      path: '/v1/betaBuildLocalizations',
      tags: ['BetaBuildLocalizations'],
      successStatus: 201,
      successDescription: 'Single BetaBuildLocalization',
    })
    .input(BetaBuildLocalizationCreateRequestSchema)
    .output(BetaBuildLocalizationResponseSchema),
  getV1BetaBuildLocalizationsId: oc
    .route({
      method: 'GET',
      path: '/v1/betaBuildLocalizations/{id}',
      tags: ['BetaBuildLocalizations'],
      successDescription: 'Single BetaBuildLocalization',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[betaBuildLocalizations]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['build', 'locale', 'whatsNew'])),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('build')),
            ),
          )
          .exactOptional(),
        'fields[builds]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(BetaBuildLocalizationResponseSchema),
  deleteV1BetaBuildLocalizationsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/betaBuildLocalizations/{id}',
      tags: ['BetaBuildLocalizations'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(z.object({ id: z.string() })),
  patchV1BetaBuildLocalizationsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/betaBuildLocalizations/{id}',
      tags: ['BetaBuildLocalizations'],
      successDescription: 'Single BetaBuildLocalization',
    })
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
    .output(BetaBuildLocalizationResponseSchema),
  getV1BetaBuildLocalizationsIdBuild: oc
    .route({
      method: 'GET',
      path: '/v1/betaBuildLocalizations/{id}/build',
      tags: ['BetaBuildLocalizations'],
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[builds]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(BuildResponseSchema),
  getV1BetaGroups: oc
    .route({
      method: 'GET',
      path: '/v1/betaGroups',
      tags: ['BetaGroups'],
      successDescription: 'List of BetaGroups',
    })
    .input(
      z.object({
        'filter[isInternalGroup]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[name]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[publicLink]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[publicLinkEnabled]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[publicLinkLimitEnabled]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[app]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[builds]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[id]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[betaGroups]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['app', 'betaTesters', 'builds'])),
            ),
          )
          .exactOptional(),
        'fields[builds]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[betaTesters]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'apps',
                  'betaGroups',
                  'builds',
                  'email',
                  'firstName',
                  'inviteType',
                  'lastName',
                ]),
              ),
            ),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'limit[betaTesters]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[builds]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(1000),
          )
          .exactOptional(),
      }),
    )
    .output(BetaGroupsResponseSchema),
  postV1BetaGroups: oc
    .route({
      method: 'POST',
      path: '/v1/betaGroups',
      tags: ['BetaGroups'],
      successStatus: 201,
      successDescription: 'Single BetaGroup',
    })
    .input(BetaGroupCreateRequestSchema)
    .output(BetaGroupResponseSchema),
  getV1BetaGroupsId: oc
    .route({
      method: 'GET',
      path: '/v1/betaGroups/{id}',
      tags: ['BetaGroups'],
      successDescription: 'Single BetaGroup',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[betaGroups]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['app', 'betaTesters', 'builds'])),
            ),
          )
          .exactOptional(),
        'fields[builds]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[betaTesters]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'apps',
                  'betaGroups',
                  'builds',
                  'email',
                  'firstName',
                  'inviteType',
                  'lastName',
                ]),
              ),
            ),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'limit[betaTesters]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[builds]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(1000),
          )
          .exactOptional(),
      }),
    )
    .output(BetaGroupResponseSchema),
  deleteV1BetaGroupsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/betaGroups/{id}',
      tags: ['BetaGroups'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(z.object({ id: z.string() })),
  patchV1BetaGroupsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/betaGroups/{id}',
      tags: ['BetaGroups'],
      successDescription: 'Single BetaGroup',
    })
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
    .output(BetaGroupResponseSchema),
  getV1BetaGroupsIdApp: oc
    .route({
      method: 'GET',
      path: '/v1/betaGroups/{id}/app',
      tags: ['BetaGroups'],
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppResponseSchema),
  getV1BetaGroupsIdBetaTesters: oc
    .route({
      method: 'GET',
      path: '/v1/betaGroups/{id}/betaTesters',
      tags: ['BetaGroups'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[betaTesters]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'apps',
                  'betaGroups',
                  'builds',
                  'email',
                  'firstName',
                  'inviteType',
                  'lastName',
                ]),
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(BetaTestersResponseSchema),
  getV1BetaGroupsIdBuilds: oc
    .route({
      method: 'GET',
      path: '/v1/betaGroups/{id}/builds',
      tags: ['BetaGroups'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[builds]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(BuildsResponseSchema),
  getV1BetaGroupsIdRelationshipsBetaTesters: oc
    .route({
      method: 'GET',
      path: '/v1/betaGroups/{id}/relationships/betaTesters',
      tags: ['BetaGroups'],
      successDescription: 'List of related linkages',
    })
    .input(
      z.object({
        id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(BetaGroupBetaTestersLinkagesResponseSchema),
  postV1BetaGroupsIdRelationshipsBetaTesters: oc
    .route({
      method: 'POST',
      path: '/v1/betaGroups/{id}/relationships/betaTesters',
      tags: ['BetaGroups'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('betaTesters') })),
      }),
    ),
  deleteV1BetaGroupsIdRelationshipsBetaTesters: oc
    .route({
      method: 'DELETE',
      path: '/v1/betaGroups/{id}/relationships/betaTesters',
      tags: ['BetaGroups'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('betaTesters') })),
      }),
    ),
  getV1BetaGroupsIdRelationshipsBuilds: oc
    .route({
      method: 'GET',
      path: '/v1/betaGroups/{id}/relationships/builds',
      tags: ['BetaGroups'],
      successDescription: 'List of related linkages',
    })
    .input(
      z.object({
        id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(BetaGroupBuildsLinkagesResponseSchema),
  postV1BetaGroupsIdRelationshipsBuilds: oc
    .route({
      method: 'POST',
      path: '/v1/betaGroups/{id}/relationships/builds',
      tags: ['BetaGroups'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('builds') })),
      }),
    ),
  deleteV1BetaGroupsIdRelationshipsBuilds: oc
    .route({
      method: 'DELETE',
      path: '/v1/betaGroups/{id}/relationships/builds',
      tags: ['BetaGroups'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('builds') })),
      }),
    ),
  getV1BetaLicenseAgreements: oc
    .route({
      method: 'GET',
      path: '/v1/betaLicenseAgreements',
      tags: ['BetaLicenseAgreements'],
      successDescription: 'List of BetaLicenseAgreements',
    })
    .input(
      z.object({
        'filter[app]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'fields[betaLicenseAgreements]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['agreementText', 'app'])),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('app')),
            ),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(BetaLicenseAgreementsResponseSchema),
  getV1BetaLicenseAgreementsId: oc
    .route({
      method: 'GET',
      path: '/v1/betaLicenseAgreements/{id}',
      tags: ['BetaLicenseAgreements'],
      successDescription: 'Single BetaLicenseAgreement',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[betaLicenseAgreements]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['agreementText', 'app'])),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('app')),
            ),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(BetaLicenseAgreementResponseSchema),
  patchV1BetaLicenseAgreementsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/betaLicenseAgreements/{id}',
      tags: ['BetaLicenseAgreements'],
      successDescription: 'Single BetaLicenseAgreement',
    })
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
    .output(BetaLicenseAgreementResponseSchema),
  getV1BetaLicenseAgreementsIdApp: oc
    .route({
      method: 'GET',
      path: '/v1/betaLicenseAgreements/{id}/app',
      tags: ['BetaLicenseAgreements'],
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppResponseSchema),
  postV1BetaTesterInvitations: oc
    .route({
      method: 'POST',
      path: '/v1/betaTesterInvitations',
      tags: ['BetaTesterInvitations'],
      successStatus: 201,
      successDescription: 'Single BetaTesterInvitation',
    })
    .input(BetaTesterInvitationCreateRequestSchema)
    .output(BetaTesterInvitationResponseSchema),
  getV1BetaTesters: oc
    .route({
      method: 'GET',
      path: '/v1/betaTesters',
      tags: ['BetaTesters'],
      successDescription: 'List of BetaTesters',
    })
    .input(
      z.object({
        'filter[email]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[firstName]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[inviteType]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['EMAIL', 'PUBLIC_LINK'])),
            ),
          )
          .exactOptional(),
        'filter[lastName]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[betaGroups]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[builds]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[betaTesters]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'apps',
                  'betaGroups',
                  'builds',
                  'email',
                  'firstName',
                  'inviteType',
                  'lastName',
                ]),
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['apps', 'betaGroups', 'builds'])),
            ),
          )
          .exactOptional(),
        'fields[betaGroups]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[builds]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'limit[apps]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[betaGroups]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[builds]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
      }),
    )
    .output(BetaTestersResponseSchema),
  postV1BetaTesters: oc
    .route({
      method: 'POST',
      path: '/v1/betaTesters',
      tags: ['BetaTesters'],
      successStatus: 201,
      successDescription: 'Single BetaTester',
    })
    .input(BetaTesterCreateRequestSchema)
    .output(BetaTesterResponseSchema),
  getV1BetaTestersId: oc
    .route({
      method: 'GET',
      path: '/v1/betaTesters/{id}',
      tags: ['BetaTesters'],
      successDescription: 'Single BetaTester',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[betaTesters]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'apps',
                  'betaGroups',
                  'builds',
                  'email',
                  'firstName',
                  'inviteType',
                  'lastName',
                ]),
              ),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['apps', 'betaGroups', 'builds'])),
            ),
          )
          .exactOptional(),
        'fields[betaGroups]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[builds]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'limit[apps]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[betaGroups]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[builds]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
      }),
    )
    .output(BetaTesterResponseSchema),
  deleteV1BetaTestersId: oc
    .route({
      method: 'DELETE',
      path: '/v1/betaTesters/{id}',
      tags: ['BetaTesters'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(z.object({ id: z.string() })),
  getV1BetaTestersIdApps: oc
    .route({
      method: 'GET',
      path: '/v1/betaTesters/{id}/apps',
      tags: ['BetaTesters'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(AppsResponseSchema),
  getV1BetaTestersIdBetaGroups: oc
    .route({
      method: 'GET',
      path: '/v1/betaTesters/{id}/betaGroups',
      tags: ['BetaTesters'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[betaGroups]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(BetaGroupsResponseSchema),
  getV1BetaTestersIdBuilds: oc
    .route({
      method: 'GET',
      path: '/v1/betaTesters/{id}/builds',
      tags: ['BetaTesters'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[builds]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(BuildsResponseSchema),
  getV1BetaTestersIdRelationshipsApps: oc
    .route({
      method: 'GET',
      path: '/v1/betaTesters/{id}/relationships/apps',
      tags: ['BetaTesters'],
      successDescription: 'List of related linkages',
    })
    .input(
      z.object({
        id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(BetaTesterAppsLinkagesResponseSchema),
  deleteV1BetaTestersIdRelationshipsApps: oc
    .route({
      method: 'DELETE',
      path: '/v1/betaTesters/{id}/relationships/apps',
      tags: ['BetaTesters'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('apps') })),
      }),
    ),
  getV1BetaTestersIdRelationshipsBetaGroups: oc
    .route({
      method: 'GET',
      path: '/v1/betaTesters/{id}/relationships/betaGroups',
      tags: ['BetaTesters'],
      successDescription: 'List of related linkages',
    })
    .input(
      z.object({
        id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(BetaTesterBetaGroupsLinkagesResponseSchema),
  postV1BetaTestersIdRelationshipsBetaGroups: oc
    .route({
      method: 'POST',
      path: '/v1/betaTesters/{id}/relationships/betaGroups',
      tags: ['BetaTesters'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('betaGroups') })),
      }),
    ),
  deleteV1BetaTestersIdRelationshipsBetaGroups: oc
    .route({
      method: 'DELETE',
      path: '/v1/betaTesters/{id}/relationships/betaGroups',
      tags: ['BetaTesters'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('betaGroups') })),
      }),
    ),
  getV1BetaTestersIdRelationshipsBuilds: oc
    .route({
      method: 'GET',
      path: '/v1/betaTesters/{id}/relationships/builds',
      tags: ['BetaTesters'],
      successDescription: 'List of related linkages',
    })
    .input(
      z.object({
        id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(BetaTesterBuildsLinkagesResponseSchema),
  postV1BetaTestersIdRelationshipsBuilds: oc
    .route({
      method: 'POST',
      path: '/v1/betaTesters/{id}/relationships/builds',
      tags: ['BetaTesters'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('builds') })),
      }),
    ),
  deleteV1BetaTestersIdRelationshipsBuilds: oc
    .route({
      method: 'DELETE',
      path: '/v1/betaTesters/{id}/relationships/builds',
      tags: ['BetaTesters'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('builds') })),
      }),
    ),
  getV1BuildBetaDetails: oc
    .route({
      method: 'GET',
      path: '/v1/buildBetaDetails',
      tags: ['BuildBetaDetails'],
      successDescription: 'List of BuildBetaDetails',
    })
    .input(
      z.object({
        'filter[build]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[id]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'fields[buildBetaDetails]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum(['autoNotifyEnabled', 'build', 'externalBuildState', 'internalBuildState']),
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('build')),
            ),
          )
          .exactOptional(),
        'fields[builds]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(BuildBetaDetailsResponseSchema),
  getV1BuildBetaDetailsId: oc
    .route({
      method: 'GET',
      path: '/v1/buildBetaDetails/{id}',
      tags: ['BuildBetaDetails'],
      successDescription: 'Single BuildBetaDetail',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[buildBetaDetails]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum(['autoNotifyEnabled', 'build', 'externalBuildState', 'internalBuildState']),
              ),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('build')),
            ),
          )
          .exactOptional(),
        'fields[builds]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(BuildBetaDetailResponseSchema),
  patchV1BuildBetaDetailsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/buildBetaDetails/{id}',
      tags: ['BuildBetaDetails'],
      successDescription: 'Single BuildBetaDetail',
    })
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
    .output(BuildBetaDetailResponseSchema),
  getV1BuildBetaDetailsIdBuild: oc
    .route({
      method: 'GET',
      path: '/v1/buildBetaDetails/{id}/build',
      tags: ['BuildBetaDetails'],
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[builds]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(BuildResponseSchema),
  postV1BuildBetaNotifications: oc
    .route({
      method: 'POST',
      path: '/v1/buildBetaNotifications',
      tags: ['BuildBetaNotifications'],
      successStatus: 201,
      successDescription: 'Single BuildBetaNotification',
    })
    .input(BuildBetaNotificationCreateRequestSchema)
    .output(BuildBetaNotificationResponseSchema),
  getV1Builds: oc
    .route({
      method: 'GET',
      path: '/v1/builds',
      tags: ['Builds'],
      successDescription: 'List of Builds',
    })
    .input(
      z.object({
        'filter[betaAppReviewSubmission.betaReviewState]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['WAITING_FOR_REVIEW', 'IN_REVIEW', 'REJECTED', 'APPROVED'])),
            ),
          )
          .exactOptional(),
        'filter[expired]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[preReleaseVersion.platform]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['IOS', 'MAC_OS', 'TV_OS'])),
            ),
          )
          .exactOptional(),
        'filter[preReleaseVersion.version]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[processingState]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['PROCESSING', 'FAILED', 'INVALID', 'VALID'])),
            ),
          )
          .exactOptional(),
        'filter[usesNonExemptEncryption]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[version]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[app]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[appStoreVersion]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[betaGroups]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[preReleaseVersion]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[id]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'preReleaseVersion',
                  '-preReleaseVersion',
                  'uploadedDate',
                  '-uploadedDate',
                  'version',
                  '-version',
                ]),
              ),
            ),
          )
          .exactOptional(),
        'fields[builds]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[appEncryptionDeclarations]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[betaAppReviewSubmissions]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['betaReviewState', 'build'])),
            ),
          )
          .exactOptional(),
        'fields[buildBetaDetails]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum(['autoNotifyEnabled', 'build', 'externalBuildState', 'internalBuildState']),
              ),
            ),
          )
          .exactOptional(),
        'fields[buildIcons]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['iconAsset', 'iconType'])),
            ),
          )
          .exactOptional(),
        'fields[perfPowerMetrics]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['deviceType', 'metricType', 'platform'])),
            ),
          )
          .exactOptional(),
        'fields[preReleaseVersions]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['app', 'builds', 'platform', 'version'])),
            ),
          )
          .exactOptional(),
        'fields[appStoreVersions]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[diagnosticSignatures]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['diagnosticType', 'logs', 'signature', 'weight'])),
            ),
          )
          .exactOptional(),
        'fields[betaTesters]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'apps',
                  'betaGroups',
                  'builds',
                  'email',
                  'firstName',
                  'inviteType',
                  'lastName',
                ]),
              ),
            ),
          )
          .exactOptional(),
        'fields[betaBuildLocalizations]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['build', 'locale', 'whatsNew'])),
            ),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'limit[betaBuildLocalizations]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[icons]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[individualTesters]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
      }),
    )
    .output(BuildsResponseSchema),
  getV1BuildsId: oc
    .route({
      method: 'GET',
      path: '/v1/builds/{id}',
      tags: ['Builds'],
      successDescription: 'Single Build',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[builds]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[appEncryptionDeclarations]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[betaAppReviewSubmissions]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['betaReviewState', 'build'])),
            ),
          )
          .exactOptional(),
        'fields[buildBetaDetails]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum(['autoNotifyEnabled', 'build', 'externalBuildState', 'internalBuildState']),
              ),
            ),
          )
          .exactOptional(),
        'fields[buildIcons]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['iconAsset', 'iconType'])),
            ),
          )
          .exactOptional(),
        'fields[perfPowerMetrics]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['deviceType', 'metricType', 'platform'])),
            ),
          )
          .exactOptional(),
        'fields[preReleaseVersions]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['app', 'builds', 'platform', 'version'])),
            ),
          )
          .exactOptional(),
        'fields[appStoreVersions]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[diagnosticSignatures]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['diagnosticType', 'logs', 'signature', 'weight'])),
            ),
          )
          .exactOptional(),
        'fields[betaTesters]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'apps',
                  'betaGroups',
                  'builds',
                  'email',
                  'firstName',
                  'inviteType',
                  'lastName',
                ]),
              ),
            ),
          )
          .exactOptional(),
        'fields[betaBuildLocalizations]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['build', 'locale', 'whatsNew'])),
            ),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'limit[betaBuildLocalizations]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[icons]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[individualTesters]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
      }),
    )
    .output(BuildResponseSchema),
  patchV1BuildsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/builds/{id}',
      tags: ['Builds'],
      successDescription: 'Single Build',
    })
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
    .output(BuildResponseSchema),
  getV1BuildsIdApp: oc
    .route({
      method: 'GET',
      path: '/v1/builds/{id}/app',
      tags: ['Builds'],
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppResponseSchema),
  getV1BuildsIdAppEncryptionDeclaration: oc
    .route({
      method: 'GET',
      path: '/v1/builds/{id}/appEncryptionDeclaration',
      tags: ['Builds'],
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[appEncryptionDeclarations]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppEncryptionDeclarationResponseSchema),
  getV1BuildsIdAppStoreVersion: oc
    .route({
      method: 'GET',
      path: '/v1/builds/{id}/appStoreVersion',
      tags: ['Builds'],
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[appStoreVersions]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppStoreVersionResponseSchema),
  getV1BuildsIdBetaAppReviewSubmission: oc
    .route({
      method: 'GET',
      path: '/v1/builds/{id}/betaAppReviewSubmission',
      tags: ['Builds'],
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[betaAppReviewSubmissions]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['betaReviewState', 'build'])),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(BetaAppReviewSubmissionResponseSchema),
  getV1BuildsIdBetaBuildLocalizations: oc
    .route({
      method: 'GET',
      path: '/v1/builds/{id}/betaBuildLocalizations',
      tags: ['Builds'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[betaBuildLocalizations]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['build', 'locale', 'whatsNew'])),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(BetaBuildLocalizationsResponseSchema),
  getV1BuildsIdBuildBetaDetail: oc
    .route({
      method: 'GET',
      path: '/v1/builds/{id}/buildBetaDetail',
      tags: ['Builds'],
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[buildBetaDetails]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum(['autoNotifyEnabled', 'build', 'externalBuildState', 'internalBuildState']),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(BuildBetaDetailResponseSchema),
  getV1BuildsIdDiagnosticSignatures: oc
    .route({
      method: 'GET',
      path: '/v1/builds/{id}/diagnosticSignatures',
      tags: ['Builds'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'filter[diagnosticType]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('DISK_WRITES')),
            ),
          )
          .exactOptional(),
        'fields[diagnosticSignatures]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['diagnosticType', 'logs', 'signature', 'weight'])),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(DiagnosticSignaturesResponseSchema),
  getV1BuildsIdIcons: oc
    .route({
      method: 'GET',
      path: '/v1/builds/{id}/icons',
      tags: ['Builds'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[buildIcons]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['iconAsset', 'iconType'])),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(BuildIconsResponseSchema),
  getV1BuildsIdIndividualTesters: oc
    .route({
      method: 'GET',
      path: '/v1/builds/{id}/individualTesters',
      tags: ['Builds'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[betaTesters]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'apps',
                  'betaGroups',
                  'builds',
                  'email',
                  'firstName',
                  'inviteType',
                  'lastName',
                ]),
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(BetaTestersResponseSchema),
  getV1BuildsIdPerfPowerMetrics: oc
    .route({
      method: 'GET',
      path: '/v1/builds/{id}/perfPowerMetrics',
      tags: ['Builds'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'filter[deviceType]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[metricType]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum(['DISK', 'HANG', 'BATTERY', 'LAUNCH', 'MEMORY', 'ANIMATION', 'TERMINATION']),
              ),
            ),
          )
          .exactOptional(),
        'filter[platform]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('IOS')),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(PerfPowerMetricsResponseSchema),
  getV1BuildsIdPreReleaseVersion: oc
    .route({
      method: 'GET',
      path: '/v1/builds/{id}/preReleaseVersion',
      tags: ['Builds'],
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[preReleaseVersions]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['app', 'builds', 'platform', 'version'])),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(PrereleaseVersionResponseSchema),
  getV1BuildsIdRelationshipsAppEncryptionDeclaration: oc
    .route({
      method: 'GET',
      path: '/v1/builds/{id}/relationships/appEncryptionDeclaration',
      tags: ['Builds'],
      successDescription: 'Related linkage',
    })
    .input(z.object({ id: z.string() }))
    .output(BuildAppEncryptionDeclarationLinkageResponseSchema),
  patchV1BuildsIdRelationshipsAppEncryptionDeclaration: oc
    .route({
      method: 'PATCH',
      path: '/v1/builds/{id}/relationships/appEncryptionDeclaration',
      tags: ['Builds'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(
      z.object({
        id: z.string(),
        data: z.object({ id: z.string(), type: z.literal('appEncryptionDeclarations') }),
      }),
    ),
  postV1BuildsIdRelationshipsBetaGroups: oc
    .route({
      method: 'POST',
      path: '/v1/builds/{id}/relationships/betaGroups',
      tags: ['Builds'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('betaGroups') })),
      }),
    ),
  deleteV1BuildsIdRelationshipsBetaGroups: oc
    .route({
      method: 'DELETE',
      path: '/v1/builds/{id}/relationships/betaGroups',
      tags: ['Builds'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('betaGroups') })),
      }),
    ),
  getV1BuildsIdRelationshipsIndividualTesters: oc
    .route({
      method: 'GET',
      path: '/v1/builds/{id}/relationships/individualTesters',
      tags: ['Builds'],
      successDescription: 'List of related linkages',
    })
    .input(
      z.object({
        id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(BuildIndividualTestersLinkagesResponseSchema),
  postV1BuildsIdRelationshipsIndividualTesters: oc
    .route({
      method: 'POST',
      path: '/v1/builds/{id}/relationships/individualTesters',
      tags: ['Builds'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('betaTesters') })),
      }),
    ),
  deleteV1BuildsIdRelationshipsIndividualTesters: oc
    .route({
      method: 'DELETE',
      path: '/v1/builds/{id}/relationships/individualTesters',
      tags: ['Builds'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('betaTesters') })),
      }),
    ),
  postV1BundleIdCapabilities: oc
    .route({
      method: 'POST',
      path: '/v1/bundleIdCapabilities',
      tags: ['BundleIdCapabilities'],
      successStatus: 201,
      successDescription: 'Single BundleIdCapability',
    })
    .input(BundleIdCapabilityCreateRequestSchema)
    .output(BundleIdCapabilityResponseSchema),
  deleteV1BundleIdCapabilitiesId: oc
    .route({
      method: 'DELETE',
      path: '/v1/bundleIdCapabilities/{id}',
      tags: ['BundleIdCapabilities'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(z.object({ id: z.string() })),
  patchV1BundleIdCapabilitiesId: oc
    .route({
      method: 'PATCH',
      path: '/v1/bundleIdCapabilities/{id}',
      tags: ['BundleIdCapabilities'],
      successDescription: 'Single BundleIdCapability',
    })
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
    .output(BundleIdCapabilityResponseSchema),
  getV1BundleIds: oc
    .route({
      method: 'GET',
      path: '/v1/bundleIds',
      tags: ['BundleIds'],
      successDescription: 'List of BundleIds',
    })
    .input(
      z.object({
        'filter[identifier]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[name]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[platform]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['IOS', 'MAC_OS'])),
            ),
          )
          .exactOptional(),
        'filter[seedId]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[id]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[bundleIds]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'app',
                  'bundleIdCapabilities',
                  'identifier',
                  'name',
                  'platform',
                  'profiles',
                  'seedId',
                ]),
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['app', 'bundleIdCapabilities', 'profiles'])),
            ),
          )
          .exactOptional(),
        'fields[bundleIdCapabilities]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['bundleId', 'capabilityType', 'settings'])),
            ),
          )
          .exactOptional(),
        'fields[profiles]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'limit[bundleIdCapabilities]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[profiles]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
      }),
    )
    .output(BundleIdsResponseSchema),
  postV1BundleIds: oc
    .route({
      method: 'POST',
      path: '/v1/bundleIds',
      tags: ['BundleIds'],
      successStatus: 201,
      successDescription: 'Single BundleId',
    })
    .input(BundleIdCreateRequestSchema)
    .output(BundleIdResponseSchema),
  getV1BundleIdsId: oc
    .route({
      method: 'GET',
      path: '/v1/bundleIds/{id}',
      tags: ['BundleIds'],
      successDescription: 'Single BundleId',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[bundleIds]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'app',
                  'bundleIdCapabilities',
                  'identifier',
                  'name',
                  'platform',
                  'profiles',
                  'seedId',
                ]),
              ),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['app', 'bundleIdCapabilities', 'profiles'])),
            ),
          )
          .exactOptional(),
        'fields[bundleIdCapabilities]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['bundleId', 'capabilityType', 'settings'])),
            ),
          )
          .exactOptional(),
        'fields[profiles]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'limit[bundleIdCapabilities]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[profiles]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
      }),
    )
    .output(BundleIdResponseSchema),
  deleteV1BundleIdsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/bundleIds/{id}',
      tags: ['BundleIds'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(z.object({ id: z.string() })),
  patchV1BundleIdsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/bundleIds/{id}',
      tags: ['BundleIds'],
      successDescription: 'Single BundleId',
    })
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
    .output(BundleIdResponseSchema),
  getV1BundleIdsIdApp: oc
    .route({
      method: 'GET',
      path: '/v1/bundleIds/{id}/app',
      tags: ['BundleIds'],
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppResponseSchema),
  getV1BundleIdsIdBundleIdCapabilities: oc
    .route({
      method: 'GET',
      path: '/v1/bundleIds/{id}/bundleIdCapabilities',
      tags: ['BundleIds'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[bundleIdCapabilities]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['bundleId', 'capabilityType', 'settings'])),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(BundleIdCapabilitiesResponseSchema),
  getV1BundleIdsIdProfiles: oc
    .route({
      method: 'GET',
      path: '/v1/bundleIds/{id}/profiles',
      tags: ['BundleIds'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[profiles]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(ProfilesResponseSchema),
  getV1Certificates: oc
    .route({
      method: 'GET',
      path: '/v1/certificates',
      tags: ['Certificates'],
      successDescription: 'List of Certificates',
    })
    .input(
      z.object({
        'filter[certificateType]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'filter[displayName]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[serialNumber]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[id]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[certificates]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(CertificatesResponseSchema),
  postV1Certificates: oc
    .route({
      method: 'POST',
      path: '/v1/certificates',
      tags: ['Certificates'],
      successStatus: 201,
      successDescription: 'Single Certificate',
    })
    .input(CertificateCreateRequestSchema)
    .output(CertificateResponseSchema),
  getV1CertificatesId: oc
    .route({
      method: 'GET',
      path: '/v1/certificates/{id}',
      tags: ['Certificates'],
      successDescription: 'Single Certificate',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[certificates]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(CertificateResponseSchema),
  deleteV1CertificatesId: oc
    .route({
      method: 'DELETE',
      path: '/v1/certificates/{id}',
      tags: ['Certificates'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(z.object({ id: z.string() })),
  getV1Devices: oc
    .route({
      method: 'GET',
      path: '/v1/devices',
      tags: ['Devices'],
      successDescription: 'List of Devices',
    })
    .input(
      z.object({
        'filter[name]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[platform]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['IOS', 'MAC_OS'])),
            ),
          )
          .exactOptional(),
        'filter[status]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['ENABLED', 'DISABLED'])),
            ),
          )
          .exactOptional(),
        'filter[udid]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[id]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[devices]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum(['addedDate', 'deviceClass', 'model', 'name', 'platform', 'status', 'udid']),
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(DevicesResponseSchema),
  postV1Devices: oc
    .route({
      method: 'POST',
      path: '/v1/devices',
      tags: ['Devices'],
      successStatus: 201,
      successDescription: 'Single Device',
    })
    .input(DeviceCreateRequestSchema)
    .output(DeviceResponseSchema),
  getV1DevicesId: oc
    .route({
      method: 'GET',
      path: '/v1/devices/{id}',
      tags: ['Devices'],
      successDescription: 'Single Device',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[devices]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum(['addedDate', 'deviceClass', 'model', 'name', 'platform', 'status', 'udid']),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(DeviceResponseSchema),
  patchV1DevicesId: oc
    .route({
      method: 'PATCH',
      path: '/v1/devices/{id}',
      tags: ['Devices'],
      successDescription: 'Single Device',
    })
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
    .output(DeviceResponseSchema),
  getV1DiagnosticSignaturesIdLogs: oc
    .route({
      method: 'GET',
      path: '/v1/diagnosticSignatures/{id}/logs',
      tags: ['DiagnosticSignatures'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(DiagnosticLogsResponseSchema),
  postV1EndUserLicenseAgreements: oc
    .route({
      method: 'POST',
      path: '/v1/endUserLicenseAgreements',
      tags: ['EndUserLicenseAgreements'],
      successStatus: 201,
      successDescription: 'Single EndUserLicenseAgreement',
    })
    .input(EndUserLicenseAgreementCreateRequestSchema)
    .output(EndUserLicenseAgreementResponseSchema),
  getV1EndUserLicenseAgreementsId: oc
    .route({
      method: 'GET',
      path: '/v1/endUserLicenseAgreements/{id}',
      tags: ['EndUserLicenseAgreements'],
      successDescription: 'Single EndUserLicenseAgreement',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[endUserLicenseAgreements]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['agreementText', 'app', 'territories'])),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['app', 'territories'])),
            ),
          )
          .exactOptional(),
        'fields[territories]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('currency')),
            ),
          )
          .exactOptional(),
        'limit[territories]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
      }),
    )
    .output(EndUserLicenseAgreementResponseSchema),
  deleteV1EndUserLicenseAgreementsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/endUserLicenseAgreements/{id}',
      tags: ['EndUserLicenseAgreements'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(z.object({ id: z.string() })),
  patchV1EndUserLicenseAgreementsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/endUserLicenseAgreements/{id}',
      tags: ['EndUserLicenseAgreements'],
      successDescription: 'Single EndUserLicenseAgreement',
    })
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
    .output(EndUserLicenseAgreementResponseSchema),
  getV1EndUserLicenseAgreementsIdTerritories: oc
    .route({
      method: 'GET',
      path: '/v1/endUserLicenseAgreements/{id}/territories',
      tags: ['EndUserLicenseAgreements'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[territories]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('currency')),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(TerritoriesResponseSchema),
  getV1FinanceReports: oc
    .route({
      method: 'GET',
      path: '/v1/financeReports',
      tags: ['FinanceReports'],
      successDescription: 'List of FinanceReports',
    })
    .input(
      z.object({
        'filter[regionCode]': z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
        'filter[reportDate]': z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
        'filter[reportType]': z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['FINANCIAL', 'FINANCE_DETAIL'])),
          ),
        ),
        'filter[vendorNumber]': z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
      }),
    ),
  getV1GameCenterEnabledVersionsIdCompatibleVersions: oc
    .route({
      method: 'GET',
      path: '/v1/gameCenterEnabledVersions/{id}/compatibleVersions',
      tags: ['GameCenterEnabledVersions'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'filter[platform]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['IOS', 'MAC_OS', 'TV_OS'])),
            ),
          )
          .exactOptional(),
        'filter[versionString]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[app]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[id]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['versionString', '-versionString'])),
            ),
          )
          .exactOptional(),
        'fields[gameCenterEnabledVersions]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum(['app', 'compatibleVersions', 'iconAsset', 'platform', 'versionString']),
              ),
            ),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['app', 'compatibleVersions'])),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(GameCenterEnabledVersionsResponseSchema),
  getV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions: oc
    .route({
      method: 'GET',
      path: '/v1/gameCenterEnabledVersions/{id}/relationships/compatibleVersions',
      tags: ['GameCenterEnabledVersions'],
      successDescription: 'List of related linkages',
    })
    .input(
      z.object({
        id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema),
  postV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions: oc
    .route({
      method: 'POST',
      path: '/v1/gameCenterEnabledVersions/{id}/relationships/compatibleVersions',
      tags: ['GameCenterEnabledVersions'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('gameCenterEnabledVersions') })),
      }),
    ),
  deleteV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions: oc
    .route({
      method: 'DELETE',
      path: '/v1/gameCenterEnabledVersions/{id}/relationships/compatibleVersions',
      tags: ['GameCenterEnabledVersions'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('gameCenterEnabledVersions') })),
      }),
    ),
  patchV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions: oc
    .route({
      method: 'PATCH',
      path: '/v1/gameCenterEnabledVersions/{id}/relationships/compatibleVersions',
      tags: ['GameCenterEnabledVersions'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('gameCenterEnabledVersions') })),
      }),
    ),
  postV1IdfaDeclarations: oc
    .route({
      method: 'POST',
      path: '/v1/idfaDeclarations',
      tags: ['IdfaDeclarations'],
      successStatus: 201,
      successDescription: 'Single IdfaDeclaration',
    })
    .input(IdfaDeclarationCreateRequestSchema)
    .output(IdfaDeclarationResponseSchema),
  deleteV1IdfaDeclarationsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/idfaDeclarations/{id}',
      tags: ['IdfaDeclarations'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(z.object({ id: z.string() })),
  patchV1IdfaDeclarationsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/idfaDeclarations/{id}',
      tags: ['IdfaDeclarations'],
      successDescription: 'Single IdfaDeclaration',
    })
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
    .output(IdfaDeclarationResponseSchema),
  getV1InAppPurchasesId: oc
    .route({
      method: 'GET',
      path: '/v1/inAppPurchases/{id}',
      tags: ['InAppPurchases'],
      successDescription: 'Single InAppPurchase',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[inAppPurchases]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state'])),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('apps')),
            ),
          )
          .exactOptional(),
        'limit[apps]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
      }),
    )
    .output(InAppPurchaseResponseSchema),
  getV1PreReleaseVersions: oc
    .route({
      method: 'GET',
      path: '/v1/preReleaseVersions',
      tags: ['PreReleaseVersions'],
      successDescription: 'List of PreReleaseVersions',
    })
    .input(
      z.object({
        'filter[builds.expired]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[builds.processingState]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['PROCESSING', 'FAILED', 'INVALID', 'VALID'])),
            ),
          )
          .exactOptional(),
        'filter[platform]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['IOS', 'MAC_OS', 'TV_OS'])),
            ),
          )
          .exactOptional(),
        'filter[version]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[app]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[builds]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['version', '-version'])),
            ),
          )
          .exactOptional(),
        'fields[preReleaseVersions]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['app', 'builds', 'platform', 'version'])),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['app', 'builds'])),
            ),
          )
          .exactOptional(),
        'fields[builds]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'limit[builds]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
      }),
    )
    .output(PreReleaseVersionsResponseSchema),
  getV1PreReleaseVersionsId: oc
    .route({
      method: 'GET',
      path: '/v1/preReleaseVersions/{id}',
      tags: ['PreReleaseVersions'],
      successDescription: 'Single PrereleaseVersion',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[preReleaseVersions]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['app', 'builds', 'platform', 'version'])),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['app', 'builds'])),
            ),
          )
          .exactOptional(),
        'fields[builds]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'limit[builds]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
      }),
    )
    .output(PrereleaseVersionResponseSchema),
  getV1PreReleaseVersionsIdApp: oc
    .route({
      method: 'GET',
      path: '/v1/preReleaseVersions/{id}/app',
      tags: ['PreReleaseVersions'],
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AppResponseSchema),
  getV1PreReleaseVersionsIdBuilds: oc
    .route({
      method: 'GET',
      path: '/v1/preReleaseVersions/{id}/builds',
      tags: ['PreReleaseVersions'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[builds]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(BuildsResponseSchema),
  getV1Profiles: oc
    .route({
      method: 'GET',
      path: '/v1/profiles',
      tags: ['Profiles'],
      successDescription: 'List of Profiles',
    })
    .input(
      z.object({
        'filter[name]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[profileState]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['ACTIVE', 'INVALID'])),
            ),
          )
          .exactOptional(),
        'filter[profileType]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'filter[id]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[profiles]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['bundleId', 'certificates', 'devices'])),
            ),
          )
          .exactOptional(),
        'fields[certificates]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[devices]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum(['addedDate', 'deviceClass', 'model', 'name', 'platform', 'status', 'udid']),
              ),
            ),
          )
          .exactOptional(),
        'fields[bundleIds]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'app',
                  'bundleIdCapabilities',
                  'identifier',
                  'name',
                  'platform',
                  'profiles',
                  'seedId',
                ]),
              ),
            ),
          )
          .exactOptional(),
        'limit[certificates]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[devices]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
      }),
    )
    .output(ProfilesResponseSchema),
  postV1Profiles: oc
    .route({
      method: 'POST',
      path: '/v1/profiles',
      tags: ['Profiles'],
      successStatus: 201,
      successDescription: 'Single Profile',
    })
    .input(ProfileCreateRequestSchema)
    .output(ProfileResponseSchema),
  getV1ProfilesId: oc
    .route({
      method: 'GET',
      path: '/v1/profiles/{id}',
      tags: ['Profiles'],
      successDescription: 'Single Profile',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[profiles]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['bundleId', 'certificates', 'devices'])),
            ),
          )
          .exactOptional(),
        'fields[certificates]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'fields[devices]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum(['addedDate', 'deviceClass', 'model', 'name', 'platform', 'status', 'udid']),
              ),
            ),
          )
          .exactOptional(),
        'fields[bundleIds]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'app',
                  'bundleIdCapabilities',
                  'identifier',
                  'name',
                  'platform',
                  'profiles',
                  'seedId',
                ]),
              ),
            ),
          )
          .exactOptional(),
        'limit[certificates]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[devices]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
      }),
    )
    .output(ProfileResponseSchema),
  deleteV1ProfilesId: oc
    .route({
      method: 'DELETE',
      path: '/v1/profiles/{id}',
      tags: ['Profiles'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(z.object({ id: z.string() })),
  getV1ProfilesIdBundleId: oc
    .route({
      method: 'GET',
      path: '/v1/profiles/{id}/bundleId',
      tags: ['Profiles'],
      successDescription: 'Related resource',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[bundleIds]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'app',
                  'bundleIdCapabilities',
                  'identifier',
                  'name',
                  'platform',
                  'profiles',
                  'seedId',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(BundleIdResponseSchema),
  getV1ProfilesIdCertificates: oc
    .route({
      method: 'GET',
      path: '/v1/profiles/{id}/certificates',
      tags: ['Profiles'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[certificates]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(CertificatesResponseSchema),
  getV1ProfilesIdDevices: oc
    .route({
      method: 'GET',
      path: '/v1/profiles/{id}/devices',
      tags: ['Profiles'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[devices]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum(['addedDate', 'deviceClass', 'model', 'name', 'platform', 'status', 'udid']),
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(DevicesResponseSchema),
  postV1RoutingAppCoverages: oc
    .route({
      method: 'POST',
      path: '/v1/routingAppCoverages',
      tags: ['RoutingAppCoverages'],
      successStatus: 201,
      successDescription: 'Single RoutingAppCoverage',
    })
    .input(RoutingAppCoverageCreateRequestSchema)
    .output(RoutingAppCoverageResponseSchema),
  getV1RoutingAppCoveragesId: oc
    .route({
      method: 'GET',
      path: '/v1/routingAppCoverages/{id}',
      tags: ['RoutingAppCoverages'],
      successDescription: 'Single RoutingAppCoverage',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[routingAppCoverages]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'appStoreVersion',
                  'assetDeliveryState',
                  'fileName',
                  'fileSize',
                  'sourceFileChecksum',
                  'uploadOperations',
                  'uploaded',
                ]),
              ),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('appStoreVersion')),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(RoutingAppCoverageResponseSchema),
  deleteV1RoutingAppCoveragesId: oc
    .route({
      method: 'DELETE',
      path: '/v1/routingAppCoverages/{id}',
      tags: ['RoutingAppCoverages'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(z.object({ id: z.string() })),
  patchV1RoutingAppCoveragesId: oc
    .route({
      method: 'PATCH',
      path: '/v1/routingAppCoverages/{id}',
      tags: ['RoutingAppCoverages'],
      successDescription: 'Single RoutingAppCoverage',
    })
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
    .output(RoutingAppCoverageResponseSchema),
  getV1SalesReports: oc
    .route({
      method: 'GET',
      path: '/v1/salesReports',
      tags: ['SalesReports'],
      successDescription: 'List of SalesReports',
    })
    .input(
      z.object({
        'filter[frequency]': z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY'])),
          ),
        ),
        'filter[reportDate]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[reportSubType]': z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['SUMMARY', 'DETAILED', 'OPT_IN'])),
          ),
        ),
        'filter[reportType]': z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'SALES',
                'PRE_ORDER',
                'NEWSSTAND',
                'SUBSCRIPTION',
                'SUBSCRIPTION_EVENT',
                'SUBSCRIBER',
              ]),
            ),
          ),
        ),
        'filter[vendorNumber]': z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
        'filter[version]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    ),
  getV1Territories: oc
    .route({
      method: 'GET',
      path: '/v1/territories',
      tags: ['Territories'],
      successDescription: 'List of Territories',
    })
    .input(
      z.object({
        'fields[territories]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('currency')),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(TerritoriesResponseSchema),
  getV1UserInvitations: oc
    .route({
      method: 'GET',
      path: '/v1/userInvitations',
      tags: ['UserInvitations'],
      successDescription: 'List of UserInvitations',
    })
    .input(
      z.object({
        'filter[email]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[roles]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'filter[visibleApps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['email', '-email', 'lastName', '-lastName'])),
            ),
          )
          .exactOptional(),
        'fields[userInvitations]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('visibleApps')),
            ),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'limit[visibleApps]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
      }),
    )
    .output(UserInvitationsResponseSchema),
  postV1UserInvitations: oc
    .route({
      method: 'POST',
      path: '/v1/userInvitations',
      tags: ['UserInvitations'],
      successStatus: 201,
      successDescription: 'Single UserInvitation',
    })
    .input(UserInvitationCreateRequestSchema)
    .output(UserInvitationResponseSchema),
  getV1UserInvitationsId: oc
    .route({
      method: 'GET',
      path: '/v1/userInvitations/{id}',
      tags: ['UserInvitations'],
      successDescription: 'Single UserInvitation',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[userInvitations]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('visibleApps')),
            ),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'limit[visibleApps]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
      }),
    )
    .output(UserInvitationResponseSchema),
  deleteV1UserInvitationsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/userInvitations/{id}',
      tags: ['UserInvitations'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(z.object({ id: z.string() })),
  getV1UserInvitationsIdVisibleApps: oc
    .route({
      method: 'GET',
      path: '/v1/userInvitations/{id}/visibleApps',
      tags: ['UserInvitations'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(AppsResponseSchema),
  getV1Users: oc
    .route({
      method: 'GET',
      path: '/v1/users',
      tags: ['Users'],
      successDescription: 'List of Users',
    })
    .input(
      z.object({
        'filter[roles]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'filter[username]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        'filter[visibleApps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['lastName', '-lastName', 'username', '-username'])),
            ),
          )
          .exactOptional(),
        'fields[users]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'allAppsVisible',
                  'firstName',
                  'lastName',
                  'provisioningAllowed',
                  'roles',
                  'username',
                  'visibleApps',
                ]),
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('visibleApps')),
            ),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'limit[visibleApps]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
      }),
    )
    .output(UsersResponseSchema),
  getV1UsersId: oc
    .route({
      method: 'GET',
      path: '/v1/users/{id}',
      tags: ['Users'],
      successDescription: 'Single User',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[users]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'allAppsVisible',
                  'firstName',
                  'lastName',
                  'provisioningAllowed',
                  'roles',
                  'username',
                  'visibleApps',
                ]),
              ),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('visibleApps')),
            ),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        'limit[visibleApps]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
      }),
    )
    .output(UserResponseSchema),
  deleteV1UsersId: oc
    .route({
      method: 'DELETE',
      path: '/v1/users/{id}',
      tags: ['Users'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(z.object({ id: z.string() })),
  patchV1UsersId: oc
    .route({
      method: 'PATCH',
      path: '/v1/users/{id}',
      tags: ['Users'],
      successDescription: 'Single User',
    })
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
    .output(UserResponseSchema),
  getV1UsersIdRelationshipsVisibleApps: oc
    .route({
      method: 'GET',
      path: '/v1/users/{id}/relationships/visibleApps',
      tags: ['Users'],
      successDescription: 'List of related linkages',
    })
    .input(
      z.object({
        id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(UserVisibleAppsLinkagesResponseSchema),
  postV1UsersIdRelationshipsVisibleApps: oc
    .route({
      method: 'POST',
      path: '/v1/users/{id}/relationships/visibleApps',
      tags: ['Users'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('apps') })),
      }),
    ),
  deleteV1UsersIdRelationshipsVisibleApps: oc
    .route({
      method: 'DELETE',
      path: '/v1/users/{id}/relationships/visibleApps',
      tags: ['Users'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('apps') })),
      }),
    ),
  patchV1UsersIdRelationshipsVisibleApps: oc
    .route({
      method: 'PATCH',
      path: '/v1/users/{id}/relationships/visibleApps',
      tags: ['Users'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(
      z.object({
        id: z.string(),
        data: z.array(z.object({ id: z.string(), type: z.literal('apps') })),
      }),
    ),
  getV1UsersIdVisibleApps: oc
    .route({
      method: 'GET',
      path: '/v1/users/{id}/visibleApps',
      tags: ['Users'],
      successDescription: 'List of related resources',
    })
    .input(
      z.object({
        id: z.string(),
        'fields[apps]': z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    )
    .output(AppsResponseSchema),
}

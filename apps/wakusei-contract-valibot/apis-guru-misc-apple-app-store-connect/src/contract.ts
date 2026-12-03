import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        id: v.string(),
        data: v.object({
          attributes: v.optional(
            v.partial(
              v.object({
                alcoholTobaccoOrDrugUseOrReferences: v.picklist([
                  'NONE',
                  'INFREQUENT_OR_MILD',
                  'FREQUENT_OR_INTENSE',
                ]),
                contests: v.picklist(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
                gambling: v.boolean(),
                gamblingAndContests: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
                gamblingSimulated: v.picklist([
                  'NONE',
                  'INFREQUENT_OR_MILD',
                  'FREQUENT_OR_INTENSE',
                ]),
                horrorOrFearThemes: v.picklist([
                  'NONE',
                  'INFREQUENT_OR_MILD',
                  'FREQUENT_OR_INTENSE',
                ]),
                kidsAgeBand: KidsAgeBandSchema,
                matureOrSuggestiveThemes: v.picklist([
                  'NONE',
                  'INFREQUENT_OR_MILD',
                  'FREQUENT_OR_INTENSE',
                ]),
                medicalOrTreatmentInformation: v.picklist([
                  'NONE',
                  'INFREQUENT_OR_MILD',
                  'FREQUENT_OR_INTENSE',
                ]),
                profanityOrCrudeHumor: v.picklist([
                  'NONE',
                  'INFREQUENT_OR_MILD',
                  'FREQUENT_OR_INTENSE',
                ]),
                seventeenPlus: v.boolean(),
                sexualContentGraphicAndNudity: v.picklist([
                  'NONE',
                  'INFREQUENT_OR_MILD',
                  'FREQUENT_OR_INTENSE',
                ]),
                sexualContentOrNudity: v.picklist([
                  'NONE',
                  'INFREQUENT_OR_MILD',
                  'FREQUENT_OR_INTENSE',
                ]),
                unrestrictedWebAccess: v.boolean(),
                violenceCartoonOrFantasy: v.picklist([
                  'NONE',
                  'INFREQUENT_OR_MILD',
                  'FREQUENT_OR_INTENSE',
                ]),
                violenceRealistic: v.picklist([
                  'NONE',
                  'INFREQUENT_OR_MILD',
                  'FREQUENT_OR_INTENSE',
                ]),
                violenceRealisticProlongedGraphicOrSadistic: v.picklist([
                  'NONE',
                  'INFREQUENT_OR_MILD',
                  'FREQUENT_OR_INTENSE',
                ]),
              }),
            ),
          ),
          id: v.string(),
          type: v.literal('ageRatingDeclarations'),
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
      v.object({
        'filter[platforms]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['IOS', 'MAC_OS', 'TV_OS'])),
          ),
        ),
        'exists[parent]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'fields[appCategories]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['parent', 'subcategories'])),
          ),
        ),
        'limit[subcategories]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[appCategories]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['parent', 'subcategories'])),
          ),
        ),
        'limit[subcategories]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[appCategories]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[appCategories]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        'filter[platform]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['IOS', 'MAC_OS', 'TV_OS'])),
          ),
        ),
        'filter[app]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[builds]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'fields[appEncryptionDeclarations]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('app')),
          ),
        ),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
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
      v.object({
        id: v.string(),
        'fields[appEncryptionDeclarations]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('app')),
          ),
        ),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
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
      v.object({
        id: v.string(),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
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
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('builds') })),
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
      v.object({
        id: v.string(),
        'fields[appInfoLocalizations]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appInfo',
                'locale',
                'name',
                'privacyPolicyText',
                'privacyPolicyUrl',
                'subtitle',
              ]),
            ),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('appInfo')),
          ),
        ),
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
    .input(v.object({ id: v.string() })),
  patchV1AppInfoLocalizationsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/appInfoLocalizations/{id}',
      tags: ['AppInfoLocalizations'],
      successDescription: 'Single AppInfoLocalization',
    })
    .input(
      v.object({
        id: v.string(),
        data: v.object({
          attributes: v.optional(
            v.partial(
              v.object({
                name: v.string(),
                privacyPolicyText: v.string(),
                privacyPolicyUrl: v.string(),
                subtitle: v.string(),
              }),
            ),
          ),
          id: v.string(),
          type: v.literal('appInfoLocalizations'),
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
      v.object({
        id: v.string(),
        'fields[appInfos]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[ageRatingDeclarations]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[appCategories]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
          ),
        ),
        'fields[appInfoLocalizations]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appInfo',
                'locale',
                'name',
                'privacyPolicyText',
                'privacyPolicyUrl',
                'subtitle',
              ]),
            ),
          ),
        ),
        'limit[appInfoLocalizations]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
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
      v.object({
        id: v.string(),
        data: v.object({
          id: v.string(),
          relationships: v.optional(
            v.partial(
              v.object({
                primaryCategory: v.partial(
                  v.object({
                    data: v.object({ id: v.string(), type: v.literal('appCategories') }),
                  }),
                ),
                primarySubcategoryOne: v.partial(
                  v.object({
                    data: v.object({ id: v.string(), type: v.literal('appCategories') }),
                  }),
                ),
                primarySubcategoryTwo: v.partial(
                  v.object({
                    data: v.object({ id: v.string(), type: v.literal('appCategories') }),
                  }),
                ),
                secondaryCategory: v.partial(
                  v.object({
                    data: v.object({ id: v.string(), type: v.literal('appCategories') }),
                  }),
                ),
                secondarySubcategoryOne: v.partial(
                  v.object({
                    data: v.object({ id: v.string(), type: v.literal('appCategories') }),
                  }),
                ),
                secondarySubcategoryTwo: v.partial(
                  v.object({
                    data: v.object({ id: v.string(), type: v.literal('appCategories') }),
                  }),
                ),
              }),
            ),
          ),
          type: v.literal('appInfos'),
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
      v.object({
        id: v.string(),
        'fields[ageRatingDeclarations]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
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
      v.object({
        id: v.string(),
        'filter[locale]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'fields[appInfos]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[appInfoLocalizations]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appInfo',
                'locale',
                'name',
                'privacyPolicyText',
                'privacyPolicyUrl',
                'subtitle',
              ]),
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('appInfo')),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[appCategories]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[appCategories]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[appCategories]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[appCategories]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[appCategories]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[appCategories]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[appPreOrders]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('app')),
          ),
        ),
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
    .input(v.object({ id: v.string() })),
  patchV1AppPreOrdersId: oc
    .route({
      method: 'PATCH',
      path: '/v1/appPreOrders/{id}',
      tags: ['AppPreOrders'],
      successDescription: 'Single AppPreOrder',
    })
    .input(
      v.object({
        id: v.string(),
        data: v.object({
          attributes: v.optional(
            v.partial(
              v.object({
                appReleaseDate: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
              }),
            ),
          ),
          id: v.string(),
          type: v.literal('appPreOrders'),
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
      v.object({
        id: v.string(),
        'fields[appPreviewSets]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['appPreviews', 'appStoreVersionLocalization', 'previewType'])),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['appPreviews', 'appStoreVersionLocalization'])),
          ),
        ),
        'fields[appPreviews]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'limit[appPreviews]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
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
    .input(v.object({ id: v.string() })),
  getV1AppPreviewSetsIdAppPreviews: oc
    .route({
      method: 'GET',
      path: '/v1/appPreviewSets/{id}/appPreviews',
      tags: ['AppPreviewSets'],
      successDescription: 'List of related resources',
    })
    .input(
      v.object({
        id: v.string(),
        'fields[appPreviews]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[appPreviewSets]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['appPreviews', 'appStoreVersionLocalization', 'previewType'])),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('appPreviewSet')),
          ),
        ),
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
      v.object({
        id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('appPreviews') })),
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
      v.object({
        id: v.string(),
        'fields[appPreviews]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('appPreviewSet')),
          ),
        ),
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
    .input(v.object({ id: v.string() })),
  patchV1AppPreviewsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/appPreviews/{id}',
      tags: ['AppPreviews'],
      successDescription: 'Single AppPreview',
    })
    .input(
      v.object({
        id: v.string(),
        data: v.object({
          attributes: v.optional(
            v.partial(
              v.object({
                previewFrameTimeCode: v.string(),
                sourceFileChecksum: v.string(),
                uploaded: v.boolean(),
              }),
            ),
          ),
          id: v.string(),
          type: v.literal('appPreviews'),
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
      v.object({
        'filter[priceTier]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[territory]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'fields[appPricePoints]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['priceTier', 'territory'])),
          ),
        ),
        'fields[territories]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('currency')),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[appPricePoints]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['priceTier', 'territory'])),
          ),
        ),
        'fields[territories]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('currency')),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[territories]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('currency')),
          ),
        ),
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
      v.object({
        'filter[id]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'fields[appPriceTiers]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('pricePoints')),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('pricePoints')),
          ),
        ),
        'fields[appPricePoints]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
          ),
        ),
        'limit[pricePoints]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[appPriceTiers]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('pricePoints')),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('pricePoints')),
          ),
        ),
        'fields[appPricePoints]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
          ),
        ),
        'limit[pricePoints]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[appPricePoints]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[appPrices]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'priceTier'])),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'priceTier'])),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[appScreenshotSets]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appScreenshots',
                'appStoreVersionLocalization',
                'screenshotDisplayType',
              ]),
            ),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['appScreenshots', 'appStoreVersionLocalization'])),
          ),
        ),
        'fields[appScreenshots]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'limit[appScreenshots]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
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
    .input(v.object({ id: v.string() })),
  getV1AppScreenshotSetsIdAppScreenshots: oc
    .route({
      method: 'GET',
      path: '/v1/appScreenshotSets/{id}/appScreenshots',
      tags: ['AppScreenshotSets'],
      successDescription: 'List of related resources',
    })
    .input(
      v.object({
        id: v.string(),
        'fields[appScreenshotSets]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appScreenshots',
                'appStoreVersionLocalization',
                'screenshotDisplayType',
              ]),
            ),
          ),
        ),
        'fields[appScreenshots]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('appScreenshotSet')),
          ),
        ),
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
      v.object({
        id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('appScreenshots') })),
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
      v.object({
        id: v.string(),
        'fields[appScreenshots]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('appScreenshotSet')),
          ),
        ),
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
    .input(v.object({ id: v.string() })),
  patchV1AppScreenshotsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/appScreenshots/{id}',
      tags: ['AppScreenshots'],
      successDescription: 'Single AppScreenshot',
    })
    .input(
      v.object({
        id: v.string(),
        data: v.object({
          attributes: v.optional(
            v.partial(v.object({ sourceFileChecksum: v.string(), uploaded: v.boolean() })),
          ),
          id: v.string(),
          type: v.literal('appScreenshots'),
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
      v.object({
        id: v.string(),
        'fields[appStoreReviewAttachments]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('appStoreReviewDetail')),
          ),
        ),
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
    .input(v.object({ id: v.string() })),
  patchV1AppStoreReviewAttachmentsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/appStoreReviewAttachments/{id}',
      tags: ['AppStoreReviewAttachments'],
      successDescription: 'Single AppStoreReviewAttachment',
    })
    .input(
      v.object({
        id: v.string(),
        data: v.object({
          attributes: v.optional(
            v.partial(v.object({ sourceFileChecksum: v.string(), uploaded: v.boolean() })),
          ),
          id: v.string(),
          type: v.literal('appStoreReviewAttachments'),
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
      v.object({
        id: v.string(),
        'fields[appStoreReviewDetails]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['appStoreReviewAttachments', 'appStoreVersion'])),
          ),
        ),
        'fields[appStoreReviewAttachments]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'limit[appStoreReviewAttachments]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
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
      v.object({
        id: v.string(),
        data: v.object({
          attributes: v.optional(
            v.partial(
              v.object({
                contactEmail: v.string(),
                contactFirstName: v.string(),
                contactLastName: v.string(),
                contactPhone: v.string(),
                demoAccountName: v.string(),
                demoAccountPassword: v.string(),
                demoAccountRequired: v.boolean(),
                notes: v.string(),
              }),
            ),
          ),
          id: v.string(),
          type: v.literal('appStoreReviewDetails'),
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
      v.object({
        id: v.string(),
        'fields[appStoreReviewDetails]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[appStoreReviewAttachments]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('appStoreReviewDetail')),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[appStoreVersionLocalizations]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['appPreviewSets', 'appScreenshotSets', 'appStoreVersion'])),
          ),
        ),
        'fields[appScreenshotSets]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appScreenshots',
                'appStoreVersionLocalization',
                'screenshotDisplayType',
              ]),
            ),
          ),
        ),
        'fields[appPreviewSets]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['appPreviews', 'appStoreVersionLocalization', 'previewType'])),
          ),
        ),
        'limit[appPreviewSets]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
        'limit[appScreenshotSets]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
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
    .input(v.object({ id: v.string() })),
  patchV1AppStoreVersionLocalizationsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/appStoreVersionLocalizations/{id}',
      tags: ['AppStoreVersionLocalizations'],
      successDescription: 'Single AppStoreVersionLocalization',
    })
    .input(
      v.object({
        id: v.string(),
        data: v.object({
          attributes: v.optional(
            v.partial(
              v.object({
                description: v.string(),
                keywords: v.string(),
                marketingUrl: v.pipe(v.string(), v.url()),
                promotionalText: v.string(),
                supportUrl: v.pipe(v.string(), v.url()),
                whatsNew: v.string(),
              }),
            ),
          ),
          id: v.string(),
          type: v.literal('appStoreVersionLocalizations'),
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
      v.object({
        id: v.string(),
        'filter[previewType]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[appStoreVersionLocalizations]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[appPreviews]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[appPreviewSets]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['appPreviews', 'appStoreVersionLocalization', 'previewType'])),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['appPreviews', 'appStoreVersionLocalization'])),
          ),
        ),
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
      v.object({
        id: v.string(),
        'filter[screenshotDisplayType]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[appStoreVersionLocalizations]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[appScreenshotSets]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appScreenshots',
                'appStoreVersionLocalization',
                'screenshotDisplayType',
              ]),
            ),
          ),
        ),
        'fields[appScreenshots]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['appScreenshots', 'appStoreVersionLocalization'])),
          ),
        ),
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
    .input(v.object({ id: v.string() })),
  patchV1AppStoreVersionPhasedReleasesId: oc
    .route({
      method: 'PATCH',
      path: '/v1/appStoreVersionPhasedReleases/{id}',
      tags: ['AppStoreVersionPhasedReleases'],
      successDescription: 'Single AppStoreVersionPhasedRelease',
    })
    .input(
      v.object({
        id: v.string(),
        data: v.object({
          attributes: v.optional(
            v.partial(v.object({ phasedReleaseState: PhasedReleaseStateSchema })),
          ),
          id: v.string(),
          type: v.literal('appStoreVersionPhasedReleases'),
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
    .input(v.object({ id: v.string() })),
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
      v.object({
        id: v.string(),
        'fields[appStoreVersions]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[appStoreVersionLocalizations]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[idfaDeclarations]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appStoreVersion',
                'attributesActionWithPreviousAd',
                'attributesAppInstallationToPreviousAd',
                'honorsLimitedAdTracking',
                'servesAds',
              ]),
            ),
          ),
        ),
        'fields[routingAppCoverages]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[appStoreVersionPhasedReleases]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appStoreVersion',
                'currentDayNumber',
                'phasedReleaseState',
                'startDate',
                'totalPauseDuration',
              ]),
            ),
          ),
        ),
        'fields[ageRatingDeclarations]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[appStoreReviewDetails]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[builds]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[appStoreVersionSubmissions]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('appStoreVersion')),
          ),
        ),
        'limit[appStoreVersionLocalizations]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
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
    .input(v.object({ id: v.string() })),
  patchV1AppStoreVersionsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/appStoreVersions/{id}',
      tags: ['AppStoreVersions'],
      successDescription: 'Single AppStoreVersion',
    })
    .input(
      v.object({
        id: v.string(),
        data: v.object({
          attributes: v.optional(
            v.partial(
              v.object({
                copyright: v.string(),
                downloadable: v.boolean(),
                earliestReleaseDate: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                releaseType: v.picklist(['MANUAL', 'AFTER_APPROVAL', 'SCHEDULED']),
                usesIdfa: v.boolean(),
                versionString: v.string(),
              }),
            ),
          ),
          id: v.string(),
          relationships: v.optional(
            v.partial(
              v.object({
                build: v.partial(
                  v.object({ data: v.object({ id: v.string(), type: v.literal('builds') }) }),
                ),
              }),
            ),
          ),
          type: v.literal('appStoreVersions'),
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
      v.object({
        id: v.string(),
        'fields[ageRatingDeclarations]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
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
      v.object({
        id: v.string(),
        'fields[appStoreReviewDetails]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[appStoreVersions]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[appStoreReviewAttachments]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['appStoreReviewAttachments', 'appStoreVersion'])),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[appStoreVersionLocalizations]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[appStoreVersionPhasedReleases]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appStoreVersion',
                'currentDayNumber',
                'phasedReleaseState',
                'startDate',
                'totalPauseDuration',
              ]),
            ),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[appStoreVersions]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[appStoreVersionSubmissions]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('appStoreVersion')),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('appStoreVersion')),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[builds]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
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
      v.object({
        id: v.string(),
        'fields[idfaDeclarations]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appStoreVersion',
                'attributesActionWithPreviousAd',
                'attributesAppInstallationToPreviousAd',
                'honorsLimitedAdTracking',
                'servesAds',
              ]),
            ),
          ),
        ),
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
    .input(v.object({ id: v.string() }))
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
      v.object({ id: v.string(), data: v.object({ id: v.string(), type: v.literal('builds') }) }),
    ),
  getV1AppStoreVersionsIdRoutingAppCoverage: oc
    .route({
      method: 'GET',
      path: '/v1/appStoreVersions/{id}/routingAppCoverage',
      tags: ['AppStoreVersions'],
      successDescription: 'Related resource',
    })
    .input(
      v.object({
        id: v.string(),
        'fields[routingAppCoverages]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
      }),
    )
    .output(RoutingAppCoverageResponseSchema),
  getV1Apps: oc
    .route({ method: 'GET', path: '/v1/apps', tags: ['Apps'], successDescription: 'List of Apps' })
    .input(
      v.object({
        'filter[appStoreVersions.appStoreState]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'filter[appStoreVersions.platform]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['IOS', 'MAC_OS', 'TV_OS'])),
          ),
        ),
        'filter[bundleId]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[name]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[sku]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[appStoreVersions]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[id]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'exists[gameCenterEnabledVersions]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['bundleId', '-bundleId', 'name', '-name', 'sku', '-sku'])),
          ),
        ),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[betaGroups]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[perfPowerMetrics]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['deviceType', 'metricType', 'platform'])),
          ),
        ),
        'fields[appInfos]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[appPreOrders]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
          ),
        ),
        'fields[preReleaseVersions]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'builds', 'platform', 'version'])),
          ),
        ),
        'fields[appPrices]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'priceTier'])),
          ),
        ),
        'fields[inAppPurchases]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state']),
            ),
          ),
        ),
        'fields[betaAppReviewDetails]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[territories]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('currency')),
          ),
        ),
        'fields[gameCenterEnabledVersions]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['app', 'compatibleVersions', 'iconAsset', 'platform', 'versionString']),
            ),
          ),
        ),
        'fields[appStoreVersions]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[builds]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[betaAppLocalizations]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[betaLicenseAgreements]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['agreementText', 'app'])),
          ),
        ),
        'fields[endUserLicenseAgreements]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['agreementText', 'app', 'territories'])),
          ),
        ),
        'limit[appInfos]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
        'limit[appStoreVersions]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
        'limit[availableTerritories]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
        'limit[betaAppLocalizations]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
        'limit[betaGroups]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
        'limit[builds]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
        'limit[gameCenterEnabledVersions]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
        'limit[inAppPurchases]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
        'limit[preReleaseVersions]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
        'limit[prices]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[betaGroups]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[perfPowerMetrics]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['deviceType', 'metricType', 'platform'])),
          ),
        ),
        'fields[appInfos]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[appPreOrders]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
          ),
        ),
        'fields[preReleaseVersions]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'builds', 'platform', 'version'])),
          ),
        ),
        'fields[appPrices]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'priceTier'])),
          ),
        ),
        'fields[inAppPurchases]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state']),
            ),
          ),
        ),
        'fields[betaAppReviewDetails]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[territories]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('currency')),
          ),
        ),
        'fields[gameCenterEnabledVersions]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['app', 'compatibleVersions', 'iconAsset', 'platform', 'versionString']),
            ),
          ),
        ),
        'fields[appStoreVersions]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[builds]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[betaAppLocalizations]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[betaLicenseAgreements]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['agreementText', 'app'])),
          ),
        ),
        'fields[endUserLicenseAgreements]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['agreementText', 'app', 'territories'])),
          ),
        ),
        'limit[appInfos]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
        'limit[appStoreVersions]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
        'limit[availableTerritories]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
        'limit[betaAppLocalizations]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
        'limit[betaGroups]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
        'limit[builds]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
        'limit[gameCenterEnabledVersions]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
        'limit[inAppPurchases]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
        'limit[preReleaseVersions]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
        'limit[prices]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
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
      v.object({
        id: v.string(),
        data: v.object({
          attributes: v.optional(
            v.partial(
              v.object({
                availableInNewTerritories: v.boolean(),
                bundleId: v.string(),
                contentRightsDeclaration: v.picklist([
                  'DOES_NOT_USE_THIRD_PARTY_CONTENT',
                  'USES_THIRD_PARTY_CONTENT',
                ]),
                primaryLocale: v.string(),
              }),
            ),
          ),
          id: v.string(),
          relationships: v.optional(
            v.partial(
              v.object({
                availableTerritories: v.partial(
                  v.object({
                    data: v.array(v.object({ id: v.string(), type: v.literal('territories') })),
                  }),
                ),
                prices: v.partial(
                  v.object({
                    data: v.array(v.object({ id: v.string(), type: v.literal('appPrices') })),
                  }),
                ),
              }),
            ),
          ),
          type: v.literal('apps'),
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
      v.object({
        id: v.string(),
        'fields[ageRatingDeclarations]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[appInfos]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[appCategories]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
          ),
        ),
        'fields[appInfoLocalizations]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appInfo',
                'locale',
                'name',
                'privacyPolicyText',
                'privacyPolicyUrl',
                'subtitle',
              ]),
            ),
          ),
        ),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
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
      v.object({
        id: v.string(),
        'filter[appStoreState]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'filter[platform]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['IOS', 'MAC_OS', 'TV_OS'])),
          ),
        ),
        'filter[versionString]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[id]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'fields[idfaDeclarations]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appStoreVersion',
                'attributesActionWithPreviousAd',
                'attributesAppInstallationToPreviousAd',
                'honorsLimitedAdTracking',
                'servesAds',
              ]),
            ),
          ),
        ),
        'fields[appStoreVersionLocalizations]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[routingAppCoverages]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[appStoreVersionPhasedReleases]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appStoreVersion',
                'currentDayNumber',
                'phasedReleaseState',
                'startDate',
                'totalPauseDuration',
              ]),
            ),
          ),
        ),
        'fields[ageRatingDeclarations]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[appStoreReviewDetails]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[appStoreVersions]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[builds]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[appStoreVersionSubmissions]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('appStoreVersion')),
          ),
        ),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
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
      v.object({
        id: v.string(),
        'fields[territories]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('currency')),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[betaAppLocalizations]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[betaAppReviewDetails]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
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
      v.object({
        id: v.string(),
        'fields[betaGroups]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[betaLicenseAgreements]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['agreementText', 'app'])),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[builds]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[endUserLicenseAgreements]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['agreementText', 'app', 'territories'])),
          ),
        ),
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
      v.object({
        id: v.string(),
        'filter[platform]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['IOS', 'MAC_OS', 'TV_OS'])),
          ),
        ),
        'filter[versionString]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[id]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['versionString', '-versionString'])),
          ),
        ),
        'fields[gameCenterEnabledVersions]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['app', 'compatibleVersions', 'iconAsset', 'platform', 'versionString']),
            ),
          ),
        ),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'compatibleVersions'])),
          ),
        ),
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
      v.object({
        id: v.string(),
        'filter[inAppPurchaseType]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'AUTOMATICALLY_RENEWABLE_SUBSCRIPTION',
                'NON_CONSUMABLE',
                'CONSUMABLE',
                'NON_RENEWING_SUBSCRIPTION',
                'FREE_SUBSCRIPTION',
              ]),
            ),
          ),
        ),
        'filter[canBeSubmitted]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'inAppPurchaseType',
                '-inAppPurchaseType',
                'productId',
                '-productId',
                'referenceName',
                '-referenceName',
              ]),
            ),
          ),
        ),
        'fields[inAppPurchases]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state']),
            ),
          ),
        ),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('apps')),
          ),
        ),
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
      v.object({
        id: v.string(),
        'filter[deviceType]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[metricType]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'DISK',
                'HANG',
                'BATTERY',
                'LAUNCH',
                'MEMORY',
                'ANIMATION',
                'TERMINATION',
              ]),
            ),
          ),
        ),
        'filter[platform]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('IOS')),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[appPreOrders]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[preReleaseVersions]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'builds', 'platform', 'version'])),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[appPrices]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'priceTier'])),
          ),
        ),
        'fields[appPriceTiers]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('pricePoints')),
          ),
        ),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'priceTier'])),
          ),
        ),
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
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('betaTesters') })),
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
      v.object({
        'filter[locale]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[app]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'fields[betaAppLocalizations]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('app')),
          ),
        ),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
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
      v.object({
        id: v.string(),
        'fields[betaAppLocalizations]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('app')),
          ),
        ),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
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
    .input(v.object({ id: v.string() })),
  patchV1BetaAppLocalizationsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/betaAppLocalizations/{id}',
      tags: ['BetaAppLocalizations'],
      successDescription: 'Single BetaAppLocalization',
    })
    .input(
      v.object({
        id: v.string(),
        data: v.object({
          attributes: v.optional(
            v.partial(
              v.object({
                description: v.string(),
                feedbackEmail: v.string(),
                marketingUrl: v.string(),
                privacyPolicyUrl: v.string(),
                tvOsPrivacyPolicy: v.string(),
              }),
            ),
          ),
          id: v.string(),
          type: v.literal('betaAppLocalizations'),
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
      v.object({
        id: v.string(),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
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
      v.object({
        'filter[app]': v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        'fields[betaAppReviewDetails]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('app')),
          ),
        ),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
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
      v.object({
        id: v.string(),
        'fields[betaAppReviewDetails]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('app')),
          ),
        ),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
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
      v.object({
        id: v.string(),
        data: v.object({
          attributes: v.optional(
            v.partial(
              v.object({
                contactEmail: v.string(),
                contactFirstName: v.string(),
                contactLastName: v.string(),
                contactPhone: v.string(),
                demoAccountName: v.string(),
                demoAccountPassword: v.string(),
                demoAccountRequired: v.boolean(),
                notes: v.string(),
              }),
            ),
          ),
          id: v.string(),
          type: v.literal('betaAppReviewDetails'),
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
      v.object({
        id: v.string(),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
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
      v.object({
        'filter[betaReviewState]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['WAITING_FOR_REVIEW', 'IN_REVIEW', 'REJECTED', 'APPROVED'])),
          ),
        ),
        'filter[build]': v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        'fields[betaAppReviewSubmissions]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['betaReviewState', 'build'])),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('build')),
          ),
        ),
        'fields[builds]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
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
      v.object({
        id: v.string(),
        'fields[betaAppReviewSubmissions]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['betaReviewState', 'build'])),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('build')),
          ),
        ),
        'fields[builds]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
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
      v.object({
        id: v.string(),
        'fields[builds]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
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
      v.object({
        'filter[locale]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[build]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'fields[betaBuildLocalizations]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['build', 'locale', 'whatsNew'])),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('build')),
          ),
        ),
        'fields[builds]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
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
      v.object({
        id: v.string(),
        'fields[betaBuildLocalizations]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['build', 'locale', 'whatsNew'])),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('build')),
          ),
        ),
        'fields[builds]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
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
    .input(v.object({ id: v.string() })),
  patchV1BetaBuildLocalizationsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/betaBuildLocalizations/{id}',
      tags: ['BetaBuildLocalizations'],
      successDescription: 'Single BetaBuildLocalization',
    })
    .input(
      v.object({
        id: v.string(),
        data: v.object({
          attributes: v.optional(v.partial(v.object({ whatsNew: v.string() }))),
          id: v.string(),
          type: v.literal('betaBuildLocalizations'),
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
      v.object({
        id: v.string(),
        'fields[builds]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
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
      v.object({
        'filter[isInternalGroup]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[name]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[publicLink]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[publicLinkEnabled]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[publicLinkLimitEnabled]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[app]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[builds]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[id]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[betaGroups]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'betaTesters', 'builds'])),
          ),
        ),
        'fields[builds]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[betaTesters]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'limit[betaTesters]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
        'limit[builds]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(1000),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[betaGroups]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'betaTesters', 'builds'])),
          ),
        ),
        'fields[builds]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[betaTesters]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'limit[betaTesters]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
        'limit[builds]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(1000),
          ),
        ),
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
    .input(v.object({ id: v.string() })),
  patchV1BetaGroupsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/betaGroups/{id}',
      tags: ['BetaGroups'],
      successDescription: 'Single BetaGroup',
    })
    .input(
      v.object({
        id: v.string(),
        data: v.object({
          attributes: v.optional(
            v.partial(
              v.object({
                feedbackEnabled: v.boolean(),
                name: v.string(),
                publicLinkEnabled: v.boolean(),
                publicLinkLimit: v.pipe(v.number(), v.integer()),
                publicLinkLimitEnabled: v.boolean(),
              }),
            ),
          ),
          id: v.string(),
          type: v.literal('betaGroups'),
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
      v.object({
        id: v.string(),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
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
      v.object({
        id: v.string(),
        'fields[betaTesters]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[builds]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('betaTesters') })),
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
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('betaTesters') })),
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
      v.object({
        id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('builds') })),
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
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('builds') })),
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
      v.object({
        'filter[app]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'fields[betaLicenseAgreements]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['agreementText', 'app'])),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('app')),
          ),
        ),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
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
      v.object({
        id: v.string(),
        'fields[betaLicenseAgreements]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['agreementText', 'app'])),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('app')),
          ),
        ),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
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
      v.object({
        id: v.string(),
        data: v.object({
          attributes: v.optional(v.partial(v.object({ agreementText: v.string() }))),
          id: v.string(),
          type: v.literal('betaLicenseAgreements'),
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
      v.object({
        id: v.string(),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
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
      v.object({
        'filter[email]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[firstName]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[inviteType]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['EMAIL', 'PUBLIC_LINK'])),
          ),
        ),
        'filter[lastName]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[betaGroups]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[builds]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[betaTesters]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['apps', 'betaGroups', 'builds'])),
          ),
        ),
        'fields[betaGroups]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[builds]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'limit[apps]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
        'limit[betaGroups]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
        'limit[builds]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[betaTesters]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['apps', 'betaGroups', 'builds'])),
          ),
        ),
        'fields[betaGroups]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[builds]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'limit[apps]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
        'limit[betaGroups]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
        'limit[builds]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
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
    .input(v.object({ id: v.string() })),
  getV1BetaTestersIdApps: oc
    .route({
      method: 'GET',
      path: '/v1/betaTesters/{id}/apps',
      tags: ['BetaTesters'],
      successDescription: 'List of related resources',
    })
    .input(
      v.object({
        id: v.string(),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[betaGroups]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[builds]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('apps') })),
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
      v.object({
        id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('betaGroups') })),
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
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('betaGroups') })),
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
      v.object({
        id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('builds') })),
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
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('builds') })),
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
      v.object({
        'filter[build]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[id]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'fields[buildBetaDetails]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'autoNotifyEnabled',
                'build',
                'externalBuildState',
                'internalBuildState',
              ]),
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('build')),
          ),
        ),
        'fields[builds]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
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
      v.object({
        id: v.string(),
        'fields[buildBetaDetails]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'autoNotifyEnabled',
                'build',
                'externalBuildState',
                'internalBuildState',
              ]),
            ),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('build')),
          ),
        ),
        'fields[builds]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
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
      v.object({
        id: v.string(),
        data: v.object({
          attributes: v.optional(v.partial(v.object({ autoNotifyEnabled: v.boolean() }))),
          id: v.string(),
          type: v.literal('buildBetaDetails'),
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
      v.object({
        id: v.string(),
        'fields[builds]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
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
      v.object({
        'filter[betaAppReviewSubmission.betaReviewState]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['WAITING_FOR_REVIEW', 'IN_REVIEW', 'REJECTED', 'APPROVED'])),
          ),
        ),
        'filter[expired]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[preReleaseVersion.platform]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['IOS', 'MAC_OS', 'TV_OS'])),
          ),
        ),
        'filter[preReleaseVersion.version]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[processingState]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['PROCESSING', 'FAILED', 'INVALID', 'VALID'])),
          ),
        ),
        'filter[usesNonExemptEncryption]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[version]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[app]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[appStoreVersion]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[betaGroups]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[preReleaseVersion]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[id]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'preReleaseVersion',
                '-preReleaseVersion',
                'uploadedDate',
                '-uploadedDate',
                'version',
                '-version',
              ]),
            ),
          ),
        ),
        'fields[builds]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[appEncryptionDeclarations]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[betaAppReviewSubmissions]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['betaReviewState', 'build'])),
          ),
        ),
        'fields[buildBetaDetails]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'autoNotifyEnabled',
                'build',
                'externalBuildState',
                'internalBuildState',
              ]),
            ),
          ),
        ),
        'fields[buildIcons]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['iconAsset', 'iconType'])),
          ),
        ),
        'fields[perfPowerMetrics]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['deviceType', 'metricType', 'platform'])),
          ),
        ),
        'fields[preReleaseVersions]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'builds', 'platform', 'version'])),
          ),
        ),
        'fields[appStoreVersions]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[diagnosticSignatures]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['diagnosticType', 'logs', 'signature', 'weight'])),
          ),
        ),
        'fields[betaTesters]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[betaBuildLocalizations]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['build', 'locale', 'whatsNew'])),
          ),
        ),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'limit[betaBuildLocalizations]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
        'limit[icons]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
        'limit[individualTesters]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[builds]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[appEncryptionDeclarations]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[betaAppReviewSubmissions]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['betaReviewState', 'build'])),
          ),
        ),
        'fields[buildBetaDetails]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'autoNotifyEnabled',
                'build',
                'externalBuildState',
                'internalBuildState',
              ]),
            ),
          ),
        ),
        'fields[buildIcons]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['iconAsset', 'iconType'])),
          ),
        ),
        'fields[perfPowerMetrics]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['deviceType', 'metricType', 'platform'])),
          ),
        ),
        'fields[preReleaseVersions]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'builds', 'platform', 'version'])),
          ),
        ),
        'fields[appStoreVersions]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[diagnosticSignatures]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['diagnosticType', 'logs', 'signature', 'weight'])),
          ),
        ),
        'fields[betaTesters]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[betaBuildLocalizations]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['build', 'locale', 'whatsNew'])),
          ),
        ),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'limit[betaBuildLocalizations]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
        'limit[icons]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
        'limit[individualTesters]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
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
      v.object({
        id: v.string(),
        data: v.object({
          attributes: v.optional(
            v.partial(v.object({ expired: v.boolean(), usesNonExemptEncryption: v.boolean() })),
          ),
          id: v.string(),
          relationships: v.optional(
            v.partial(
              v.object({
                appEncryptionDeclaration: v.partial(
                  v.object({
                    data: v.object({
                      id: v.string(),
                      type: v.literal('appEncryptionDeclarations'),
                    }),
                  }),
                ),
              }),
            ),
          ),
          type: v.literal('builds'),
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
      v.object({
        id: v.string(),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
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
      v.object({
        id: v.string(),
        'fields[appEncryptionDeclarations]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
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
      v.object({
        id: v.string(),
        'fields[appStoreVersions]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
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
      v.object({
        id: v.string(),
        'fields[betaAppReviewSubmissions]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['betaReviewState', 'build'])),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[betaBuildLocalizations]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['build', 'locale', 'whatsNew'])),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[buildBetaDetails]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'autoNotifyEnabled',
                'build',
                'externalBuildState',
                'internalBuildState',
              ]),
            ),
          ),
        ),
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
      v.object({
        id: v.string(),
        'filter[diagnosticType]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('DISK_WRITES')),
          ),
        ),
        'fields[diagnosticSignatures]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['diagnosticType', 'logs', 'signature', 'weight'])),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[buildIcons]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['iconAsset', 'iconType'])),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[betaTesters]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        id: v.string(),
        'filter[deviceType]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[metricType]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'DISK',
                'HANG',
                'BATTERY',
                'LAUNCH',
                'MEMORY',
                'ANIMATION',
                'TERMINATION',
              ]),
            ),
          ),
        ),
        'filter[platform]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('IOS')),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[preReleaseVersions]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'builds', 'platform', 'version'])),
          ),
        ),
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
    .input(v.object({ id: v.string() }))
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
      v.object({
        id: v.string(),
        data: v.object({ id: v.string(), type: v.literal('appEncryptionDeclarations') }),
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
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('betaGroups') })),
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
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('betaGroups') })),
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
      v.object({
        id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('betaTesters') })),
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
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('betaTesters') })),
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
    .input(v.object({ id: v.string() })),
  patchV1BundleIdCapabilitiesId: oc
    .route({
      method: 'PATCH',
      path: '/v1/bundleIdCapabilities/{id}',
      tags: ['BundleIdCapabilities'],
      successDescription: 'Single BundleIdCapability',
    })
    .input(
      v.object({
        id: v.string(),
        data: v.object({
          attributes: v.optional(
            v.partial(
              v.object({
                capabilityType: CapabilityTypeSchema,
                settings: v.array(CapabilitySettingSchema),
              }),
            ),
          ),
          id: v.string(),
          type: v.literal('bundleIdCapabilities'),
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
      v.object({
        'filter[identifier]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[name]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[platform]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['IOS', 'MAC_OS'])),
          ),
        ),
        'filter[seedId]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[id]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[bundleIds]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'bundleIdCapabilities', 'profiles'])),
          ),
        ),
        'fields[bundleIdCapabilities]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['bundleId', 'capabilityType', 'settings'])),
          ),
        ),
        'fields[profiles]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'limit[bundleIdCapabilities]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
        'limit[profiles]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[bundleIds]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'bundleIdCapabilities', 'profiles'])),
          ),
        ),
        'fields[bundleIdCapabilities]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['bundleId', 'capabilityType', 'settings'])),
          ),
        ),
        'fields[profiles]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'limit[bundleIdCapabilities]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
        'limit[profiles]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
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
    .input(v.object({ id: v.string() })),
  patchV1BundleIdsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/bundleIds/{id}',
      tags: ['BundleIds'],
      successDescription: 'Single BundleId',
    })
    .input(
      v.object({
        id: v.string(),
        data: v.object({
          attributes: v.optional(v.partial(v.object({ name: v.string() }))),
          id: v.string(),
          type: v.literal('bundleIds'),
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
      v.object({
        id: v.string(),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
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
      v.object({
        id: v.string(),
        'fields[bundleIdCapabilities]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['bundleId', 'capabilityType', 'settings'])),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[profiles]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        'filter[certificateType]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'filter[displayName]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[serialNumber]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[id]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[certificates]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[certificates]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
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
    .input(v.object({ id: v.string() })),
  getV1Devices: oc
    .route({
      method: 'GET',
      path: '/v1/devices',
      tags: ['Devices'],
      successDescription: 'List of Devices',
    })
    .input(
      v.object({
        'filter[name]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[platform]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['IOS', 'MAC_OS'])),
          ),
        ),
        'filter[status]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['ENABLED', 'DISABLED'])),
          ),
        ),
        'filter[udid]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[id]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[devices]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'addedDate',
                'deviceClass',
                'model',
                'name',
                'platform',
                'status',
                'udid',
              ]),
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[devices]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'addedDate',
                'deviceClass',
                'model',
                'name',
                'platform',
                'status',
                'udid',
              ]),
            ),
          ),
        ),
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
      v.object({
        id: v.string(),
        data: v.object({
          attributes: v.optional(
            v.partial(v.object({ name: v.string(), status: v.picklist(['ENABLED', 'DISABLED']) })),
          ),
          id: v.string(),
          type: v.literal('devices'),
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
      v.object({
        id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[endUserLicenseAgreements]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['agreementText', 'app', 'territories'])),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'territories'])),
          ),
        ),
        'fields[territories]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('currency')),
          ),
        ),
        'limit[territories]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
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
    .input(v.object({ id: v.string() })),
  patchV1EndUserLicenseAgreementsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/endUserLicenseAgreements/{id}',
      tags: ['EndUserLicenseAgreements'],
      successDescription: 'Single EndUserLicenseAgreement',
    })
    .input(
      v.object({
        id: v.string(),
        data: v.object({
          attributes: v.optional(v.partial(v.object({ agreementText: v.string() }))),
          id: v.string(),
          relationships: v.optional(
            v.partial(
              v.object({
                territories: v.partial(
                  v.object({
                    data: v.array(v.object({ id: v.string(), type: v.literal('territories') })),
                  }),
                ),
              }),
            ),
          ),
          type: v.literal('endUserLicenseAgreements'),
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
      v.object({
        id: v.string(),
        'fields[territories]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('currency')),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        'filter[regionCode]': v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        'filter[reportDate]': v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        'filter[reportType]': v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['FINANCIAL', 'FINANCE_DETAIL'])),
        ),
        'filter[vendorNumber]': v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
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
      v.object({
        id: v.string(),
        'filter[platform]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['IOS', 'MAC_OS', 'TV_OS'])),
          ),
        ),
        'filter[versionString]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[app]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[id]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['versionString', '-versionString'])),
          ),
        ),
        'fields[gameCenterEnabledVersions]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['app', 'compatibleVersions', 'iconAsset', 'platform', 'versionString']),
            ),
          ),
        ),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'compatibleVersions'])),
          ),
        ),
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
      v.object({
        id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('gameCenterEnabledVersions') })),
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
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('gameCenterEnabledVersions') })),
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
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('gameCenterEnabledVersions') })),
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
    .input(v.object({ id: v.string() })),
  patchV1IdfaDeclarationsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/idfaDeclarations/{id}',
      tags: ['IdfaDeclarations'],
      successDescription: 'Single IdfaDeclaration',
    })
    .input(
      v.object({
        id: v.string(),
        data: v.object({
          attributes: v.optional(
            v.partial(
              v.object({
                attributesActionWithPreviousAd: v.boolean(),
                attributesAppInstallationToPreviousAd: v.boolean(),
                honorsLimitedAdTracking: v.boolean(),
                servesAds: v.boolean(),
              }),
            ),
          ),
          id: v.string(),
          type: v.literal('idfaDeclarations'),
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
      v.object({
        id: v.string(),
        'fields[inAppPurchases]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state']),
            ),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('apps')),
          ),
        ),
        'limit[apps]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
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
      v.object({
        'filter[builds.expired]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[builds.processingState]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['PROCESSING', 'FAILED', 'INVALID', 'VALID'])),
          ),
        ),
        'filter[platform]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['IOS', 'MAC_OS', 'TV_OS'])),
          ),
        ),
        'filter[version]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[app]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[builds]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['version', '-version'])),
          ),
        ),
        'fields[preReleaseVersions]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'builds', 'platform', 'version'])),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'builds'])),
          ),
        ),
        'fields[builds]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'limit[builds]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[preReleaseVersions]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'builds', 'platform', 'version'])),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'builds'])),
          ),
        ),
        'fields[builds]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'limit[builds]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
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
      v.object({
        id: v.string(),
        'fields[builds]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        'filter[name]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[profileState]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['ACTIVE', 'INVALID'])),
          ),
        ),
        'filter[profileType]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'filter[id]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[profiles]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['bundleId', 'certificates', 'devices'])),
          ),
        ),
        'fields[certificates]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[devices]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'addedDate',
                'deviceClass',
                'model',
                'name',
                'platform',
                'status',
                'udid',
              ]),
            ),
          ),
        ),
        'fields[bundleIds]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'limit[certificates]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
        'limit[devices]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[profiles]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['bundleId', 'certificates', 'devices'])),
          ),
        ),
        'fields[certificates]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'fields[devices]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'addedDate',
                'deviceClass',
                'model',
                'name',
                'platform',
                'status',
                'udid',
              ]),
            ),
          ),
        ),
        'fields[bundleIds]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'limit[certificates]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
        'limit[devices]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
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
    .input(v.object({ id: v.string() })),
  getV1ProfilesIdBundleId: oc
    .route({
      method: 'GET',
      path: '/v1/profiles/{id}/bundleId',
      tags: ['Profiles'],
      successDescription: 'Related resource',
    })
    .input(
      v.object({
        id: v.string(),
        'fields[bundleIds]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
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
      v.object({
        id: v.string(),
        'fields[certificates]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[devices]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'addedDate',
                'deviceClass',
                'model',
                'name',
                'platform',
                'status',
                'udid',
              ]),
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[routingAppCoverages]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('appStoreVersion')),
          ),
        ),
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
    .input(v.object({ id: v.string() })),
  patchV1RoutingAppCoveragesId: oc
    .route({
      method: 'PATCH',
      path: '/v1/routingAppCoverages/{id}',
      tags: ['RoutingAppCoverages'],
      successDescription: 'Single RoutingAppCoverage',
    })
    .input(
      v.object({
        id: v.string(),
        data: v.object({
          attributes: v.optional(
            v.partial(v.object({ sourceFileChecksum: v.string(), uploaded: v.boolean() })),
          ),
          id: v.string(),
          type: v.literal('routingAppCoverages'),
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
      v.object({
        'filter[frequency]': v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY'])),
        ),
        'filter[reportDate]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[reportSubType]': v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['SUMMARY', 'DETAILED', 'OPT_IN'])),
        ),
        'filter[reportType]': v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'SALES',
              'PRE_ORDER',
              'NEWSSTAND',
              'SUBSCRIPTION',
              'SUBSCRIPTION_EVENT',
              'SUBSCRIBER',
            ]),
          ),
        ),
        'filter[vendorNumber]': v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        'filter[version]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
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
      v.object({
        'fields[territories]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('currency')),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        'filter[email]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[roles]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'filter[visibleApps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['email', '-email', 'lastName', '-lastName'])),
          ),
        ),
        'fields[userInvitations]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('visibleApps')),
          ),
        ),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'limit[visibleApps]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[userInvitations]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('visibleApps')),
          ),
        ),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'limit[visibleApps]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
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
    .input(v.object({ id: v.string() })),
  getV1UserInvitationsIdVisibleApps: oc
    .route({
      method: 'GET',
      path: '/v1/userInvitations/{id}/visibleApps',
      tags: ['UserInvitations'],
      successDescription: 'List of related resources',
    })
    .input(
      v.object({
        id: v.string(),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        'filter[roles]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'filter[username]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[visibleApps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['lastName', '-lastName', 'username', '-username'])),
          ),
        ),
        'fields[users]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('visibleApps')),
          ),
        ),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'limit[visibleApps]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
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
      v.object({
        id: v.string(),
        'fields[users]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('visibleApps')),
          ),
        ),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        'limit[visibleApps]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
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
    .input(v.object({ id: v.string() })),
  patchV1UsersId: oc
    .route({
      method: 'PATCH',
      path: '/v1/users/{id}',
      tags: ['Users'],
      successDescription: 'Single User',
    })
    .input(
      v.object({
        id: v.string(),
        data: v.object({
          attributes: v.optional(
            v.partial(
              v.object({
                allAppsVisible: v.boolean(),
                provisioningAllowed: v.boolean(),
                roles: v.array(UserRoleSchema),
              }),
            ),
          ),
          id: v.string(),
          relationships: v.optional(
            v.partial(
              v.object({
                visibleApps: v.partial(
                  v.object({
                    data: v.array(v.object({ id: v.string(), type: v.literal('apps') })),
                  }),
                ),
              }),
            ),
          ),
          type: v.literal('users'),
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
      v.object({
        id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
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
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('apps') })),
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
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('apps') })),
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
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('apps') })),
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
      v.object({
        id: v.string(),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
      }),
    )
    .output(AppsResponseSchema),
}

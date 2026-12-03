import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        id: type('string'),
        data: type({
          'attributes?': type({
            'alcoholTobaccoOrDrugUseOrReferences?':
              "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
            'contests?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
            'gambling?': 'boolean',
            'gamblingAndContests?': 'boolean',
            'gamblingSimulated?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
            'horrorOrFearThemes?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
            'kidsAgeBand?': KidsAgeBandSchema,
            'matureOrSuggestiveThemes?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
            'medicalOrTreatmentInformation?':
              "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
            'profanityOrCrudeHumor?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
            'seventeenPlus?': 'boolean',
            'sexualContentGraphicAndNudity?':
              "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
            'sexualContentOrNudity?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
            'unrestrictedWebAccess?': 'boolean',
            'violenceCartoonOrFantasy?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
            'violenceRealistic?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
            'violenceRealisticProlongedGraphicOrSadistic?':
              "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
          }),
          id: 'string',
          type: "'ageRatingDeclarations'",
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
      type({
        'filter[platforms]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'IOS' | 'MAC_OS' | 'TV_OS'").array(),
          ),
        ),
        'exists[parent]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'fields[appCategories]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'parent' | 'platforms' | 'subcategories'").array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'parent' | 'subcategories'").array(),
          ),
        ),
        'limit[subcategories]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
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
      type({
        id: type('string'),
        'fields[appCategories]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'parent' | 'platforms' | 'subcategories'").array(),
          ),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'parent' | 'subcategories'").array(),
          ),
        ),
        'limit[subcategories]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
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
      type({
        id: type('string'),
        'fields[appCategories]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'parent' | 'platforms' | 'subcategories'").array(),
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
      type({
        id: type('string'),
        'fields[appCategories]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'parent' | 'platforms' | 'subcategories'").array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({
        'filter[platform]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'IOS' | 'MAC_OS' | 'TV_OS'").array(),
          ),
        ),
        'filter[app]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[builds]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'fields[appEncryptionDeclarations]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'app' | 'appEncryptionDeclarationState' | 'availableOnFrenchStore' | 'builds' | 'codeValue' | 'containsProprietaryCryptography' | 'containsThirdPartyCryptography' | 'documentName' | 'documentType' | 'documentUrl' | 'exempt' | 'platform' | 'uploadedDate' | 'usesEncryption'",
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'app'[]"),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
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
      type({
        id: type('string'),
        'fields[appEncryptionDeclarations]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'app' | 'appEncryptionDeclarationState' | 'availableOnFrenchStore' | 'builds' | 'codeValue' | 'containsProprietaryCryptography' | 'containsThirdPartyCryptography' | 'documentName' | 'documentType' | 'documentUrl' | 'exempt' | 'platform' | 'uploadedDate' | 'usesEncryption'",
            ).array(),
          ),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'app'[]"),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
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
      type({
        id: type('string'),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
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
      type({ id: type('string'), data: type(type({ id: 'string', type: "'builds'" })).array() }),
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
      type({
        id: type('string'),
        'fields[appInfoLocalizations]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appInfo' | 'locale' | 'name' | 'privacyPolicyText' | 'privacyPolicyUrl' | 'subtitle'",
            ).array(),
          ),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'appInfo'[]"),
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
    .input(type({ id: type('string') })),
  patchV1AppInfoLocalizationsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/appInfoLocalizations/{id}',
      tags: ['AppInfoLocalizations'],
      successDescription: 'Single AppInfoLocalization',
    })
    .input(
      type({
        id: type('string'),
        data: type({
          'attributes?': type({
            'name?': 'string',
            'privacyPolicyText?': 'string',
            'privacyPolicyUrl?': 'string',
            'subtitle?': 'string',
          }),
          id: 'string',
          type: "'appInfoLocalizations'",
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
      type({
        id: type('string'),
        'fields[appInfos]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'ageRatingDeclaration' | 'app' | 'appInfoLocalizations' | 'appStoreAgeRating' | 'appStoreState' | 'brazilAgeRating' | 'kidsAgeBand' | 'primaryCategory' | 'primarySubcategoryOne' | 'primarySubcategoryTwo' | 'secondaryCategory' | 'secondarySubcategoryOne' | 'secondarySubcategoryTwo'",
            ).array(),
          ),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'ageRatingDeclaration' | 'app' | 'appInfoLocalizations' | 'primaryCategory' | 'primarySubcategoryOne' | 'primarySubcategoryTwo' | 'secondaryCategory' | 'secondarySubcategoryOne' | 'secondarySubcategoryTwo'",
            ).array(),
          ),
        ),
        'fields[ageRatingDeclarations]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'fields[appCategories]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'parent' | 'platforms' | 'subcategories'").array(),
          ),
        ),
        'fields[appInfoLocalizations]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appInfo' | 'locale' | 'name' | 'privacyPolicyText' | 'privacyPolicyUrl' | 'subtitle'",
            ).array(),
          ),
        ),
        'limit[appInfoLocalizations]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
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
      type({
        id: type('string'),
        data: type({
          id: 'string',
          'relationships?': type({
            'primaryCategory?': type({ 'data?': type({ id: 'string', type: "'appCategories'" }) }),
            'primarySubcategoryOne?': type({
              'data?': type({ id: 'string', type: "'appCategories'" }),
            }),
            'primarySubcategoryTwo?': type({
              'data?': type({ id: 'string', type: "'appCategories'" }),
            }),
            'secondaryCategory?': type({
              'data?': type({ id: 'string', type: "'appCategories'" }),
            }),
            'secondarySubcategoryOne?': type({
              'data?': type({ id: 'string', type: "'appCategories'" }),
            }),
            'secondarySubcategoryTwo?': type({
              'data?': type({ id: 'string', type: "'appCategories'" }),
            }),
          }),
          type: "'appInfos'",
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
      type({
        id: type('string'),
        'fields[ageRatingDeclarations]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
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
      type({
        id: type('string'),
        'filter[locale]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'fields[appInfos]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'ageRatingDeclaration' | 'app' | 'appInfoLocalizations' | 'appStoreAgeRating' | 'appStoreState' | 'brazilAgeRating' | 'kidsAgeBand' | 'primaryCategory' | 'primarySubcategoryOne' | 'primarySubcategoryTwo' | 'secondaryCategory' | 'secondarySubcategoryOne' | 'secondarySubcategoryTwo'",
            ).array(),
          ),
        ),
        'fields[appInfoLocalizations]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appInfo' | 'locale' | 'name' | 'privacyPolicyText' | 'privacyPolicyUrl' | 'subtitle'",
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'appInfo'[]"),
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
      type({
        id: type('string'),
        'fields[appCategories]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'parent' | 'platforms' | 'subcategories'").array(),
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
      type({
        id: type('string'),
        'fields[appCategories]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'parent' | 'platforms' | 'subcategories'").array(),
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
      type({
        id: type('string'),
        'fields[appCategories]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'parent' | 'platforms' | 'subcategories'").array(),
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
      type({
        id: type('string'),
        'fields[appCategories]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'parent' | 'platforms' | 'subcategories'").array(),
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
      type({
        id: type('string'),
        'fields[appCategories]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'parent' | 'platforms' | 'subcategories'").array(),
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
      type({
        id: type('string'),
        'fields[appCategories]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'parent' | 'platforms' | 'subcategories'").array(),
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
      type({
        id: type('string'),
        'fields[appPreOrders]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'app' | 'appReleaseDate' | 'preOrderAvailableDate'").array(),
          ),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'app'[]"),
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
    .input(type({ id: type('string') })),
  patchV1AppPreOrdersId: oc
    .route({
      method: 'PATCH',
      path: '/v1/appPreOrders/{id}',
      tags: ['AppPreOrders'],
      successDescription: 'Single AppPreOrder',
    })
    .input(
      type({
        id: type('string'),
        data: type({
          'attributes?': type({
            'appReleaseDate?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          }),
          id: 'string',
          type: "'appPreOrders'",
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
      type({
        id: type('string'),
        'fields[appPreviewSets]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'appPreviews' | 'appStoreVersionLocalization' | 'previewType'").array(),
          ),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'appPreviews' | 'appStoreVersionLocalization'").array(),
          ),
        ),
        'fields[appPreviews]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appPreviewSet' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'mimeType' | 'previewFrameTimeCode' | 'previewImage' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded' | 'videoUrl'",
            ).array(),
          ),
        ),
        'limit[appPreviews]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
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
    .input(type({ id: type('string') })),
  getV1AppPreviewSetsIdAppPreviews: oc
    .route({
      method: 'GET',
      path: '/v1/appPreviewSets/{id}/appPreviews',
      tags: ['AppPreviewSets'],
      successDescription: 'List of related resources',
    })
    .input(
      type({
        id: type('string'),
        'fields[appPreviews]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appPreviewSet' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'mimeType' | 'previewFrameTimeCode' | 'previewImage' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded' | 'videoUrl'",
            ).array(),
          ),
        ),
        'fields[appPreviewSets]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'appPreviews' | 'appStoreVersionLocalization' | 'previewType'").array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'appPreviewSet'[]"),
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
      type({
        id: type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({
        id: type('string'),
        data: type(type({ id: 'string', type: "'appPreviews'" })).array(),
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
      type({
        id: type('string'),
        'fields[appPreviews]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appPreviewSet' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'mimeType' | 'previewFrameTimeCode' | 'previewImage' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded' | 'videoUrl'",
            ).array(),
          ),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'appPreviewSet'[]"),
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
    .input(type({ id: type('string') })),
  patchV1AppPreviewsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/appPreviews/{id}',
      tags: ['AppPreviews'],
      successDescription: 'Single AppPreview',
    })
    .input(
      type({
        id: type('string'),
        data: type({
          'attributes?': type({
            'previewFrameTimeCode?': 'string',
            'sourceFileChecksum?': 'string',
            'uploaded?': 'boolean',
          }),
          id: 'string',
          type: "'appPreviews'",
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
      type({
        'filter[priceTier]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[territory]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'fields[appPricePoints]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'customerPrice' | 'priceTier' | 'proceeds' | 'territory'").array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'priceTier' | 'territory'").array(),
          ),
        ),
        'fields[territories]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'currency'[]"),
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
      type({
        id: type('string'),
        'fields[appPricePoints]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'customerPrice' | 'priceTier' | 'proceeds' | 'territory'").array(),
          ),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'priceTier' | 'territory'").array(),
          ),
        ),
        'fields[territories]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'currency'[]"),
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
      type({
        id: type('string'),
        'fields[territories]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'currency'[]"),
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
      type({
        'filter[id]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'fields[appPriceTiers]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'pricePoints'[]"),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'pricePoints'[]"),
        ),
        'fields[appPricePoints]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'customerPrice' | 'priceTier' | 'proceeds' | 'territory'").array(),
          ),
        ),
        'limit[pricePoints]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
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
      type({
        id: type('string'),
        'fields[appPriceTiers]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'pricePoints'[]"),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'pricePoints'[]"),
        ),
        'fields[appPricePoints]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'customerPrice' | 'priceTier' | 'proceeds' | 'territory'").array(),
          ),
        ),
        'limit[pricePoints]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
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
      type({
        id: type('string'),
        'fields[appPricePoints]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'customerPrice' | 'priceTier' | 'proceeds' | 'territory'").array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({
        id: type('string'),
        'fields[appPrices]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'app' | 'priceTier'").array(),
          ),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'app' | 'priceTier'").array(),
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
      type({
        id: type('string'),
        'fields[appScreenshotSets]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appScreenshots' | 'appStoreVersionLocalization' | 'screenshotDisplayType'",
            ).array(),
          ),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'appScreenshots' | 'appStoreVersionLocalization'").array(),
          ),
        ),
        'fields[appScreenshots]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appScreenshotSet' | 'assetDeliveryState' | 'assetToken' | 'assetType' | 'fileName' | 'fileSize' | 'imageAsset' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
            ).array(),
          ),
        ),
        'limit[appScreenshots]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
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
    .input(type({ id: type('string') })),
  getV1AppScreenshotSetsIdAppScreenshots: oc
    .route({
      method: 'GET',
      path: '/v1/appScreenshotSets/{id}/appScreenshots',
      tags: ['AppScreenshotSets'],
      successDescription: 'List of related resources',
    })
    .input(
      type({
        id: type('string'),
        'fields[appScreenshotSets]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appScreenshots' | 'appStoreVersionLocalization' | 'screenshotDisplayType'",
            ).array(),
          ),
        ),
        'fields[appScreenshots]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appScreenshotSet' | 'assetDeliveryState' | 'assetToken' | 'assetType' | 'fileName' | 'fileSize' | 'imageAsset' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'appScreenshotSet'[]"),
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
      type({
        id: type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({
        id: type('string'),
        data: type(type({ id: 'string', type: "'appScreenshots'" })).array(),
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
      type({
        id: type('string'),
        'fields[appScreenshots]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appScreenshotSet' | 'assetDeliveryState' | 'assetToken' | 'assetType' | 'fileName' | 'fileSize' | 'imageAsset' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
            ).array(),
          ),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'appScreenshotSet'[]"),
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
    .input(type({ id: type('string') })),
  patchV1AppScreenshotsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/appScreenshots/{id}',
      tags: ['AppScreenshots'],
      successDescription: 'Single AppScreenshot',
    })
    .input(
      type({
        id: type('string'),
        data: type({
          'attributes?': type({ 'sourceFileChecksum?': 'string', 'uploaded?': 'boolean' }),
          id: 'string',
          type: "'appScreenshots'",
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
      type({
        id: type('string'),
        'fields[appStoreReviewAttachments]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appStoreReviewDetail' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
            ).array(),
          ),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'appStoreReviewDetail'[]"),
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
    .input(type({ id: type('string') })),
  patchV1AppStoreReviewAttachmentsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/appStoreReviewAttachments/{id}',
      tags: ['AppStoreReviewAttachments'],
      successDescription: 'Single AppStoreReviewAttachment',
    })
    .input(
      type({
        id: type('string'),
        data: type({
          'attributes?': type({ 'sourceFileChecksum?': 'string', 'uploaded?': 'boolean' }),
          id: 'string',
          type: "'appStoreReviewAttachments'",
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
      type({
        id: type('string'),
        'fields[appStoreReviewDetails]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appStoreReviewAttachments' | 'appStoreVersion' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
            ).array(),
          ),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'appStoreReviewAttachments' | 'appStoreVersion'").array(),
          ),
        ),
        'fields[appStoreReviewAttachments]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appStoreReviewDetail' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
            ).array(),
          ),
        ),
        'limit[appStoreReviewAttachments]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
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
      type({
        id: type('string'),
        data: type({
          'attributes?': type({
            'contactEmail?': 'string',
            'contactFirstName?': 'string',
            'contactLastName?': 'string',
            'contactPhone?': 'string',
            'demoAccountName?': 'string',
            'demoAccountPassword?': 'string',
            'demoAccountRequired?': 'boolean',
            'notes?': 'string',
          }),
          id: 'string',
          type: "'appStoreReviewDetails'",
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
      type({
        id: type('string'),
        'fields[appStoreReviewDetails]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appStoreReviewAttachments' | 'appStoreVersion' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
            ).array(),
          ),
        ),
        'fields[appStoreReviewAttachments]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appStoreReviewDetail' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'appStoreReviewDetail'[]"),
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
      type({
        id: type('string'),
        'fields[appStoreVersionLocalizations]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appPreviewSets' | 'appScreenshotSets' | 'appStoreVersion' | 'description' | 'keywords' | 'locale' | 'marketingUrl' | 'promotionalText' | 'supportUrl' | 'whatsNew'",
            ).array(),
          ),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'appPreviewSets' | 'appScreenshotSets' | 'appStoreVersion'").array(),
          ),
        ),
        'fields[appScreenshotSets]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appScreenshots' | 'appStoreVersionLocalization' | 'screenshotDisplayType'",
            ).array(),
          ),
        ),
        'fields[appPreviewSets]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'appPreviews' | 'appStoreVersionLocalization' | 'previewType'").array(),
          ),
        ),
        'limit[appPreviewSets]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[appScreenshotSets]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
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
    .input(type({ id: type('string') })),
  patchV1AppStoreVersionLocalizationsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/appStoreVersionLocalizations/{id}',
      tags: ['AppStoreVersionLocalizations'],
      successDescription: 'Single AppStoreVersionLocalization',
    })
    .input(
      type({
        id: type('string'),
        data: type({
          'attributes?': type({
            'description?': 'string',
            'keywords?': 'string',
            'marketingUrl?': 'string.url',
            'promotionalText?': 'string',
            'supportUrl?': 'string.url',
            'whatsNew?': 'string',
          }),
          id: 'string',
          type: "'appStoreVersionLocalizations'",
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
      type({
        id: type('string'),
        'filter[previewType]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'IPHONE_65' | 'IPHONE_58' | 'IPHONE_55' | 'IPHONE_47' | 'IPHONE_40' | 'IPHONE_35' | 'IPAD_PRO_3GEN_129' | 'IPAD_PRO_3GEN_11' | 'IPAD_PRO_129' | 'IPAD_105' | 'IPAD_97' | 'DESKTOP' | 'WATCH_SERIES_4' | 'WATCH_SERIES_3' | 'APPLE_TV'",
            ).array(),
          ),
        ),
        'fields[appStoreVersionLocalizations]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appPreviewSets' | 'appScreenshotSets' | 'appStoreVersion' | 'description' | 'keywords' | 'locale' | 'marketingUrl' | 'promotionalText' | 'supportUrl' | 'whatsNew'",
            ).array(),
          ),
        ),
        'fields[appPreviews]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appPreviewSet' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'mimeType' | 'previewFrameTimeCode' | 'previewImage' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded' | 'videoUrl'",
            ).array(),
          ),
        ),
        'fields[appPreviewSets]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'appPreviews' | 'appStoreVersionLocalization' | 'previewType'").array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'appPreviews' | 'appStoreVersionLocalization'").array(),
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
      type({
        id: type('string'),
        'filter[screenshotDisplayType]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'fields[appStoreVersionLocalizations]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appPreviewSets' | 'appScreenshotSets' | 'appStoreVersion' | 'description' | 'keywords' | 'locale' | 'marketingUrl' | 'promotionalText' | 'supportUrl' | 'whatsNew'",
            ).array(),
          ),
        ),
        'fields[appScreenshotSets]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appScreenshots' | 'appStoreVersionLocalization' | 'screenshotDisplayType'",
            ).array(),
          ),
        ),
        'fields[appScreenshots]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appScreenshotSet' | 'assetDeliveryState' | 'assetToken' | 'assetType' | 'fileName' | 'fileSize' | 'imageAsset' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'appScreenshots' | 'appStoreVersionLocalization'").array(),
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
    .input(type({ id: type('string') })),
  patchV1AppStoreVersionPhasedReleasesId: oc
    .route({
      method: 'PATCH',
      path: '/v1/appStoreVersionPhasedReleases/{id}',
      tags: ['AppStoreVersionPhasedReleases'],
      successDescription: 'Single AppStoreVersionPhasedRelease',
    })
    .input(
      type({
        id: type('string'),
        data: type({
          'attributes?': type({ 'phasedReleaseState?': PhasedReleaseStateSchema }),
          id: 'string',
          type: "'appStoreVersionPhasedReleases'",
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
    .input(type({ id: type('string') })),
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
      type({
        id: type('string'),
        'fields[appStoreVersions]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'ageRatingDeclaration' | 'app' | 'appStoreReviewDetail' | 'appStoreVersionLocalizations' | 'appStoreVersionPhasedRelease' | 'appStoreVersionSubmission' | 'build' | 'idfaDeclaration' | 'routingAppCoverage'",
            ).array(),
          ),
        ),
        'fields[appStoreVersionLocalizations]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appPreviewSets' | 'appScreenshotSets' | 'appStoreVersion' | 'description' | 'keywords' | 'locale' | 'marketingUrl' | 'promotionalText' | 'supportUrl' | 'whatsNew'",
            ).array(),
          ),
        ),
        'fields[idfaDeclarations]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appStoreVersion' | 'attributesActionWithPreviousAd' | 'attributesAppInstallationToPreviousAd' | 'honorsLimitedAdTracking' | 'servesAds'",
            ).array(),
          ),
        ),
        'fields[routingAppCoverages]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appStoreVersion' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
            ).array(),
          ),
        ),
        'fields[appStoreVersionPhasedReleases]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appStoreVersion' | 'currentDayNumber' | 'phasedReleaseState' | 'startDate' | 'totalPauseDuration'",
            ).array(),
          ),
        ),
        'fields[ageRatingDeclarations]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'alcoholTobaccoOrDrugUseOrReferences' | 'gamblingAndContests' | 'gamblingSimulated' | 'horrorOrFearThemes' | 'kidsAgeBand' | 'matureOrSuggestiveThemes' | 'medicalOrTreatmentInformation' | 'profanityOrCrudeHumor' | 'sexualContentGraphicAndNudity' | 'sexualContentOrNudity' | 'unrestrictedWebAccess' | 'violenceCartoonOrFantasy' | 'violenceRealistic' | 'violenceRealisticProlongedGraphicOrSadistic'",
            ).array(),
          ),
        ),
        'fields[appStoreReviewDetails]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appStoreReviewAttachments' | 'appStoreVersion' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
            ).array(),
          ),
        ),
        'fields[builds]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'fields[appStoreVersionSubmissions]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'appStoreVersion'[]"),
        ),
        'limit[appStoreVersionLocalizations]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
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
    .input(type({ id: type('string') })),
  patchV1AppStoreVersionsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/appStoreVersions/{id}',
      tags: ['AppStoreVersions'],
      successDescription: 'Single AppStoreVersion',
    })
    .input(
      type({
        id: type('string'),
        data: type({
          'attributes?': type({
            'copyright?': 'string',
            'downloadable?': 'boolean',
            'earliestReleaseDate?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'releaseType?': "'MANUAL' | 'AFTER_APPROVAL' | 'SCHEDULED'",
            'usesIdfa?': 'boolean',
            'versionString?': 'string',
          }),
          id: 'string',
          'relationships?': type({
            'build?': type({ 'data?': type({ id: 'string', type: "'builds'" }) }),
          }),
          type: "'appStoreVersions'",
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
      type({
        id: type('string'),
        'fields[ageRatingDeclarations]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'alcoholTobaccoOrDrugUseOrReferences' | 'gamblingAndContests' | 'gamblingSimulated' | 'horrorOrFearThemes' | 'kidsAgeBand' | 'matureOrSuggestiveThemes' | 'medicalOrTreatmentInformation' | 'profanityOrCrudeHumor' | 'sexualContentGraphicAndNudity' | 'sexualContentOrNudity' | 'unrestrictedWebAccess' | 'violenceCartoonOrFantasy' | 'violenceRealistic' | 'violenceRealisticProlongedGraphicOrSadistic'",
            ).array(),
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
      type({
        id: type('string'),
        'fields[appStoreReviewDetails]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appStoreReviewAttachments' | 'appStoreVersion' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
            ).array(),
          ),
        ),
        'fields[appStoreVersions]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'fields[appStoreReviewAttachments]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appStoreReviewDetail' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
            ).array(),
          ),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'appStoreReviewAttachments' | 'appStoreVersion'").array(),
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
      type({
        id: type('string'),
        'fields[appStoreVersionLocalizations]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appPreviewSets' | 'appScreenshotSets' | 'appStoreVersion' | 'description' | 'keywords' | 'locale' | 'marketingUrl' | 'promotionalText' | 'supportUrl' | 'whatsNew'",
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({
        id: type('string'),
        'fields[appStoreVersionPhasedReleases]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appStoreVersion' | 'currentDayNumber' | 'phasedReleaseState' | 'startDate' | 'totalPauseDuration'",
            ).array(),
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
      type({
        id: type('string'),
        'fields[appStoreVersions]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'fields[appStoreVersionSubmissions]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'appStoreVersion'[]"),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'appStoreVersion'[]"),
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
      type({
        id: type('string'),
        'fields[builds]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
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
      type({
        id: type('string'),
        'fields[idfaDeclarations]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appStoreVersion' | 'attributesActionWithPreviousAd' | 'attributesAppInstallationToPreviousAd' | 'honorsLimitedAdTracking' | 'servesAds'",
            ).array(),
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
    .input(type({ id: type('string') }))
    .output(AppStoreVersionBuildLinkageResponseSchema),
  patchV1AppStoreVersionsIdRelationshipsBuild: oc
    .route({
      method: 'PATCH',
      path: '/v1/appStoreVersions/{id}/relationships/build',
      tags: ['AppStoreVersions'],
      successStatus: 204,
      successDescription: 'Success (no content)',
    })
    .input(type({ id: type('string'), data: type({ id: 'string', type: "'builds'" }) })),
  getV1AppStoreVersionsIdRoutingAppCoverage: oc
    .route({
      method: 'GET',
      path: '/v1/appStoreVersions/{id}/routingAppCoverage',
      tags: ['AppStoreVersions'],
      successDescription: 'Related resource',
    })
    .input(
      type({
        id: type('string'),
        'fields[routingAppCoverages]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appStoreVersion' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
            ).array(),
          ),
        ),
      }),
    )
    .output(RoutingAppCoverageResponseSchema),
  getV1Apps: oc
    .route({ method: 'GET', path: '/v1/apps', tags: ['Apps'], successDescription: 'List of Apps' })
    .input(
      type({
        'filter[appStoreVersions.appStoreState]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'filter[appStoreVersions.platform]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'IOS' | 'MAC_OS' | 'TV_OS'").array(),
          ),
        ),
        'filter[bundleId]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[name]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[sku]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[appStoreVersions]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[id]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'exists[gameCenterEnabledVersions]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'bundleId' | '-bundleId' | 'name' | '-name' | 'sku' | '-sku'").array(),
          ),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appInfos' | 'appStoreVersions' | 'availableTerritories' | 'betaAppLocalizations' | 'betaAppReviewDetail' | 'betaGroups' | 'betaLicenseAgreement' | 'builds' | 'endUserLicenseAgreement' | 'gameCenterEnabledVersions' | 'inAppPurchases' | 'preOrder' | 'preReleaseVersions' | 'prices'",
            ).array(),
          ),
        ),
        'fields[betaGroups]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'app' | 'betaTesters' | 'builds' | 'createdDate' | 'feedbackEnabled' | 'isInternalGroup' | 'name' | 'publicLink' | 'publicLinkEnabled' | 'publicLinkId' | 'publicLinkLimit' | 'publicLinkLimitEnabled'",
            ).array(),
          ),
        ),
        'fields[perfPowerMetrics]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'deviceType' | 'metricType' | 'platform'").array(),
          ),
        ),
        'fields[appInfos]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'ageRatingDeclaration' | 'app' | 'appInfoLocalizations' | 'appStoreAgeRating' | 'appStoreState' | 'brazilAgeRating' | 'kidsAgeBand' | 'primaryCategory' | 'primarySubcategoryOne' | 'primarySubcategoryTwo' | 'secondaryCategory' | 'secondarySubcategoryOne' | 'secondarySubcategoryTwo'",
            ).array(),
          ),
        ),
        'fields[appPreOrders]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'app' | 'appReleaseDate' | 'preOrderAvailableDate'").array(),
          ),
        ),
        'fields[preReleaseVersions]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'app' | 'builds' | 'platform' | 'version'").array(),
          ),
        ),
        'fields[appPrices]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'app' | 'priceTier'").array(),
          ),
        ),
        'fields[inAppPurchases]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'apps' | 'inAppPurchaseType' | 'productId' | 'referenceName' | 'state'").array(),
          ),
        ),
        'fields[betaAppReviewDetails]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'app' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
            ).array(),
          ),
        ),
        'fields[territories]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'currency'[]"),
        ),
        'fields[gameCenterEnabledVersions]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'app' | 'compatibleVersions' | 'iconAsset' | 'platform' | 'versionString'",
            ).array(),
          ),
        ),
        'fields[appStoreVersions]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'fields[builds]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'fields[betaAppLocalizations]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'app' | 'description' | 'feedbackEmail' | 'locale' | 'marketingUrl' | 'privacyPolicyUrl' | 'tvOsPrivacyPolicy'",
            ).array(),
          ),
        ),
        'fields[betaLicenseAgreements]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'agreementText' | 'app'").array(),
          ),
        ),
        'fields[endUserLicenseAgreements]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'agreementText' | 'app' | 'territories'").array(),
          ),
        ),
        'limit[appInfos]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[appStoreVersions]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[availableTerritories]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[betaAppLocalizations]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[betaGroups]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[builds]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[gameCenterEnabledVersions]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[inAppPurchases]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[preReleaseVersions]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[prices]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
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
      type({
        id: type('string'),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appInfos' | 'appStoreVersions' | 'availableTerritories' | 'betaAppLocalizations' | 'betaAppReviewDetail' | 'betaGroups' | 'betaLicenseAgreement' | 'builds' | 'endUserLicenseAgreement' | 'gameCenterEnabledVersions' | 'inAppPurchases' | 'preOrder' | 'preReleaseVersions' | 'prices'",
            ).array(),
          ),
        ),
        'fields[betaGroups]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'app' | 'betaTesters' | 'builds' | 'createdDate' | 'feedbackEnabled' | 'isInternalGroup' | 'name' | 'publicLink' | 'publicLinkEnabled' | 'publicLinkId' | 'publicLinkLimit' | 'publicLinkLimitEnabled'",
            ).array(),
          ),
        ),
        'fields[perfPowerMetrics]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'deviceType' | 'metricType' | 'platform'").array(),
          ),
        ),
        'fields[appInfos]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'ageRatingDeclaration' | 'app' | 'appInfoLocalizations' | 'appStoreAgeRating' | 'appStoreState' | 'brazilAgeRating' | 'kidsAgeBand' | 'primaryCategory' | 'primarySubcategoryOne' | 'primarySubcategoryTwo' | 'secondaryCategory' | 'secondarySubcategoryOne' | 'secondarySubcategoryTwo'",
            ).array(),
          ),
        ),
        'fields[appPreOrders]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'app' | 'appReleaseDate' | 'preOrderAvailableDate'").array(),
          ),
        ),
        'fields[preReleaseVersions]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'app' | 'builds' | 'platform' | 'version'").array(),
          ),
        ),
        'fields[appPrices]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'app' | 'priceTier'").array(),
          ),
        ),
        'fields[inAppPurchases]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'apps' | 'inAppPurchaseType' | 'productId' | 'referenceName' | 'state'").array(),
          ),
        ),
        'fields[betaAppReviewDetails]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'app' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
            ).array(),
          ),
        ),
        'fields[territories]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'currency'[]"),
        ),
        'fields[gameCenterEnabledVersions]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'app' | 'compatibleVersions' | 'iconAsset' | 'platform' | 'versionString'",
            ).array(),
          ),
        ),
        'fields[appStoreVersions]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'fields[builds]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'fields[betaAppLocalizations]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'app' | 'description' | 'feedbackEmail' | 'locale' | 'marketingUrl' | 'privacyPolicyUrl' | 'tvOsPrivacyPolicy'",
            ).array(),
          ),
        ),
        'fields[betaLicenseAgreements]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'agreementText' | 'app'").array(),
          ),
        ),
        'fields[endUserLicenseAgreements]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'agreementText' | 'app' | 'territories'").array(),
          ),
        ),
        'limit[appInfos]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[appStoreVersions]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[availableTerritories]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[betaAppLocalizations]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[betaGroups]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[builds]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[gameCenterEnabledVersions]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[inAppPurchases]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[preReleaseVersions]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[prices]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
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
      type({
        id: type('string'),
        data: type({
          'attributes?': type({
            'availableInNewTerritories?': 'boolean',
            'bundleId?': 'string',
            'contentRightsDeclaration?':
              "'DOES_NOT_USE_THIRD_PARTY_CONTENT' | 'USES_THIRD_PARTY_CONTENT'",
            'primaryLocale?': 'string',
          }),
          id: 'string',
          'relationships?': type({
            'availableTerritories?': type({
              'data?': type(type({ id: 'string', type: "'territories'" })).array(),
            }),
            'prices?': type({ 'data?': type(type({ id: 'string', type: "'appPrices'" })).array() }),
          }),
          type: "'apps'",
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
      type({
        id: type('string'),
        'fields[ageRatingDeclarations]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'fields[appInfos]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'ageRatingDeclaration' | 'app' | 'appInfoLocalizations' | 'appStoreAgeRating' | 'appStoreState' | 'brazilAgeRating' | 'kidsAgeBand' | 'primaryCategory' | 'primarySubcategoryOne' | 'primarySubcategoryTwo' | 'secondaryCategory' | 'secondarySubcategoryOne' | 'secondarySubcategoryTwo'",
            ).array(),
          ),
        ),
        'fields[appCategories]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'parent' | 'platforms' | 'subcategories'").array(),
          ),
        ),
        'fields[appInfoLocalizations]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appInfo' | 'locale' | 'name' | 'privacyPolicyText' | 'privacyPolicyUrl' | 'subtitle'",
            ).array(),
          ),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'app' | 'appInfoLocalizations' | 'primaryCategory' | 'primarySubcategoryOne' | 'primarySubcategoryTwo' | 'secondaryCategory' | 'secondarySubcategoryOne' | 'secondarySubcategoryTwo'",
            ).array(),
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
      type({
        id: type('string'),
        'filter[appStoreState]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'filter[platform]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'IOS' | 'MAC_OS' | 'TV_OS'").array(),
          ),
        ),
        'filter[versionString]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[id]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'fields[idfaDeclarations]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appStoreVersion' | 'attributesActionWithPreviousAd' | 'attributesAppInstallationToPreviousAd' | 'honorsLimitedAdTracking' | 'servesAds'",
            ).array(),
          ),
        ),
        'fields[appStoreVersionLocalizations]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appPreviewSets' | 'appScreenshotSets' | 'appStoreVersion' | 'description' | 'keywords' | 'locale' | 'marketingUrl' | 'promotionalText' | 'supportUrl' | 'whatsNew'",
            ).array(),
          ),
        ),
        'fields[routingAppCoverages]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appStoreVersion' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
            ).array(),
          ),
        ),
        'fields[appStoreVersionPhasedReleases]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appStoreVersion' | 'currentDayNumber' | 'phasedReleaseState' | 'startDate' | 'totalPauseDuration'",
            ).array(),
          ),
        ),
        'fields[ageRatingDeclarations]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'alcoholTobaccoOrDrugUseOrReferences' | 'gamblingAndContests' | 'gamblingSimulated' | 'horrorOrFearThemes' | 'kidsAgeBand' | 'matureOrSuggestiveThemes' | 'medicalOrTreatmentInformation' | 'profanityOrCrudeHumor' | 'sexualContentGraphicAndNudity' | 'sexualContentOrNudity' | 'unrestrictedWebAccess' | 'violenceCartoonOrFantasy' | 'violenceRealistic' | 'violenceRealisticProlongedGraphicOrSadistic'",
            ).array(),
          ),
        ),
        'fields[appStoreReviewDetails]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appStoreReviewAttachments' | 'appStoreVersion' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
            ).array(),
          ),
        ),
        'fields[appStoreVersions]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'fields[builds]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'fields[appStoreVersionSubmissions]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'appStoreVersion'[]"),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'ageRatingDeclaration' | 'app' | 'appStoreReviewDetail' | 'appStoreVersionLocalizations' | 'appStoreVersionPhasedRelease' | 'appStoreVersionSubmission' | 'build' | 'idfaDeclaration' | 'routingAppCoverage'",
            ).array(),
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
      type({
        id: type('string'),
        'fields[territories]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'currency'[]"),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({
        id: type('string'),
        'fields[betaAppLocalizations]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'app' | 'description' | 'feedbackEmail' | 'locale' | 'marketingUrl' | 'privacyPolicyUrl' | 'tvOsPrivacyPolicy'",
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({
        id: type('string'),
        'fields[betaAppReviewDetails]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'app' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
            ).array(),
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
      type({
        id: type('string'),
        'fields[betaGroups]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'app' | 'betaTesters' | 'builds' | 'createdDate' | 'feedbackEnabled' | 'isInternalGroup' | 'name' | 'publicLink' | 'publicLinkEnabled' | 'publicLinkId' | 'publicLinkLimit' | 'publicLinkLimitEnabled'",
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({
        id: type('string'),
        'fields[betaLicenseAgreements]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'agreementText' | 'app'").array(),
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
      type({
        id: type('string'),
        'fields[builds]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({
        id: type('string'),
        'fields[endUserLicenseAgreements]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'agreementText' | 'app' | 'territories'").array(),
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
      type({
        id: type('string'),
        'filter[platform]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'IOS' | 'MAC_OS' | 'TV_OS'").array(),
          ),
        ),
        'filter[versionString]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[id]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'versionString' | '-versionString'").array(),
          ),
        ),
        'fields[gameCenterEnabledVersions]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'app' | 'compatibleVersions' | 'iconAsset' | 'platform' | 'versionString'",
            ).array(),
          ),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'app' | 'compatibleVersions'").array(),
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
      type({
        id: type('string'),
        'filter[inAppPurchaseType]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'AUTOMATICALLY_RENEWABLE_SUBSCRIPTION' | 'NON_CONSUMABLE' | 'CONSUMABLE' | 'NON_RENEWING_SUBSCRIPTION' | 'FREE_SUBSCRIPTION'",
            ).array(),
          ),
        ),
        'filter[canBeSubmitted]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'inAppPurchaseType' | '-inAppPurchaseType' | 'productId' | '-productId' | 'referenceName' | '-referenceName'",
            ).array(),
          ),
        ),
        'fields[inAppPurchases]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'apps' | 'inAppPurchaseType' | 'productId' | 'referenceName' | 'state'").array(),
          ),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'apps'[]"),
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
      type({
        id: type('string'),
        'filter[deviceType]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[metricType]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'DISK' | 'HANG' | 'BATTERY' | 'LAUNCH' | 'MEMORY' | 'ANIMATION' | 'TERMINATION'",
            ).array(),
          ),
        ),
        'filter[platform]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'IOS'[]"),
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
      type({
        id: type('string'),
        'fields[appPreOrders]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'app' | 'appReleaseDate' | 'preOrderAvailableDate'").array(),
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
      type({
        id: type('string'),
        'fields[preReleaseVersions]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'app' | 'builds' | 'platform' | 'version'").array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({
        id: type('string'),
        'fields[appPrices]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'app' | 'priceTier'").array(),
          ),
        ),
        'fields[appPriceTiers]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'pricePoints'[]"),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'app' | 'priceTier'").array(),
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
      type({
        id: type('string'),
        data: type(type({ id: 'string', type: "'betaTesters'" })).array(),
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
      type({
        'filter[locale]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[app]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'fields[betaAppLocalizations]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'app' | 'description' | 'feedbackEmail' | 'locale' | 'marketingUrl' | 'privacyPolicyUrl' | 'tvOsPrivacyPolicy'",
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'app'[]"),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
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
      type({
        id: type('string'),
        'fields[betaAppLocalizations]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'app' | 'description' | 'feedbackEmail' | 'locale' | 'marketingUrl' | 'privacyPolicyUrl' | 'tvOsPrivacyPolicy'",
            ).array(),
          ),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'app'[]"),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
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
    .input(type({ id: type('string') })),
  patchV1BetaAppLocalizationsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/betaAppLocalizations/{id}',
      tags: ['BetaAppLocalizations'],
      successDescription: 'Single BetaAppLocalization',
    })
    .input(
      type({
        id: type('string'),
        data: type({
          'attributes?': type({
            'description?': 'string',
            'feedbackEmail?': 'string',
            'marketingUrl?': 'string',
            'privacyPolicyUrl?': 'string',
            'tvOsPrivacyPolicy?': 'string',
          }),
          id: 'string',
          type: "'betaAppLocalizations'",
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
      type({
        id: type('string'),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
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
      type({
        'filter[app]': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'fields[betaAppReviewDetails]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'app' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'app'[]"),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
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
      type({
        id: type('string'),
        'fields[betaAppReviewDetails]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'app' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
            ).array(),
          ),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'app'[]"),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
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
      type({
        id: type('string'),
        data: type({
          'attributes?': type({
            'contactEmail?': 'string',
            'contactFirstName?': 'string',
            'contactLastName?': 'string',
            'contactPhone?': 'string',
            'demoAccountName?': 'string',
            'demoAccountPassword?': 'string',
            'demoAccountRequired?': 'boolean',
            'notes?': 'string',
          }),
          id: 'string',
          type: "'betaAppReviewDetails'",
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
      type({
        id: type('string'),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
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
      type({
        'filter[betaReviewState]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'WAITING_FOR_REVIEW' | 'IN_REVIEW' | 'REJECTED' | 'APPROVED'").array(),
          ),
        ),
        'filter[build]': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'fields[betaAppReviewSubmissions]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'betaReviewState' | 'build'").array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'build'[]"),
        ),
        'fields[builds]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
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
      type({
        id: type('string'),
        'fields[betaAppReviewSubmissions]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'betaReviewState' | 'build'").array(),
          ),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'build'[]"),
        ),
        'fields[builds]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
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
      type({
        id: type('string'),
        'fields[builds]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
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
      type({
        'filter[locale]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[build]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'fields[betaBuildLocalizations]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'build' | 'locale' | 'whatsNew'").array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'build'[]"),
        ),
        'fields[builds]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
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
      type({
        id: type('string'),
        'fields[betaBuildLocalizations]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'build' | 'locale' | 'whatsNew'").array(),
          ),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'build'[]"),
        ),
        'fields[builds]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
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
    .input(type({ id: type('string') })),
  patchV1BetaBuildLocalizationsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/betaBuildLocalizations/{id}',
      tags: ['BetaBuildLocalizations'],
      successDescription: 'Single BetaBuildLocalization',
    })
    .input(
      type({
        id: type('string'),
        data: type({
          'attributes?': type({ 'whatsNew?': 'string' }),
          id: 'string',
          type: "'betaBuildLocalizations'",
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
      type({
        id: type('string'),
        'fields[builds]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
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
      type({
        'filter[isInternalGroup]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[name]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[publicLink]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[publicLinkEnabled]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[publicLinkLimitEnabled]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[app]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[builds]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[id]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'createdDate' | '-createdDate' | 'name' | '-name' | 'publicLinkEnabled' | '-publicLinkEnabled' | 'publicLinkLimit' | '-publicLinkLimit'",
            ).array(),
          ),
        ),
        'fields[betaGroups]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'app' | 'betaTesters' | 'builds' | 'createdDate' | 'feedbackEnabled' | 'isInternalGroup' | 'name' | 'publicLink' | 'publicLinkEnabled' | 'publicLinkId' | 'publicLinkLimit' | 'publicLinkLimitEnabled'",
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'app' | 'betaTesters' | 'builds'").array(),
          ),
        ),
        'fields[builds]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'fields[betaTesters]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'apps' | 'betaGroups' | 'builds' | 'email' | 'firstName' | 'inviteType' | 'lastName'",
            ).array(),
          ),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'limit[betaTesters]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[builds]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 1000'),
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
      type({
        id: type('string'),
        'fields[betaGroups]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'app' | 'betaTesters' | 'builds' | 'createdDate' | 'feedbackEnabled' | 'isInternalGroup' | 'name' | 'publicLink' | 'publicLinkEnabled' | 'publicLinkId' | 'publicLinkLimit' | 'publicLinkLimitEnabled'",
            ).array(),
          ),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'app' | 'betaTesters' | 'builds'").array(),
          ),
        ),
        'fields[builds]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'fields[betaTesters]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'apps' | 'betaGroups' | 'builds' | 'email' | 'firstName' | 'inviteType' | 'lastName'",
            ).array(),
          ),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'limit[betaTesters]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[builds]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 1000'),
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
    .input(type({ id: type('string') })),
  patchV1BetaGroupsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/betaGroups/{id}',
      tags: ['BetaGroups'],
      successDescription: 'Single BetaGroup',
    })
    .input(
      type({
        id: type('string'),
        data: type({
          'attributes?': type({
            'feedbackEnabled?': 'boolean',
            'name?': 'string',
            'publicLinkEnabled?': 'boolean',
            'publicLinkLimit?': 'number.integer',
            'publicLinkLimitEnabled?': 'boolean',
          }),
          id: 'string',
          type: "'betaGroups'",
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
      type({
        id: type('string'),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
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
      type({
        id: type('string'),
        'fields[betaTesters]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'apps' | 'betaGroups' | 'builds' | 'email' | 'firstName' | 'inviteType' | 'lastName'",
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({
        id: type('string'),
        'fields[builds]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({
        id: type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({
        id: type('string'),
        data: type(type({ id: 'string', type: "'betaTesters'" })).array(),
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
      type({
        id: type('string'),
        data: type(type({ id: 'string', type: "'betaTesters'" })).array(),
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
      type({
        id: type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({ id: type('string'), data: type(type({ id: 'string', type: "'builds'" })).array() }),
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
      type({ id: type('string'), data: type(type({ id: 'string', type: "'builds'" })).array() }),
    ),
  getV1BetaLicenseAgreements: oc
    .route({
      method: 'GET',
      path: '/v1/betaLicenseAgreements',
      tags: ['BetaLicenseAgreements'],
      successDescription: 'List of BetaLicenseAgreements',
    })
    .input(
      type({
        'filter[app]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'fields[betaLicenseAgreements]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'agreementText' | 'app'").array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'app'[]"),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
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
      type({
        id: type('string'),
        'fields[betaLicenseAgreements]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'agreementText' | 'app'").array(),
          ),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'app'[]"),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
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
      type({
        id: type('string'),
        data: type({
          'attributes?': type({ 'agreementText?': 'string' }),
          id: 'string',
          type: "'betaLicenseAgreements'",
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
      type({
        id: type('string'),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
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
      type({
        'filter[email]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[firstName]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[inviteType]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'EMAIL' | 'PUBLIC_LINK'").array(),
          ),
        ),
        'filter[lastName]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[betaGroups]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[builds]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'email' | '-email' | 'firstName' | '-firstName' | 'inviteType' | '-inviteType' | 'lastName' | '-lastName'",
            ).array(),
          ),
        ),
        'fields[betaTesters]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'apps' | 'betaGroups' | 'builds' | 'email' | 'firstName' | 'inviteType' | 'lastName'",
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'apps' | 'betaGroups' | 'builds'").array(),
          ),
        ),
        'fields[betaGroups]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'app' | 'betaTesters' | 'builds' | 'createdDate' | 'feedbackEnabled' | 'isInternalGroup' | 'name' | 'publicLink' | 'publicLinkEnabled' | 'publicLinkId' | 'publicLinkLimit' | 'publicLinkLimitEnabled'",
            ).array(),
          ),
        ),
        'fields[builds]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'limit[apps]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[betaGroups]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[builds]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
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
      type({
        id: type('string'),
        'fields[betaTesters]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'apps' | 'betaGroups' | 'builds' | 'email' | 'firstName' | 'inviteType' | 'lastName'",
            ).array(),
          ),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'apps' | 'betaGroups' | 'builds'").array(),
          ),
        ),
        'fields[betaGroups]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'app' | 'betaTesters' | 'builds' | 'createdDate' | 'feedbackEnabled' | 'isInternalGroup' | 'name' | 'publicLink' | 'publicLinkEnabled' | 'publicLinkId' | 'publicLinkLimit' | 'publicLinkLimitEnabled'",
            ).array(),
          ),
        ),
        'fields[builds]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'limit[apps]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[betaGroups]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[builds]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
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
    .input(type({ id: type('string') })),
  getV1BetaTestersIdApps: oc
    .route({
      method: 'GET',
      path: '/v1/betaTesters/{id}/apps',
      tags: ['BetaTesters'],
      successDescription: 'List of related resources',
    })
    .input(
      type({
        id: type('string'),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({
        id: type('string'),
        'fields[betaGroups]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'app' | 'betaTesters' | 'builds' | 'createdDate' | 'feedbackEnabled' | 'isInternalGroup' | 'name' | 'publicLink' | 'publicLinkEnabled' | 'publicLinkId' | 'publicLinkLimit' | 'publicLinkLimitEnabled'",
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({
        id: type('string'),
        'fields[builds]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({
        id: type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({ id: type('string'), data: type(type({ id: 'string', type: "'apps'" })).array() }),
    ),
  getV1BetaTestersIdRelationshipsBetaGroups: oc
    .route({
      method: 'GET',
      path: '/v1/betaTesters/{id}/relationships/betaGroups',
      tags: ['BetaTesters'],
      successDescription: 'List of related linkages',
    })
    .input(
      type({
        id: type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({
        id: type('string'),
        data: type(type({ id: 'string', type: "'betaGroups'" })).array(),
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
      type({
        id: type('string'),
        data: type(type({ id: 'string', type: "'betaGroups'" })).array(),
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
      type({
        id: type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({ id: type('string'), data: type(type({ id: 'string', type: "'builds'" })).array() }),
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
      type({ id: type('string'), data: type(type({ id: 'string', type: "'builds'" })).array() }),
    ),
  getV1BuildBetaDetails: oc
    .route({
      method: 'GET',
      path: '/v1/buildBetaDetails',
      tags: ['BuildBetaDetails'],
      successDescription: 'List of BuildBetaDetails',
    })
    .input(
      type({
        'filter[build]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[id]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'fields[buildBetaDetails]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'autoNotifyEnabled' | 'build' | 'externalBuildState' | 'internalBuildState'",
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'build'[]"),
        ),
        'fields[builds]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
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
      type({
        id: type('string'),
        'fields[buildBetaDetails]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'autoNotifyEnabled' | 'build' | 'externalBuildState' | 'internalBuildState'",
            ).array(),
          ),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'build'[]"),
        ),
        'fields[builds]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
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
      type({
        id: type('string'),
        data: type({
          'attributes?': type({ 'autoNotifyEnabled?': 'boolean' }),
          id: 'string',
          type: "'buildBetaDetails'",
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
      type({
        id: type('string'),
        'fields[builds]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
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
      type({
        'filter[betaAppReviewSubmission.betaReviewState]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'WAITING_FOR_REVIEW' | 'IN_REVIEW' | 'REJECTED' | 'APPROVED'").array(),
          ),
        ),
        'filter[expired]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[preReleaseVersion.platform]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'IOS' | 'MAC_OS' | 'TV_OS'").array(),
          ),
        ),
        'filter[preReleaseVersion.version]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[processingState]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'PROCESSING' | 'FAILED' | 'INVALID' | 'VALID'").array(),
          ),
        ),
        'filter[usesNonExemptEncryption]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[version]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[app]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[appStoreVersion]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[betaGroups]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[preReleaseVersion]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[id]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'preReleaseVersion' | '-preReleaseVersion' | 'uploadedDate' | '-uploadedDate' | 'version' | '-version'",
            ).array(),
          ),
        ),
        'fields[builds]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'app' | 'appEncryptionDeclaration' | 'appStoreVersion' | 'betaAppReviewSubmission' | 'betaBuildLocalizations' | 'buildBetaDetail' | 'icons' | 'individualTesters' | 'preReleaseVersion'",
            ).array(),
          ),
        ),
        'fields[appEncryptionDeclarations]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'app' | 'appEncryptionDeclarationState' | 'availableOnFrenchStore' | 'builds' | 'codeValue' | 'containsProprietaryCryptography' | 'containsThirdPartyCryptography' | 'documentName' | 'documentType' | 'documentUrl' | 'exempt' | 'platform' | 'uploadedDate' | 'usesEncryption'",
            ).array(),
          ),
        ),
        'fields[betaAppReviewSubmissions]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'betaReviewState' | 'build'").array(),
          ),
        ),
        'fields[buildBetaDetails]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'autoNotifyEnabled' | 'build' | 'externalBuildState' | 'internalBuildState'",
            ).array(),
          ),
        ),
        'fields[buildIcons]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'iconAsset' | 'iconType'").array(),
          ),
        ),
        'fields[perfPowerMetrics]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'deviceType' | 'metricType' | 'platform'").array(),
          ),
        ),
        'fields[preReleaseVersions]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'app' | 'builds' | 'platform' | 'version'").array(),
          ),
        ),
        'fields[appStoreVersions]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'fields[diagnosticSignatures]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'diagnosticType' | 'logs' | 'signature' | 'weight'").array(),
          ),
        ),
        'fields[betaTesters]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'apps' | 'betaGroups' | 'builds' | 'email' | 'firstName' | 'inviteType' | 'lastName'",
            ).array(),
          ),
        ),
        'fields[betaBuildLocalizations]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'build' | 'locale' | 'whatsNew'").array(),
          ),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'limit[betaBuildLocalizations]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[icons]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[individualTesters]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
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
      type({
        id: type('string'),
        'fields[builds]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'app' | 'appEncryptionDeclaration' | 'appStoreVersion' | 'betaAppReviewSubmission' | 'betaBuildLocalizations' | 'buildBetaDetail' | 'icons' | 'individualTesters' | 'preReleaseVersion'",
            ).array(),
          ),
        ),
        'fields[appEncryptionDeclarations]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'app' | 'appEncryptionDeclarationState' | 'availableOnFrenchStore' | 'builds' | 'codeValue' | 'containsProprietaryCryptography' | 'containsThirdPartyCryptography' | 'documentName' | 'documentType' | 'documentUrl' | 'exempt' | 'platform' | 'uploadedDate' | 'usesEncryption'",
            ).array(),
          ),
        ),
        'fields[betaAppReviewSubmissions]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'betaReviewState' | 'build'").array(),
          ),
        ),
        'fields[buildBetaDetails]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'autoNotifyEnabled' | 'build' | 'externalBuildState' | 'internalBuildState'",
            ).array(),
          ),
        ),
        'fields[buildIcons]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'iconAsset' | 'iconType'").array(),
          ),
        ),
        'fields[perfPowerMetrics]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'deviceType' | 'metricType' | 'platform'").array(),
          ),
        ),
        'fields[preReleaseVersions]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'app' | 'builds' | 'platform' | 'version'").array(),
          ),
        ),
        'fields[appStoreVersions]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'fields[diagnosticSignatures]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'diagnosticType' | 'logs' | 'signature' | 'weight'").array(),
          ),
        ),
        'fields[betaTesters]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'apps' | 'betaGroups' | 'builds' | 'email' | 'firstName' | 'inviteType' | 'lastName'",
            ).array(),
          ),
        ),
        'fields[betaBuildLocalizations]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'build' | 'locale' | 'whatsNew'").array(),
          ),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'limit[betaBuildLocalizations]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[icons]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[individualTesters]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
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
      type({
        id: type('string'),
        data: type({
          'attributes?': type({ 'expired?': 'boolean', 'usesNonExemptEncryption?': 'boolean' }),
          id: 'string',
          'relationships?': type({
            'appEncryptionDeclaration?': type({
              'data?': type({ id: 'string', type: "'appEncryptionDeclarations'" }),
            }),
          }),
          type: "'builds'",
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
      type({
        id: type('string'),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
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
      type({
        id: type('string'),
        'fields[appEncryptionDeclarations]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'app' | 'appEncryptionDeclarationState' | 'availableOnFrenchStore' | 'builds' | 'codeValue' | 'containsProprietaryCryptography' | 'containsThirdPartyCryptography' | 'documentName' | 'documentType' | 'documentUrl' | 'exempt' | 'platform' | 'uploadedDate' | 'usesEncryption'",
            ).array(),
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
      type({
        id: type('string'),
        'fields[appStoreVersions]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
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
      type({
        id: type('string'),
        'fields[betaAppReviewSubmissions]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'betaReviewState' | 'build'").array(),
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
      type({
        id: type('string'),
        'fields[betaBuildLocalizations]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'build' | 'locale' | 'whatsNew'").array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({
        id: type('string'),
        'fields[buildBetaDetails]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'autoNotifyEnabled' | 'build' | 'externalBuildState' | 'internalBuildState'",
            ).array(),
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
      type({
        id: type('string'),
        'filter[diagnosticType]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'DISK_WRITES'[]"),
        ),
        'fields[diagnosticSignatures]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'diagnosticType' | 'logs' | 'signature' | 'weight'").array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({
        id: type('string'),
        'fields[buildIcons]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'iconAsset' | 'iconType'").array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({
        id: type('string'),
        'fields[betaTesters]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'apps' | 'betaGroups' | 'builds' | 'email' | 'firstName' | 'inviteType' | 'lastName'",
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({
        id: type('string'),
        'filter[deviceType]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[metricType]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'DISK' | 'HANG' | 'BATTERY' | 'LAUNCH' | 'MEMORY' | 'ANIMATION' | 'TERMINATION'",
            ).array(),
          ),
        ),
        'filter[platform]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'IOS'[]"),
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
      type({
        id: type('string'),
        'fields[preReleaseVersions]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'app' | 'builds' | 'platform' | 'version'").array(),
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
    .input(type({ id: type('string') }))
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
      type({
        id: type('string'),
        data: type({ id: 'string', type: "'appEncryptionDeclarations'" }),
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
      type({
        id: type('string'),
        data: type(type({ id: 'string', type: "'betaGroups'" })).array(),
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
      type({
        id: type('string'),
        data: type(type({ id: 'string', type: "'betaGroups'" })).array(),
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
      type({
        id: type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({
        id: type('string'),
        data: type(type({ id: 'string', type: "'betaTesters'" })).array(),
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
      type({
        id: type('string'),
        data: type(type({ id: 'string', type: "'betaTesters'" })).array(),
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
    .input(type({ id: type('string') })),
  patchV1BundleIdCapabilitiesId: oc
    .route({
      method: 'PATCH',
      path: '/v1/bundleIdCapabilities/{id}',
      tags: ['BundleIdCapabilities'],
      successDescription: 'Single BundleIdCapability',
    })
    .input(
      type({
        id: type('string'),
        data: type({
          'attributes?': type({
            'capabilityType?': CapabilityTypeSchema,
            'settings?': type(CapabilitySettingSchema).array(),
          }),
          id: 'string',
          type: "'bundleIdCapabilities'",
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
      type({
        'filter[identifier]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[name]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[platform]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'IOS' | 'MAC_OS'").array(),
          ),
        ),
        'filter[seedId]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[id]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'id' | '-id' | 'identifier' | '-identifier' | 'name' | '-name' | 'platform' | '-platform' | 'seedId' | '-seedId'",
            ).array(),
          ),
        ),
        'fields[bundleIds]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'app' | 'bundleIdCapabilities' | 'identifier' | 'name' | 'platform' | 'profiles' | 'seedId'",
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'app' | 'bundleIdCapabilities' | 'profiles'").array(),
          ),
        ),
        'fields[bundleIdCapabilities]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'bundleId' | 'capabilityType' | 'settings'").array(),
          ),
        ),
        'fields[profiles]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'bundleId' | 'certificates' | 'createdDate' | 'devices' | 'expirationDate' | 'name' | 'platform' | 'profileContent' | 'profileState' | 'profileType' | 'uuid'",
            ).array(),
          ),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'limit[bundleIdCapabilities]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[profiles]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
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
      type({
        id: type('string'),
        'fields[bundleIds]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'app' | 'bundleIdCapabilities' | 'identifier' | 'name' | 'platform' | 'profiles' | 'seedId'",
            ).array(),
          ),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'app' | 'bundleIdCapabilities' | 'profiles'").array(),
          ),
        ),
        'fields[bundleIdCapabilities]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'bundleId' | 'capabilityType' | 'settings'").array(),
          ),
        ),
        'fields[profiles]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'bundleId' | 'certificates' | 'createdDate' | 'devices' | 'expirationDate' | 'name' | 'platform' | 'profileContent' | 'profileState' | 'profileType' | 'uuid'",
            ).array(),
          ),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'limit[bundleIdCapabilities]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[profiles]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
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
    .input(type({ id: type('string') })),
  patchV1BundleIdsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/bundleIds/{id}',
      tags: ['BundleIds'],
      successDescription: 'Single BundleId',
    })
    .input(
      type({
        id: type('string'),
        data: type({
          'attributes?': type({ 'name?': 'string' }),
          id: 'string',
          type: "'bundleIds'",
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
      type({
        id: type('string'),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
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
      type({
        id: type('string'),
        'fields[bundleIdCapabilities]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'bundleId' | 'capabilityType' | 'settings'").array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({
        id: type('string'),
        'fields[profiles]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'bundleId' | 'certificates' | 'createdDate' | 'devices' | 'expirationDate' | 'name' | 'platform' | 'profileContent' | 'profileState' | 'profileType' | 'uuid'",
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({
        'filter[certificateType]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'IOS_DEVELOPMENT' | 'IOS_DISTRIBUTION' | 'MAC_APP_DISTRIBUTION' | 'MAC_INSTALLER_DISTRIBUTION' | 'MAC_APP_DEVELOPMENT' | 'DEVELOPER_ID_KEXT' | 'DEVELOPER_ID_APPLICATION' | 'DEVELOPMENT' | 'DISTRIBUTION'",
            ).array(),
          ),
        ),
        'filter[displayName]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[serialNumber]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[id]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'certificateType' | '-certificateType' | 'displayName' | '-displayName' | 'id' | '-id' | 'serialNumber' | '-serialNumber'",
            ).array(),
          ),
        ),
        'fields[certificates]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'certificateContent' | 'certificateType' | 'csrContent' | 'displayName' | 'expirationDate' | 'name' | 'platform' | 'serialNumber'",
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({
        id: type('string'),
        'fields[certificates]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'certificateContent' | 'certificateType' | 'csrContent' | 'displayName' | 'expirationDate' | 'name' | 'platform' | 'serialNumber'",
            ).array(),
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
    .input(type({ id: type('string') })),
  getV1Devices: oc
    .route({
      method: 'GET',
      path: '/v1/devices',
      tags: ['Devices'],
      successDescription: 'List of Devices',
    })
    .input(
      type({
        'filter[name]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[platform]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'IOS' | 'MAC_OS'").array(),
          ),
        ),
        'filter[status]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'ENABLED' | 'DISABLED'").array(),
          ),
        ),
        'filter[udid]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[id]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'id' | '-id' | 'name' | '-name' | 'platform' | '-platform' | 'status' | '-status' | 'udid' | '-udid'",
            ).array(),
          ),
        ),
        'fields[devices]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'addedDate' | 'deviceClass' | 'model' | 'name' | 'platform' | 'status' | 'udid'",
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({
        id: type('string'),
        'fields[devices]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'addedDate' | 'deviceClass' | 'model' | 'name' | 'platform' | 'status' | 'udid'",
            ).array(),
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
      type({
        id: type('string'),
        data: type({
          'attributes?': type({ 'name?': 'string', 'status?': "'ENABLED' | 'DISABLED'" }),
          id: 'string',
          type: "'devices'",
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
      type({
        id: type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({
        id: type('string'),
        'fields[endUserLicenseAgreements]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'agreementText' | 'app' | 'territories'").array(),
          ),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'app' | 'territories'").array(),
          ),
        ),
        'fields[territories]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'currency'[]"),
        ),
        'limit[territories]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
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
    .input(type({ id: type('string') })),
  patchV1EndUserLicenseAgreementsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/endUserLicenseAgreements/{id}',
      tags: ['EndUserLicenseAgreements'],
      successDescription: 'Single EndUserLicenseAgreement',
    })
    .input(
      type({
        id: type('string'),
        data: type({
          'attributes?': type({ 'agreementText?': 'string' }),
          id: 'string',
          'relationships?': type({
            'territories?': type({
              'data?': type(type({ id: 'string', type: "'territories'" })).array(),
            }),
          }),
          type: "'endUserLicenseAgreements'",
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
      type({
        id: type('string'),
        'fields[territories]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'currency'[]"),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({
        'filter[regionCode]': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[reportDate]': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[reportType]': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'FINANCIAL' | 'FINANCE_DETAIL'").array(),
          ),
        ),
        'filter[vendorNumber]': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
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
      type({
        id: type('string'),
        'filter[platform]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'IOS' | 'MAC_OS' | 'TV_OS'").array(),
          ),
        ),
        'filter[versionString]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[app]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[id]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'versionString' | '-versionString'").array(),
          ),
        ),
        'fields[gameCenterEnabledVersions]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'app' | 'compatibleVersions' | 'iconAsset' | 'platform' | 'versionString'",
            ).array(),
          ),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'app' | 'compatibleVersions'").array(),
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
      type({
        id: type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({
        id: type('string'),
        data: type(type({ id: 'string', type: "'gameCenterEnabledVersions'" })).array(),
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
      type({
        id: type('string'),
        data: type(type({ id: 'string', type: "'gameCenterEnabledVersions'" })).array(),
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
      type({
        id: type('string'),
        data: type(type({ id: 'string', type: "'gameCenterEnabledVersions'" })).array(),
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
    .input(type({ id: type('string') })),
  patchV1IdfaDeclarationsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/idfaDeclarations/{id}',
      tags: ['IdfaDeclarations'],
      successDescription: 'Single IdfaDeclaration',
    })
    .input(
      type({
        id: type('string'),
        data: type({
          'attributes?': type({
            'attributesActionWithPreviousAd?': 'boolean',
            'attributesAppInstallationToPreviousAd?': 'boolean',
            'honorsLimitedAdTracking?': 'boolean',
            'servesAds?': 'boolean',
          }),
          id: 'string',
          type: "'idfaDeclarations'",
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
      type({
        id: type('string'),
        'fields[inAppPurchases]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'apps' | 'inAppPurchaseType' | 'productId' | 'referenceName' | 'state'").array(),
          ),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'apps'[]"),
        ),
        'limit[apps]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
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
      type({
        'filter[builds.expired]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[builds.processingState]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'PROCESSING' | 'FAILED' | 'INVALID' | 'VALID'").array(),
          ),
        ),
        'filter[platform]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'IOS' | 'MAC_OS' | 'TV_OS'").array(),
          ),
        ),
        'filter[version]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[app]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[builds]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'version' | '-version'").array(),
          ),
        ),
        'fields[preReleaseVersions]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'app' | 'builds' | 'platform' | 'version'").array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'app' | 'builds'").array(),
          ),
        ),
        'fields[builds]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'limit[builds]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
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
      type({
        id: type('string'),
        'fields[preReleaseVersions]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'app' | 'builds' | 'platform' | 'version'").array(),
          ),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'app' | 'builds'").array(),
          ),
        ),
        'fields[builds]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'limit[builds]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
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
      type({
        id: type('string'),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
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
      type({
        id: type('string'),
        'fields[builds]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({
        'filter[name]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[profileState]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'ACTIVE' | 'INVALID'").array(),
          ),
        ),
        'filter[profileType]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'IOS_APP_DEVELOPMENT' | 'IOS_APP_STORE' | 'IOS_APP_ADHOC' | 'IOS_APP_INHOUSE' | 'MAC_APP_DEVELOPMENT' | 'MAC_APP_STORE' | 'MAC_APP_DIRECT' | 'TVOS_APP_DEVELOPMENT' | 'TVOS_APP_STORE' | 'TVOS_APP_ADHOC' | 'TVOS_APP_INHOUSE' | 'MAC_CATALYST_APP_DEVELOPMENT' | 'MAC_CATALYST_APP_STORE' | 'MAC_CATALYST_APP_DIRECT'",
            ).array(),
          ),
        ),
        'filter[id]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'id' | '-id' | 'name' | '-name' | 'profileState' | '-profileState' | 'profileType' | '-profileType'",
            ).array(),
          ),
        ),
        'fields[profiles]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'bundleId' | 'certificates' | 'createdDate' | 'devices' | 'expirationDate' | 'name' | 'platform' | 'profileContent' | 'profileState' | 'profileType' | 'uuid'",
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'bundleId' | 'certificates' | 'devices'").array(),
          ),
        ),
        'fields[certificates]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'certificateContent' | 'certificateType' | 'csrContent' | 'displayName' | 'expirationDate' | 'name' | 'platform' | 'serialNumber'",
            ).array(),
          ),
        ),
        'fields[devices]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'addedDate' | 'deviceClass' | 'model' | 'name' | 'platform' | 'status' | 'udid'",
            ).array(),
          ),
        ),
        'fields[bundleIds]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'app' | 'bundleIdCapabilities' | 'identifier' | 'name' | 'platform' | 'profiles' | 'seedId'",
            ).array(),
          ),
        ),
        'limit[certificates]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[devices]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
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
      type({
        id: type('string'),
        'fields[profiles]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'bundleId' | 'certificates' | 'createdDate' | 'devices' | 'expirationDate' | 'name' | 'platform' | 'profileContent' | 'profileState' | 'profileType' | 'uuid'",
            ).array(),
          ),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'bundleId' | 'certificates' | 'devices'").array(),
          ),
        ),
        'fields[certificates]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'certificateContent' | 'certificateType' | 'csrContent' | 'displayName' | 'expirationDate' | 'name' | 'platform' | 'serialNumber'",
            ).array(),
          ),
        ),
        'fields[devices]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'addedDate' | 'deviceClass' | 'model' | 'name' | 'platform' | 'status' | 'udid'",
            ).array(),
          ),
        ),
        'fields[bundleIds]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'app' | 'bundleIdCapabilities' | 'identifier' | 'name' | 'platform' | 'profiles' | 'seedId'",
            ).array(),
          ),
        ),
        'limit[certificates]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[devices]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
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
    .input(type({ id: type('string') })),
  getV1ProfilesIdBundleId: oc
    .route({
      method: 'GET',
      path: '/v1/profiles/{id}/bundleId',
      tags: ['Profiles'],
      successDescription: 'Related resource',
    })
    .input(
      type({
        id: type('string'),
        'fields[bundleIds]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'app' | 'bundleIdCapabilities' | 'identifier' | 'name' | 'platform' | 'profiles' | 'seedId'",
            ).array(),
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
      type({
        id: type('string'),
        'fields[certificates]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'certificateContent' | 'certificateType' | 'csrContent' | 'displayName' | 'expirationDate' | 'name' | 'platform' | 'serialNumber'",
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({
        id: type('string'),
        'fields[devices]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'addedDate' | 'deviceClass' | 'model' | 'name' | 'platform' | 'status' | 'udid'",
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({
        id: type('string'),
        'fields[routingAppCoverages]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'appStoreVersion' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
            ).array(),
          ),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'appStoreVersion'[]"),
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
    .input(type({ id: type('string') })),
  patchV1RoutingAppCoveragesId: oc
    .route({
      method: 'PATCH',
      path: '/v1/routingAppCoverages/{id}',
      tags: ['RoutingAppCoverages'],
      successDescription: 'Single RoutingAppCoverage',
    })
    .input(
      type({
        id: type('string'),
        data: type({
          'attributes?': type({ 'sourceFileChecksum?': 'string', 'uploaded?': 'boolean' }),
          id: 'string',
          type: "'routingAppCoverages'",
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
      type({
        'filter[frequency]': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'DAILY' | 'WEEKLY' | 'MONTHLY' | 'YEARLY'").array(),
          ),
        ),
        'filter[reportDate]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[reportSubType]': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'SUMMARY' | 'DETAILED' | 'OPT_IN'").array(),
          ),
        ),
        'filter[reportType]': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'SALES' | 'PRE_ORDER' | 'NEWSSTAND' | 'SUBSCRIPTION' | 'SUBSCRIPTION_EVENT' | 'SUBSCRIBER'",
            ).array(),
          ),
        ),
        'filter[vendorNumber]': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[version]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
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
      type({
        'fields[territories]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'currency'[]"),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({
        'filter[email]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[roles]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'ADMIN' | 'FINANCE' | 'TECHNICAL' | 'ACCOUNT_HOLDER' | 'READ_ONLY' | 'SALES' | 'MARKETING' | 'APP_MANAGER' | 'DEVELOPER' | 'ACCESS_TO_REPORTS' | 'CUSTOMER_SUPPORT' | 'CREATE_APPS' | 'CLOUD_MANAGED_DEVELOPER_ID' | 'CLOUD_MANAGED_APP_DISTRIBUTION'",
            ).array(),
          ),
        ),
        'filter[visibleApps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'email' | '-email' | 'lastName' | '-lastName'").array(),
          ),
        ),
        'fields[userInvitations]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'allAppsVisible' | 'email' | 'expirationDate' | 'firstName' | 'lastName' | 'provisioningAllowed' | 'roles' | 'visibleApps'",
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'visibleApps'[]"),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'limit[visibleApps]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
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
      type({
        id: type('string'),
        'fields[userInvitations]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'allAppsVisible' | 'email' | 'expirationDate' | 'firstName' | 'lastName' | 'provisioningAllowed' | 'roles' | 'visibleApps'",
            ).array(),
          ),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'visibleApps'[]"),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'limit[visibleApps]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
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
    .input(type({ id: type('string') })),
  getV1UserInvitationsIdVisibleApps: oc
    .route({
      method: 'GET',
      path: '/v1/userInvitations/{id}/visibleApps',
      tags: ['UserInvitations'],
      successDescription: 'List of related resources',
    })
    .input(
      type({
        id: type('string'),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({
        'filter[roles]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'ADMIN' | 'FINANCE' | 'TECHNICAL' | 'ACCOUNT_HOLDER' | 'READ_ONLY' | 'SALES' | 'MARKETING' | 'APP_MANAGER' | 'DEVELOPER' | 'ACCESS_TO_REPORTS' | 'CUSTOMER_SUPPORT' | 'CREATE_APPS' | 'CLOUD_MANAGED_DEVELOPER_ID' | 'CLOUD_MANAGED_APP_DISTRIBUTION'",
            ).array(),
          ),
        ),
        'filter[username]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter[visibleApps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'lastName' | '-lastName' | 'username' | '-username'").array(),
          ),
        ),
        'fields[users]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'allAppsVisible' | 'firstName' | 'lastName' | 'provisioningAllowed' | 'roles' | 'username' | 'visibleApps'",
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'visibleApps'[]"),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'limit[visibleApps]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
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
      type({
        id: type('string'),
        'fields[users]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'allAppsVisible' | 'firstName' | 'lastName' | 'provisioningAllowed' | 'roles' | 'username' | 'visibleApps'",
            ).array(),
          ),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to("'visibleApps'[]"),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'limit[visibleApps]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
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
    .input(type({ id: type('string') })),
  patchV1UsersId: oc
    .route({
      method: 'PATCH',
      path: '/v1/users/{id}',
      tags: ['Users'],
      successDescription: 'Single User',
    })
    .input(
      type({
        id: type('string'),
        data: type({
          'attributes?': type({
            'allAppsVisible?': 'boolean',
            'provisioningAllowed?': 'boolean',
            'roles?': type(UserRoleSchema).array(),
          }),
          id: 'string',
          'relationships?': type({
            'visibleApps?': type({ 'data?': type(type({ id: 'string', type: "'apps'" })).array() }),
          }),
          type: "'users'",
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
      type({
        id: type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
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
      type({ id: type('string'), data: type(type({ id: 'string', type: "'apps'" })).array() }),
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
      type({ id: type('string'), data: type(type({ id: 'string', type: "'apps'" })).array() }),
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
      type({ id: type('string'), data: type(type({ id: 'string', type: "'apps'" })).array() }),
    ),
  getV1UsersIdVisibleApps: oc
    .route({
      method: 'GET',
      path: '/v1/users/{id}/visibleApps',
      tags: ['Users'],
      successDescription: 'List of related resources',
    })
    .input(
      type({
        id: type('string'),
        'fields[apps]?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    )
    .output(AppsResponseSchema),
}

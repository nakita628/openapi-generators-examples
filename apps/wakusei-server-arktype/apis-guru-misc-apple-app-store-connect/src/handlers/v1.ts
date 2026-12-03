import { os } from '@orpc/server'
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
} from '../components'

export const patchV1AgeRatingDeclarationsId = os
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
          'medicalOrTreatmentInformation?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
          'profanityOrCrudeHumor?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
          'seventeenPlus?': 'boolean',
          'sexualContentGraphicAndNudity?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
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
  .output(AgeRatingDeclarationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppCategories = os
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
  .output(AppCategoriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppCategoriesId = os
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
  .output(AppCategoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppCategoriesIdParent = os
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
  .output(AppCategoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppCategoriesIdSubcategories = os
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
  .output(AppCategoriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppEncryptionDeclarations = os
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
  .output(AppEncryptionDeclarationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppEncryptionDeclarationsId = os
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
  .output(AppEncryptionDeclarationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppEncryptionDeclarationsIdApp = os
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
  .output(AppResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppEncryptionDeclarationsIdRelationshipsBuilds = os
  .route({
    method: 'POST',
    path: '/v1/appEncryptionDeclarations/{id}/relationships/builds',
    tags: ['AppEncryptionDeclarations'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(type({ id: type('string'), data: type(type({ id: 'string', type: "'builds'" })).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppInfoLocalizations = os
  .route({
    method: 'POST',
    path: '/v1/appInfoLocalizations',
    tags: ['AppInfoLocalizations'],
    successStatus: 201,
    successDescription: 'Single AppInfoLocalization',
  })
  .input(AppInfoLocalizationCreateRequestSchema)
  .output(AppInfoLocalizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppInfoLocalizationsId = os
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
  .output(AppInfoLocalizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AppInfoLocalizationsId = os
  .route({
    method: 'DELETE',
    path: '/v1/appInfoLocalizations/{id}',
    tags: ['AppInfoLocalizations'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1AppInfoLocalizationsId = os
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
  .output(AppInfoLocalizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppInfosId = os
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
  .output(AppInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1AppInfosId = os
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
          'secondaryCategory?': type({ 'data?': type({ id: 'string', type: "'appCategories'" }) }),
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
  .output(AppInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppInfosIdAgeRatingDeclaration = os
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
  .output(AgeRatingDeclarationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppInfosIdAppInfoLocalizations = os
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
  .output(AppInfoLocalizationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppInfosIdPrimaryCategory = os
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
  .output(AppCategoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppInfosIdPrimarySubcategoryOne = os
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
  .output(AppCategoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppInfosIdPrimarySubcategoryTwo = os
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
  .output(AppCategoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppInfosIdSecondaryCategory = os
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
  .output(AppCategoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppInfosIdSecondarySubcategoryOne = os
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
  .output(AppCategoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppInfosIdSecondarySubcategoryTwo = os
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
  .output(AppCategoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppPreOrders = os
  .route({
    method: 'POST',
    path: '/v1/appPreOrders',
    tags: ['AppPreOrders'],
    successStatus: 201,
    successDescription: 'Single AppPreOrder',
  })
  .input(AppPreOrderCreateRequestSchema)
  .output(AppPreOrderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppPreOrdersId = os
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
  .output(AppPreOrderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AppPreOrdersId = os
  .route({
    method: 'DELETE',
    path: '/v1/appPreOrders/{id}',
    tags: ['AppPreOrders'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1AppPreOrdersId = os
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
  .output(AppPreOrderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppPreviewSets = os
  .route({
    method: 'POST',
    path: '/v1/appPreviewSets',
    tags: ['AppPreviewSets'],
    successStatus: 201,
    successDescription: 'Single AppPreviewSet',
  })
  .input(AppPreviewSetCreateRequestSchema)
  .output(AppPreviewSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppPreviewSetsId = os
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
  .output(AppPreviewSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AppPreviewSetsId = os
  .route({
    method: 'DELETE',
    path: '/v1/appPreviewSets/{id}',
    tags: ['AppPreviewSets'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppPreviewSetsIdAppPreviews = os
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
  .output(AppPreviewsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppPreviewSetsIdRelationshipsAppPreviews = os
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
  .output(AppPreviewSetAppPreviewsLinkagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1AppPreviewSetsIdRelationshipsAppPreviews = os
  .route({
    method: 'PATCH',
    path: '/v1/appPreviewSets/{id}/relationships/appPreviews',
    tags: ['AppPreviewSets'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(
    type({ id: type('string'), data: type(type({ id: 'string', type: "'appPreviews'" })).array() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppPreviews = os
  .route({
    method: 'POST',
    path: '/v1/appPreviews',
    tags: ['AppPreviews'],
    successStatus: 201,
    successDescription: 'Single AppPreview',
  })
  .input(AppPreviewCreateRequestSchema)
  .output(AppPreviewResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppPreviewsId = os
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
  .output(AppPreviewResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AppPreviewsId = os
  .route({
    method: 'DELETE',
    path: '/v1/appPreviews/{id}',
    tags: ['AppPreviews'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1AppPreviewsId = os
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
  .output(AppPreviewResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppPricePoints = os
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
  .output(AppPricePointsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppPricePointsId = os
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
  .output(AppPricePointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppPricePointsIdTerritory = os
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
  .output(TerritoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppPriceTiers = os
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
  .output(AppPriceTiersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppPriceTiersId = os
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
  .output(AppPriceTierResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppPriceTiersIdPricePoints = os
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
  .output(AppPricePointsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppPricesId = os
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
  .output(AppPriceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppScreenshotSets = os
  .route({
    method: 'POST',
    path: '/v1/appScreenshotSets',
    tags: ['AppScreenshotSets'],
    successStatus: 201,
    successDescription: 'Single AppScreenshotSet',
  })
  .input(AppScreenshotSetCreateRequestSchema)
  .output(AppScreenshotSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppScreenshotSetsId = os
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
  .output(AppScreenshotSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AppScreenshotSetsId = os
  .route({
    method: 'DELETE',
    path: '/v1/appScreenshotSets/{id}',
    tags: ['AppScreenshotSets'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppScreenshotSetsIdAppScreenshots = os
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
  .output(AppScreenshotsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppScreenshotSetsIdRelationshipsAppScreenshots = os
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
  .output(AppScreenshotSetAppScreenshotsLinkagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1AppScreenshotSetsIdRelationshipsAppScreenshots = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppScreenshots = os
  .route({
    method: 'POST',
    path: '/v1/appScreenshots',
    tags: ['AppScreenshots'],
    successStatus: 201,
    successDescription: 'Single AppScreenshot',
  })
  .input(AppScreenshotCreateRequestSchema)
  .output(AppScreenshotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppScreenshotsId = os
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
  .output(AppScreenshotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AppScreenshotsId = os
  .route({
    method: 'DELETE',
    path: '/v1/appScreenshots/{id}',
    tags: ['AppScreenshots'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1AppScreenshotsId = os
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
  .output(AppScreenshotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppStoreReviewAttachments = os
  .route({
    method: 'POST',
    path: '/v1/appStoreReviewAttachments',
    tags: ['AppStoreReviewAttachments'],
    successStatus: 201,
    successDescription: 'Single AppStoreReviewAttachment',
  })
  .input(AppStoreReviewAttachmentCreateRequestSchema)
  .output(AppStoreReviewAttachmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppStoreReviewAttachmentsId = os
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
  .output(AppStoreReviewAttachmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AppStoreReviewAttachmentsId = os
  .route({
    method: 'DELETE',
    path: '/v1/appStoreReviewAttachments/{id}',
    tags: ['AppStoreReviewAttachments'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1AppStoreReviewAttachmentsId = os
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
  .output(AppStoreReviewAttachmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppStoreReviewDetails = os
  .route({
    method: 'POST',
    path: '/v1/appStoreReviewDetails',
    tags: ['AppStoreReviewDetails'],
    successStatus: 201,
    successDescription: 'Single AppStoreReviewDetail',
  })
  .input(AppStoreReviewDetailCreateRequestSchema)
  .output(AppStoreReviewDetailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppStoreReviewDetailsId = os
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
  .output(AppStoreReviewDetailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1AppStoreReviewDetailsId = os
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
  .output(AppStoreReviewDetailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppStoreReviewDetailsIdAppStoreReviewAttachments = os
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
  .output(AppStoreReviewAttachmentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppStoreVersionLocalizations = os
  .route({
    method: 'POST',
    path: '/v1/appStoreVersionLocalizations',
    tags: ['AppStoreVersionLocalizations'],
    successStatus: 201,
    successDescription: 'Single AppStoreVersionLocalization',
  })
  .input(AppStoreVersionLocalizationCreateRequestSchema)
  .output(AppStoreVersionLocalizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppStoreVersionLocalizationsId = os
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
  .output(AppStoreVersionLocalizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AppStoreVersionLocalizationsId = os
  .route({
    method: 'DELETE',
    path: '/v1/appStoreVersionLocalizations/{id}',
    tags: ['AppStoreVersionLocalizations'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1AppStoreVersionLocalizationsId = os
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
  .output(AppStoreVersionLocalizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppStoreVersionLocalizationsIdAppPreviewSets = os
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
  .output(AppPreviewSetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppStoreVersionLocalizationsIdAppScreenshotSets = os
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
  .output(AppScreenshotSetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppStoreVersionPhasedReleases = os
  .route({
    method: 'POST',
    path: '/v1/appStoreVersionPhasedReleases',
    tags: ['AppStoreVersionPhasedReleases'],
    successStatus: 201,
    successDescription: 'Single AppStoreVersionPhasedRelease',
  })
  .input(AppStoreVersionPhasedReleaseCreateRequestSchema)
  .output(AppStoreVersionPhasedReleaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AppStoreVersionPhasedReleasesId = os
  .route({
    method: 'DELETE',
    path: '/v1/appStoreVersionPhasedReleases/{id}',
    tags: ['AppStoreVersionPhasedReleases'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1AppStoreVersionPhasedReleasesId = os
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
  .output(AppStoreVersionPhasedReleaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppStoreVersionSubmissions = os
  .route({
    method: 'POST',
    path: '/v1/appStoreVersionSubmissions',
    tags: ['AppStoreVersionSubmissions'],
    successStatus: 201,
    successDescription: 'Single AppStoreVersionSubmission',
  })
  .input(AppStoreVersionSubmissionCreateRequestSchema)
  .output(AppStoreVersionSubmissionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AppStoreVersionSubmissionsId = os
  .route({
    method: 'DELETE',
    path: '/v1/appStoreVersionSubmissions/{id}',
    tags: ['AppStoreVersionSubmissions'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppStoreVersions = os
  .route({
    method: 'POST',
    path: '/v1/appStoreVersions',
    tags: ['AppStoreVersions'],
    successStatus: 201,
    successDescription: 'Single AppStoreVersion',
  })
  .input(AppStoreVersionCreateRequestSchema)
  .output(AppStoreVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppStoreVersionsId = os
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
  .output(AppStoreVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AppStoreVersionsId = os
  .route({
    method: 'DELETE',
    path: '/v1/appStoreVersions/{id}',
    tags: ['AppStoreVersions'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1AppStoreVersionsId = os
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
  .output(AppStoreVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppStoreVersionsIdAgeRatingDeclaration = os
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
  .output(AgeRatingDeclarationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppStoreVersionsIdAppStoreReviewDetail = os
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
  .output(AppStoreReviewDetailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppStoreVersionsIdAppStoreVersionLocalizations = os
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
  .output(AppStoreVersionLocalizationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppStoreVersionsIdAppStoreVersionPhasedRelease = os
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
  .output(AppStoreVersionPhasedReleaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppStoreVersionsIdAppStoreVersionSubmission = os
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
  .output(AppStoreVersionSubmissionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppStoreVersionsIdBuild = os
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
  .output(BuildResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppStoreVersionsIdIdfaDeclaration = os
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
  .output(IdfaDeclarationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppStoreVersionsIdRelationshipsBuild = os
  .route({
    method: 'GET',
    path: '/v1/appStoreVersions/{id}/relationships/build',
    tags: ['AppStoreVersions'],
    successDescription: 'Related linkage',
  })
  .input(type({ id: type('string') }))
  .output(AppStoreVersionBuildLinkageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1AppStoreVersionsIdRelationshipsBuild = os
  .route({
    method: 'PATCH',
    path: '/v1/appStoreVersions/{id}/relationships/build',
    tags: ['AppStoreVersions'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(type({ id: type('string'), data: type({ id: 'string', type: "'builds'" }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppStoreVersionsIdRoutingAppCoverage = os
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
  .output(RoutingAppCoverageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Apps = os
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
          type("'app' | 'compatibleVersions' | 'iconAsset' | 'platform' | 'versionString'").array(),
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
  .output(AppsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsId = os
  .route({ method: 'GET', path: '/v1/apps/{id}', tags: ['Apps'], successDescription: 'Single App' })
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
          type("'app' | 'compatibleVersions' | 'iconAsset' | 'platform' | 'versionString'").array(),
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
  .output(AppResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1AppsId = os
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
  .output(AppResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsIdAppInfos = os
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
  .output(AppInfosResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsIdAppStoreVersions = os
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
  .output(AppStoreVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsIdAvailableTerritories = os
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
  .output(TerritoriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsIdBetaAppLocalizations = os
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
  .output(BetaAppLocalizationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsIdBetaAppReviewDetail = os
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
  .output(BetaAppReviewDetailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsIdBetaGroups = os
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
  .output(BetaGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsIdBetaLicenseAgreement = os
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
  .output(BetaLicenseAgreementResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsIdBuilds = os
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
  .output(BuildsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsIdEndUserLicenseAgreement = os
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
  .output(EndUserLicenseAgreementResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsIdGameCenterEnabledVersions = os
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
          type("'app' | 'compatibleVersions' | 'iconAsset' | 'platform' | 'versionString'").array(),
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
  .output(GameCenterEnabledVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsIdInAppPurchases = os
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
  .output(InAppPurchasesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsIdPerfPowerMetrics = os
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
  .output(PerfPowerMetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsIdPreOrder = os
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
  .output(AppPreOrderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsIdPreReleaseVersions = os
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
  .output(PreReleaseVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsIdPrices = os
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
  .output(AppPricesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AppsIdRelationshipsBetaTesters = os
  .route({
    method: 'DELETE',
    path: '/v1/apps/{id}/relationships/betaTesters',
    tags: ['Apps'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(
    type({ id: type('string'), data: type(type({ id: 'string', type: "'betaTesters'" })).array() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BetaAppLocalizations = os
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
  .output(BetaAppLocalizationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BetaAppLocalizations = os
  .route({
    method: 'POST',
    path: '/v1/betaAppLocalizations',
    tags: ['BetaAppLocalizations'],
    successStatus: 201,
    successDescription: 'Single BetaAppLocalization',
  })
  .input(BetaAppLocalizationCreateRequestSchema)
  .output(BetaAppLocalizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BetaAppLocalizationsId = os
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
  .output(BetaAppLocalizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1BetaAppLocalizationsId = os
  .route({
    method: 'DELETE',
    path: '/v1/betaAppLocalizations/{id}',
    tags: ['BetaAppLocalizations'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1BetaAppLocalizationsId = os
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
  .output(BetaAppLocalizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BetaAppLocalizationsIdApp = os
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
  .output(AppResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BetaAppReviewDetails = os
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
  .output(BetaAppReviewDetailsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BetaAppReviewDetailsId = os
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
  .output(BetaAppReviewDetailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1BetaAppReviewDetailsId = os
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
  .output(BetaAppReviewDetailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BetaAppReviewDetailsIdApp = os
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
  .output(AppResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BetaAppReviewSubmissions = os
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
  .output(BetaAppReviewSubmissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BetaAppReviewSubmissions = os
  .route({
    method: 'POST',
    path: '/v1/betaAppReviewSubmissions',
    tags: ['BetaAppReviewSubmissions'],
    successStatus: 201,
    successDescription: 'Single BetaAppReviewSubmission',
  })
  .input(BetaAppReviewSubmissionCreateRequestSchema)
  .output(BetaAppReviewSubmissionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BetaAppReviewSubmissionsId = os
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
  .output(BetaAppReviewSubmissionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BetaAppReviewSubmissionsIdBuild = os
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
  .output(BuildResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BetaBuildLocalizations = os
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
  .output(BetaBuildLocalizationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BetaBuildLocalizations = os
  .route({
    method: 'POST',
    path: '/v1/betaBuildLocalizations',
    tags: ['BetaBuildLocalizations'],
    successStatus: 201,
    successDescription: 'Single BetaBuildLocalization',
  })
  .input(BetaBuildLocalizationCreateRequestSchema)
  .output(BetaBuildLocalizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BetaBuildLocalizationsId = os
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
  .output(BetaBuildLocalizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1BetaBuildLocalizationsId = os
  .route({
    method: 'DELETE',
    path: '/v1/betaBuildLocalizations/{id}',
    tags: ['BetaBuildLocalizations'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1BetaBuildLocalizationsId = os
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
  .output(BetaBuildLocalizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BetaBuildLocalizationsIdBuild = os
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
  .output(BuildResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BetaGroups = os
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
  .output(BetaGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BetaGroups = os
  .route({
    method: 'POST',
    path: '/v1/betaGroups',
    tags: ['BetaGroups'],
    successStatus: 201,
    successDescription: 'Single BetaGroup',
  })
  .input(BetaGroupCreateRequestSchema)
  .output(BetaGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BetaGroupsId = os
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
  .output(BetaGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1BetaGroupsId = os
  .route({
    method: 'DELETE',
    path: '/v1/betaGroups/{id}',
    tags: ['BetaGroups'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1BetaGroupsId = os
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
  .output(BetaGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BetaGroupsIdApp = os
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
  .output(AppResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BetaGroupsIdBetaTesters = os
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
  .output(BetaTestersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BetaGroupsIdBuilds = os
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
  .output(BuildsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BetaGroupsIdRelationshipsBetaTesters = os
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
  .output(BetaGroupBetaTestersLinkagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BetaGroupsIdRelationshipsBetaTesters = os
  .route({
    method: 'POST',
    path: '/v1/betaGroups/{id}/relationships/betaTesters',
    tags: ['BetaGroups'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(
    type({ id: type('string'), data: type(type({ id: 'string', type: "'betaTesters'" })).array() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1BetaGroupsIdRelationshipsBetaTesters = os
  .route({
    method: 'DELETE',
    path: '/v1/betaGroups/{id}/relationships/betaTesters',
    tags: ['BetaGroups'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(
    type({ id: type('string'), data: type(type({ id: 'string', type: "'betaTesters'" })).array() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BetaGroupsIdRelationshipsBuilds = os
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
  .output(BetaGroupBuildsLinkagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BetaGroupsIdRelationshipsBuilds = os
  .route({
    method: 'POST',
    path: '/v1/betaGroups/{id}/relationships/builds',
    tags: ['BetaGroups'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(type({ id: type('string'), data: type(type({ id: 'string', type: "'builds'" })).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1BetaGroupsIdRelationshipsBuilds = os
  .route({
    method: 'DELETE',
    path: '/v1/betaGroups/{id}/relationships/builds',
    tags: ['BetaGroups'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(type({ id: type('string'), data: type(type({ id: 'string', type: "'builds'" })).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BetaLicenseAgreements = os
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
  .output(BetaLicenseAgreementsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BetaLicenseAgreementsId = os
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
  .output(BetaLicenseAgreementResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1BetaLicenseAgreementsId = os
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
  .output(BetaLicenseAgreementResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BetaLicenseAgreementsIdApp = os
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
  .output(AppResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BetaTesterInvitations = os
  .route({
    method: 'POST',
    path: '/v1/betaTesterInvitations',
    tags: ['BetaTesterInvitations'],
    successStatus: 201,
    successDescription: 'Single BetaTesterInvitation',
  })
  .input(BetaTesterInvitationCreateRequestSchema)
  .output(BetaTesterInvitationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BetaTesters = os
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
  .output(BetaTestersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BetaTesters = os
  .route({
    method: 'POST',
    path: '/v1/betaTesters',
    tags: ['BetaTesters'],
    successStatus: 201,
    successDescription: 'Single BetaTester',
  })
  .input(BetaTesterCreateRequestSchema)
  .output(BetaTesterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BetaTestersId = os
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
  .output(BetaTesterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1BetaTestersId = os
  .route({
    method: 'DELETE',
    path: '/v1/betaTesters/{id}',
    tags: ['BetaTesters'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BetaTestersIdApps = os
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
  .output(AppsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BetaTestersIdBetaGroups = os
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
  .output(BetaGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BetaTestersIdBuilds = os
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
  .output(BuildsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BetaTestersIdRelationshipsApps = os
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
  .output(BetaTesterAppsLinkagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1BetaTestersIdRelationshipsApps = os
  .route({
    method: 'DELETE',
    path: '/v1/betaTesters/{id}/relationships/apps',
    tags: ['BetaTesters'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(type({ id: type('string'), data: type(type({ id: 'string', type: "'apps'" })).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BetaTestersIdRelationshipsBetaGroups = os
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
  .output(BetaTesterBetaGroupsLinkagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BetaTestersIdRelationshipsBetaGroups = os
  .route({
    method: 'POST',
    path: '/v1/betaTesters/{id}/relationships/betaGroups',
    tags: ['BetaTesters'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(
    type({ id: type('string'), data: type(type({ id: 'string', type: "'betaGroups'" })).array() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1BetaTestersIdRelationshipsBetaGroups = os
  .route({
    method: 'DELETE',
    path: '/v1/betaTesters/{id}/relationships/betaGroups',
    tags: ['BetaTesters'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(
    type({ id: type('string'), data: type(type({ id: 'string', type: "'betaGroups'" })).array() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BetaTestersIdRelationshipsBuilds = os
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
  .output(BetaTesterBuildsLinkagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BetaTestersIdRelationshipsBuilds = os
  .route({
    method: 'POST',
    path: '/v1/betaTesters/{id}/relationships/builds',
    tags: ['BetaTesters'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(type({ id: type('string'), data: type(type({ id: 'string', type: "'builds'" })).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1BetaTestersIdRelationshipsBuilds = os
  .route({
    method: 'DELETE',
    path: '/v1/betaTesters/{id}/relationships/builds',
    tags: ['BetaTesters'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(type({ id: type('string'), data: type(type({ id: 'string', type: "'builds'" })).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BuildBetaDetails = os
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
  .output(BuildBetaDetailsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BuildBetaDetailsId = os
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
  .output(BuildBetaDetailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1BuildBetaDetailsId = os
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
  .output(BuildBetaDetailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BuildBetaDetailsIdBuild = os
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
  .output(BuildResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BuildBetaNotifications = os
  .route({
    method: 'POST',
    path: '/v1/buildBetaNotifications',
    tags: ['BuildBetaNotifications'],
    successStatus: 201,
    successDescription: 'Single BuildBetaNotification',
  })
  .input(BuildBetaNotificationCreateRequestSchema)
  .output(BuildBetaNotificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Builds = os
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
  .output(BuildsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BuildsId = os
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
  .output(BuildResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1BuildsId = os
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
  .output(BuildResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BuildsIdApp = os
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
  .output(AppResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BuildsIdAppEncryptionDeclaration = os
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
  .output(AppEncryptionDeclarationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BuildsIdAppStoreVersion = os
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
  .output(AppStoreVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BuildsIdBetaAppReviewSubmission = os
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
  .output(BetaAppReviewSubmissionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BuildsIdBetaBuildLocalizations = os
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
  .output(BetaBuildLocalizationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BuildsIdBuildBetaDetail = os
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
  .output(BuildBetaDetailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BuildsIdDiagnosticSignatures = os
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
  .output(DiagnosticSignaturesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BuildsIdIcons = os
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
  .output(BuildIconsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BuildsIdIndividualTesters = os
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
  .output(BetaTestersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BuildsIdPerfPowerMetrics = os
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
  .output(PerfPowerMetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BuildsIdPreReleaseVersion = os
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
  .output(PrereleaseVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BuildsIdRelationshipsAppEncryptionDeclaration = os
  .route({
    method: 'GET',
    path: '/v1/builds/{id}/relationships/appEncryptionDeclaration',
    tags: ['Builds'],
    successDescription: 'Related linkage',
  })
  .input(type({ id: type('string') }))
  .output(BuildAppEncryptionDeclarationLinkageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1BuildsIdRelationshipsAppEncryptionDeclaration = os
  .route({
    method: 'PATCH',
    path: '/v1/builds/{id}/relationships/appEncryptionDeclaration',
    tags: ['Builds'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(
    type({ id: type('string'), data: type({ id: 'string', type: "'appEncryptionDeclarations'" }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BuildsIdRelationshipsBetaGroups = os
  .route({
    method: 'POST',
    path: '/v1/builds/{id}/relationships/betaGroups',
    tags: ['Builds'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(
    type({ id: type('string'), data: type(type({ id: 'string', type: "'betaGroups'" })).array() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1BuildsIdRelationshipsBetaGroups = os
  .route({
    method: 'DELETE',
    path: '/v1/builds/{id}/relationships/betaGroups',
    tags: ['Builds'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(
    type({ id: type('string'), data: type(type({ id: 'string', type: "'betaGroups'" })).array() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BuildsIdRelationshipsIndividualTesters = os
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
  .output(BuildIndividualTestersLinkagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BuildsIdRelationshipsIndividualTesters = os
  .route({
    method: 'POST',
    path: '/v1/builds/{id}/relationships/individualTesters',
    tags: ['Builds'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(
    type({ id: type('string'), data: type(type({ id: 'string', type: "'betaTesters'" })).array() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1BuildsIdRelationshipsIndividualTesters = os
  .route({
    method: 'DELETE',
    path: '/v1/builds/{id}/relationships/individualTesters',
    tags: ['Builds'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(
    type({ id: type('string'), data: type(type({ id: 'string', type: "'betaTesters'" })).array() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BundleIdCapabilities = os
  .route({
    method: 'POST',
    path: '/v1/bundleIdCapabilities',
    tags: ['BundleIdCapabilities'],
    successStatus: 201,
    successDescription: 'Single BundleIdCapability',
  })
  .input(BundleIdCapabilityCreateRequestSchema)
  .output(BundleIdCapabilityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1BundleIdCapabilitiesId = os
  .route({
    method: 'DELETE',
    path: '/v1/bundleIdCapabilities/{id}',
    tags: ['BundleIdCapabilities'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1BundleIdCapabilitiesId = os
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
  .output(BundleIdCapabilityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BundleIds = os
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
  .output(BundleIdsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BundleIds = os
  .route({
    method: 'POST',
    path: '/v1/bundleIds',
    tags: ['BundleIds'],
    successStatus: 201,
    successDescription: 'Single BundleId',
  })
  .input(BundleIdCreateRequestSchema)
  .output(BundleIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BundleIdsId = os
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
  .output(BundleIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1BundleIdsId = os
  .route({
    method: 'DELETE',
    path: '/v1/bundleIds/{id}',
    tags: ['BundleIds'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1BundleIdsId = os
  .route({
    method: 'PATCH',
    path: '/v1/bundleIds/{id}',
    tags: ['BundleIds'],
    successDescription: 'Single BundleId',
  })
  .input(
    type({
      id: type('string'),
      data: type({ 'attributes?': type({ 'name?': 'string' }), id: 'string', type: "'bundleIds'" }),
    }),
  )
  .output(BundleIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BundleIdsIdApp = os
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
  .output(AppResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BundleIdsIdBundleIdCapabilities = os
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
  .output(BundleIdCapabilitiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BundleIdsIdProfiles = os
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
  .output(ProfilesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Certificates = os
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
  .output(CertificatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Certificates = os
  .route({
    method: 'POST',
    path: '/v1/certificates',
    tags: ['Certificates'],
    successStatus: 201,
    successDescription: 'Single Certificate',
  })
  .input(CertificateCreateRequestSchema)
  .output(CertificateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CertificatesId = os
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
  .output(CertificateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1CertificatesId = os
  .route({
    method: 'DELETE',
    path: '/v1/certificates/{id}',
    tags: ['Certificates'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Devices = os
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
  .output(DevicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Devices = os
  .route({
    method: 'POST',
    path: '/v1/devices',
    tags: ['Devices'],
    successStatus: 201,
    successDescription: 'Single Device',
  })
  .input(DeviceCreateRequestSchema)
  .output(DeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1DevicesId = os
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
  .output(DeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1DevicesId = os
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
  .output(DeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1DiagnosticSignaturesIdLogs = os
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
  .output(DiagnosticLogsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1EndUserLicenseAgreements = os
  .route({
    method: 'POST',
    path: '/v1/endUserLicenseAgreements',
    tags: ['EndUserLicenseAgreements'],
    successStatus: 201,
    successDescription: 'Single EndUserLicenseAgreement',
  })
  .input(EndUserLicenseAgreementCreateRequestSchema)
  .output(EndUserLicenseAgreementResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EndUserLicenseAgreementsId = os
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
  .output(EndUserLicenseAgreementResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1EndUserLicenseAgreementsId = os
  .route({
    method: 'DELETE',
    path: '/v1/endUserLicenseAgreements/{id}',
    tags: ['EndUserLicenseAgreements'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1EndUserLicenseAgreementsId = os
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
  .output(EndUserLicenseAgreementResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EndUserLicenseAgreementsIdTerritories = os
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
  .output(TerritoriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FinanceReports = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1GameCenterEnabledVersionsIdCompatibleVersions = os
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
          type("'app' | 'compatibleVersions' | 'iconAsset' | 'platform' | 'versionString'").array(),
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
  .output(GameCenterEnabledVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions = os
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
  .output(GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1IdfaDeclarations = os
  .route({
    method: 'POST',
    path: '/v1/idfaDeclarations',
    tags: ['IdfaDeclarations'],
    successStatus: 201,
    successDescription: 'Single IdfaDeclaration',
  })
  .input(IdfaDeclarationCreateRequestSchema)
  .output(IdfaDeclarationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1IdfaDeclarationsId = os
  .route({
    method: 'DELETE',
    path: '/v1/idfaDeclarations/{id}',
    tags: ['IdfaDeclarations'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1IdfaDeclarationsId = os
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
  .output(IdfaDeclarationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1InAppPurchasesId = os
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
  .output(InAppPurchaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PreReleaseVersions = os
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
  .output(PreReleaseVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PreReleaseVersionsId = os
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
  .output(PrereleaseVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PreReleaseVersionsIdApp = os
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
  .output(AppResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PreReleaseVersionsIdBuilds = os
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
  .output(BuildsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Profiles = os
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
  .output(ProfilesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Profiles = os
  .route({
    method: 'POST',
    path: '/v1/profiles',
    tags: ['Profiles'],
    successStatus: 201,
    successDescription: 'Single Profile',
  })
  .input(ProfileCreateRequestSchema)
  .output(ProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProfilesId = os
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
  .output(ProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProfilesId = os
  .route({
    method: 'DELETE',
    path: '/v1/profiles/{id}',
    tags: ['Profiles'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProfilesIdBundleId = os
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
  .output(BundleIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProfilesIdCertificates = os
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
  .output(CertificatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProfilesIdDevices = os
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
  .output(DevicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1RoutingAppCoverages = os
  .route({
    method: 'POST',
    path: '/v1/routingAppCoverages',
    tags: ['RoutingAppCoverages'],
    successStatus: 201,
    successDescription: 'Single RoutingAppCoverage',
  })
  .input(RoutingAppCoverageCreateRequestSchema)
  .output(RoutingAppCoverageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1RoutingAppCoveragesId = os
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
  .output(RoutingAppCoverageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1RoutingAppCoveragesId = os
  .route({
    method: 'DELETE',
    path: '/v1/routingAppCoverages/{id}',
    tags: ['RoutingAppCoverages'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1RoutingAppCoveragesId = os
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
  .output(RoutingAppCoverageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SalesReports = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Territories = os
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
  .output(TerritoriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1UserInvitations = os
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
  .output(UserInvitationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1UserInvitations = os
  .route({
    method: 'POST',
    path: '/v1/userInvitations',
    tags: ['UserInvitations'],
    successStatus: 201,
    successDescription: 'Single UserInvitation',
  })
  .input(UserInvitationCreateRequestSchema)
  .output(UserInvitationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1UserInvitationsId = os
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
  .output(UserInvitationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1UserInvitationsId = os
  .route({
    method: 'DELETE',
    path: '/v1/userInvitations/{id}',
    tags: ['UserInvitations'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1UserInvitationsIdVisibleApps = os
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
  .output(AppsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Users = os
  .route({ method: 'GET', path: '/v1/users', tags: ['Users'], successDescription: 'List of Users' })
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
  .output(UsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1UsersId = os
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
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1UsersId = os
  .route({
    method: 'DELETE',
    path: '/v1/users/{id}',
    tags: ['Users'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1UsersId = os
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
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1UsersIdRelationshipsVisibleApps = os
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
  .output(UserVisibleAppsLinkagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1UsersIdRelationshipsVisibleApps = os
  .route({
    method: 'POST',
    path: '/v1/users/{id}/relationships/visibleApps',
    tags: ['Users'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(type({ id: type('string'), data: type(type({ id: 'string', type: "'apps'" })).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1UsersIdRelationshipsVisibleApps = os
  .route({
    method: 'DELETE',
    path: '/v1/users/{id}/relationships/visibleApps',
    tags: ['Users'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(type({ id: type('string'), data: type(type({ id: 'string', type: "'apps'" })).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1UsersIdRelationshipsVisibleApps = os
  .route({
    method: 'PATCH',
    path: '/v1/users/{id}/relationships/visibleApps',
    tags: ['Users'],
    successStatus: 204,
    successDescription: 'Success (no content)',
  })
  .input(type({ id: type('string'), data: type(type({ id: 'string', type: "'apps'" })).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1UsersIdVisibleApps = os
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
  .output(AppsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

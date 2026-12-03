import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  patchV1AgeRatingDeclarationsId: t.procedure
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
    .output(AgeRatingDeclarationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppCategories: t.procedure
    .input(
      v.partial(
        v.object({
          'filter[platforms]': v.array(v.picklist(['IOS', 'MAC_OS', 'TV_OS'])),
          'exists[parent]': v.array(v.string()),
          'fields[appCategories]': v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
          limit: v.pipe(v.number(), v.integer(), v.maxValue(200)),
          include: v.array(v.picklist(['parent', 'subcategories'])),
          'limit[subcategories]': v.pipe(v.number(), v.integer(), v.maxValue(50)),
        }),
      ),
    )
    .output(AppCategoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppCategoriesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[appCategories]': v.optional(
          v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
        ),
        include: v.optional(v.array(v.picklist(['parent', 'subcategories']))),
        'limit[subcategories]': v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50))),
      }),
    )
    .output(AppCategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppCategoriesIdParent: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[appCategories]': v.optional(
          v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
        ),
      }),
    )
    .output(AppCategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppCategoriesIdSubcategories: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[appCategories]': v.optional(
          v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
      }),
    )
    .output(AppCategoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppEncryptionDeclarations: t.procedure
    .input(
      v.partial(
        v.object({
          'filter[platform]': v.array(v.picklist(['IOS', 'MAC_OS', 'TV_OS'])),
          'filter[app]': v.array(v.string()),
          'filter[builds]': v.array(v.string()),
          'fields[appEncryptionDeclarations]': v.array(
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
          limit: v.pipe(v.number(), v.integer(), v.maxValue(200)),
          include: v.array(v.literal('app')),
          'fields[apps]': v.array(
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
        }),
      ),
    )
    .output(AppEncryptionDeclarationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppEncryptionDeclarationsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[appEncryptionDeclarations]': v.optional(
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
        include: v.optional(v.array(v.literal('app'))),
        'fields[apps]': v.optional(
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
      }),
    )
    .output(AppEncryptionDeclarationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppEncryptionDeclarationsIdApp: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[apps]': v.optional(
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
      }),
    )
    .output(AppResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppEncryptionDeclarationsIdRelationshipsBuilds: t.procedure
    .input(
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('builds') })),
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
      v.object({
        id: v.string(),
        'fields[appInfoLocalizations]': v.optional(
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
        include: v.optional(v.array(v.literal('appInfo'))),
      }),
    )
    .output(AppInfoLocalizationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppInfoLocalizationsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1AppInfoLocalizationsId: t.procedure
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
    .output(AppInfoLocalizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfosId: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[appInfos]': v.optional(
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
        include: v.optional(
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
        'fields[ageRatingDeclarations]': v.optional(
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
        'fields[appCategories]': v.optional(
          v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
        ),
        'fields[appInfoLocalizations]': v.optional(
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
        'limit[appInfoLocalizations]': v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50))),
      }),
    )
    .output(AppInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppInfosId: t.procedure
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
    .output(AppInfoResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfosIdAgeRatingDeclaration: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[ageRatingDeclarations]': v.optional(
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
      }),
    )
    .output(AgeRatingDeclarationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfosIdAppInfoLocalizations: t.procedure
    .input(
      v.object({
        id: v.string(),
        'filter[locale]': v.optional(v.array(v.string())),
        'fields[appInfos]': v.optional(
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
        'fields[appInfoLocalizations]': v.optional(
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
        include: v.optional(v.array(v.literal('appInfo'))),
      }),
    )
    .output(AppInfoLocalizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfosIdPrimaryCategory: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[appCategories]': v.optional(
          v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
        ),
      }),
    )
    .output(AppCategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfosIdPrimarySubcategoryOne: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[appCategories]': v.optional(
          v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
        ),
      }),
    )
    .output(AppCategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfosIdPrimarySubcategoryTwo: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[appCategories]': v.optional(
          v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
        ),
      }),
    )
    .output(AppCategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfosIdSecondaryCategory: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[appCategories]': v.optional(
          v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
        ),
      }),
    )
    .output(AppCategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfosIdSecondarySubcategoryOne: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[appCategories]': v.optional(
          v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
        ),
      }),
    )
    .output(AppCategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfosIdSecondarySubcategoryTwo: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[appCategories]': v.optional(
          v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
        ),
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
      v.object({
        id: v.string(),
        'fields[appPreOrders]': v.optional(
          v.array(v.picklist(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
        ),
        include: v.optional(v.array(v.literal('app'))),
      }),
    )
    .output(AppPreOrderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppPreOrdersId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1AppPreOrdersId: t.procedure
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
      v.object({
        id: v.string(),
        'fields[appPreviewSets]': v.optional(
          v.array(v.picklist(['appPreviews', 'appStoreVersionLocalization', 'previewType'])),
        ),
        include: v.optional(v.array(v.picklist(['appPreviews', 'appStoreVersionLocalization']))),
        'fields[appPreviews]': v.optional(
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
        'limit[appPreviews]': v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50))),
      }),
    )
    .output(AppPreviewSetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppPreviewSetsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AppPreviewSetsIdAppPreviews: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[appPreviews]': v.optional(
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
        'fields[appPreviewSets]': v.optional(
          v.array(v.picklist(['appPreviews', 'appStoreVersionLocalization', 'previewType'])),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
        include: v.optional(v.array(v.literal('appPreviewSet'))),
      }),
    )
    .output(AppPreviewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPreviewSetsIdRelationshipsAppPreviews: t.procedure
    .input(
      v.object({
        id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
      }),
    )
    .output(AppPreviewSetAppPreviewsLinkagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppPreviewSetsIdRelationshipsAppPreviews: t.procedure
    .input(
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('appPreviews') })),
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
      v.object({
        id: v.string(),
        'fields[appPreviews]': v.optional(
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
        include: v.optional(v.array(v.literal('appPreviewSet'))),
      }),
    )
    .output(AppPreviewResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppPreviewsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1AppPreviewsId: t.procedure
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
    .output(AppPreviewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPricePoints: t.procedure
    .input(
      v.partial(
        v.object({
          'filter[priceTier]': v.array(v.string()),
          'filter[territory]': v.array(v.string()),
          'fields[appPricePoints]': v.array(
            v.picklist(['customerPrice', 'priceTier', 'proceeds', 'territory']),
          ),
          limit: v.pipe(v.number(), v.integer(), v.maxValue(200)),
          include: v.array(v.picklist(['priceTier', 'territory'])),
          'fields[territories]': v.array(v.literal('currency')),
        }),
      ),
    )
    .output(AppPricePointsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPricePointsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[appPricePoints]': v.optional(
          v.array(v.picklist(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
        ),
        include: v.optional(v.array(v.picklist(['priceTier', 'territory']))),
        'fields[territories]': v.optional(v.array(v.literal('currency'))),
      }),
    )
    .output(AppPricePointResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPricePointsIdTerritory: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[territories]': v.optional(v.array(v.literal('currency'))),
      }),
    )
    .output(TerritoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPriceTiers: t.procedure
    .input(
      v.partial(
        v.object({
          'filter[id]': v.array(v.string()),
          'fields[appPriceTiers]': v.array(v.literal('pricePoints')),
          limit: v.pipe(v.number(), v.integer(), v.maxValue(200)),
          include: v.array(v.literal('pricePoints')),
          'fields[appPricePoints]': v.array(
            v.picklist(['customerPrice', 'priceTier', 'proceeds', 'territory']),
          ),
          'limit[pricePoints]': v.pipe(v.number(), v.integer(), v.maxValue(50)),
        }),
      ),
    )
    .output(AppPriceTiersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPriceTiersId: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[appPriceTiers]': v.optional(v.array(v.literal('pricePoints'))),
        include: v.optional(v.array(v.literal('pricePoints'))),
        'fields[appPricePoints]': v.optional(
          v.array(v.picklist(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
        ),
        'limit[pricePoints]': v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50))),
      }),
    )
    .output(AppPriceTierResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPriceTiersIdPricePoints: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[appPricePoints]': v.optional(
          v.array(v.picklist(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
      }),
    )
    .output(AppPricePointsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPricesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[appPrices]': v.optional(v.array(v.picklist(['app', 'priceTier']))),
        include: v.optional(v.array(v.picklist(['app', 'priceTier']))),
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
      v.object({
        id: v.string(),
        'fields[appScreenshotSets]': v.optional(
          v.array(
            v.picklist(['appScreenshots', 'appStoreVersionLocalization', 'screenshotDisplayType']),
          ),
        ),
        include: v.optional(v.array(v.picklist(['appScreenshots', 'appStoreVersionLocalization']))),
        'fields[appScreenshots]': v.optional(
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
        'limit[appScreenshots]': v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50))),
      }),
    )
    .output(AppScreenshotSetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppScreenshotSetsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AppScreenshotSetsIdAppScreenshots: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[appScreenshotSets]': v.optional(
          v.array(
            v.picklist(['appScreenshots', 'appStoreVersionLocalization', 'screenshotDisplayType']),
          ),
        ),
        'fields[appScreenshots]': v.optional(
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
        include: v.optional(v.array(v.literal('appScreenshotSet'))),
      }),
    )
    .output(AppScreenshotsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppScreenshotSetsIdRelationshipsAppScreenshots: t.procedure
    .input(
      v.object({
        id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
      }),
    )
    .output(AppScreenshotSetAppScreenshotsLinkagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppScreenshotSetsIdRelationshipsAppScreenshots: t.procedure
    .input(
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('appScreenshots') })),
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
      v.object({
        id: v.string(),
        'fields[appScreenshots]': v.optional(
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
        include: v.optional(v.array(v.literal('appScreenshotSet'))),
      }),
    )
    .output(AppScreenshotResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppScreenshotsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1AppScreenshotsId: t.procedure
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
      v.object({
        id: v.string(),
        'fields[appStoreReviewAttachments]': v.optional(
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
        include: v.optional(v.array(v.literal('appStoreReviewDetail'))),
      }),
    )
    .output(AppStoreReviewAttachmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppStoreReviewAttachmentsId: t.procedure
    .input(v.object({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppStoreReviewAttachmentsId: t.procedure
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
      v.object({
        id: v.string(),
        'fields[appStoreReviewDetails]': v.optional(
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
        include: v.optional(v.array(v.picklist(['appStoreReviewAttachments', 'appStoreVersion']))),
        'fields[appStoreReviewAttachments]': v.optional(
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
        'limit[appStoreReviewAttachments]': v.optional(
          v.pipe(v.number(), v.integer(), v.maxValue(50)),
        ),
      }),
    )
    .output(AppStoreReviewDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppStoreReviewDetailsId: t.procedure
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
    .output(AppStoreReviewDetailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreReviewDetailsIdAppStoreReviewAttachments: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[appStoreReviewDetails]': v.optional(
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
        'fields[appStoreReviewAttachments]': v.optional(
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
        include: v.optional(v.array(v.literal('appStoreReviewDetail'))),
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
      v.object({
        id: v.string(),
        'fields[appStoreVersionLocalizations]': v.optional(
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
        include: v.optional(
          v.array(v.picklist(['appPreviewSets', 'appScreenshotSets', 'appStoreVersion'])),
        ),
        'fields[appScreenshotSets]': v.optional(
          v.array(
            v.picklist(['appScreenshots', 'appStoreVersionLocalization', 'screenshotDisplayType']),
          ),
        ),
        'fields[appPreviewSets]': v.optional(
          v.array(v.picklist(['appPreviews', 'appStoreVersionLocalization', 'previewType'])),
        ),
        'limit[appPreviewSets]': v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50))),
        'limit[appScreenshotSets]': v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50))),
      }),
    )
    .output(AppStoreVersionLocalizationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppStoreVersionLocalizationsId: t.procedure
    .input(v.object({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppStoreVersionLocalizationsId: t.procedure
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
    .output(AppStoreVersionLocalizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionLocalizationsIdAppPreviewSets: t.procedure
    .input(
      v.object({
        id: v.string(),
        'filter[previewType]': v.optional(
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
        'fields[appStoreVersionLocalizations]': v.optional(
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
        'fields[appPreviews]': v.optional(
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
        'fields[appPreviewSets]': v.optional(
          v.array(v.picklist(['appPreviews', 'appStoreVersionLocalization', 'previewType'])),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
        include: v.optional(v.array(v.picklist(['appPreviews', 'appStoreVersionLocalization']))),
      }),
    )
    .output(AppPreviewSetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionLocalizationsIdAppScreenshotSets: t.procedure
    .input(
      v.object({
        id: v.string(),
        'filter[screenshotDisplayType]': v.optional(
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
        'fields[appStoreVersionLocalizations]': v.optional(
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
        'fields[appScreenshotSets]': v.optional(
          v.array(
            v.picklist(['appScreenshots', 'appStoreVersionLocalization', 'screenshotDisplayType']),
          ),
        ),
        'fields[appScreenshots]': v.optional(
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
        include: v.optional(v.array(v.picklist(['appScreenshots', 'appStoreVersionLocalization']))),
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
    .input(v.object({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppStoreVersionPhasedReleasesId: t.procedure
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
    .input(v.object({ id: v.string() }))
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
      v.object({
        id: v.string(),
        'fields[appStoreVersions]': v.optional(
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
        include: v.optional(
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
        'fields[appStoreVersionLocalizations]': v.optional(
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
        'fields[idfaDeclarations]': v.optional(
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
        'fields[routingAppCoverages]': v.optional(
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
        'fields[appStoreVersionPhasedReleases]': v.optional(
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
        'fields[ageRatingDeclarations]': v.optional(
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
        'fields[appStoreReviewDetails]': v.optional(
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
        'fields[builds]': v.optional(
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
        'fields[appStoreVersionSubmissions]': v.optional(v.array(v.literal('appStoreVersion'))),
        'limit[appStoreVersionLocalizations]': v.optional(
          v.pipe(v.number(), v.integer(), v.maxValue(50)),
        ),
      }),
    )
    .output(AppStoreVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppStoreVersionsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1AppStoreVersionsId: t.procedure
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
    .output(AppStoreVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsIdAgeRatingDeclaration: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[ageRatingDeclarations]': v.optional(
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
      }),
    )
    .output(AgeRatingDeclarationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsIdAppStoreReviewDetail: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[appStoreReviewDetails]': v.optional(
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
        'fields[appStoreVersions]': v.optional(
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
        'fields[appStoreReviewAttachments]': v.optional(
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
        include: v.optional(v.array(v.picklist(['appStoreReviewAttachments', 'appStoreVersion']))),
      }),
    )
    .output(AppStoreReviewDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsIdAppStoreVersionLocalizations: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[appStoreVersionLocalizations]': v.optional(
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
      }),
    )
    .output(AppStoreVersionLocalizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsIdAppStoreVersionPhasedRelease: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[appStoreVersionPhasedReleases]': v.optional(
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
      }),
    )
    .output(AppStoreVersionPhasedReleaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsIdAppStoreVersionSubmission: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[appStoreVersions]': v.optional(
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
        'fields[appStoreVersionSubmissions]': v.optional(v.array(v.literal('appStoreVersion'))),
        include: v.optional(v.array(v.literal('appStoreVersion'))),
      }),
    )
    .output(AppStoreVersionSubmissionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsIdBuild: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[builds]': v.optional(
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
      }),
    )
    .output(BuildResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsIdIdfaDeclaration: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[idfaDeclarations]': v.optional(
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
      }),
    )
    .output(IdfaDeclarationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsIdRelationshipsBuild: t.procedure
    .input(v.object({ id: v.string() }))
    .output(AppStoreVersionBuildLinkageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppStoreVersionsIdRelationshipsBuild: t.procedure
    .input(
      v.object({ id: v.string(), data: v.object({ id: v.string(), type: v.literal('builds') }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsIdRoutingAppCoverage: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[routingAppCoverages]': v.optional(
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
      }),
    )
    .output(RoutingAppCoverageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Apps: t.procedure
    .input(
      v.partial(
        v.object({
          'filter[appStoreVersions.appStoreState]': v.array(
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
          'filter[appStoreVersions.platform]': v.array(v.picklist(['IOS', 'MAC_OS', 'TV_OS'])),
          'filter[bundleId]': v.array(v.string()),
          'filter[name]': v.array(v.string()),
          'filter[sku]': v.array(v.string()),
          'filter[appStoreVersions]': v.array(v.string()),
          'filter[id]': v.array(v.string()),
          'exists[gameCenterEnabledVersions]': v.array(v.string()),
          sort: v.array(v.picklist(['bundleId', '-bundleId', 'name', '-name', 'sku', '-sku'])),
          'fields[apps]': v.array(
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
          limit: v.pipe(v.number(), v.integer(), v.maxValue(200)),
          include: v.array(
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
          'fields[betaGroups]': v.array(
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
          'fields[perfPowerMetrics]': v.array(v.picklist(['deviceType', 'metricType', 'platform'])),
          'fields[appInfos]': v.array(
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
          'fields[appPreOrders]': v.array(
            v.picklist(['app', 'appReleaseDate', 'preOrderAvailableDate']),
          ),
          'fields[preReleaseVersions]': v.array(
            v.picklist(['app', 'builds', 'platform', 'version']),
          ),
          'fields[appPrices]': v.array(v.picklist(['app', 'priceTier'])),
          'fields[inAppPurchases]': v.array(
            v.picklist(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state']),
          ),
          'fields[betaAppReviewDetails]': v.array(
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
          'fields[territories]': v.array(v.literal('currency')),
          'fields[gameCenterEnabledVersions]': v.array(
            v.picklist(['app', 'compatibleVersions', 'iconAsset', 'platform', 'versionString']),
          ),
          'fields[appStoreVersions]': v.array(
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
          'fields[builds]': v.array(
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
          'fields[betaAppLocalizations]': v.array(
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
          'fields[betaLicenseAgreements]': v.array(v.picklist(['agreementText', 'app'])),
          'fields[endUserLicenseAgreements]': v.array(
            v.picklist(['agreementText', 'app', 'territories']),
          ),
          'limit[appInfos]': v.pipe(v.number(), v.integer(), v.maxValue(50)),
          'limit[appStoreVersions]': v.pipe(v.number(), v.integer(), v.maxValue(50)),
          'limit[availableTerritories]': v.pipe(v.number(), v.integer(), v.maxValue(50)),
          'limit[betaAppLocalizations]': v.pipe(v.number(), v.integer(), v.maxValue(50)),
          'limit[betaGroups]': v.pipe(v.number(), v.integer(), v.maxValue(50)),
          'limit[builds]': v.pipe(v.number(), v.integer(), v.maxValue(50)),
          'limit[gameCenterEnabledVersions]': v.pipe(v.number(), v.integer(), v.maxValue(50)),
          'limit[inAppPurchases]': v.pipe(v.number(), v.integer(), v.maxValue(50)),
          'limit[preReleaseVersions]': v.pipe(v.number(), v.integer(), v.maxValue(50)),
          'limit[prices]': v.pipe(v.number(), v.integer(), v.maxValue(50)),
        }),
      ),
    )
    .output(AppsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[apps]': v.optional(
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
        include: v.optional(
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
        'fields[betaGroups]': v.optional(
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
        'fields[perfPowerMetrics]': v.optional(
          v.array(v.picklist(['deviceType', 'metricType', 'platform'])),
        ),
        'fields[appInfos]': v.optional(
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
        'fields[appPreOrders]': v.optional(
          v.array(v.picklist(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
        ),
        'fields[preReleaseVersions]': v.optional(
          v.array(v.picklist(['app', 'builds', 'platform', 'version'])),
        ),
        'fields[appPrices]': v.optional(v.array(v.picklist(['app', 'priceTier']))),
        'fields[inAppPurchases]': v.optional(
          v.array(v.picklist(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state'])),
        ),
        'fields[betaAppReviewDetails]': v.optional(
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
        'fields[territories]': v.optional(v.array(v.literal('currency'))),
        'fields[gameCenterEnabledVersions]': v.optional(
          v.array(
            v.picklist(['app', 'compatibleVersions', 'iconAsset', 'platform', 'versionString']),
          ),
        ),
        'fields[appStoreVersions]': v.optional(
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
        'fields[builds]': v.optional(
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
        'fields[betaAppLocalizations]': v.optional(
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
        'fields[betaLicenseAgreements]': v.optional(v.array(v.picklist(['agreementText', 'app']))),
        'fields[endUserLicenseAgreements]': v.optional(
          v.array(v.picklist(['agreementText', 'app', 'territories'])),
        ),
        'limit[appInfos]': v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50))),
        'limit[appStoreVersions]': v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50))),
        'limit[availableTerritories]': v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50))),
        'limit[betaAppLocalizations]': v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50))),
        'limit[betaGroups]': v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50))),
        'limit[builds]': v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50))),
        'limit[gameCenterEnabledVersions]': v.optional(
          v.pipe(v.number(), v.integer(), v.maxValue(50)),
        ),
        'limit[inAppPurchases]': v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50))),
        'limit[preReleaseVersions]': v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50))),
        'limit[prices]': v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50))),
      }),
    )
    .output(AppResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppsId: t.procedure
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
    .output(AppResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdAppInfos: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[ageRatingDeclarations]': v.optional(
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
        'fields[appInfos]': v.optional(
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
        'fields[appCategories]': v.optional(
          v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
        ),
        'fields[appInfoLocalizations]': v.optional(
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
        'fields[apps]': v.optional(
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
        include: v.optional(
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
      }),
    )
    .output(AppInfosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdAppStoreVersions: t.procedure
    .input(
      v.object({
        id: v.string(),
        'filter[appStoreState]': v.optional(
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
        'filter[platform]': v.optional(v.array(v.picklist(['IOS', 'MAC_OS', 'TV_OS']))),
        'filter[versionString]': v.optional(v.array(v.string())),
        'filter[id]': v.optional(v.array(v.string())),
        'fields[idfaDeclarations]': v.optional(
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
        'fields[appStoreVersionLocalizations]': v.optional(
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
        'fields[routingAppCoverages]': v.optional(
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
        'fields[appStoreVersionPhasedReleases]': v.optional(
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
        'fields[ageRatingDeclarations]': v.optional(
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
        'fields[appStoreReviewDetails]': v.optional(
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
        'fields[appStoreVersions]': v.optional(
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
        'fields[builds]': v.optional(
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
        'fields[appStoreVersionSubmissions]': v.optional(v.array(v.literal('appStoreVersion'))),
        'fields[apps]': v.optional(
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
        include: v.optional(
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
      }),
    )
    .output(AppStoreVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdAvailableTerritories: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[territories]': v.optional(v.array(v.literal('currency'))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
      }),
    )
    .output(TerritoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdBetaAppLocalizations: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[betaAppLocalizations]': v.optional(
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
      }),
    )
    .output(BetaAppLocalizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdBetaAppReviewDetail: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[betaAppReviewDetails]': v.optional(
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
      }),
    )
    .output(BetaAppReviewDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdBetaGroups: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[betaGroups]': v.optional(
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
      }),
    )
    .output(BetaGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdBetaLicenseAgreement: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[betaLicenseAgreements]': v.optional(v.array(v.picklist(['agreementText', 'app']))),
      }),
    )
    .output(BetaLicenseAgreementResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdBuilds: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[builds]': v.optional(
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
      }),
    )
    .output(BuildsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdEndUserLicenseAgreement: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[endUserLicenseAgreements]': v.optional(
          v.array(v.picklist(['agreementText', 'app', 'territories'])),
        ),
      }),
    )
    .output(EndUserLicenseAgreementResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdGameCenterEnabledVersions: t.procedure
    .input(
      v.object({
        id: v.string(),
        'filter[platform]': v.optional(v.array(v.picklist(['IOS', 'MAC_OS', 'TV_OS']))),
        'filter[versionString]': v.optional(v.array(v.string())),
        'filter[id]': v.optional(v.array(v.string())),
        sort: v.optional(v.array(v.picklist(['versionString', '-versionString']))),
        'fields[gameCenterEnabledVersions]': v.optional(
          v.array(
            v.picklist(['app', 'compatibleVersions', 'iconAsset', 'platform', 'versionString']),
          ),
        ),
        'fields[apps]': v.optional(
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
        include: v.optional(v.array(v.picklist(['app', 'compatibleVersions']))),
      }),
    )
    .output(GameCenterEnabledVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdInAppPurchases: t.procedure
    .input(
      v.object({
        id: v.string(),
        'filter[inAppPurchaseType]': v.optional(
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
        'filter[canBeSubmitted]': v.optional(v.array(v.string())),
        sort: v.optional(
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
        'fields[inAppPurchases]': v.optional(
          v.array(v.picklist(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state'])),
        ),
        'fields[apps]': v.optional(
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
        include: v.optional(v.array(v.literal('apps'))),
      }),
    )
    .output(InAppPurchasesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdPerfPowerMetrics: t.procedure
    .input(
      v.object({
        id: v.string(),
        'filter[deviceType]': v.optional(v.array(v.string())),
        'filter[metricType]': v.optional(
          v.array(
            v.picklist(['DISK', 'HANG', 'BATTERY', 'LAUNCH', 'MEMORY', 'ANIMATION', 'TERMINATION']),
          ),
        ),
        'filter[platform]': v.optional(v.array(v.literal('IOS'))),
      }),
    )
    .output(PerfPowerMetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdPreOrder: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[appPreOrders]': v.optional(
          v.array(v.picklist(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
        ),
      }),
    )
    .output(AppPreOrderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdPreReleaseVersions: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[preReleaseVersions]': v.optional(
          v.array(v.picklist(['app', 'builds', 'platform', 'version'])),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
      }),
    )
    .output(PreReleaseVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdPrices: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[appPrices]': v.optional(v.array(v.picklist(['app', 'priceTier']))),
        'fields[appPriceTiers]': v.optional(v.array(v.literal('pricePoints'))),
        'fields[apps]': v.optional(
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
        include: v.optional(v.array(v.picklist(['app', 'priceTier']))),
      }),
    )
    .output(AppPricesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppsIdRelationshipsBetaTesters: t.procedure
    .input(
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('betaTesters') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaAppLocalizations: t.procedure
    .input(
      v.partial(
        v.object({
          'filter[locale]': v.array(v.string()),
          'filter[app]': v.array(v.string()),
          'fields[betaAppLocalizations]': v.array(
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
          limit: v.pipe(v.number(), v.integer(), v.maxValue(200)),
          include: v.array(v.literal('app')),
          'fields[apps]': v.array(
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
        }),
      ),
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
      v.object({
        id: v.string(),
        'fields[betaAppLocalizations]': v.optional(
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
        include: v.optional(v.array(v.literal('app'))),
        'fields[apps]': v.optional(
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
      }),
    )
    .output(BetaAppLocalizationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BetaAppLocalizationsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1BetaAppLocalizationsId: t.procedure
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
    .output(BetaAppLocalizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaAppLocalizationsIdApp: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[apps]': v.optional(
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
      }),
    )
    .output(AppResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaAppReviewDetails: t.procedure
    .input(
      v.object({
        'filter[app]': v.array(v.string()),
        'fields[betaAppReviewDetails]': v.optional(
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
        include: v.optional(v.array(v.literal('app'))),
        'fields[apps]': v.optional(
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
      }),
    )
    .output(BetaAppReviewDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaAppReviewDetailsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[betaAppReviewDetails]': v.optional(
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
        include: v.optional(v.array(v.literal('app'))),
        'fields[apps]': v.optional(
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
      }),
    )
    .output(BetaAppReviewDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BetaAppReviewDetailsId: t.procedure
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
    .output(BetaAppReviewDetailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaAppReviewDetailsIdApp: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[apps]': v.optional(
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
      }),
    )
    .output(AppResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaAppReviewSubmissions: t.procedure
    .input(
      v.object({
        'filter[betaReviewState]': v.optional(
          v.array(v.picklist(['WAITING_FOR_REVIEW', 'IN_REVIEW', 'REJECTED', 'APPROVED'])),
        ),
        'filter[build]': v.array(v.string()),
        'fields[betaAppReviewSubmissions]': v.optional(
          v.array(v.picklist(['betaReviewState', 'build'])),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
        include: v.optional(v.array(v.literal('build'))),
        'fields[builds]': v.optional(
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
      v.object({
        id: v.string(),
        'fields[betaAppReviewSubmissions]': v.optional(
          v.array(v.picklist(['betaReviewState', 'build'])),
        ),
        include: v.optional(v.array(v.literal('build'))),
        'fields[builds]': v.optional(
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
      }),
    )
    .output(BetaAppReviewSubmissionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaAppReviewSubmissionsIdBuild: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[builds]': v.optional(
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
      }),
    )
    .output(BuildResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaBuildLocalizations: t.procedure
    .input(
      v.partial(
        v.object({
          'filter[locale]': v.array(v.string()),
          'filter[build]': v.array(v.string()),
          'fields[betaBuildLocalizations]': v.array(v.picklist(['build', 'locale', 'whatsNew'])),
          limit: v.pipe(v.number(), v.integer(), v.maxValue(200)),
          include: v.array(v.literal('build')),
          'fields[builds]': v.array(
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
        }),
      ),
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
      v.object({
        id: v.string(),
        'fields[betaBuildLocalizations]': v.optional(
          v.array(v.picklist(['build', 'locale', 'whatsNew'])),
        ),
        include: v.optional(v.array(v.literal('build'))),
        'fields[builds]': v.optional(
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
      }),
    )
    .output(BetaBuildLocalizationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BetaBuildLocalizationsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1BetaBuildLocalizationsId: t.procedure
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
    .output(BetaBuildLocalizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaBuildLocalizationsIdBuild: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[builds]': v.optional(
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
      }),
    )
    .output(BuildResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaGroups: t.procedure
    .input(
      v.partial(
        v.object({
          'filter[isInternalGroup]': v.array(v.string()),
          'filter[name]': v.array(v.string()),
          'filter[publicLink]': v.array(v.string()),
          'filter[publicLinkEnabled]': v.array(v.string()),
          'filter[publicLinkLimitEnabled]': v.array(v.string()),
          'filter[app]': v.array(v.string()),
          'filter[builds]': v.array(v.string()),
          'filter[id]': v.array(v.string()),
          sort: v.array(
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
          'fields[betaGroups]': v.array(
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
          limit: v.pipe(v.number(), v.integer(), v.maxValue(200)),
          include: v.array(v.picklist(['app', 'betaTesters', 'builds'])),
          'fields[builds]': v.array(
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
          'fields[betaTesters]': v.array(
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
          'fields[apps]': v.array(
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
          'limit[betaTesters]': v.pipe(v.number(), v.integer(), v.maxValue(50)),
          'limit[builds]': v.pipe(v.number(), v.integer(), v.maxValue(1000)),
        }),
      ),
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
      v.object({
        id: v.string(),
        'fields[betaGroups]': v.optional(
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
        include: v.optional(v.array(v.picklist(['app', 'betaTesters', 'builds']))),
        'fields[builds]': v.optional(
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
        'fields[betaTesters]': v.optional(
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
        'fields[apps]': v.optional(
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
        'limit[betaTesters]': v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50))),
        'limit[builds]': v.optional(v.pipe(v.number(), v.integer(), v.maxValue(1000))),
      }),
    )
    .output(BetaGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BetaGroupsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1BetaGroupsId: t.procedure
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
    .output(BetaGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaGroupsIdApp: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[apps]': v.optional(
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
      }),
    )
    .output(AppResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaGroupsIdBetaTesters: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[betaTesters]': v.optional(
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
      }),
    )
    .output(BetaTestersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaGroupsIdBuilds: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[builds]': v.optional(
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
      }),
    )
    .output(BuildsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaGroupsIdRelationshipsBetaTesters: t.procedure
    .input(
      v.object({
        id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
      }),
    )
    .output(BetaGroupBetaTestersLinkagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BetaGroupsIdRelationshipsBetaTesters: t.procedure
    .input(
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('betaTesters') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BetaGroupsIdRelationshipsBetaTesters: t.procedure
    .input(
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('betaTesters') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaGroupsIdRelationshipsBuilds: t.procedure
    .input(
      v.object({
        id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
      }),
    )
    .output(BetaGroupBuildsLinkagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BetaGroupsIdRelationshipsBuilds: t.procedure
    .input(
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('builds') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BetaGroupsIdRelationshipsBuilds: t.procedure
    .input(
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('builds') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaLicenseAgreements: t.procedure
    .input(
      v.partial(
        v.object({
          'filter[app]': v.array(v.string()),
          'fields[betaLicenseAgreements]': v.array(v.picklist(['agreementText', 'app'])),
          limit: v.pipe(v.number(), v.integer(), v.maxValue(200)),
          include: v.array(v.literal('app')),
          'fields[apps]': v.array(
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
        }),
      ),
    )
    .output(BetaLicenseAgreementsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaLicenseAgreementsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[betaLicenseAgreements]': v.optional(v.array(v.picklist(['agreementText', 'app']))),
        include: v.optional(v.array(v.literal('app'))),
        'fields[apps]': v.optional(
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
      }),
    )
    .output(BetaLicenseAgreementResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BetaLicenseAgreementsId: t.procedure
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
    .output(BetaLicenseAgreementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaLicenseAgreementsIdApp: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[apps]': v.optional(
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
      v.partial(
        v.object({
          'filter[email]': v.array(v.string()),
          'filter[firstName]': v.array(v.string()),
          'filter[inviteType]': v.array(v.picklist(['EMAIL', 'PUBLIC_LINK'])),
          'filter[lastName]': v.array(v.string()),
          'filter[apps]': v.array(v.string()),
          'filter[betaGroups]': v.array(v.string()),
          'filter[builds]': v.array(v.string()),
          sort: v.array(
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
          'fields[betaTesters]': v.array(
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
          limit: v.pipe(v.number(), v.integer(), v.maxValue(200)),
          include: v.array(v.picklist(['apps', 'betaGroups', 'builds'])),
          'fields[betaGroups]': v.array(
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
          'fields[builds]': v.array(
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
          'fields[apps]': v.array(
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
          'limit[apps]': v.pipe(v.number(), v.integer(), v.maxValue(50)),
          'limit[betaGroups]': v.pipe(v.number(), v.integer(), v.maxValue(50)),
          'limit[builds]': v.pipe(v.number(), v.integer(), v.maxValue(50)),
        }),
      ),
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
      v.object({
        id: v.string(),
        'fields[betaTesters]': v.optional(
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
        include: v.optional(v.array(v.picklist(['apps', 'betaGroups', 'builds']))),
        'fields[betaGroups]': v.optional(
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
        'fields[builds]': v.optional(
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
        'fields[apps]': v.optional(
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
        'limit[apps]': v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50))),
        'limit[betaGroups]': v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50))),
        'limit[builds]': v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50))),
      }),
    )
    .output(BetaTesterResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BetaTestersId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1BetaTestersIdApps: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[apps]': v.optional(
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
      }),
    )
    .output(AppsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaTestersIdBetaGroups: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[betaGroups]': v.optional(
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
      }),
    )
    .output(BetaGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaTestersIdBuilds: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[builds]': v.optional(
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
      }),
    )
    .output(BuildsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaTestersIdRelationshipsApps: t.procedure
    .input(
      v.object({
        id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
      }),
    )
    .output(BetaTesterAppsLinkagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BetaTestersIdRelationshipsApps: t.procedure
    .input(
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('apps') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaTestersIdRelationshipsBetaGroups: t.procedure
    .input(
      v.object({
        id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
      }),
    )
    .output(BetaTesterBetaGroupsLinkagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BetaTestersIdRelationshipsBetaGroups: t.procedure
    .input(
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('betaGroups') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BetaTestersIdRelationshipsBetaGroups: t.procedure
    .input(
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('betaGroups') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaTestersIdRelationshipsBuilds: t.procedure
    .input(
      v.object({
        id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
      }),
    )
    .output(BetaTesterBuildsLinkagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BetaTestersIdRelationshipsBuilds: t.procedure
    .input(
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('builds') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BetaTestersIdRelationshipsBuilds: t.procedure
    .input(
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('builds') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildBetaDetails: t.procedure
    .input(
      v.partial(
        v.object({
          'filter[build]': v.array(v.string()),
          'filter[id]': v.array(v.string()),
          'fields[buildBetaDetails]': v.array(
            v.picklist(['autoNotifyEnabled', 'build', 'externalBuildState', 'internalBuildState']),
          ),
          limit: v.pipe(v.number(), v.integer(), v.maxValue(200)),
          include: v.array(v.literal('build')),
          'fields[builds]': v.array(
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
        }),
      ),
    )
    .output(BuildBetaDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildBetaDetailsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[buildBetaDetails]': v.optional(
          v.array(
            v.picklist(['autoNotifyEnabled', 'build', 'externalBuildState', 'internalBuildState']),
          ),
        ),
        include: v.optional(v.array(v.literal('build'))),
        'fields[builds]': v.optional(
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
      }),
    )
    .output(BuildBetaDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BuildBetaDetailsId: t.procedure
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
    .output(BuildBetaDetailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildBetaDetailsIdBuild: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[builds]': v.optional(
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
      v.partial(
        v.object({
          'filter[betaAppReviewSubmission.betaReviewState]': v.array(
            v.picklist(['WAITING_FOR_REVIEW', 'IN_REVIEW', 'REJECTED', 'APPROVED']),
          ),
          'filter[expired]': v.array(v.string()),
          'filter[preReleaseVersion.platform]': v.array(v.picklist(['IOS', 'MAC_OS', 'TV_OS'])),
          'filter[preReleaseVersion.version]': v.array(v.string()),
          'filter[processingState]': v.array(
            v.picklist(['PROCESSING', 'FAILED', 'INVALID', 'VALID']),
          ),
          'filter[usesNonExemptEncryption]': v.array(v.string()),
          'filter[version]': v.array(v.string()),
          'filter[app]': v.array(v.string()),
          'filter[appStoreVersion]': v.array(v.string()),
          'filter[betaGroups]': v.array(v.string()),
          'filter[preReleaseVersion]': v.array(v.string()),
          'filter[id]': v.array(v.string()),
          sort: v.array(
            v.picklist([
              'preReleaseVersion',
              '-preReleaseVersion',
              'uploadedDate',
              '-uploadedDate',
              'version',
              '-version',
            ]),
          ),
          'fields[builds]': v.array(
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
          limit: v.pipe(v.number(), v.integer(), v.maxValue(200)),
          include: v.array(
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
          'fields[appEncryptionDeclarations]': v.array(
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
          'fields[betaAppReviewSubmissions]': v.array(v.picklist(['betaReviewState', 'build'])),
          'fields[buildBetaDetails]': v.array(
            v.picklist(['autoNotifyEnabled', 'build', 'externalBuildState', 'internalBuildState']),
          ),
          'fields[buildIcons]': v.array(v.picklist(['iconAsset', 'iconType'])),
          'fields[perfPowerMetrics]': v.array(v.picklist(['deviceType', 'metricType', 'platform'])),
          'fields[preReleaseVersions]': v.array(
            v.picklist(['app', 'builds', 'platform', 'version']),
          ),
          'fields[appStoreVersions]': v.array(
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
          'fields[diagnosticSignatures]': v.array(
            v.picklist(['diagnosticType', 'logs', 'signature', 'weight']),
          ),
          'fields[betaTesters]': v.array(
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
          'fields[betaBuildLocalizations]': v.array(v.picklist(['build', 'locale', 'whatsNew'])),
          'fields[apps]': v.array(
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
          'limit[betaBuildLocalizations]': v.pipe(v.number(), v.integer(), v.maxValue(50)),
          'limit[icons]': v.pipe(v.number(), v.integer(), v.maxValue(50)),
          'limit[individualTesters]': v.pipe(v.number(), v.integer(), v.maxValue(50)),
        }),
      ),
    )
    .output(BuildsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[builds]': v.optional(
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
        include: v.optional(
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
        'fields[appEncryptionDeclarations]': v.optional(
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
        'fields[betaAppReviewSubmissions]': v.optional(
          v.array(v.picklist(['betaReviewState', 'build'])),
        ),
        'fields[buildBetaDetails]': v.optional(
          v.array(
            v.picklist(['autoNotifyEnabled', 'build', 'externalBuildState', 'internalBuildState']),
          ),
        ),
        'fields[buildIcons]': v.optional(v.array(v.picklist(['iconAsset', 'iconType']))),
        'fields[perfPowerMetrics]': v.optional(
          v.array(v.picklist(['deviceType', 'metricType', 'platform'])),
        ),
        'fields[preReleaseVersions]': v.optional(
          v.array(v.picklist(['app', 'builds', 'platform', 'version'])),
        ),
        'fields[appStoreVersions]': v.optional(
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
        'fields[diagnosticSignatures]': v.optional(
          v.array(v.picklist(['diagnosticType', 'logs', 'signature', 'weight'])),
        ),
        'fields[betaTesters]': v.optional(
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
        'fields[betaBuildLocalizations]': v.optional(
          v.array(v.picklist(['build', 'locale', 'whatsNew'])),
        ),
        'fields[apps]': v.optional(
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
        'limit[betaBuildLocalizations]': v.optional(
          v.pipe(v.number(), v.integer(), v.maxValue(50)),
        ),
        'limit[icons]': v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50))),
        'limit[individualTesters]': v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50))),
      }),
    )
    .output(BuildResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BuildsId: t.procedure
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
    .output(BuildResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdApp: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[apps]': v.optional(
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
      }),
    )
    .output(AppResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdAppEncryptionDeclaration: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[appEncryptionDeclarations]': v.optional(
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
      }),
    )
    .output(AppEncryptionDeclarationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdAppStoreVersion: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[appStoreVersions]': v.optional(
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
      }),
    )
    .output(AppStoreVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdBetaAppReviewSubmission: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[betaAppReviewSubmissions]': v.optional(
          v.array(v.picklist(['betaReviewState', 'build'])),
        ),
      }),
    )
    .output(BetaAppReviewSubmissionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdBetaBuildLocalizations: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[betaBuildLocalizations]': v.optional(
          v.array(v.picklist(['build', 'locale', 'whatsNew'])),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
      }),
    )
    .output(BetaBuildLocalizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdBuildBetaDetail: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[buildBetaDetails]': v.optional(
          v.array(
            v.picklist(['autoNotifyEnabled', 'build', 'externalBuildState', 'internalBuildState']),
          ),
        ),
      }),
    )
    .output(BuildBetaDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdDiagnosticSignatures: t.procedure
    .input(
      v.object({
        id: v.string(),
        'filter[diagnosticType]': v.optional(v.array(v.literal('DISK_WRITES'))),
        'fields[diagnosticSignatures]': v.optional(
          v.array(v.picklist(['diagnosticType', 'logs', 'signature', 'weight'])),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
      }),
    )
    .output(DiagnosticSignaturesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdIcons: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[buildIcons]': v.optional(v.array(v.picklist(['iconAsset', 'iconType']))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
      }),
    )
    .output(BuildIconsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdIndividualTesters: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[betaTesters]': v.optional(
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
      }),
    )
    .output(BetaTestersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdPerfPowerMetrics: t.procedure
    .input(
      v.object({
        id: v.string(),
        'filter[deviceType]': v.optional(v.array(v.string())),
        'filter[metricType]': v.optional(
          v.array(
            v.picklist(['DISK', 'HANG', 'BATTERY', 'LAUNCH', 'MEMORY', 'ANIMATION', 'TERMINATION']),
          ),
        ),
        'filter[platform]': v.optional(v.array(v.literal('IOS'))),
      }),
    )
    .output(PerfPowerMetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdPreReleaseVersion: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[preReleaseVersions]': v.optional(
          v.array(v.picklist(['app', 'builds', 'platform', 'version'])),
        ),
      }),
    )
    .output(PrereleaseVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdRelationshipsAppEncryptionDeclaration: t.procedure
    .input(v.object({ id: v.string() }))
    .output(BuildAppEncryptionDeclarationLinkageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BuildsIdRelationshipsAppEncryptionDeclaration: t.procedure
    .input(
      v.object({
        id: v.string(),
        data: v.object({ id: v.string(), type: v.literal('appEncryptionDeclarations') }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BuildsIdRelationshipsBetaGroups: t.procedure
    .input(
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('betaGroups') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BuildsIdRelationshipsBetaGroups: t.procedure
    .input(
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('betaGroups') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdRelationshipsIndividualTesters: t.procedure
    .input(
      v.object({
        id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
      }),
    )
    .output(BuildIndividualTestersLinkagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BuildsIdRelationshipsIndividualTesters: t.procedure
    .input(
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('betaTesters') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BuildsIdRelationshipsIndividualTesters: t.procedure
    .input(
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('betaTesters') })),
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
  deleteV1BundleIdCapabilitiesId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1BundleIdCapabilitiesId: t.procedure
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
    .output(BundleIdCapabilityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BundleIds: t.procedure
    .input(
      v.partial(
        v.object({
          'filter[identifier]': v.array(v.string()),
          'filter[name]': v.array(v.string()),
          'filter[platform]': v.array(v.picklist(['IOS', 'MAC_OS'])),
          'filter[seedId]': v.array(v.string()),
          'filter[id]': v.array(v.string()),
          sort: v.array(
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
          'fields[bundleIds]': v.array(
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
          limit: v.pipe(v.number(), v.integer(), v.maxValue(200)),
          include: v.array(v.picklist(['app', 'bundleIdCapabilities', 'profiles'])),
          'fields[bundleIdCapabilities]': v.array(
            v.picklist(['bundleId', 'capabilityType', 'settings']),
          ),
          'fields[profiles]': v.array(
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
          'fields[apps]': v.array(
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
          'limit[bundleIdCapabilities]': v.pipe(v.number(), v.integer(), v.maxValue(50)),
          'limit[profiles]': v.pipe(v.number(), v.integer(), v.maxValue(50)),
        }),
      ),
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
      v.object({
        id: v.string(),
        'fields[bundleIds]': v.optional(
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
        include: v.optional(v.array(v.picklist(['app', 'bundleIdCapabilities', 'profiles']))),
        'fields[bundleIdCapabilities]': v.optional(
          v.array(v.picklist(['bundleId', 'capabilityType', 'settings'])),
        ),
        'fields[profiles]': v.optional(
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
        'fields[apps]': v.optional(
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
        'limit[bundleIdCapabilities]': v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50))),
        'limit[profiles]': v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50))),
      }),
    )
    .output(BundleIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BundleIdsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1BundleIdsId: t.procedure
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
    .output(BundleIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BundleIdsIdApp: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[apps]': v.optional(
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
      }),
    )
    .output(AppResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BundleIdsIdBundleIdCapabilities: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[bundleIdCapabilities]': v.optional(
          v.array(v.picklist(['bundleId', 'capabilityType', 'settings'])),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
      }),
    )
    .output(BundleIdCapabilitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BundleIdsIdProfiles: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[profiles]': v.optional(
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
      }),
    )
    .output(ProfilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Certificates: t.procedure
    .input(
      v.partial(
        v.object({
          'filter[certificateType]': v.array(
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
          'filter[displayName]': v.array(v.string()),
          'filter[serialNumber]': v.array(v.string()),
          'filter[id]': v.array(v.string()),
          sort: v.array(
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
          'fields[certificates]': v.array(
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
          limit: v.pipe(v.number(), v.integer(), v.maxValue(200)),
        }),
      ),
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
      v.object({
        id: v.string(),
        'fields[certificates]': v.optional(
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
      }),
    )
    .output(CertificateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CertificatesId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Devices: t.procedure
    .input(
      v.partial(
        v.object({
          'filter[name]': v.array(v.string()),
          'filter[platform]': v.array(v.picklist(['IOS', 'MAC_OS'])),
          'filter[status]': v.array(v.picklist(['ENABLED', 'DISABLED'])),
          'filter[udid]': v.array(v.string()),
          'filter[id]': v.array(v.string()),
          sort: v.array(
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
          'fields[devices]': v.array(
            v.picklist(['addedDate', 'deviceClass', 'model', 'name', 'platform', 'status', 'udid']),
          ),
          limit: v.pipe(v.number(), v.integer(), v.maxValue(200)),
        }),
      ),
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
      v.object({
        id: v.string(),
        'fields[devices]': v.optional(
          v.array(
            v.picklist(['addedDate', 'deviceClass', 'model', 'name', 'platform', 'status', 'udid']),
          ),
        ),
      }),
    )
    .output(DeviceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DevicesId: t.procedure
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
    .output(DeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DiagnosticSignaturesIdLogs: t.procedure
    .input(
      v.object({
        id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
      }),
    )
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
      v.object({
        id: v.string(),
        'fields[endUserLicenseAgreements]': v.optional(
          v.array(v.picklist(['agreementText', 'app', 'territories'])),
        ),
        include: v.optional(v.array(v.picklist(['app', 'territories']))),
        'fields[territories]': v.optional(v.array(v.literal('currency'))),
        'limit[territories]': v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50))),
      }),
    )
    .output(EndUserLicenseAgreementResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1EndUserLicenseAgreementsId: t.procedure
    .input(v.object({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1EndUserLicenseAgreementsId: t.procedure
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
    .output(EndUserLicenseAgreementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EndUserLicenseAgreementsIdTerritories: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[territories]': v.optional(v.array(v.literal('currency'))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
      }),
    )
    .output(TerritoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FinanceReports: t.procedure
    .input(
      v.object({
        'filter[regionCode]': v.array(v.string()),
        'filter[reportDate]': v.array(v.string()),
        'filter[reportType]': v.array(v.picklist(['FINANCIAL', 'FINANCE_DETAIL'])),
        'filter[vendorNumber]': v.array(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GameCenterEnabledVersionsIdCompatibleVersions: t.procedure
    .input(
      v.object({
        id: v.string(),
        'filter[platform]': v.optional(v.array(v.picklist(['IOS', 'MAC_OS', 'TV_OS']))),
        'filter[versionString]': v.optional(v.array(v.string())),
        'filter[app]': v.optional(v.array(v.string())),
        'filter[id]': v.optional(v.array(v.string())),
        sort: v.optional(v.array(v.picklist(['versionString', '-versionString']))),
        'fields[gameCenterEnabledVersions]': v.optional(
          v.array(
            v.picklist(['app', 'compatibleVersions', 'iconAsset', 'platform', 'versionString']),
          ),
        ),
        'fields[apps]': v.optional(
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
        include: v.optional(v.array(v.picklist(['app', 'compatibleVersions']))),
      }),
    )
    .output(GameCenterEnabledVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions: t.procedure
    .input(
      v.object({
        id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
      }),
    )
    .output(GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions: t.procedure
    .input(
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('gameCenterEnabledVersions') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions: t.procedure
    .input(
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('gameCenterEnabledVersions') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions: t.procedure
    .input(
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('gameCenterEnabledVersions') })),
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
  deleteV1IdfaDeclarationsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1IdfaDeclarationsId: t.procedure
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
    .output(IdfaDeclarationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InAppPurchasesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[inAppPurchases]': v.optional(
          v.array(v.picklist(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state'])),
        ),
        include: v.optional(v.array(v.literal('apps'))),
        'limit[apps]': v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50))),
      }),
    )
    .output(InAppPurchaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PreReleaseVersions: t.procedure
    .input(
      v.partial(
        v.object({
          'filter[builds.expired]': v.array(v.string()),
          'filter[builds.processingState]': v.array(
            v.picklist(['PROCESSING', 'FAILED', 'INVALID', 'VALID']),
          ),
          'filter[platform]': v.array(v.picklist(['IOS', 'MAC_OS', 'TV_OS'])),
          'filter[version]': v.array(v.string()),
          'filter[app]': v.array(v.string()),
          'filter[builds]': v.array(v.string()),
          sort: v.array(v.picklist(['version', '-version'])),
          'fields[preReleaseVersions]': v.array(
            v.picklist(['app', 'builds', 'platform', 'version']),
          ),
          limit: v.pipe(v.number(), v.integer(), v.maxValue(200)),
          include: v.array(v.picklist(['app', 'builds'])),
          'fields[builds]': v.array(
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
          'fields[apps]': v.array(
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
          'limit[builds]': v.pipe(v.number(), v.integer(), v.maxValue(50)),
        }),
      ),
    )
    .output(PreReleaseVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PreReleaseVersionsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[preReleaseVersions]': v.optional(
          v.array(v.picklist(['app', 'builds', 'platform', 'version'])),
        ),
        include: v.optional(v.array(v.picklist(['app', 'builds']))),
        'fields[builds]': v.optional(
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
        'fields[apps]': v.optional(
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
        'limit[builds]': v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50))),
      }),
    )
    .output(PrereleaseVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PreReleaseVersionsIdApp: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[apps]': v.optional(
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
      }),
    )
    .output(AppResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PreReleaseVersionsIdBuilds: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[builds]': v.optional(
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
      }),
    )
    .output(BuildsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Profiles: t.procedure
    .input(
      v.partial(
        v.object({
          'filter[name]': v.array(v.string()),
          'filter[profileState]': v.array(v.picklist(['ACTIVE', 'INVALID'])),
          'filter[profileType]': v.array(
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
          'filter[id]': v.array(v.string()),
          sort: v.array(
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
          'fields[profiles]': v.array(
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
          limit: v.pipe(v.number(), v.integer(), v.maxValue(200)),
          include: v.array(v.picklist(['bundleId', 'certificates', 'devices'])),
          'fields[certificates]': v.array(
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
          'fields[devices]': v.array(
            v.picklist(['addedDate', 'deviceClass', 'model', 'name', 'platform', 'status', 'udid']),
          ),
          'fields[bundleIds]': v.array(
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
          'limit[certificates]': v.pipe(v.number(), v.integer(), v.maxValue(50)),
          'limit[devices]': v.pipe(v.number(), v.integer(), v.maxValue(50)),
        }),
      ),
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
      v.object({
        id: v.string(),
        'fields[profiles]': v.optional(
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
        include: v.optional(v.array(v.picklist(['bundleId', 'certificates', 'devices']))),
        'fields[certificates]': v.optional(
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
        'fields[devices]': v.optional(
          v.array(
            v.picklist(['addedDate', 'deviceClass', 'model', 'name', 'platform', 'status', 'udid']),
          ),
        ),
        'fields[bundleIds]': v.optional(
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
        'limit[certificates]': v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50))),
        'limit[devices]': v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50))),
      }),
    )
    .output(ProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProfilesId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ProfilesIdBundleId: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[bundleIds]': v.optional(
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
      }),
    )
    .output(BundleIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProfilesIdCertificates: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[certificates]': v.optional(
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
      }),
    )
    .output(CertificatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProfilesIdDevices: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[devices]': v.optional(
          v.array(
            v.picklist(['addedDate', 'deviceClass', 'model', 'name', 'platform', 'status', 'udid']),
          ),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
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
      v.object({
        id: v.string(),
        'fields[routingAppCoverages]': v.optional(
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
        include: v.optional(v.array(v.literal('appStoreVersion'))),
      }),
    )
    .output(RoutingAppCoverageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RoutingAppCoveragesId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1RoutingAppCoveragesId: t.procedure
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
    .output(RoutingAppCoverageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SalesReports: t.procedure
    .input(
      v.object({
        'filter[frequency]': v.array(v.picklist(['DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY'])),
        'filter[reportDate]': v.optional(v.array(v.string())),
        'filter[reportSubType]': v.array(v.picklist(['SUMMARY', 'DETAILED', 'OPT_IN'])),
        'filter[reportType]': v.array(
          v.picklist([
            'SALES',
            'PRE_ORDER',
            'NEWSSTAND',
            'SUBSCRIPTION',
            'SUBSCRIPTION_EVENT',
            'SUBSCRIBER',
          ]),
        ),
        'filter[vendorNumber]': v.array(v.string()),
        'filter[version]': v.optional(v.array(v.string())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Territories: t.procedure
    .input(
      v.partial(
        v.object({
          'fields[territories]': v.array(v.literal('currency')),
          limit: v.pipe(v.number(), v.integer(), v.maxValue(200)),
        }),
      ),
    )
    .output(TerritoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UserInvitations: t.procedure
    .input(
      v.partial(
        v.object({
          'filter[email]': v.array(v.string()),
          'filter[roles]': v.array(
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
          'filter[visibleApps]': v.array(v.string()),
          sort: v.array(v.picklist(['email', '-email', 'lastName', '-lastName'])),
          'fields[userInvitations]': v.array(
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
          limit: v.pipe(v.number(), v.integer(), v.maxValue(200)),
          include: v.array(v.literal('visibleApps')),
          'fields[apps]': v.array(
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
          'limit[visibleApps]': v.pipe(v.number(), v.integer(), v.maxValue(50)),
        }),
      ),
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
      v.object({
        id: v.string(),
        'fields[userInvitations]': v.optional(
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
        include: v.optional(v.array(v.literal('visibleApps'))),
        'fields[apps]': v.optional(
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
        'limit[visibleApps]': v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50))),
      }),
    )
    .output(UserInvitationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UserInvitationsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1UserInvitationsIdVisibleApps: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[apps]': v.optional(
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
      }),
    )
    .output(AppsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Users: t.procedure
    .input(
      v.partial(
        v.object({
          'filter[roles]': v.array(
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
          'filter[username]': v.array(v.string()),
          'filter[visibleApps]': v.array(v.string()),
          sort: v.array(v.picklist(['lastName', '-lastName', 'username', '-username'])),
          'fields[users]': v.array(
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
          limit: v.pipe(v.number(), v.integer(), v.maxValue(200)),
          include: v.array(v.literal('visibleApps')),
          'fields[apps]': v.array(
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
          'limit[visibleApps]': v.pipe(v.number(), v.integer(), v.maxValue(50)),
        }),
      ),
    )
    .output(UsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersId: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[users]': v.optional(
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
        include: v.optional(v.array(v.literal('visibleApps'))),
        'fields[apps]': v.optional(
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
        'limit[visibleApps]': v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50))),
      }),
    )
    .output(UserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UsersId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1UsersId: t.procedure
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
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersIdRelationshipsVisibleApps: t.procedure
    .input(
      v.object({
        id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
      }),
    )
    .output(UserVisibleAppsLinkagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersIdRelationshipsVisibleApps: t.procedure
    .input(
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('apps') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UsersIdRelationshipsVisibleApps: t.procedure
    .input(
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('apps') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1UsersIdRelationshipsVisibleApps: t.procedure
    .input(
      v.object({
        id: v.string(),
        data: v.array(v.object({ id: v.string(), type: v.literal('apps') })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersIdVisibleApps: t.procedure
    .input(
      v.object({
        id: v.string(),
        'fields[apps]': v.optional(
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200))),
      }),
    )
    .output(AppsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import * as v from 'valibot'

export const KidsAgeBandSchema = v.picklist(['FIVE_AND_UNDER', 'SIX_TO_EIGHT', 'NINE_TO_ELEVEN'])

export type KidsAgeBandSchema = v.InferOutput<typeof KidsAgeBandSchema>

export const ResourceLinksSchema = v.object({ self: v.string() })

export type ResourceLinksSchema = v.InferOutput<typeof ResourceLinksSchema>

export const AgeRatingDeclarationSchema = v.object({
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
        gamblingSimulated: v.picklist(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
        horrorOrFearThemes: v.picklist(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
        kidsAgeBand: KidsAgeBandSchema,
        matureOrSuggestiveThemes: v.picklist(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
        medicalOrTreatmentInformation: v.picklist([
          'NONE',
          'INFREQUENT_OR_MILD',
          'FREQUENT_OR_INTENSE',
        ]),
        profanityOrCrudeHumor: v.picklist(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
        seventeenPlus: v.boolean(),
        sexualContentGraphicAndNudity: v.picklist([
          'NONE',
          'INFREQUENT_OR_MILD',
          'FREQUENT_OR_INTENSE',
        ]),
        sexualContentOrNudity: v.picklist(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
        unrestrictedWebAccess: v.boolean(),
        violenceCartoonOrFantasy: v.picklist(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
        violenceRealistic: v.picklist(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
        violenceRealisticProlongedGraphicOrSadistic: v.picklist([
          'NONE',
          'INFREQUENT_OR_MILD',
          'FREQUENT_OR_INTENSE',
        ]),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  type: v.literal('ageRatingDeclarations'),
})

export type AgeRatingDeclarationSchema = v.InferOutput<typeof AgeRatingDeclarationSchema>

export const DocumentLinksSchema = v.object({ self: v.string() })

export type DocumentLinksSchema = v.InferOutput<typeof DocumentLinksSchema>

export const AgeRatingDeclarationResponseSchema = v.object({
  data: AgeRatingDeclarationSchema,
  links: DocumentLinksSchema,
})

export type AgeRatingDeclarationResponseSchema = v.InferOutput<
  typeof AgeRatingDeclarationResponseSchema
>

export const AgeRatingDeclarationUpdateRequestSchema = v.object({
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
          gamblingSimulated: v.picklist(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
          horrorOrFearThemes: v.picklist(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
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
          profanityOrCrudeHumor: v.picklist(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
          seventeenPlus: v.boolean(),
          sexualContentGraphicAndNudity: v.picklist([
            'NONE',
            'INFREQUENT_OR_MILD',
            'FREQUENT_OR_INTENSE',
          ]),
          sexualContentOrNudity: v.picklist(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
          unrestrictedWebAccess: v.boolean(),
          violenceCartoonOrFantasy: v.picklist([
            'NONE',
            'INFREQUENT_OR_MILD',
            'FREQUENT_OR_INTENSE',
          ]),
          violenceRealistic: v.picklist(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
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
})

export type AgeRatingDeclarationUpdateRequestSchema = v.InferOutput<
  typeof AgeRatingDeclarationUpdateRequestSchema
>

export const PagingInformationSchema = v.object({
  paging: v.object({
    limit: v.pipe(v.number(), v.integer()),
    total: v.pipe(v.number(), v.integer()),
  }),
})

export type PagingInformationSchema = v.InferOutput<typeof PagingInformationSchema>

export const AppSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        availableInNewTerritories: v.boolean(),
        bundleId: v.string(),
        contentRightsDeclaration: v.picklist([
          'DOES_NOT_USE_THIRD_PARTY_CONTENT',
          'USES_THIRD_PARTY_CONTENT',
        ]),
        isOrEverWasMadeForKids: v.boolean(),
        name: v.string(),
        primaryLocale: v.string(),
        sku: v.string(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        appInfos: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('appInfos') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        appStoreVersions: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('appStoreVersions') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        availableTerritories: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('territories') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        betaAppLocalizations: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('betaAppLocalizations') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        betaAppReviewDetail: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('betaAppReviewDetails') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        betaGroups: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('betaGroups') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        betaLicenseAgreement: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('betaLicenseAgreements') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        builds: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('builds') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        endUserLicenseAgreement: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('endUserLicenseAgreements') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        gameCenterEnabledVersions: v.partial(
          v.object({
            data: v.array(
              v.object({ id: v.string(), type: v.literal('gameCenterEnabledVersions') }),
            ),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        inAppPurchases: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('inAppPurchases') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        preOrder: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appPreOrders') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        preReleaseVersions: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('preReleaseVersions') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        prices: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('appPrices') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
      }),
    ),
  ),
  type: v.literal('apps'),
})

export type AppSchema = v.InferOutput<typeof AppSchema>

export const AppBetaTestersLinkagesRequestSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('betaTesters') })),
})

export type AppBetaTestersLinkagesRequestSchema = v.InferOutput<
  typeof AppBetaTestersLinkagesRequestSchema
>

export const PlatformSchema = v.picklist(['IOS', 'MAC_OS', 'TV_OS'])

export type PlatformSchema = v.InferOutput<typeof PlatformSchema>

export const AppCategorySchema = v.object({
  attributes: v.optional(v.partial(v.object({ platforms: v.array(PlatformSchema) }))),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        parent: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appCategories') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        subcategories: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('appCategories') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
      }),
    ),
  ),
  type: v.literal('appCategories'),
})

export type AppCategorySchema = v.InferOutput<typeof AppCategorySchema>

export const PagedDocumentLinksSchema = v.object({
  first: v.optional(v.string()),
  next: v.optional(v.string()),
  self: v.string(),
})

export type PagedDocumentLinksSchema = v.InferOutput<typeof PagedDocumentLinksSchema>

export const AppCategoriesResponseSchema = v.object({
  data: v.array(AppCategorySchema),
  included: v.optional(v.array(v.union([AppCategorySchema, AppCategorySchema]))),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type AppCategoriesResponseSchema = v.InferOutput<typeof AppCategoriesResponseSchema>

export const AppCategoryResponseSchema = v.object({
  data: AppCategorySchema,
  included: v.optional(v.array(v.union([AppCategorySchema, AppCategorySchema]))),
  links: DocumentLinksSchema,
})

export type AppCategoryResponseSchema = v.InferOutput<typeof AppCategoryResponseSchema>

export const AppEncryptionDeclarationStateSchema = v.picklist([
  'IN_REVIEW',
  'APPROVED',
  'REJECTED',
  'INVALID',
  'EXPIRED',
])

export type AppEncryptionDeclarationStateSchema = v.InferOutput<
  typeof AppEncryptionDeclarationStateSchema
>

export const AppEncryptionDeclarationSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        appEncryptionDeclarationState: AppEncryptionDeclarationStateSchema,
        availableOnFrenchStore: v.boolean(),
        codeValue: v.string(),
        containsProprietaryCryptography: v.boolean(),
        containsThirdPartyCryptography: v.boolean(),
        documentName: v.string(),
        documentType: v.string(),
        documentUrl: v.string(),
        exempt: v.boolean(),
        platform: PlatformSchema,
        uploadedDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        usesEncryption: v.boolean(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        app: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('apps') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('appEncryptionDeclarations'),
})

export type AppEncryptionDeclarationSchema = v.InferOutput<typeof AppEncryptionDeclarationSchema>

export const AppEncryptionDeclarationBuildsLinkagesRequestSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('builds') })),
})

export type AppEncryptionDeclarationBuildsLinkagesRequestSchema = v.InferOutput<
  typeof AppEncryptionDeclarationBuildsLinkagesRequestSchema
>

export const AppEncryptionDeclarationResponseSchema = v.object({
  data: AppEncryptionDeclarationSchema,
  included: v.optional(v.array(AppSchema)),
  links: DocumentLinksSchema,
})

export type AppEncryptionDeclarationResponseSchema = v.InferOutput<
  typeof AppEncryptionDeclarationResponseSchema
>

export const AppEncryptionDeclarationsResponseSchema = v.object({
  data: v.array(AppEncryptionDeclarationSchema),
  included: v.optional(v.array(AppSchema)),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type AppEncryptionDeclarationsResponseSchema = v.InferOutput<
  typeof AppEncryptionDeclarationsResponseSchema
>

export const AppStoreAgeRatingSchema = v.picklist([
  'FOUR_PLUS',
  'NINE_PLUS',
  'TWELVE_PLUS',
  'SEVENTEEN_PLUS',
])

export type AppStoreAgeRatingSchema = v.InferOutput<typeof AppStoreAgeRatingSchema>

export const AppStoreVersionStateSchema = v.picklist([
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
])

export type AppStoreVersionStateSchema = v.InferOutput<typeof AppStoreVersionStateSchema>

export const BrazilAgeRatingSchema = v.picklist([
  'L',
  'TEN',
  'TWELVE',
  'FOURTEEN',
  'SIXTEEN',
  'EIGHTEEN',
])

export type BrazilAgeRatingSchema = v.InferOutput<typeof BrazilAgeRatingSchema>

export const AppInfoSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        appStoreAgeRating: AppStoreAgeRatingSchema,
        appStoreState: AppStoreVersionStateSchema,
        brazilAgeRating: BrazilAgeRatingSchema,
        kidsAgeBand: KidsAgeBandSchema,
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        ageRatingDeclaration: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('ageRatingDeclarations') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        app: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('apps') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        appInfoLocalizations: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('appInfoLocalizations') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        primaryCategory: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appCategories') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        primarySubcategoryOne: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appCategories') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        primarySubcategoryTwo: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appCategories') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        secondaryCategory: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appCategories') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        secondarySubcategoryOne: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appCategories') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        secondarySubcategoryTwo: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appCategories') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('appInfos'),
})

export type AppInfoSchema = v.InferOutput<typeof AppInfoSchema>

export const AppInfoLocalizationSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        locale: v.string(),
        name: v.string(),
        privacyPolicyText: v.string(),
        privacyPolicyUrl: v.string(),
        subtitle: v.string(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        appInfo: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appInfos') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('appInfoLocalizations'),
})

export type AppInfoLocalizationSchema = v.InferOutput<typeof AppInfoLocalizationSchema>

export const AppInfoLocalizationCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({
      locale: v.string(),
      name: v.optional(v.string()),
      privacyPolicyText: v.optional(v.string()),
      privacyPolicyUrl: v.optional(v.string()),
      subtitle: v.optional(v.string()),
    }),
    relationships: v.object({
      appInfo: v.object({ data: v.object({ id: v.string(), type: v.literal('appInfos') }) }),
    }),
    type: v.literal('appInfoLocalizations'),
  }),
})

export type AppInfoLocalizationCreateRequestSchema = v.InferOutput<
  typeof AppInfoLocalizationCreateRequestSchema
>

export const AppInfoLocalizationResponseSchema = v.object({
  data: AppInfoLocalizationSchema,
  links: DocumentLinksSchema,
})

export type AppInfoLocalizationResponseSchema = v.InferOutput<
  typeof AppInfoLocalizationResponseSchema
>

export const AppInfoLocalizationUpdateRequestSchema = v.object({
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
})

export type AppInfoLocalizationUpdateRequestSchema = v.InferOutput<
  typeof AppInfoLocalizationUpdateRequestSchema
>

export const AppInfoLocalizationsResponseSchema = v.object({
  data: v.array(AppInfoLocalizationSchema),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type AppInfoLocalizationsResponseSchema = v.InferOutput<
  typeof AppInfoLocalizationsResponseSchema
>

export const AppInfoResponseSchema = v.object({
  data: AppInfoSchema,
  included: v.optional(
    v.array(
      v.union([
        AppInfoLocalizationSchema,
        AppCategorySchema,
        AppCategorySchema,
        AppCategorySchema,
        AppCategorySchema,
        AppCategorySchema,
        AppCategorySchema,
      ]),
    ),
  ),
  links: DocumentLinksSchema,
})

export type AppInfoResponseSchema = v.InferOutput<typeof AppInfoResponseSchema>

export const AppInfoUpdateRequestSchema = v.object({
  data: v.object({
    id: v.string(),
    relationships: v.optional(
      v.partial(
        v.object({
          primaryCategory: v.partial(
            v.object({ data: v.object({ id: v.string(), type: v.literal('appCategories') }) }),
          ),
          primarySubcategoryOne: v.partial(
            v.object({ data: v.object({ id: v.string(), type: v.literal('appCategories') }) }),
          ),
          primarySubcategoryTwo: v.partial(
            v.object({ data: v.object({ id: v.string(), type: v.literal('appCategories') }) }),
          ),
          secondaryCategory: v.partial(
            v.object({ data: v.object({ id: v.string(), type: v.literal('appCategories') }) }),
          ),
          secondarySubcategoryOne: v.partial(
            v.object({ data: v.object({ id: v.string(), type: v.literal('appCategories') }) }),
          ),
          secondarySubcategoryTwo: v.partial(
            v.object({ data: v.object({ id: v.string(), type: v.literal('appCategories') }) }),
          ),
        }),
      ),
    ),
    type: v.literal('appInfos'),
  }),
})

export type AppInfoUpdateRequestSchema = v.InferOutput<typeof AppInfoUpdateRequestSchema>

export const AppInfosResponseSchema = v.object({
  data: v.array(AppInfoSchema),
  included: v.optional(
    v.array(
      v.union([
        AppInfoLocalizationSchema,
        AppCategorySchema,
        AppCategorySchema,
        AppCategorySchema,
        AppCategorySchema,
        AppCategorySchema,
        AppCategorySchema,
      ]),
    ),
  ),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type AppInfosResponseSchema = v.InferOutput<typeof AppInfosResponseSchema>

export const AppMediaStateErrorSchema = v.partial(
  v.object({ code: v.string(), description: v.string() }),
)

export type AppMediaStateErrorSchema = v.InferOutput<typeof AppMediaStateErrorSchema>

export const AppMediaAssetStateSchema = v.partial(
  v.object({
    errors: v.array(AppMediaStateErrorSchema),
    state: v.picklist(['AWAITING_UPLOAD', 'UPLOAD_COMPLETE', 'COMPLETE', 'FAILED']),
    warnings: v.array(AppMediaStateErrorSchema),
  }),
)

export type AppMediaAssetStateSchema = v.InferOutput<typeof AppMediaAssetStateSchema>

export const AppPreOrderSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        appReleaseDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        preOrderAvailableDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        app: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('apps') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('appPreOrders'),
})

export type AppPreOrderSchema = v.InferOutput<typeof AppPreOrderSchema>

export const AppPreOrderCreateRequestSchema = v.object({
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
    relationships: v.object({
      app: v.object({ data: v.object({ id: v.string(), type: v.literal('apps') }) }),
    }),
    type: v.literal('appPreOrders'),
  }),
})

export type AppPreOrderCreateRequestSchema = v.InferOutput<typeof AppPreOrderCreateRequestSchema>

export const AppPreOrderResponseSchema = v.object({
  data: AppPreOrderSchema,
  links: DocumentLinksSchema,
})

export type AppPreOrderResponseSchema = v.InferOutput<typeof AppPreOrderResponseSchema>

export const AppPreOrderUpdateRequestSchema = v.object({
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
})

export type AppPreOrderUpdateRequestSchema = v.InferOutput<typeof AppPreOrderUpdateRequestSchema>

export const ImageAssetSchema = v.partial(
  v.object({
    height: v.pipe(v.number(), v.integer()),
    templateUrl: v.string(),
    width: v.pipe(v.number(), v.integer()),
  }),
)

export type ImageAssetSchema = v.InferOutput<typeof ImageAssetSchema>

export const UploadOperationHeaderSchema = v.partial(
  v.object({ name: v.string(), value: v.string() }),
)

export type UploadOperationHeaderSchema = v.InferOutput<typeof UploadOperationHeaderSchema>

export const UploadOperationSchema = v.partial(
  v.object({
    length: v.pipe(v.number(), v.integer()),
    method: v.string(),
    offset: v.pipe(v.number(), v.integer()),
    requestHeaders: v.array(UploadOperationHeaderSchema),
    url: v.string(),
  }),
)

export type UploadOperationSchema = v.InferOutput<typeof UploadOperationSchema>

export const AppPreviewSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        assetDeliveryState: AppMediaAssetStateSchema,
        fileName: v.string(),
        fileSize: v.pipe(v.number(), v.integer()),
        mimeType: v.string(),
        previewFrameTimeCode: v.string(),
        previewImage: ImageAssetSchema,
        sourceFileChecksum: v.string(),
        uploadOperations: v.array(UploadOperationSchema),
        videoUrl: v.string(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        appPreviewSet: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appPreviewSets') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('appPreviews'),
})

export type AppPreviewSchema = v.InferOutput<typeof AppPreviewSchema>

export const AppPreviewCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({
      fileName: v.string(),
      fileSize: v.pipe(v.number(), v.integer()),
      mimeType: v.optional(v.string()),
      previewFrameTimeCode: v.optional(v.string()),
    }),
    relationships: v.object({
      appPreviewSet: v.object({
        data: v.object({ id: v.string(), type: v.literal('appPreviewSets') }),
      }),
    }),
    type: v.literal('appPreviews'),
  }),
})

export type AppPreviewCreateRequestSchema = v.InferOutput<typeof AppPreviewCreateRequestSchema>

export const AppPreviewResponseSchema = v.object({
  data: AppPreviewSchema,
  links: DocumentLinksSchema,
})

export type AppPreviewResponseSchema = v.InferOutput<typeof AppPreviewResponseSchema>

export const PreviewTypeSchema = v.picklist([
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
])

export type PreviewTypeSchema = v.InferOutput<typeof PreviewTypeSchema>

export const AppPreviewSetSchema = v.object({
  attributes: v.optional(v.partial(v.object({ previewType: PreviewTypeSchema }))),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        appPreviews: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('appPreviews') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        appStoreVersionLocalization: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appStoreVersionLocalizations') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('appPreviewSets'),
})

export type AppPreviewSetSchema = v.InferOutput<typeof AppPreviewSetSchema>

export const AppPreviewSetAppPreviewsLinkagesRequestSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('appPreviews') })),
})

export type AppPreviewSetAppPreviewsLinkagesRequestSchema = v.InferOutput<
  typeof AppPreviewSetAppPreviewsLinkagesRequestSchema
>

export const AppPreviewSetAppPreviewsLinkagesResponseSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('appPreviews') })),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type AppPreviewSetAppPreviewsLinkagesResponseSchema = v.InferOutput<
  typeof AppPreviewSetAppPreviewsLinkagesResponseSchema
>

export const AppPreviewSetCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({ previewType: PreviewTypeSchema }),
    relationships: v.object({
      appStoreVersionLocalization: v.object({
        data: v.object({ id: v.string(), type: v.literal('appStoreVersionLocalizations') }),
      }),
    }),
    type: v.literal('appPreviewSets'),
  }),
})

export type AppPreviewSetCreateRequestSchema = v.InferOutput<
  typeof AppPreviewSetCreateRequestSchema
>

export const AppPreviewSetResponseSchema = v.object({
  data: AppPreviewSetSchema,
  included: v.optional(v.array(AppPreviewSchema)),
  links: DocumentLinksSchema,
})

export type AppPreviewSetResponseSchema = v.InferOutput<typeof AppPreviewSetResponseSchema>

export const AppPreviewSetsResponseSchema = v.object({
  data: v.array(AppPreviewSetSchema),
  included: v.optional(v.array(AppPreviewSchema)),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type AppPreviewSetsResponseSchema = v.InferOutput<typeof AppPreviewSetsResponseSchema>

export const AppPreviewUpdateRequestSchema = v.object({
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
})

export type AppPreviewUpdateRequestSchema = v.InferOutput<typeof AppPreviewUpdateRequestSchema>

export const AppPreviewsResponseSchema = v.object({
  data: v.array(AppPreviewSchema),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type AppPreviewsResponseSchema = v.InferOutput<typeof AppPreviewsResponseSchema>

export const AppPriceSchema = v.object({
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        app: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('apps') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        priceTier: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appPriceTiers') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('appPrices'),
})

export type AppPriceSchema = v.InferOutput<typeof AppPriceSchema>

export const AppPricePointSchema = v.object({
  attributes: v.optional(v.partial(v.object({ customerPrice: v.string(), proceeds: v.string() }))),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        priceTier: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appPriceTiers') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        territory: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('territories') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('appPricePoints'),
})

export type AppPricePointSchema = v.InferOutput<typeof AppPricePointSchema>

export const TerritorySchema = v.object({
  attributes: v.optional(v.partial(v.object({ currency: v.string() }))),
  id: v.string(),
  links: ResourceLinksSchema,
  type: v.literal('territories'),
})

export type TerritorySchema = v.InferOutput<typeof TerritorySchema>

export const AppPricePointResponseSchema = v.object({
  data: AppPricePointSchema,
  included: v.optional(v.array(TerritorySchema)),
  links: DocumentLinksSchema,
})

export type AppPricePointResponseSchema = v.InferOutput<typeof AppPricePointResponseSchema>

export const AppPricePointsResponseSchema = v.object({
  data: v.array(AppPricePointSchema),
  included: v.optional(v.array(TerritorySchema)),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type AppPricePointsResponseSchema = v.InferOutput<typeof AppPricePointsResponseSchema>

export const AppPriceResponseSchema = v.object({ data: AppPriceSchema, links: DocumentLinksSchema })

export type AppPriceResponseSchema = v.InferOutput<typeof AppPriceResponseSchema>

export const AppPriceTierSchema = v.object({
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        pricePoints: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('appPricePoints') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
      }),
    ),
  ),
  type: v.literal('appPriceTiers'),
})

export type AppPriceTierSchema = v.InferOutput<typeof AppPriceTierSchema>

export const AppPriceTierResponseSchema = v.object({
  data: AppPriceTierSchema,
  included: v.optional(v.array(AppPricePointSchema)),
  links: DocumentLinksSchema,
})

export type AppPriceTierResponseSchema = v.InferOutput<typeof AppPriceTierResponseSchema>

export const AppPriceTiersResponseSchema = v.object({
  data: v.array(AppPriceTierSchema),
  included: v.optional(v.array(AppPricePointSchema)),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type AppPriceTiersResponseSchema = v.InferOutput<typeof AppPriceTiersResponseSchema>

export const AppPricesResponseSchema = v.object({
  data: v.array(AppPriceSchema),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type AppPricesResponseSchema = v.InferOutput<typeof AppPricesResponseSchema>

export const BetaGroupSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        createdDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        feedbackEnabled: v.boolean(),
        isInternalGroup: v.boolean(),
        name: v.string(),
        publicLink: v.string(),
        publicLinkEnabled: v.boolean(),
        publicLinkId: v.string(),
        publicLinkLimit: v.pipe(v.number(), v.integer()),
        publicLinkLimitEnabled: v.boolean(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        app: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('apps') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        betaTesters: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('betaTesters') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        builds: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('builds') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
      }),
    ),
  ),
  type: v.literal('betaGroups'),
})

export type BetaGroupSchema = v.InferOutput<typeof BetaGroupSchema>

export const AppStoreVersionSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        appStoreState: AppStoreVersionStateSchema,
        copyright: v.string(),
        createdDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        downloadable: v.boolean(),
        earliestReleaseDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        platform: PlatformSchema,
        releaseType: v.picklist(['MANUAL', 'AFTER_APPROVAL', 'SCHEDULED']),
        usesIdfa: v.boolean(),
        versionString: v.string(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        ageRatingDeclaration: v.pipe(
          v.partial(
            v.object({
              data: v.object({ id: v.string(), type: v.literal('ageRatingDeclarations') }),
              links: v.partial(v.object({ related: v.string(), self: v.string() })),
            }),
          ),
          v.metadata({ deprecated: true }),
        ),
        app: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('apps') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        appStoreReviewDetail: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appStoreReviewDetails') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        appStoreVersionLocalizations: v.partial(
          v.object({
            data: v.array(
              v.object({ id: v.string(), type: v.literal('appStoreVersionLocalizations') }),
            ),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        appStoreVersionPhasedRelease: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appStoreVersionPhasedReleases') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        appStoreVersionSubmission: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appStoreVersionSubmissions') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        build: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('builds') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        idfaDeclaration: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('idfaDeclarations') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        routingAppCoverage: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('routingAppCoverages') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('appStoreVersions'),
})

export type AppStoreVersionSchema = v.InferOutput<typeof AppStoreVersionSchema>

export const PrereleaseVersionSchema = v.object({
  attributes: v.optional(v.partial(v.object({ platform: PlatformSchema, version: v.string() }))),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        app: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('apps') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        builds: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('builds') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
      }),
    ),
  ),
  type: v.literal('preReleaseVersions'),
})

export type PrereleaseVersionSchema = v.InferOutput<typeof PrereleaseVersionSchema>

export const BetaAppLocalizationSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        description: v.string(),
        feedbackEmail: v.string(),
        locale: v.string(),
        marketingUrl: v.string(),
        privacyPolicyUrl: v.string(),
        tvOsPrivacyPolicy: v.string(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        app: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('apps') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('betaAppLocalizations'),
})

export type BetaAppLocalizationSchema = v.InferOutput<typeof BetaAppLocalizationSchema>

export const BuildSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        expirationDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        expired: v.boolean(),
        iconAssetToken: ImageAssetSchema,
        minOsVersion: v.string(),
        processingState: v.picklist(['PROCESSING', 'FAILED', 'INVALID', 'VALID']),
        uploadedDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        usesNonExemptEncryption: v.boolean(),
        version: v.string(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        app: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('apps') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        appEncryptionDeclaration: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appEncryptionDeclarations') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        appStoreVersion: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appStoreVersions') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        betaAppReviewSubmission: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('betaAppReviewSubmissions') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        betaBuildLocalizations: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('betaBuildLocalizations') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        buildBetaDetail: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('buildBetaDetails') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        icons: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('buildIcons') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        individualTesters: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('betaTesters') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        preReleaseVersion: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('preReleaseVersions') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('builds'),
})

export type BuildSchema = v.InferOutput<typeof BuildSchema>

export const BetaLicenseAgreementSchema = v.object({
  attributes: v.optional(v.partial(v.object({ agreementText: v.string() }))),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        app: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('apps') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('betaLicenseAgreements'),
})

export type BetaLicenseAgreementSchema = v.InferOutput<typeof BetaLicenseAgreementSchema>

export const BetaAppReviewDetailSchema = v.object({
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
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        app: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('apps') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('betaAppReviewDetails'),
})

export type BetaAppReviewDetailSchema = v.InferOutput<typeof BetaAppReviewDetailSchema>

export const EndUserLicenseAgreementSchema = v.object({
  attributes: v.optional(v.partial(v.object({ agreementText: v.string() }))),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        app: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('apps') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        territories: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('territories') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
      }),
    ),
  ),
  type: v.literal('endUserLicenseAgreements'),
})

export type EndUserLicenseAgreementSchema = v.InferOutput<typeof EndUserLicenseAgreementSchema>

export const InAppPurchaseSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        inAppPurchaseType: v.picklist([
          'AUTOMATICALLY_RENEWABLE_SUBSCRIPTION',
          'NON_CONSUMABLE',
          'CONSUMABLE',
          'NON_RENEWING_SUBSCRIPTION',
          'FREE_SUBSCRIPTION',
        ]),
        productId: v.string(),
        referenceName: v.string(),
        state: v.picklist([
          'CREATED',
          'DEVELOPER_SIGNED_OFF',
          'DEVELOPER_ACTION_NEEDED',
          'DELETION_IN_PROGRESS',
          'APPROVED',
          'DELETED',
          'REMOVED_FROM_SALE',
          'DEVELOPER_REMOVED_FROM_SALE',
          'WAITING_FOR_UPLOAD',
          'PROCESSING_CONTENT',
          'REPLACED',
          'REJECTED',
          'WAITING_FOR_SCREENSHOT',
          'PREPARE_FOR_SUBMISSION',
          'MISSING_METADATA',
          'READY_TO_SUBMIT',
          'WAITING_FOR_REVIEW',
          'IN_REVIEW',
          'PENDING_DEVELOPER_RELEASE',
        ]),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        apps: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('apps') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
      }),
    ),
  ),
  type: v.literal('inAppPurchases'),
})

export type InAppPurchaseSchema = v.InferOutput<typeof InAppPurchaseSchema>

export const GameCenterEnabledVersionSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        iconAsset: ImageAssetSchema,
        platform: PlatformSchema,
        versionString: v.string(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        app: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('apps') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        compatibleVersions: v.partial(
          v.object({
            data: v.array(
              v.object({ id: v.string(), type: v.literal('gameCenterEnabledVersions') }),
            ),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
      }),
    ),
  ),
  type: v.literal('gameCenterEnabledVersions'),
})

export type GameCenterEnabledVersionSchema = v.InferOutput<typeof GameCenterEnabledVersionSchema>

export const PerfPowerMetricSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        deviceType: v.string(),
        metricType: v.picklist([
          'DISK',
          'HANG',
          'BATTERY',
          'LAUNCH',
          'MEMORY',
          'ANIMATION',
          'TERMINATION',
        ]),
        platform: v.literal('IOS'),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  type: v.literal('perfPowerMetrics'),
})

export type PerfPowerMetricSchema = v.InferOutput<typeof PerfPowerMetricSchema>

export const AppResponseSchema = v.object({
  data: AppSchema,
  included: v.optional(
    v.array(
      v.union([
        BetaGroupSchema,
        AppStoreVersionSchema,
        PrereleaseVersionSchema,
        BetaAppLocalizationSchema,
        BuildSchema,
        BetaLicenseAgreementSchema,
        BetaAppReviewDetailSchema,
        AppInfoSchema,
        EndUserLicenseAgreementSchema,
        AppPreOrderSchema,
        AppPriceSchema,
        TerritorySchema,
        InAppPurchaseSchema,
        GameCenterEnabledVersionSchema,
        PerfPowerMetricSchema,
      ]),
    ),
  ),
  links: DocumentLinksSchema,
})

export type AppResponseSchema = v.InferOutput<typeof AppResponseSchema>

export const AppScreenshotSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        assetDeliveryState: AppMediaAssetStateSchema,
        assetToken: v.string(),
        assetType: v.string(),
        fileName: v.string(),
        fileSize: v.pipe(v.number(), v.integer()),
        imageAsset: ImageAssetSchema,
        sourceFileChecksum: v.string(),
        uploadOperations: v.array(UploadOperationSchema),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        appScreenshotSet: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appScreenshotSets') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('appScreenshots'),
})

export type AppScreenshotSchema = v.InferOutput<typeof AppScreenshotSchema>

export const AppScreenshotCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({ fileName: v.string(), fileSize: v.pipe(v.number(), v.integer()) }),
    relationships: v.object({
      appScreenshotSet: v.object({
        data: v.object({ id: v.string(), type: v.literal('appScreenshotSets') }),
      }),
    }),
    type: v.literal('appScreenshots'),
  }),
})

export type AppScreenshotCreateRequestSchema = v.InferOutput<
  typeof AppScreenshotCreateRequestSchema
>

export const AppScreenshotResponseSchema = v.object({
  data: AppScreenshotSchema,
  links: DocumentLinksSchema,
})

export type AppScreenshotResponseSchema = v.InferOutput<typeof AppScreenshotResponseSchema>

export const ScreenshotDisplayTypeSchema = v.picklist([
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
])

export type ScreenshotDisplayTypeSchema = v.InferOutput<typeof ScreenshotDisplayTypeSchema>

export const AppScreenshotSetSchema = v.object({
  attributes: v.optional(
    v.partial(v.object({ screenshotDisplayType: ScreenshotDisplayTypeSchema })),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        appScreenshots: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('appScreenshots') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        appStoreVersionLocalization: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appStoreVersionLocalizations') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('appScreenshotSets'),
})

export type AppScreenshotSetSchema = v.InferOutput<typeof AppScreenshotSetSchema>

export const AppScreenshotSetAppScreenshotsLinkagesRequestSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('appScreenshots') })),
})

export type AppScreenshotSetAppScreenshotsLinkagesRequestSchema = v.InferOutput<
  typeof AppScreenshotSetAppScreenshotsLinkagesRequestSchema
>

export const AppScreenshotSetAppScreenshotsLinkagesResponseSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('appScreenshots') })),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type AppScreenshotSetAppScreenshotsLinkagesResponseSchema = v.InferOutput<
  typeof AppScreenshotSetAppScreenshotsLinkagesResponseSchema
>

export const AppScreenshotSetCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({ screenshotDisplayType: ScreenshotDisplayTypeSchema }),
    relationships: v.object({
      appStoreVersionLocalization: v.object({
        data: v.object({ id: v.string(), type: v.literal('appStoreVersionLocalizations') }),
      }),
    }),
    type: v.literal('appScreenshotSets'),
  }),
})

export type AppScreenshotSetCreateRequestSchema = v.InferOutput<
  typeof AppScreenshotSetCreateRequestSchema
>

export const AppScreenshotSetResponseSchema = v.object({
  data: AppScreenshotSetSchema,
  included: v.optional(v.array(AppScreenshotSchema)),
  links: DocumentLinksSchema,
})

export type AppScreenshotSetResponseSchema = v.InferOutput<typeof AppScreenshotSetResponseSchema>

export const AppScreenshotSetsResponseSchema = v.object({
  data: v.array(AppScreenshotSetSchema),
  included: v.optional(v.array(AppScreenshotSchema)),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type AppScreenshotSetsResponseSchema = v.InferOutput<typeof AppScreenshotSetsResponseSchema>

export const AppScreenshotUpdateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(
      v.partial(v.object({ sourceFileChecksum: v.string(), uploaded: v.boolean() })),
    ),
    id: v.string(),
    type: v.literal('appScreenshots'),
  }),
})

export type AppScreenshotUpdateRequestSchema = v.InferOutput<
  typeof AppScreenshotUpdateRequestSchema
>

export const AppScreenshotsResponseSchema = v.object({
  data: v.array(AppScreenshotSchema),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type AppScreenshotsResponseSchema = v.InferOutput<typeof AppScreenshotsResponseSchema>

export const AppStoreReviewAttachmentSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        assetDeliveryState: AppMediaAssetStateSchema,
        fileName: v.string(),
        fileSize: v.pipe(v.number(), v.integer()),
        sourceFileChecksum: v.string(),
        uploadOperations: v.array(UploadOperationSchema),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        appStoreReviewDetail: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appStoreReviewDetails') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('appStoreReviewAttachments'),
})

export type AppStoreReviewAttachmentSchema = v.InferOutput<typeof AppStoreReviewAttachmentSchema>

export const AppStoreReviewAttachmentCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({ fileName: v.string(), fileSize: v.pipe(v.number(), v.integer()) }),
    relationships: v.object({
      appStoreReviewDetail: v.object({
        data: v.object({ id: v.string(), type: v.literal('appStoreReviewDetails') }),
      }),
    }),
    type: v.literal('appStoreReviewAttachments'),
  }),
})

export type AppStoreReviewAttachmentCreateRequestSchema = v.InferOutput<
  typeof AppStoreReviewAttachmentCreateRequestSchema
>

export const AppStoreReviewAttachmentResponseSchema = v.object({
  data: AppStoreReviewAttachmentSchema,
  links: DocumentLinksSchema,
})

export type AppStoreReviewAttachmentResponseSchema = v.InferOutput<
  typeof AppStoreReviewAttachmentResponseSchema
>

export const AppStoreReviewAttachmentUpdateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(
      v.partial(v.object({ sourceFileChecksum: v.string(), uploaded: v.boolean() })),
    ),
    id: v.string(),
    type: v.literal('appStoreReviewAttachments'),
  }),
})

export type AppStoreReviewAttachmentUpdateRequestSchema = v.InferOutput<
  typeof AppStoreReviewAttachmentUpdateRequestSchema
>

export const AppStoreReviewAttachmentsResponseSchema = v.object({
  data: v.array(AppStoreReviewAttachmentSchema),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type AppStoreReviewAttachmentsResponseSchema = v.InferOutput<
  typeof AppStoreReviewAttachmentsResponseSchema
>

export const AppStoreReviewDetailSchema = v.object({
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
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        appStoreReviewAttachments: v.partial(
          v.object({
            data: v.array(
              v.object({ id: v.string(), type: v.literal('appStoreReviewAttachments') }),
            ),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        appStoreVersion: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appStoreVersions') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('appStoreReviewDetails'),
})

export type AppStoreReviewDetailSchema = v.InferOutput<typeof AppStoreReviewDetailSchema>

export const AppStoreReviewDetailCreateRequestSchema = v.object({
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
    relationships: v.object({
      appStoreVersion: v.object({
        data: v.object({ id: v.string(), type: v.literal('appStoreVersions') }),
      }),
    }),
    type: v.literal('appStoreReviewDetails'),
  }),
})

export type AppStoreReviewDetailCreateRequestSchema = v.InferOutput<
  typeof AppStoreReviewDetailCreateRequestSchema
>

export const AppStoreReviewDetailResponseSchema = v.object({
  data: AppStoreReviewDetailSchema,
  included: v.optional(v.array(AppStoreReviewAttachmentSchema)),
  links: DocumentLinksSchema,
})

export type AppStoreReviewDetailResponseSchema = v.InferOutput<
  typeof AppStoreReviewDetailResponseSchema
>

export const AppStoreReviewDetailUpdateRequestSchema = v.object({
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
})

export type AppStoreReviewDetailUpdateRequestSchema = v.InferOutput<
  typeof AppStoreReviewDetailUpdateRequestSchema
>

export const AppStoreVersionBuildLinkageRequestSchema = v.object({
  data: v.object({ id: v.string(), type: v.literal('builds') }),
})

export type AppStoreVersionBuildLinkageRequestSchema = v.InferOutput<
  typeof AppStoreVersionBuildLinkageRequestSchema
>

export const AppStoreVersionBuildLinkageResponseSchema = v.object({
  data: v.object({ id: v.string(), type: v.literal('builds') }),
  links: DocumentLinksSchema,
})

export type AppStoreVersionBuildLinkageResponseSchema = v.InferOutput<
  typeof AppStoreVersionBuildLinkageResponseSchema
>

export const AppStoreVersionCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({
      copyright: v.optional(v.string()),
      earliestReleaseDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      platform: PlatformSchema,
      releaseType: v.optional(v.picklist(['MANUAL', 'AFTER_APPROVAL', 'SCHEDULED'])),
      usesIdfa: v.optional(v.boolean()),
      versionString: v.string(),
    }),
    relationships: v.object({
      app: v.object({ data: v.object({ id: v.string(), type: v.literal('apps') }) }),
      build: v.optional(
        v.partial(v.object({ data: v.object({ id: v.string(), type: v.literal('builds') }) })),
      ),
    }),
    type: v.literal('appStoreVersions'),
  }),
})

export type AppStoreVersionCreateRequestSchema = v.InferOutput<
  typeof AppStoreVersionCreateRequestSchema
>

export const AppStoreVersionLocalizationSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        description: v.string(),
        keywords: v.string(),
        locale: v.string(),
        marketingUrl: v.pipe(v.string(), v.url()),
        promotionalText: v.string(),
        supportUrl: v.pipe(v.string(), v.url()),
        whatsNew: v.string(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        appPreviewSets: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('appPreviewSets') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        appScreenshotSets: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('appScreenshotSets') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        appStoreVersion: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appStoreVersions') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('appStoreVersionLocalizations'),
})

export type AppStoreVersionLocalizationSchema = v.InferOutput<
  typeof AppStoreVersionLocalizationSchema
>

export const AppStoreVersionLocalizationCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({
      description: v.optional(v.string()),
      keywords: v.optional(v.string()),
      locale: v.string(),
      marketingUrl: v.optional(v.pipe(v.string(), v.url())),
      promotionalText: v.optional(v.string()),
      supportUrl: v.optional(v.pipe(v.string(), v.url())),
      whatsNew: v.optional(v.string()),
    }),
    relationships: v.object({
      appStoreVersion: v.object({
        data: v.object({ id: v.string(), type: v.literal('appStoreVersions') }),
      }),
    }),
    type: v.literal('appStoreVersionLocalizations'),
  }),
})

export type AppStoreVersionLocalizationCreateRequestSchema = v.InferOutput<
  typeof AppStoreVersionLocalizationCreateRequestSchema
>

export const AppStoreVersionLocalizationResponseSchema = v.object({
  data: AppStoreVersionLocalizationSchema,
  included: v.optional(v.array(v.union([AppScreenshotSetSchema, AppPreviewSetSchema]))),
  links: DocumentLinksSchema,
})

export type AppStoreVersionLocalizationResponseSchema = v.InferOutput<
  typeof AppStoreVersionLocalizationResponseSchema
>

export const AppStoreVersionLocalizationUpdateRequestSchema = v.object({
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
})

export type AppStoreVersionLocalizationUpdateRequestSchema = v.InferOutput<
  typeof AppStoreVersionLocalizationUpdateRequestSchema
>

export const AppStoreVersionLocalizationsResponseSchema = v.object({
  data: v.array(AppStoreVersionLocalizationSchema),
  included: v.optional(v.array(v.union([AppScreenshotSetSchema, AppPreviewSetSchema]))),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type AppStoreVersionLocalizationsResponseSchema = v.InferOutput<
  typeof AppStoreVersionLocalizationsResponseSchema
>

export const PhasedReleaseStateSchema = v.picklist(['INACTIVE', 'ACTIVE', 'PAUSED', 'COMPLETE'])

export type PhasedReleaseStateSchema = v.InferOutput<typeof PhasedReleaseStateSchema>

export const AppStoreVersionPhasedReleaseSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        currentDayNumber: v.pipe(v.number(), v.integer()),
        phasedReleaseState: PhasedReleaseStateSchema,
        startDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        totalPauseDuration: v.pipe(v.number(), v.integer()),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  type: v.literal('appStoreVersionPhasedReleases'),
})

export type AppStoreVersionPhasedReleaseSchema = v.InferOutput<
  typeof AppStoreVersionPhasedReleaseSchema
>

export const AppStoreVersionPhasedReleaseCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(v.partial(v.object({ phasedReleaseState: PhasedReleaseStateSchema }))),
    relationships: v.object({
      appStoreVersion: v.object({
        data: v.object({ id: v.string(), type: v.literal('appStoreVersions') }),
      }),
    }),
    type: v.literal('appStoreVersionPhasedReleases'),
  }),
})

export type AppStoreVersionPhasedReleaseCreateRequestSchema = v.InferOutput<
  typeof AppStoreVersionPhasedReleaseCreateRequestSchema
>

export const AppStoreVersionPhasedReleaseResponseSchema = v.object({
  data: AppStoreVersionPhasedReleaseSchema,
  links: DocumentLinksSchema,
})

export type AppStoreVersionPhasedReleaseResponseSchema = v.InferOutput<
  typeof AppStoreVersionPhasedReleaseResponseSchema
>

export const AppStoreVersionPhasedReleaseUpdateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(v.partial(v.object({ phasedReleaseState: PhasedReleaseStateSchema }))),
    id: v.string(),
    type: v.literal('appStoreVersionPhasedReleases'),
  }),
})

export type AppStoreVersionPhasedReleaseUpdateRequestSchema = v.InferOutput<
  typeof AppStoreVersionPhasedReleaseUpdateRequestSchema
>

export const RoutingAppCoverageSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        assetDeliveryState: AppMediaAssetStateSchema,
        fileName: v.string(),
        fileSize: v.pipe(v.number(), v.integer()),
        sourceFileChecksum: v.string(),
        uploadOperations: v.array(UploadOperationSchema),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        appStoreVersion: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appStoreVersions') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('routingAppCoverages'),
})

export type RoutingAppCoverageSchema = v.InferOutput<typeof RoutingAppCoverageSchema>

export const AppStoreVersionSubmissionSchema = v.object({
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        appStoreVersion: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appStoreVersions') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('appStoreVersionSubmissions'),
})

export type AppStoreVersionSubmissionSchema = v.InferOutput<typeof AppStoreVersionSubmissionSchema>

export const IdfaDeclarationSchema = v.object({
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
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        appStoreVersion: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appStoreVersions') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('idfaDeclarations'),
})

export type IdfaDeclarationSchema = v.InferOutput<typeof IdfaDeclarationSchema>

export const AppStoreVersionResponseSchema = v.object({
  data: AppStoreVersionSchema,
  included: v.optional(
    v.array(
      v.union([
        AgeRatingDeclarationSchema,
        AppStoreVersionLocalizationSchema,
        BuildSchema,
        AppStoreVersionPhasedReleaseSchema,
        RoutingAppCoverageSchema,
        AppStoreReviewDetailSchema,
        AppStoreVersionSubmissionSchema,
        IdfaDeclarationSchema,
      ]),
    ),
  ),
  links: DocumentLinksSchema,
})

export type AppStoreVersionResponseSchema = v.InferOutput<typeof AppStoreVersionResponseSchema>

export const AppStoreVersionSubmissionCreateRequestSchema = v.object({
  data: v.object({
    relationships: v.object({
      appStoreVersion: v.object({
        data: v.object({ id: v.string(), type: v.literal('appStoreVersions') }),
      }),
    }),
    type: v.literal('appStoreVersionSubmissions'),
  }),
})

export type AppStoreVersionSubmissionCreateRequestSchema = v.InferOutput<
  typeof AppStoreVersionSubmissionCreateRequestSchema
>

export const AppStoreVersionSubmissionResponseSchema = v.object({
  data: AppStoreVersionSubmissionSchema,
  links: DocumentLinksSchema,
})

export type AppStoreVersionSubmissionResponseSchema = v.InferOutput<
  typeof AppStoreVersionSubmissionResponseSchema
>

export const AppStoreVersionUpdateRequestSchema = v.object({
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
})

export type AppStoreVersionUpdateRequestSchema = v.InferOutput<
  typeof AppStoreVersionUpdateRequestSchema
>

export const AppStoreVersionsResponseSchema = v.object({
  data: v.array(AppStoreVersionSchema),
  included: v.optional(
    v.array(
      v.union([
        AgeRatingDeclarationSchema,
        AppStoreVersionLocalizationSchema,
        BuildSchema,
        AppStoreVersionPhasedReleaseSchema,
        RoutingAppCoverageSchema,
        AppStoreReviewDetailSchema,
        AppStoreVersionSubmissionSchema,
        IdfaDeclarationSchema,
      ]),
    ),
  ),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type AppStoreVersionsResponseSchema = v.InferOutput<typeof AppStoreVersionsResponseSchema>

export const AppUpdateRequestSchema = v.object({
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
            v.object({ data: v.array(v.object({ id: v.string(), type: v.literal('appPrices') })) }),
          ),
        }),
      ),
    ),
    type: v.literal('apps'),
  }),
})

export type AppUpdateRequestSchema = v.InferOutput<typeof AppUpdateRequestSchema>

export const AppsResponseSchema = v.object({
  data: v.array(AppSchema),
  included: v.optional(
    v.array(
      v.union([
        BetaGroupSchema,
        AppStoreVersionSchema,
        PrereleaseVersionSchema,
        BetaAppLocalizationSchema,
        BuildSchema,
        BetaLicenseAgreementSchema,
        BetaAppReviewDetailSchema,
        AppInfoSchema,
        EndUserLicenseAgreementSchema,
        AppPreOrderSchema,
        AppPriceSchema,
        TerritorySchema,
        InAppPurchaseSchema,
        GameCenterEnabledVersionSchema,
        PerfPowerMetricSchema,
      ]),
    ),
  ),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type AppsResponseSchema = v.InferOutput<typeof AppsResponseSchema>

export const BetaAppLocalizationCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({
      description: v.optional(v.string()),
      feedbackEmail: v.optional(v.string()),
      locale: v.string(),
      marketingUrl: v.optional(v.string()),
      privacyPolicyUrl: v.optional(v.string()),
      tvOsPrivacyPolicy: v.optional(v.string()),
    }),
    relationships: v.object({
      app: v.object({ data: v.object({ id: v.string(), type: v.literal('apps') }) }),
    }),
    type: v.literal('betaAppLocalizations'),
  }),
})

export type BetaAppLocalizationCreateRequestSchema = v.InferOutput<
  typeof BetaAppLocalizationCreateRequestSchema
>

export const BetaAppLocalizationResponseSchema = v.object({
  data: BetaAppLocalizationSchema,
  included: v.optional(v.array(AppSchema)),
  links: DocumentLinksSchema,
})

export type BetaAppLocalizationResponseSchema = v.InferOutput<
  typeof BetaAppLocalizationResponseSchema
>

export const BetaAppLocalizationUpdateRequestSchema = v.object({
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
})

export type BetaAppLocalizationUpdateRequestSchema = v.InferOutput<
  typeof BetaAppLocalizationUpdateRequestSchema
>

export const BetaAppLocalizationsResponseSchema = v.object({
  data: v.array(BetaAppLocalizationSchema),
  included: v.optional(v.array(AppSchema)),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type BetaAppLocalizationsResponseSchema = v.InferOutput<
  typeof BetaAppLocalizationsResponseSchema
>

export const BetaAppReviewDetailResponseSchema = v.object({
  data: BetaAppReviewDetailSchema,
  included: v.optional(v.array(AppSchema)),
  links: DocumentLinksSchema,
})

export type BetaAppReviewDetailResponseSchema = v.InferOutput<
  typeof BetaAppReviewDetailResponseSchema
>

export const BetaAppReviewDetailUpdateRequestSchema = v.object({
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
})

export type BetaAppReviewDetailUpdateRequestSchema = v.InferOutput<
  typeof BetaAppReviewDetailUpdateRequestSchema
>

export const BetaAppReviewDetailsResponseSchema = v.object({
  data: v.array(BetaAppReviewDetailSchema),
  included: v.optional(v.array(AppSchema)),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type BetaAppReviewDetailsResponseSchema = v.InferOutput<
  typeof BetaAppReviewDetailsResponseSchema
>

export const BetaReviewStateSchema = v.picklist([
  'WAITING_FOR_REVIEW',
  'IN_REVIEW',
  'REJECTED',
  'APPROVED',
])

export type BetaReviewStateSchema = v.InferOutput<typeof BetaReviewStateSchema>

export const BetaAppReviewSubmissionSchema = v.object({
  attributes: v.optional(v.partial(v.object({ betaReviewState: BetaReviewStateSchema }))),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        build: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('builds') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('betaAppReviewSubmissions'),
})

export type BetaAppReviewSubmissionSchema = v.InferOutput<typeof BetaAppReviewSubmissionSchema>

export const BetaAppReviewSubmissionCreateRequestSchema = v.object({
  data: v.object({
    relationships: v.object({
      build: v.object({ data: v.object({ id: v.string(), type: v.literal('builds') }) }),
    }),
    type: v.literal('betaAppReviewSubmissions'),
  }),
})

export type BetaAppReviewSubmissionCreateRequestSchema = v.InferOutput<
  typeof BetaAppReviewSubmissionCreateRequestSchema
>

export const BetaAppReviewSubmissionResponseSchema = v.object({
  data: BetaAppReviewSubmissionSchema,
  included: v.optional(v.array(BuildSchema)),
  links: DocumentLinksSchema,
})

export type BetaAppReviewSubmissionResponseSchema = v.InferOutput<
  typeof BetaAppReviewSubmissionResponseSchema
>

export const BetaAppReviewSubmissionsResponseSchema = v.object({
  data: v.array(BetaAppReviewSubmissionSchema),
  included: v.optional(v.array(BuildSchema)),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type BetaAppReviewSubmissionsResponseSchema = v.InferOutput<
  typeof BetaAppReviewSubmissionsResponseSchema
>

export const BetaBuildLocalizationSchema = v.object({
  attributes: v.optional(v.partial(v.object({ locale: v.string(), whatsNew: v.string() }))),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        build: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('builds') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('betaBuildLocalizations'),
})

export type BetaBuildLocalizationSchema = v.InferOutput<typeof BetaBuildLocalizationSchema>

export const BetaBuildLocalizationCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({ locale: v.string(), whatsNew: v.optional(v.string()) }),
    relationships: v.object({
      build: v.object({ data: v.object({ id: v.string(), type: v.literal('builds') }) }),
    }),
    type: v.literal('betaBuildLocalizations'),
  }),
})

export type BetaBuildLocalizationCreateRequestSchema = v.InferOutput<
  typeof BetaBuildLocalizationCreateRequestSchema
>

export const BetaBuildLocalizationResponseSchema = v.object({
  data: BetaBuildLocalizationSchema,
  included: v.optional(v.array(BuildSchema)),
  links: DocumentLinksSchema,
})

export type BetaBuildLocalizationResponseSchema = v.InferOutput<
  typeof BetaBuildLocalizationResponseSchema
>

export const BetaBuildLocalizationUpdateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(v.partial(v.object({ whatsNew: v.string() }))),
    id: v.string(),
    type: v.literal('betaBuildLocalizations'),
  }),
})

export type BetaBuildLocalizationUpdateRequestSchema = v.InferOutput<
  typeof BetaBuildLocalizationUpdateRequestSchema
>

export const BetaBuildLocalizationsResponseSchema = v.object({
  data: v.array(BetaBuildLocalizationSchema),
  included: v.optional(v.array(BuildSchema)),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type BetaBuildLocalizationsResponseSchema = v.InferOutput<
  typeof BetaBuildLocalizationsResponseSchema
>

export const BetaGroupBetaTestersLinkagesRequestSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('betaTesters') })),
})

export type BetaGroupBetaTestersLinkagesRequestSchema = v.InferOutput<
  typeof BetaGroupBetaTestersLinkagesRequestSchema
>

export const BetaGroupBetaTestersLinkagesResponseSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('betaTesters') })),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type BetaGroupBetaTestersLinkagesResponseSchema = v.InferOutput<
  typeof BetaGroupBetaTestersLinkagesResponseSchema
>

export const BetaGroupBuildsLinkagesRequestSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('builds') })),
})

export type BetaGroupBuildsLinkagesRequestSchema = v.InferOutput<
  typeof BetaGroupBuildsLinkagesRequestSchema
>

export const BetaGroupBuildsLinkagesResponseSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('builds') })),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type BetaGroupBuildsLinkagesResponseSchema = v.InferOutput<
  typeof BetaGroupBuildsLinkagesResponseSchema
>

export const BetaGroupCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({
      feedbackEnabled: v.optional(v.boolean()),
      name: v.string(),
      publicLinkEnabled: v.optional(v.boolean()),
      publicLinkLimit: v.optional(v.pipe(v.number(), v.integer())),
      publicLinkLimitEnabled: v.optional(v.boolean()),
    }),
    relationships: v.object({
      app: v.object({ data: v.object({ id: v.string(), type: v.literal('apps') }) }),
      betaTesters: v.optional(
        v.partial(
          v.object({ data: v.array(v.object({ id: v.string(), type: v.literal('betaTesters') })) }),
        ),
      ),
      builds: v.optional(
        v.partial(
          v.object({ data: v.array(v.object({ id: v.string(), type: v.literal('builds') })) }),
        ),
      ),
    }),
    type: v.literal('betaGroups'),
  }),
})

export type BetaGroupCreateRequestSchema = v.InferOutput<typeof BetaGroupCreateRequestSchema>

export const BetaInviteTypeSchema = v.picklist(['EMAIL', 'PUBLIC_LINK'])

export type BetaInviteTypeSchema = v.InferOutput<typeof BetaInviteTypeSchema>

export const BetaTesterSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        email: v.pipe(v.string(), v.email()),
        firstName: v.string(),
        inviteType: BetaInviteTypeSchema,
        lastName: v.string(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        apps: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('apps') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        betaGroups: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('betaGroups') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        builds: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('builds') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
      }),
    ),
  ),
  type: v.literal('betaTesters'),
})

export type BetaTesterSchema = v.InferOutput<typeof BetaTesterSchema>

export const BetaGroupResponseSchema = v.object({
  data: BetaGroupSchema,
  included: v.optional(v.array(v.union([AppSchema, BuildSchema, BetaTesterSchema]))),
  links: DocumentLinksSchema,
})

export type BetaGroupResponseSchema = v.InferOutput<typeof BetaGroupResponseSchema>

export const BetaGroupUpdateRequestSchema = v.object({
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
})

export type BetaGroupUpdateRequestSchema = v.InferOutput<typeof BetaGroupUpdateRequestSchema>

export const BetaGroupsResponseSchema = v.object({
  data: v.array(BetaGroupSchema),
  included: v.optional(v.array(v.union([AppSchema, BuildSchema, BetaTesterSchema]))),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type BetaGroupsResponseSchema = v.InferOutput<typeof BetaGroupsResponseSchema>

export const BetaLicenseAgreementResponseSchema = v.object({
  data: BetaLicenseAgreementSchema,
  included: v.optional(v.array(AppSchema)),
  links: DocumentLinksSchema,
})

export type BetaLicenseAgreementResponseSchema = v.InferOutput<
  typeof BetaLicenseAgreementResponseSchema
>

export const BetaLicenseAgreementUpdateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(v.partial(v.object({ agreementText: v.string() }))),
    id: v.string(),
    type: v.literal('betaLicenseAgreements'),
  }),
})

export type BetaLicenseAgreementUpdateRequestSchema = v.InferOutput<
  typeof BetaLicenseAgreementUpdateRequestSchema
>

export const BetaLicenseAgreementsResponseSchema = v.object({
  data: v.array(BetaLicenseAgreementSchema),
  included: v.optional(v.array(AppSchema)),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type BetaLicenseAgreementsResponseSchema = v.InferOutput<
  typeof BetaLicenseAgreementsResponseSchema
>

export const BetaTesterAppsLinkagesRequestSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('apps') })),
})

export type BetaTesterAppsLinkagesRequestSchema = v.InferOutput<
  typeof BetaTesterAppsLinkagesRequestSchema
>

export const BetaTesterAppsLinkagesResponseSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('apps') })),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type BetaTesterAppsLinkagesResponseSchema = v.InferOutput<
  typeof BetaTesterAppsLinkagesResponseSchema
>

export const BetaTesterBetaGroupsLinkagesRequestSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('betaGroups') })),
})

export type BetaTesterBetaGroupsLinkagesRequestSchema = v.InferOutput<
  typeof BetaTesterBetaGroupsLinkagesRequestSchema
>

export const BetaTesterBetaGroupsLinkagesResponseSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('betaGroups') })),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type BetaTesterBetaGroupsLinkagesResponseSchema = v.InferOutput<
  typeof BetaTesterBetaGroupsLinkagesResponseSchema
>

export const BetaTesterBuildsLinkagesRequestSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('builds') })),
})

export type BetaTesterBuildsLinkagesRequestSchema = v.InferOutput<
  typeof BetaTesterBuildsLinkagesRequestSchema
>

export const BetaTesterBuildsLinkagesResponseSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('builds') })),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type BetaTesterBuildsLinkagesResponseSchema = v.InferOutput<
  typeof BetaTesterBuildsLinkagesResponseSchema
>

export const BetaTesterCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({
      email: v.pipe(v.string(), v.email()),
      firstName: v.optional(v.string()),
      lastName: v.optional(v.string()),
    }),
    relationships: v.optional(
      v.partial(
        v.object({
          betaGroups: v.partial(
            v.object({
              data: v.array(v.object({ id: v.string(), type: v.literal('betaGroups') })),
            }),
          ),
          builds: v.partial(
            v.object({ data: v.array(v.object({ id: v.string(), type: v.literal('builds') })) }),
          ),
        }),
      ),
    ),
    type: v.literal('betaTesters'),
  }),
})

export type BetaTesterCreateRequestSchema = v.InferOutput<typeof BetaTesterCreateRequestSchema>

export const BetaTesterInvitationSchema = v.object({
  id: v.string(),
  links: ResourceLinksSchema,
  type: v.literal('betaTesterInvitations'),
})

export type BetaTesterInvitationSchema = v.InferOutput<typeof BetaTesterInvitationSchema>

export const BetaTesterInvitationCreateRequestSchema = v.object({
  data: v.object({
    relationships: v.object({
      app: v.object({ data: v.object({ id: v.string(), type: v.literal('apps') }) }),
      betaTester: v.object({ data: v.object({ id: v.string(), type: v.literal('betaTesters') }) }),
    }),
    type: v.literal('betaTesterInvitations'),
  }),
})

export type BetaTesterInvitationCreateRequestSchema = v.InferOutput<
  typeof BetaTesterInvitationCreateRequestSchema
>

export const BetaTesterInvitationResponseSchema = v.object({
  data: BetaTesterInvitationSchema,
  links: DocumentLinksSchema,
})

export type BetaTesterInvitationResponseSchema = v.InferOutput<
  typeof BetaTesterInvitationResponseSchema
>

export const BetaTesterResponseSchema = v.object({
  data: BetaTesterSchema,
  included: v.optional(v.array(v.union([AppSchema, BetaGroupSchema, BuildSchema]))),
  links: DocumentLinksSchema,
})

export type BetaTesterResponseSchema = v.InferOutput<typeof BetaTesterResponseSchema>

export const BetaTestersResponseSchema = v.object({
  data: v.array(BetaTesterSchema),
  included: v.optional(v.array(v.union([AppSchema, BetaGroupSchema, BuildSchema]))),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type BetaTestersResponseSchema = v.InferOutput<typeof BetaTestersResponseSchema>

export const BuildAppEncryptionDeclarationLinkageRequestSchema = v.object({
  data: v.object({ id: v.string(), type: v.literal('appEncryptionDeclarations') }),
})

export type BuildAppEncryptionDeclarationLinkageRequestSchema = v.InferOutput<
  typeof BuildAppEncryptionDeclarationLinkageRequestSchema
>

export const BuildAppEncryptionDeclarationLinkageResponseSchema = v.object({
  data: v.object({ id: v.string(), type: v.literal('appEncryptionDeclarations') }),
  links: DocumentLinksSchema,
})

export type BuildAppEncryptionDeclarationLinkageResponseSchema = v.InferOutput<
  typeof BuildAppEncryptionDeclarationLinkageResponseSchema
>

export const ExternalBetaStateSchema = v.picklist([
  'PROCESSING',
  'PROCESSING_EXCEPTION',
  'MISSING_EXPORT_COMPLIANCE',
  'READY_FOR_BETA_TESTING',
  'IN_BETA_TESTING',
  'EXPIRED',
  'READY_FOR_BETA_SUBMISSION',
  'IN_EXPORT_COMPLIANCE_REVIEW',
  'WAITING_FOR_BETA_REVIEW',
  'IN_BETA_REVIEW',
  'BETA_REJECTED',
  'BETA_APPROVED',
])

export type ExternalBetaStateSchema = v.InferOutput<typeof ExternalBetaStateSchema>

export const InternalBetaStateSchema = v.picklist([
  'PROCESSING',
  'PROCESSING_EXCEPTION',
  'MISSING_EXPORT_COMPLIANCE',
  'READY_FOR_BETA_TESTING',
  'IN_BETA_TESTING',
  'EXPIRED',
  'IN_EXPORT_COMPLIANCE_REVIEW',
])

export type InternalBetaStateSchema = v.InferOutput<typeof InternalBetaStateSchema>

export const BuildBetaDetailSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        autoNotifyEnabled: v.boolean(),
        externalBuildState: ExternalBetaStateSchema,
        internalBuildState: InternalBetaStateSchema,
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        build: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('builds') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('buildBetaDetails'),
})

export type BuildBetaDetailSchema = v.InferOutput<typeof BuildBetaDetailSchema>

export const BuildBetaDetailResponseSchema = v.object({
  data: BuildBetaDetailSchema,
  included: v.optional(v.array(BuildSchema)),
  links: DocumentLinksSchema,
})

export type BuildBetaDetailResponseSchema = v.InferOutput<typeof BuildBetaDetailResponseSchema>

export const BuildBetaDetailUpdateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(v.partial(v.object({ autoNotifyEnabled: v.boolean() }))),
    id: v.string(),
    type: v.literal('buildBetaDetails'),
  }),
})

export type BuildBetaDetailUpdateRequestSchema = v.InferOutput<
  typeof BuildBetaDetailUpdateRequestSchema
>

export const BuildBetaDetailsResponseSchema = v.object({
  data: v.array(BuildBetaDetailSchema),
  included: v.optional(v.array(BuildSchema)),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type BuildBetaDetailsResponseSchema = v.InferOutput<typeof BuildBetaDetailsResponseSchema>

export const BuildBetaGroupsLinkagesRequestSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('betaGroups') })),
})

export type BuildBetaGroupsLinkagesRequestSchema = v.InferOutput<
  typeof BuildBetaGroupsLinkagesRequestSchema
>

export const BuildBetaNotificationSchema = v.object({
  id: v.string(),
  links: ResourceLinksSchema,
  type: v.literal('buildBetaNotifications'),
})

export type BuildBetaNotificationSchema = v.InferOutput<typeof BuildBetaNotificationSchema>

export const BuildBetaNotificationCreateRequestSchema = v.object({
  data: v.object({
    relationships: v.object({
      build: v.object({ data: v.object({ id: v.string(), type: v.literal('builds') }) }),
    }),
    type: v.literal('buildBetaNotifications'),
  }),
})

export type BuildBetaNotificationCreateRequestSchema = v.InferOutput<
  typeof BuildBetaNotificationCreateRequestSchema
>

export const BuildBetaNotificationResponseSchema = v.object({
  data: BuildBetaNotificationSchema,
  links: DocumentLinksSchema,
})

export type BuildBetaNotificationResponseSchema = v.InferOutput<
  typeof BuildBetaNotificationResponseSchema
>

export const IconAssetTypeSchema = v.picklist([
  'APP_STORE',
  'MESSAGES_APP_STORE',
  'WATCH_APP_STORE',
  'TV_OS_HOME_SCREEN',
  'TV_OS_TOP_SHELF',
])

export type IconAssetTypeSchema = v.InferOutput<typeof IconAssetTypeSchema>

export const BuildIconSchema = v.object({
  attributes: v.optional(
    v.partial(v.object({ iconAsset: ImageAssetSchema, iconType: IconAssetTypeSchema })),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  type: v.literal('buildIcons'),
})

export type BuildIconSchema = v.InferOutput<typeof BuildIconSchema>

export const BuildIconsResponseSchema = v.object({
  data: v.array(BuildIconSchema),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type BuildIconsResponseSchema = v.InferOutput<typeof BuildIconsResponseSchema>

export const BuildIndividualTestersLinkagesRequestSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('betaTesters') })),
})

export type BuildIndividualTestersLinkagesRequestSchema = v.InferOutput<
  typeof BuildIndividualTestersLinkagesRequestSchema
>

export const BuildIndividualTestersLinkagesResponseSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('betaTesters') })),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type BuildIndividualTestersLinkagesResponseSchema = v.InferOutput<
  typeof BuildIndividualTestersLinkagesResponseSchema
>

export const DiagnosticSignatureSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        diagnosticType: v.literal('DISK_WRITES'),
        signature: v.string(),
        weight: v.number(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  type: v.literal('diagnosticSignatures'),
})

export type DiagnosticSignatureSchema = v.InferOutput<typeof DiagnosticSignatureSchema>

export const BuildResponseSchema = v.object({
  data: BuildSchema,
  included: v.optional(
    v.array(
      v.union([
        PrereleaseVersionSchema,
        BetaTesterSchema,
        BetaBuildLocalizationSchema,
        AppEncryptionDeclarationSchema,
        BetaAppReviewSubmissionSchema,
        AppSchema,
        BuildBetaDetailSchema,
        AppStoreVersionSchema,
        BuildIconSchema,
        PerfPowerMetricSchema,
        DiagnosticSignatureSchema,
      ]),
    ),
  ),
  links: DocumentLinksSchema,
})

export type BuildResponseSchema = v.InferOutput<typeof BuildResponseSchema>

export const BuildUpdateRequestSchema = v.object({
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
              data: v.object({ id: v.string(), type: v.literal('appEncryptionDeclarations') }),
            }),
          ),
        }),
      ),
    ),
    type: v.literal('builds'),
  }),
})

export type BuildUpdateRequestSchema = v.InferOutput<typeof BuildUpdateRequestSchema>

export const BuildsResponseSchema = v.object({
  data: v.array(BuildSchema),
  included: v.optional(
    v.array(
      v.union([
        PrereleaseVersionSchema,
        BetaTesterSchema,
        BetaBuildLocalizationSchema,
        AppEncryptionDeclarationSchema,
        BetaAppReviewSubmissionSchema,
        AppSchema,
        BuildBetaDetailSchema,
        AppStoreVersionSchema,
        BuildIconSchema,
        PerfPowerMetricSchema,
        DiagnosticSignatureSchema,
      ]),
    ),
  ),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type BuildsResponseSchema = v.InferOutput<typeof BuildsResponseSchema>

export const BundleIdPlatformSchema = v.picklist(['IOS', 'MAC_OS'])

export type BundleIdPlatformSchema = v.InferOutput<typeof BundleIdPlatformSchema>

export const BundleIdSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        identifier: v.string(),
        name: v.string(),
        platform: BundleIdPlatformSchema,
        seedId: v.string(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        app: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('apps') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        bundleIdCapabilities: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('bundleIdCapabilities') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        profiles: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('profiles') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
      }),
    ),
  ),
  type: v.literal('bundleIds'),
})

export type BundleIdSchema = v.InferOutput<typeof BundleIdSchema>

export const CapabilityTypeSchema = v.picklist([
  'ICLOUD',
  'IN_APP_PURCHASE',
  'GAME_CENTER',
  'PUSH_NOTIFICATIONS',
  'WALLET',
  'INTER_APP_AUDIO',
  'MAPS',
  'ASSOCIATED_DOMAINS',
  'PERSONAL_VPN',
  'APP_GROUPS',
  'HEALTHKIT',
  'HOMEKIT',
  'WIRELESS_ACCESSORY_CONFIGURATION',
  'APPLE_PAY',
  'DATA_PROTECTION',
  'SIRIKIT',
  'NETWORK_EXTENSIONS',
  'MULTIPATH',
  'HOT_SPOT',
  'NFC_TAG_READING',
  'CLASSKIT',
  'AUTOFILL_CREDENTIAL_PROVIDER',
  'ACCESS_WIFI_INFORMATION',
  'NETWORK_CUSTOM_PROTOCOL',
  'COREMEDIA_HLS_LOW_LATENCY',
  'SYSTEM_EXTENSION_INSTALL',
  'USER_MANAGEMENT',
  'APPLE_ID_AUTH',
])

export type CapabilityTypeSchema = v.InferOutput<typeof CapabilityTypeSchema>

export const CapabilityOptionSchema = v.partial(
  v.object({
    description: v.string(),
    enabled: v.boolean(),
    enabledByDefault: v.boolean(),
    key: v.picklist([
      'XCODE_5',
      'XCODE_6',
      'COMPLETE_PROTECTION',
      'PROTECTED_UNLESS_OPEN',
      'PROTECTED_UNTIL_FIRST_USER_AUTH',
      'PRIMARY_APP_CONSENT',
    ]),
    name: v.string(),
    supportsWildcard: v.boolean(),
  }),
)

export type CapabilityOptionSchema = v.InferOutput<typeof CapabilityOptionSchema>

export const CapabilitySettingSchema = v.partial(
  v.object({
    allowedInstances: v.picklist(['ENTRY', 'SINGLE', 'MULTIPLE']),
    description: v.string(),
    enabledByDefault: v.boolean(),
    key: v.picklist([
      'ICLOUD_VERSION',
      'DATA_PROTECTION_PERMISSION_LEVEL',
      'APPLE_ID_AUTH_APP_CONSENT',
    ]),
    minInstances: v.pipe(v.number(), v.integer()),
    name: v.string(),
    options: v.array(CapabilityOptionSchema),
    visible: v.boolean(),
  }),
)

export type CapabilitySettingSchema = v.InferOutput<typeof CapabilitySettingSchema>

export const BundleIdCapabilitySchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        capabilityType: CapabilityTypeSchema,
        settings: v.array(CapabilitySettingSchema),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  type: v.literal('bundleIdCapabilities'),
})

export type BundleIdCapabilitySchema = v.InferOutput<typeof BundleIdCapabilitySchema>

export const BundleIdCapabilitiesResponseSchema = v.object({
  data: v.array(BundleIdCapabilitySchema),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type BundleIdCapabilitiesResponseSchema = v.InferOutput<
  typeof BundleIdCapabilitiesResponseSchema
>

export const BundleIdCapabilityCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({
      capabilityType: CapabilityTypeSchema,
      settings: v.optional(v.array(CapabilitySettingSchema)),
    }),
    relationships: v.object({
      bundleId: v.object({ data: v.object({ id: v.string(), type: v.literal('bundleIds') }) }),
    }),
    type: v.literal('bundleIdCapabilities'),
  }),
})

export type BundleIdCapabilityCreateRequestSchema = v.InferOutput<
  typeof BundleIdCapabilityCreateRequestSchema
>

export const BundleIdCapabilityResponseSchema = v.object({
  data: BundleIdCapabilitySchema,
  links: DocumentLinksSchema,
})

export type BundleIdCapabilityResponseSchema = v.InferOutput<
  typeof BundleIdCapabilityResponseSchema
>

export const BundleIdCapabilityUpdateRequestSchema = v.object({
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
})

export type BundleIdCapabilityUpdateRequestSchema = v.InferOutput<
  typeof BundleIdCapabilityUpdateRequestSchema
>

export const BundleIdCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({
      identifier: v.string(),
      name: v.string(),
      platform: BundleIdPlatformSchema,
      seedId: v.optional(v.string()),
    }),
    type: v.literal('bundleIds'),
  }),
})

export type BundleIdCreateRequestSchema = v.InferOutput<typeof BundleIdCreateRequestSchema>

export const ProfileSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        createdDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        expirationDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        name: v.string(),
        platform: BundleIdPlatformSchema,
        profileContent: v.string(),
        profileState: v.picklist(['ACTIVE', 'INVALID']),
        profileType: v.picklist([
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
        uuid: v.string(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        bundleId: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('bundleIds') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        certificates: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('certificates') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        devices: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('devices') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
      }),
    ),
  ),
  type: v.literal('profiles'),
})

export type ProfileSchema = v.InferOutput<typeof ProfileSchema>

export const BundleIdResponseSchema = v.object({
  data: BundleIdSchema,
  included: v.optional(v.array(v.union([ProfileSchema, BundleIdCapabilitySchema, AppSchema]))),
  links: DocumentLinksSchema,
})

export type BundleIdResponseSchema = v.InferOutput<typeof BundleIdResponseSchema>

export const BundleIdUpdateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(v.partial(v.object({ name: v.string() }))),
    id: v.string(),
    type: v.literal('bundleIds'),
  }),
})

export type BundleIdUpdateRequestSchema = v.InferOutput<typeof BundleIdUpdateRequestSchema>

export const BundleIdsResponseSchema = v.object({
  data: v.array(BundleIdSchema),
  included: v.optional(v.array(v.union([ProfileSchema, BundleIdCapabilitySchema, AppSchema]))),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type BundleIdsResponseSchema = v.InferOutput<typeof BundleIdsResponseSchema>

export const CertificateTypeSchema = v.picklist([
  'IOS_DEVELOPMENT',
  'IOS_DISTRIBUTION',
  'MAC_APP_DISTRIBUTION',
  'MAC_INSTALLER_DISTRIBUTION',
  'MAC_APP_DEVELOPMENT',
  'DEVELOPER_ID_KEXT',
  'DEVELOPER_ID_APPLICATION',
  'DEVELOPMENT',
  'DISTRIBUTION',
])

export type CertificateTypeSchema = v.InferOutput<typeof CertificateTypeSchema>

export const CertificateSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        certificateContent: v.string(),
        certificateType: CertificateTypeSchema,
        displayName: v.string(),
        expirationDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        name: v.string(),
        platform: BundleIdPlatformSchema,
        serialNumber: v.string(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  type: v.literal('certificates'),
})

export type CertificateSchema = v.InferOutput<typeof CertificateSchema>

export const CertificateCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({ certificateType: CertificateTypeSchema, csrContent: v.string() }),
    type: v.literal('certificates'),
  }),
})

export type CertificateCreateRequestSchema = v.InferOutput<typeof CertificateCreateRequestSchema>

export const CertificateResponseSchema = v.object({
  data: CertificateSchema,
  links: DocumentLinksSchema,
})

export type CertificateResponseSchema = v.InferOutput<typeof CertificateResponseSchema>

export const CertificatesResponseSchema = v.object({
  data: v.array(CertificateSchema),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type CertificatesResponseSchema = v.InferOutput<typeof CertificatesResponseSchema>

export const DeviceSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        addedDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        deviceClass: v.picklist(['APPLE_WATCH', 'IPAD', 'IPHONE', 'IPOD', 'APPLE_TV', 'MAC']),
        model: v.string(),
        name: v.string(),
        platform: BundleIdPlatformSchema,
        status: v.picklist(['ENABLED', 'DISABLED']),
        udid: v.string(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  type: v.literal('devices'),
})

export type DeviceSchema = v.InferOutput<typeof DeviceSchema>

export const DeviceCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({ name: v.string(), platform: BundleIdPlatformSchema, udid: v.string() }),
    type: v.literal('devices'),
  }),
})

export type DeviceCreateRequestSchema = v.InferOutput<typeof DeviceCreateRequestSchema>

export const DeviceResponseSchema = v.object({ data: DeviceSchema, links: DocumentLinksSchema })

export type DeviceResponseSchema = v.InferOutput<typeof DeviceResponseSchema>

export const DeviceUpdateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(
      v.partial(v.object({ name: v.string(), status: v.picklist(['ENABLED', 'DISABLED']) })),
    ),
    id: v.string(),
    type: v.literal('devices'),
  }),
})

export type DeviceUpdateRequestSchema = v.InferOutput<typeof DeviceUpdateRequestSchema>

export const DevicesResponseSchema = v.object({
  data: v.array(DeviceSchema),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type DevicesResponseSchema = v.InferOutput<typeof DevicesResponseSchema>

export const DiagnosticLogSchema = v.object({
  id: v.string(),
  links: ResourceLinksSchema,
  type: v.literal('diagnosticLogs'),
})

export type DiagnosticLogSchema = v.InferOutput<typeof DiagnosticLogSchema>

export const DiagnosticLogsResponseSchema = v.object({
  data: v.array(DiagnosticLogSchema),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type DiagnosticLogsResponseSchema = v.InferOutput<typeof DiagnosticLogsResponseSchema>

export const DiagnosticSignaturesResponseSchema = v.object({
  data: v.array(DiagnosticSignatureSchema),
  included: v.optional(v.array(DiagnosticLogSchema)),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type DiagnosticSignaturesResponseSchema = v.InferOutput<
  typeof DiagnosticSignaturesResponseSchema
>

export const EndUserLicenseAgreementCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({ agreementText: v.string() }),
    relationships: v.object({
      app: v.object({ data: v.object({ id: v.string(), type: v.literal('apps') }) }),
      territories: v.object({
        data: v.array(v.object({ id: v.string(), type: v.literal('territories') })),
      }),
    }),
    type: v.literal('endUserLicenseAgreements'),
  }),
})

export type EndUserLicenseAgreementCreateRequestSchema = v.InferOutput<
  typeof EndUserLicenseAgreementCreateRequestSchema
>

export const EndUserLicenseAgreementResponseSchema = v.object({
  data: EndUserLicenseAgreementSchema,
  included: v.optional(v.array(TerritorySchema)),
  links: DocumentLinksSchema,
})

export type EndUserLicenseAgreementResponseSchema = v.InferOutput<
  typeof EndUserLicenseAgreementResponseSchema
>

export const EndUserLicenseAgreementUpdateRequestSchema = v.object({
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
})

export type EndUserLicenseAgreementUpdateRequestSchema = v.InferOutput<
  typeof EndUserLicenseAgreementUpdateRequestSchema
>

export const ErrorResponseSchema = v.partial(
  v.object({
    errors: v.array(
      v.object({
        code: v.string(),
        detail: v.string(),
        id: v.optional(v.string()),
        source: v.optional(
          v.union([
            v.partial(v.object({ pointer: v.string() })),
            v.partial(v.object({ parameter: v.string() })),
          ]),
        ),
        status: v.string(),
        title: v.string(),
      }),
    ),
  }),
)

export type ErrorResponseSchema = v.InferOutput<typeof ErrorResponseSchema>

export const GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('gameCenterEnabledVersions') })),
})

export type GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema = v.InferOutput<
  typeof GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema
>

export const GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('gameCenterEnabledVersions') })),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema = v.InferOutput<
  typeof GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema
>

export const GameCenterEnabledVersionsResponseSchema = v.object({
  data: v.array(GameCenterEnabledVersionSchema),
  included: v.optional(v.array(GameCenterEnabledVersionSchema)),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type GameCenterEnabledVersionsResponseSchema = v.InferOutput<
  typeof GameCenterEnabledVersionsResponseSchema
>

export const IdfaDeclarationCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({
      attributesActionWithPreviousAd: v.boolean(),
      attributesAppInstallationToPreviousAd: v.boolean(),
      honorsLimitedAdTracking: v.boolean(),
      servesAds: v.boolean(),
    }),
    relationships: v.object({
      appStoreVersion: v.object({
        data: v.object({ id: v.string(), type: v.literal('appStoreVersions') }),
      }),
    }),
    type: v.literal('idfaDeclarations'),
  }),
})

export type IdfaDeclarationCreateRequestSchema = v.InferOutput<
  typeof IdfaDeclarationCreateRequestSchema
>

export const IdfaDeclarationResponseSchema = v.object({
  data: IdfaDeclarationSchema,
  links: DocumentLinksSchema,
})

export type IdfaDeclarationResponseSchema = v.InferOutput<typeof IdfaDeclarationResponseSchema>

export const IdfaDeclarationUpdateRequestSchema = v.object({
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
})

export type IdfaDeclarationUpdateRequestSchema = v.InferOutput<
  typeof IdfaDeclarationUpdateRequestSchema
>

export const InAppPurchaseResponseSchema = v.object({
  data: InAppPurchaseSchema,
  links: DocumentLinksSchema,
})

export type InAppPurchaseResponseSchema = v.InferOutput<typeof InAppPurchaseResponseSchema>

export const InAppPurchasesResponseSchema = v.object({
  data: v.array(InAppPurchaseSchema),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type InAppPurchasesResponseSchema = v.InferOutput<typeof InAppPurchasesResponseSchema>

export const PerfPowerMetricsResponseSchema = v.object({
  data: v.array(PerfPowerMetricSchema),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type PerfPowerMetricsResponseSchema = v.InferOutput<typeof PerfPowerMetricsResponseSchema>

export const PreReleaseVersionsResponseSchema = v.object({
  data: v.array(PrereleaseVersionSchema),
  included: v.optional(v.array(v.union([BuildSchema, AppSchema]))),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type PreReleaseVersionsResponseSchema = v.InferOutput<
  typeof PreReleaseVersionsResponseSchema
>

export const PrereleaseVersionResponseSchema = v.object({
  data: PrereleaseVersionSchema,
  included: v.optional(v.array(v.union([BuildSchema, AppSchema]))),
  links: DocumentLinksSchema,
})

export type PrereleaseVersionResponseSchema = v.InferOutput<typeof PrereleaseVersionResponseSchema>

export const ProfileCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({
      name: v.string(),
      profileType: v.picklist([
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
    }),
    relationships: v.object({
      bundleId: v.object({ data: v.object({ id: v.string(), type: v.literal('bundleIds') }) }),
      certificates: v.object({
        data: v.array(v.object({ id: v.string(), type: v.literal('certificates') })),
      }),
      devices: v.optional(
        v.partial(
          v.object({ data: v.array(v.object({ id: v.string(), type: v.literal('devices') })) }),
        ),
      ),
    }),
    type: v.literal('profiles'),
  }),
})

export type ProfileCreateRequestSchema = v.InferOutput<typeof ProfileCreateRequestSchema>

export const ProfileResponseSchema = v.object({
  data: ProfileSchema,
  included: v.optional(v.array(v.union([BundleIdSchema, DeviceSchema, CertificateSchema]))),
  links: DocumentLinksSchema,
})

export type ProfileResponseSchema = v.InferOutput<typeof ProfileResponseSchema>

export const ProfilesResponseSchema = v.object({
  data: v.array(ProfileSchema),
  included: v.optional(v.array(v.union([BundleIdSchema, DeviceSchema, CertificateSchema]))),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type ProfilesResponseSchema = v.InferOutput<typeof ProfilesResponseSchema>

export const RoutingAppCoverageCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({ fileName: v.string(), fileSize: v.pipe(v.number(), v.integer()) }),
    relationships: v.object({
      appStoreVersion: v.object({
        data: v.object({ id: v.string(), type: v.literal('appStoreVersions') }),
      }),
    }),
    type: v.literal('routingAppCoverages'),
  }),
})

export type RoutingAppCoverageCreateRequestSchema = v.InferOutput<
  typeof RoutingAppCoverageCreateRequestSchema
>

export const RoutingAppCoverageResponseSchema = v.object({
  data: RoutingAppCoverageSchema,
  links: DocumentLinksSchema,
})

export type RoutingAppCoverageResponseSchema = v.InferOutput<
  typeof RoutingAppCoverageResponseSchema
>

export const RoutingAppCoverageUpdateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(
      v.partial(v.object({ sourceFileChecksum: v.string(), uploaded: v.boolean() })),
    ),
    id: v.string(),
    type: v.literal('routingAppCoverages'),
  }),
})

export type RoutingAppCoverageUpdateRequestSchema = v.InferOutput<
  typeof RoutingAppCoverageUpdateRequestSchema
>

export const TerritoriesResponseSchema = v.object({
  data: v.array(TerritorySchema),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type TerritoriesResponseSchema = v.InferOutput<typeof TerritoriesResponseSchema>

export const TerritoryResponseSchema = v.object({
  data: TerritorySchema,
  links: DocumentLinksSchema,
})

export type TerritoryResponseSchema = v.InferOutput<typeof TerritoryResponseSchema>

export const UserRoleSchema = v.picklist([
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
])

export type UserRoleSchema = v.InferOutput<typeof UserRoleSchema>

export const UserSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        allAppsVisible: v.boolean(),
        firstName: v.string(),
        lastName: v.string(),
        provisioningAllowed: v.boolean(),
        roles: v.array(UserRoleSchema),
        username: v.string(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        visibleApps: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('apps') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
      }),
    ),
  ),
  type: v.literal('users'),
})

export type UserSchema = v.InferOutput<typeof UserSchema>

export const UserInvitationSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        allAppsVisible: v.boolean(),
        email: v.pipe(v.string(), v.email()),
        expirationDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        firstName: v.string(),
        lastName: v.string(),
        provisioningAllowed: v.boolean(),
        roles: v.array(UserRoleSchema),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        visibleApps: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('apps') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
      }),
    ),
  ),
  type: v.literal('userInvitations'),
})

export type UserInvitationSchema = v.InferOutput<typeof UserInvitationSchema>

export const UserInvitationCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({
      allAppsVisible: v.optional(v.boolean()),
      email: v.pipe(v.string(), v.email()),
      firstName: v.string(),
      lastName: v.string(),
      provisioningAllowed: v.optional(v.boolean()),
      roles: v.array(UserRoleSchema),
    }),
    relationships: v.optional(
      v.partial(
        v.object({
          visibleApps: v.partial(
            v.object({ data: v.array(v.object({ id: v.string(), type: v.literal('apps') })) }),
          ),
        }),
      ),
    ),
    type: v.literal('userInvitations'),
  }),
})

export type UserInvitationCreateRequestSchema = v.InferOutput<
  typeof UserInvitationCreateRequestSchema
>

export const UserInvitationResponseSchema = v.object({
  data: UserInvitationSchema,
  included: v.optional(v.array(AppSchema)),
  links: DocumentLinksSchema,
})

export type UserInvitationResponseSchema = v.InferOutput<typeof UserInvitationResponseSchema>

export const UserInvitationsResponseSchema = v.object({
  data: v.array(UserInvitationSchema),
  included: v.optional(v.array(AppSchema)),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type UserInvitationsResponseSchema = v.InferOutput<typeof UserInvitationsResponseSchema>

export const UserResponseSchema = v.object({
  data: UserSchema,
  included: v.optional(v.array(AppSchema)),
  links: DocumentLinksSchema,
})

export type UserResponseSchema = v.InferOutput<typeof UserResponseSchema>

export const UserUpdateRequestSchema = v.object({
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
            v.object({ data: v.array(v.object({ id: v.string(), type: v.literal('apps') })) }),
          ),
        }),
      ),
    ),
    type: v.literal('users'),
  }),
})

export type UserUpdateRequestSchema = v.InferOutput<typeof UserUpdateRequestSchema>

export const UserVisibleAppsLinkagesRequestSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('apps') })),
})

export type UserVisibleAppsLinkagesRequestSchema = v.InferOutput<
  typeof UserVisibleAppsLinkagesRequestSchema
>

export const UserVisibleAppsLinkagesResponseSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('apps') })),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type UserVisibleAppsLinkagesResponseSchema = v.InferOutput<
  typeof UserVisibleAppsLinkagesResponseSchema
>

export const UsersResponseSchema = v.object({
  data: v.array(UserSchema),
  included: v.optional(v.array(AppSchema)),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type UsersResponseSchema = v.InferOutput<typeof UsersResponseSchema>

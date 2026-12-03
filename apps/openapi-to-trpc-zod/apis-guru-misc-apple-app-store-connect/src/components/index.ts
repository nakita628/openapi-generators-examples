import * as z from 'zod'

export const KidsAgeBandSchema = z.enum(['FIVE_AND_UNDER', 'SIX_TO_EIGHT', 'NINE_TO_ELEVEN'])

export type KidsAgeBandSchema = z.infer<typeof KidsAgeBandSchema>

export const ResourceLinksSchema = z.object({ self: z.string() })

export type ResourceLinksSchema = z.infer<typeof ResourceLinksSchema>

export const AgeRatingDeclarationSchema = z.object({
  attributes: z
    .object({
      alcoholTobaccoOrDrugUseOrReferences: z
        .enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'])
        .exactOptional(),
      contests: z.enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']).exactOptional(),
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
  links: ResourceLinksSchema,
  type: z.literal('ageRatingDeclarations'),
})

export type AgeRatingDeclarationSchema = z.infer<typeof AgeRatingDeclarationSchema>

export const DocumentLinksSchema = z.object({ self: z.string() })

export type DocumentLinksSchema = z.infer<typeof DocumentLinksSchema>

export const AgeRatingDeclarationResponseSchema = z.object({
  data: AgeRatingDeclarationSchema,
  links: DocumentLinksSchema,
})

export type AgeRatingDeclarationResponseSchema = z.infer<typeof AgeRatingDeclarationResponseSchema>

export const AgeRatingDeclarationUpdateRequestSchema = z.object({
  data: z.object({
    attributes: z
      .object({
        alcoholTobaccoOrDrugUseOrReferences: z
          .enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'])
          .exactOptional(),
        contests: z.enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']).exactOptional(),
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
})

export type AgeRatingDeclarationUpdateRequestSchema = z.infer<
  typeof AgeRatingDeclarationUpdateRequestSchema
>

export const PagingInformationSchema = z.object({
  paging: z.object({ limit: z.int(), total: z.int() }),
})

export type PagingInformationSchema = z.infer<typeof PagingInformationSchema>

export const AppSchema = z.object({
  attributes: z
    .object({
      availableInNewTerritories: z.boolean().exactOptional(),
      bundleId: z.string().exactOptional(),
      contentRightsDeclaration: z
        .enum(['DOES_NOT_USE_THIRD_PARTY_CONTENT', 'USES_THIRD_PARTY_CONTENT'])
        .exactOptional(),
      isOrEverWasMadeForKids: z.boolean().exactOptional(),
      name: z.string().exactOptional(),
      primaryLocale: z.string().exactOptional(),
      sku: z.string().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      appInfos: z
        .object({
          data: z.array(z.object({ id: z.string(), type: z.literal('appInfos') })).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      appStoreVersions: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('appStoreVersions') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      availableTerritories: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('territories') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      betaAppLocalizations: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('betaAppLocalizations') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      betaAppReviewDetail: z
        .object({
          data: z
            .object({ id: z.string(), type: z.literal('betaAppReviewDetails') })
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      betaGroups: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('betaGroups') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      betaLicenseAgreement: z
        .object({
          data: z
            .object({ id: z.string(), type: z.literal('betaLicenseAgreements') })
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      builds: z
        .object({
          data: z.array(z.object({ id: z.string(), type: z.literal('builds') })).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      endUserLicenseAgreement: z
        .object({
          data: z
            .object({ id: z.string(), type: z.literal('endUserLicenseAgreements') })
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      gameCenterEnabledVersions: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('gameCenterEnabledVersions') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      inAppPurchases: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('inAppPurchases') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      preOrder: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appPreOrders') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      preReleaseVersions: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('preReleaseVersions') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      prices: z
        .object({
          data: z.array(z.object({ id: z.string(), type: z.literal('appPrices') })).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('apps'),
})

export type AppSchema = z.infer<typeof AppSchema>

export const AppBetaTestersLinkagesRequestSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('betaTesters') })),
})

export type AppBetaTestersLinkagesRequestSchema = z.infer<
  typeof AppBetaTestersLinkagesRequestSchema
>

export const PlatformSchema = z.enum(['IOS', 'MAC_OS', 'TV_OS'])

export type PlatformSchema = z.infer<typeof PlatformSchema>

export const AppCategorySchema = z.object({
  attributes: z.object({ platforms: z.array(PlatformSchema).exactOptional() }).exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      parent: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appCategories') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      subcategories: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('appCategories') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('appCategories'),
})

export type AppCategorySchema = z.infer<typeof AppCategorySchema>

export const PagedDocumentLinksSchema = z.object({
  first: z.string().exactOptional(),
  next: z.string().exactOptional(),
  self: z.string(),
})

export type PagedDocumentLinksSchema = z.infer<typeof PagedDocumentLinksSchema>

export const AppCategoriesResponseSchema = z.object({
  data: z.array(AppCategorySchema),
  included: z.array(z.xor([AppCategorySchema, AppCategorySchema])).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type AppCategoriesResponseSchema = z.infer<typeof AppCategoriesResponseSchema>

export const AppCategoryResponseSchema = z.object({
  data: AppCategorySchema,
  included: z.array(z.xor([AppCategorySchema, AppCategorySchema])).exactOptional(),
  links: DocumentLinksSchema,
})

export type AppCategoryResponseSchema = z.infer<typeof AppCategoryResponseSchema>

export const AppEncryptionDeclarationStateSchema = z.enum([
  'IN_REVIEW',
  'APPROVED',
  'REJECTED',
  'INVALID',
  'EXPIRED',
])

export type AppEncryptionDeclarationStateSchema = z.infer<
  typeof AppEncryptionDeclarationStateSchema
>

export const AppEncryptionDeclarationSchema = z.object({
  attributes: z
    .object({
      appEncryptionDeclarationState: AppEncryptionDeclarationStateSchema.exactOptional(),
      availableOnFrenchStore: z.boolean().exactOptional(),
      codeValue: z.string().exactOptional(),
      containsProprietaryCryptography: z.boolean().exactOptional(),
      containsThirdPartyCryptography: z.boolean().exactOptional(),
      documentName: z.string().exactOptional(),
      documentType: z.string().exactOptional(),
      documentUrl: z.string().exactOptional(),
      exempt: z.boolean().exactOptional(),
      platform: PlatformSchema.exactOptional(),
      uploadedDate: z.iso.datetime({ offset: true }).exactOptional(),
      usesEncryption: z.boolean().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      app: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('apps') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('appEncryptionDeclarations'),
})

export type AppEncryptionDeclarationSchema = z.infer<typeof AppEncryptionDeclarationSchema>

export const AppEncryptionDeclarationBuildsLinkagesRequestSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('builds') })),
})

export type AppEncryptionDeclarationBuildsLinkagesRequestSchema = z.infer<
  typeof AppEncryptionDeclarationBuildsLinkagesRequestSchema
>

export const AppEncryptionDeclarationResponseSchema = z.object({
  data: AppEncryptionDeclarationSchema,
  included: z.array(AppSchema).exactOptional(),
  links: DocumentLinksSchema,
})

export type AppEncryptionDeclarationResponseSchema = z.infer<
  typeof AppEncryptionDeclarationResponseSchema
>

export const AppEncryptionDeclarationsResponseSchema = z.object({
  data: z.array(AppEncryptionDeclarationSchema),
  included: z.array(AppSchema).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type AppEncryptionDeclarationsResponseSchema = z.infer<
  typeof AppEncryptionDeclarationsResponseSchema
>

export const AppStoreAgeRatingSchema = z.enum([
  'FOUR_PLUS',
  'NINE_PLUS',
  'TWELVE_PLUS',
  'SEVENTEEN_PLUS',
])

export type AppStoreAgeRatingSchema = z.infer<typeof AppStoreAgeRatingSchema>

export const AppStoreVersionStateSchema = z.enum([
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

export type AppStoreVersionStateSchema = z.infer<typeof AppStoreVersionStateSchema>

export const BrazilAgeRatingSchema = z.enum([
  'L',
  'TEN',
  'TWELVE',
  'FOURTEEN',
  'SIXTEEN',
  'EIGHTEEN',
])

export type BrazilAgeRatingSchema = z.infer<typeof BrazilAgeRatingSchema>

export const AppInfoSchema = z.object({
  attributes: z
    .object({
      appStoreAgeRating: AppStoreAgeRatingSchema.exactOptional(),
      appStoreState: AppStoreVersionStateSchema.exactOptional(),
      brazilAgeRating: BrazilAgeRatingSchema.exactOptional(),
      kidsAgeBand: KidsAgeBandSchema.exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      ageRatingDeclaration: z
        .object({
          data: z
            .object({ id: z.string(), type: z.literal('ageRatingDeclarations') })
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      app: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('apps') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      appInfoLocalizations: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('appInfoLocalizations') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      primaryCategory: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appCategories') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      primarySubcategoryOne: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appCategories') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      primarySubcategoryTwo: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appCategories') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      secondaryCategory: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appCategories') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      secondarySubcategoryOne: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appCategories') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      secondarySubcategoryTwo: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appCategories') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('appInfos'),
})

export type AppInfoSchema = z.infer<typeof AppInfoSchema>

export const AppInfoLocalizationSchema = z.object({
  attributes: z
    .object({
      locale: z.string().exactOptional(),
      name: z.string().exactOptional(),
      privacyPolicyText: z.string().exactOptional(),
      privacyPolicyUrl: z.string().exactOptional(),
      subtitle: z.string().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      appInfo: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appInfos') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('appInfoLocalizations'),
})

export type AppInfoLocalizationSchema = z.infer<typeof AppInfoLocalizationSchema>

export const AppInfoLocalizationCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({
      locale: z.string(),
      name: z.string().exactOptional(),
      privacyPolicyText: z.string().exactOptional(),
      privacyPolicyUrl: z.string().exactOptional(),
      subtitle: z.string().exactOptional(),
    }),
    relationships: z.object({
      appInfo: z.object({ data: z.object({ id: z.string(), type: z.literal('appInfos') }) }),
    }),
    type: z.literal('appInfoLocalizations'),
  }),
})

export type AppInfoLocalizationCreateRequestSchema = z.infer<
  typeof AppInfoLocalizationCreateRequestSchema
>

export const AppInfoLocalizationResponseSchema = z.object({
  data: AppInfoLocalizationSchema,
  links: DocumentLinksSchema,
})

export type AppInfoLocalizationResponseSchema = z.infer<typeof AppInfoLocalizationResponseSchema>

export const AppInfoLocalizationUpdateRequestSchema = z.object({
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
})

export type AppInfoLocalizationUpdateRequestSchema = z.infer<
  typeof AppInfoLocalizationUpdateRequestSchema
>

export const AppInfoLocalizationsResponseSchema = z.object({
  data: z.array(AppInfoLocalizationSchema),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type AppInfoLocalizationsResponseSchema = z.infer<typeof AppInfoLocalizationsResponseSchema>

export const AppInfoResponseSchema = z.object({
  data: AppInfoSchema,
  included: z
    .array(
      z.xor([
        AppInfoLocalizationSchema,
        AppCategorySchema,
        AppCategorySchema,
        AppCategorySchema,
        AppCategorySchema,
        AppCategorySchema,
        AppCategorySchema,
      ]),
    )
    .exactOptional(),
  links: DocumentLinksSchema,
})

export type AppInfoResponseSchema = z.infer<typeof AppInfoResponseSchema>

export const AppInfoUpdateRequestSchema = z.object({
  data: z.object({
    id: z.string(),
    relationships: z
      .object({
        primaryCategory: z
          .object({
            data: z.object({ id: z.string(), type: z.literal('appCategories') }).exactOptional(),
          })
          .exactOptional(),
        primarySubcategoryOne: z
          .object({
            data: z.object({ id: z.string(), type: z.literal('appCategories') }).exactOptional(),
          })
          .exactOptional(),
        primarySubcategoryTwo: z
          .object({
            data: z.object({ id: z.string(), type: z.literal('appCategories') }).exactOptional(),
          })
          .exactOptional(),
        secondaryCategory: z
          .object({
            data: z.object({ id: z.string(), type: z.literal('appCategories') }).exactOptional(),
          })
          .exactOptional(),
        secondarySubcategoryOne: z
          .object({
            data: z.object({ id: z.string(), type: z.literal('appCategories') }).exactOptional(),
          })
          .exactOptional(),
        secondarySubcategoryTwo: z
          .object({
            data: z.object({ id: z.string(), type: z.literal('appCategories') }).exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    type: z.literal('appInfos'),
  }),
})

export type AppInfoUpdateRequestSchema = z.infer<typeof AppInfoUpdateRequestSchema>

export const AppInfosResponseSchema = z.object({
  data: z.array(AppInfoSchema),
  included: z
    .array(
      z.xor([
        AppInfoLocalizationSchema,
        AppCategorySchema,
        AppCategorySchema,
        AppCategorySchema,
        AppCategorySchema,
        AppCategorySchema,
        AppCategorySchema,
      ]),
    )
    .exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type AppInfosResponseSchema = z.infer<typeof AppInfosResponseSchema>

export const AppMediaStateErrorSchema = z.object({
  code: z.string().exactOptional(),
  description: z.string().exactOptional(),
})

export type AppMediaStateErrorSchema = z.infer<typeof AppMediaStateErrorSchema>

export const AppMediaAssetStateSchema = z.object({
  errors: z.array(AppMediaStateErrorSchema).exactOptional(),
  state: z.enum(['AWAITING_UPLOAD', 'UPLOAD_COMPLETE', 'COMPLETE', 'FAILED']).exactOptional(),
  warnings: z.array(AppMediaStateErrorSchema).exactOptional(),
})

export type AppMediaAssetStateSchema = z.infer<typeof AppMediaAssetStateSchema>

export const AppPreOrderSchema = z.object({
  attributes: z
    .object({
      appReleaseDate: z.iso.date().exactOptional(),
      preOrderAvailableDate: z.iso.date().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      app: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('apps') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('appPreOrders'),
})

export type AppPreOrderSchema = z.infer<typeof AppPreOrderSchema>

export const AppPreOrderCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({ appReleaseDate: z.iso.date().exactOptional() }).exactOptional(),
    relationships: z.object({
      app: z.object({ data: z.object({ id: z.string(), type: z.literal('apps') }) }),
    }),
    type: z.literal('appPreOrders'),
  }),
})

export type AppPreOrderCreateRequestSchema = z.infer<typeof AppPreOrderCreateRequestSchema>

export const AppPreOrderResponseSchema = z.object({
  data: AppPreOrderSchema,
  links: DocumentLinksSchema,
})

export type AppPreOrderResponseSchema = z.infer<typeof AppPreOrderResponseSchema>

export const AppPreOrderUpdateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({ appReleaseDate: z.iso.date().exactOptional() }).exactOptional(),
    id: z.string(),
    type: z.literal('appPreOrders'),
  }),
})

export type AppPreOrderUpdateRequestSchema = z.infer<typeof AppPreOrderUpdateRequestSchema>

export const ImageAssetSchema = z.object({
  height: z.int().exactOptional(),
  templateUrl: z.string().exactOptional(),
  width: z.int().exactOptional(),
})

export type ImageAssetSchema = z.infer<typeof ImageAssetSchema>

export const UploadOperationHeaderSchema = z.object({
  name: z.string().exactOptional(),
  value: z.string().exactOptional(),
})

export type UploadOperationHeaderSchema = z.infer<typeof UploadOperationHeaderSchema>

export const UploadOperationSchema = z.object({
  length: z.int().exactOptional(),
  method: z.string().exactOptional(),
  offset: z.int().exactOptional(),
  requestHeaders: z.array(UploadOperationHeaderSchema).exactOptional(),
  url: z.string().exactOptional(),
})

export type UploadOperationSchema = z.infer<typeof UploadOperationSchema>

export const AppPreviewSchema = z.object({
  attributes: z
    .object({
      assetDeliveryState: AppMediaAssetStateSchema.exactOptional(),
      fileName: z.string().exactOptional(),
      fileSize: z.int().exactOptional(),
      mimeType: z.string().exactOptional(),
      previewFrameTimeCode: z.string().exactOptional(),
      previewImage: ImageAssetSchema.exactOptional(),
      sourceFileChecksum: z.string().exactOptional(),
      uploadOperations: z.array(UploadOperationSchema).exactOptional(),
      videoUrl: z.string().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      appPreviewSet: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appPreviewSets') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('appPreviews'),
})

export type AppPreviewSchema = z.infer<typeof AppPreviewSchema>

export const AppPreviewCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({
      fileName: z.string(),
      fileSize: z.int(),
      mimeType: z.string().exactOptional(),
      previewFrameTimeCode: z.string().exactOptional(),
    }),
    relationships: z.object({
      appPreviewSet: z.object({
        data: z.object({ id: z.string(), type: z.literal('appPreviewSets') }),
      }),
    }),
    type: z.literal('appPreviews'),
  }),
})

export type AppPreviewCreateRequestSchema = z.infer<typeof AppPreviewCreateRequestSchema>

export const AppPreviewResponseSchema = z.object({
  data: AppPreviewSchema,
  links: DocumentLinksSchema,
})

export type AppPreviewResponseSchema = z.infer<typeof AppPreviewResponseSchema>

export const PreviewTypeSchema = z.enum([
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

export type PreviewTypeSchema = z.infer<typeof PreviewTypeSchema>

export const AppPreviewSetSchema = z.object({
  attributes: z.object({ previewType: PreviewTypeSchema.exactOptional() }).exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      appPreviews: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('appPreviews') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      appStoreVersionLocalization: z
        .object({
          data: z
            .object({ id: z.string(), type: z.literal('appStoreVersionLocalizations') })
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('appPreviewSets'),
})

export type AppPreviewSetSchema = z.infer<typeof AppPreviewSetSchema>

export const AppPreviewSetAppPreviewsLinkagesRequestSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('appPreviews') })),
})

export type AppPreviewSetAppPreviewsLinkagesRequestSchema = z.infer<
  typeof AppPreviewSetAppPreviewsLinkagesRequestSchema
>

export const AppPreviewSetAppPreviewsLinkagesResponseSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('appPreviews') })),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type AppPreviewSetAppPreviewsLinkagesResponseSchema = z.infer<
  typeof AppPreviewSetAppPreviewsLinkagesResponseSchema
>

export const AppPreviewSetCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({ previewType: PreviewTypeSchema }),
    relationships: z.object({
      appStoreVersionLocalization: z.object({
        data: z.object({ id: z.string(), type: z.literal('appStoreVersionLocalizations') }),
      }),
    }),
    type: z.literal('appPreviewSets'),
  }),
})

export type AppPreviewSetCreateRequestSchema = z.infer<typeof AppPreviewSetCreateRequestSchema>

export const AppPreviewSetResponseSchema = z.object({
  data: AppPreviewSetSchema,
  included: z.array(AppPreviewSchema).exactOptional(),
  links: DocumentLinksSchema,
})

export type AppPreviewSetResponseSchema = z.infer<typeof AppPreviewSetResponseSchema>

export const AppPreviewSetsResponseSchema = z.object({
  data: z.array(AppPreviewSetSchema),
  included: z.array(AppPreviewSchema).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type AppPreviewSetsResponseSchema = z.infer<typeof AppPreviewSetsResponseSchema>

export const AppPreviewUpdateRequestSchema = z.object({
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
})

export type AppPreviewUpdateRequestSchema = z.infer<typeof AppPreviewUpdateRequestSchema>

export const AppPreviewsResponseSchema = z.object({
  data: z.array(AppPreviewSchema),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type AppPreviewsResponseSchema = z.infer<typeof AppPreviewsResponseSchema>

export const AppPriceSchema = z.object({
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      app: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('apps') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      priceTier: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appPriceTiers') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('appPrices'),
})

export type AppPriceSchema = z.infer<typeof AppPriceSchema>

export const AppPricePointSchema = z.object({
  attributes: z
    .object({ customerPrice: z.string().exactOptional(), proceeds: z.string().exactOptional() })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      priceTier: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appPriceTiers') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      territory: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('territories') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('appPricePoints'),
})

export type AppPricePointSchema = z.infer<typeof AppPricePointSchema>

export const TerritorySchema = z.object({
  attributes: z.object({ currency: z.string().exactOptional() }).exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  type: z.literal('territories'),
})

export type TerritorySchema = z.infer<typeof TerritorySchema>

export const AppPricePointResponseSchema = z.object({
  data: AppPricePointSchema,
  included: z.array(TerritorySchema).exactOptional(),
  links: DocumentLinksSchema,
})

export type AppPricePointResponseSchema = z.infer<typeof AppPricePointResponseSchema>

export const AppPricePointsResponseSchema = z.object({
  data: z.array(AppPricePointSchema),
  included: z.array(TerritorySchema).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type AppPricePointsResponseSchema = z.infer<typeof AppPricePointsResponseSchema>

export const AppPriceResponseSchema = z.object({ data: AppPriceSchema, links: DocumentLinksSchema })

export type AppPriceResponseSchema = z.infer<typeof AppPriceResponseSchema>

export const AppPriceTierSchema = z.object({
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      pricePoints: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('appPricePoints') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('appPriceTiers'),
})

export type AppPriceTierSchema = z.infer<typeof AppPriceTierSchema>

export const AppPriceTierResponseSchema = z.object({
  data: AppPriceTierSchema,
  included: z.array(AppPricePointSchema).exactOptional(),
  links: DocumentLinksSchema,
})

export type AppPriceTierResponseSchema = z.infer<typeof AppPriceTierResponseSchema>

export const AppPriceTiersResponseSchema = z.object({
  data: z.array(AppPriceTierSchema),
  included: z.array(AppPricePointSchema).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type AppPriceTiersResponseSchema = z.infer<typeof AppPriceTiersResponseSchema>

export const AppPricesResponseSchema = z.object({
  data: z.array(AppPriceSchema),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type AppPricesResponseSchema = z.infer<typeof AppPricesResponseSchema>

export const BetaGroupSchema = z.object({
  attributes: z
    .object({
      createdDate: z.iso.datetime({ offset: true }).exactOptional(),
      feedbackEnabled: z.boolean().exactOptional(),
      isInternalGroup: z.boolean().exactOptional(),
      name: z.string().exactOptional(),
      publicLink: z.string().exactOptional(),
      publicLinkEnabled: z.boolean().exactOptional(),
      publicLinkId: z.string().exactOptional(),
      publicLinkLimit: z.int().exactOptional(),
      publicLinkLimitEnabled: z.boolean().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      app: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('apps') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      betaTesters: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('betaTesters') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      builds: z
        .object({
          data: z.array(z.object({ id: z.string(), type: z.literal('builds') })).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('betaGroups'),
})

export type BetaGroupSchema = z.infer<typeof BetaGroupSchema>

export const AppStoreVersionSchema = z.object({
  attributes: z
    .object({
      appStoreState: AppStoreVersionStateSchema.exactOptional(),
      copyright: z.string().exactOptional(),
      createdDate: z.iso.datetime({ offset: true }).exactOptional(),
      downloadable: z.boolean().exactOptional(),
      earliestReleaseDate: z.iso.datetime({ offset: true }).exactOptional(),
      platform: PlatformSchema.exactOptional(),
      releaseType: z.enum(['MANUAL', 'AFTER_APPROVAL', 'SCHEDULED']).exactOptional(),
      usesIdfa: z.boolean().exactOptional(),
      versionString: z.string().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      ageRatingDeclaration: z
        .object({
          data: z
            .object({ id: z.string(), type: z.literal('ageRatingDeclarations') })
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .meta({ deprecated: true })
        .exactOptional(),
      app: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('apps') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      appStoreReviewDetail: z
        .object({
          data: z
            .object({ id: z.string(), type: z.literal('appStoreReviewDetails') })
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      appStoreVersionLocalizations: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('appStoreVersionLocalizations') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      appStoreVersionPhasedRelease: z
        .object({
          data: z
            .object({ id: z.string(), type: z.literal('appStoreVersionPhasedReleases') })
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      appStoreVersionSubmission: z
        .object({
          data: z
            .object({ id: z.string(), type: z.literal('appStoreVersionSubmissions') })
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      build: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('builds') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      idfaDeclaration: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('idfaDeclarations') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      routingAppCoverage: z
        .object({
          data: z
            .object({ id: z.string(), type: z.literal('routingAppCoverages') })
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('appStoreVersions'),
})

export type AppStoreVersionSchema = z.infer<typeof AppStoreVersionSchema>

export const PrereleaseVersionSchema = z.object({
  attributes: z
    .object({ platform: PlatformSchema.exactOptional(), version: z.string().exactOptional() })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      app: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('apps') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      builds: z
        .object({
          data: z.array(z.object({ id: z.string(), type: z.literal('builds') })).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('preReleaseVersions'),
})

export type PrereleaseVersionSchema = z.infer<typeof PrereleaseVersionSchema>

export const BetaAppLocalizationSchema = z.object({
  attributes: z
    .object({
      description: z.string().exactOptional(),
      feedbackEmail: z.string().exactOptional(),
      locale: z.string().exactOptional(),
      marketingUrl: z.string().exactOptional(),
      privacyPolicyUrl: z.string().exactOptional(),
      tvOsPrivacyPolicy: z.string().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      app: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('apps') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('betaAppLocalizations'),
})

export type BetaAppLocalizationSchema = z.infer<typeof BetaAppLocalizationSchema>

export const BuildSchema = z.object({
  attributes: z
    .object({
      expirationDate: z.iso.datetime({ offset: true }).exactOptional(),
      expired: z.boolean().exactOptional(),
      iconAssetToken: ImageAssetSchema.exactOptional(),
      minOsVersion: z.string().exactOptional(),
      processingState: z.enum(['PROCESSING', 'FAILED', 'INVALID', 'VALID']).exactOptional(),
      uploadedDate: z.iso.datetime({ offset: true }).exactOptional(),
      usesNonExemptEncryption: z.boolean().exactOptional(),
      version: z.string().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      app: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('apps') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      appEncryptionDeclaration: z
        .object({
          data: z
            .object({ id: z.string(), type: z.literal('appEncryptionDeclarations') })
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      appStoreVersion: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appStoreVersions') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      betaAppReviewSubmission: z
        .object({
          data: z
            .object({ id: z.string(), type: z.literal('betaAppReviewSubmissions') })
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      betaBuildLocalizations: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('betaBuildLocalizations') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      buildBetaDetail: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('buildBetaDetails') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      icons: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('buildIcons') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      individualTesters: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('betaTesters') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      preReleaseVersion: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('preReleaseVersions') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('builds'),
})

export type BuildSchema = z.infer<typeof BuildSchema>

export const BetaLicenseAgreementSchema = z.object({
  attributes: z.object({ agreementText: z.string().exactOptional() }).exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      app: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('apps') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('betaLicenseAgreements'),
})

export type BetaLicenseAgreementSchema = z.infer<typeof BetaLicenseAgreementSchema>

export const BetaAppReviewDetailSchema = z.object({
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
  links: ResourceLinksSchema,
  relationships: z
    .object({
      app: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('apps') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('betaAppReviewDetails'),
})

export type BetaAppReviewDetailSchema = z.infer<typeof BetaAppReviewDetailSchema>

export const EndUserLicenseAgreementSchema = z.object({
  attributes: z.object({ agreementText: z.string().exactOptional() }).exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      app: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('apps') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      territories: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('territories') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('endUserLicenseAgreements'),
})

export type EndUserLicenseAgreementSchema = z.infer<typeof EndUserLicenseAgreementSchema>

export const InAppPurchaseSchema = z.object({
  attributes: z
    .object({
      inAppPurchaseType: z
        .enum([
          'AUTOMATICALLY_RENEWABLE_SUBSCRIPTION',
          'NON_CONSUMABLE',
          'CONSUMABLE',
          'NON_RENEWING_SUBSCRIPTION',
          'FREE_SUBSCRIPTION',
        ])
        .exactOptional(),
      productId: z.string().exactOptional(),
      referenceName: z.string().exactOptional(),
      state: z
        .enum([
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
        ])
        .exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      apps: z
        .object({
          data: z.array(z.object({ id: z.string(), type: z.literal('apps') })).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('inAppPurchases'),
})

export type InAppPurchaseSchema = z.infer<typeof InAppPurchaseSchema>

export const GameCenterEnabledVersionSchema = z.object({
  attributes: z
    .object({
      iconAsset: ImageAssetSchema.exactOptional(),
      platform: PlatformSchema.exactOptional(),
      versionString: z.string().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      app: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('apps') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      compatibleVersions: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('gameCenterEnabledVersions') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('gameCenterEnabledVersions'),
})

export type GameCenterEnabledVersionSchema = z.infer<typeof GameCenterEnabledVersionSchema>

export const PerfPowerMetricSchema = z.object({
  attributes: z
    .object({
      deviceType: z.string().exactOptional(),
      metricType: z
        .enum(['DISK', 'HANG', 'BATTERY', 'LAUNCH', 'MEMORY', 'ANIMATION', 'TERMINATION'])
        .exactOptional(),
      platform: z.literal('IOS').exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  type: z.literal('perfPowerMetrics'),
})

export type PerfPowerMetricSchema = z.infer<typeof PerfPowerMetricSchema>

export const AppResponseSchema = z.object({
  data: AppSchema,
  included: z
    .array(
      z.xor([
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
    )
    .exactOptional(),
  links: DocumentLinksSchema,
})

export type AppResponseSchema = z.infer<typeof AppResponseSchema>

export const AppScreenshotSchema = z.object({
  attributes: z
    .object({
      assetDeliveryState: AppMediaAssetStateSchema.exactOptional(),
      assetToken: z.string().exactOptional(),
      assetType: z.string().exactOptional(),
      fileName: z.string().exactOptional(),
      fileSize: z.int().exactOptional(),
      imageAsset: ImageAssetSchema.exactOptional(),
      sourceFileChecksum: z.string().exactOptional(),
      uploadOperations: z.array(UploadOperationSchema).exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      appScreenshotSet: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appScreenshotSets') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('appScreenshots'),
})

export type AppScreenshotSchema = z.infer<typeof AppScreenshotSchema>

export const AppScreenshotCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({ fileName: z.string(), fileSize: z.int() }),
    relationships: z.object({
      appScreenshotSet: z.object({
        data: z.object({ id: z.string(), type: z.literal('appScreenshotSets') }),
      }),
    }),
    type: z.literal('appScreenshots'),
  }),
})

export type AppScreenshotCreateRequestSchema = z.infer<typeof AppScreenshotCreateRequestSchema>

export const AppScreenshotResponseSchema = z.object({
  data: AppScreenshotSchema,
  links: DocumentLinksSchema,
})

export type AppScreenshotResponseSchema = z.infer<typeof AppScreenshotResponseSchema>

export const ScreenshotDisplayTypeSchema = z.enum([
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

export type ScreenshotDisplayTypeSchema = z.infer<typeof ScreenshotDisplayTypeSchema>

export const AppScreenshotSetSchema = z.object({
  attributes: z
    .object({ screenshotDisplayType: ScreenshotDisplayTypeSchema.exactOptional() })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      appScreenshots: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('appScreenshots') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      appStoreVersionLocalization: z
        .object({
          data: z
            .object({ id: z.string(), type: z.literal('appStoreVersionLocalizations') })
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('appScreenshotSets'),
})

export type AppScreenshotSetSchema = z.infer<typeof AppScreenshotSetSchema>

export const AppScreenshotSetAppScreenshotsLinkagesRequestSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('appScreenshots') })),
})

export type AppScreenshotSetAppScreenshotsLinkagesRequestSchema = z.infer<
  typeof AppScreenshotSetAppScreenshotsLinkagesRequestSchema
>

export const AppScreenshotSetAppScreenshotsLinkagesResponseSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('appScreenshots') })),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type AppScreenshotSetAppScreenshotsLinkagesResponseSchema = z.infer<
  typeof AppScreenshotSetAppScreenshotsLinkagesResponseSchema
>

export const AppScreenshotSetCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({ screenshotDisplayType: ScreenshotDisplayTypeSchema }),
    relationships: z.object({
      appStoreVersionLocalization: z.object({
        data: z.object({ id: z.string(), type: z.literal('appStoreVersionLocalizations') }),
      }),
    }),
    type: z.literal('appScreenshotSets'),
  }),
})

export type AppScreenshotSetCreateRequestSchema = z.infer<
  typeof AppScreenshotSetCreateRequestSchema
>

export const AppScreenshotSetResponseSchema = z.object({
  data: AppScreenshotSetSchema,
  included: z.array(AppScreenshotSchema).exactOptional(),
  links: DocumentLinksSchema,
})

export type AppScreenshotSetResponseSchema = z.infer<typeof AppScreenshotSetResponseSchema>

export const AppScreenshotSetsResponseSchema = z.object({
  data: z.array(AppScreenshotSetSchema),
  included: z.array(AppScreenshotSchema).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type AppScreenshotSetsResponseSchema = z.infer<typeof AppScreenshotSetsResponseSchema>

export const AppScreenshotUpdateRequestSchema = z.object({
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
})

export type AppScreenshotUpdateRequestSchema = z.infer<typeof AppScreenshotUpdateRequestSchema>

export const AppScreenshotsResponseSchema = z.object({
  data: z.array(AppScreenshotSchema),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type AppScreenshotsResponseSchema = z.infer<typeof AppScreenshotsResponseSchema>

export const AppStoreReviewAttachmentSchema = z.object({
  attributes: z
    .object({
      assetDeliveryState: AppMediaAssetStateSchema.exactOptional(),
      fileName: z.string().exactOptional(),
      fileSize: z.int().exactOptional(),
      sourceFileChecksum: z.string().exactOptional(),
      uploadOperations: z.array(UploadOperationSchema).exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      appStoreReviewDetail: z
        .object({
          data: z
            .object({ id: z.string(), type: z.literal('appStoreReviewDetails') })
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('appStoreReviewAttachments'),
})

export type AppStoreReviewAttachmentSchema = z.infer<typeof AppStoreReviewAttachmentSchema>

export const AppStoreReviewAttachmentCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({ fileName: z.string(), fileSize: z.int() }),
    relationships: z.object({
      appStoreReviewDetail: z.object({
        data: z.object({ id: z.string(), type: z.literal('appStoreReviewDetails') }),
      }),
    }),
    type: z.literal('appStoreReviewAttachments'),
  }),
})

export type AppStoreReviewAttachmentCreateRequestSchema = z.infer<
  typeof AppStoreReviewAttachmentCreateRequestSchema
>

export const AppStoreReviewAttachmentResponseSchema = z.object({
  data: AppStoreReviewAttachmentSchema,
  links: DocumentLinksSchema,
})

export type AppStoreReviewAttachmentResponseSchema = z.infer<
  typeof AppStoreReviewAttachmentResponseSchema
>

export const AppStoreReviewAttachmentUpdateRequestSchema = z.object({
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
})

export type AppStoreReviewAttachmentUpdateRequestSchema = z.infer<
  typeof AppStoreReviewAttachmentUpdateRequestSchema
>

export const AppStoreReviewAttachmentsResponseSchema = z.object({
  data: z.array(AppStoreReviewAttachmentSchema),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type AppStoreReviewAttachmentsResponseSchema = z.infer<
  typeof AppStoreReviewAttachmentsResponseSchema
>

export const AppStoreReviewDetailSchema = z.object({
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
  links: ResourceLinksSchema,
  relationships: z
    .object({
      appStoreReviewAttachments: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('appStoreReviewAttachments') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      appStoreVersion: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appStoreVersions') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('appStoreReviewDetails'),
})

export type AppStoreReviewDetailSchema = z.infer<typeof AppStoreReviewDetailSchema>

export const AppStoreReviewDetailCreateRequestSchema = z.object({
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
    relationships: z.object({
      appStoreVersion: z.object({
        data: z.object({ id: z.string(), type: z.literal('appStoreVersions') }),
      }),
    }),
    type: z.literal('appStoreReviewDetails'),
  }),
})

export type AppStoreReviewDetailCreateRequestSchema = z.infer<
  typeof AppStoreReviewDetailCreateRequestSchema
>

export const AppStoreReviewDetailResponseSchema = z.object({
  data: AppStoreReviewDetailSchema,
  included: z.array(AppStoreReviewAttachmentSchema).exactOptional(),
  links: DocumentLinksSchema,
})

export type AppStoreReviewDetailResponseSchema = z.infer<typeof AppStoreReviewDetailResponseSchema>

export const AppStoreReviewDetailUpdateRequestSchema = z.object({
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
})

export type AppStoreReviewDetailUpdateRequestSchema = z.infer<
  typeof AppStoreReviewDetailUpdateRequestSchema
>

export const AppStoreVersionBuildLinkageRequestSchema = z.object({
  data: z.object({ id: z.string(), type: z.literal('builds') }),
})

export type AppStoreVersionBuildLinkageRequestSchema = z.infer<
  typeof AppStoreVersionBuildLinkageRequestSchema
>

export const AppStoreVersionBuildLinkageResponseSchema = z.object({
  data: z.object({ id: z.string(), type: z.literal('builds') }),
  links: DocumentLinksSchema,
})

export type AppStoreVersionBuildLinkageResponseSchema = z.infer<
  typeof AppStoreVersionBuildLinkageResponseSchema
>

export const AppStoreVersionCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({
      copyright: z.string().exactOptional(),
      earliestReleaseDate: z.iso.datetime({ offset: true }).exactOptional(),
      platform: PlatformSchema,
      releaseType: z.enum(['MANUAL', 'AFTER_APPROVAL', 'SCHEDULED']).exactOptional(),
      usesIdfa: z.boolean().exactOptional(),
      versionString: z.string(),
    }),
    relationships: z.object({
      app: z.object({ data: z.object({ id: z.string(), type: z.literal('apps') }) }),
      build: z
        .object({ data: z.object({ id: z.string(), type: z.literal('builds') }).exactOptional() })
        .exactOptional(),
    }),
    type: z.literal('appStoreVersions'),
  }),
})

export type AppStoreVersionCreateRequestSchema = z.infer<typeof AppStoreVersionCreateRequestSchema>

export const AppStoreVersionLocalizationSchema = z.object({
  attributes: z
    .object({
      description: z.string().exactOptional(),
      keywords: z.string().exactOptional(),
      locale: z.string().exactOptional(),
      marketingUrl: z.url().exactOptional(),
      promotionalText: z.string().exactOptional(),
      supportUrl: z.url().exactOptional(),
      whatsNew: z.string().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      appPreviewSets: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('appPreviewSets') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      appScreenshotSets: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('appScreenshotSets') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      appStoreVersion: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appStoreVersions') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('appStoreVersionLocalizations'),
})

export type AppStoreVersionLocalizationSchema = z.infer<typeof AppStoreVersionLocalizationSchema>

export const AppStoreVersionLocalizationCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({
      description: z.string().exactOptional(),
      keywords: z.string().exactOptional(),
      locale: z.string(),
      marketingUrl: z.url().exactOptional(),
      promotionalText: z.string().exactOptional(),
      supportUrl: z.url().exactOptional(),
      whatsNew: z.string().exactOptional(),
    }),
    relationships: z.object({
      appStoreVersion: z.object({
        data: z.object({ id: z.string(), type: z.literal('appStoreVersions') }),
      }),
    }),
    type: z.literal('appStoreVersionLocalizations'),
  }),
})

export type AppStoreVersionLocalizationCreateRequestSchema = z.infer<
  typeof AppStoreVersionLocalizationCreateRequestSchema
>

export const AppStoreVersionLocalizationResponseSchema = z.object({
  data: AppStoreVersionLocalizationSchema,
  included: z.array(z.xor([AppScreenshotSetSchema, AppPreviewSetSchema])).exactOptional(),
  links: DocumentLinksSchema,
})

export type AppStoreVersionLocalizationResponseSchema = z.infer<
  typeof AppStoreVersionLocalizationResponseSchema
>

export const AppStoreVersionLocalizationUpdateRequestSchema = z.object({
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
})

export type AppStoreVersionLocalizationUpdateRequestSchema = z.infer<
  typeof AppStoreVersionLocalizationUpdateRequestSchema
>

export const AppStoreVersionLocalizationsResponseSchema = z.object({
  data: z.array(AppStoreVersionLocalizationSchema),
  included: z.array(z.xor([AppScreenshotSetSchema, AppPreviewSetSchema])).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type AppStoreVersionLocalizationsResponseSchema = z.infer<
  typeof AppStoreVersionLocalizationsResponseSchema
>

export const PhasedReleaseStateSchema = z.enum(['INACTIVE', 'ACTIVE', 'PAUSED', 'COMPLETE'])

export type PhasedReleaseStateSchema = z.infer<typeof PhasedReleaseStateSchema>

export const AppStoreVersionPhasedReleaseSchema = z.object({
  attributes: z
    .object({
      currentDayNumber: z.int().exactOptional(),
      phasedReleaseState: PhasedReleaseStateSchema.exactOptional(),
      startDate: z.iso.datetime({ offset: true }).exactOptional(),
      totalPauseDuration: z.int().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  type: z.literal('appStoreVersionPhasedReleases'),
})

export type AppStoreVersionPhasedReleaseSchema = z.infer<typeof AppStoreVersionPhasedReleaseSchema>

export const AppStoreVersionPhasedReleaseCreateRequestSchema = z.object({
  data: z.object({
    attributes: z
      .object({ phasedReleaseState: PhasedReleaseStateSchema.exactOptional() })
      .exactOptional(),
    relationships: z.object({
      appStoreVersion: z.object({
        data: z.object({ id: z.string(), type: z.literal('appStoreVersions') }),
      }),
    }),
    type: z.literal('appStoreVersionPhasedReleases'),
  }),
})

export type AppStoreVersionPhasedReleaseCreateRequestSchema = z.infer<
  typeof AppStoreVersionPhasedReleaseCreateRequestSchema
>

export const AppStoreVersionPhasedReleaseResponseSchema = z.object({
  data: AppStoreVersionPhasedReleaseSchema,
  links: DocumentLinksSchema,
})

export type AppStoreVersionPhasedReleaseResponseSchema = z.infer<
  typeof AppStoreVersionPhasedReleaseResponseSchema
>

export const AppStoreVersionPhasedReleaseUpdateRequestSchema = z.object({
  data: z.object({
    attributes: z
      .object({ phasedReleaseState: PhasedReleaseStateSchema.exactOptional() })
      .exactOptional(),
    id: z.string(),
    type: z.literal('appStoreVersionPhasedReleases'),
  }),
})

export type AppStoreVersionPhasedReleaseUpdateRequestSchema = z.infer<
  typeof AppStoreVersionPhasedReleaseUpdateRequestSchema
>

export const RoutingAppCoverageSchema = z.object({
  attributes: z
    .object({
      assetDeliveryState: AppMediaAssetStateSchema.exactOptional(),
      fileName: z.string().exactOptional(),
      fileSize: z.int().exactOptional(),
      sourceFileChecksum: z.string().exactOptional(),
      uploadOperations: z.array(UploadOperationSchema).exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      appStoreVersion: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appStoreVersions') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('routingAppCoverages'),
})

export type RoutingAppCoverageSchema = z.infer<typeof RoutingAppCoverageSchema>

export const AppStoreVersionSubmissionSchema = z.object({
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      appStoreVersion: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appStoreVersions') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('appStoreVersionSubmissions'),
})

export type AppStoreVersionSubmissionSchema = z.infer<typeof AppStoreVersionSubmissionSchema>

export const IdfaDeclarationSchema = z.object({
  attributes: z
    .object({
      attributesActionWithPreviousAd: z.boolean().exactOptional(),
      attributesAppInstallationToPreviousAd: z.boolean().exactOptional(),
      honorsLimitedAdTracking: z.boolean().exactOptional(),
      servesAds: z.boolean().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      appStoreVersion: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appStoreVersions') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('idfaDeclarations'),
})

export type IdfaDeclarationSchema = z.infer<typeof IdfaDeclarationSchema>

export const AppStoreVersionResponseSchema = z.object({
  data: AppStoreVersionSchema,
  included: z
    .array(
      z.xor([
        AgeRatingDeclarationSchema,
        AppStoreVersionLocalizationSchema,
        BuildSchema,
        AppStoreVersionPhasedReleaseSchema,
        RoutingAppCoverageSchema,
        AppStoreReviewDetailSchema,
        AppStoreVersionSubmissionSchema,
        IdfaDeclarationSchema,
      ]),
    )
    .exactOptional(),
  links: DocumentLinksSchema,
})

export type AppStoreVersionResponseSchema = z.infer<typeof AppStoreVersionResponseSchema>

export const AppStoreVersionSubmissionCreateRequestSchema = z.object({
  data: z.object({
    relationships: z.object({
      appStoreVersion: z.object({
        data: z.object({ id: z.string(), type: z.literal('appStoreVersions') }),
      }),
    }),
    type: z.literal('appStoreVersionSubmissions'),
  }),
})

export type AppStoreVersionSubmissionCreateRequestSchema = z.infer<
  typeof AppStoreVersionSubmissionCreateRequestSchema
>

export const AppStoreVersionSubmissionResponseSchema = z.object({
  data: AppStoreVersionSubmissionSchema,
  links: DocumentLinksSchema,
})

export type AppStoreVersionSubmissionResponseSchema = z.infer<
  typeof AppStoreVersionSubmissionResponseSchema
>

export const AppStoreVersionUpdateRequestSchema = z.object({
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
          .object({ data: z.object({ id: z.string(), type: z.literal('builds') }).exactOptional() })
          .exactOptional(),
      })
      .exactOptional(),
    type: z.literal('appStoreVersions'),
  }),
})

export type AppStoreVersionUpdateRequestSchema = z.infer<typeof AppStoreVersionUpdateRequestSchema>

export const AppStoreVersionsResponseSchema = z.object({
  data: z.array(AppStoreVersionSchema),
  included: z
    .array(
      z.xor([
        AgeRatingDeclarationSchema,
        AppStoreVersionLocalizationSchema,
        BuildSchema,
        AppStoreVersionPhasedReleaseSchema,
        RoutingAppCoverageSchema,
        AppStoreReviewDetailSchema,
        AppStoreVersionSubmissionSchema,
        IdfaDeclarationSchema,
      ]),
    )
    .exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type AppStoreVersionsResponseSchema = z.infer<typeof AppStoreVersionsResponseSchema>

export const AppUpdateRequestSchema = z.object({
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
})

export type AppUpdateRequestSchema = z.infer<typeof AppUpdateRequestSchema>

export const AppsResponseSchema = z.object({
  data: z.array(AppSchema),
  included: z
    .array(
      z.xor([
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
    )
    .exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type AppsResponseSchema = z.infer<typeof AppsResponseSchema>

export const BetaAppLocalizationCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({
      description: z.string().exactOptional(),
      feedbackEmail: z.string().exactOptional(),
      locale: z.string(),
      marketingUrl: z.string().exactOptional(),
      privacyPolicyUrl: z.string().exactOptional(),
      tvOsPrivacyPolicy: z.string().exactOptional(),
    }),
    relationships: z.object({
      app: z.object({ data: z.object({ id: z.string(), type: z.literal('apps') }) }),
    }),
    type: z.literal('betaAppLocalizations'),
  }),
})

export type BetaAppLocalizationCreateRequestSchema = z.infer<
  typeof BetaAppLocalizationCreateRequestSchema
>

export const BetaAppLocalizationResponseSchema = z.object({
  data: BetaAppLocalizationSchema,
  included: z.array(AppSchema).exactOptional(),
  links: DocumentLinksSchema,
})

export type BetaAppLocalizationResponseSchema = z.infer<typeof BetaAppLocalizationResponseSchema>

export const BetaAppLocalizationUpdateRequestSchema = z.object({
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
})

export type BetaAppLocalizationUpdateRequestSchema = z.infer<
  typeof BetaAppLocalizationUpdateRequestSchema
>

export const BetaAppLocalizationsResponseSchema = z.object({
  data: z.array(BetaAppLocalizationSchema),
  included: z.array(AppSchema).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type BetaAppLocalizationsResponseSchema = z.infer<typeof BetaAppLocalizationsResponseSchema>

export const BetaAppReviewDetailResponseSchema = z.object({
  data: BetaAppReviewDetailSchema,
  included: z.array(AppSchema).exactOptional(),
  links: DocumentLinksSchema,
})

export type BetaAppReviewDetailResponseSchema = z.infer<typeof BetaAppReviewDetailResponseSchema>

export const BetaAppReviewDetailUpdateRequestSchema = z.object({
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
})

export type BetaAppReviewDetailUpdateRequestSchema = z.infer<
  typeof BetaAppReviewDetailUpdateRequestSchema
>

export const BetaAppReviewDetailsResponseSchema = z.object({
  data: z.array(BetaAppReviewDetailSchema),
  included: z.array(AppSchema).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type BetaAppReviewDetailsResponseSchema = z.infer<typeof BetaAppReviewDetailsResponseSchema>

export const BetaReviewStateSchema = z.enum([
  'WAITING_FOR_REVIEW',
  'IN_REVIEW',
  'REJECTED',
  'APPROVED',
])

export type BetaReviewStateSchema = z.infer<typeof BetaReviewStateSchema>

export const BetaAppReviewSubmissionSchema = z.object({
  attributes: z.object({ betaReviewState: BetaReviewStateSchema.exactOptional() }).exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      build: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('builds') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('betaAppReviewSubmissions'),
})

export type BetaAppReviewSubmissionSchema = z.infer<typeof BetaAppReviewSubmissionSchema>

export const BetaAppReviewSubmissionCreateRequestSchema = z.object({
  data: z.object({
    relationships: z.object({
      build: z.object({ data: z.object({ id: z.string(), type: z.literal('builds') }) }),
    }),
    type: z.literal('betaAppReviewSubmissions'),
  }),
})

export type BetaAppReviewSubmissionCreateRequestSchema = z.infer<
  typeof BetaAppReviewSubmissionCreateRequestSchema
>

export const BetaAppReviewSubmissionResponseSchema = z.object({
  data: BetaAppReviewSubmissionSchema,
  included: z.array(BuildSchema).exactOptional(),
  links: DocumentLinksSchema,
})

export type BetaAppReviewSubmissionResponseSchema = z.infer<
  typeof BetaAppReviewSubmissionResponseSchema
>

export const BetaAppReviewSubmissionsResponseSchema = z.object({
  data: z.array(BetaAppReviewSubmissionSchema),
  included: z.array(BuildSchema).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type BetaAppReviewSubmissionsResponseSchema = z.infer<
  typeof BetaAppReviewSubmissionsResponseSchema
>

export const BetaBuildLocalizationSchema = z.object({
  attributes: z
    .object({ locale: z.string().exactOptional(), whatsNew: z.string().exactOptional() })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      build: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('builds') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('betaBuildLocalizations'),
})

export type BetaBuildLocalizationSchema = z.infer<typeof BetaBuildLocalizationSchema>

export const BetaBuildLocalizationCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({ locale: z.string(), whatsNew: z.string().exactOptional() }),
    relationships: z.object({
      build: z.object({ data: z.object({ id: z.string(), type: z.literal('builds') }) }),
    }),
    type: z.literal('betaBuildLocalizations'),
  }),
})

export type BetaBuildLocalizationCreateRequestSchema = z.infer<
  typeof BetaBuildLocalizationCreateRequestSchema
>

export const BetaBuildLocalizationResponseSchema = z.object({
  data: BetaBuildLocalizationSchema,
  included: z.array(BuildSchema).exactOptional(),
  links: DocumentLinksSchema,
})

export type BetaBuildLocalizationResponseSchema = z.infer<
  typeof BetaBuildLocalizationResponseSchema
>

export const BetaBuildLocalizationUpdateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({ whatsNew: z.string().exactOptional() }).exactOptional(),
    id: z.string(),
    type: z.literal('betaBuildLocalizations'),
  }),
})

export type BetaBuildLocalizationUpdateRequestSchema = z.infer<
  typeof BetaBuildLocalizationUpdateRequestSchema
>

export const BetaBuildLocalizationsResponseSchema = z.object({
  data: z.array(BetaBuildLocalizationSchema),
  included: z.array(BuildSchema).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type BetaBuildLocalizationsResponseSchema = z.infer<
  typeof BetaBuildLocalizationsResponseSchema
>

export const BetaGroupBetaTestersLinkagesRequestSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('betaTesters') })),
})

export type BetaGroupBetaTestersLinkagesRequestSchema = z.infer<
  typeof BetaGroupBetaTestersLinkagesRequestSchema
>

export const BetaGroupBetaTestersLinkagesResponseSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('betaTesters') })),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type BetaGroupBetaTestersLinkagesResponseSchema = z.infer<
  typeof BetaGroupBetaTestersLinkagesResponseSchema
>

export const BetaGroupBuildsLinkagesRequestSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('builds') })),
})

export type BetaGroupBuildsLinkagesRequestSchema = z.infer<
  typeof BetaGroupBuildsLinkagesRequestSchema
>

export const BetaGroupBuildsLinkagesResponseSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('builds') })),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type BetaGroupBuildsLinkagesResponseSchema = z.infer<
  typeof BetaGroupBuildsLinkagesResponseSchema
>

export const BetaGroupCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({
      feedbackEnabled: z.boolean().exactOptional(),
      name: z.string(),
      publicLinkEnabled: z.boolean().exactOptional(),
      publicLinkLimit: z.int().exactOptional(),
      publicLinkLimitEnabled: z.boolean().exactOptional(),
    }),
    relationships: z.object({
      app: z.object({ data: z.object({ id: z.string(), type: z.literal('apps') }) }),
      betaTesters: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('betaTesters') }))
            .exactOptional(),
        })
        .exactOptional(),
      builds: z
        .object({
          data: z.array(z.object({ id: z.string(), type: z.literal('builds') })).exactOptional(),
        })
        .exactOptional(),
    }),
    type: z.literal('betaGroups'),
  }),
})

export type BetaGroupCreateRequestSchema = z.infer<typeof BetaGroupCreateRequestSchema>

export const BetaInviteTypeSchema = z.enum(['EMAIL', 'PUBLIC_LINK'])

export type BetaInviteTypeSchema = z.infer<typeof BetaInviteTypeSchema>

export const BetaTesterSchema = z.object({
  attributes: z
    .object({
      email: z.email().exactOptional(),
      firstName: z.string().exactOptional(),
      inviteType: BetaInviteTypeSchema.exactOptional(),
      lastName: z.string().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      apps: z
        .object({
          data: z.array(z.object({ id: z.string(), type: z.literal('apps') })).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      betaGroups: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('betaGroups') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      builds: z
        .object({
          data: z.array(z.object({ id: z.string(), type: z.literal('builds') })).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('betaTesters'),
})

export type BetaTesterSchema = z.infer<typeof BetaTesterSchema>

export const BetaGroupResponseSchema = z.object({
  data: BetaGroupSchema,
  included: z.array(z.xor([AppSchema, BuildSchema, BetaTesterSchema])).exactOptional(),
  links: DocumentLinksSchema,
})

export type BetaGroupResponseSchema = z.infer<typeof BetaGroupResponseSchema>

export const BetaGroupUpdateRequestSchema = z.object({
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
})

export type BetaGroupUpdateRequestSchema = z.infer<typeof BetaGroupUpdateRequestSchema>

export const BetaGroupsResponseSchema = z.object({
  data: z.array(BetaGroupSchema),
  included: z.array(z.xor([AppSchema, BuildSchema, BetaTesterSchema])).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type BetaGroupsResponseSchema = z.infer<typeof BetaGroupsResponseSchema>

export const BetaLicenseAgreementResponseSchema = z.object({
  data: BetaLicenseAgreementSchema,
  included: z.array(AppSchema).exactOptional(),
  links: DocumentLinksSchema,
})

export type BetaLicenseAgreementResponseSchema = z.infer<typeof BetaLicenseAgreementResponseSchema>

export const BetaLicenseAgreementUpdateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({ agreementText: z.string().exactOptional() }).exactOptional(),
    id: z.string(),
    type: z.literal('betaLicenseAgreements'),
  }),
})

export type BetaLicenseAgreementUpdateRequestSchema = z.infer<
  typeof BetaLicenseAgreementUpdateRequestSchema
>

export const BetaLicenseAgreementsResponseSchema = z.object({
  data: z.array(BetaLicenseAgreementSchema),
  included: z.array(AppSchema).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type BetaLicenseAgreementsResponseSchema = z.infer<
  typeof BetaLicenseAgreementsResponseSchema
>

export const BetaTesterAppsLinkagesRequestSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('apps') })),
})

export type BetaTesterAppsLinkagesRequestSchema = z.infer<
  typeof BetaTesterAppsLinkagesRequestSchema
>

export const BetaTesterAppsLinkagesResponseSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('apps') })),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type BetaTesterAppsLinkagesResponseSchema = z.infer<
  typeof BetaTesterAppsLinkagesResponseSchema
>

export const BetaTesterBetaGroupsLinkagesRequestSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('betaGroups') })),
})

export type BetaTesterBetaGroupsLinkagesRequestSchema = z.infer<
  typeof BetaTesterBetaGroupsLinkagesRequestSchema
>

export const BetaTesterBetaGroupsLinkagesResponseSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('betaGroups') })),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type BetaTesterBetaGroupsLinkagesResponseSchema = z.infer<
  typeof BetaTesterBetaGroupsLinkagesResponseSchema
>

export const BetaTesterBuildsLinkagesRequestSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('builds') })),
})

export type BetaTesterBuildsLinkagesRequestSchema = z.infer<
  typeof BetaTesterBuildsLinkagesRequestSchema
>

export const BetaTesterBuildsLinkagesResponseSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('builds') })),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type BetaTesterBuildsLinkagesResponseSchema = z.infer<
  typeof BetaTesterBuildsLinkagesResponseSchema
>

export const BetaTesterCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({
      email: z.email(),
      firstName: z.string().exactOptional(),
      lastName: z.string().exactOptional(),
    }),
    relationships: z
      .object({
        betaGroups: z
          .object({
            data: z
              .array(z.object({ id: z.string(), type: z.literal('betaGroups') }))
              .exactOptional(),
          })
          .exactOptional(),
        builds: z
          .object({
            data: z.array(z.object({ id: z.string(), type: z.literal('builds') })).exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    type: z.literal('betaTesters'),
  }),
})

export type BetaTesterCreateRequestSchema = z.infer<typeof BetaTesterCreateRequestSchema>

export const BetaTesterInvitationSchema = z.object({
  id: z.string(),
  links: ResourceLinksSchema,
  type: z.literal('betaTesterInvitations'),
})

export type BetaTesterInvitationSchema = z.infer<typeof BetaTesterInvitationSchema>

export const BetaTesterInvitationCreateRequestSchema = z.object({
  data: z.object({
    relationships: z.object({
      app: z.object({ data: z.object({ id: z.string(), type: z.literal('apps') }) }),
      betaTester: z.object({ data: z.object({ id: z.string(), type: z.literal('betaTesters') }) }),
    }),
    type: z.literal('betaTesterInvitations'),
  }),
})

export type BetaTesterInvitationCreateRequestSchema = z.infer<
  typeof BetaTesterInvitationCreateRequestSchema
>

export const BetaTesterInvitationResponseSchema = z.object({
  data: BetaTesterInvitationSchema,
  links: DocumentLinksSchema,
})

export type BetaTesterInvitationResponseSchema = z.infer<typeof BetaTesterInvitationResponseSchema>

export const BetaTesterResponseSchema = z.object({
  data: BetaTesterSchema,
  included: z.array(z.xor([AppSchema, BetaGroupSchema, BuildSchema])).exactOptional(),
  links: DocumentLinksSchema,
})

export type BetaTesterResponseSchema = z.infer<typeof BetaTesterResponseSchema>

export const BetaTestersResponseSchema = z.object({
  data: z.array(BetaTesterSchema),
  included: z.array(z.xor([AppSchema, BetaGroupSchema, BuildSchema])).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type BetaTestersResponseSchema = z.infer<typeof BetaTestersResponseSchema>

export const BuildAppEncryptionDeclarationLinkageRequestSchema = z.object({
  data: z.object({ id: z.string(), type: z.literal('appEncryptionDeclarations') }),
})

export type BuildAppEncryptionDeclarationLinkageRequestSchema = z.infer<
  typeof BuildAppEncryptionDeclarationLinkageRequestSchema
>

export const BuildAppEncryptionDeclarationLinkageResponseSchema = z.object({
  data: z.object({ id: z.string(), type: z.literal('appEncryptionDeclarations') }),
  links: DocumentLinksSchema,
})

export type BuildAppEncryptionDeclarationLinkageResponseSchema = z.infer<
  typeof BuildAppEncryptionDeclarationLinkageResponseSchema
>

export const ExternalBetaStateSchema = z.enum([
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

export type ExternalBetaStateSchema = z.infer<typeof ExternalBetaStateSchema>

export const InternalBetaStateSchema = z.enum([
  'PROCESSING',
  'PROCESSING_EXCEPTION',
  'MISSING_EXPORT_COMPLIANCE',
  'READY_FOR_BETA_TESTING',
  'IN_BETA_TESTING',
  'EXPIRED',
  'IN_EXPORT_COMPLIANCE_REVIEW',
])

export type InternalBetaStateSchema = z.infer<typeof InternalBetaStateSchema>

export const BuildBetaDetailSchema = z.object({
  attributes: z
    .object({
      autoNotifyEnabled: z.boolean().exactOptional(),
      externalBuildState: ExternalBetaStateSchema.exactOptional(),
      internalBuildState: InternalBetaStateSchema.exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      build: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('builds') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('buildBetaDetails'),
})

export type BuildBetaDetailSchema = z.infer<typeof BuildBetaDetailSchema>

export const BuildBetaDetailResponseSchema = z.object({
  data: BuildBetaDetailSchema,
  included: z.array(BuildSchema).exactOptional(),
  links: DocumentLinksSchema,
})

export type BuildBetaDetailResponseSchema = z.infer<typeof BuildBetaDetailResponseSchema>

export const BuildBetaDetailUpdateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({ autoNotifyEnabled: z.boolean().exactOptional() }).exactOptional(),
    id: z.string(),
    type: z.literal('buildBetaDetails'),
  }),
})

export type BuildBetaDetailUpdateRequestSchema = z.infer<typeof BuildBetaDetailUpdateRequestSchema>

export const BuildBetaDetailsResponseSchema = z.object({
  data: z.array(BuildBetaDetailSchema),
  included: z.array(BuildSchema).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type BuildBetaDetailsResponseSchema = z.infer<typeof BuildBetaDetailsResponseSchema>

export const BuildBetaGroupsLinkagesRequestSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('betaGroups') })),
})

export type BuildBetaGroupsLinkagesRequestSchema = z.infer<
  typeof BuildBetaGroupsLinkagesRequestSchema
>

export const BuildBetaNotificationSchema = z.object({
  id: z.string(),
  links: ResourceLinksSchema,
  type: z.literal('buildBetaNotifications'),
})

export type BuildBetaNotificationSchema = z.infer<typeof BuildBetaNotificationSchema>

export const BuildBetaNotificationCreateRequestSchema = z.object({
  data: z.object({
    relationships: z.object({
      build: z.object({ data: z.object({ id: z.string(), type: z.literal('builds') }) }),
    }),
    type: z.literal('buildBetaNotifications'),
  }),
})

export type BuildBetaNotificationCreateRequestSchema = z.infer<
  typeof BuildBetaNotificationCreateRequestSchema
>

export const BuildBetaNotificationResponseSchema = z.object({
  data: BuildBetaNotificationSchema,
  links: DocumentLinksSchema,
})

export type BuildBetaNotificationResponseSchema = z.infer<
  typeof BuildBetaNotificationResponseSchema
>

export const IconAssetTypeSchema = z.enum([
  'APP_STORE',
  'MESSAGES_APP_STORE',
  'WATCH_APP_STORE',
  'TV_OS_HOME_SCREEN',
  'TV_OS_TOP_SHELF',
])

export type IconAssetTypeSchema = z.infer<typeof IconAssetTypeSchema>

export const BuildIconSchema = z.object({
  attributes: z
    .object({
      iconAsset: ImageAssetSchema.exactOptional(),
      iconType: IconAssetTypeSchema.exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  type: z.literal('buildIcons'),
})

export type BuildIconSchema = z.infer<typeof BuildIconSchema>

export const BuildIconsResponseSchema = z.object({
  data: z.array(BuildIconSchema),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type BuildIconsResponseSchema = z.infer<typeof BuildIconsResponseSchema>

export const BuildIndividualTestersLinkagesRequestSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('betaTesters') })),
})

export type BuildIndividualTestersLinkagesRequestSchema = z.infer<
  typeof BuildIndividualTestersLinkagesRequestSchema
>

export const BuildIndividualTestersLinkagesResponseSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('betaTesters') })),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type BuildIndividualTestersLinkagesResponseSchema = z.infer<
  typeof BuildIndividualTestersLinkagesResponseSchema
>

export const DiagnosticSignatureSchema = z.object({
  attributes: z
    .object({
      diagnosticType: z.literal('DISK_WRITES').exactOptional(),
      signature: z.string().exactOptional(),
      weight: z.number().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  type: z.literal('diagnosticSignatures'),
})

export type DiagnosticSignatureSchema = z.infer<typeof DiagnosticSignatureSchema>

export const BuildResponseSchema = z.object({
  data: BuildSchema,
  included: z
    .array(
      z.xor([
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
    )
    .exactOptional(),
  links: DocumentLinksSchema,
})

export type BuildResponseSchema = z.infer<typeof BuildResponseSchema>

export const BuildUpdateRequestSchema = z.object({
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
})

export type BuildUpdateRequestSchema = z.infer<typeof BuildUpdateRequestSchema>

export const BuildsResponseSchema = z.object({
  data: z.array(BuildSchema),
  included: z
    .array(
      z.xor([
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
    )
    .exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type BuildsResponseSchema = z.infer<typeof BuildsResponseSchema>

export const BundleIdPlatformSchema = z.enum(['IOS', 'MAC_OS'])

export type BundleIdPlatformSchema = z.infer<typeof BundleIdPlatformSchema>

export const BundleIdSchema = z.object({
  attributes: z
    .object({
      identifier: z.string().exactOptional(),
      name: z.string().exactOptional(),
      platform: BundleIdPlatformSchema.exactOptional(),
      seedId: z.string().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      app: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('apps') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      bundleIdCapabilities: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('bundleIdCapabilities') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      profiles: z
        .object({
          data: z.array(z.object({ id: z.string(), type: z.literal('profiles') })).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('bundleIds'),
})

export type BundleIdSchema = z.infer<typeof BundleIdSchema>

export const CapabilityTypeSchema = z.enum([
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

export type CapabilityTypeSchema = z.infer<typeof CapabilityTypeSchema>

export const CapabilityOptionSchema = z.object({
  description: z.string().exactOptional(),
  enabled: z.boolean().exactOptional(),
  enabledByDefault: z.boolean().exactOptional(),
  key: z
    .enum([
      'XCODE_5',
      'XCODE_6',
      'COMPLETE_PROTECTION',
      'PROTECTED_UNLESS_OPEN',
      'PROTECTED_UNTIL_FIRST_USER_AUTH',
      'PRIMARY_APP_CONSENT',
    ])
    .exactOptional(),
  name: z.string().exactOptional(),
  supportsWildcard: z.boolean().exactOptional(),
})

export type CapabilityOptionSchema = z.infer<typeof CapabilityOptionSchema>

export const CapabilitySettingSchema = z.object({
  allowedInstances: z.enum(['ENTRY', 'SINGLE', 'MULTIPLE']).exactOptional(),
  description: z.string().exactOptional(),
  enabledByDefault: z.boolean().exactOptional(),
  key: z
    .enum(['ICLOUD_VERSION', 'DATA_PROTECTION_PERMISSION_LEVEL', 'APPLE_ID_AUTH_APP_CONSENT'])
    .exactOptional(),
  minInstances: z.int().exactOptional(),
  name: z.string().exactOptional(),
  options: z.array(CapabilityOptionSchema).exactOptional(),
  visible: z.boolean().exactOptional(),
})

export type CapabilitySettingSchema = z.infer<typeof CapabilitySettingSchema>

export const BundleIdCapabilitySchema = z.object({
  attributes: z
    .object({
      capabilityType: CapabilityTypeSchema.exactOptional(),
      settings: z.array(CapabilitySettingSchema).exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  type: z.literal('bundleIdCapabilities'),
})

export type BundleIdCapabilitySchema = z.infer<typeof BundleIdCapabilitySchema>

export const BundleIdCapabilitiesResponseSchema = z.object({
  data: z.array(BundleIdCapabilitySchema),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type BundleIdCapabilitiesResponseSchema = z.infer<typeof BundleIdCapabilitiesResponseSchema>

export const BundleIdCapabilityCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({
      capabilityType: CapabilityTypeSchema,
      settings: z.array(CapabilitySettingSchema).exactOptional(),
    }),
    relationships: z.object({
      bundleId: z.object({ data: z.object({ id: z.string(), type: z.literal('bundleIds') }) }),
    }),
    type: z.literal('bundleIdCapabilities'),
  }),
})

export type BundleIdCapabilityCreateRequestSchema = z.infer<
  typeof BundleIdCapabilityCreateRequestSchema
>

export const BundleIdCapabilityResponseSchema = z.object({
  data: BundleIdCapabilitySchema,
  links: DocumentLinksSchema,
})

export type BundleIdCapabilityResponseSchema = z.infer<typeof BundleIdCapabilityResponseSchema>

export const BundleIdCapabilityUpdateRequestSchema = z.object({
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
})

export type BundleIdCapabilityUpdateRequestSchema = z.infer<
  typeof BundleIdCapabilityUpdateRequestSchema
>

export const BundleIdCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({
      identifier: z.string(),
      name: z.string(),
      platform: BundleIdPlatformSchema,
      seedId: z.string().exactOptional(),
    }),
    type: z.literal('bundleIds'),
  }),
})

export type BundleIdCreateRequestSchema = z.infer<typeof BundleIdCreateRequestSchema>

export const ProfileSchema = z.object({
  attributes: z
    .object({
      createdDate: z.iso.datetime({ offset: true }).exactOptional(),
      expirationDate: z.iso.datetime({ offset: true }).exactOptional(),
      name: z.string().exactOptional(),
      platform: BundleIdPlatformSchema.exactOptional(),
      profileContent: z.string().exactOptional(),
      profileState: z.enum(['ACTIVE', 'INVALID']).exactOptional(),
      profileType: z
        .enum([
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
        ])
        .exactOptional(),
      uuid: z.string().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      bundleId: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('bundleIds') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      certificates: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('certificates') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      devices: z
        .object({
          data: z.array(z.object({ id: z.string(), type: z.literal('devices') })).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('profiles'),
})

export type ProfileSchema = z.infer<typeof ProfileSchema>

export const BundleIdResponseSchema = z.object({
  data: BundleIdSchema,
  included: z.array(z.xor([ProfileSchema, BundleIdCapabilitySchema, AppSchema])).exactOptional(),
  links: DocumentLinksSchema,
})

export type BundleIdResponseSchema = z.infer<typeof BundleIdResponseSchema>

export const BundleIdUpdateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({ name: z.string().exactOptional() }).exactOptional(),
    id: z.string(),
    type: z.literal('bundleIds'),
  }),
})

export type BundleIdUpdateRequestSchema = z.infer<typeof BundleIdUpdateRequestSchema>

export const BundleIdsResponseSchema = z.object({
  data: z.array(BundleIdSchema),
  included: z.array(z.xor([ProfileSchema, BundleIdCapabilitySchema, AppSchema])).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type BundleIdsResponseSchema = z.infer<typeof BundleIdsResponseSchema>

export const CertificateTypeSchema = z.enum([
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

export type CertificateTypeSchema = z.infer<typeof CertificateTypeSchema>

export const CertificateSchema = z.object({
  attributes: z
    .object({
      certificateContent: z.string().exactOptional(),
      certificateType: CertificateTypeSchema.exactOptional(),
      displayName: z.string().exactOptional(),
      expirationDate: z.iso.datetime({ offset: true }).exactOptional(),
      name: z.string().exactOptional(),
      platform: BundleIdPlatformSchema.exactOptional(),
      serialNumber: z.string().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  type: z.literal('certificates'),
})

export type CertificateSchema = z.infer<typeof CertificateSchema>

export const CertificateCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({ certificateType: CertificateTypeSchema, csrContent: z.string() }),
    type: z.literal('certificates'),
  }),
})

export type CertificateCreateRequestSchema = z.infer<typeof CertificateCreateRequestSchema>

export const CertificateResponseSchema = z.object({
  data: CertificateSchema,
  links: DocumentLinksSchema,
})

export type CertificateResponseSchema = z.infer<typeof CertificateResponseSchema>

export const CertificatesResponseSchema = z.object({
  data: z.array(CertificateSchema),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type CertificatesResponseSchema = z.infer<typeof CertificatesResponseSchema>

export const DeviceSchema = z.object({
  attributes: z
    .object({
      addedDate: z.iso.datetime({ offset: true }).exactOptional(),
      deviceClass: z
        .enum(['APPLE_WATCH', 'IPAD', 'IPHONE', 'IPOD', 'APPLE_TV', 'MAC'])
        .exactOptional(),
      model: z.string().exactOptional(),
      name: z.string().exactOptional(),
      platform: BundleIdPlatformSchema.exactOptional(),
      status: z.enum(['ENABLED', 'DISABLED']).exactOptional(),
      udid: z.string().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  type: z.literal('devices'),
})

export type DeviceSchema = z.infer<typeof DeviceSchema>

export const DeviceCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({ name: z.string(), platform: BundleIdPlatformSchema, udid: z.string() }),
    type: z.literal('devices'),
  }),
})

export type DeviceCreateRequestSchema = z.infer<typeof DeviceCreateRequestSchema>

export const DeviceResponseSchema = z.object({ data: DeviceSchema, links: DocumentLinksSchema })

export type DeviceResponseSchema = z.infer<typeof DeviceResponseSchema>

export const DeviceUpdateRequestSchema = z.object({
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
})

export type DeviceUpdateRequestSchema = z.infer<typeof DeviceUpdateRequestSchema>

export const DevicesResponseSchema = z.object({
  data: z.array(DeviceSchema),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type DevicesResponseSchema = z.infer<typeof DevicesResponseSchema>

export const DiagnosticLogSchema = z.object({
  id: z.string(),
  links: ResourceLinksSchema,
  type: z.literal('diagnosticLogs'),
})

export type DiagnosticLogSchema = z.infer<typeof DiagnosticLogSchema>

export const DiagnosticLogsResponseSchema = z.object({
  data: z.array(DiagnosticLogSchema),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type DiagnosticLogsResponseSchema = z.infer<typeof DiagnosticLogsResponseSchema>

export const DiagnosticSignaturesResponseSchema = z.object({
  data: z.array(DiagnosticSignatureSchema),
  included: z.array(DiagnosticLogSchema).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type DiagnosticSignaturesResponseSchema = z.infer<typeof DiagnosticSignaturesResponseSchema>

export const EndUserLicenseAgreementCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({ agreementText: z.string() }),
    relationships: z.object({
      app: z.object({ data: z.object({ id: z.string(), type: z.literal('apps') }) }),
      territories: z.object({
        data: z.array(z.object({ id: z.string(), type: z.literal('territories') })),
      }),
    }),
    type: z.literal('endUserLicenseAgreements'),
  }),
})

export type EndUserLicenseAgreementCreateRequestSchema = z.infer<
  typeof EndUserLicenseAgreementCreateRequestSchema
>

export const EndUserLicenseAgreementResponseSchema = z.object({
  data: EndUserLicenseAgreementSchema,
  included: z.array(TerritorySchema).exactOptional(),
  links: DocumentLinksSchema,
})

export type EndUserLicenseAgreementResponseSchema = z.infer<
  typeof EndUserLicenseAgreementResponseSchema
>

export const EndUserLicenseAgreementUpdateRequestSchema = z.object({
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
})

export type EndUserLicenseAgreementUpdateRequestSchema = z.infer<
  typeof EndUserLicenseAgreementUpdateRequestSchema
>

export const ErrorResponseSchema = z.object({
  errors: z
    .array(
      z.object({
        code: z.string(),
        detail: z.string(),
        id: z.string().exactOptional(),
        source: z
          .xor([
            z.object({ pointer: z.string().exactOptional() }),
            z.object({ parameter: z.string().exactOptional() }),
          ])
          .exactOptional(),
        status: z.string(),
        title: z.string(),
      }),
    )
    .exactOptional(),
})

export type ErrorResponseSchema = z.infer<typeof ErrorResponseSchema>

export const GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('gameCenterEnabledVersions') })),
})

export type GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema = z.infer<
  typeof GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema
>

export const GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('gameCenterEnabledVersions') })),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema = z.infer<
  typeof GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema
>

export const GameCenterEnabledVersionsResponseSchema = z.object({
  data: z.array(GameCenterEnabledVersionSchema),
  included: z.array(GameCenterEnabledVersionSchema).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type GameCenterEnabledVersionsResponseSchema = z.infer<
  typeof GameCenterEnabledVersionsResponseSchema
>

export const IdfaDeclarationCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({
      attributesActionWithPreviousAd: z.boolean(),
      attributesAppInstallationToPreviousAd: z.boolean(),
      honorsLimitedAdTracking: z.boolean(),
      servesAds: z.boolean(),
    }),
    relationships: z.object({
      appStoreVersion: z.object({
        data: z.object({ id: z.string(), type: z.literal('appStoreVersions') }),
      }),
    }),
    type: z.literal('idfaDeclarations'),
  }),
})

export type IdfaDeclarationCreateRequestSchema = z.infer<typeof IdfaDeclarationCreateRequestSchema>

export const IdfaDeclarationResponseSchema = z.object({
  data: IdfaDeclarationSchema,
  links: DocumentLinksSchema,
})

export type IdfaDeclarationResponseSchema = z.infer<typeof IdfaDeclarationResponseSchema>

export const IdfaDeclarationUpdateRequestSchema = z.object({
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
})

export type IdfaDeclarationUpdateRequestSchema = z.infer<typeof IdfaDeclarationUpdateRequestSchema>

export const InAppPurchaseResponseSchema = z.object({
  data: InAppPurchaseSchema,
  links: DocumentLinksSchema,
})

export type InAppPurchaseResponseSchema = z.infer<typeof InAppPurchaseResponseSchema>

export const InAppPurchasesResponseSchema = z.object({
  data: z.array(InAppPurchaseSchema),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type InAppPurchasesResponseSchema = z.infer<typeof InAppPurchasesResponseSchema>

export const PerfPowerMetricsResponseSchema = z.object({
  data: z.array(PerfPowerMetricSchema),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type PerfPowerMetricsResponseSchema = z.infer<typeof PerfPowerMetricsResponseSchema>

export const PreReleaseVersionsResponseSchema = z.object({
  data: z.array(PrereleaseVersionSchema),
  included: z.array(z.xor([BuildSchema, AppSchema])).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type PreReleaseVersionsResponseSchema = z.infer<typeof PreReleaseVersionsResponseSchema>

export const PrereleaseVersionResponseSchema = z.object({
  data: PrereleaseVersionSchema,
  included: z.array(z.xor([BuildSchema, AppSchema])).exactOptional(),
  links: DocumentLinksSchema,
})

export type PrereleaseVersionResponseSchema = z.infer<typeof PrereleaseVersionResponseSchema>

export const ProfileCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({
      name: z.string(),
      profileType: z.enum([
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
    relationships: z.object({
      bundleId: z.object({ data: z.object({ id: z.string(), type: z.literal('bundleIds') }) }),
      certificates: z.object({
        data: z.array(z.object({ id: z.string(), type: z.literal('certificates') })),
      }),
      devices: z
        .object({
          data: z.array(z.object({ id: z.string(), type: z.literal('devices') })).exactOptional(),
        })
        .exactOptional(),
    }),
    type: z.literal('profiles'),
  }),
})

export type ProfileCreateRequestSchema = z.infer<typeof ProfileCreateRequestSchema>

export const ProfileResponseSchema = z.object({
  data: ProfileSchema,
  included: z.array(z.xor([BundleIdSchema, DeviceSchema, CertificateSchema])).exactOptional(),
  links: DocumentLinksSchema,
})

export type ProfileResponseSchema = z.infer<typeof ProfileResponseSchema>

export const ProfilesResponseSchema = z.object({
  data: z.array(ProfileSchema),
  included: z.array(z.xor([BundleIdSchema, DeviceSchema, CertificateSchema])).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type ProfilesResponseSchema = z.infer<typeof ProfilesResponseSchema>

export const RoutingAppCoverageCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({ fileName: z.string(), fileSize: z.int() }),
    relationships: z.object({
      appStoreVersion: z.object({
        data: z.object({ id: z.string(), type: z.literal('appStoreVersions') }),
      }),
    }),
    type: z.literal('routingAppCoverages'),
  }),
})

export type RoutingAppCoverageCreateRequestSchema = z.infer<
  typeof RoutingAppCoverageCreateRequestSchema
>

export const RoutingAppCoverageResponseSchema = z.object({
  data: RoutingAppCoverageSchema,
  links: DocumentLinksSchema,
})

export type RoutingAppCoverageResponseSchema = z.infer<typeof RoutingAppCoverageResponseSchema>

export const RoutingAppCoverageUpdateRequestSchema = z.object({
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
})

export type RoutingAppCoverageUpdateRequestSchema = z.infer<
  typeof RoutingAppCoverageUpdateRequestSchema
>

export const TerritoriesResponseSchema = z.object({
  data: z.array(TerritorySchema),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type TerritoriesResponseSchema = z.infer<typeof TerritoriesResponseSchema>

export const TerritoryResponseSchema = z.object({
  data: TerritorySchema,
  links: DocumentLinksSchema,
})

export type TerritoryResponseSchema = z.infer<typeof TerritoryResponseSchema>

export const UserRoleSchema = z.enum([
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

export type UserRoleSchema = z.infer<typeof UserRoleSchema>

export const UserSchema = z.object({
  attributes: z
    .object({
      allAppsVisible: z.boolean().exactOptional(),
      firstName: z.string().exactOptional(),
      lastName: z.string().exactOptional(),
      provisioningAllowed: z.boolean().exactOptional(),
      roles: z.array(UserRoleSchema).exactOptional(),
      username: z.string().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      visibleApps: z
        .object({
          data: z.array(z.object({ id: z.string(), type: z.literal('apps') })).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('users'),
})

export type UserSchema = z.infer<typeof UserSchema>

export const UserInvitationSchema = z.object({
  attributes: z
    .object({
      allAppsVisible: z.boolean().exactOptional(),
      email: z.email().exactOptional(),
      expirationDate: z.iso.datetime({ offset: true }).exactOptional(),
      firstName: z.string().exactOptional(),
      lastName: z.string().exactOptional(),
      provisioningAllowed: z.boolean().exactOptional(),
      roles: z.array(UserRoleSchema).exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      visibleApps: z
        .object({
          data: z.array(z.object({ id: z.string(), type: z.literal('apps') })).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('userInvitations'),
})

export type UserInvitationSchema = z.infer<typeof UserInvitationSchema>

export const UserInvitationCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({
      allAppsVisible: z.boolean().exactOptional(),
      email: z.email(),
      firstName: z.string(),
      lastName: z.string(),
      provisioningAllowed: z.boolean().exactOptional(),
      roles: z.array(UserRoleSchema),
    }),
    relationships: z
      .object({
        visibleApps: z
          .object({
            data: z.array(z.object({ id: z.string(), type: z.literal('apps') })).exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    type: z.literal('userInvitations'),
  }),
})

export type UserInvitationCreateRequestSchema = z.infer<typeof UserInvitationCreateRequestSchema>

export const UserInvitationResponseSchema = z.object({
  data: UserInvitationSchema,
  included: z.array(AppSchema).exactOptional(),
  links: DocumentLinksSchema,
})

export type UserInvitationResponseSchema = z.infer<typeof UserInvitationResponseSchema>

export const UserInvitationsResponseSchema = z.object({
  data: z.array(UserInvitationSchema),
  included: z.array(AppSchema).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type UserInvitationsResponseSchema = z.infer<typeof UserInvitationsResponseSchema>

export const UserResponseSchema = z.object({
  data: UserSchema,
  included: z.array(AppSchema).exactOptional(),
  links: DocumentLinksSchema,
})

export type UserResponseSchema = z.infer<typeof UserResponseSchema>

export const UserUpdateRequestSchema = z.object({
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
            data: z.array(z.object({ id: z.string(), type: z.literal('apps') })).exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    type: z.literal('users'),
  }),
})

export type UserUpdateRequestSchema = z.infer<typeof UserUpdateRequestSchema>

export const UserVisibleAppsLinkagesRequestSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('apps') })),
})

export type UserVisibleAppsLinkagesRequestSchema = z.infer<
  typeof UserVisibleAppsLinkagesRequestSchema
>

export const UserVisibleAppsLinkagesResponseSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('apps') })),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type UserVisibleAppsLinkagesResponseSchema = z.infer<
  typeof UserVisibleAppsLinkagesResponseSchema
>

export const UsersResponseSchema = z.object({
  data: z.array(UserSchema),
  included: z.array(AppSchema).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type UsersResponseSchema = z.infer<typeof UsersResponseSchema>

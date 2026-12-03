import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ApkSchema,
  ApksAddExternallyHostedResponseSchema,
  ApksListResponseSchema,
  AppDetailsSchema,
  AppEditSchema,
  BasePlanSchema,
  BundleSchema,
  BundlesListResponseSchema,
  ConvertRegionPricesResponseSchema,
  DeobfuscationFilesUploadResponseSchema,
  DeviceGroupSchema,
  DeviceSpecSchema,
  DeviceTierConfigSchema,
  DeviceTierSetSchema,
  ExpansionFileSchema,
  ExpansionFilesUploadResponseSchema,
  ExternalTransactionAddressSchema,
  ExternalTransactionSchema,
  ExternalTransactionTestPurchaseSchema,
  ExternallyHostedApkSchema,
  FullRefundSchema,
  GeneratedApksListResponseSchema,
  GrantSchema,
  ImagesDeleteAllResponseSchema,
  ImagesListResponseSchema,
  ImagesUploadResponseSchema,
  InAppProductListingSchema,
  InAppProductSchema,
  InappproductsListResponseSchema,
  InternalAppSharingArtifactSchema,
  ListDeviceTierConfigsResponseSchema,
  ListSubscriptionOffersResponseSchema,
  ListSubscriptionsResponseSchema,
  ListUsersResponseSchema,
  ListingSchema,
  ListingsListResponseSchema,
  ManagedProductTaxAndComplianceSettingsSchema,
  MigrateBasePlanPricesResponseSchema,
  MoneySchema,
  OfferTagSchema,
  OneTimeExternalTransactionSchema,
  OtherRegionsSubscriptionOfferConfigSchema,
  PartialRefundSchema,
  PriceSchema,
  ProductPurchaseSchema,
  RecurringExternalTransactionSchema,
  RegionalPriceMigrationConfigSchema,
  RegionalSubscriptionOfferConfigSchema,
  RegionsVersionSchema,
  ReviewSchema,
  ReviewsListResponseSchema,
  ReviewsReplyResponseSchema,
  SubscriptionDeferralInfoSchema,
  SubscriptionListingSchema,
  SubscriptionOfferPhaseSchema,
  SubscriptionOfferSchema,
  SubscriptionOfferTargetingSchema,
  SubscriptionPurchaseSchema,
  SubscriptionPurchaseV2Schema,
  SubscriptionPurchasesDeferResponseSchema,
  SubscriptionSchema,
  SubscriptionTaxAndComplianceSettingsSchema,
  SystemApksListResponseSchema,
  TestersSchema,
  TrackCountryAvailabilitySchema,
  TrackReleaseSchema,
  TrackSchema,
  TracksListResponseSchema,
  UserCountrySetSchema,
  UserSchema,
  VariantSchema,
  VoidedPurchasesListResponseSchema,
} from '../components'

export const postAndroidpublisherV3ApplicationsInternalappsharingPackageNameArtifactsApk = os
  .route({
    method: 'POST',
    path: '/androidpublisher/v3/applications/internalappsharing/{packageName}/artifacts/apk',
    tags: ['internalappsharingartifacts'],
    description:
      'Uploads an APK to internal app sharing. If you are using the Google API client libraries, please increase the timeout of the http request before calling this endpoint (a timeout of 2 minutes is recommended). See [Timeouts and Errors](https://developers.google.com/api-client-library/java/google-api-java-client/errors) for an example in java.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(InternalAppSharingArtifactSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidpublisherV3ApplicationsInternalappsharingPackageNameArtifactsBundle = os
  .route({
    method: 'POST',
    path: '/androidpublisher/v3/applications/internalappsharing/{packageName}/artifacts/bundle',
    tags: ['internalappsharingartifacts'],
    description:
      'Uploads an app bundle to internal app sharing. If you are using the Google API client libraries, please increase the timeout of the http request before calling this endpoint (a timeout of 2 minutes is recommended). See [Timeouts and Errors](https://developers.google.com/api-client-library/java/google-api-java-client/errors) for an example in java.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(InternalAppSharingArtifactSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigs = os
  .route({
    method: 'GET',
    path: '/androidpublisher/v3/applications/{packageName}/deviceTierConfigs',
    tags: ['applications'],
    description: 'Returns created device tier configs, ordered by descending creation time.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListDeviceTierConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigs = os
  .route({
    method: 'POST',
    path: '/androidpublisher/v3/applications/{packageName}/deviceTierConfigs',
    tags: ['applications'],
    description: 'Creates a new device tier config for an app.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      allowUnknownDevices: z.stringbool().exactOptional(),
      deviceGroups: z
        .array(DeviceGroupSchema)
        .meta({ description: 'Definition of device groups for the app.' })
        .exactOptional(),
      deviceTierConfigId: z
        .string()
        .meta({ description: 'Output only. The device tier config ID.', readOnly: true })
        .exactOptional(),
      deviceTierSet: DeviceTierSetSchema.exactOptional(),
      userCountrySets: z
        .array(UserCountrySetSchema)
        .meta({ description: 'Definition of user country sets for the app.' })
        .exactOptional(),
    }),
  )
  .output(DeviceTierConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsDeviceTierConfigId = os
  .route({
    method: 'GET',
    path: '/androidpublisher/v3/applications/{packageName}/deviceTierConfigs/{deviceTierConfigId}',
    tags: ['applications'],
    description: 'Returns a particular device tier config.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      deviceTierConfigId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(DeviceTierConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidpublisherV3ApplicationsPackageNameEdits = os
  .route({
    method: 'POST',
    path: '/androidpublisher/v3/applications/{packageName}/edits',
    tags: ['edits'],
    description: 'Creates a new edit for an app.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      expiryTimeSeconds: z
        .string()
        .meta({
          description:
            'Output only. The time (as seconds since Epoch) at which the edit will expire and will be no longer valid for use.',
          readOnly: true,
        })
        .exactOptional(),
      id: z
        .string()
        .meta({
          description: 'Output only. Identifier of the edit. Can be used in subsequent API calls.',
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .output(AppEditSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditId = os
  .route({
    method: 'GET',
    path: '/androidpublisher/v3/applications/{packageName}/edits/{editId}',
    tags: ['edits'],
    description: 'Gets an app edit.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      editId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(AppEditSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAndroidpublisherV3ApplicationsPackageNameEditsEditId = os
  .route({
    method: 'DELETE',
    path: '/androidpublisher/v3/applications/{packageName}/edits/{editId}',
    tags: ['edits'],
    description: 'Deletes an app edit.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      editId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApks = os
  .route({
    method: 'GET',
    path: '/androidpublisher/v3/applications/{packageName}/edits/{editId}/apks',
    tags: ['edits'],
    description: 'Lists all current APKs of the app and edit.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      editId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(ApksListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApks = os
  .route({
    method: 'POST',
    path: '/androidpublisher/v3/applications/{packageName}/edits/{editId}/apks',
    tags: ['edits'],
    description: 'Uploads an APK and adds to the current edit.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      editId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(ApkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksExternallyHosted = os
  .route({
    method: 'POST',
    path: '/androidpublisher/v3/applications/{packageName}/edits/{editId}/apks/externallyHosted',
    tags: ['edits'],
    description:
      'Creates a new APK without uploading the APK itself to Google Play, instead hosting the APK at a specified URL. This function is only available to organizations using Managed Play whose application is configured to restrict distribution to the organizations.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      editId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      externallyHostedApk: ExternallyHostedApkSchema.exactOptional(),
    }),
  )
  .output(ApksAddExternallyHostedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeDeobfuscationFilesDeobfuscationFileType =
  os
    .route({
      method: 'POST',
      path: '/androidpublisher/v3/applications/{packageName}/edits/{editId}/apks/{apkVersionCode}/deobfuscationFiles/{deobfuscationFileType}',
      tags: ['edits'],
      description: 'Uploads a new deobfuscation file and attaches to the specified APK.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        packageName: z.string(),
        editId: z.string(),
        apkVersionCode: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        deobfuscationFileType: z.enum([
          'deobfuscationFileTypeUnspecified',
          'proguard',
          'nativeCode',
        ]),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(DeobfuscationFilesUploadResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileType =
  os
    .route({
      method: 'GET',
      path: '/androidpublisher/v3/applications/{packageName}/edits/{editId}/apks/{apkVersionCode}/expansionFiles/{expansionFileType}',
      tags: ['edits'],
      description: 'Fetches the expansion file configuration for the specified APK.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        packageName: z.string(),
        editId: z.string(),
        apkVersionCode: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expansionFileType: z.enum(['expansionFileTypeUnspecified', 'main', 'patch']),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(ExpansionFileSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileType =
  os
    .route({
      method: 'POST',
      path: '/androidpublisher/v3/applications/{packageName}/edits/{editId}/apks/{apkVersionCode}/expansionFiles/{expansionFileType}',
      tags: ['edits'],
      description: 'Uploads a new expansion file and attaches to the specified APK.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        packageName: z.string(),
        editId: z.string(),
        apkVersionCode: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expansionFileType: z.enum(['expansionFileTypeUnspecified', 'main', 'patch']),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(ExpansionFilesUploadResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileType =
  os
    .route({
      method: 'PUT',
      path: '/androidpublisher/v3/applications/{packageName}/edits/{editId}/apks/{apkVersionCode}/expansionFiles/{expansionFileType}',
      tags: ['edits'],
      description:
        "Updates the APK's expansion file configuration to reference another APK's expansion file. To add a new expansion file use the Upload method.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        packageName: z.string(),
        editId: z.string(),
        apkVersionCode: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expansionFileType: z.enum(['expansionFileTypeUnspecified', 'main', 'patch']),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        fileSize: z
          .string()
          .meta({
            description:
              "If set, this field indicates that this APK has an expansion file uploaded to it: this APK does not reference another APK's expansion file. The field's value is the size of the uploaded expansion file in bytes.",
          })
          .exactOptional(),
        referencesVersion: z
          .int32()
          .meta({
            description:
              "If set, this APK's expansion file references another APK's expansion file. The file_size field will not be set.",
          })
          .exactOptional(),
      }),
    )
    .output(ExpansionFileSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileType =
  os
    .route({
      method: 'PATCH',
      path: '/androidpublisher/v3/applications/{packageName}/edits/{editId}/apks/{apkVersionCode}/expansionFiles/{expansionFileType}',
      tags: ['edits'],
      description:
        "Patches the APK's expansion file configuration to reference another APK's expansion file. To add a new expansion file use the Upload method.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        packageName: z.string(),
        editId: z.string(),
        apkVersionCode: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expansionFileType: z.enum(['expansionFileTypeUnspecified', 'main', 'patch']),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        fileSize: z
          .string()
          .meta({
            description:
              "If set, this field indicates that this APK has an expansion file uploaded to it: this APK does not reference another APK's expansion file. The field's value is the size of the uploaded expansion file in bytes.",
          })
          .exactOptional(),
        referencesVersion: z
          .int32()
          .meta({
            description:
              "If set, this APK's expansion file references another APK's expansion file. The file_size field will not be set.",
          })
          .exactOptional(),
      }),
    )
    .output(ExpansionFileSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundles = os
  .route({
    method: 'GET',
    path: '/androidpublisher/v3/applications/{packageName}/edits/{editId}/bundles',
    tags: ['edits'],
    description: 'Lists all current Android App Bundles of the app and edit.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      editId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(BundlesListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundles = os
  .route({
    method: 'POST',
    path: '/androidpublisher/v3/applications/{packageName}/edits/{editId}/bundles',
    tags: ['edits'],
    description:
      'Uploads a new Android App Bundle to this edit. If you are using the Google API client libraries, please increase the timeout of the http request before calling this endpoint (a timeout of 2 minutes is recommended). See [Timeouts and Errors](https://developers.google.com/api-client-library/java/google-api-java-client/errors) for an example in java.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      editId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      ackBundleInstallationWarning: z.stringbool().exactOptional(),
      deviceTierConfigId: z.string().exactOptional(),
    }),
  )
  .output(BundleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdCountryAvailabilityTrack = os
  .route({
    method: 'GET',
    path: '/androidpublisher/v3/applications/{packageName}/edits/{editId}/countryAvailability/{track}',
    tags: ['edits'],
    description: 'Gets country availability.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      editId: z.string(),
      track: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(TrackCountryAvailabilitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetails = os
  .route({
    method: 'GET',
    path: '/androidpublisher/v3/applications/{packageName}/edits/{editId}/details',
    tags: ['edits'],
    description: 'Gets details of an app.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      editId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(AppDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetails = os
  .route({
    method: 'PUT',
    path: '/androidpublisher/v3/applications/{packageName}/edits/{editId}/details',
    tags: ['edits'],
    description: 'Updates details of an app.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      editId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      contactEmail: z
        .string()
        .meta({ description: 'The user-visible support email for this app.' })
        .exactOptional(),
      contactPhone: z
        .string()
        .meta({ description: 'The user-visible support telephone number for this app.' })
        .exactOptional(),
      contactWebsite: z
        .string()
        .meta({ description: 'The user-visible website for this app.' })
        .exactOptional(),
      defaultLanguage: z
        .string()
        .meta({ description: 'Default language code, in BCP 47 format (eg "en-US").' })
        .exactOptional(),
    }),
  )
  .output(AppDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetails = os
  .route({
    method: 'PATCH',
    path: '/androidpublisher/v3/applications/{packageName}/edits/{editId}/details',
    tags: ['edits'],
    description: 'Patches details of an app.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      editId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      contactEmail: z
        .string()
        .meta({ description: 'The user-visible support email for this app.' })
        .exactOptional(),
      contactPhone: z
        .string()
        .meta({ description: 'The user-visible support telephone number for this app.' })
        .exactOptional(),
      contactWebsite: z
        .string()
        .meta({ description: 'The user-visible website for this app.' })
        .exactOptional(),
      defaultLanguage: z
        .string()
        .meta({ description: 'Default language code, in BCP 47 format (eg "en-US").' })
        .exactOptional(),
    }),
  )
  .output(AppDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListings = os
  .route({
    method: 'GET',
    path: '/androidpublisher/v3/applications/{packageName}/edits/{editId}/listings',
    tags: ['edits'],
    description: 'Lists all localized store listings.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      editId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(ListingsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListings = os
  .route({
    method: 'DELETE',
    path: '/androidpublisher/v3/applications/{packageName}/edits/{editId}/listings',
    tags: ['edits'],
    description: 'Deletes all store listings.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      editId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguage = os
  .route({
    method: 'GET',
    path: '/androidpublisher/v3/applications/{packageName}/edits/{editId}/listings/{language}',
    tags: ['edits'],
    description: 'Gets a localized store listing.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      editId: z.string(),
      language: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(ListingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguage = os
  .route({
    method: 'PUT',
    path: '/androidpublisher/v3/applications/{packageName}/edits/{editId}/listings/{language}',
    tags: ['edits'],
    description: 'Creates or updates a localized store listing.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      editId: z.string(),
      language: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      fullDescription: z
        .string()
        .meta({ description: 'Full description of the app.' })
        .exactOptional(),
      shortDescription: z
        .string()
        .meta({ description: 'Short description of the app.' })
        .exactOptional(),
      title: z.string().meta({ description: 'Localized title of the app.' }).exactOptional(),
      video: z
        .string()
        .meta({ description: 'URL of a promotional YouTube video for the app.' })
        .exactOptional(),
    }),
  )
  .output(ListingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguage = os
  .route({
    method: 'DELETE',
    path: '/androidpublisher/v3/applications/{packageName}/edits/{editId}/listings/{language}',
    tags: ['edits'],
    description: 'Deletes a localized store listing.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      editId: z.string(),
      language: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguage = os
  .route({
    method: 'PATCH',
    path: '/androidpublisher/v3/applications/{packageName}/edits/{editId}/listings/{language}',
    tags: ['edits'],
    description: 'Patches a localized store listing.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      editId: z.string(),
      language: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      fullDescription: z
        .string()
        .meta({ description: 'Full description of the app.' })
        .exactOptional(),
      shortDescription: z
        .string()
        .meta({ description: 'Short description of the app.' })
        .exactOptional(),
      title: z.string().meta({ description: 'Localized title of the app.' }).exactOptional(),
      video: z
        .string()
        .meta({ description: 'URL of a promotional YouTube video for the app.' })
        .exactOptional(),
    }),
  )
  .output(ListingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageType = os
  .route({
    method: 'GET',
    path: '/androidpublisher/v3/applications/{packageName}/edits/{editId}/listings/{language}/{imageType}',
    tags: ['edits'],
    description: 'Lists all images. The response may be empty.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      editId: z.string(),
      language: z.string(),
      imageType: z.enum([
        'appImageTypeUnspecified',
        'phoneScreenshots',
        'sevenInchScreenshots',
        'tenInchScreenshots',
        'tvScreenshots',
        'wearScreenshots',
        'icon',
        'featureGraphic',
        'tvBanner',
      ]),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(ImagesListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageType = os
  .route({
    method: 'POST',
    path: '/androidpublisher/v3/applications/{packageName}/edits/{editId}/listings/{language}/{imageType}',
    tags: ['edits'],
    description: 'Uploads an image of the specified language and image type, and adds to the edit.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      editId: z.string(),
      language: z.string(),
      imageType: z.enum([
        'appImageTypeUnspecified',
        'phoneScreenshots',
        'sevenInchScreenshots',
        'tenInchScreenshots',
        'tvScreenshots',
        'wearScreenshots',
        'icon',
        'featureGraphic',
        'tvBanner',
      ]),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(ImagesUploadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageType =
  os
    .route({
      method: 'DELETE',
      path: '/androidpublisher/v3/applications/{packageName}/edits/{editId}/listings/{language}/{imageType}',
      tags: ['edits'],
      description:
        'Deletes all images for the specified language and image type. Returns an empty response if no images are found.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        packageName: z.string(),
        editId: z.string(),
        language: z.string(),
        imageType: z.enum([
          'appImageTypeUnspecified',
          'phoneScreenshots',
          'sevenInchScreenshots',
          'tenInchScreenshots',
          'tvScreenshots',
          'wearScreenshots',
          'icon',
          'featureGraphic',
          'tvBanner',
        ]),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(ImagesDeleteAllResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeImageId =
  os
    .route({
      method: 'DELETE',
      path: '/androidpublisher/v3/applications/{packageName}/edits/{editId}/listings/{language}/{imageType}/{imageId}',
      tags: ['edits'],
      description: 'Deletes the image (specified by id) from the edit.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        packageName: z.string(),
        editId: z.string(),
        language: z.string(),
        imageType: z.enum([
          'appImageTypeUnspecified',
          'phoneScreenshots',
          'sevenInchScreenshots',
          'tenInchScreenshots',
          'tvScreenshots',
          'wearScreenshots',
          'icon',
          'featureGraphic',
          'tvBanner',
        ]),
        imageId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrack = os
  .route({
    method: 'GET',
    path: '/androidpublisher/v3/applications/{packageName}/edits/{editId}/testers/{track}',
    tags: ['edits'],
    description: 'Gets testers. Note: Testers resource does not support email lists.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      editId: z.string(),
      track: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(TestersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrack = os
  .route({
    method: 'PUT',
    path: '/androidpublisher/v3/applications/{packageName}/edits/{editId}/testers/{track}',
    tags: ['edits'],
    description: 'Updates testers. Note: Testers resource does not support email lists.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      editId: z.string(),
      track: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      googleGroups: z
        .array(z.string())
        .meta({ description: 'All testing Google Groups, as email addresses.' })
        .exactOptional(),
    }),
  )
  .output(TestersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrack = os
  .route({
    method: 'PATCH',
    path: '/androidpublisher/v3/applications/{packageName}/edits/{editId}/testers/{track}',
    tags: ['edits'],
    description: 'Patches testers. Note: Testers resource does not support email lists.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      editId: z.string(),
      track: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      googleGroups: z
        .array(z.string())
        .meta({ description: 'All testing Google Groups, as email addresses.' })
        .exactOptional(),
    }),
  )
  .output(TestersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracks = os
  .route({
    method: 'GET',
    path: '/androidpublisher/v3/applications/{packageName}/edits/{editId}/tracks',
    tags: ['edits'],
    description: 'Lists all tracks.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      editId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(TracksListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrack = os
  .route({
    method: 'GET',
    path: '/androidpublisher/v3/applications/{packageName}/edits/{editId}/tracks/{track}',
    tags: ['edits'],
    description: 'Gets a track.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      editId: z.string(),
      track: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(TrackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrack = os
  .route({
    method: 'PUT',
    path: '/androidpublisher/v3/applications/{packageName}/edits/{editId}/tracks/{track}',
    tags: ['edits'],
    description: 'Updates a track.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      editId: z.string(),
      track: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      releases: z
        .array(TrackReleaseSchema)
        .meta({
          description:
            'In a read request, represents all active releases in the track. In an update request, represents desired changes.',
        })
        .exactOptional(),
    }),
  )
  .output(TrackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrack = os
  .route({
    method: 'PATCH',
    path: '/androidpublisher/v3/applications/{packageName}/edits/{editId}/tracks/{track}',
    tags: ['edits'],
    description: 'Patches a track.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      editId: z.string(),
      track: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      releases: z
        .array(TrackReleaseSchema)
        .meta({
          description:
            'In a read request, represents all active releases in the track. In an update request, represents desired changes.',
        })
        .exactOptional(),
    }),
  )
  .output(TrackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdCommit = os
  .route({
    method: 'POST',
    path: '/androidpublisher/v3/applications/{packageName}/edits/{editId}:commit',
    tags: ['edits'],
    description: 'Commits an app edit.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      editId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      changesNotSentForReview: z.stringbool().exactOptional(),
    }),
  )
  .output(AppEditSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidpublisherV3ApplicationsPackageNameEditsEditIdValidate = os
  .route({
    method: 'POST',
    path: '/androidpublisher/v3/applications/{packageName}/edits/{editId}:validate',
    tags: ['edits'],
    description: 'Validates an app edit.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      editId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(AppEditSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCode = os
  .route({
    method: 'GET',
    path: '/androidpublisher/v3/applications/{packageName}/generatedApks/{versionCode}',
    tags: ['generatedapks'],
    description:
      'Returns download metadata for all APKs that were generated from a given app bundle.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      versionCode: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(GeneratedApksListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCodeDownloadsDownloadIdDownload =
  os
    .route({
      method: 'GET',
      path: '/androidpublisher/v3/applications/{packageName}/generatedApks/{versionCode}/downloads/{downloadId}:download',
      tags: ['generatedapks'],
      description: 'Downloads a single signed APK generated from an app bundle.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        packageName: z.string(),
        versionCode: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        downloadId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidpublisherV3ApplicationsPackageNameInappproducts = os
  .route({
    method: 'GET',
    path: '/androidpublisher/v3/applications/{packageName}/inappproducts',
    tags: ['inappproducts'],
    description:
      'Lists all in-app products - both managed products and subscriptions. If an app has a large number of in-app products, the response may be paginated. In this case the response field `tokenPagination.nextPageToken` will be set and the caller should provide its value as a `token` request parameter to retrieve the next page.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      token: z.string().exactOptional(),
    }),
  )
  .output(InappproductsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidpublisherV3ApplicationsPackageNameInappproducts = os
  .route({
    method: 'POST',
    path: '/androidpublisher/v3/applications/{packageName}/inappproducts',
    tags: ['inappproducts'],
    description: 'Creates an in-app product (i.e. a managed product or a subscription).',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      autoConvertMissingPrices: z.stringbool().exactOptional(),
      defaultLanguage: z
        .string()
        .meta({
          description:
            'Default language of the localized data, as defined by BCP-47. e.g. "en-US".',
        })
        .exactOptional(),
      defaultPrice: PriceSchema.exactOptional(),
      gracePeriod: z
        .string()
        .meta({
          description:
            'Grace period of the subscription, specified in ISO 8601 format. Allows developers to give their subscribers a grace period when the payment for the new recurrence period is declined. Acceptable values are P0D (zero days), P3D (three days), P7D (seven days), P14D (14 days), and P30D (30 days).',
        })
        .exactOptional(),
      listings: z
        .record(z.string(), InAppProductListingSchema)
        .meta({
          description:
            'List of localized title and description data. Map key is the language of the localized data, as defined by BCP-47, e.g. "en-US".',
        })
        .exactOptional(),
      managedProductTaxesAndComplianceSettings:
        ManagedProductTaxAndComplianceSettingsSchema.exactOptional(),
      prices: z
        .record(z.string(), PriceSchema)
        .meta({
          description:
            'Prices per buyer region. None of these can be zero, as in-app products are never free. Map key is region code, as defined by ISO 3166-2.',
        })
        .exactOptional(),
      purchaseType: z
        .enum(['purchaseTypeUnspecified', 'managedUser', 'subscription'])
        .meta({ description: 'The type of the product, e.g. a recurring subscription.' })
        .exactOptional(),
      sku: z
        .string()
        .meta({ description: 'Stock-keeping-unit (SKU) of the product, unique within an app.' })
        .exactOptional(),
      status: z
        .enum(['statusUnspecified', 'active', 'inactive'])
        .meta({ description: "The status of the product, e.g. whether it's active." })
        .exactOptional(),
      subscriptionPeriod: z
        .string()
        .meta({
          description:
            'Subscription period, specified in ISO 8601 format. Acceptable values are P1W (one week), P1M (one month), P3M (three months), P6M (six months), and P1Y (one year).',
        })
        .exactOptional(),
      subscriptionTaxesAndComplianceSettings:
        SubscriptionTaxAndComplianceSettingsSchema.exactOptional(),
      trialPeriod: z
        .string()
        .meta({
          description:
            'Trial period, specified in ISO 8601 format. Acceptable values are anything between P7D (seven days) and P999D (999 days).',
        })
        .exactOptional(),
    }),
  )
  .output(InAppProductSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidpublisherV3ApplicationsPackageNameInappproductsSku = os
  .route({
    method: 'GET',
    path: '/androidpublisher/v3/applications/{packageName}/inappproducts/{sku}',
    tags: ['inappproducts'],
    description: 'Gets an in-app product, which can be a managed product or a subscription.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      sku: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(InAppProductSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAndroidpublisherV3ApplicationsPackageNameInappproductsSku = os
  .route({
    method: 'PUT',
    path: '/androidpublisher/v3/applications/{packageName}/inappproducts/{sku}',
    tags: ['inappproducts'],
    description: 'Updates an in-app product (i.e. a managed product or a subscription).',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      sku: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      allowMissing: z.stringbool().exactOptional(),
      autoConvertMissingPrices: z.stringbool().exactOptional(),
      defaultLanguage: z
        .string()
        .meta({
          description:
            'Default language of the localized data, as defined by BCP-47. e.g. "en-US".',
        })
        .exactOptional(),
      defaultPrice: PriceSchema.exactOptional(),
      gracePeriod: z
        .string()
        .meta({
          description:
            'Grace period of the subscription, specified in ISO 8601 format. Allows developers to give their subscribers a grace period when the payment for the new recurrence period is declined. Acceptable values are P0D (zero days), P3D (three days), P7D (seven days), P14D (14 days), and P30D (30 days).',
        })
        .exactOptional(),
      listings: z
        .record(z.string(), InAppProductListingSchema)
        .meta({
          description:
            'List of localized title and description data. Map key is the language of the localized data, as defined by BCP-47, e.g. "en-US".',
        })
        .exactOptional(),
      managedProductTaxesAndComplianceSettings:
        ManagedProductTaxAndComplianceSettingsSchema.exactOptional(),
      prices: z
        .record(z.string(), PriceSchema)
        .meta({
          description:
            'Prices per buyer region. None of these can be zero, as in-app products are never free. Map key is region code, as defined by ISO 3166-2.',
        })
        .exactOptional(),
      purchaseType: z
        .enum(['purchaseTypeUnspecified', 'managedUser', 'subscription'])
        .meta({ description: 'The type of the product, e.g. a recurring subscription.' })
        .exactOptional(),
      status: z
        .enum(['statusUnspecified', 'active', 'inactive'])
        .meta({ description: "The status of the product, e.g. whether it's active." })
        .exactOptional(),
      subscriptionPeriod: z
        .string()
        .meta({
          description:
            'Subscription period, specified in ISO 8601 format. Acceptable values are P1W (one week), P1M (one month), P3M (three months), P6M (six months), and P1Y (one year).',
        })
        .exactOptional(),
      subscriptionTaxesAndComplianceSettings:
        SubscriptionTaxAndComplianceSettingsSchema.exactOptional(),
      trialPeriod: z
        .string()
        .meta({
          description:
            'Trial period, specified in ISO 8601 format. Acceptable values are anything between P7D (seven days) and P999D (999 days).',
        })
        .exactOptional(),
    }),
  )
  .output(InAppProductSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAndroidpublisherV3ApplicationsPackageNameInappproductsSku = os
  .route({
    method: 'DELETE',
    path: '/androidpublisher/v3/applications/{packageName}/inappproducts/{sku}',
    tags: ['inappproducts'],
    description: 'Deletes an in-app product (i.e. a managed product or a subscription).',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      sku: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAndroidpublisherV3ApplicationsPackageNameInappproductsSku = os
  .route({
    method: 'PATCH',
    path: '/androidpublisher/v3/applications/{packageName}/inappproducts/{sku}',
    tags: ['inappproducts'],
    description: 'Patches an in-app product (i.e. a managed product or a subscription).',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      sku: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      autoConvertMissingPrices: z.stringbool().exactOptional(),
      defaultLanguage: z
        .string()
        .meta({
          description:
            'Default language of the localized data, as defined by BCP-47. e.g. "en-US".',
        })
        .exactOptional(),
      defaultPrice: PriceSchema.exactOptional(),
      gracePeriod: z
        .string()
        .meta({
          description:
            'Grace period of the subscription, specified in ISO 8601 format. Allows developers to give their subscribers a grace period when the payment for the new recurrence period is declined. Acceptable values are P0D (zero days), P3D (three days), P7D (seven days), P14D (14 days), and P30D (30 days).',
        })
        .exactOptional(),
      listings: z
        .record(z.string(), InAppProductListingSchema)
        .meta({
          description:
            'List of localized title and description data. Map key is the language of the localized data, as defined by BCP-47, e.g. "en-US".',
        })
        .exactOptional(),
      managedProductTaxesAndComplianceSettings:
        ManagedProductTaxAndComplianceSettingsSchema.exactOptional(),
      prices: z
        .record(z.string(), PriceSchema)
        .meta({
          description:
            'Prices per buyer region. None of these can be zero, as in-app products are never free. Map key is region code, as defined by ISO 3166-2.',
        })
        .exactOptional(),
      purchaseType: z
        .enum(['purchaseTypeUnspecified', 'managedUser', 'subscription'])
        .meta({ description: 'The type of the product, e.g. a recurring subscription.' })
        .exactOptional(),
      status: z
        .enum(['statusUnspecified', 'active', 'inactive'])
        .meta({ description: "The status of the product, e.g. whether it's active." })
        .exactOptional(),
      subscriptionPeriod: z
        .string()
        .meta({
          description:
            'Subscription period, specified in ISO 8601 format. Acceptable values are P1W (one week), P1M (one month), P3M (three months), P6M (six months), and P1Y (one year).',
        })
        .exactOptional(),
      subscriptionTaxesAndComplianceSettings:
        SubscriptionTaxAndComplianceSettingsSchema.exactOptional(),
      trialPeriod: z
        .string()
        .meta({
          description:
            'Trial period, specified in ISO 8601 format. Acceptable values are anything between P7D (seven days) and P999D (999 days).',
        })
        .exactOptional(),
    }),
  )
  .output(InAppProductSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidpublisherV3ApplicationsPackageNameOrdersOrderIdRefund = os
  .route({
    method: 'POST',
    path: '/androidpublisher/v3/applications/{packageName}/orders/{orderId}:refund',
    tags: ['orders'],
    description:
      "Refunds a user's subscription or in-app purchase order. Orders older than 1 year cannot be refunded.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      orderId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      revoke: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidpublisherV3ApplicationsPackageNamePricingConvertRegionPrices = os
  .route({
    method: 'POST',
    path: '/androidpublisher/v3/applications/{packageName}/pricing:convertRegionPrices',
    tags: ['monetization'],
    description:
      "Calculates the region prices, using today's exchange rate and country-specific pricing patterns, based on the price in the request for a set of regions.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      price: MoneySchema.exactOptional(),
    }),
  )
  .output(ConvertRegionPricesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensToken = os
  .route({
    method: 'GET',
    path: '/androidpublisher/v3/applications/{packageName}/purchases/products/{productId}/tokens/{token}',
    tags: ['purchases'],
    description: 'Checks the purchase and consumption status of an inapp item.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      productId: z.string(),
      token: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(ProductPurchaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenAcknowledge =
  os
    .route({
      method: 'POST',
      path: '/androidpublisher/v3/applications/{packageName}/purchases/products/{productId}/tokens/{token}:acknowledge',
      tags: ['purchases'],
      description: 'Acknowledges a purchase of an inapp item.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        packageName: z.string(),
        productId: z.string(),
        token: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        developerPayload: z
          .string()
          .meta({ description: 'Payload to attach to the purchase.' })
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenConsume =
  os
    .route({
      method: 'POST',
      path: '/androidpublisher/v3/applications/{packageName}/purchases/products/{productId}/tokens/{token}:consume',
      tags: ['purchases'],
      description: 'Consumes a purchase for an inapp item.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        packageName: z.string(),
        productId: z.string(),
        token: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensToken =
  os
    .route({
      method: 'GET',
      path: '/androidpublisher/v3/applications/{packageName}/purchases/subscriptions/{subscriptionId}/tokens/{token}',
      tags: ['purchases'],
      description:
        "Checks whether a user's subscription purchase is valid and returns its expiry time.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        packageName: z.string(),
        subscriptionId: z.string(),
        token: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(SubscriptionPurchaseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenAcknowledge =
  os
    .route({
      method: 'POST',
      path: '/androidpublisher/v3/applications/{packageName}/purchases/subscriptions/{subscriptionId}/tokens/{token}:acknowledge',
      tags: ['purchases'],
      description: 'Acknowledges a subscription purchase.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        packageName: z.string(),
        subscriptionId: z.string(),
        token: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        developerPayload: z
          .string()
          .meta({ description: 'Payload to attach to the purchase.' })
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenCancel =
  os
    .route({
      method: 'POST',
      path: '/androidpublisher/v3/applications/{packageName}/purchases/subscriptions/{subscriptionId}/tokens/{token}:cancel',
      tags: ['purchases'],
      description:
        "Cancels a user's subscription purchase. The subscription remains valid until its expiration time.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        packageName: z.string(),
        subscriptionId: z.string(),
        token: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenDefer =
  os
    .route({
      method: 'POST',
      path: '/androidpublisher/v3/applications/{packageName}/purchases/subscriptions/{subscriptionId}/tokens/{token}:defer',
      tags: ['purchases'],
      description:
        "Defers a user's subscription purchase until a specified future expiration time.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        packageName: z.string(),
        subscriptionId: z.string(),
        token: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        deferralInfo: SubscriptionDeferralInfoSchema.exactOptional(),
      }),
    )
    .output(SubscriptionPurchasesDeferResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenRefund =
  os
    .route({
      method: 'POST',
      path: '/androidpublisher/v3/applications/{packageName}/purchases/subscriptions/{subscriptionId}/tokens/{token}:refund',
      tags: ['purchases'],
      description:
        "Refunds a user's subscription purchase, but the subscription remains valid until its expiration time and it will continue to recur.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        packageName: z.string(),
        subscriptionId: z.string(),
        token: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenRevoke =
  os
    .route({
      method: 'POST',
      path: '/androidpublisher/v3/applications/{packageName}/purchases/subscriptions/{subscriptionId}/tokens/{token}:revoke',
      tags: ['purchases'],
      description:
        "Refunds and immediately revokes a user's subscription purchase. Access to the subscription will be terminated immediately and it will stop recurring.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        packageName: z.string(),
        subscriptionId: z.string(),
        token: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsv2TokensToken = os
  .route({
    method: 'GET',
    path: '/androidpublisher/v3/applications/{packageName}/purchases/subscriptionsv2/tokens/{token}',
    tags: ['purchases'],
    description: 'Get metadata about a subscription',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      token: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(SubscriptionPurchaseV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidpublisherV3ApplicationsPackageNamePurchasesVoidedpurchases = os
  .route({
    method: 'GET',
    path: '/androidpublisher/v3/applications/{packageName}/purchases/voidedpurchases',
    tags: ['purchases'],
    description: 'Lists the purchases that were canceled, refunded or charged-back.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      endTime: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      startTime: z.string().exactOptional(),
      token: z.string().exactOptional(),
      type: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(VoidedPurchasesListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidpublisherV3ApplicationsPackageNameReviews = os
  .route({
    method: 'GET',
    path: '/androidpublisher/v3/applications/{packageName}/reviews',
    tags: ['reviews'],
    description: 'Lists all reviews.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      token: z.string().exactOptional(),
      translationLanguage: z.string().exactOptional(),
    }),
  )
  .output(ReviewsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidpublisherV3ApplicationsPackageNameReviewsReviewId = os
  .route({
    method: 'GET',
    path: '/androidpublisher/v3/applications/{packageName}/reviews/{reviewId}',
    tags: ['reviews'],
    description: 'Gets a single review.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      reviewId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      translationLanguage: z.string().exactOptional(),
    }),
  )
  .output(ReviewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidpublisherV3ApplicationsPackageNameReviewsReviewIdReply = os
  .route({
    method: 'POST',
    path: '/androidpublisher/v3/applications/{packageName}/reviews/{reviewId}:reply',
    tags: ['reviews'],
    description: 'Replies to a single review, or updates an existing reply.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      reviewId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      replyText: z
        .string()
        .meta({
          description:
            'The text to set as the reply. Replies of more than approximately 350 characters will be rejected. HTML tags will be stripped.',
        })
        .exactOptional(),
    }),
  )
  .output(ReviewsReplyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidpublisherV3ApplicationsPackageNameSubscriptions = os
  .route({
    method: 'GET',
    path: '/androidpublisher/v3/applications/{packageName}/subscriptions',
    tags: ['monetization'],
    description: 'Lists all subscriptions under a given app.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      showArchived: z.stringbool().exactOptional(),
    }),
  )
  .output(ListSubscriptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptions = os
  .route({
    method: 'POST',
    path: '/androidpublisher/v3/applications/{packageName}/subscriptions',
    tags: ['monetization'],
    description:
      'Creates a new subscription. Newly added base plans will remain in draft state until activated.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      productId: z.string().exactOptional(),
      'regionsVersion.version': z.string().exactOptional(),
      archived: z
        .boolean()
        .meta({
          description:
            'Output only. Whether this subscription is archived. Archived subscriptions are not available to any subscriber any longer, cannot be updated, and are not returned in list requests unless the show archived flag is passed in.',
          readOnly: true,
        })
        .exactOptional(),
      basePlans: z
        .array(BasePlanSchema)
        .meta({
          description:
            'The set of base plans for this subscription. Represents the prices and duration of the subscription if no other offers apply.',
        })
        .exactOptional(),
      listings: z
        .array(SubscriptionListingSchema)
        .meta({
          description:
            'Required. List of localized listings for this subscription. Must contain at least an entry for the default language of the parent app.',
        })
        .exactOptional(),
      taxAndComplianceSettings: SubscriptionTaxAndComplianceSettingsSchema.exactOptional(),
    }),
  )
  .output(SubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductId = os
  .route({
    method: 'GET',
    path: '/androidpublisher/v3/applications/{packageName}/subscriptions/{productId}',
    tags: ['monetization'],
    description: 'Reads a single subscription.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      productId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(SubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductId = os
  .route({
    method: 'DELETE',
    path: '/androidpublisher/v3/applications/{packageName}/subscriptions/{productId}',
    tags: ['monetization'],
    description:
      'Deletes a subscription. A subscription can only be deleted if it has never had a base plan published.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      productId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductId = os
  .route({
    method: 'PATCH',
    path: '/androidpublisher/v3/applications/{packageName}/subscriptions/{productId}',
    tags: ['monetization'],
    description: 'Updates an existing subscription.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      productId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      'regionsVersion.version': z.string().exactOptional(),
      updateMask: z.string().exactOptional(),
      archived: z
        .boolean()
        .meta({
          description:
            'Output only. Whether this subscription is archived. Archived subscriptions are not available to any subscriber any longer, cannot be updated, and are not returned in list requests unless the show archived flag is passed in.',
          readOnly: true,
        })
        .exactOptional(),
      basePlans: z
        .array(BasePlanSchema)
        .meta({
          description:
            'The set of base plans for this subscription. Represents the prices and duration of the subscription if no other offers apply.',
        })
        .exactOptional(),
      listings: z
        .array(SubscriptionListingSchema)
        .meta({
          description:
            'Required. List of localized listings for this subscription. Must contain at least an entry for the default language of the parent app.',
        })
        .exactOptional(),
      taxAndComplianceSettings: SubscriptionTaxAndComplianceSettingsSchema.exactOptional(),
    }),
  )
  .output(SubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanId =
  os
    .route({
      method: 'DELETE',
      path: '/androidpublisher/v3/applications/{packageName}/subscriptions/{productId}/basePlans/{basePlanId}',
      tags: ['monetization'],
      description:
        'Deletes a base plan. Can only be done for draft base plans. This action is irreversible.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        packageName: z.string(),
        productId: z.string(),
        basePlanId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffers =
  os
    .route({
      method: 'GET',
      path: '/androidpublisher/v3/applications/{packageName}/subscriptions/{productId}/basePlans/{basePlanId}/offers',
      tags: ['monetization'],
      description: 'Lists all offers under a given subscription.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        packageName: z.string(),
        productId: z.string(),
        basePlanId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListSubscriptionOffersResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffers =
  os
    .route({
      method: 'POST',
      path: '/androidpublisher/v3/applications/{packageName}/subscriptions/{productId}/basePlans/{basePlanId}/offers',
      tags: ['monetization'],
      description:
        'Creates a new subscription offer. Only auto-renewing base plans can have subscription offers. The offer state will be DRAFT until it is activated.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        packageName: z.string(),
        productId: z.string(),
        basePlanId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        offerId: z.string().exactOptional(),
        'regionsVersion.version': z.string().exactOptional(),
        offerTags: z
          .array(OfferTagSchema)
          .meta({
            description:
              'List of up to 20 custom tags specified for this offer, and returned to the app through the billing library.',
          })
          .exactOptional(),
        otherRegionsConfig: OtherRegionsSubscriptionOfferConfigSchema.exactOptional(),
        phases: z
          .array(SubscriptionOfferPhaseSchema)
          .meta({
            description:
              'Required. The phases of this subscription offer. Must contain at least one entry, and may contain at most five. Users will always receive all these phases in the specified order. Phases may not be added, removed, or reordered after initial creation.',
          })
          .exactOptional(),
        regionalConfigs: z
          .array(RegionalSubscriptionOfferConfigSchema)
          .meta({
            description:
              'Required. The region-specific configuration of this offer. Must contain at least one entry.',
          })
          .exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'DRAFT', 'ACTIVE', 'INACTIVE'])
          .meta({
            description:
              'Output only. The current state of this offer. Can be changed using Activate and Deactivate actions. NB: the base plan state supersedes this state, so an active offer may not be available if the base plan is not active.',
            readOnly: true,
          })
          .exactOptional(),
        targeting: SubscriptionOfferTargetingSchema.exactOptional(),
      }),
    )
    .output(SubscriptionOfferSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferId =
  os
    .route({
      method: 'GET',
      path: '/androidpublisher/v3/applications/{packageName}/subscriptions/{productId}/basePlans/{basePlanId}/offers/{offerId}',
      tags: ['monetization'],
      description: 'Reads a single offer',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        packageName: z.string(),
        productId: z.string(),
        basePlanId: z.string(),
        offerId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(SubscriptionOfferSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferId =
  os
    .route({
      method: 'DELETE',
      path: '/androidpublisher/v3/applications/{packageName}/subscriptions/{productId}/basePlans/{basePlanId}/offers/{offerId}',
      tags: ['monetization'],
      description:
        'Deletes a subscription offer. Can only be done for draft offers. This action is irreversible.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        packageName: z.string(),
        productId: z.string(),
        basePlanId: z.string(),
        offerId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferId =
  os
    .route({
      method: 'PATCH',
      path: '/androidpublisher/v3/applications/{packageName}/subscriptions/{productId}/basePlans/{basePlanId}/offers/{offerId}',
      tags: ['monetization'],
      description: 'Updates an existing subscription offer.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        packageName: z.string(),
        productId: z.string(),
        basePlanId: z.string(),
        offerId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        'regionsVersion.version': z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        offerTags: z
          .array(OfferTagSchema)
          .meta({
            description:
              'List of up to 20 custom tags specified for this offer, and returned to the app through the billing library.',
          })
          .exactOptional(),
        otherRegionsConfig: OtherRegionsSubscriptionOfferConfigSchema.exactOptional(),
        phases: z
          .array(SubscriptionOfferPhaseSchema)
          .meta({
            description:
              'Required. The phases of this subscription offer. Must contain at least one entry, and may contain at most five. Users will always receive all these phases in the specified order. Phases may not be added, removed, or reordered after initial creation.',
          })
          .exactOptional(),
        regionalConfigs: z
          .array(RegionalSubscriptionOfferConfigSchema)
          .meta({
            description:
              'Required. The region-specific configuration of this offer. Must contain at least one entry.',
          })
          .exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'DRAFT', 'ACTIVE', 'INACTIVE'])
          .meta({
            description:
              'Output only. The current state of this offer. Can be changed using Activate and Deactivate actions. NB: the base plan state supersedes this state, so an active offer may not be available if the base plan is not active.',
            readOnly: true,
          })
          .exactOptional(),
        targeting: SubscriptionOfferTargetingSchema.exactOptional(),
      }),
    )
    .output(SubscriptionOfferSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdActivate =
  os
    .route({
      method: 'POST',
      path: '/androidpublisher/v3/applications/{packageName}/subscriptions/{productId}/basePlans/{basePlanId}/offers/{offerId}:activate',
      tags: ['monetization'],
      description:
        'Activates a subscription offer. Once activated, subscription offers will be available to new subscribers.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        packageName: z.string(),
        productId: z.string(),
        basePlanId: z.string(),
        offerId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(SubscriptionOfferSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdDeactivate =
  os
    .route({
      method: 'POST',
      path: '/androidpublisher/v3/applications/{packageName}/subscriptions/{productId}/basePlans/{basePlanId}/offers/{offerId}:deactivate',
      tags: ['monetization'],
      description:
        'Deactivates a subscription offer. Once deactivated, existing subscribers will maintain their subscription, but the offer will become unavailable to new subscribers.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        packageName: z.string(),
        productId: z.string(),
        basePlanId: z.string(),
        offerId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(SubscriptionOfferSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdActivate =
  os
    .route({
      method: 'POST',
      path: '/androidpublisher/v3/applications/{packageName}/subscriptions/{productId}/basePlans/{basePlanId}:activate',
      tags: ['monetization'],
      description:
        'Activates a base plan. Once activated, base plans will be available to new subscribers.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        packageName: z.string(),
        productId: z.string(),
        basePlanId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(SubscriptionSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdDeactivate =
  os
    .route({
      method: 'POST',
      path: '/androidpublisher/v3/applications/{packageName}/subscriptions/{productId}/basePlans/{basePlanId}:deactivate',
      tags: ['monetization'],
      description:
        'Deactivates a base plan. Once deactivated, the base plan will become unavailable to new subscribers, but existing subscribers will maintain their subscription',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        packageName: z.string(),
        productId: z.string(),
        basePlanId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(SubscriptionSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdMigratePrices =
  os
    .route({
      method: 'POST',
      path: '/androidpublisher/v3/applications/{packageName}/subscriptions/{productId}/basePlans/{basePlanId}:migratePrices',
      tags: ['monetization'],
      description:
        'Migrates subscribers who are receiving an historical subscription price to the currently-offered price for the specified region. Requests will cause price change notifications to be sent to users who are currently receiving an historical price older than the supplied timestamp. Subscribers who do not agree to the new price will have their subscription ended at the next renewal.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        packageName: z.string(),
        productId: z.string(),
        basePlanId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        regionalPriceMigrations: z
          .array(RegionalPriceMigrationConfigSchema)
          .meta({ description: 'Required. The regional prices to update.' })
          .exactOptional(),
        regionsVersion: RegionsVersionSchema.exactOptional(),
      }),
    )
    .output(MigrateBasePlanPricesResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdArchive = os
  .route({
    method: 'POST',
    path: '/androidpublisher/v3/applications/{packageName}/subscriptions/{productId}:archive',
    tags: ['monetization'],
    description:
      'Archives a subscription. Can only be done if at least one base plan was active in the past, and no base plan is available for new or existing subscribers currently. This action is irreversible, and the subscription ID will remain reserved.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      productId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(SubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariants = os
  .route({
    method: 'GET',
    path: '/androidpublisher/v3/applications/{packageName}/systemApks/{versionCode}/variants',
    tags: ['systemapks'],
    description: 'Returns the list of previously created system APK variants.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      versionCode: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(SystemApksListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariants = os
  .route({
    method: 'POST',
    path: '/androidpublisher/v3/applications/{packageName}/systemApks/{versionCode}/variants',
    tags: ['systemapks'],
    description:
      'Creates an APK which is suitable for inclusion in a system image from an already uploaded Android App Bundle.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      versionCode: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      deviceSpec: DeviceSpecSchema.exactOptional(),
      variantId: z
        .uint32()
        .meta({
          description: 'Output only. The ID of a previously created system APK variant.',
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .output(VariantSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantId = os
  .route({
    method: 'GET',
    path: '/androidpublisher/v3/applications/{packageName}/systemApks/{versionCode}/variants/{variantId}',
    tags: ['systemapks'],
    description: 'Returns a previously created system APK variant.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      packageName: z.string(),
      versionCode: z.string(),
      variantId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(VariantSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantIdDownload =
  os
    .route({
      method: 'GET',
      path: '/androidpublisher/v3/applications/{packageName}/systemApks/{versionCode}/variants/{variantId}:download',
      tags: ['systemapks'],
      description:
        'Downloads a previously created system APK which is suitable for inclusion in a system image.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        packageName: z.string(),
        versionCode: z.string(),
        variantId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidpublisherV3Name = os
  .route({
    method: 'GET',
    path: '/androidpublisher/v3/{name}',
    tags: ['externaltransactions'],
    description: 'Gets an existing external transaction.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(ExternalTransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAndroidpublisherV3Name = os
  .route({
    method: 'DELETE',
    path: '/androidpublisher/v3/{name}',
    tags: ['users'],
    description: 'Removes all access for the user to the given developer account.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAndroidpublisherV3Name = os
  .route({
    method: 'PATCH',
    path: '/androidpublisher/v3/{name}',
    tags: ['users'],
    description: 'Updates access for the user to the developer account.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      updateMask: z.string().exactOptional(),
      accessState: z
        .enum([
          'ACCESS_STATE_UNSPECIFIED',
          'INVITED',
          'INVITATION_EXPIRED',
          'ACCESS_GRANTED',
          'ACCESS_EXPIRED',
        ])
        .meta({
          description: "Output only. The state of the user's access to the Play Console.",
          readOnly: true,
        })
        .exactOptional(),
      developerAccountPermissions: z
        .array(
          z.enum([
            'DEVELOPER_LEVEL_PERMISSION_UNSPECIFIED',
            'CAN_SEE_ALL_APPS',
            'CAN_VIEW_FINANCIAL_DATA_GLOBAL',
            'CAN_MANAGE_PERMISSIONS_GLOBAL',
            'CAN_EDIT_GAMES_GLOBAL',
            'CAN_PUBLISH_GAMES_GLOBAL',
            'CAN_REPLY_TO_REVIEWS_GLOBAL',
            'CAN_MANAGE_PUBLIC_APKS_GLOBAL',
            'CAN_MANAGE_TRACK_APKS_GLOBAL',
            'CAN_MANAGE_TRACK_USERS_GLOBAL',
            'CAN_MANAGE_PUBLIC_LISTING_GLOBAL',
            'CAN_MANAGE_DRAFT_APPS_GLOBAL',
            'CAN_CREATE_MANAGED_PLAY_APPS_GLOBAL',
            'CAN_CHANGE_MANAGED_PLAY_SETTING_GLOBAL',
            'CAN_MANAGE_ORDERS_GLOBAL',
            'CAN_MANAGE_APP_CONTENT_GLOBAL',
          ]),
        )
        .meta({ description: 'Permissions for the user which apply across the developer account.' })
        .exactOptional(),
      email: z
        .string()
        .meta({ description: "Immutable. The user's email address." })
        .exactOptional(),
      expirationTime: z
        .string()
        .meta({
          description:
            "The time at which the user's access expires, if set. When setting this value, it must always be in the future.",
        })
        .exactOptional(),
      grants: z
        .array(GrantSchema)
        .meta({ description: 'Output only. Per-app permissions for the user.', readOnly: true })
        .exactOptional(),
      partial: z
        .boolean()
        .meta({
          description:
            "Output only. Whether there are more permissions for the user that are not represented here. This can happen if the caller does not have permission to manage all apps in the account. This is also `true` if this user is the account owner. If this field is `true`, it should be taken as a signal that this user cannot be fully managed via the API. That is, the API caller is not be able to manage all of the permissions this user holds, either because it doesn't know about them or because the user is the account owner.",
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidpublisherV3NameRefund = os
  .route({
    method: 'POST',
    path: '/androidpublisher/v3/{name}:refund',
    tags: ['externaltransactions'],
    description: 'Refunds or partially refunds an existing external transaction.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      fullRefund: FullRefundSchema.exactOptional(),
      partialRefund: PartialRefundSchema.exactOptional(),
      refundTime: z
        .string()
        .meta({ description: 'Required. The time that the transaction was refunded.' })
        .exactOptional(),
    }),
  )
  .output(ExternalTransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidpublisherV3ParentExternalTransactions = os
  .route({
    method: 'POST',
    path: '/androidpublisher/v3/{parent}/externalTransactions',
    tags: ['externaltransactions'],
    description: 'Creates a new external transaction.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      externalTransactionId: z.string().exactOptional(),
      createTime: z
        .string()
        .meta({
          description:
            'Output only. The time when this transaction was created. This is the time when Google was notified of the transaction.',
          readOnly: true,
        })
        .exactOptional(),
      currentPreTaxAmount: PriceSchema.exactOptional(),
      currentTaxAmount: PriceSchema.exactOptional(),
      oneTimeTransaction: OneTimeExternalTransactionSchema.exactOptional(),
      originalPreTaxAmount: PriceSchema.exactOptional(),
      originalTaxAmount: PriceSchema.exactOptional(),
      packageName: z
        .string()
        .meta({
          description:
            "Output only. The resource name of the external transaction. The package name of the application the inapp products were sold (for example, 'com.some.app').",
          readOnly: true,
        })
        .exactOptional(),
      recurringTransaction: RecurringExternalTransactionSchema.exactOptional(),
      testPurchase: ExternalTransactionTestPurchaseSchema.exactOptional(),
      transactionState: z
        .enum(['TRANSACTION_STATE_UNSPECIFIED', 'TRANSACTION_REPORTED', 'TRANSACTION_CANCELED'])
        .meta({ description: 'Output only. The current state of the transaction.', readOnly: true })
        .exactOptional(),
      transactionTime: z
        .string()
        .meta({ description: 'Required. The time when the transaction was completed.' })
        .exactOptional(),
      userTaxAddress: ExternalTransactionAddressSchema.exactOptional(),
    }),
  )
  .output(ExternalTransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidpublisherV3ParentGrants = os
  .route({
    method: 'POST',
    path: '/androidpublisher/v3/{parent}/grants',
    tags: ['grants'],
    description: 'Grant access for a user to the given package.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      appLevelPermissions: z
        .array(
          z.enum([
            'APP_LEVEL_PERMISSION_UNSPECIFIED',
            'CAN_ACCESS_APP',
            'CAN_VIEW_FINANCIAL_DATA',
            'CAN_MANAGE_PERMISSIONS',
            'CAN_REPLY_TO_REVIEWS',
            'CAN_MANAGE_PUBLIC_APKS',
            'CAN_MANAGE_TRACK_APKS',
            'CAN_MANAGE_TRACK_USERS',
            'CAN_MANAGE_PUBLIC_LISTING',
            'CAN_MANAGE_DRAFT_APPS',
            'CAN_MANAGE_ORDERS',
            'CAN_MANAGE_APP_CONTENT',
          ]),
        )
        .meta({ description: 'The permissions granted to the user for this app.' })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'Required. Resource name for this grant, following the pattern "developers/{developer}/users/{email}/grants/{package_name}". If this grant is for a draft app, the app ID will be used in this resource name instead of the package name.',
        })
        .exactOptional(),
      packageName: z
        .string()
        .meta({
          description: 'Immutable. The package name of the app. This will be empty for draft apps.',
        })
        .exactOptional(),
    }),
  )
  .output(GrantSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidpublisherV3ParentUsers = os
  .route({
    method: 'GET',
    path: '/androidpublisher/v3/{parent}/users',
    tags: ['users'],
    description: 'Lists all users with access to a developer account.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidpublisherV3ParentUsers = os
  .route({
    method: 'POST',
    path: '/androidpublisher/v3/{parent}/users',
    tags: ['users'],
    description: 'Grant access for a user to the given developer account.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      accessState: z
        .enum([
          'ACCESS_STATE_UNSPECIFIED',
          'INVITED',
          'INVITATION_EXPIRED',
          'ACCESS_GRANTED',
          'ACCESS_EXPIRED',
        ])
        .meta({
          description: "Output only. The state of the user's access to the Play Console.",
          readOnly: true,
        })
        .exactOptional(),
      developerAccountPermissions: z
        .array(
          z.enum([
            'DEVELOPER_LEVEL_PERMISSION_UNSPECIFIED',
            'CAN_SEE_ALL_APPS',
            'CAN_VIEW_FINANCIAL_DATA_GLOBAL',
            'CAN_MANAGE_PERMISSIONS_GLOBAL',
            'CAN_EDIT_GAMES_GLOBAL',
            'CAN_PUBLISH_GAMES_GLOBAL',
            'CAN_REPLY_TO_REVIEWS_GLOBAL',
            'CAN_MANAGE_PUBLIC_APKS_GLOBAL',
            'CAN_MANAGE_TRACK_APKS_GLOBAL',
            'CAN_MANAGE_TRACK_USERS_GLOBAL',
            'CAN_MANAGE_PUBLIC_LISTING_GLOBAL',
            'CAN_MANAGE_DRAFT_APPS_GLOBAL',
            'CAN_CREATE_MANAGED_PLAY_APPS_GLOBAL',
            'CAN_CHANGE_MANAGED_PLAY_SETTING_GLOBAL',
            'CAN_MANAGE_ORDERS_GLOBAL',
            'CAN_MANAGE_APP_CONTENT_GLOBAL',
          ]),
        )
        .meta({ description: 'Permissions for the user which apply across the developer account.' })
        .exactOptional(),
      email: z
        .string()
        .meta({ description: "Immutable. The user's email address." })
        .exactOptional(),
      expirationTime: z
        .string()
        .meta({
          description:
            "The time at which the user's access expires, if set. When setting this value, it must always be in the future.",
        })
        .exactOptional(),
      grants: z
        .array(GrantSchema)
        .meta({ description: 'Output only. Per-app permissions for the user.', readOnly: true })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'Required. Resource name for this user, following the pattern "developers/{developer}/users/{email}".',
        })
        .exactOptional(),
      partial: z
        .boolean()
        .meta({
          description:
            "Output only. Whether there are more permissions for the user that are not represented here. This can happen if the caller does not have permission to manage all apps in the account. This is also `true` if this user is the account owner. If this field is `true`, it should be taken as a signal that this user cannot be fully managed via the API. That is, the API caller is not be able to manage all of the permissions this user holds, either because it doesn't know about them or because the user is the account owner.",
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      packageName: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      packageName: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      packageName: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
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
    type({
      packageName: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'allowUnknownDevices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'deviceGroups?': type(DeviceGroupSchema)
        .array()
        .describe('Definition of device groups for the app.'),
      'deviceTierConfigId?': type('string').describe('Output only. The device tier config ID.'),
      'deviceTierSet?': DeviceTierSetSchema,
      'userCountrySets?': type(UserCountrySetSchema)
        .array()
        .describe('Definition of user country sets for the app.'),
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
    type({
      packageName: type('string'),
      deviceTierConfigId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      packageName: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'expiryTimeSeconds?': type('string').describe(
        'Output only. The time (as seconds since Epoch) at which the edit will expire and will be no longer valid for use.',
      ),
      'id?': type('string').describe(
        'Output only. Identifier of the edit. Can be used in subsequent API calls.',
      ),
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
    type({
      packageName: type('string'),
      editId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      packageName: type('string'),
      editId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      packageName: type('string'),
      editId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      packageName: type('string'),
      editId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      packageName: type('string'),
      editId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'externallyHostedApk?': ExternallyHostedApkSchema,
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
      type({
        packageName: type('string'),
        editId: type('string'),
        apkVersionCode: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        deobfuscationFileType: type(
          "'deobfuscationFileTypeUnspecified' | 'proguard' | 'nativeCode'",
        ),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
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
      type({
        packageName: type('string'),
        editId: type('string'),
        apkVersionCode: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        expansionFileType: type("'expansionFileTypeUnspecified' | 'main' | 'patch'"),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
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
      type({
        packageName: type('string'),
        editId: type('string'),
        apkVersionCode: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        expansionFileType: type("'expansionFileTypeUnspecified' | 'main' | 'patch'"),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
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
      type({
        packageName: type('string'),
        editId: type('string'),
        apkVersionCode: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        expansionFileType: type("'expansionFileTypeUnspecified' | 'main' | 'patch'"),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'fileSize?': type('string').describe(
          "If set, this field indicates that this APK has an expansion file uploaded to it: this APK does not reference another APK's expansion file. The field's value is the size of the uploaded expansion file in bytes.",
        ),
        'referencesVersion?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          "If set, this APK's expansion file references another APK's expansion file. The file_size field will not be set.",
        ),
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
      type({
        packageName: type('string'),
        editId: type('string'),
        apkVersionCode: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        expansionFileType: type("'expansionFileTypeUnspecified' | 'main' | 'patch'"),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'fileSize?': type('string').describe(
          "If set, this field indicates that this APK has an expansion file uploaded to it: this APK does not reference another APK's expansion file. The field's value is the size of the uploaded expansion file in bytes.",
        ),
        'referencesVersion?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          "If set, this APK's expansion file references another APK's expansion file. The file_size field will not be set.",
        ),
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
    type({
      packageName: type('string'),
      editId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      packageName: type('string'),
      editId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'ackBundleInstallationWarning?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'deviceTierConfigId?': type('string'),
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
    type({
      packageName: type('string'),
      editId: type('string'),
      track: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      packageName: type('string'),
      editId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      packageName: type('string'),
      editId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'contactEmail?': type('string').describe('The user-visible support email for this app.'),
      'contactPhone?': type('string').describe(
        'The user-visible support telephone number for this app.',
      ),
      'contactWebsite?': type('string').describe('The user-visible website for this app.'),
      'defaultLanguage?': type('string').describe(
        'Default language code, in BCP 47 format (eg "en-US").',
      ),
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
    type({
      packageName: type('string'),
      editId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'contactEmail?': type('string').describe('The user-visible support email for this app.'),
      'contactPhone?': type('string').describe(
        'The user-visible support telephone number for this app.',
      ),
      'contactWebsite?': type('string').describe('The user-visible website for this app.'),
      'defaultLanguage?': type('string').describe(
        'Default language code, in BCP 47 format (eg "en-US").',
      ),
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
    type({
      packageName: type('string'),
      editId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      packageName: type('string'),
      editId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      packageName: type('string'),
      editId: type('string'),
      language: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      packageName: type('string'),
      editId: type('string'),
      language: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'fullDescription?': type('string').describe('Full description of the app.'),
      'shortDescription?': type('string').describe('Short description of the app.'),
      'title?': type('string').describe('Localized title of the app.'),
      'video?': type('string').describe('URL of a promotional YouTube video for the app.'),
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
    type({
      packageName: type('string'),
      editId: type('string'),
      language: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      packageName: type('string'),
      editId: type('string'),
      language: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'fullDescription?': type('string').describe('Full description of the app.'),
      'shortDescription?': type('string').describe('Short description of the app.'),
      'title?': type('string').describe('Localized title of the app.'),
      'video?': type('string').describe('URL of a promotional YouTube video for the app.'),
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
    type({
      packageName: type('string'),
      editId: type('string'),
      language: type('string'),
      imageType: type(
        "'appImageTypeUnspecified' | 'phoneScreenshots' | 'sevenInchScreenshots' | 'tenInchScreenshots' | 'tvScreenshots' | 'wearScreenshots' | 'icon' | 'featureGraphic' | 'tvBanner'",
      ),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      packageName: type('string'),
      editId: type('string'),
      language: type('string'),
      imageType: type(
        "'appImageTypeUnspecified' | 'phoneScreenshots' | 'sevenInchScreenshots' | 'tenInchScreenshots' | 'tvScreenshots' | 'wearScreenshots' | 'icon' | 'featureGraphic' | 'tvBanner'",
      ),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
      type({
        packageName: type('string'),
        editId: type('string'),
        language: type('string'),
        imageType: type(
          "'appImageTypeUnspecified' | 'phoneScreenshots' | 'sevenInchScreenshots' | 'tenInchScreenshots' | 'tvScreenshots' | 'wearScreenshots' | 'icon' | 'featureGraphic' | 'tvBanner'",
        ),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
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
      type({
        packageName: type('string'),
        editId: type('string'),
        language: type('string'),
        imageType: type(
          "'appImageTypeUnspecified' | 'phoneScreenshots' | 'sevenInchScreenshots' | 'tenInchScreenshots' | 'tvScreenshots' | 'wearScreenshots' | 'icon' | 'featureGraphic' | 'tvBanner'",
        ),
        imageId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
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
    type({
      packageName: type('string'),
      editId: type('string'),
      track: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      packageName: type('string'),
      editId: type('string'),
      track: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'googleGroups?': type('string[]').describe('All testing Google Groups, as email addresses.'),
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
    type({
      packageName: type('string'),
      editId: type('string'),
      track: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'googleGroups?': type('string[]').describe('All testing Google Groups, as email addresses.'),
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
    type({
      packageName: type('string'),
      editId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      packageName: type('string'),
      editId: type('string'),
      track: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      packageName: type('string'),
      editId: type('string'),
      track: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'releases?': type(TrackReleaseSchema)
        .array()
        .describe(
          'In a read request, represents all active releases in the track. In an update request, represents desired changes.',
        ),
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
    type({
      packageName: type('string'),
      editId: type('string'),
      track: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'releases?': type(TrackReleaseSchema)
        .array()
        .describe(
          'In a read request, represents all active releases in the track. In an update request, represents desired changes.',
        ),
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
    type({
      packageName: type('string'),
      editId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'changesNotSentForReview?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    type({
      packageName: type('string'),
      editId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      packageName: type('string'),
      versionCode: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
      type({
        packageName: type('string'),
        versionCode: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        downloadId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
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
    type({
      packageName: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startIndex?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'token?': type('string'),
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
    type({
      packageName: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'autoConvertMissingPrices?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'defaultLanguage?': type('string').describe(
        'Default language of the localized data, as defined by BCP-47. e.g. "en-US".',
      ),
      'defaultPrice?': PriceSchema,
      'gracePeriod?': type('string').describe(
        'Grace period of the subscription, specified in ISO 8601 format. Allows developers to give their subscribers a grace period when the payment for the new recurrence period is declined. Acceptable values are P0D (zero days), P3D (three days), P7D (seven days), P14D (14 days), and P30D (30 days).',
      ),
      'listings?': type({ '[string]': InAppProductListingSchema }).describe(
        'List of localized title and description data. Map key is the language of the localized data, as defined by BCP-47, e.g. "en-US".',
      ),
      'managedProductTaxesAndComplianceSettings?': ManagedProductTaxAndComplianceSettingsSchema,
      'prices?': type({ '[string]': PriceSchema }).describe(
        'Prices per buyer region. None of these can be zero, as in-app products are never free. Map key is region code, as defined by ISO 3166-2.',
      ),
      'purchaseType?': type("'purchaseTypeUnspecified' | 'managedUser' | 'subscription'").describe(
        'The type of the product, e.g. a recurring subscription.',
      ),
      'sku?': type('string').describe(
        'Stock-keeping-unit (SKU) of the product, unique within an app.',
      ),
      'status?': type("'statusUnspecified' | 'active' | 'inactive'").describe(
        "The status of the product, e.g. whether it's active.",
      ),
      'subscriptionPeriod?': type('string').describe(
        'Subscription period, specified in ISO 8601 format. Acceptable values are P1W (one week), P1M (one month), P3M (three months), P6M (six months), and P1Y (one year).',
      ),
      'subscriptionTaxesAndComplianceSettings?': SubscriptionTaxAndComplianceSettingsSchema,
      'trialPeriod?': type('string').describe(
        'Trial period, specified in ISO 8601 format. Acceptable values are anything between P7D (seven days) and P999D (999 days).',
      ),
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
    type({
      packageName: type('string'),
      sku: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      packageName: type('string'),
      sku: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'allowMissing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'autoConvertMissingPrices?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'defaultLanguage?': type('string').describe(
        'Default language of the localized data, as defined by BCP-47. e.g. "en-US".',
      ),
      'defaultPrice?': PriceSchema,
      'gracePeriod?': type('string').describe(
        'Grace period of the subscription, specified in ISO 8601 format. Allows developers to give their subscribers a grace period when the payment for the new recurrence period is declined. Acceptable values are P0D (zero days), P3D (three days), P7D (seven days), P14D (14 days), and P30D (30 days).',
      ),
      'listings?': type({ '[string]': InAppProductListingSchema }).describe(
        'List of localized title and description data. Map key is the language of the localized data, as defined by BCP-47, e.g. "en-US".',
      ),
      'managedProductTaxesAndComplianceSettings?': ManagedProductTaxAndComplianceSettingsSchema,
      'prices?': type({ '[string]': PriceSchema }).describe(
        'Prices per buyer region. None of these can be zero, as in-app products are never free. Map key is region code, as defined by ISO 3166-2.',
      ),
      'purchaseType?': type("'purchaseTypeUnspecified' | 'managedUser' | 'subscription'").describe(
        'The type of the product, e.g. a recurring subscription.',
      ),
      'status?': type("'statusUnspecified' | 'active' | 'inactive'").describe(
        "The status of the product, e.g. whether it's active.",
      ),
      'subscriptionPeriod?': type('string').describe(
        'Subscription period, specified in ISO 8601 format. Acceptable values are P1W (one week), P1M (one month), P3M (three months), P6M (six months), and P1Y (one year).',
      ),
      'subscriptionTaxesAndComplianceSettings?': SubscriptionTaxAndComplianceSettingsSchema,
      'trialPeriod?': type('string').describe(
        'Trial period, specified in ISO 8601 format. Acceptable values are anything between P7D (seven days) and P999D (999 days).',
      ),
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
    type({
      packageName: type('string'),
      sku: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      packageName: type('string'),
      sku: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'autoConvertMissingPrices?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'defaultLanguage?': type('string').describe(
        'Default language of the localized data, as defined by BCP-47. e.g. "en-US".',
      ),
      'defaultPrice?': PriceSchema,
      'gracePeriod?': type('string').describe(
        'Grace period of the subscription, specified in ISO 8601 format. Allows developers to give their subscribers a grace period when the payment for the new recurrence period is declined. Acceptable values are P0D (zero days), P3D (three days), P7D (seven days), P14D (14 days), and P30D (30 days).',
      ),
      'listings?': type({ '[string]': InAppProductListingSchema }).describe(
        'List of localized title and description data. Map key is the language of the localized data, as defined by BCP-47, e.g. "en-US".',
      ),
      'managedProductTaxesAndComplianceSettings?': ManagedProductTaxAndComplianceSettingsSchema,
      'prices?': type({ '[string]': PriceSchema }).describe(
        'Prices per buyer region. None of these can be zero, as in-app products are never free. Map key is region code, as defined by ISO 3166-2.',
      ),
      'purchaseType?': type("'purchaseTypeUnspecified' | 'managedUser' | 'subscription'").describe(
        'The type of the product, e.g. a recurring subscription.',
      ),
      'status?': type("'statusUnspecified' | 'active' | 'inactive'").describe(
        "The status of the product, e.g. whether it's active.",
      ),
      'subscriptionPeriod?': type('string').describe(
        'Subscription period, specified in ISO 8601 format. Acceptable values are P1W (one week), P1M (one month), P3M (three months), P6M (six months), and P1Y (one year).',
      ),
      'subscriptionTaxesAndComplianceSettings?': SubscriptionTaxAndComplianceSettingsSchema,
      'trialPeriod?': type('string').describe(
        'Trial period, specified in ISO 8601 format. Acceptable values are anything between P7D (seven days) and P999D (999 days).',
      ),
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
    type({
      packageName: type('string'),
      orderId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'revoke?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      packageName: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'price?': MoneySchema,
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
    type({
      packageName: type('string'),
      productId: type('string'),
      token: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
      type({
        packageName: type('string'),
        productId: type('string'),
        token: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'developerPayload?': type('string').describe('Payload to attach to the purchase.'),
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
      type({
        packageName: type('string'),
        productId: type('string'),
        token: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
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
      type({
        packageName: type('string'),
        subscriptionId: type('string'),
        token: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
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
      type({
        packageName: type('string'),
        subscriptionId: type('string'),
        token: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'developerPayload?': type('string').describe('Payload to attach to the purchase.'),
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
      type({
        packageName: type('string'),
        subscriptionId: type('string'),
        token: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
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
      type({
        packageName: type('string'),
        subscriptionId: type('string'),
        token: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'deferralInfo?': SubscriptionDeferralInfoSchema,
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
      type({
        packageName: type('string'),
        subscriptionId: type('string'),
        token: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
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
      type({
        packageName: type('string'),
        subscriptionId: type('string'),
        token: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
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
    type({
      packageName: type('string'),
      token: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      packageName: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'endTime?': type('string'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startIndex?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startTime?': type('string'),
      'token?': type('string'),
      'type?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      packageName: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startIndex?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'token?': type('string'),
      'translationLanguage?': type('string'),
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
    type({
      packageName: type('string'),
      reviewId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'translationLanguage?': type('string'),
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
    type({
      packageName: type('string'),
      reviewId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'replyText?': type('string').describe(
        'The text to set as the reply. Replies of more than approximately 350 characters will be rejected. HTML tags will be stripped.',
      ),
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
    type({
      packageName: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'showArchived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      packageName: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'productId?': type('string'),
      'regionsVersion.version?': type('string'),
      'archived?': type('boolean').describe(
        'Output only. Whether this subscription is archived. Archived subscriptions are not available to any subscriber any longer, cannot be updated, and are not returned in list requests unless the show archived flag is passed in.',
      ),
      'basePlans?': type(BasePlanSchema)
        .array()
        .describe(
          'The set of base plans for this subscription. Represents the prices and duration of the subscription if no other offers apply.',
        ),
      'listings?': type(SubscriptionListingSchema)
        .array()
        .describe(
          'Required. List of localized listings for this subscription. Must contain at least an entry for the default language of the parent app.',
        ),
      'taxAndComplianceSettings?': SubscriptionTaxAndComplianceSettingsSchema,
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
    type({
      packageName: type('string'),
      productId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      packageName: type('string'),
      productId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      packageName: type('string'),
      productId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'regionsVersion.version?': type('string'),
      'updateMask?': type('string'),
      'archived?': type('boolean').describe(
        'Output only. Whether this subscription is archived. Archived subscriptions are not available to any subscriber any longer, cannot be updated, and are not returned in list requests unless the show archived flag is passed in.',
      ),
      'basePlans?': type(BasePlanSchema)
        .array()
        .describe(
          'The set of base plans for this subscription. Represents the prices and duration of the subscription if no other offers apply.',
        ),
      'listings?': type(SubscriptionListingSchema)
        .array()
        .describe(
          'Required. List of localized listings for this subscription. Must contain at least an entry for the default language of the parent app.',
        ),
      'taxAndComplianceSettings?': SubscriptionTaxAndComplianceSettingsSchema,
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
      type({
        packageName: type('string'),
        productId: type('string'),
        basePlanId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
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
      type({
        packageName: type('string'),
        productId: type('string'),
        basePlanId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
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
      type({
        packageName: type('string'),
        productId: type('string'),
        basePlanId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'offerId?': type('string'),
        'regionsVersion.version?': type('string'),
        'offerTags?': type(OfferTagSchema)
          .array()
          .describe(
            'List of up to 20 custom tags specified for this offer, and returned to the app through the billing library.',
          ),
        'otherRegionsConfig?': OtherRegionsSubscriptionOfferConfigSchema,
        'phases?': type(SubscriptionOfferPhaseSchema)
          .array()
          .describe(
            'Required. The phases of this subscription offer. Must contain at least one entry, and may contain at most five. Users will always receive all these phases in the specified order. Phases may not be added, removed, or reordered after initial creation.',
          ),
        'regionalConfigs?': type(RegionalSubscriptionOfferConfigSchema)
          .array()
          .describe(
            'Required. The region-specific configuration of this offer. Must contain at least one entry.',
          ),
        'state?': type("'STATE_UNSPECIFIED' | 'DRAFT' | 'ACTIVE' | 'INACTIVE'").describe(
          'Output only. The current state of this offer. Can be changed using Activate and Deactivate actions. NB: the base plan state supersedes this state, so an active offer may not be available if the base plan is not active.',
        ),
        'targeting?': SubscriptionOfferTargetingSchema,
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
      type({
        packageName: type('string'),
        productId: type('string'),
        basePlanId: type('string'),
        offerId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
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
      type({
        packageName: type('string'),
        productId: type('string'),
        basePlanId: type('string'),
        offerId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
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
      type({
        packageName: type('string'),
        productId: type('string'),
        basePlanId: type('string'),
        offerId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'regionsVersion.version?': type('string'),
        'updateMask?': type('string'),
        'offerTags?': type(OfferTagSchema)
          .array()
          .describe(
            'List of up to 20 custom tags specified for this offer, and returned to the app through the billing library.',
          ),
        'otherRegionsConfig?': OtherRegionsSubscriptionOfferConfigSchema,
        'phases?': type(SubscriptionOfferPhaseSchema)
          .array()
          .describe(
            'Required. The phases of this subscription offer. Must contain at least one entry, and may contain at most five. Users will always receive all these phases in the specified order. Phases may not be added, removed, or reordered after initial creation.',
          ),
        'regionalConfigs?': type(RegionalSubscriptionOfferConfigSchema)
          .array()
          .describe(
            'Required. The region-specific configuration of this offer. Must contain at least one entry.',
          ),
        'state?': type("'STATE_UNSPECIFIED' | 'DRAFT' | 'ACTIVE' | 'INACTIVE'").describe(
          'Output only. The current state of this offer. Can be changed using Activate and Deactivate actions. NB: the base plan state supersedes this state, so an active offer may not be available if the base plan is not active.',
        ),
        'targeting?': SubscriptionOfferTargetingSchema,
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
      type({
        packageName: type('string'),
        productId: type('string'),
        basePlanId: type('string'),
        offerId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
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
      type({
        packageName: type('string'),
        productId: type('string'),
        basePlanId: type('string'),
        offerId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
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
      type({
        packageName: type('string'),
        productId: type('string'),
        basePlanId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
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
      type({
        packageName: type('string'),
        productId: type('string'),
        basePlanId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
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
      type({
        packageName: type('string'),
        productId: type('string'),
        basePlanId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'regionalPriceMigrations?': type(RegionalPriceMigrationConfigSchema)
          .array()
          .describe('Required. The regional prices to update.'),
        'regionsVersion?': RegionsVersionSchema,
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
    type({
      packageName: type('string'),
      productId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      packageName: type('string'),
      versionCode: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      packageName: type('string'),
      versionCode: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'deviceSpec?': DeviceSpecSchema,
      'variantId?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
        'Output only. The ID of a previously created system APK variant.',
      ),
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
    type({
      packageName: type('string'),
      versionCode: type('string'),
      variantId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
      type({
        packageName: type('string'),
        versionCode: type('string'),
        variantId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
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
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'updateMask?': type('string'),
      'accessState?': type(
        "'ACCESS_STATE_UNSPECIFIED' | 'INVITED' | 'INVITATION_EXPIRED' | 'ACCESS_GRANTED' | 'ACCESS_EXPIRED'",
      ).describe("Output only. The state of the user's access to the Play Console."),
      'developerAccountPermissions?': type(
        "'DEVELOPER_LEVEL_PERMISSION_UNSPECIFIED' | 'CAN_SEE_ALL_APPS' | 'CAN_VIEW_FINANCIAL_DATA_GLOBAL' | 'CAN_MANAGE_PERMISSIONS_GLOBAL' | 'CAN_EDIT_GAMES_GLOBAL' | 'CAN_PUBLISH_GAMES_GLOBAL' | 'CAN_REPLY_TO_REVIEWS_GLOBAL' | 'CAN_MANAGE_PUBLIC_APKS_GLOBAL' | 'CAN_MANAGE_TRACK_APKS_GLOBAL' | 'CAN_MANAGE_TRACK_USERS_GLOBAL' | 'CAN_MANAGE_PUBLIC_LISTING_GLOBAL' | 'CAN_MANAGE_DRAFT_APPS_GLOBAL' | 'CAN_CREATE_MANAGED_PLAY_APPS_GLOBAL' | 'CAN_CHANGE_MANAGED_PLAY_SETTING_GLOBAL' | 'CAN_MANAGE_ORDERS_GLOBAL' | 'CAN_MANAGE_APP_CONTENT_GLOBAL'",
      )
        .array()
        .describe('Permissions for the user which apply across the developer account.'),
      'email?': type('string').describe("Immutable. The user's email address."),
      'expirationTime?': type('string').describe(
        "The time at which the user's access expires, if set. When setting this value, it must always be in the future.",
      ),
      'grants?': type(GrantSchema)
        .array()
        .describe('Output only. Per-app permissions for the user.'),
      'partial?': type('boolean').describe(
        "Output only. Whether there are more permissions for the user that are not represented here. This can happen if the caller does not have permission to manage all apps in the account. This is also `true` if this user is the account owner. If this field is `true`, it should be taken as a signal that this user cannot be fully managed via the API. That is, the API caller is not be able to manage all of the permissions this user holds, either because it doesn't know about them or because the user is the account owner.",
      ),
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
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'fullRefund?': FullRefundSchema,
      'partialRefund?': PartialRefundSchema,
      'refundTime?': type('string').describe(
        'Required. The time that the transaction was refunded.',
      ),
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
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'externalTransactionId?': type('string'),
      'createTime?': type('string').describe(
        'Output only. The time when this transaction was created. This is the time when Google was notified of the transaction.',
      ),
      'currentPreTaxAmount?': PriceSchema,
      'currentTaxAmount?': PriceSchema,
      'oneTimeTransaction?': OneTimeExternalTransactionSchema,
      'originalPreTaxAmount?': PriceSchema,
      'originalTaxAmount?': PriceSchema,
      'packageName?': type('string').describe(
        "Output only. The resource name of the external transaction. The package name of the application the inapp products were sold (for example, 'com.some.app').",
      ),
      'recurringTransaction?': RecurringExternalTransactionSchema,
      'testPurchase?': ExternalTransactionTestPurchaseSchema,
      'transactionState?': type(
        "'TRANSACTION_STATE_UNSPECIFIED' | 'TRANSACTION_REPORTED' | 'TRANSACTION_CANCELED'",
      ).describe('Output only. The current state of the transaction.'),
      'transactionTime?': type('string').describe(
        'Required. The time when the transaction was completed.',
      ),
      'userTaxAddress?': ExternalTransactionAddressSchema,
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
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'appLevelPermissions?': type(
        "'APP_LEVEL_PERMISSION_UNSPECIFIED' | 'CAN_ACCESS_APP' | 'CAN_VIEW_FINANCIAL_DATA' | 'CAN_MANAGE_PERMISSIONS' | 'CAN_REPLY_TO_REVIEWS' | 'CAN_MANAGE_PUBLIC_APKS' | 'CAN_MANAGE_TRACK_APKS' | 'CAN_MANAGE_TRACK_USERS' | 'CAN_MANAGE_PUBLIC_LISTING' | 'CAN_MANAGE_DRAFT_APPS' | 'CAN_MANAGE_ORDERS' | 'CAN_MANAGE_APP_CONTENT'",
      )
        .array()
        .describe('The permissions granted to the user for this app.'),
      'name?': type('string').describe(
        'Required. Resource name for this grant, following the pattern "developers/{developer}/users/{email}/grants/{package_name}". If this grant is for a draft app, the app ID will be used in this resource name instead of the package name.',
      ),
      'packageName?': type('string').describe(
        'Immutable. The package name of the app. This will be empty for draft apps.',
      ),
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
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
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
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'accessState?': type(
        "'ACCESS_STATE_UNSPECIFIED' | 'INVITED' | 'INVITATION_EXPIRED' | 'ACCESS_GRANTED' | 'ACCESS_EXPIRED'",
      ).describe("Output only. The state of the user's access to the Play Console."),
      'developerAccountPermissions?': type(
        "'DEVELOPER_LEVEL_PERMISSION_UNSPECIFIED' | 'CAN_SEE_ALL_APPS' | 'CAN_VIEW_FINANCIAL_DATA_GLOBAL' | 'CAN_MANAGE_PERMISSIONS_GLOBAL' | 'CAN_EDIT_GAMES_GLOBAL' | 'CAN_PUBLISH_GAMES_GLOBAL' | 'CAN_REPLY_TO_REVIEWS_GLOBAL' | 'CAN_MANAGE_PUBLIC_APKS_GLOBAL' | 'CAN_MANAGE_TRACK_APKS_GLOBAL' | 'CAN_MANAGE_TRACK_USERS_GLOBAL' | 'CAN_MANAGE_PUBLIC_LISTING_GLOBAL' | 'CAN_MANAGE_DRAFT_APPS_GLOBAL' | 'CAN_CREATE_MANAGED_PLAY_APPS_GLOBAL' | 'CAN_CHANGE_MANAGED_PLAY_SETTING_GLOBAL' | 'CAN_MANAGE_ORDERS_GLOBAL' | 'CAN_MANAGE_APP_CONTENT_GLOBAL'",
      )
        .array()
        .describe('Permissions for the user which apply across the developer account.'),
      'email?': type('string').describe("Immutable. The user's email address."),
      'expirationTime?': type('string').describe(
        "The time at which the user's access expires, if set. When setting this value, it must always be in the future.",
      ),
      'grants?': type(GrantSchema)
        .array()
        .describe('Output only. Per-app permissions for the user.'),
      'name?': type('string').describe(
        'Required. Resource name for this user, following the pattern "developers/{developer}/users/{email}".',
      ),
      'partial?': type('boolean').describe(
        "Output only. Whether there are more permissions for the user that are not represented here. This can happen if the caller does not have permission to manage all apps in the account. This is also `true` if this user is the account owner. If this field is `true`, it should be taken as a signal that this user cannot be fully managed via the API. That is, the API caller is not be able to manage all of the permissions this user holds, either because it doesn't know about them or because the user is the account owner.",
      ),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

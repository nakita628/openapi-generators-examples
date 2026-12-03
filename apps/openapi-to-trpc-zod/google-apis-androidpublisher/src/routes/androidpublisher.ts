import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const androidpublisherRouter = t.router({
  postAndroidpublisherV3ApplicationsInternalappsharingPackageNameArtifactsApk: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
      }),
    )
    .output(InternalAppSharingArtifactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsInternalappsharingPackageNameArtifactsBundle: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
      }),
    )
    .output(InternalAppSharingArtifactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigs: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListDeviceTierConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigs: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        allowUnknownDevices: z.boolean().exactOptional(),
        deviceGroups: z
          .array(DeviceGroupSchema)
          .meta({ description: 'Definition of device groups for the app.' })
          .exactOptional(),
        deviceTierConfigId: z
          .string()
          .meta({ description: 'Output only. The device tier config ID.', readOnly: true })
          .exactOptional(),
        deviceTierSet: DeviceTierSetSchema.meta({
          description: 'Definition of the set of device tiers for the app.',
        }).exactOptional(),
        userCountrySets: z
          .array(UserCountrySetSchema)
          .meta({ description: 'Definition of user country sets for the app.' })
          .exactOptional(),
      }),
    )
    .output(DeviceTierConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsDeviceTierConfigId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        deviceTierConfigId: z.string(),
      }),
    )
    .output(DeviceTierConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameEdits: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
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
            description:
              'Output only. Identifier of the edit. Can be used in subsequent API calls.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(AppEditSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        editId: z.string(),
      }),
    )
    .output(AppEditSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidpublisherV3ApplicationsPackageNameEditsEditId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        editId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApks: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        editId: z.string(),
      }),
    )
    .output(ApksListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApks: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        editId: z.string(),
      }),
    )
    .output(ApkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksExternallyHosted: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        editId: z.string(),
        externallyHostedApk: ExternallyHostedApkSchema.meta({
          description: 'The definition of the externally-hosted APK and where it is located.',
        }).exactOptional(),
      }),
    )
    .output(ApksAddExternallyHostedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeDeobfuscationFilesDeobfuscationFileType:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          packageName: z.string(),
          editId: z.string(),
          apkVersionCode: z.int(),
          deobfuscationFileType: z.enum([
            'deobfuscationFileTypeUnspecified',
            'proguard',
            'nativeCode',
          ]),
        }),
      )
      .output(DeobfuscationFilesUploadResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileType:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          packageName: z.string(),
          editId: z.string(),
          apkVersionCode: z.int(),
          expansionFileType: z.enum(['expansionFileTypeUnspecified', 'main', 'patch']),
        }),
      )
      .output(ExpansionFileSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileType:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          packageName: z.string(),
          editId: z.string(),
          apkVersionCode: z.int(),
          expansionFileType: z.enum(['expansionFileTypeUnspecified', 'main', 'patch']),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileType:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          packageName: z.string(),
          editId: z.string(),
          apkVersionCode: z.int(),
          expansionFileType: z.enum(['expansionFileTypeUnspecified', 'main', 'patch']),
        }),
      )
      .output(ExpansionFilesUploadResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileType:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          packageName: z.string(),
          editId: z.string(),
          apkVersionCode: z.int(),
          expansionFileType: z.enum(['expansionFileTypeUnspecified', 'main', 'patch']),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundles: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        editId: z.string(),
      }),
    )
    .output(BundlesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundles: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        editId: z.string(),
        ackBundleInstallationWarning: z.boolean().exactOptional(),
        deviceTierConfigId: z.string().exactOptional(),
      }),
    )
    .output(BundleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdCountryAvailabilityTrack: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        editId: z.string(),
        track: z.string(),
      }),
    )
    .output(TrackCountryAvailabilitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetails: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        editId: z.string(),
      }),
    )
    .output(AppDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetails: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        editId: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetails: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        editId: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListings: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        editId: z.string(),
      }),
    )
    .output(ListingsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListings: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        editId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguage: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        editId: z.string(),
        language: z.string(),
      }),
    )
    .output(ListingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguage: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        editId: z.string(),
        language: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguage: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        editId: z.string(),
        language: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguage: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        editId: z.string(),
        language: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageType: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      }),
    )
    .output(ImagesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageType: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      }),
    )
    .output(ImagesUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageType: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      }),
    )
    .output(ImagesDeleteAllResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeImageId:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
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
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrack: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        editId: z.string(),
        track: z.string(),
      }),
    )
    .output(TestersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrack: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        editId: z.string(),
        track: z.string(),
        googleGroups: z
          .array(z.string())
          .meta({ description: 'All testing Google Groups, as email addresses.' })
          .exactOptional(),
      }),
    )
    .output(TestersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrack: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        editId: z.string(),
        track: z.string(),
        googleGroups: z
          .array(z.string())
          .meta({ description: 'All testing Google Groups, as email addresses.' })
          .exactOptional(),
      }),
    )
    .output(TestersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracks: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        editId: z.string(),
      }),
    )
    .output(TracksListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrack: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        editId: z.string(),
        track: z.string(),
      }),
    )
    .output(TrackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrack: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        editId: z.string(),
        track: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrack: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        editId: z.string(),
        track: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdCommit: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        editId: z.string(),
        changesNotSentForReview: z.boolean().exactOptional(),
      }),
    )
    .output(AppEditSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdValidate: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        editId: z.string(),
      }),
    )
    .output(AppEditSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCode: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        versionCode: z.int(),
      }),
    )
    .output(GeneratedApksListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCodeDownloadsDownloadIdDownload:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          packageName: z.string(),
          versionCode: z.int(),
          downloadId: z.string(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidpublisherV3ApplicationsPackageNameInappproducts: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        maxResults: z.int().exactOptional(),
        startIndex: z.int().exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(InappproductsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameInappproducts: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        autoConvertMissingPrices: z.boolean().exactOptional(),
        defaultLanguage: z
          .string()
          .meta({
            description:
              'Default language of the localized data, as defined by BCP-47. e.g. "en-US".',
          })
          .exactOptional(),
        defaultPrice: PriceSchema.meta({
          description:
            "Default price. Cannot be zero, as in-app products are never free. Always in the developer's Checkout merchant currency.",
        }).exactOptional(),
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
        managedProductTaxesAndComplianceSettings: ManagedProductTaxAndComplianceSettingsSchema.meta(
          {
            description:
              'Details about taxes and legal compliance. Only applicable to managed products.',
          },
        ).exactOptional(),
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
        subscriptionTaxesAndComplianceSettings: SubscriptionTaxAndComplianceSettingsSchema.meta({
          description:
            'Details about taxes and legal compliance. Only applicable to subscription products.',
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameInappproductsSku: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        sku: z.string(),
      }),
    )
    .output(InAppProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidpublisherV3ApplicationsPackageNameInappproductsSku: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        sku: z.string(),
        allowMissing: z.boolean().exactOptional(),
        autoConvertMissingPrices: z.boolean().exactOptional(),
        defaultLanguage: z
          .string()
          .meta({
            description:
              'Default language of the localized data, as defined by BCP-47. e.g. "en-US".',
          })
          .exactOptional(),
        defaultPrice: PriceSchema.meta({
          description:
            "Default price. Cannot be zero, as in-app products are never free. Always in the developer's Checkout merchant currency.",
        }).exactOptional(),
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
        managedProductTaxesAndComplianceSettings: ManagedProductTaxAndComplianceSettingsSchema.meta(
          {
            description:
              'Details about taxes and legal compliance. Only applicable to managed products.',
          },
        ).exactOptional(),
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
        subscriptionTaxesAndComplianceSettings: SubscriptionTaxAndComplianceSettingsSchema.meta({
          description:
            'Details about taxes and legal compliance. Only applicable to subscription products.',
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidpublisherV3ApplicationsPackageNameInappproductsSku: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        sku: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAndroidpublisherV3ApplicationsPackageNameInappproductsSku: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        sku: z.string(),
        autoConvertMissingPrices: z.boolean().exactOptional(),
        defaultLanguage: z
          .string()
          .meta({
            description:
              'Default language of the localized data, as defined by BCP-47. e.g. "en-US".',
          })
          .exactOptional(),
        defaultPrice: PriceSchema.meta({
          description:
            "Default price. Cannot be zero, as in-app products are never free. Always in the developer's Checkout merchant currency.",
        }).exactOptional(),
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
        managedProductTaxesAndComplianceSettings: ManagedProductTaxAndComplianceSettingsSchema.meta(
          {
            description:
              'Details about taxes and legal compliance. Only applicable to managed products.',
          },
        ).exactOptional(),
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
        subscriptionTaxesAndComplianceSettings: SubscriptionTaxAndComplianceSettingsSchema.meta({
          description:
            'Details about taxes and legal compliance. Only applicable to subscription products.',
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameOrdersOrderIdRefund: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        orderId: z.string(),
        revoke: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNamePricingConvertRegionPrices: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        price: MoneySchema.meta({
          description: 'The intital price to convert other regions from. Tax exclusive.',
        }).exactOptional(),
      }),
    )
    .output(ConvertRegionPricesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensToken: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        productId: z.string(),
        token: z.string(),
      }),
    )
    .output(ProductPurchaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenAcknowledge:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          packageName: z.string(),
          productId: z.string(),
          token: z.string(),
          developerPayload: z
            .string()
            .meta({ description: 'Payload to attach to the purchase.' })
            .exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenConsume:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          packageName: z.string(),
          productId: z.string(),
          token: z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensToken:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          packageName: z.string(),
          subscriptionId: z.string(),
          token: z.string(),
        }),
      )
      .output(SubscriptionPurchaseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenAcknowledge:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          packageName: z.string(),
          subscriptionId: z.string(),
          token: z.string(),
          developerPayload: z
            .string()
            .meta({ description: 'Payload to attach to the purchase.' })
            .exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenCancel:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          packageName: z.string(),
          subscriptionId: z.string(),
          token: z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenDefer:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          packageName: z.string(),
          subscriptionId: z.string(),
          token: z.string(),
          deferralInfo: SubscriptionDeferralInfoSchema.meta({
            description: 'The information about the new desired expiry time for the subscription.',
          }).exactOptional(),
        }),
      )
      .output(SubscriptionPurchasesDeferResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenRefund:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          packageName: z.string(),
          subscriptionId: z.string(),
          token: z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenRevoke:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          packageName: z.string(),
          subscriptionId: z.string(),
          token: z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsv2TokensToken: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        token: z.string(),
      }),
    )
    .output(SubscriptionPurchaseV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNamePurchasesVoidedpurchases: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        endTime: z.string().exactOptional(),
        maxResults: z.int().exactOptional(),
        startIndex: z.int().exactOptional(),
        startTime: z.string().exactOptional(),
        token: z.string().exactOptional(),
        type: z.int().exactOptional(),
      }),
    )
    .output(VoidedPurchasesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameReviews: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        maxResults: z.int().exactOptional(),
        startIndex: z.int().exactOptional(),
        token: z.string().exactOptional(),
        translationLanguage: z.string().exactOptional(),
      }),
    )
    .output(ReviewsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameReviewsReviewId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        reviewId: z.string(),
        translationLanguage: z.string().exactOptional(),
      }),
    )
    .output(ReviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameReviewsReviewIdReply: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        reviewId: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameSubscriptions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        showArchived: z.boolean().exactOptional(),
      }),
    )
    .output(ListSubscriptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameSubscriptions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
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
        taxAndComplianceSettings: SubscriptionTaxAndComplianceSettingsSchema.meta({
          description: 'Details about taxes and legal compliance.',
        }).exactOptional(),
      }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        productId: z.string(),
      }),
    )
    .output(SubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        productId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        productId: z.string(),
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
        taxAndComplianceSettings: SubscriptionTaxAndComplianceSettingsSchema.meta({
          description: 'Details about taxes and legal compliance.',
        }).exactOptional(),
      }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanId:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          packageName: z.string(),
          productId: z.string(),
          basePlanId: z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffers:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          packageName: z.string(),
          productId: z.string(),
          basePlanId: z.string(),
          pageSize: z.int().exactOptional(),
          pageToken: z.string().exactOptional(),
        }),
      )
      .output(ListSubscriptionOffersResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffers:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          packageName: z.string(),
          productId: z.string(),
          basePlanId: z.string(),
          offerId: z.string().exactOptional(),
          'regionsVersion.version': z.string().exactOptional(),
          offerTags: z
            .array(OfferTagSchema)
            .meta({
              description:
                'List of up to 20 custom tags specified for this offer, and returned to the app through the billing library.',
            })
            .exactOptional(),
          otherRegionsConfig: OtherRegionsSubscriptionOfferConfigSchema.meta({
            description: 'The configuration for any new locations Play may launch in the future.',
          }).exactOptional(),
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
          targeting: SubscriptionOfferTargetingSchema.meta({
            description:
              'The requirements that users need to fulfil to be eligible for this offer. Represents the requirements that Play will evaluate to decide whether an offer should be returned. Developers may further filter these offers themselves.',
          }).exactOptional(),
        }),
      )
      .output(SubscriptionOfferSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferId:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          packageName: z.string(),
          productId: z.string(),
          basePlanId: z.string(),
          offerId: z.string(),
        }),
      )
      .output(SubscriptionOfferSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferId:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          packageName: z.string(),
          productId: z.string(),
          basePlanId: z.string(),
          offerId: z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferId:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          packageName: z.string(),
          productId: z.string(),
          basePlanId: z.string(),
          offerId: z.string(),
          'regionsVersion.version': z.string().exactOptional(),
          updateMask: z.string().exactOptional(),
          offerTags: z
            .array(OfferTagSchema)
            .meta({
              description:
                'List of up to 20 custom tags specified for this offer, and returned to the app through the billing library.',
            })
            .exactOptional(),
          otherRegionsConfig: OtherRegionsSubscriptionOfferConfigSchema.meta({
            description: 'The configuration for any new locations Play may launch in the future.',
          }).exactOptional(),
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
          targeting: SubscriptionOfferTargetingSchema.meta({
            description:
              'The requirements that users need to fulfil to be eligible for this offer. Represents the requirements that Play will evaluate to decide whether an offer should be returned. Developers may further filter these offers themselves.',
          }).exactOptional(),
        }),
      )
      .output(SubscriptionOfferSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdActivate:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          packageName: z.string(),
          productId: z.string(),
          basePlanId: z.string(),
          offerId: z.string(),
        }),
      )
      .output(SubscriptionOfferSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdDeactivate:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          packageName: z.string(),
          productId: z.string(),
          basePlanId: z.string(),
          offerId: z.string(),
        }),
      )
      .output(SubscriptionOfferSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdActivate:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          packageName: z.string(),
          productId: z.string(),
          basePlanId: z.string(),
        }),
      )
      .output(SubscriptionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdDeactivate:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          packageName: z.string(),
          productId: z.string(),
          basePlanId: z.string(),
        }),
      )
      .output(SubscriptionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdMigratePrices:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          packageName: z.string(),
          productId: z.string(),
          basePlanId: z.string(),
          regionalPriceMigrations: z
            .array(RegionalPriceMigrationConfigSchema)
            .meta({ description: 'Required. The regional prices to update.' })
            .exactOptional(),
          regionsVersion: RegionsVersionSchema.meta({
            description:
              'Required. The version of the available regions being used for the regional_price_migrations.',
          }).exactOptional(),
        }),
      )
      .output(MigrateBasePlanPricesResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdArchive: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        productId: z.string(),
      }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariants: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        versionCode: z.string(),
      }),
    )
    .output(SystemApksListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariants: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        versionCode: z.string(),
        deviceSpec: DeviceSpecSchema.meta({
          description: 'The device spec used to generate the APK.',
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        packageName: z.string(),
        versionCode: z.string(),
        variantId: z.int(),
      }),
    )
    .output(VariantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantIdDownload:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          packageName: z.string(),
          versionCode: z.string(),
          variantId: z.int(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidpublisherV3Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(ExternalTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidpublisherV3Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAndroidpublisherV3Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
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
          .meta({
            description: 'Permissions for the user which apply across the developer account.',
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3NameRefund: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        fullRefund: FullRefundSchema.meta({ description: 'A full-amount refund.' }).exactOptional(),
        partialRefund: PartialRefundSchema.meta({
          description: 'A partial refund.',
        }).exactOptional(),
        refundTime: z
          .string()
          .meta({ description: 'Required. The time that the transaction was refunded.' })
          .exactOptional(),
      }),
    )
    .output(ExternalTransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ParentExternalTransactions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        externalTransactionId: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description:
              'Output only. The time when this transaction was created. This is the time when Google was notified of the transaction.',
            readOnly: true,
          })
          .exactOptional(),
        currentPreTaxAmount: PriceSchema.meta({
          description:
            'Output only. The current transaction amount before tax. This represents the current pre-tax amount including any refunds that may have been applied to this transaction.',
          readOnly: true,
        }).exactOptional(),
        currentTaxAmount: PriceSchema.meta({
          description:
            'Output only. The current tax amount. This represents the current tax amount including any refunds that may have been applied to this transaction.',
          readOnly: true,
        }).exactOptional(),
        oneTimeTransaction: OneTimeExternalTransactionSchema.meta({
          description: 'This is a one-time transaction and not part of a subscription.',
        }).exactOptional(),
        originalPreTaxAmount: PriceSchema.meta({
          description:
            'Required. The original transaction amount before taxes. This represents the pre-tax amount originally notified to Google before any refunds were applied.',
        }).exactOptional(),
        originalTaxAmount: PriceSchema.meta({
          description:
            'Required. The original tax amount. This represents the tax amount originally notified to Google before any refunds were applied.',
        }).exactOptional(),
        packageName: z
          .string()
          .meta({
            description:
              "Output only. The resource name of the external transaction. The package name of the application the inapp products were sold (for example, 'com.some.app').",
            readOnly: true,
          })
          .exactOptional(),
        recurringTransaction: RecurringExternalTransactionSchema.meta({
          description: 'This transaction is part of a recurring series of transactions.',
        }).exactOptional(),
        testPurchase: ExternalTransactionTestPurchaseSchema.meta({
          description:
            'Output only. If set, this transaction was a test purchase. Google will not charge for a test transaction.',
          readOnly: true,
        }).exactOptional(),
        transactionState: z
          .enum(['TRANSACTION_STATE_UNSPECIFIED', 'TRANSACTION_REPORTED', 'TRANSACTION_CANCELED'])
          .meta({
            description: 'Output only. The current state of the transaction.',
            readOnly: true,
          })
          .exactOptional(),
        transactionTime: z
          .string()
          .meta({ description: 'Required. The time when the transaction was completed.' })
          .exactOptional(),
        userTaxAddress: ExternalTransactionAddressSchema.meta({
          description: 'Required. User address for tax computation.',
        }).exactOptional(),
      }),
    )
    .output(ExternalTransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ParentGrants: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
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
            description:
              'Immutable. The package name of the app. This will be empty for draft apps.',
          })
          .exactOptional(),
      }),
    )
    .output(GrantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ParentUsers: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ParentUsers: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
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
          .meta({
            description: 'Permissions for the user which apply across the developer account.',
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

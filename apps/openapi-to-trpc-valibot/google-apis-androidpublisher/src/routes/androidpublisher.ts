import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
      }),
    )
    .output(InternalAppSharingArtifactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsInternalappsharingPackageNameArtifactsBundle: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
      }),
    )
    .output(InternalAppSharingArtifactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigs: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListDeviceTierConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigs: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        allowUnknownDevices: v.optional(v.boolean()),
        deviceGroups: v.optional(
          v.pipe(
            v.array(DeviceGroupSchema),
            v.description('Definition of device groups for the app.'),
          ),
        ),
        deviceTierConfigId: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The device tier config ID.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        deviceTierSet: v.optional(
          v.pipe(
            DeviceTierSetSchema,
            v.description('Definition of the set of device tiers for the app.'),
          ),
        ),
        userCountrySets: v.optional(
          v.pipe(
            v.array(UserCountrySetSchema),
            v.description('Definition of user country sets for the app.'),
          ),
        ),
      }),
    )
    .output(DeviceTierConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsDeviceTierConfigId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        deviceTierConfigId: v.string(),
      }),
    )
    .output(DeviceTierConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameEdits: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        expiryTimeSeconds: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time (as seconds since Epoch) at which the edit will expire and will be no longer valid for use.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Identifier of the edit. Can be used in subsequent API calls.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(AppEditSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        editId: v.string(),
      }),
    )
    .output(AppEditSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidpublisherV3ApplicationsPackageNameEditsEditId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        editId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApks: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        editId: v.string(),
      }),
    )
    .output(ApksListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApks: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        editId: v.string(),
      }),
    )
    .output(ApkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksExternallyHosted: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        editId: v.string(),
        externallyHostedApk: v.optional(
          v.pipe(
            ExternallyHostedApkSchema,
            v.description('The definition of the externally-hosted APK and where it is located.'),
          ),
        ),
      }),
    )
    .output(ApksAddExternallyHostedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeDeobfuscationFilesDeobfuscationFileType:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          packageName: v.string(),
          editId: v.string(),
          apkVersionCode: v.pipe(v.number(), v.integer()),
          deobfuscationFileType: v.picklist([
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
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          packageName: v.string(),
          editId: v.string(),
          apkVersionCode: v.pipe(v.number(), v.integer()),
          expansionFileType: v.picklist(['expansionFileTypeUnspecified', 'main', 'patch']),
        }),
      )
      .output(ExpansionFileSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileType:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          packageName: v.string(),
          editId: v.string(),
          apkVersionCode: v.pipe(v.number(), v.integer()),
          expansionFileType: v.picklist(['expansionFileTypeUnspecified', 'main', 'patch']),
          fileSize: v.optional(
            v.pipe(
              v.string(),
              v.description(
                "If set, this field indicates that this APK has an expansion file uploaded to it: this APK does not reference another APK's expansion file. The field's value is the size of the uploaded expansion file in bytes.",
              ),
            ),
          ),
          referencesVersion: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description(
                "If set, this APK's expansion file references another APK's expansion file. The file_size field will not be set.",
              ),
            ),
          ),
        }),
      )
      .output(ExpansionFileSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileType:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          packageName: v.string(),
          editId: v.string(),
          apkVersionCode: v.pipe(v.number(), v.integer()),
          expansionFileType: v.picklist(['expansionFileTypeUnspecified', 'main', 'patch']),
        }),
      )
      .output(ExpansionFilesUploadResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileType:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          packageName: v.string(),
          editId: v.string(),
          apkVersionCode: v.pipe(v.number(), v.integer()),
          expansionFileType: v.picklist(['expansionFileTypeUnspecified', 'main', 'patch']),
          fileSize: v.optional(
            v.pipe(
              v.string(),
              v.description(
                "If set, this field indicates that this APK has an expansion file uploaded to it: this APK does not reference another APK's expansion file. The field's value is the size of the uploaded expansion file in bytes.",
              ),
            ),
          ),
          referencesVersion: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description(
                "If set, this APK's expansion file references another APK's expansion file. The file_size field will not be set.",
              ),
            ),
          ),
        }),
      )
      .output(ExpansionFileSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundles: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        editId: v.string(),
      }),
    )
    .output(BundlesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundles: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        editId: v.string(),
        ackBundleInstallationWarning: v.optional(v.boolean()),
        deviceTierConfigId: v.optional(v.string()),
      }),
    )
    .output(BundleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdCountryAvailabilityTrack: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        editId: v.string(),
        track: v.string(),
      }),
    )
    .output(TrackCountryAvailabilitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetails: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        editId: v.string(),
      }),
    )
    .output(AppDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetails: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        editId: v.string(),
        contactEmail: v.optional(
          v.pipe(v.string(), v.description('The user-visible support email for this app.')),
        ),
        contactPhone: v.optional(
          v.pipe(
            v.string(),
            v.description('The user-visible support telephone number for this app.'),
          ),
        ),
        contactWebsite: v.optional(
          v.pipe(v.string(), v.description('The user-visible website for this app.')),
        ),
        defaultLanguage: v.optional(
          v.pipe(
            v.string(),
            v.description('Default language code, in BCP 47 format (eg "en-US").'),
          ),
        ),
      }),
    )
    .output(AppDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetails: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        editId: v.string(),
        contactEmail: v.optional(
          v.pipe(v.string(), v.description('The user-visible support email for this app.')),
        ),
        contactPhone: v.optional(
          v.pipe(
            v.string(),
            v.description('The user-visible support telephone number for this app.'),
          ),
        ),
        contactWebsite: v.optional(
          v.pipe(v.string(), v.description('The user-visible website for this app.')),
        ),
        defaultLanguage: v.optional(
          v.pipe(
            v.string(),
            v.description('Default language code, in BCP 47 format (eg "en-US").'),
          ),
        ),
      }),
    )
    .output(AppDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListings: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        editId: v.string(),
      }),
    )
    .output(ListingsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListings: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        editId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguage: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        editId: v.string(),
        language: v.string(),
      }),
    )
    .output(ListingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguage: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        editId: v.string(),
        language: v.string(),
        fullDescription: v.optional(
          v.pipe(v.string(), v.description('Full description of the app.')),
        ),
        shortDescription: v.optional(
          v.pipe(v.string(), v.description('Short description of the app.')),
        ),
        title: v.optional(v.pipe(v.string(), v.description('Localized title of the app.'))),
        video: v.optional(
          v.pipe(v.string(), v.description('URL of a promotional YouTube video for the app.')),
        ),
      }),
    )
    .output(ListingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguage: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        editId: v.string(),
        language: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguage: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        editId: v.string(),
        language: v.string(),
        fullDescription: v.optional(
          v.pipe(v.string(), v.description('Full description of the app.')),
        ),
        shortDescription: v.optional(
          v.pipe(v.string(), v.description('Short description of the app.')),
        ),
        title: v.optional(v.pipe(v.string(), v.description('Localized title of the app.'))),
        video: v.optional(
          v.pipe(v.string(), v.description('URL of a promotional YouTube video for the app.')),
        ),
      }),
    )
    .output(ListingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageType: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        editId: v.string(),
        language: v.string(),
        imageType: v.picklist([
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        editId: v.string(),
        language: v.string(),
        imageType: v.picklist([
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        editId: v.string(),
        language: v.string(),
        imageType: v.picklist([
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
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          packageName: v.string(),
          editId: v.string(),
          language: v.string(),
          imageType: v.picklist([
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
          imageId: v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrack: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        editId: v.string(),
        track: v.string(),
      }),
    )
    .output(TestersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrack: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        editId: v.string(),
        track: v.string(),
        googleGroups: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('All testing Google Groups, as email addresses.'),
          ),
        ),
      }),
    )
    .output(TestersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrack: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        editId: v.string(),
        track: v.string(),
        googleGroups: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('All testing Google Groups, as email addresses.'),
          ),
        ),
      }),
    )
    .output(TestersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracks: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        editId: v.string(),
      }),
    )
    .output(TracksListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrack: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        editId: v.string(),
        track: v.string(),
      }),
    )
    .output(TrackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrack: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        editId: v.string(),
        track: v.string(),
        releases: v.optional(
          v.pipe(
            v.array(TrackReleaseSchema),
            v.description(
              'In a read request, represents all active releases in the track. In an update request, represents desired changes.',
            ),
          ),
        ),
      }),
    )
    .output(TrackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrack: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        editId: v.string(),
        track: v.string(),
        releases: v.optional(
          v.pipe(
            v.array(TrackReleaseSchema),
            v.description(
              'In a read request, represents all active releases in the track. In an update request, represents desired changes.',
            ),
          ),
        ),
      }),
    )
    .output(TrackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdCommit: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        editId: v.string(),
        changesNotSentForReview: v.optional(v.boolean()),
      }),
    )
    .output(AppEditSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdValidate: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        editId: v.string(),
      }),
    )
    .output(AppEditSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCode: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        versionCode: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(GeneratedApksListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCodeDownloadsDownloadIdDownload:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          packageName: v.string(),
          versionCode: v.pipe(v.number(), v.integer()),
          downloadId: v.string(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidpublisherV3ApplicationsPackageNameInappproducts: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        startIndex: v.optional(v.pipe(v.number(), v.integer())),
        token: v.optional(v.string()),
      }),
    )
    .output(InappproductsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameInappproducts: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        autoConvertMissingPrices: v.optional(v.boolean()),
        defaultLanguage: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Default language of the localized data, as defined by BCP-47. e.g. "en-US".',
            ),
          ),
        ),
        defaultPrice: v.optional(
          v.pipe(
            PriceSchema,
            v.description(
              "Default price. Cannot be zero, as in-app products are never free. Always in the developer's Checkout merchant currency.",
            ),
          ),
        ),
        gracePeriod: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Grace period of the subscription, specified in ISO 8601 format. Allows developers to give their subscribers a grace period when the payment for the new recurrence period is declined. Acceptable values are P0D (zero days), P3D (three days), P7D (seven days), P14D (14 days), and P30D (30 days).',
            ),
          ),
        ),
        listings: v.optional(
          v.pipe(
            v.record(v.string(), InAppProductListingSchema),
            v.description(
              'List of localized title and description data. Map key is the language of the localized data, as defined by BCP-47, e.g. "en-US".',
            ),
          ),
        ),
        managedProductTaxesAndComplianceSettings: v.optional(
          v.pipe(
            ManagedProductTaxAndComplianceSettingsSchema,
            v.description(
              'Details about taxes and legal compliance. Only applicable to managed products.',
            ),
          ),
        ),
        prices: v.optional(
          v.pipe(
            v.record(v.string(), PriceSchema),
            v.description(
              'Prices per buyer region. None of these can be zero, as in-app products are never free. Map key is region code, as defined by ISO 3166-2.',
            ),
          ),
        ),
        purchaseType: v.optional(
          v.pipe(
            v.picklist(['purchaseTypeUnspecified', 'managedUser', 'subscription']),
            v.description('The type of the product, e.g. a recurring subscription.'),
          ),
        ),
        sku: v.optional(
          v.pipe(
            v.string(),
            v.description('Stock-keeping-unit (SKU) of the product, unique within an app.'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['statusUnspecified', 'active', 'inactive']),
            v.description("The status of the product, e.g. whether it's active."),
          ),
        ),
        subscriptionPeriod: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Subscription period, specified in ISO 8601 format. Acceptable values are P1W (one week), P1M (one month), P3M (three months), P6M (six months), and P1Y (one year).',
            ),
          ),
        ),
        subscriptionTaxesAndComplianceSettings: v.optional(
          v.pipe(
            SubscriptionTaxAndComplianceSettingsSchema,
            v.description(
              'Details about taxes and legal compliance. Only applicable to subscription products.',
            ),
          ),
        ),
        trialPeriod: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Trial period, specified in ISO 8601 format. Acceptable values are anything between P7D (seven days) and P999D (999 days).',
            ),
          ),
        ),
      }),
    )
    .output(InAppProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameInappproductsSku: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        sku: v.string(),
      }),
    )
    .output(InAppProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidpublisherV3ApplicationsPackageNameInappproductsSku: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        sku: v.string(),
        allowMissing: v.optional(v.boolean()),
        autoConvertMissingPrices: v.optional(v.boolean()),
        defaultLanguage: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Default language of the localized data, as defined by BCP-47. e.g. "en-US".',
            ),
          ),
        ),
        defaultPrice: v.optional(
          v.pipe(
            PriceSchema,
            v.description(
              "Default price. Cannot be zero, as in-app products are never free. Always in the developer's Checkout merchant currency.",
            ),
          ),
        ),
        gracePeriod: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Grace period of the subscription, specified in ISO 8601 format. Allows developers to give their subscribers a grace period when the payment for the new recurrence period is declined. Acceptable values are P0D (zero days), P3D (three days), P7D (seven days), P14D (14 days), and P30D (30 days).',
            ),
          ),
        ),
        listings: v.optional(
          v.pipe(
            v.record(v.string(), InAppProductListingSchema),
            v.description(
              'List of localized title and description data. Map key is the language of the localized data, as defined by BCP-47, e.g. "en-US".',
            ),
          ),
        ),
        managedProductTaxesAndComplianceSettings: v.optional(
          v.pipe(
            ManagedProductTaxAndComplianceSettingsSchema,
            v.description(
              'Details about taxes and legal compliance. Only applicable to managed products.',
            ),
          ),
        ),
        prices: v.optional(
          v.pipe(
            v.record(v.string(), PriceSchema),
            v.description(
              'Prices per buyer region. None of these can be zero, as in-app products are never free. Map key is region code, as defined by ISO 3166-2.',
            ),
          ),
        ),
        purchaseType: v.optional(
          v.pipe(
            v.picklist(['purchaseTypeUnspecified', 'managedUser', 'subscription']),
            v.description('The type of the product, e.g. a recurring subscription.'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['statusUnspecified', 'active', 'inactive']),
            v.description("The status of the product, e.g. whether it's active."),
          ),
        ),
        subscriptionPeriod: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Subscription period, specified in ISO 8601 format. Acceptable values are P1W (one week), P1M (one month), P3M (three months), P6M (six months), and P1Y (one year).',
            ),
          ),
        ),
        subscriptionTaxesAndComplianceSettings: v.optional(
          v.pipe(
            SubscriptionTaxAndComplianceSettingsSchema,
            v.description(
              'Details about taxes and legal compliance. Only applicable to subscription products.',
            ),
          ),
        ),
        trialPeriod: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Trial period, specified in ISO 8601 format. Acceptable values are anything between P7D (seven days) and P999D (999 days).',
            ),
          ),
        ),
      }),
    )
    .output(InAppProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidpublisherV3ApplicationsPackageNameInappproductsSku: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        sku: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAndroidpublisherV3ApplicationsPackageNameInappproductsSku: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        sku: v.string(),
        autoConvertMissingPrices: v.optional(v.boolean()),
        defaultLanguage: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Default language of the localized data, as defined by BCP-47. e.g. "en-US".',
            ),
          ),
        ),
        defaultPrice: v.optional(
          v.pipe(
            PriceSchema,
            v.description(
              "Default price. Cannot be zero, as in-app products are never free. Always in the developer's Checkout merchant currency.",
            ),
          ),
        ),
        gracePeriod: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Grace period of the subscription, specified in ISO 8601 format. Allows developers to give their subscribers a grace period when the payment for the new recurrence period is declined. Acceptable values are P0D (zero days), P3D (three days), P7D (seven days), P14D (14 days), and P30D (30 days).',
            ),
          ),
        ),
        listings: v.optional(
          v.pipe(
            v.record(v.string(), InAppProductListingSchema),
            v.description(
              'List of localized title and description data. Map key is the language of the localized data, as defined by BCP-47, e.g. "en-US".',
            ),
          ),
        ),
        managedProductTaxesAndComplianceSettings: v.optional(
          v.pipe(
            ManagedProductTaxAndComplianceSettingsSchema,
            v.description(
              'Details about taxes and legal compliance. Only applicable to managed products.',
            ),
          ),
        ),
        prices: v.optional(
          v.pipe(
            v.record(v.string(), PriceSchema),
            v.description(
              'Prices per buyer region. None of these can be zero, as in-app products are never free. Map key is region code, as defined by ISO 3166-2.',
            ),
          ),
        ),
        purchaseType: v.optional(
          v.pipe(
            v.picklist(['purchaseTypeUnspecified', 'managedUser', 'subscription']),
            v.description('The type of the product, e.g. a recurring subscription.'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['statusUnspecified', 'active', 'inactive']),
            v.description("The status of the product, e.g. whether it's active."),
          ),
        ),
        subscriptionPeriod: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Subscription period, specified in ISO 8601 format. Acceptable values are P1W (one week), P1M (one month), P3M (three months), P6M (six months), and P1Y (one year).',
            ),
          ),
        ),
        subscriptionTaxesAndComplianceSettings: v.optional(
          v.pipe(
            SubscriptionTaxAndComplianceSettingsSchema,
            v.description(
              'Details about taxes and legal compliance. Only applicable to subscription products.',
            ),
          ),
        ),
        trialPeriod: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Trial period, specified in ISO 8601 format. Acceptable values are anything between P7D (seven days) and P999D (999 days).',
            ),
          ),
        ),
      }),
    )
    .output(InAppProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameOrdersOrderIdRefund: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        orderId: v.string(),
        revoke: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNamePricingConvertRegionPrices: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        price: v.optional(
          v.pipe(
            MoneySchema,
            v.description('The intital price to convert other regions from. Tax exclusive.'),
          ),
        ),
      }),
    )
    .output(ConvertRegionPricesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensToken: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        productId: v.string(),
        token: v.string(),
      }),
    )
    .output(ProductPurchaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenAcknowledge:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          packageName: v.string(),
          productId: v.string(),
          token: v.string(),
          developerPayload: v.optional(
            v.pipe(v.string(), v.description('Payload to attach to the purchase.')),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenConsume:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          packageName: v.string(),
          productId: v.string(),
          token: v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensToken:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          packageName: v.string(),
          subscriptionId: v.string(),
          token: v.string(),
        }),
      )
      .output(SubscriptionPurchaseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenAcknowledge:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          packageName: v.string(),
          subscriptionId: v.string(),
          token: v.string(),
          developerPayload: v.optional(
            v.pipe(v.string(), v.description('Payload to attach to the purchase.')),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenCancel:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          packageName: v.string(),
          subscriptionId: v.string(),
          token: v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenDefer:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          packageName: v.string(),
          subscriptionId: v.string(),
          token: v.string(),
          deferralInfo: v.optional(
            v.pipe(
              SubscriptionDeferralInfoSchema,
              v.description(
                'The information about the new desired expiry time for the subscription.',
              ),
            ),
          ),
        }),
      )
      .output(SubscriptionPurchasesDeferResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenRefund:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          packageName: v.string(),
          subscriptionId: v.string(),
          token: v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenRevoke:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          packageName: v.string(),
          subscriptionId: v.string(),
          token: v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsv2TokensToken: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        token: v.string(),
      }),
    )
    .output(SubscriptionPurchaseV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNamePurchasesVoidedpurchases: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        endTime: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        startIndex: v.optional(v.pipe(v.number(), v.integer())),
        startTime: v.optional(v.string()),
        token: v.optional(v.string()),
        type: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(VoidedPurchasesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameReviews: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        startIndex: v.optional(v.pipe(v.number(), v.integer())),
        token: v.optional(v.string()),
        translationLanguage: v.optional(v.string()),
      }),
    )
    .output(ReviewsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameReviewsReviewId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        reviewId: v.string(),
        translationLanguage: v.optional(v.string()),
      }),
    )
    .output(ReviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameReviewsReviewIdReply: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        reviewId: v.string(),
        replyText: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The text to set as the reply. Replies of more than approximately 350 characters will be rejected. HTML tags will be stripped.',
            ),
          ),
        ),
      }),
    )
    .output(ReviewsReplyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameSubscriptions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        showArchived: v.optional(v.boolean()),
      }),
    )
    .output(ListSubscriptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameSubscriptions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        productId: v.optional(v.string()),
        'regionsVersion.version': v.optional(v.string()),
        archived: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Whether this subscription is archived. Archived subscriptions are not available to any subscriber any longer, cannot be updated, and are not returned in list requests unless the show archived flag is passed in.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        basePlans: v.optional(
          v.pipe(
            v.array(BasePlanSchema),
            v.description(
              'The set of base plans for this subscription. Represents the prices and duration of the subscription if no other offers apply.',
            ),
          ),
        ),
        listings: v.optional(
          v.pipe(
            v.array(SubscriptionListingSchema),
            v.description(
              'Required. List of localized listings for this subscription. Must contain at least an entry for the default language of the parent app.',
            ),
          ),
        ),
        taxAndComplianceSettings: v.optional(
          v.pipe(
            SubscriptionTaxAndComplianceSettingsSchema,
            v.description('Details about taxes and legal compliance.'),
          ),
        ),
      }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        productId: v.string(),
      }),
    )
    .output(SubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        productId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        productId: v.string(),
        'regionsVersion.version': v.optional(v.string()),
        updateMask: v.optional(v.string()),
        archived: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Whether this subscription is archived. Archived subscriptions are not available to any subscriber any longer, cannot be updated, and are not returned in list requests unless the show archived flag is passed in.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        basePlans: v.optional(
          v.pipe(
            v.array(BasePlanSchema),
            v.description(
              'The set of base plans for this subscription. Represents the prices and duration of the subscription if no other offers apply.',
            ),
          ),
        ),
        listings: v.optional(
          v.pipe(
            v.array(SubscriptionListingSchema),
            v.description(
              'Required. List of localized listings for this subscription. Must contain at least an entry for the default language of the parent app.',
            ),
          ),
        ),
        taxAndComplianceSettings: v.optional(
          v.pipe(
            SubscriptionTaxAndComplianceSettingsSchema,
            v.description('Details about taxes and legal compliance.'),
          ),
        ),
      }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanId:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          packageName: v.string(),
          productId: v.string(),
          basePlanId: v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffers:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          packageName: v.string(),
          productId: v.string(),
          basePlanId: v.string(),
          pageSize: v.optional(v.pipe(v.number(), v.integer())),
          pageToken: v.optional(v.string()),
        }),
      )
      .output(ListSubscriptionOffersResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffers:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          packageName: v.string(),
          productId: v.string(),
          basePlanId: v.string(),
          offerId: v.optional(v.string()),
          'regionsVersion.version': v.optional(v.string()),
          offerTags: v.optional(
            v.pipe(
              v.array(OfferTagSchema),
              v.description(
                'List of up to 20 custom tags specified for this offer, and returned to the app through the billing library.',
              ),
            ),
          ),
          otherRegionsConfig: v.optional(
            v.pipe(
              OtherRegionsSubscriptionOfferConfigSchema,
              v.description(
                'The configuration for any new locations Play may launch in the future.',
              ),
            ),
          ),
          phases: v.optional(
            v.pipe(
              v.array(SubscriptionOfferPhaseSchema),
              v.description(
                'Required. The phases of this subscription offer. Must contain at least one entry, and may contain at most five. Users will always receive all these phases in the specified order. Phases may not be added, removed, or reordered after initial creation.',
              ),
            ),
          ),
          regionalConfigs: v.optional(
            v.pipe(
              v.array(RegionalSubscriptionOfferConfigSchema),
              v.description(
                'Required. The region-specific configuration of this offer. Must contain at least one entry.',
              ),
            ),
          ),
          state: v.optional(
            v.pipe(
              v.picklist(['STATE_UNSPECIFIED', 'DRAFT', 'ACTIVE', 'INACTIVE']),
              v.description(
                'Output only. The current state of this offer. Can be changed using Activate and Deactivate actions. NB: the base plan state supersedes this state, so an active offer may not be available if the base plan is not active.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          targeting: v.optional(
            v.pipe(
              SubscriptionOfferTargetingSchema,
              v.description(
                'The requirements that users need to fulfil to be eligible for this offer. Represents the requirements that Play will evaluate to decide whether an offer should be returned. Developers may further filter these offers themselves.',
              ),
            ),
          ),
        }),
      )
      .output(SubscriptionOfferSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferId:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          packageName: v.string(),
          productId: v.string(),
          basePlanId: v.string(),
          offerId: v.string(),
        }),
      )
      .output(SubscriptionOfferSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferId:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          packageName: v.string(),
          productId: v.string(),
          basePlanId: v.string(),
          offerId: v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferId:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          packageName: v.string(),
          productId: v.string(),
          basePlanId: v.string(),
          offerId: v.string(),
          'regionsVersion.version': v.optional(v.string()),
          updateMask: v.optional(v.string()),
          offerTags: v.optional(
            v.pipe(
              v.array(OfferTagSchema),
              v.description(
                'List of up to 20 custom tags specified for this offer, and returned to the app through the billing library.',
              ),
            ),
          ),
          otherRegionsConfig: v.optional(
            v.pipe(
              OtherRegionsSubscriptionOfferConfigSchema,
              v.description(
                'The configuration for any new locations Play may launch in the future.',
              ),
            ),
          ),
          phases: v.optional(
            v.pipe(
              v.array(SubscriptionOfferPhaseSchema),
              v.description(
                'Required. The phases of this subscription offer. Must contain at least one entry, and may contain at most five. Users will always receive all these phases in the specified order. Phases may not be added, removed, or reordered after initial creation.',
              ),
            ),
          ),
          regionalConfigs: v.optional(
            v.pipe(
              v.array(RegionalSubscriptionOfferConfigSchema),
              v.description(
                'Required. The region-specific configuration of this offer. Must contain at least one entry.',
              ),
            ),
          ),
          state: v.optional(
            v.pipe(
              v.picklist(['STATE_UNSPECIFIED', 'DRAFT', 'ACTIVE', 'INACTIVE']),
              v.description(
                'Output only. The current state of this offer. Can be changed using Activate and Deactivate actions. NB: the base plan state supersedes this state, so an active offer may not be available if the base plan is not active.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          targeting: v.optional(
            v.pipe(
              SubscriptionOfferTargetingSchema,
              v.description(
                'The requirements that users need to fulfil to be eligible for this offer. Represents the requirements that Play will evaluate to decide whether an offer should be returned. Developers may further filter these offers themselves.',
              ),
            ),
          ),
        }),
      )
      .output(SubscriptionOfferSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdActivate:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          packageName: v.string(),
          productId: v.string(),
          basePlanId: v.string(),
          offerId: v.string(),
        }),
      )
      .output(SubscriptionOfferSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdDeactivate:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          packageName: v.string(),
          productId: v.string(),
          basePlanId: v.string(),
          offerId: v.string(),
        }),
      )
      .output(SubscriptionOfferSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdActivate:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          packageName: v.string(),
          productId: v.string(),
          basePlanId: v.string(),
        }),
      )
      .output(SubscriptionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdDeactivate:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          packageName: v.string(),
          productId: v.string(),
          basePlanId: v.string(),
        }),
      )
      .output(SubscriptionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdMigratePrices:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          packageName: v.string(),
          productId: v.string(),
          basePlanId: v.string(),
          regionalPriceMigrations: v.optional(
            v.pipe(
              v.array(RegionalPriceMigrationConfigSchema),
              v.description('Required. The regional prices to update.'),
            ),
          ),
          regionsVersion: v.optional(
            v.pipe(
              RegionsVersionSchema,
              v.description(
                'Required. The version of the available regions being used for the regional_price_migrations.',
              ),
            ),
          ),
        }),
      )
      .output(MigrateBasePlanPricesResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdArchive: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        productId: v.string(),
      }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariants: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        versionCode: v.string(),
      }),
    )
    .output(SystemApksListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariants: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        versionCode: v.string(),
        deviceSpec: v.optional(
          v.pipe(DeviceSpecSchema, v.description('The device spec used to generate the APK.')),
        ),
        variantId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
            v.description('Output only. The ID of a previously created system APK variant.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(VariantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        packageName: v.string(),
        versionCode: v.string(),
        variantId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(VariantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantIdDownload:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          packageName: v.string(),
          versionCode: v.string(),
          variantId: v.pipe(v.number(), v.integer()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidpublisherV3Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(ExternalTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidpublisherV3Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAndroidpublisherV3Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        updateMask: v.optional(v.string()),
        accessState: v.optional(
          v.pipe(
            v.picklist([
              'ACCESS_STATE_UNSPECIFIED',
              'INVITED',
              'INVITATION_EXPIRED',
              'ACCESS_GRANTED',
              'ACCESS_EXPIRED',
            ]),
            v.description("Output only. The state of the user's access to the Play Console."),
            v.metadata({ readOnly: true }),
          ),
        ),
        developerAccountPermissions: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.description('Permissions for the user which apply across the developer account.'),
          ),
        ),
        email: v.optional(
          v.pipe(v.string(), v.description("Immutable. The user's email address.")),
        ),
        expirationTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The time at which the user's access expires, if set. When setting this value, it must always be in the future.",
            ),
          ),
        ),
        grants: v.optional(
          v.pipe(
            v.array(GrantSchema),
            v.description('Output only. Per-app permissions for the user.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        partial: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Output only. Whether there are more permissions for the user that are not represented here. This can happen if the caller does not have permission to manage all apps in the account. This is also `true` if this user is the account owner. If this field is `true`, it should be taken as a signal that this user cannot be fully managed via the API. That is, the API caller is not be able to manage all of the permissions this user holds, either because it doesn't know about them or because the user is the account owner.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3NameRefund: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        fullRefund: v.optional(v.pipe(FullRefundSchema, v.description('A full-amount refund.'))),
        partialRefund: v.optional(v.pipe(PartialRefundSchema, v.description('A partial refund.'))),
        refundTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. The time that the transaction was refunded.'),
          ),
        ),
      }),
    )
    .output(ExternalTransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ParentExternalTransactions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        externalTransactionId: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time when this transaction was created. This is the time when Google was notified of the transaction.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        currentPreTaxAmount: v.optional(
          v.pipe(
            PriceSchema,
            v.description(
              'Output only. The current transaction amount before tax. This represents the current pre-tax amount including any refunds that may have been applied to this transaction.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        currentTaxAmount: v.optional(
          v.pipe(
            PriceSchema,
            v.description(
              'Output only. The current tax amount. This represents the current tax amount including any refunds that may have been applied to this transaction.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        oneTimeTransaction: v.optional(
          v.pipe(
            OneTimeExternalTransactionSchema,
            v.description('This is a one-time transaction and not part of a subscription.'),
          ),
        ),
        originalPreTaxAmount: v.optional(
          v.pipe(
            PriceSchema,
            v.description(
              'Required. The original transaction amount before taxes. This represents the pre-tax amount originally notified to Google before any refunds were applied.',
            ),
          ),
        ),
        originalTaxAmount: v.optional(
          v.pipe(
            PriceSchema,
            v.description(
              'Required. The original tax amount. This represents the tax amount originally notified to Google before any refunds were applied.',
            ),
          ),
        ),
        packageName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. The resource name of the external transaction. The package name of the application the inapp products were sold (for example, 'com.some.app').",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        recurringTransaction: v.optional(
          v.pipe(
            RecurringExternalTransactionSchema,
            v.description('This transaction is part of a recurring series of transactions.'),
          ),
        ),
        testPurchase: v.optional(
          v.pipe(
            ExternalTransactionTestPurchaseSchema,
            v.description(
              'Output only. If set, this transaction was a test purchase. Google will not charge for a test transaction.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        transactionState: v.optional(
          v.pipe(
            v.picklist([
              'TRANSACTION_STATE_UNSPECIFIED',
              'TRANSACTION_REPORTED',
              'TRANSACTION_CANCELED',
            ]),
            v.description('Output only. The current state of the transaction.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        transactionTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. The time when the transaction was completed.'),
          ),
        ),
        userTaxAddress: v.optional(
          v.pipe(
            ExternalTransactionAddressSchema,
            v.description('Required. User address for tax computation.'),
          ),
        ),
      }),
    )
    .output(ExternalTransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ParentGrants: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        appLevelPermissions: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.description('The permissions granted to the user for this app.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Resource name for this grant, following the pattern "developers/{developer}/users/{email}/grants/{package_name}". If this grant is for a draft app, the app ID will be used in this resource name instead of the package name.',
            ),
          ),
        ),
        packageName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. The package name of the app. This will be empty for draft apps.',
            ),
          ),
        ),
      }),
    )
    .output(GrantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ParentUsers: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ParentUsers: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        accessState: v.optional(
          v.pipe(
            v.picklist([
              'ACCESS_STATE_UNSPECIFIED',
              'INVITED',
              'INVITATION_EXPIRED',
              'ACCESS_GRANTED',
              'ACCESS_EXPIRED',
            ]),
            v.description("Output only. The state of the user's access to the Play Console."),
            v.metadata({ readOnly: true }),
          ),
        ),
        developerAccountPermissions: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.description('Permissions for the user which apply across the developer account.'),
          ),
        ),
        email: v.optional(
          v.pipe(v.string(), v.description("Immutable. The user's email address.")),
        ),
        expirationTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The time at which the user's access expires, if set. When setting this value, it must always be in the future.",
            ),
          ),
        ),
        grants: v.optional(
          v.pipe(
            v.array(GrantSchema),
            v.description('Output only. Per-app permissions for the user.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Resource name for this user, following the pattern "developers/{developer}/users/{email}".',
            ),
          ),
        ),
        partial: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Output only. Whether there are more permissions for the user that are not represented here. This can happen if the caller does not have permission to manage all apps in the account. This is also `true` if this user is the account owner. If this field is `true`, it should be taken as a signal that this user cannot be fully managed via the API. That is, the API caller is not be able to manage all of the permissions this user holds, either because it doesn't know about them or because the user is the account owner.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

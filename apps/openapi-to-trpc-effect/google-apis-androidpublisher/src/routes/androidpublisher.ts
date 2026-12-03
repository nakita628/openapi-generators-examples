import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InternalAppSharingArtifactSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsInternalappsharingPackageNameArtifactsBundle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InternalAppSharingArtifactSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDeviceTierConfigsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          allowUnknownDevices: Schema.optionalKey(Schema.Boolean),
          deviceGroups: Schema.optionalKey(
            Schema.Array(DeviceGroupSchema).annotate({
              description: 'Definition of device groups for the app.',
            }),
          ),
          deviceTierConfigId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The device tier config ID.',
              readOnly: true,
            }),
          ),
          deviceTierSet: Schema.optionalKey(
            DeviceTierSetSchema.annotate({
              description: 'Definition of the set of device tiers for the app.',
            }),
          ),
          userCountrySets: Schema.optionalKey(
            Schema.Array(UserCountrySetSchema).annotate({
              description: 'Definition of user country sets for the app.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeviceTierConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsDeviceTierConfigId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          deviceTierConfigId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeviceTierConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameEdits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          expiryTimeSeconds: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The time (as seconds since Epoch) at which the edit will expire and will be no longer valid for use.',
              readOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Identifier of the edit. Can be used in subsequent API calls.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppEditSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          editId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppEditSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidpublisherV3ApplicationsPackageNameEditsEditId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          editId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          editId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApksListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          editId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksExternallyHosted: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          editId: Schema.String,
          externallyHostedApk: Schema.optionalKey(
            ExternallyHostedApkSchema.annotate({
              description: 'The definition of the externally-hosted APK and where it is located.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApksAddExternallyHostedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeDeobfuscationFilesDeobfuscationFileType:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            packageName: Schema.String,
            editId: Schema.String,
            apkVersionCode: Schema.Number.check(Schema.isInt()),
            deobfuscationFileType: Schema.Literals([
              'deobfuscationFileTypeUnspecified',
              'proguard',
              'nativeCode',
            ]),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(DeobfuscationFilesUploadResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileType:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            packageName: Schema.String,
            editId: Schema.String,
            apkVersionCode: Schema.Number.check(Schema.isInt()),
            expansionFileType: Schema.Literals(['expansionFileTypeUnspecified', 'main', 'patch']),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ExpansionFileSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileType:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            packageName: Schema.String,
            editId: Schema.String,
            apkVersionCode: Schema.Number.check(Schema.isInt()),
            expansionFileType: Schema.Literals(['expansionFileTypeUnspecified', 'main', 'patch']),
            fileSize: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "If set, this field indicates that this APK has an expansion file uploaded to it: this APK does not reference another APK's expansion file. The field's value is the size of the uploaded expansion file in bytes.",
              }),
            ),
            referencesVersion: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description:
                  "If set, this APK's expansion file references another APK's expansion file. The file_size field will not be set.",
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ExpansionFileSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileType:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            packageName: Schema.String,
            editId: Schema.String,
            apkVersionCode: Schema.Number.check(Schema.isInt()),
            expansionFileType: Schema.Literals(['expansionFileTypeUnspecified', 'main', 'patch']),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ExpansionFilesUploadResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileType:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            packageName: Schema.String,
            editId: Schema.String,
            apkVersionCode: Schema.Number.check(Schema.isInt()),
            expansionFileType: Schema.Literals(['expansionFileTypeUnspecified', 'main', 'patch']),
            fileSize: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "If set, this field indicates that this APK has an expansion file uploaded to it: this APK does not reference another APK's expansion file. The field's value is the size of the uploaded expansion file in bytes.",
              }),
            ),
            referencesVersion: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description:
                  "If set, this APK's expansion file references another APK's expansion file. The file_size field will not be set.",
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ExpansionFileSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          editId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BundlesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          editId: Schema.String,
          ackBundleInstallationWarning: Schema.optionalKey(Schema.Boolean),
          deviceTierConfigId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BundleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdCountryAvailabilityTrack: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          editId: Schema.String,
          track: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TrackCountryAvailabilitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          editId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          editId: Schema.String,
          contactEmail: Schema.optionalKey(
            Schema.String.annotate({ description: 'The user-visible support email for this app.' }),
          ),
          contactPhone: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The user-visible support telephone number for this app.',
            }),
          ),
          contactWebsite: Schema.optionalKey(
            Schema.String.annotate({ description: 'The user-visible website for this app.' }),
          ),
          defaultLanguage: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Default language code, in BCP 47 format (eg "en-US").',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppDetailsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          editId: Schema.String,
          contactEmail: Schema.optionalKey(
            Schema.String.annotate({ description: 'The user-visible support email for this app.' }),
          ),
          contactPhone: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The user-visible support telephone number for this app.',
            }),
          ),
          contactWebsite: Schema.optionalKey(
            Schema.String.annotate({ description: 'The user-visible website for this app.' }),
          ),
          defaultLanguage: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Default language code, in BCP 47 format (eg "en-US").',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppDetailsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          editId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListingsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          editId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          editId: Schema.String,
          language: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          editId: Schema.String,
          language: Schema.String,
          fullDescription: Schema.optionalKey(
            Schema.String.annotate({ description: 'Full description of the app.' }),
          ),
          shortDescription: Schema.optionalKey(
            Schema.String.annotate({ description: 'Short description of the app.' }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'Localized title of the app.' }),
          ),
          video: Schema.optionalKey(
            Schema.String.annotate({
              description: 'URL of a promotional YouTube video for the app.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          editId: Schema.String,
          language: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          editId: Schema.String,
          language: Schema.String,
          fullDescription: Schema.optionalKey(
            Schema.String.annotate({ description: 'Full description of the app.' }),
          ),
          shortDescription: Schema.optionalKey(
            Schema.String.annotate({ description: 'Short description of the app.' }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'Localized title of the app.' }),
          ),
          video: Schema.optionalKey(
            Schema.String.annotate({
              description: 'URL of a promotional YouTube video for the app.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          editId: Schema.String,
          language: Schema.String,
          imageType: Schema.Literals([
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
      ),
    )
    .output(Schema.toStandardSchemaV1(ImagesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          editId: Schema.String,
          language: Schema.String,
          imageType: Schema.Literals([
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
      ),
    )
    .output(Schema.toStandardSchemaV1(ImagesUploadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          editId: Schema.String,
          language: Schema.String,
          imageType: Schema.Literals([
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
      ),
    )
    .output(Schema.toStandardSchemaV1(ImagesDeleteAllResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeImageId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            packageName: Schema.String,
            editId: Schema.String,
            language: Schema.String,
            imageType: Schema.Literals([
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
            imageId: Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrack: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          editId: Schema.String,
          track: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TestersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrack: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          editId: Schema.String,
          track: Schema.String,
          googleGroups: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'All testing Google Groups, as email addresses.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TestersSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrack: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          editId: Schema.String,
          track: Schema.String,
          googleGroups: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'All testing Google Groups, as email addresses.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TestersSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          editId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TracksListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrack: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          editId: Schema.String,
          track: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TrackSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrack: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          editId: Schema.String,
          track: Schema.String,
          releases: Schema.optionalKey(
            Schema.Array(TrackReleaseSchema).annotate({
              description:
                'In a read request, represents all active releases in the track. In an update request, represents desired changes.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TrackSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrack: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          editId: Schema.String,
          track: Schema.String,
          releases: Schema.optionalKey(
            Schema.Array(TrackReleaseSchema).annotate({
              description:
                'In a read request, represents all active releases in the track. In an update request, represents desired changes.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TrackSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdCommit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          editId: Schema.String,
          changesNotSentForReview: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppEditSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          editId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppEditSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          versionCode: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GeneratedApksListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCodeDownloadsDownloadIdDownload:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            packageName: Schema.String,
            versionCode: Schema.Number.check(Schema.isInt()),
            downloadId: Schema.String,
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidpublisherV3ApplicationsPackageNameInappproducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          startIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InappproductsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameInappproducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          autoConvertMissingPrices: Schema.optionalKey(Schema.Boolean),
          defaultLanguage: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Default language of the localized data, as defined by BCP-47. e.g. "en-US".',
            }),
          ),
          defaultPrice: Schema.optionalKey(
            PriceSchema.annotate({
              description:
                "Default price. Cannot be zero, as in-app products are never free. Always in the developer's Checkout merchant currency.",
            }),
          ),
          gracePeriod: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Grace period of the subscription, specified in ISO 8601 format. Allows developers to give their subscribers a grace period when the payment for the new recurrence period is declined. Acceptable values are P0D (zero days), P3D (three days), P7D (seven days), P14D (14 days), and P30D (30 days).',
            }),
          ),
          listings: Schema.optionalKey(
            Schema.Record(Schema.String, InAppProductListingSchema).annotate({
              description:
                'List of localized title and description data. Map key is the language of the localized data, as defined by BCP-47, e.g. "en-US".',
            }),
          ),
          managedProductTaxesAndComplianceSettings: Schema.optionalKey(
            ManagedProductTaxAndComplianceSettingsSchema.annotate({
              description:
                'Details about taxes and legal compliance. Only applicable to managed products.',
            }),
          ),
          prices: Schema.optionalKey(
            Schema.Record(Schema.String, PriceSchema).annotate({
              description:
                'Prices per buyer region. None of these can be zero, as in-app products are never free. Map key is region code, as defined by ISO 3166-2.',
            }),
          ),
          purchaseType: Schema.optionalKey(
            Schema.Literals(['purchaseTypeUnspecified', 'managedUser', 'subscription']).annotate({
              description: 'The type of the product, e.g. a recurring subscription.',
            }),
          ),
          sku: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Stock-keeping-unit (SKU) of the product, unique within an app.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['statusUnspecified', 'active', 'inactive']).annotate({
              description: "The status of the product, e.g. whether it's active.",
            }),
          ),
          subscriptionPeriod: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subscription period, specified in ISO 8601 format. Acceptable values are P1W (one week), P1M (one month), P3M (three months), P6M (six months), and P1Y (one year).',
            }),
          ),
          subscriptionTaxesAndComplianceSettings: Schema.optionalKey(
            SubscriptionTaxAndComplianceSettingsSchema.annotate({
              description:
                'Details about taxes and legal compliance. Only applicable to subscription products.',
            }),
          ),
          trialPeriod: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Trial period, specified in ISO 8601 format. Acceptable values are anything between P7D (seven days) and P999D (999 days).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InAppProductSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameInappproductsSku: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          sku: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InAppProductSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidpublisherV3ApplicationsPackageNameInappproductsSku: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          sku: Schema.String,
          allowMissing: Schema.optionalKey(Schema.Boolean),
          autoConvertMissingPrices: Schema.optionalKey(Schema.Boolean),
          defaultLanguage: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Default language of the localized data, as defined by BCP-47. e.g. "en-US".',
            }),
          ),
          defaultPrice: Schema.optionalKey(
            PriceSchema.annotate({
              description:
                "Default price. Cannot be zero, as in-app products are never free. Always in the developer's Checkout merchant currency.",
            }),
          ),
          gracePeriod: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Grace period of the subscription, specified in ISO 8601 format. Allows developers to give their subscribers a grace period when the payment for the new recurrence period is declined. Acceptable values are P0D (zero days), P3D (three days), P7D (seven days), P14D (14 days), and P30D (30 days).',
            }),
          ),
          listings: Schema.optionalKey(
            Schema.Record(Schema.String, InAppProductListingSchema).annotate({
              description:
                'List of localized title and description data. Map key is the language of the localized data, as defined by BCP-47, e.g. "en-US".',
            }),
          ),
          managedProductTaxesAndComplianceSettings: Schema.optionalKey(
            ManagedProductTaxAndComplianceSettingsSchema.annotate({
              description:
                'Details about taxes and legal compliance. Only applicable to managed products.',
            }),
          ),
          prices: Schema.optionalKey(
            Schema.Record(Schema.String, PriceSchema).annotate({
              description:
                'Prices per buyer region. None of these can be zero, as in-app products are never free. Map key is region code, as defined by ISO 3166-2.',
            }),
          ),
          purchaseType: Schema.optionalKey(
            Schema.Literals(['purchaseTypeUnspecified', 'managedUser', 'subscription']).annotate({
              description: 'The type of the product, e.g. a recurring subscription.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['statusUnspecified', 'active', 'inactive']).annotate({
              description: "The status of the product, e.g. whether it's active.",
            }),
          ),
          subscriptionPeriod: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subscription period, specified in ISO 8601 format. Acceptable values are P1W (one week), P1M (one month), P3M (three months), P6M (six months), and P1Y (one year).',
            }),
          ),
          subscriptionTaxesAndComplianceSettings: Schema.optionalKey(
            SubscriptionTaxAndComplianceSettingsSchema.annotate({
              description:
                'Details about taxes and legal compliance. Only applicable to subscription products.',
            }),
          ),
          trialPeriod: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Trial period, specified in ISO 8601 format. Acceptable values are anything between P7D (seven days) and P999D (999 days).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InAppProductSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidpublisherV3ApplicationsPackageNameInappproductsSku: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          sku: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAndroidpublisherV3ApplicationsPackageNameInappproductsSku: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          sku: Schema.String,
          autoConvertMissingPrices: Schema.optionalKey(Schema.Boolean),
          defaultLanguage: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Default language of the localized data, as defined by BCP-47. e.g. "en-US".',
            }),
          ),
          defaultPrice: Schema.optionalKey(
            PriceSchema.annotate({
              description:
                "Default price. Cannot be zero, as in-app products are never free. Always in the developer's Checkout merchant currency.",
            }),
          ),
          gracePeriod: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Grace period of the subscription, specified in ISO 8601 format. Allows developers to give their subscribers a grace period when the payment for the new recurrence period is declined. Acceptable values are P0D (zero days), P3D (three days), P7D (seven days), P14D (14 days), and P30D (30 days).',
            }),
          ),
          listings: Schema.optionalKey(
            Schema.Record(Schema.String, InAppProductListingSchema).annotate({
              description:
                'List of localized title and description data. Map key is the language of the localized data, as defined by BCP-47, e.g. "en-US".',
            }),
          ),
          managedProductTaxesAndComplianceSettings: Schema.optionalKey(
            ManagedProductTaxAndComplianceSettingsSchema.annotate({
              description:
                'Details about taxes and legal compliance. Only applicable to managed products.',
            }),
          ),
          prices: Schema.optionalKey(
            Schema.Record(Schema.String, PriceSchema).annotate({
              description:
                'Prices per buyer region. None of these can be zero, as in-app products are never free. Map key is region code, as defined by ISO 3166-2.',
            }),
          ),
          purchaseType: Schema.optionalKey(
            Schema.Literals(['purchaseTypeUnspecified', 'managedUser', 'subscription']).annotate({
              description: 'The type of the product, e.g. a recurring subscription.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['statusUnspecified', 'active', 'inactive']).annotate({
              description: "The status of the product, e.g. whether it's active.",
            }),
          ),
          subscriptionPeriod: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subscription period, specified in ISO 8601 format. Acceptable values are P1W (one week), P1M (one month), P3M (three months), P6M (six months), and P1Y (one year).',
            }),
          ),
          subscriptionTaxesAndComplianceSettings: Schema.optionalKey(
            SubscriptionTaxAndComplianceSettingsSchema.annotate({
              description:
                'Details about taxes and legal compliance. Only applicable to subscription products.',
            }),
          ),
          trialPeriod: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Trial period, specified in ISO 8601 format. Acceptable values are anything between P7D (seven days) and P999D (999 days).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InAppProductSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameOrdersOrderIdRefund: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          orderId: Schema.String,
          revoke: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNamePricingConvertRegionPrices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          price: Schema.optionalKey(
            MoneySchema.annotate({
              description: 'The intital price to convert other regions from. Tax exclusive.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConvertRegionPricesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          productId: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductPurchaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenAcknowledge:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            packageName: Schema.String,
            productId: Schema.String,
            token: Schema.String,
            developerPayload: Schema.optionalKey(
              Schema.String.annotate({ description: 'Payload to attach to the purchase.' }),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenConsume:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            packageName: Schema.String,
            productId: Schema.String,
            token: Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensToken:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            packageName: Schema.String,
            subscriptionId: Schema.String,
            token: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(SubscriptionPurchaseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenAcknowledge:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            packageName: Schema.String,
            subscriptionId: Schema.String,
            token: Schema.String,
            developerPayload: Schema.optionalKey(
              Schema.String.annotate({ description: 'Payload to attach to the purchase.' }),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenCancel:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            packageName: Schema.String,
            subscriptionId: Schema.String,
            token: Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenDefer:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            packageName: Schema.String,
            subscriptionId: Schema.String,
            token: Schema.String,
            deferralInfo: Schema.optionalKey(
              SubscriptionDeferralInfoSchema.annotate({
                description:
                  'The information about the new desired expiry time for the subscription.',
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(SubscriptionPurchasesDeferResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenRefund:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            packageName: Schema.String,
            subscriptionId: Schema.String,
            token: Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenRevoke:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            packageName: Schema.String,
            subscriptionId: Schema.String,
            token: Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsv2TokensToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionPurchaseV2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNamePurchasesVoidedpurchases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          endTime: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          startIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          startTime: Schema.optionalKey(Schema.String),
          token: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VoidedPurchasesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameReviews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          startIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          token: Schema.optionalKey(Schema.String),
          translationLanguage: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReviewsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameReviewsReviewId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          reviewId: Schema.String,
          translationLanguage: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameReviewsReviewIdReply: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          reviewId: Schema.String,
          replyText: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The text to set as the reply. Replies of more than approximately 350 characters will be rejected. HTML tags will be stripped.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReviewsReplyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          showArchived: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSubscriptionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          productId: Schema.optionalKey(Schema.String),
          'regionsVersion.version': Schema.optionalKey(Schema.String),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. Whether this subscription is archived. Archived subscriptions are not available to any subscriber any longer, cannot be updated, and are not returned in list requests unless the show archived flag is passed in.',
              readOnly: true,
            }),
          ),
          basePlans: Schema.optionalKey(
            Schema.Array(BasePlanSchema).annotate({
              description:
                'The set of base plans for this subscription. Represents the prices and duration of the subscription if no other offers apply.',
            }),
          ),
          listings: Schema.optionalKey(
            Schema.Array(SubscriptionListingSchema).annotate({
              description:
                'Required. List of localized listings for this subscription. Must contain at least an entry for the default language of the parent app.',
            }),
          ),
          taxAndComplianceSettings: Schema.optionalKey(
            SubscriptionTaxAndComplianceSettingsSchema.annotate({
              description: 'Details about taxes and legal compliance.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          productId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          productId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          productId: Schema.String,
          'regionsVersion.version': Schema.optionalKey(Schema.String),
          updateMask: Schema.optionalKey(Schema.String),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. Whether this subscription is archived. Archived subscriptions are not available to any subscriber any longer, cannot be updated, and are not returned in list requests unless the show archived flag is passed in.',
              readOnly: true,
            }),
          ),
          basePlans: Schema.optionalKey(
            Schema.Array(BasePlanSchema).annotate({
              description:
                'The set of base plans for this subscription. Represents the prices and duration of the subscription if no other offers apply.',
            }),
          ),
          listings: Schema.optionalKey(
            Schema.Array(SubscriptionListingSchema).annotate({
              description:
                'Required. List of localized listings for this subscription. Must contain at least an entry for the default language of the parent app.',
            }),
          ),
          taxAndComplianceSettings: Schema.optionalKey(
            SubscriptionTaxAndComplianceSettingsSchema.annotate({
              description: 'Details about taxes and legal compliance.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            packageName: Schema.String,
            productId: Schema.String,
            basePlanId: Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffers:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            packageName: Schema.String,
            productId: Schema.String,
            basePlanId: Schema.String,
            pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            pageToken: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ListSubscriptionOffersResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffers:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            packageName: Schema.String,
            productId: Schema.String,
            basePlanId: Schema.String,
            offerId: Schema.optionalKey(Schema.String),
            'regionsVersion.version': Schema.optionalKey(Schema.String),
            offerTags: Schema.optionalKey(
              Schema.Array(OfferTagSchema).annotate({
                description:
                  'List of up to 20 custom tags specified for this offer, and returned to the app through the billing library.',
              }),
            ),
            otherRegionsConfig: Schema.optionalKey(
              OtherRegionsSubscriptionOfferConfigSchema.annotate({
                description:
                  'The configuration for any new locations Play may launch in the future.',
              }),
            ),
            phases: Schema.optionalKey(
              Schema.Array(SubscriptionOfferPhaseSchema).annotate({
                description:
                  'Required. The phases of this subscription offer. Must contain at least one entry, and may contain at most five. Users will always receive all these phases in the specified order. Phases may not be added, removed, or reordered after initial creation.',
              }),
            ),
            regionalConfigs: Schema.optionalKey(
              Schema.Array(RegionalSubscriptionOfferConfigSchema).annotate({
                description:
                  'Required. The region-specific configuration of this offer. Must contain at least one entry.',
              }),
            ),
            state: Schema.optionalKey(
              Schema.Literals(['STATE_UNSPECIFIED', 'DRAFT', 'ACTIVE', 'INACTIVE']).annotate({
                description:
                  'Output only. The current state of this offer. Can be changed using Activate and Deactivate actions. NB: the base plan state supersedes this state, so an active offer may not be available if the base plan is not active.',
                readOnly: true,
              }),
            ),
            targeting: Schema.optionalKey(
              SubscriptionOfferTargetingSchema.annotate({
                description:
                  'The requirements that users need to fulfil to be eligible for this offer. Represents the requirements that Play will evaluate to decide whether an offer should be returned. Developers may further filter these offers themselves.',
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(SubscriptionOfferSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            packageName: Schema.String,
            productId: Schema.String,
            basePlanId: Schema.String,
            offerId: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(SubscriptionOfferSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            packageName: Schema.String,
            productId: Schema.String,
            basePlanId: Schema.String,
            offerId: Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            packageName: Schema.String,
            productId: Schema.String,
            basePlanId: Schema.String,
            offerId: Schema.String,
            'regionsVersion.version': Schema.optionalKey(Schema.String),
            updateMask: Schema.optionalKey(Schema.String),
            offerTags: Schema.optionalKey(
              Schema.Array(OfferTagSchema).annotate({
                description:
                  'List of up to 20 custom tags specified for this offer, and returned to the app through the billing library.',
              }),
            ),
            otherRegionsConfig: Schema.optionalKey(
              OtherRegionsSubscriptionOfferConfigSchema.annotate({
                description:
                  'The configuration for any new locations Play may launch in the future.',
              }),
            ),
            phases: Schema.optionalKey(
              Schema.Array(SubscriptionOfferPhaseSchema).annotate({
                description:
                  'Required. The phases of this subscription offer. Must contain at least one entry, and may contain at most five. Users will always receive all these phases in the specified order. Phases may not be added, removed, or reordered after initial creation.',
              }),
            ),
            regionalConfigs: Schema.optionalKey(
              Schema.Array(RegionalSubscriptionOfferConfigSchema).annotate({
                description:
                  'Required. The region-specific configuration of this offer. Must contain at least one entry.',
              }),
            ),
            state: Schema.optionalKey(
              Schema.Literals(['STATE_UNSPECIFIED', 'DRAFT', 'ACTIVE', 'INACTIVE']).annotate({
                description:
                  'Output only. The current state of this offer. Can be changed using Activate and Deactivate actions. NB: the base plan state supersedes this state, so an active offer may not be available if the base plan is not active.',
                readOnly: true,
              }),
            ),
            targeting: Schema.optionalKey(
              SubscriptionOfferTargetingSchema.annotate({
                description:
                  'The requirements that users need to fulfil to be eligible for this offer. Represents the requirements that Play will evaluate to decide whether an offer should be returned. Developers may further filter these offers themselves.',
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(SubscriptionOfferSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdActivate:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            packageName: Schema.String,
            productId: Schema.String,
            basePlanId: Schema.String,
            offerId: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(SubscriptionOfferSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdDeactivate:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            packageName: Schema.String,
            productId: Schema.String,
            basePlanId: Schema.String,
            offerId: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(SubscriptionOfferSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdActivate:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            packageName: Schema.String,
            productId: Schema.String,
            basePlanId: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(SubscriptionSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdDeactivate:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            packageName: Schema.String,
            productId: Schema.String,
            basePlanId: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(SubscriptionSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdMigratePrices:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            packageName: Schema.String,
            productId: Schema.String,
            basePlanId: Schema.String,
            regionalPriceMigrations: Schema.optionalKey(
              Schema.Array(RegionalPriceMigrationConfigSchema).annotate({
                description: 'Required. The regional prices to update.',
              }),
            ),
            regionsVersion: Schema.optionalKey(
              RegionsVersionSchema.annotate({
                description:
                  'Required. The version of the available regions being used for the regional_price_migrations.',
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MigrateBasePlanPricesResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdArchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          productId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          versionCode: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SystemApksListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          versionCode: Schema.String,
          deviceSpec: Schema.optionalKey(
            DeviceSpecSchema.annotate({ description: 'The device spec used to generate the APK.' }),
          ),
          variantId: Schema.optionalKey(
            Schema.Number.check(Schema.isUint32()).annotate({
              description: 'Output only. The ID of a previously created system APK variant.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VariantSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          packageName: Schema.String,
          versionCode: Schema.String,
          variantId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VariantSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantIdDownload:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
            access_token: Schema.optionalKey(Schema.String),
            alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
            callback: Schema.optionalKey(Schema.String),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            upload_protocol: Schema.optionalKey(Schema.String),
            uploadType: Schema.optionalKey(Schema.String),
            packageName: Schema.String,
            versionCode: Schema.String,
            variantId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidpublisherV3Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExternalTransactionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidpublisherV3Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAndroidpublisherV3Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          accessState: Schema.optionalKey(
            Schema.Literals([
              'ACCESS_STATE_UNSPECIFIED',
              'INVITED',
              'INVITATION_EXPIRED',
              'ACCESS_GRANTED',
              'ACCESS_EXPIRED',
            ]).annotate({
              description: "Output only. The state of the user's access to the Play Console.",
              readOnly: true,
            }),
          ),
          developerAccountPermissions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).annotate({
              description: 'Permissions for the user which apply across the developer account.',
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({ description: "Immutable. The user's email address." }),
          ),
          expirationTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The time at which the user's access expires, if set. When setting this value, it must always be in the future.",
            }),
          ),
          grants: Schema.optionalKey(
            Schema.Array(GrantSchema).annotate({
              description: 'Output only. Per-app permissions for the user.',
              readOnly: true,
            }),
          ),
          partial: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Output only. Whether there are more permissions for the user that are not represented here. This can happen if the caller does not have permission to manage all apps in the account. This is also `true` if this user is the account owner. If this field is `true`, it should be taken as a signal that this user cannot be fully managed via the API. That is, the API caller is not be able to manage all of the permissions this user holds, either because it doesn't know about them or because the user is the account owner.",
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3NameRefund: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          fullRefund: Schema.optionalKey(
            FullRefundSchema.annotate({ description: 'A full-amount refund.' }),
          ),
          partialRefund: Schema.optionalKey(
            PartialRefundSchema.annotate({ description: 'A partial refund.' }),
          ),
          refundTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. The time that the transaction was refunded.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExternalTransactionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ParentExternalTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          externalTransactionId: Schema.optionalKey(Schema.String),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The time when this transaction was created. This is the time when Google was notified of the transaction.',
              readOnly: true,
            }),
          ),
          currentPreTaxAmount: Schema.optionalKey(
            PriceSchema.annotate({
              description:
                'Output only. The current transaction amount before tax. This represents the current pre-tax amount including any refunds that may have been applied to this transaction.',
              readOnly: true,
            }),
          ),
          currentTaxAmount: Schema.optionalKey(
            PriceSchema.annotate({
              description:
                'Output only. The current tax amount. This represents the current tax amount including any refunds that may have been applied to this transaction.',
              readOnly: true,
            }),
          ),
          oneTimeTransaction: Schema.optionalKey(
            OneTimeExternalTransactionSchema.annotate({
              description: 'This is a one-time transaction and not part of a subscription.',
            }),
          ),
          originalPreTaxAmount: Schema.optionalKey(
            PriceSchema.annotate({
              description:
                'Required. The original transaction amount before taxes. This represents the pre-tax amount originally notified to Google before any refunds were applied.',
            }),
          ),
          originalTaxAmount: Schema.optionalKey(
            PriceSchema.annotate({
              description:
                'Required. The original tax amount. This represents the tax amount originally notified to Google before any refunds were applied.',
            }),
          ),
          packageName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Output only. The resource name of the external transaction. The package name of the application the inapp products were sold (for example, 'com.some.app').",
              readOnly: true,
            }),
          ),
          recurringTransaction: Schema.optionalKey(
            RecurringExternalTransactionSchema.annotate({
              description: 'This transaction is part of a recurring series of transactions.',
            }),
          ),
          testPurchase: Schema.optionalKey(
            ExternalTransactionTestPurchaseSchema.annotate({
              description:
                'Output only. If set, this transaction was a test purchase. Google will not charge for a test transaction.',
              readOnly: true,
            }),
          ),
          transactionState: Schema.optionalKey(
            Schema.Literals([
              'TRANSACTION_STATE_UNSPECIFIED',
              'TRANSACTION_REPORTED',
              'TRANSACTION_CANCELED',
            ]).annotate({
              description: 'Output only. The current state of the transaction.',
              readOnly: true,
            }),
          ),
          transactionTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. The time when the transaction was completed.',
            }),
          ),
          userTaxAddress: Schema.optionalKey(
            ExternalTransactionAddressSchema.annotate({
              description: 'Required. User address for tax computation.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExternalTransactionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ParentGrants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          appLevelPermissions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).annotate({ description: 'The permissions granted to the user for this app.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. Resource name for this grant, following the pattern "developers/{developer}/users/{email}/grants/{package_name}". If this grant is for a draft app, the app ID will be used in this resource name instead of the package name.',
            }),
          ),
          packageName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Immutable. The package name of the app. This will be empty for draft apps.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GrantSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ParentUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListUsersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ParentUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          accessState: Schema.optionalKey(
            Schema.Literals([
              'ACCESS_STATE_UNSPECIFIED',
              'INVITED',
              'INVITATION_EXPIRED',
              'ACCESS_GRANTED',
              'ACCESS_EXPIRED',
            ]).annotate({
              description: "Output only. The state of the user's access to the Play Console.",
              readOnly: true,
            }),
          ),
          developerAccountPermissions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).annotate({
              description: 'Permissions for the user which apply across the developer account.',
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({ description: "Immutable. The user's email address." }),
          ),
          expirationTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The time at which the user's access expires, if set. When setting this value, it must always be in the future.",
            }),
          ),
          grants: Schema.optionalKey(
            Schema.Array(GrantSchema).annotate({
              description: 'Output only. Per-app permissions for the user.',
              readOnly: true,
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. Resource name for this user, following the pattern "developers/{developer}/users/{email}".',
            }),
          ),
          partial: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Output only. Whether there are more permissions for the user that are not represented here. This can happen if the caller does not have permission to manage all apps in the account. This is also `true` if this user is the account owner. If this field is `true`, it should be taken as a signal that this user cannot be fully managed via the API. That is, the API caller is not be able to manage all of the permissions this user holds, either because it doesn't know about them or because the user is the account owner.",
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AdministratorSchema,
  AdministratorWebTokenSchema,
  AdministratorWebTokenSpecManagedConfigurationsSchema,
  AdministratorWebTokenSpecPlaySearchSchema,
  AdministratorWebTokenSpecPrivateAppsSchema,
  AdministratorWebTokenSpecStoreBuilderSchema,
  AdministratorWebTokenSpecWebAppsSchema,
  AdministratorWebTokenSpecZeroTouchSchema,
  AppRestrictionsSchemaSchema,
  ApprovalUrlInfoSchema,
  AuthenticationTokenSchema,
  ConfigurationVariablesSchema,
  CreateEnrollmentTokenResponseSchema,
  DeviceReportSchema,
  DeviceSchema,
  DeviceStateSchema,
  DevicesListResponseSchema,
  EnterpriseAccountSchema,
  EnterpriseSchema,
  EnterprisesListResponseSchema,
  EnterprisesSendTestPushNotificationResponseSchema,
  EntitlementSchema,
  EntitlementsListResponseSchema,
  GoogleAuthenticationSettingsSchema,
  GroupLicenseSchema,
  GroupLicenseUsersListResponseSchema,
  GroupLicensesListResponseSchema,
  InstallSchema,
  InstallsListResponseSchema,
  LocalizedTextSchema,
  ManagedConfigurationSchema,
  ManagedConfigurationsForDeviceListResponseSchema,
  ManagedConfigurationsForUserListResponseSchema,
  ManagedConfigurationsSettingsListResponseSchema,
  ManagedPropertySchema,
  NotificationSetSchema,
  PermissionSchema,
  PolicySchema,
  ProductPermissionsSchema,
  ProductSchema,
  ProductSetSchema,
  ProductVisibilitySchema,
  ProductsGenerateApprovalUrlResponseSchema,
  ProductsListResponseSchema,
  ServiceAccountKeySchema,
  ServiceAccountKeysListResponseSchema,
  ServiceAccountSchema,
  SignupInfoSchema,
  StoreClusterSchema,
  StoreLayoutClustersListResponseSchema,
  StoreLayoutPagesListResponseSchema,
  StoreLayoutSchema,
  StorePageSchema,
  UserSchema,
  UsersListResponseSchema,
  WebAppIconSchema,
  WebAppSchema,
  WebAppsListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const androidenterpriseRouter = t.router({
  getAndroidenterpriseV1Enterprises: t.procedure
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
        domain: z.string(),
      }),
    )
    .output(EnterprisesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidenterpriseV1EnterprisesAcknowledgeNotificationSet: t.procedure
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
        notificationSetId: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidenterpriseV1EnterprisesCompleteSignup: t.procedure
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
        completionToken: z.string().exactOptional(),
        enterpriseToken: z.string().exactOptional(),
      }),
    )
    .output(EnterpriseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidenterpriseV1EnterprisesEnroll: t.procedure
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
        token: z.string(),
        administrator: z
          .array(AdministratorSchema)
          .meta({
            description:
              'Admins of the enterprise. This is only supported for enterprises created via the EMM-initiated flow.',
          })
          .exactOptional(),
        googleAuthenticationSettings: GoogleAuthenticationSettingsSchema.meta({
          description: 'Output only. Settings for Google-provided user authentication.',
          readOnly: true,
        }).exactOptional(),
        id: z.string().meta({ description: 'The unique ID for the enterprise.' }).exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the enterprise, for example, "Example, Inc".' })
          .exactOptional(),
        primaryDomain: z
          .string()
          .meta({ description: 'The enterprise\'s primary domain, such as "example.com".' })
          .exactOptional(),
      }),
    )
    .output(EnterpriseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidenterpriseV1EnterprisesPullNotificationSet: t.procedure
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
        requestMode: z.enum(['waitForNotifications', 'returnImmediately']).exactOptional(),
      }),
    )
    .output(NotificationSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidenterpriseV1EnterprisesSignupUrl: t.procedure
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
        callbackUrl: z.string().exactOptional(),
      }),
    )
    .output(SignupInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseId: t.procedure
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
        enterpriseId: z.string(),
      }),
    )
    .output(EnterpriseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidenterpriseV1EnterprisesEnterpriseIdAccount: t.procedure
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
        enterpriseId: z.string(),
        accountEmail: z
          .string()
          .meta({ description: 'The email address of the service account.' })
          .exactOptional(),
      }),
    )
    .output(EnterpriseAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidenterpriseV1EnterprisesEnterpriseIdCreateEnrollmentToken: t.procedure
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
        enterpriseId: z.string(),
        deviceType: z.enum(['unknown', 'dedicatedDevice', 'knowledgeWorker']).exactOptional(),
      }),
    )
    .output(CreateEnrollmentTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidenterpriseV1EnterprisesEnterpriseIdCreateWebToken: t.procedure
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
        enterpriseId: z.string(),
        managedConfigurations: AdministratorWebTokenSpecManagedConfigurationsSchema.meta({
          description: 'Options for displaying the Managed Configuration page.',
        }).exactOptional(),
        parent: z
          .string()
          .meta({
            description:
              'The URI of the parent frame hosting the iframe. To prevent XSS, the iframe may not be hosted at other URIs. This URI must be https. Use whitespaces to separate multiple parent URIs.',
          })
          .exactOptional(),
        permission: z
          .array(z.enum(['unknown', 'approveApps', 'manageMcm']))
          .meta({ description: 'Deprecated. Use PlaySearch.approveApps.' })
          .exactOptional(),
        playSearch: AdministratorWebTokenSpecPlaySearchSchema.meta({
          description: 'Options for displaying the managed Play Search apps page.',
        }).exactOptional(),
        privateApps: AdministratorWebTokenSpecPrivateAppsSchema.meta({
          description: 'Options for displaying the Private Apps page.',
        }).exactOptional(),
        storeBuilder: AdministratorWebTokenSpecStoreBuilderSchema.meta({
          description: 'Options for displaying the Organize apps page.',
        }).exactOptional(),
        webApps: AdministratorWebTokenSpecWebAppsSchema.meta({
          description: 'Options for displaying the Web Apps page.',
        }).exactOptional(),
        zeroTouch: AdministratorWebTokenSpecZeroTouchSchema.meta({
          description: 'Options for displaying the Zero Touch page.',
        }).exactOptional(),
      }),
    )
    .output(AdministratorWebTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicenses: t.procedure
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
        enterpriseId: z.string(),
      }),
    )
    .output(GroupLicensesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseId: t.procedure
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
        enterpriseId: z.string(),
        groupLicenseId: z.string(),
      }),
    )
    .output(GroupLicenseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdUsers: t.procedure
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
        enterpriseId: z.string(),
        groupLicenseId: z.string(),
      }),
    )
    .output(GroupLicenseUsersListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdProducts: t.procedure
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
        enterpriseId: z.string(),
        approved: z.boolean().exactOptional(),
        language: z.string().exactOptional(),
        maxResults: z.int().exactOptional(),
        query: z.string().exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(ProductsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductId: t.procedure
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
        enterpriseId: z.string(),
        productId: z.string(),
        language: z.string().exactOptional(),
      }),
    )
    .output(ProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdAppRestrictionsSchema: t.procedure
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
        enterpriseId: z.string(),
        productId: z.string(),
        language: z.string().exactOptional(),
      }),
    )
    .output(AppRestrictionsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdApprove: t.procedure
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
        enterpriseId: z.string(),
        productId: z.string(),
        approvalUrlInfo: ApprovalUrlInfoSchema.meta({
          description:
            "The approval URL that was shown to the user. Only the permissions shown to the user with that URL will be accepted, which may not be the product's entire set of permissions. For example, the URL may only display new permissions from an update after the product was approved, or not include new permissions if the product was updated since the URL was generated.",
        }).exactOptional(),
        approvedPermissions: z
          .enum(['currentPermissionsOnly', 'allPermissions'])
          .meta({
            description:
              'Sets how new permission requests for the product are handled. "allPermissions" automatically approves all current and future permissions for the product. "currentPermissionsOnly" approves the current set of permissions for the product, but any future permissions added through updates will require manual reapproval. If not specified, only the current set of permissions will be approved.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdGenerateApprovalUrl: t.procedure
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
        enterpriseId: z.string(),
        productId: z.string(),
        languageCode: z.string().exactOptional(),
      }),
    )
    .output(ProductsGenerateApprovalUrlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdManagedConfigurationsSettings:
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
          enterpriseId: z.string(),
          productId: z.string(),
        }),
      )
      .output(ManagedConfigurationsSettingsListResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdPermissions: t.procedure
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
        enterpriseId: z.string(),
        productId: z.string(),
      }),
    )
    .output(ProductPermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdUnapprove: t.procedure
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
        enterpriseId: z.string(),
        productId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidenterpriseV1EnterprisesEnterpriseIdSendTestPushNotification: t.procedure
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
        enterpriseId: z.string(),
      }),
    )
    .output(EnterprisesSendTestPushNotificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccount: t.procedure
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
        enterpriseId: z.string(),
        keyType: z.enum(['googleCredentials', 'pkcs12']).exactOptional(),
      }),
    )
    .output(ServiceAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeys: t.procedure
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
        enterpriseId: z.string(),
      }),
    )
    .output(ServiceAccountKeysListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeys: t.procedure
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
        enterpriseId: z.string(),
        data: z
          .string()
          .meta({
            description:
              'The body of the private key credentials file, in string format. This is only populated when the ServiceAccountKey is created, and is not stored by Google.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'An opaque, unique identifier for this ServiceAccountKey. Assigned by the server.',
          })
          .exactOptional(),
        publicData: z
          .string()
          .meta({
            description:
              'Public key data for the credentials file. This is an X.509 cert. If you are using the googleCredentials key type, this is identical to the cert that can be retrieved by using the X.509 cert url inside of the credentials file.',
          })
          .exactOptional(),
        type: z
          .enum(['googleCredentials', 'pkcs12'])
          .meta({ description: 'The file format of the generated key data.' })
          .exactOptional(),
      }),
    )
    .output(ServiceAccountKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysKeyId: t.procedure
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
        enterpriseId: z.string(),
        keyId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayout: t.procedure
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
        enterpriseId: z.string(),
      }),
    )
    .output(StoreLayoutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayout: t.procedure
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
        enterpriseId: z.string(),
        homepageId: z
          .string()
          .meta({
            description:
              'The ID of the store page to be used as the homepage. The homepage is the first page shown in the managed Google Play Store. Not specifying a homepage is equivalent to setting the store layout type to "basic".',
          })
          .exactOptional(),
        storeLayoutType: z
          .enum(['unknown', 'basic', 'custom'])
          .meta({
            description:
              'The store layout type. By default, this value is set to "basic" if the homepageId field is not set, and to "custom" otherwise. If set to "basic", the layout will consist of all approved apps that have been whitelisted for the user.',
          })
          .exactOptional(),
      }),
    )
    .output(StoreLayoutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPages: t.procedure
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
        enterpriseId: z.string(),
      }),
    )
    .output(StoreLayoutPagesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPages: t.procedure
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
        enterpriseId: z.string(),
        id: z
          .string()
          .meta({
            description: 'Unique ID of this page. Assigned by the server. Immutable once assigned.',
          })
          .exactOptional(),
        link: z
          .array(z.string())
          .meta({
            description:
              "Ordered list of pages a user should be able to reach from this page. The list can't include this page. It is recommended that the basic pages are created first, before adding the links between pages. The API doesn't verify that the pages exist or the pages are reachable.",
          })
          .exactOptional(),
        name: z
          .array(LocalizedTextSchema)
          .meta({
            description:
              'Ordered list of localized strings giving the name of this page. The text displayed is the one that best matches the user locale, or the first entry if there is no good match. There needs to be at least one entry.',
          })
          .exactOptional(),
      }),
    )
    .output(StorePageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageId: t.procedure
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
        enterpriseId: z.string(),
        pageId: z.string(),
      }),
    )
    .output(StorePageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageId: t.procedure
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
        enterpriseId: z.string(),
        pageId: z.string(),
        id: z
          .string()
          .meta({
            description: 'Unique ID of this page. Assigned by the server. Immutable once assigned.',
          })
          .exactOptional(),
        link: z
          .array(z.string())
          .meta({
            description:
              "Ordered list of pages a user should be able to reach from this page. The list can't include this page. It is recommended that the basic pages are created first, before adding the links between pages. The API doesn't verify that the pages exist or the pages are reachable.",
          })
          .exactOptional(),
        name: z
          .array(LocalizedTextSchema)
          .meta({
            description:
              'Ordered list of localized strings giving the name of this page. The text displayed is the one that best matches the user locale, or the first entry if there is no good match. There needs to be at least one entry.',
          })
          .exactOptional(),
      }),
    )
    .output(StorePageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageId: t.procedure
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
        enterpriseId: z.string(),
        pageId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClusters: t.procedure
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
        enterpriseId: z.string(),
        pageId: z.string(),
      }),
    )
    .output(StoreLayoutClustersListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClusters: t.procedure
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
        enterpriseId: z.string(),
        pageId: z.string(),
        id: z
          .string()
          .meta({
            description:
              'Unique ID of this cluster. Assigned by the server. Immutable once assigned.',
          })
          .exactOptional(),
        name: z
          .array(LocalizedTextSchema)
          .meta({
            description:
              'Ordered list of localized strings giving the name of this page. The text displayed is the one that best matches the user locale, or the first entry if there is no good match. There needs to be at least one entry.',
          })
          .exactOptional(),
        orderInPage: z
          .string()
          .meta({
            description:
              "String (US-ASCII only) used to determine order of this cluster within the parent page's elements. Page elements are sorted in lexicographic order of this field. Duplicated values are allowed, but ordering between elements with duplicate order is undefined. The value of this field is never visible to a user, it is used solely for the purpose of defining an ordering. Maximum length is 256 characters.",
          })
          .exactOptional(),
        productId: z
          .array(z.string())
          .meta({
            description:
              'List of products in the order they are displayed in the cluster. There should not be duplicates within a cluster.',
          })
          .exactOptional(),
      }),
    )
    .output(StoreClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterId: t.procedure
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
        enterpriseId: z.string(),
        pageId: z.string(),
        clusterId: z.string(),
      }),
    )
    .output(StoreClusterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterId: t.procedure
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
        enterpriseId: z.string(),
        pageId: z.string(),
        clusterId: z.string(),
        id: z
          .string()
          .meta({
            description:
              'Unique ID of this cluster. Assigned by the server. Immutable once assigned.',
          })
          .exactOptional(),
        name: z
          .array(LocalizedTextSchema)
          .meta({
            description:
              'Ordered list of localized strings giving the name of this page. The text displayed is the one that best matches the user locale, or the first entry if there is no good match. There needs to be at least one entry.',
          })
          .exactOptional(),
        orderInPage: z
          .string()
          .meta({
            description:
              "String (US-ASCII only) used to determine order of this cluster within the parent page's elements. Page elements are sorted in lexicographic order of this field. Duplicated values are allowed, but ordering between elements with duplicate order is undefined. The value of this field is never visible to a user, it is used solely for the purpose of defining an ordering. Maximum length is 256 characters.",
          })
          .exactOptional(),
        productId: z
          .array(z.string())
          .meta({
            description:
              'List of products in the order they are displayed in the cluster. There should not be duplicates within a cluster.',
          })
          .exactOptional(),
      }),
    )
    .output(StoreClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterId:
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
          enterpriseId: z.string(),
          pageId: z.string(),
          clusterId: z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidenterpriseV1EnterprisesEnterpriseIdUnenroll: t.procedure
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
        enterpriseId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsers: t.procedure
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
        enterpriseId: z.string(),
        email: z.string(),
      }),
    )
    .output(UsersListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidenterpriseV1EnterprisesEnterpriseIdUsers: t.procedure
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
        enterpriseId: z.string(),
        accountIdentifier: z
          .string()
          .meta({
            description:
              'A unique identifier you create for this user, such as "user342" or "asset#44418". Do not use personally identifiable information (PII) for this property. Must always be set for EMM-managed users. Not set for Google-managed users.',
          })
          .exactOptional(),
        accountType: z
          .enum(['deviceAccount', 'userAccount'])
          .meta({
            description:
              'The type of account that this user represents. A userAccount can be installed on multiple devices, but a deviceAccount is specific to a single device. An EMM-managed user (emmManaged) can be either type (userAccount, deviceAccount), but a Google-managed user (googleManaged) is always a userAccount.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'The name that will appear in user interfaces. Setting this property is optional when creating EMM-managed users. If you do set this property, use something generic about the organization (such as "Example, Inc.") or your name (as EMM). Not used for Google-managed user accounts. @mutable androidenterprise.users.update',
          })
          .exactOptional(),
        id: z.string().meta({ description: 'The unique ID for the user.' }).exactOptional(),
        managementType: z
          .enum(['googleManaged', 'emmManaged'])
          .meta({
            description:
              'The entity that manages the user. With googleManaged users, the source of truth is Google so EMMs have to make sure a Google Account exists for the user. With emmManaged users, the EMM is in charge.',
          })
          .exactOptional(),
        primaryEmail: z
          .string()
          .meta({
            description:
              'The user\'s primary email address, for example, "jsmith@example.com". Will always be set for Google managed users and not set for EMM managed users.',
          })
          .exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserId: t.procedure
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
        enterpriseId: z.string(),
        userId: z.string(),
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserId: t.procedure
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
        enterpriseId: z.string(),
        userId: z.string(),
        accountIdentifier: z
          .string()
          .meta({
            description:
              'A unique identifier you create for this user, such as "user342" or "asset#44418". Do not use personally identifiable information (PII) for this property. Must always be set for EMM-managed users. Not set for Google-managed users.',
          })
          .exactOptional(),
        accountType: z
          .enum(['deviceAccount', 'userAccount'])
          .meta({
            description:
              'The type of account that this user represents. A userAccount can be installed on multiple devices, but a deviceAccount is specific to a single device. An EMM-managed user (emmManaged) can be either type (userAccount, deviceAccount), but a Google-managed user (googleManaged) is always a userAccount.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'The name that will appear in user interfaces. Setting this property is optional when creating EMM-managed users. If you do set this property, use something generic about the organization (such as "Example, Inc.") or your name (as EMM). Not used for Google-managed user accounts. @mutable androidenterprise.users.update',
          })
          .exactOptional(),
        id: z.string().meta({ description: 'The unique ID for the user.' }).exactOptional(),
        managementType: z
          .enum(['googleManaged', 'emmManaged'])
          .meta({
            description:
              'The entity that manages the user. With googleManaged users, the source of truth is Google so EMMs have to make sure a Google Account exists for the user. With emmManaged users, the EMM is in charge.',
          })
          .exactOptional(),
        primaryEmail: z
          .string()
          .meta({
            description:
              'The user\'s primary email address, for example, "jsmith@example.com". Will always be set for Google managed users and not set for EMM managed users.',
          })
          .exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserId: t.procedure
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
        enterpriseId: z.string(),
        userId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAuthenticationToken: t.procedure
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
        enterpriseId: z.string(),
        userId: z.string(),
      }),
    )
    .output(AuthenticationTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSet: t.procedure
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
        enterpriseId: z.string(),
        userId: z.string(),
      }),
    )
    .output(ProductSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSet: t.procedure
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
        enterpriseId: z.string(),
        userId: z.string(),
        productId: z
          .array(z.string())
          .meta({ description: 'The list of product IDs making up the set of products.' })
          .exactOptional(),
        productSetBehavior: z
          .enum(['unknown', 'whitelist', 'includeAll', 'allApproved'])
          .meta({
            description:
              'The interpretation of this product set. "unknown" should never be sent and is ignored if received. "whitelist" means that the user is entitled to access the product set. "includeAll" means that all products are accessible, including products that are approved, products with revoked approval, and products that have never been approved. "allApproved" means that the user is entitled to access all products that are approved for the enterprise. If the value is "allApproved" or "includeAll", the productId field is ignored. If no value is provided, it is interpreted as "whitelist" for backwards compatibility. Further "allApproved" or "includeAll" does not enable automatic visibility of "alpha" or "beta" tracks for Android app. Use ProductVisibility to enable "alpha" or "beta" tracks per user.',
          })
          .exactOptional(),
        productVisibility: z
          .array(ProductVisibilitySchema)
          .meta({
            description:
              "Additional list of product IDs making up the product set. Unlike the productID array, in this list It's possible to specify which tracks (alpha, beta, production) of a product are visible to the user. See ProductVisibility and its fields for more information. Specifying the same product ID both here and in the productId array is not allowed and it will result in an error.",
          })
          .exactOptional(),
      }),
    )
    .output(ProductSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDeviceAccess: t.procedure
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
        enterpriseId: z.string(),
        userId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevices: t.procedure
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
        enterpriseId: z.string(),
        userId: z.string(),
      }),
    )
    .output(DevicesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceId: t.procedure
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
        enterpriseId: z.string(),
        userId: z.string(),
        deviceId: z.string(),
      }),
    )
    .output(DeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceId: t.procedure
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
        enterpriseId: z.string(),
        userId: z.string(),
        deviceId: z.string(),
        updateMask: z.string().exactOptional(),
        androidId: z
          .string()
          .meta({
            description:
              'The Google Play Services Android ID for the device encoded as a lowercase hex string. For example, "123456789abcdef0".',
          })
          .exactOptional(),
        device: z
          .string()
          .meta({
            description:
              'The internal hardware codename of the device. This comes from android.os.Build.DEVICE. (field named "device" per logs/wireless/android/android_checkin.proto)',
          })
          .exactOptional(),
        latestBuildFingerprint: z
          .string()
          .meta({ description: 'The build fingerprint of the device if known.' })
          .exactOptional(),
        maker: z
          .string()
          .meta({
            description:
              'The manufacturer of the device. This comes from android.os.Build.MANUFACTURER.',
          })
          .exactOptional(),
        managementType: z
          .enum(['managedDevice', 'managedProfile', 'containerApp', 'unmanagedProfile'])
          .meta({
            description:
              'Identifies the extent to which the device is controlled by a managed Google Play EMM in various deployment configurations. Possible values include: - "managedDevice", a device that has the EMM\'s device policy controller (DPC) as the device owner. - "managedProfile", a device that has a profile managed by the DPC (DPC is profile owner) in addition to a separate, personal profile that is unavailable to the DPC. - "containerApp", no longer used (deprecated). - "unmanagedProfile", a device that has been allowed (by the domain\'s admin, using the Admin Console to enable the privilege) to use managed Google Play, but the profile is itself not owned by a DPC. ',
          })
          .exactOptional(),
        model: z
          .string()
          .meta({
            description: 'The model name of the device. This comes from android.os.Build.MODEL.',
          })
          .exactOptional(),
        policy: PolicySchema.meta({
          description: 'The policy enforced on the device.',
        }).exactOptional(),
        product: z
          .string()
          .meta({
            description:
              'The product name of the device. This comes from android.os.Build.PRODUCT.',
          })
          .exactOptional(),
        report: DeviceReportSchema.meta({
          description: 'The device report updated with the latest app states.',
        }).exactOptional(),
        retailBrand: z
          .string()
          .meta({
            description:
              'Retail brand for the device, if set. See https://developer.android.com/reference/android/os/Build.html#BRAND',
          })
          .exactOptional(),
        sdkVersion: z.int32().meta({ description: 'API compatibility version.' }).exactOptional(),
      }),
    )
    .output(DeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdForceReportUpload:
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
          enterpriseId: z.string(),
          userId: z.string(),
          deviceId: z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstalls: t.procedure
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
        enterpriseId: z.string(),
        userId: z.string(),
        deviceId: z.string(),
      }),
    )
    .output(InstallsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallId:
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
          enterpriseId: z.string(),
          userId: z.string(),
          deviceId: z.string(),
          installId: z.string(),
        }),
      )
      .output(InstallSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallId:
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
          enterpriseId: z.string(),
          userId: z.string(),
          deviceId: z.string(),
          installId: z.string(),
          installState: z
            .enum(['installed', 'installPending'])
            .meta({
              description:
                'Install state. The state "installPending" means that an install request has recently been made and download to the device is in progress. The state "installed" means that the app has been installed. This field is read-only.',
            })
            .exactOptional(),
          productId: z
            .string()
            .meta({
              description:
                'The ID of the product that the install is for. For example, "app:com.google.android.gm".',
            })
            .exactOptional(),
          versionCode: z
            .int32()
            .meta({
              description:
                'The version of the installed product. Guaranteed to be set only if the install state is "installed".',
            })
            .exactOptional(),
        }),
      )
      .output(InstallSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallId:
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
          enterpriseId: z.string(),
          userId: z.string(),
          deviceId: z.string(),
          installId: z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDevice:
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
          enterpriseId: z.string(),
          userId: z.string(),
          deviceId: z.string(),
        }),
      )
      .output(ManagedConfigurationsForDeviceListResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceId:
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
          enterpriseId: z.string(),
          userId: z.string(),
          deviceId: z.string(),
          managedConfigurationForDeviceId: z.string(),
        }),
      )
      .output(ManagedConfigurationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceId:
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
          enterpriseId: z.string(),
          userId: z.string(),
          deviceId: z.string(),
          managedConfigurationForDeviceId: z.string(),
          configurationVariables: ConfigurationVariablesSchema.meta({
            description:
              'Contains the ID of the managed configuration profile and the set of configuration variables (if any) defined for the user.',
          }).exactOptional(),
          kind: z.string().meta({ description: 'Deprecated.' }).exactOptional(),
          managedProperty: z
            .array(ManagedPropertySchema)
            .meta({ description: 'The set of managed properties for this configuration.' })
            .exactOptional(),
          productId: z
            .string()
            .meta({
              description:
                'The ID of the product that the managed configuration is for, e.g. "app:com.google.android.gm".',
            })
            .exactOptional(),
        }),
      )
      .output(ManagedConfigurationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceId:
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
          enterpriseId: z.string(),
          userId: z.string(),
          deviceId: z.string(),
          managedConfigurationForDeviceId: z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdState: t.procedure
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
        enterpriseId: z.string(),
        userId: z.string(),
        deviceId: z.string(),
      }),
    )
    .output(DeviceStateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdState: t.procedure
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
        enterpriseId: z.string(),
        userId: z.string(),
        deviceId: z.string(),
        accountState: z
          .enum(['enabled', 'disabled'])
          .meta({
            description:
              'The state of the Google account on the device. "enabled" indicates that the Google account on the device can be used to access Google services (including Google Play), while "disabled" means that it cannot. A new device is initially in the "disabled" state.',
          })
          .exactOptional(),
      }),
    )
    .output(DeviceStateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlements: t.procedure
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
        enterpriseId: z.string(),
        userId: z.string(),
      }),
    )
    .output(EntitlementsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementId: t.procedure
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
        enterpriseId: z.string(),
        userId: z.string(),
        entitlementId: z.string(),
      }),
    )
    .output(EntitlementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementId: t.procedure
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
        enterpriseId: z.string(),
        userId: z.string(),
        entitlementId: z.string(),
        install: z.boolean().exactOptional(),
        productId: z
          .string()
          .meta({
            description:
              'The ID of the product that the entitlement is for. For example, "app:com.google.android.gm".',
          })
          .exactOptional(),
        reason: z
          .enum(['free', 'groupLicense', 'userPurchase'])
          .meta({
            description:
              'The reason for the entitlement. For example, "free" for free apps. This property is temporary: it will be replaced by the acquisition kind field of group licenses.',
          })
          .exactOptional(),
      }),
    )
    .output(EntitlementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementId: t.procedure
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
        enterpriseId: z.string(),
        userId: z.string(),
        entitlementId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUser: t.procedure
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
        enterpriseId: z.string(),
        userId: z.string(),
      }),
    )
    .output(ManagedConfigurationsForUserListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserId:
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
          enterpriseId: z.string(),
          userId: z.string(),
          managedConfigurationForUserId: z.string(),
        }),
      )
      .output(ManagedConfigurationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserId:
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
          enterpriseId: z.string(),
          userId: z.string(),
          managedConfigurationForUserId: z.string(),
          configurationVariables: ConfigurationVariablesSchema.meta({
            description:
              'Contains the ID of the managed configuration profile and the set of configuration variables (if any) defined for the user.',
          }).exactOptional(),
          kind: z.string().meta({ description: 'Deprecated.' }).exactOptional(),
          managedProperty: z
            .array(ManagedPropertySchema)
            .meta({ description: 'The set of managed properties for this configuration.' })
            .exactOptional(),
          productId: z
            .string()
            .meta({
              description:
                'The ID of the product that the managed configuration is for, e.g. "app:com.google.android.gm".',
            })
            .exactOptional(),
        }),
      )
      .output(ManagedConfigurationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserId:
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
          enterpriseId: z.string(),
          userId: z.string(),
          managedConfigurationForUserId: z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdWebApps: t.procedure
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
        enterpriseId: z.string(),
      }),
    )
    .output(WebAppsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidenterpriseV1EnterprisesEnterpriseIdWebApps: t.procedure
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
        enterpriseId: z.string(),
        displayMode: z
          .enum(['displayModeUnspecified', 'minimalUi', 'standalone', 'fullScreen'])
          .meta({
            description:
              'The display mode of the web app. Possible values include: - "minimalUi", the device\'s status bar, navigation bar, the app\'s URL, and a refresh button are visible when the app is open. For HTTP URLs, you can only select this option. - "standalone", the device\'s status bar and navigation bar are visible when the app is open. - "fullScreen", the app opens in full screen mode, hiding the device\'s status and navigation bars. All browser UI elements, page URL, system status bar and back button are not visible, and the web app takes up the entirety of the available display area. ',
          })
          .exactOptional(),
        icons: z
          .array(WebAppIconSchema)
          .meta({
            description:
              'A list of icons representing this website. If absent, a default icon (for create) or the current icon (for update) will be used.',
          })
          .exactOptional(),
        isPublished: z
          .boolean()
          .meta({ description: 'A flag whether the app has been published to the Play store yet.' })
          .exactOptional(),
        startUrl: z
          .string()
          .meta({
            description:
              'The start URL, i.e. the URL that should load when the user opens the application.',
          })
          .exactOptional(),
        title: z
          .string()
          .meta({
            description:
              'The title of the web app as displayed to the user (e.g., amongst a list of other applications, or as a label for an icon).',
          })
          .exactOptional(),
        versionCode: z
          .string()
          .meta({
            description:
              'The current version of the app. Note that the version can automatically increase during the lifetime of the web app, while Google does internal housekeeping to keep the web app up-to-date.',
          })
          .exactOptional(),
        webAppId: z
          .string()
          .meta({
            description:
              'The ID of the application. A string of the form "app:<package name>" where the package name always starts with the prefix "com.google.enterprise.webapp." followed by a random id.',
          })
          .exactOptional(),
      }),
    )
    .output(WebAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppId: t.procedure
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
        enterpriseId: z.string(),
        webAppId: z.string(),
      }),
    )
    .output(WebAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppId: t.procedure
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
        enterpriseId: z.string(),
        webAppId: z.string(),
        displayMode: z
          .enum(['displayModeUnspecified', 'minimalUi', 'standalone', 'fullScreen'])
          .meta({
            description:
              'The display mode of the web app. Possible values include: - "minimalUi", the device\'s status bar, navigation bar, the app\'s URL, and a refresh button are visible when the app is open. For HTTP URLs, you can only select this option. - "standalone", the device\'s status bar and navigation bar are visible when the app is open. - "fullScreen", the app opens in full screen mode, hiding the device\'s status and navigation bars. All browser UI elements, page URL, system status bar and back button are not visible, and the web app takes up the entirety of the available display area. ',
          })
          .exactOptional(),
        icons: z
          .array(WebAppIconSchema)
          .meta({
            description:
              'A list of icons representing this website. If absent, a default icon (for create) or the current icon (for update) will be used.',
          })
          .exactOptional(),
        isPublished: z
          .boolean()
          .meta({ description: 'A flag whether the app has been published to the Play store yet.' })
          .exactOptional(),
        startUrl: z
          .string()
          .meta({
            description:
              'The start URL, i.e. the URL that should load when the user opens the application.',
          })
          .exactOptional(),
        title: z
          .string()
          .meta({
            description:
              'The title of the web app as displayed to the user (e.g., amongst a list of other applications, or as a label for an icon).',
          })
          .exactOptional(),
        versionCode: z
          .string()
          .meta({
            description:
              'The current version of the app. Note that the version can automatically increase during the lifetime of the web app, while Google does internal housekeeping to keep the web app up-to-date.',
          })
          .exactOptional(),
      }),
    )
    .output(WebAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppId: t.procedure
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
        enterpriseId: z.string(),
        webAppId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidenterpriseV1PermissionsPermissionId: t.procedure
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
        permissionId: z.string(),
        language: z.string().exactOptional(),
      }),
    )
    .output(PermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

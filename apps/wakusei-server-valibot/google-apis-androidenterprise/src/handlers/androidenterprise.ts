import { os } from '@orpc/server'
import * as v from 'valibot'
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

export const getAndroidenterpriseV1Enterprises = os
  .route({
    method: 'GET',
    path: '/androidenterprise/v1/enterprises',
    tags: ['enterprises'],
    description:
      'Looks up an enterprise by domain name. This is only supported for enterprises created via the Google-initiated creation flow. Lookup of the id is not needed for enterprises created via the EMM-initiated flow since the EMM learns the enterprise ID in the callback specified in the Enterprises.generateSignupUrl call.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      domain: v.string(),
    }),
  )
  .output(EnterprisesListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidenterpriseV1EnterprisesAcknowledgeNotificationSet = os
  .route({
    method: 'POST',
    path: '/androidenterprise/v1/enterprises/acknowledgeNotificationSet',
    tags: ['enterprises'],
    description:
      'Acknowledges notifications that were received from Enterprises.PullNotificationSet to prevent subsequent calls from returning the same notifications.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      notificationSetId: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidenterpriseV1EnterprisesCompleteSignup = os
  .route({
    method: 'POST',
    path: '/androidenterprise/v1/enterprises/completeSignup',
    tags: ['enterprises'],
    description:
      'Completes the signup flow, by specifying the Completion token and Enterprise token. This request must not be called multiple times for a given Enterprise Token.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      completionToken: v.optional(v.string()),
      enterpriseToken: v.optional(v.string()),
    }),
  )
  .output(EnterpriseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidenterpriseV1EnterprisesEnroll = os
  .route({
    method: 'POST',
    path: '/androidenterprise/v1/enterprises/enroll',
    tags: ['enterprises'],
    description: 'Enrolls an enterprise with the calling EMM.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      token: v.string(),
      administrator: v.optional(
        v.pipe(
          v.array(AdministratorSchema),
          v.description(
            'Admins of the enterprise. This is only supported for enterprises created via the EMM-initiated flow.',
          ),
        ),
      ),
      googleAuthenticationSettings: v.optional(GoogleAuthenticationSettingsSchema),
      id: v.optional(v.pipe(v.string(), v.description('The unique ID for the enterprise.'))),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the enterprise, for example, "Example, Inc".'),
        ),
      ),
      primaryDomain: v.optional(
        v.pipe(
          v.string(),
          v.description('The enterprise\'s primary domain, such as "example.com".'),
        ),
      ),
    }),
  )
  .output(EnterpriseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidenterpriseV1EnterprisesPullNotificationSet = os
  .route({
    method: 'POST',
    path: '/androidenterprise/v1/enterprises/pullNotificationSet',
    tags: ['enterprises'],
    description:
      'Pulls and returns a notification set for the enterprises associated with the service account authenticated for the request. The notification set may be empty if no notification are pending. A notification set returned needs to be acknowledged within 20 seconds by calling Enterprises.AcknowledgeNotificationSet, unless the notification set is empty. Notifications that are not acknowledged within the 20 seconds will eventually be included again in the response to another PullNotificationSet request, and those that are never acknowledged will ultimately be deleted according to the Google Cloud Platform Pub/Sub system policy. Multiple requests might be performed concurrently to retrieve notifications, in which case the pending notifications (if any) will be split among each caller, if any are pending. If no notifications are present, an empty notification list is returned. Subsequent requests may return more notifications once they become available.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      requestMode: v.optional(v.picklist(['waitForNotifications', 'returnImmediately'])),
    }),
  )
  .output(NotificationSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidenterpriseV1EnterprisesSignupUrl = os
  .route({
    method: 'POST',
    path: '/androidenterprise/v1/enterprises/signupUrl',
    tags: ['enterprises'],
    description: 'Generates a sign-up URL.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      callbackUrl: v.optional(v.string()),
    }),
  )
  .output(SignupInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidenterpriseV1EnterprisesEnterpriseId = os
  .route({
    method: 'GET',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}',
    tags: ['enterprises'],
    description: 'Retrieves the name and domain of an enterprise.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(EnterpriseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdAccount = os
  .route({
    method: 'PUT',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/account',
    tags: ['enterprises'],
    description: 'Sets the account that will be used to authenticate to the API as the enterprise.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      accountEmail: v.optional(
        v.pipe(v.string(), v.description('The email address of the service account.')),
      ),
    }),
  )
  .output(EnterpriseAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdCreateEnrollmentToken = os
  .route({
    method: 'POST',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/createEnrollmentToken',
    tags: ['enterprises'],
    description:
      'Returns a token for device enrollment. The DPC can encode this token within the QR/NFC/zero-touch enrollment payload or fetch it before calling the on-device API to authenticate the user. The token can be generated for each device or reused across multiple devices.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      deviceType: v.optional(v.picklist(['unknown', 'dedicatedDevice', 'knowledgeWorker'])),
    }),
  )
  .output(CreateEnrollmentTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdCreateWebToken = os
  .route({
    method: 'POST',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/createWebToken',
    tags: ['enterprises'],
    description:
      'Returns a unique token to access an embeddable UI. To generate a web UI, pass the generated token into the managed Google Play javascript API. Each token may only be used to start one UI session. See the javascript API documentation for further information.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      managedConfigurations: v.optional(AdministratorWebTokenSpecManagedConfigurationsSchema),
      parent: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The URI of the parent frame hosting the iframe. To prevent XSS, the iframe may not be hosted at other URIs. This URI must be https. Use whitespaces to separate multiple parent URIs.',
          ),
        ),
      ),
      permission: v.optional(
        v.pipe(
          v.array(v.picklist(['unknown', 'approveApps', 'manageMcm'])),
          v.description('Deprecated. Use PlaySearch.approveApps.'),
        ),
      ),
      playSearch: v.optional(AdministratorWebTokenSpecPlaySearchSchema),
      privateApps: v.optional(AdministratorWebTokenSpecPrivateAppsSchema),
      storeBuilder: v.optional(AdministratorWebTokenSpecStoreBuilderSchema),
      webApps: v.optional(AdministratorWebTokenSpecWebAppsSchema),
      zeroTouch: v.optional(AdministratorWebTokenSpecZeroTouchSchema),
    }),
  )
  .output(AdministratorWebTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicenses = os
  .route({
    method: 'GET',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/groupLicenses',
    tags: ['grouplicenses'],
    description:
      'Retrieves IDs of all products for which the enterprise has a group license. **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(GroupLicensesListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseId = os
  .route({
    method: 'GET',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/groupLicenses/{groupLicenseId}',
    tags: ['grouplicenses'],
    description:
      "Retrieves details of an enterprise's group license for a product. **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations.",
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      groupLicenseId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(GroupLicenseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdUsers = os
  .route({
    method: 'GET',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/groupLicenses/{groupLicenseId}/users',
    tags: ['grouplicenseusers'],
    description:
      'Retrieves the IDs of the users who have been granted entitlements under the license. **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      groupLicenseId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(GroupLicenseUsersListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdProducts = os
  .route({
    method: 'GET',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/products',
    tags: ['products'],
    description:
      'Finds approved products that match a query, or all approved products if there is no query. **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations. ',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      approved: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      language: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      query: v.optional(v.string()),
      token: v.optional(v.string()),
    }),
  )
  .output(ProductsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductId = os
  .route({
    method: 'GET',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/products/{productId}',
    tags: ['products'],
    description: 'Retrieves details of a product for display to an enterprise admin.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      productId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      language: v.optional(v.string()),
    }),
  )
  .output(ProductSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdAppRestrictionsSchema =
  os
    .route({
      method: 'GET',
      path: '/androidenterprise/v1/enterprises/{enterpriseId}/products/{productId}/appRestrictionsSchema',
      tags: ['products'],
      description:
        'Retrieves the schema that defines the configurable properties for this product. All products have a schema, but this schema may be empty if no managed configurations have been defined. This schema can be used to populate a UI that allows an admin to configure the product. To apply a managed configuration based on the schema obtained using this API, see Managed Configurations through Play.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        enterpriseId: v.string(),
        productId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        language: v.optional(v.string()),
      }),
    )
    .output(AppRestrictionsSchemaSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdApprove = os
  .route({
    method: 'POST',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/products/{productId}/approve',
    tags: ['products'],
    description:
      ' Approves the specified product and the relevant app permissions, if any. The maximum number of products that you can approve per enterprise customer is 1,000. To learn how to use managed Google Play to design and create a store layout to display approved products to your users, see Store Layout Design. **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations. ',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      productId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      approvalUrlInfo: v.optional(ApprovalUrlInfoSchema),
      approvedPermissions: v.optional(
        v.pipe(
          v.picklist(['currentPermissionsOnly', 'allPermissions']),
          v.description(
            'Sets how new permission requests for the product are handled. "allPermissions" automatically approves all current and future permissions for the product. "currentPermissionsOnly" approves the current set of permissions for the product, but any future permissions added through updates will require manual reapproval. If not specified, only the current set of permissions will be approved.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdGenerateApprovalUrl = os
  .route({
    method: 'POST',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/products/{productId}/generateApprovalUrl',
    tags: ['products'],
    description:
      'Generates a URL that can be rendered in an iframe to display the permissions (if any) of a product. An enterprise admin must view these permissions and accept them on behalf of their organization in order to approve that product. Admins should accept the displayed permissions by interacting with a separate UI element in the EMM console, which in turn should trigger the use of this URL as the approvalUrlInfo.approvalUrl property in a Products.approve call to approve the product. This URL can only be used to display permissions for up to 1 day. **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations. ',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      productId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      languageCode: v.optional(v.string()),
    }),
  )
  .output(ProductsGenerateApprovalUrlResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdManagedConfigurationsSettings =
  os
    .route({
      method: 'GET',
      path: '/androidenterprise/v1/enterprises/{enterpriseId}/products/{productId}/managedConfigurationsSettings',
      tags: ['managedconfigurationssettings'],
      description: 'Lists all the managed configurations settings for the specified app.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        enterpriseId: v.string(),
        productId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(ManagedConfigurationsSettingsListResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdPermissions = os
  .route({
    method: 'GET',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/products/{productId}/permissions',
    tags: ['products'],
    description: 'Retrieves the Android app permissions required by this app.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      productId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(ProductPermissionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdUnapprove = os
  .route({
    method: 'POST',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/products/{productId}/unapprove',
    tags: ['products'],
    description:
      'Unapproves the specified product (and the relevant app permissions, if any) **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      productId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdSendTestPushNotification = os
  .route({
    method: 'POST',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/sendTestPushNotification',
    tags: ['enterprises'],
    description:
      'Sends a test notification to validate the EMM integration with the Google Cloud Pub/Sub service for this enterprise.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(EnterprisesSendTestPushNotificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccount = os
  .route({
    method: 'GET',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/serviceAccount',
    tags: ['enterprises'],
    description:
      'Returns a service account and credentials. The service account can be bound to the enterprise by calling setAccount. The service account is unique to this enterprise and EMM, and will be deleted if the enterprise is unbound. The credentials contain private key data and are not stored server-side. This method can only be called after calling Enterprises.Enroll or Enterprises.CompleteSignup, and before Enterprises.SetAccount; at other times it will return an error. Subsequent calls after the first will generate a new, unique set of credentials, and invalidate the previously generated credentials. Once the service account is bound to the enterprise, it can be managed using the serviceAccountKeys resource.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      keyType: v.optional(v.picklist(['googleCredentials', 'pkcs12'])),
    }),
  )
  .output(ServiceAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeys = os
  .route({
    method: 'GET',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/serviceAccountKeys',
    tags: ['serviceaccountkeys'],
    description:
      'Lists all active credentials for the service account associated with this enterprise. Only the ID and key type are returned. The calling service account must have been retrieved by calling Enterprises.GetServiceAccount and must have been set as the enterprise service account by calling Enterprises.SetAccount.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(ServiceAccountKeysListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeys = os
  .route({
    method: 'POST',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/serviceAccountKeys',
    tags: ['serviceaccountkeys'],
    description:
      'Generates new credentials for the service account associated with this enterprise. The calling service account must have been retrieved by calling Enterprises.GetServiceAccount and must have been set as the enterprise service account by calling Enterprises.SetAccount. Only the type of the key should be populated in the resource to be inserted.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      data: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The body of the private key credentials file, in string format. This is only populated when the ServiceAccountKey is created, and is not stored by Google.',
          ),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An opaque, unique identifier for this ServiceAccountKey. Assigned by the server.',
          ),
        ),
      ),
      publicData: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Public key data for the credentials file. This is an X.509 cert. If you are using the googleCredentials key type, this is identical to the cert that can be retrieved by using the X.509 cert url inside of the credentials file.',
          ),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.picklist(['googleCredentials', 'pkcs12']),
          v.description('The file format of the generated key data.'),
        ),
      ),
    }),
  )
  .output(ServiceAccountKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysKeyId = os
  .route({
    method: 'DELETE',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/serviceAccountKeys/{keyId}',
    tags: ['serviceaccountkeys'],
    description:
      'Removes and invalidates the specified credentials for the service account associated with this enterprise. The calling service account must have been retrieved by calling Enterprises.GetServiceAccount and must have been set as the enterprise service account by calling Enterprises.SetAccount.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      keyId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayout = os
  .route({
    method: 'GET',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout',
    tags: ['enterprises'],
    description:
      'Returns the store layout for the enterprise. If the store layout has not been set, returns "basic" as the store layout type and no homepage.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(StoreLayoutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayout = os
  .route({
    method: 'PUT',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout',
    tags: ['enterprises'],
    description:
      'Sets the store layout for the enterprise. By default, storeLayoutType is set to "basic" and the basic store layout is enabled. The basic layout only contains apps approved by the admin, and that have been added to the available product set for a user (using the setAvailableProductSet call). Apps on the page are sorted in order of their product ID value. If you create a custom store layout (by setting storeLayoutType = "custom" and setting a homepage), the basic store layout is disabled.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      homepageId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The ID of the store page to be used as the homepage. The homepage is the first page shown in the managed Google Play Store. Not specifying a homepage is equivalent to setting the store layout type to "basic".',
          ),
        ),
      ),
      storeLayoutType: v.optional(
        v.pipe(
          v.picklist(['unknown', 'basic', 'custom']),
          v.description(
            'The store layout type. By default, this value is set to "basic" if the homepageId field is not set, and to "custom" otherwise. If set to "basic", the layout will consist of all approved apps that have been whitelisted for the user.',
          ),
        ),
      ),
    }),
  )
  .output(StoreLayoutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPages = os
  .route({
    method: 'GET',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout/pages',
    tags: ['storelayoutpages'],
    description: 'Retrieves the details of all pages in the store.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(StoreLayoutPagesListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPages = os
  .route({
    method: 'POST',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout/pages',
    tags: ['storelayoutpages'],
    description: 'Inserts a new store page.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description('Unique ID of this page. Assigned by the server. Immutable once assigned.'),
        ),
      ),
      link: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            "Ordered list of pages a user should be able to reach from this page. The list can't include this page. It is recommended that the basic pages are created first, before adding the links between pages. The API doesn't verify that the pages exist or the pages are reachable.",
          ),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.array(LocalizedTextSchema),
          v.description(
            'Ordered list of localized strings giving the name of this page. The text displayed is the one that best matches the user locale, or the first entry if there is no good match. There needs to be at least one entry.',
          ),
        ),
      ),
    }),
  )
  .output(StorePageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageId = os
  .route({
    method: 'GET',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout/pages/{pageId}',
    tags: ['storelayoutpages'],
    description: 'Retrieves details of a store page.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      pageId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(StorePageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageId = os
  .route({
    method: 'PUT',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout/pages/{pageId}',
    tags: ['storelayoutpages'],
    description: 'Updates the content of a store page.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      pageId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description('Unique ID of this page. Assigned by the server. Immutable once assigned.'),
        ),
      ),
      link: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            "Ordered list of pages a user should be able to reach from this page. The list can't include this page. It is recommended that the basic pages are created first, before adding the links between pages. The API doesn't verify that the pages exist or the pages are reachable.",
          ),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.array(LocalizedTextSchema),
          v.description(
            'Ordered list of localized strings giving the name of this page. The text displayed is the one that best matches the user locale, or the first entry if there is no good match. There needs to be at least one entry.',
          ),
        ),
      ),
    }),
  )
  .output(StorePageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageId = os
  .route({
    method: 'DELETE',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout/pages/{pageId}',
    tags: ['storelayoutpages'],
    description: 'Deletes a store page.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      pageId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClusters = os
  .route({
    method: 'GET',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout/pages/{pageId}/clusters',
    tags: ['storelayoutclusters'],
    description: 'Retrieves the details of all clusters on the specified page.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      pageId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(StoreLayoutClustersListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClusters = os
  .route({
    method: 'POST',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout/pages/{pageId}/clusters',
    tags: ['storelayoutclusters'],
    description: 'Inserts a new cluster in a page.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      pageId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Unique ID of this cluster. Assigned by the server. Immutable once assigned.',
          ),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.array(LocalizedTextSchema),
          v.description(
            'Ordered list of localized strings giving the name of this page. The text displayed is the one that best matches the user locale, or the first entry if there is no good match. There needs to be at least one entry.',
          ),
        ),
      ),
      orderInPage: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "String (US-ASCII only) used to determine order of this cluster within the parent page's elements. Page elements are sorted in lexicographic order of this field. Duplicated values are allowed, but ordering between elements with duplicate order is undefined. The value of this field is never visible to a user, it is used solely for the purpose of defining an ordering. Maximum length is 256 characters.",
          ),
        ),
      ),
      productId: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'List of products in the order they are displayed in the cluster. There should not be duplicates within a cluster.',
          ),
        ),
      ),
    }),
  )
  .output(StoreClusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterId =
  os
    .route({
      method: 'GET',
      path: '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout/pages/{pageId}/clusters/{clusterId}',
      tags: ['storelayoutclusters'],
      description: 'Retrieves details of a cluster.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        enterpriseId: v.string(),
        pageId: v.string(),
        clusterId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(StoreClusterSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterId =
  os
    .route({
      method: 'PUT',
      path: '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout/pages/{pageId}/clusters/{clusterId}',
      tags: ['storelayoutclusters'],
      description: 'Updates a cluster.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        enterpriseId: v.string(),
        pageId: v.string(),
        clusterId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique ID of this cluster. Assigned by the server. Immutable once assigned.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.array(LocalizedTextSchema),
            v.description(
              'Ordered list of localized strings giving the name of this page. The text displayed is the one that best matches the user locale, or the first entry if there is no good match. There needs to be at least one entry.',
            ),
          ),
        ),
        orderInPage: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "String (US-ASCII only) used to determine order of this cluster within the parent page's elements. Page elements are sorted in lexicographic order of this field. Duplicated values are allowed, but ordering between elements with duplicate order is undefined. The value of this field is never visible to a user, it is used solely for the purpose of defining an ordering. Maximum length is 256 characters.",
            ),
          ),
        ),
        productId: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of products in the order they are displayed in the cluster. There should not be duplicates within a cluster.',
            ),
          ),
        ),
      }),
    )
    .output(StoreClusterSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterId =
  os
    .route({
      method: 'DELETE',
      path: '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout/pages/{pageId}/clusters/{clusterId}',
      tags: ['storelayoutclusters'],
      description: 'Deletes a cluster.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        enterpriseId: v.string(),
        pageId: v.string(),
        clusterId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdUnenroll = os
  .route({
    method: 'POST',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/unenroll',
    tags: ['enterprises'],
    description: 'Unenrolls an enterprise from the calling EMM.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsers = os
  .route({
    method: 'GET',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/users',
    tags: ['users'],
    description:
      'Looks up a user by primary email address. This is only supported for Google-managed users. Lookup of the id is not needed for EMM-managed users because the id is already returned in the result of the Users.insert call.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      email: v.string(),
    }),
  )
  .output(UsersListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdUsers = os
  .route({
    method: 'POST',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/users',
    tags: ['users'],
    description:
      'Creates a new EMM-managed user. The Users resource passed in the body of the request should include an accountIdentifier and an accountType. If a corresponding user already exists with the same account identifier, the user will be updated with the resource. In this case only the displayName field can be changed.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      accountIdentifier: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A unique identifier you create for this user, such as "user342" or "asset#44418". Do not use personally identifiable information (PII) for this property. Must always be set for EMM-managed users. Not set for Google-managed users.',
          ),
        ),
      ),
      accountType: v.optional(
        v.pipe(
          v.picklist(['deviceAccount', 'userAccount']),
          v.description(
            'The type of account that this user represents. A userAccount can be installed on multiple devices, but a deviceAccount is specific to a single device. An EMM-managed user (emmManaged) can be either type (userAccount, deviceAccount), but a Google-managed user (googleManaged) is always a userAccount.',
          ),
        ),
      ),
      displayName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The name that will appear in user interfaces. Setting this property is optional when creating EMM-managed users. If you do set this property, use something generic about the organization (such as "Example, Inc.") or your name (as EMM). Not used for Google-managed user accounts. @mutable androidenterprise.users.update',
          ),
        ),
      ),
      id: v.optional(v.pipe(v.string(), v.description('The unique ID for the user.'))),
      managementType: v.optional(
        v.pipe(
          v.picklist(['googleManaged', 'emmManaged']),
          v.description(
            'The entity that manages the user. With googleManaged users, the source of truth is Google so EMMs have to make sure a Google Account exists for the user. With emmManaged users, the EMM is in charge.',
          ),
        ),
      ),
      primaryEmail: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The user\'s primary email address, for example, "jsmith@example.com". Will always be set for Google managed users and not set for EMM managed users.',
          ),
        ),
      ),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserId = os
  .route({
    method: 'GET',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}',
    tags: ['users'],
    description: "Retrieves a user's details.",
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      userId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserId = os
  .route({
    method: 'PUT',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}',
    tags: ['users'],
    description:
      'Updates the details of an EMM-managed user. Can be used with EMM-managed users only (not Google managed users). Pass the new details in the Users resource in the request body. Only the displayName field can be changed. Other fields must either be unset or have the currently active value.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      userId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      accountIdentifier: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A unique identifier you create for this user, such as "user342" or "asset#44418". Do not use personally identifiable information (PII) for this property. Must always be set for EMM-managed users. Not set for Google-managed users.',
          ),
        ),
      ),
      accountType: v.optional(
        v.pipe(
          v.picklist(['deviceAccount', 'userAccount']),
          v.description(
            'The type of account that this user represents. A userAccount can be installed on multiple devices, but a deviceAccount is specific to a single device. An EMM-managed user (emmManaged) can be either type (userAccount, deviceAccount), but a Google-managed user (googleManaged) is always a userAccount.',
          ),
        ),
      ),
      displayName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The name that will appear in user interfaces. Setting this property is optional when creating EMM-managed users. If you do set this property, use something generic about the organization (such as "Example, Inc.") or your name (as EMM). Not used for Google-managed user accounts. @mutable androidenterprise.users.update',
          ),
        ),
      ),
      id: v.optional(v.pipe(v.string(), v.description('The unique ID for the user.'))),
      managementType: v.optional(
        v.pipe(
          v.picklist(['googleManaged', 'emmManaged']),
          v.description(
            'The entity that manages the user. With googleManaged users, the source of truth is Google so EMMs have to make sure a Google Account exists for the user. With emmManaged users, the EMM is in charge.',
          ),
        ),
      ),
      primaryEmail: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The user\'s primary email address, for example, "jsmith@example.com". Will always be set for Google managed users and not set for EMM managed users.',
          ),
        ),
      ),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserId = os
  .route({
    method: 'DELETE',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}',
    tags: ['users'],
    description: 'Deleted an EMM-managed user.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      userId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAuthenticationToken = os
  .route({
    method: 'POST',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/authenticationToken',
    tags: ['users'],
    description:
      'Generates an authentication token which the device policy client can use to provision the given EMM-managed user account on a device. The generated token is single-use and expires after a few minutes. You can provision a maximum of 10 devices per user. This call only works with EMM-managed accounts.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      userId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(AuthenticationTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSet = os
  .route({
    method: 'GET',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/availableProductSet',
    tags: ['users'],
    description:
      'Retrieves the set of products a user is entitled to access. **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      userId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(ProductSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSet = os
  .route({
    method: 'PUT',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/availableProductSet',
    tags: ['users'],
    description:
      'Modifies the set of products that a user is entitled to access (referred to as *whitelisted* products). Only products that are approved or products that were previously approved (products with revoked approval) can be whitelisted. **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      userId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      productId: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('The list of product IDs making up the set of products.'),
        ),
      ),
      productSetBehavior: v.optional(
        v.pipe(
          v.picklist(['unknown', 'whitelist', 'includeAll', 'allApproved']),
          v.description(
            'The interpretation of this product set. "unknown" should never be sent and is ignored if received. "whitelist" means that the user is entitled to access the product set. "includeAll" means that all products are accessible, including products that are approved, products with revoked approval, and products that have never been approved. "allApproved" means that the user is entitled to access all products that are approved for the enterprise. If the value is "allApproved" or "includeAll", the productId field is ignored. If no value is provided, it is interpreted as "whitelist" for backwards compatibility. Further "allApproved" or "includeAll" does not enable automatic visibility of "alpha" or "beta" tracks for Android app. Use ProductVisibility to enable "alpha" or "beta" tracks per user.',
          ),
        ),
      ),
      productVisibility: v.optional(
        v.pipe(
          v.array(ProductVisibilitySchema),
          v.description(
            "Additional list of product IDs making up the product set. Unlike the productID array, in this list It's possible to specify which tracks (alpha, beta, production) of a product are visible to the user. See ProductVisibility and its fields for more information. Specifying the same product ID both here and in the productId array is not allowed and it will result in an error.",
          ),
        ),
      ),
    }),
  )
  .output(ProductSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDeviceAccess = os
  .route({
    method: 'DELETE',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/deviceAccess',
    tags: ['users'],
    description:
      'Revokes access to all devices currently provisioned to the user. The user will no longer be able to use the managed Play store on any of their managed devices. This call only works with EMM-managed accounts.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      userId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevices = os
  .route({
    method: 'GET',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices',
    tags: ['devices'],
    description: "Retrieves the IDs of all of a user's devices.",
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      userId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(DevicesListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceId = os
  .route({
    method: 'GET',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}',
    tags: ['devices'],
    description: 'Retrieves the details of a device.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      userId: v.string(),
      deviceId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(DeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceId = os
  .route({
    method: 'PUT',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}',
    tags: ['devices'],
    description:
      'Updates the device policy. To ensure the policy is properly enforced, you need to prevent unmanaged accounts from accessing Google Play by setting the allowed_accounts in the managed configuration for the Google Play package. See restrict accounts in Google Play. When provisioning a new device, you should set the device policy using this method before adding the managed Google Play Account to the device, otherwise the policy will not be applied for a short period of time after adding the account to the device.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      userId: v.string(),
      deviceId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      updateMask: v.optional(v.string()),
      androidId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The Google Play Services Android ID for the device encoded as a lowercase hex string. For example, "123456789abcdef0".',
          ),
        ),
      ),
      device: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The internal hardware codename of the device. This comes from android.os.Build.DEVICE. (field named "device" per logs/wireless/android/android_checkin.proto)',
          ),
        ),
      ),
      latestBuildFingerprint: v.optional(
        v.pipe(v.string(), v.description('The build fingerprint of the device if known.')),
      ),
      maker: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The manufacturer of the device. This comes from android.os.Build.MANUFACTURER.',
          ),
        ),
      ),
      managementType: v.optional(
        v.pipe(
          v.picklist(['managedDevice', 'managedProfile', 'containerApp', 'unmanagedProfile']),
          v.description(
            'Identifies the extent to which the device is controlled by a managed Google Play EMM in various deployment configurations. Possible values include: - "managedDevice", a device that has the EMM\'s device policy controller (DPC) as the device owner. - "managedProfile", a device that has a profile managed by the DPC (DPC is profile owner) in addition to a separate, personal profile that is unavailable to the DPC. - "containerApp", no longer used (deprecated). - "unmanagedProfile", a device that has been allowed (by the domain\'s admin, using the Admin Console to enable the privilege) to use managed Google Play, but the profile is itself not owned by a DPC. ',
          ),
        ),
      ),
      model: v.optional(
        v.pipe(
          v.string(),
          v.description('The model name of the device. This comes from android.os.Build.MODEL.'),
        ),
      ),
      policy: v.optional(PolicySchema),
      product: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The product name of the device. This comes from android.os.Build.PRODUCT.',
          ),
        ),
      ),
      report: v.optional(DeviceReportSchema),
      retailBrand: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Retail brand for the device, if set. See https://developer.android.com/reference/android/os/Build.html#BRAND',
          ),
        ),
      ),
      sdkVersion: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('API compatibility version.'),
        ),
      ),
    }),
  )
  .output(DeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdForceReportUpload =
  os
    .route({
      method: 'POST',
      path: '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}/forceReportUpload',
      tags: ['devices'],
      description:
        'Uploads a report containing any changes in app states on the device since the last report was generated. You can call this method up to 3 times every 24 hours for a given device. If you exceed the quota, then the Google Play EMM API returns HTTP 429 Too Many Requests.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        enterpriseId: v.string(),
        userId: v.string(),
        deviceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstalls = os
  .route({
    method: 'GET',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}/installs',
    tags: ['installs'],
    description: 'Retrieves the details of all apps installed on the specified device.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      userId: v.string(),
      deviceId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(InstallsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallId =
  os
    .route({
      method: 'GET',
      path: '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}/installs/{installId}',
      tags: ['installs'],
      description: 'Retrieves details of an installation of an app on a device.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        enterpriseId: v.string(),
        userId: v.string(),
        deviceId: v.string(),
        installId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(InstallSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallId =
  os
    .route({
      method: 'PUT',
      path: '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}/installs/{installId}',
      tags: ['installs'],
      description:
        'Requests to install the latest version of an app to a device. If the app is already installed, then it is updated to the latest version if necessary.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        enterpriseId: v.string(),
        userId: v.string(),
        deviceId: v.string(),
        installId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        installState: v.optional(
          v.pipe(
            v.picklist(['installed', 'installPending']),
            v.description(
              'Install state. The state "installPending" means that an install request has recently been made and download to the device is in progress. The state "installed" means that the app has been installed. This field is read-only.',
            ),
          ),
        ),
        productId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the product that the install is for. For example, "app:com.google.android.gm".',
            ),
          ),
        ),
        versionCode: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The version of the installed product. Guaranteed to be set only if the install state is "installed".',
            ),
          ),
        ),
      }),
    )
    .output(InstallSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallId =
  os
    .route({
      method: 'DELETE',
      path: '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}/installs/{installId}',
      tags: ['installs'],
      description:
        'Requests to remove an app from a device. A call to get or list will still show the app as installed on the device until it is actually removed.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        enterpriseId: v.string(),
        userId: v.string(),
        deviceId: v.string(),
        installId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDevice =
  os
    .route({
      method: 'GET',
      path: '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}/managedConfigurationsForDevice',
      tags: ['managedconfigurationsfordevice'],
      description:
        'Lists all the per-device managed configurations for the specified device. Only the ID is set.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        enterpriseId: v.string(),
        userId: v.string(),
        deviceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(ManagedConfigurationsForDeviceListResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceId =
  os
    .route({
      method: 'GET',
      path: '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}/managedConfigurationsForDevice/{managedConfigurationForDeviceId}',
      tags: ['managedconfigurationsfordevice'],
      description: 'Retrieves details of a per-device managed configuration.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        enterpriseId: v.string(),
        userId: v.string(),
        deviceId: v.string(),
        managedConfigurationForDeviceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(ManagedConfigurationSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceId =
  os
    .route({
      method: 'PUT',
      path: '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}/managedConfigurationsForDevice/{managedConfigurationForDeviceId}',
      tags: ['managedconfigurationsfordevice'],
      description:
        'Adds or updates a per-device managed configuration for an app for the specified device.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        enterpriseId: v.string(),
        userId: v.string(),
        deviceId: v.string(),
        managedConfigurationForDeviceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        configurationVariables: v.optional(ConfigurationVariablesSchema),
        kind: v.optional(v.pipe(v.string(), v.description('Deprecated.'))),
        managedProperty: v.optional(
          v.pipe(
            v.array(ManagedPropertySchema),
            v.description('The set of managed properties for this configuration.'),
          ),
        ),
        productId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the product that the managed configuration is for, e.g. "app:com.google.android.gm".',
            ),
          ),
        ),
      }),
    )
    .output(ManagedConfigurationSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceId =
  os
    .route({
      method: 'DELETE',
      path: '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}/managedConfigurationsForDevice/{managedConfigurationForDeviceId}',
      tags: ['managedconfigurationsfordevice'],
      description:
        'Removes a per-device managed configuration for an app for the specified device.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        enterpriseId: v.string(),
        userId: v.string(),
        deviceId: v.string(),
        managedConfigurationForDeviceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdState = os
  .route({
    method: 'GET',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}/state',
    tags: ['devices'],
    description:
      "Retrieves whether a device's access to Google services is enabled or disabled. The device state takes effect only if enforcing EMM policies on Android devices is enabled in the Google Admin Console. Otherwise, the device state is ignored and all devices are allowed access to Google services. This is only supported for Google-managed users.",
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      userId: v.string(),
      deviceId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(DeviceStateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdState = os
  .route({
    method: 'PUT',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}/state',
    tags: ['devices'],
    description:
      "Sets whether a device's access to Google services is enabled or disabled. The device state takes effect only if enforcing EMM policies on Android devices is enabled in the Google Admin Console. Otherwise, the device state is ignored and all devices are allowed access to Google services. This is only supported for Google-managed users.",
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      userId: v.string(),
      deviceId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      accountState: v.optional(
        v.pipe(
          v.picklist(['enabled', 'disabled']),
          v.description(
            'The state of the Google account on the device. "enabled" indicates that the Google account on the device can be used to access Google services (including Google Play), while "disabled" means that it cannot. A new device is initially in the "disabled" state.',
          ),
        ),
      ),
    }),
  )
  .output(DeviceStateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlements = os
  .route({
    method: 'GET',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/entitlements',
    tags: ['entitlements'],
    description:
      'Lists all entitlements for the specified user. Only the ID is set. **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      userId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(EntitlementsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementId = os
  .route({
    method: 'GET',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/entitlements/{entitlementId}',
    tags: ['entitlements'],
    description:
      'Retrieves details of an entitlement. **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      userId: v.string(),
      entitlementId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(EntitlementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementId = os
  .route({
    method: 'PUT',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/entitlements/{entitlementId}',
    tags: ['entitlements'],
    description:
      'Adds or updates an entitlement to an app for a user. **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      userId: v.string(),
      entitlementId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      install: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      productId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The ID of the product that the entitlement is for. For example, "app:com.google.android.gm".',
          ),
        ),
      ),
      reason: v.optional(
        v.pipe(
          v.picklist(['free', 'groupLicense', 'userPurchase']),
          v.description(
            'The reason for the entitlement. For example, "free" for free apps. This property is temporary: it will be replaced by the acquisition kind field of group licenses.',
          ),
        ),
      ),
    }),
  )
  .output(EntitlementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementId =
  os
    .route({
      method: 'DELETE',
      path: '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/entitlements/{entitlementId}',
      tags: ['entitlements'],
      description:
        'Removes an entitlement to an app for a user. **Note:** This item has been deprecated. New integrations cannot use this method and can refer to our new recommendations.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        enterpriseId: v.string(),
        userId: v.string(),
        entitlementId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUser =
  os
    .route({
      method: 'GET',
      path: '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/managedConfigurationsForUser',
      tags: ['managedconfigurationsforuser'],
      description:
        'Lists all the per-user managed configurations for the specified user. Only the ID is set.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        enterpriseId: v.string(),
        userId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(ManagedConfigurationsForUserListResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserId =
  os
    .route({
      method: 'GET',
      path: '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/managedConfigurationsForUser/{managedConfigurationForUserId}',
      tags: ['managedconfigurationsforuser'],
      description:
        'Retrieves details of a per-user managed configuration for an app for the specified user.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        enterpriseId: v.string(),
        userId: v.string(),
        managedConfigurationForUserId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(ManagedConfigurationSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserId =
  os
    .route({
      method: 'PUT',
      path: '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/managedConfigurationsForUser/{managedConfigurationForUserId}',
      tags: ['managedconfigurationsforuser'],
      description:
        'Adds or updates the managed configuration settings for an app for the specified user. If you support the Managed configurations iframe, you can apply managed configurations to a user by specifying an mcmId and its associated configuration variables (if any) in the request. Alternatively, all EMMs can apply managed configurations by passing a list of managed properties.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        enterpriseId: v.string(),
        userId: v.string(),
        managedConfigurationForUserId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        configurationVariables: v.optional(ConfigurationVariablesSchema),
        kind: v.optional(v.pipe(v.string(), v.description('Deprecated.'))),
        managedProperty: v.optional(
          v.pipe(
            v.array(ManagedPropertySchema),
            v.description('The set of managed properties for this configuration.'),
          ),
        ),
        productId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the product that the managed configuration is for, e.g. "app:com.google.android.gm".',
            ),
          ),
        ),
      }),
    )
    .output(ManagedConfigurationSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserId =
  os
    .route({
      method: 'DELETE',
      path: '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/managedConfigurationsForUser/{managedConfigurationForUserId}',
      tags: ['managedconfigurationsforuser'],
      description: 'Removes a per-user managed configuration for an app for the specified user.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        enterpriseId: v.string(),
        userId: v.string(),
        managedConfigurationForUserId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdWebApps = os
  .route({
    method: 'GET',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/webApps',
    tags: ['webapps'],
    description: 'Retrieves the details of all web apps for a given enterprise.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(WebAppsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdWebApps = os
  .route({
    method: 'POST',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/webApps',
    tags: ['webapps'],
    description: 'Creates a new web app for the enterprise.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      displayMode: v.optional(
        v.pipe(
          v.picklist(['displayModeUnspecified', 'minimalUi', 'standalone', 'fullScreen']),
          v.description(
            'The display mode of the web app. Possible values include: - "minimalUi", the device\'s status bar, navigation bar, the app\'s URL, and a refresh button are visible when the app is open. For HTTP URLs, you can only select this option. - "standalone", the device\'s status bar and navigation bar are visible when the app is open. - "fullScreen", the app opens in full screen mode, hiding the device\'s status and navigation bars. All browser UI elements, page URL, system status bar and back button are not visible, and the web app takes up the entirety of the available display area. ',
          ),
        ),
      ),
      icons: v.optional(
        v.pipe(
          v.array(WebAppIconSchema),
          v.description(
            'A list of icons representing this website. If absent, a default icon (for create) or the current icon (for update) will be used.',
          ),
        ),
      ),
      isPublished: v.optional(
        v.pipe(
          v.boolean(),
          v.description('A flag whether the app has been published to the Play store yet.'),
        ),
      ),
      startUrl: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The start URL, i.e. the URL that should load when the user opens the application.',
          ),
        ),
      ),
      title: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The title of the web app as displayed to the user (e.g., amongst a list of other applications, or as a label for an icon).',
          ),
        ),
      ),
      versionCode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The current version of the app. Note that the version can automatically increase during the lifetime of the web app, while Google does internal housekeeping to keep the web app up-to-date.',
          ),
        ),
      ),
      webAppId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The ID of the application. A string of the form "app:<package name>" where the package name always starts with the prefix "com.google.enterprise.webapp." followed by a random id.',
          ),
        ),
      ),
    }),
  )
  .output(WebAppSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppId = os
  .route({
    method: 'GET',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/webApps/{webAppId}',
    tags: ['webapps'],
    description: 'Gets an existing web app.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      webAppId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(WebAppSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppId = os
  .route({
    method: 'PUT',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/webApps/{webAppId}',
    tags: ['webapps'],
    description: 'Updates an existing web app.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      webAppId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      displayMode: v.optional(
        v.pipe(
          v.picklist(['displayModeUnspecified', 'minimalUi', 'standalone', 'fullScreen']),
          v.description(
            'The display mode of the web app. Possible values include: - "minimalUi", the device\'s status bar, navigation bar, the app\'s URL, and a refresh button are visible when the app is open. For HTTP URLs, you can only select this option. - "standalone", the device\'s status bar and navigation bar are visible when the app is open. - "fullScreen", the app opens in full screen mode, hiding the device\'s status and navigation bars. All browser UI elements, page URL, system status bar and back button are not visible, and the web app takes up the entirety of the available display area. ',
          ),
        ),
      ),
      icons: v.optional(
        v.pipe(
          v.array(WebAppIconSchema),
          v.description(
            'A list of icons representing this website. If absent, a default icon (for create) or the current icon (for update) will be used.',
          ),
        ),
      ),
      isPublished: v.optional(
        v.pipe(
          v.boolean(),
          v.description('A flag whether the app has been published to the Play store yet.'),
        ),
      ),
      startUrl: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The start URL, i.e. the URL that should load when the user opens the application.',
          ),
        ),
      ),
      title: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The title of the web app as displayed to the user (e.g., amongst a list of other applications, or as a label for an icon).',
          ),
        ),
      ),
      versionCode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The current version of the app. Note that the version can automatically increase during the lifetime of the web app, while Google does internal housekeeping to keep the web app up-to-date.',
          ),
        ),
      ),
    }),
  )
  .output(WebAppSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppId = os
  .route({
    method: 'DELETE',
    path: '/androidenterprise/v1/enterprises/{enterpriseId}/webApps/{webAppId}',
    tags: ['webapps'],
    description: 'Deletes an existing web app.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      enterpriseId: v.string(),
      webAppId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAndroidenterpriseV1PermissionsPermissionId = os
  .route({
    method: 'GET',
    path: '/androidenterprise/v1/permissions/{permissionId}',
    tags: ['permissions'],
    description:
      'Retrieves details of an Android app permission for display to an enterprise admin.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      permissionId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      language: v.optional(v.string()),
    }),
  )
  .output(PermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

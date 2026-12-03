import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AdditionalSettingsSchema,
  AddressSchema,
  AllowedOriginSchema,
  AllowedOriginsResponseSchema,
  AndroidAppSchema,
  AndroidAppsResponseSchema,
  AndroidCertificatesResponseSchema,
  BillingEntitiesResponseSchema,
  CampaignStatusTransitionSchema,
  CardholderReceiptSchema,
  CertificateSearchResponseSchema,
  ClientCertificateWithChainSchema,
  CompanyApiCredentialSchema,
  CompanySchema,
  CompanyUserSchema,
  ConnectivitySchema,
  ContactSchema,
  CreateCompanyApiCredentialResponseSchema,
  CreateCompanyUserResponseSchema,
  CreateThemeResponseSchema,
  CustomNotificationSchema,
  DccSchema,
  DonationCampaignSchema,
  ExternalTerminalActionSchema,
  GenerateApiKeyResponseSchema,
  GenerateClientKeyResponseSchema,
  GenerateHmacKeyResponseSchema,
  GratuitySchema,
  HardwareSchema,
  HomeScreenSettingsSchema,
  InPersonDonationSettingsSchema,
  InPersonDonationSettingsUpdateSchema,
  KioskModeSettingsSchema,
  LinksSchema,
  ListCompanyApiCredentialsResponseSchema,
  ListCompanyResponseSchema,
  ListCompanyUsersResponseSchema,
  ListDonationCampaignsResponseSchema,
  ListExternalTerminalActionsResponseSchema,
  ListMerchantResponseSchema,
  ListNonprofitsResponseSchema,
  ListThemesResponseSchema,
  ListWebhooksResponseSchema,
  LocalizationSchema,
  LogoSchema,
  MotoSchema,
  Name2Schema,
  NameSchema,
  NexoSchema,
  OfflineProcessingSchema,
  OnlineDonationSettingsSchema,
  OnlineDonationSettingsUpdateSchema,
  OpiSchema,
  OrderItemSchema,
  PasscodesSchema,
  PayAtTableSchema,
  PaymentSchema,
  ReceiptOptionsSchema,
  ReceiptPrintingSchema,
  RefundsSchema,
  ReprocessAndroidAppResponseSchema,
  ShippingLocationSchema,
  ShippingLocationsResponseSchema,
  SignatureSchema,
  StandaloneSchema,
  StoreAndForwardSchema,
  SurchargeSchema,
  TapToPaySchema,
  TerminalInstructionsSchema,
  TerminalModelsResponseSchema,
  TerminalOrderSchema,
  TerminalOrdersResponseSchema,
  TerminalProductsResponseSchema,
  TerminalSettingsSchema,
  TestWebhookResponseSchema,
  ThemeAssetSchema,
  ThemeModeSchema,
  ThemeWithAssetDetailsSchema,
  TimeoutsSchema,
  UpdateThemeResponseSchema,
  UploadAndroidAppResponseSchema,
  UploadAndroidCertificateResponseSchema,
  WebhookSchema,
  WifiProfilesSchema,
} from '../components'

export const getCompanies = os
  .route({
    method: 'GET',
    path: '/companies',
    tags: ['Account - company level'],
    summary: 'Get a list of company accounts',
    description:
      'Returns the list of company accounts that your API credential has access to. The list is grouped into pages as defined by the query parameters.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n\n* Management API—Account read',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(ListCompanyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompaniesCompanyId = os
  .route({
    method: 'GET',
    path: '/companies/{companyId}',
    tags: ['Account - company level'],
    summary: 'Get a company account',
    description:
      'Returns the company account specified in the path. Your API credential must have access to the company account. \n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Account read',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ companyId: v.string() }))
  .output(CompanySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompaniesCompanyIdAndroidApps = os
  .route({
    method: 'GET',
    path: '/companies/{companyId}/androidApps',
    tags: ['Android files - company level'],
    summary: 'Get a list of Android apps',
    description:
      'Returns a list of the Android apps that are available for the company identified in the path. \nThese apps have been uploaded to Adyen and can be installed or uninstalled on Android payment terminals through [terminal actions](https://docs.adyen.com/point-of-sale/automating-terminal-management/terminal-actions-api).\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Android files read\n* Management API—Android files read and write\n* Management API—Terminal actions read\n* Management API—Terminal actions read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      companyId: v.string(),
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      packageName: v.optional(v.string()),
      versionCode: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(AndroidAppsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCompaniesCompanyIdAndroidApps = os
  .route({
    method: 'POST',
    path: '/companies/{companyId}/androidApps',
    tags: ['Android files - company level'],
    summary: 'Upload Android App',
    description:
      'Uploads an Android APK file to Adyen.\nThe maximum APK file size is 200 MB.\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Android files read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).\n>By choosing to upload, install, or run any third-party applications on an Adyen payment terminal, you accept full responsibility and liability for any consequences of uploading, installing, or running any such applications.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ companyId: v.string() }))
  .output(UploadAndroidAppResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompaniesCompanyIdAndroidAppsId = os
  .route({
    method: 'GET',
    path: '/companies/{companyId}/androidApps/{id}',
    tags: ['Android files - company level'],
    summary: 'Get Android app',
    description:
      'Returns the details of the Android app identified in the path. \nThese apps have been uploaded to Adyen and can be installed or uninstalled on Android payment terminals through [terminal actions](https://docs.adyen.com/point-of-sale/automating-terminal-management/terminal-actions-api).\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Android files read\n* Management API—Android files read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ companyId: v.string(), id: v.string() }))
  .output(AndroidAppSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCompaniesCompanyIdAndroidAppsId = os
  .route({
    method: 'PATCH',
    path: '/companies/{companyId}/androidApps/{id}',
    tags: ['Android files - company level'],
    summary: 'Reprocess Android App',
    description:
      'Reuploads the Android app identified in the path. \nTo make this request, your API credential must have this [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Android files read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).\n>By choosing to upload, install, or run any third-party applications on an Adyen payment terminal, you accept full responsibility and liability for any consequences of uploading, installing, or running any such applications.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ companyId: v.string(), id: v.string() }))
  .output(ReprocessAndroidAppResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompaniesCompanyIdAndroidCertificates = os
  .route({
    method: 'GET',
    path: '/companies/{companyId}/androidCertificates',
    tags: ['Android files - company level'],
    summary: 'Get a list of Android certificates',
    description:
      'Returns a list of the Android certificates that are available for the company identified in the path.\nTypically, these certificates enable running apps on Android payment terminals. The certificates in the list have been uploaded to Adyen and can be installed or uninstalled on Android terminals through [terminal actions](https://docs.adyen.com/point-of-sale/automating-terminal-management/terminal-actions-api).\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Android files read\n* Management API—Android files read and write\n* Management API—Terminal actions read\n* Management API—Terminal actions read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      companyId: v.string(),
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      certificateName: v.optional(v.string()),
    }),
  )
  .output(AndroidCertificatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCompaniesCompanyIdAndroidCertificates = os
  .route({
    method: 'POST',
    path: '/companies/{companyId}/androidCertificates',
    tags: ['Android files - company level'],
    summary: 'Upload Android certificate',
    description:
      'Uploads an Android certificate file to Adyen.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions):\n* Management API—Android files read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ companyId: v.string() }))
  .output(UploadAndroidCertificateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompaniesCompanyIdApiCredentials = os
  .route({
    method: 'GET',
    path: '/companies/{companyId}/apiCredentials',
    tags: ['API credentials - company level'],
    summary: 'Get a list of API credentials',
    description:
      'Returns the list of [API credentials](https://docs.adyen.com/development-resources/api-credentials) for the company account. The list is grouped into pages as defined by the query parameters.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      companyId: v.string(),
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(ListCompanyApiCredentialsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCompaniesCompanyIdApiCredentials = os
  .route({
    method: 'POST',
    path: '/companies/{companyId}/apiCredentials',
    tags: ['API credentials - company level'],
    summary: 'Create an API credential.',
    description:
      "Creates an [API credential](https://docs.adyen.com/development-resources/api-credentials) for the company account identified in the path. In the request, you can specify which merchant accounts the new API credential will have access to, as well as its roles and allowed origins.\n\nThe response includes several types of authentication details:\n* [API key](https://docs.adyen.com/development-resources/api-authentication#api-key-authentication): used for API request authentication.\n* [Client key](https://docs.adyen.com/development-resources/client-side-authentication#how-it-works): public key used for client-side authentication.\n* [Username and password](https://docs.adyen.com/development-resources/api-authentication#using-basic-authentication): used for basic authentication.\n\n> Make sure you store the API key securely in your system. You won't be able to retrieve it later.\n\nIf your API key is lost or compromised, you need to [generate a new API key](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/apiCredentials/{apiCredentialId}/generateApiKey).\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write",
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      companyId: v.string(),
      allowedOrigins: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'List of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the new API credential.',
          ),
        ),
      ),
      associatedMerchantAccounts: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('List of merchant accounts that the API credential has access to.'),
        ),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('Description of the API credential.')),
      ),
      roles: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
          ),
        ),
      ),
    }),
  )
  .output(CreateCompanyApiCredentialResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompaniesCompanyIdApiCredentialsApiCredentialId = os
  .route({
    method: 'GET',
    path: '/companies/{companyId}/apiCredentials/{apiCredentialId}',
    tags: ['API credentials - company level'],
    summary: 'Get an API credential',
    description:
      'Returns the [API credential](https://docs.adyen.com/development-resources/api-credentials) identified in the path.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ companyId: v.string(), apiCredentialId: v.string() }))
  .output(CompanyApiCredentialSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCompaniesCompanyIdApiCredentialsApiCredentialId = os
  .route({
    method: 'PATCH',
    path: '/companies/{companyId}/apiCredentials/{apiCredentialId}',
    tags: ['API credentials - company level'],
    summary: 'Update an API credential.',
    description:
      "Changes the API credential's roles, merchant account access, or allowed origins. The request has the new values for the fields you want to change. The response contains the full updated API credential, including the new values from the request. \n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write",
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      companyId: v.string(),
      apiCredentialId: v.string(),
      active: v.optional(
        v.pipe(v.boolean(), v.description('Indicates if the API credential is enabled.')),
      ),
      allowedOrigins: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The new list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the API credential.',
          ),
        ),
      ),
      associatedMerchantAccounts: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('List of merchant accounts that the API credential has access to.'),
        ),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('Description of the API credential.')),
      ),
      roles: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
          ),
        ),
      ),
      subjectDN: v.optional(
        v.pipe(v.string(), v.description('The subject DN of the certificate issued by Adyen.')),
      ),
    }),
  )
  .output(CompanyApiCredentialSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOrigins = os
  .route({
    method: 'GET',
    path: '/companies/{companyId}/apiCredentials/{apiCredentialId}/allowedOrigins',
    tags: ['Allowed origins - company level'],
    summary: 'Get a list of allowed origins',
    description:
      'Returns the list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the API credential identified in the path.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ companyId: v.string(), apiCredentialId: v.string() }))
  .output(AllowedOriginsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOrigins = os
  .route({
    method: 'POST',
    path: '/companies/{companyId}/apiCredentials/{apiCredentialId}/allowedOrigins',
    tags: ['Allowed origins - company level'],
    summary: 'Create an allowed origin',
    description:
      "Adds a new [allowed origin](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) to the API credential's list of allowed origins.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write",
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      companyId: v.string(),
      apiCredentialId: v.string(),
      _links: v.optional(LinksSchema),
      domain: v.pipe(
        v.string(),
        v.description('Domain of the allowed origin.'),
        v.metadata({ examples: ['https://adyen.com'] }),
      ),
      id: v.optional(v.pipe(v.string(), v.description('Unique identifier of the allowed origin.'))),
    }),
  )
  .output(AllowedOriginSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginId = os
  .route({
    method: 'GET',
    path: '/companies/{companyId}/apiCredentials/{apiCredentialId}/allowedOrigins/{originId}',
    tags: ['Allowed origins - company level'],
    summary: 'Get an allowed origin',
    description:
      'Returns the [allowed origin](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) identified in the path.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ companyId: v.string(), apiCredentialId: v.string(), originId: v.string() }))
  .output(AllowedOriginSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginId = os
  .route({
    method: 'DELETE',
    path: '/companies/{companyId}/apiCredentials/{apiCredentialId}/allowedOrigins/{originId}',
    tags: ['Allowed origins - company level'],
    summary: 'Delete an allowed origin',
    description:
      'Removes the [allowed origin](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) identified in the path. As soon as an allowed origin is removed, we no longer accept client-side requests from that domain.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write',
    successStatus: 204,
    successDescription:
      'No Content - look at the actual response code for the status of the request. ',
  })
  .input(v.object({ companyId: v.string(), apiCredentialId: v.string(), originId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateApiKey = os
  .route({
    method: 'POST',
    path: '/companies/{companyId}/apiCredentials/{apiCredentialId}/generateApiKey',
    tags: ['API key - company level'],
    summary: 'Generate new API key',
    description:
      'Returns a new API key for the API credential. You can use the new API key a few minutes after generating it. The old API key stops working 24 hours after generating a new one.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ companyId: v.string(), apiCredentialId: v.string() }))
  .output(GenerateApiKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateClientKey = os
  .route({
    method: 'POST',
    path: '/companies/{companyId}/apiCredentials/{apiCredentialId}/generateClientKey',
    tags: ['Client key - company level'],
    summary: 'Generate new client key',
    description:
      'Returns a new [client key](https://docs.adyen.com/development-resources/client-side-authentication#how-it-works) for the API credential identified in the path. You can use the new client key a few minutes after generating it. The old client key stops working 24 hours after generating a new one.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ companyId: v.string(), apiCredentialId: v.string() }))
  .output(GenerateClientKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompaniesCompanyIdBillingEntities = os
  .route({
    method: 'GET',
    path: '/companies/{companyId}/billingEntities',
    tags: ['Terminal orders - company level'],
    summary: 'Get a list of billing entities',
    description:
      'Returns the billing entities of the company identified in the path and all merchant accounts belonging to the company.\nA billing entity is a legal entity where we charge orders to. An order for terminal products must contain the ID of a billing entity.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ companyId: v.string(), name: v.optional(v.string()) }))
  .output(BillingEntitiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompaniesCompanyIdMerchants = os
  .route({
    method: 'GET',
    path: '/companies/{companyId}/merchants',
    tags: ['Account - company level'],
    summary: 'Get a list of merchant accounts',
    description:
      'Returns the list of merchant accounts under the company account specified in the path. The list only includes merchant accounts that your API credential has access to. The list is grouped into pages as defined by the query parameters. \n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Account read',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      companyId: v.string(),
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(ListMerchantResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompaniesCompanyIdShippingLocations = os
  .route({
    method: 'GET',
    path: '/companies/{companyId}/shippingLocations',
    tags: ['Terminal orders - company level'],
    summary: 'Get a list of shipping locations',
    description:
      'Returns the shipping locations for the company identified in the path and all merchant accounts belonging to the company.\nA shipping location includes the address where orders can be delivered, and an ID which you need to specify when ordering terminal products.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      companyId: v.string(),
      name: v.optional(v.string()),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(ShippingLocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCompaniesCompanyIdShippingLocations = os
  .route({
    method: 'POST',
    path: '/companies/{companyId}/shippingLocations',
    tags: ['Terminal orders - company level'],
    summary: 'Create a shipping location',
    description:
      'Creates a shipping location for the company identified in the path. A shipping location defines an address where orders can be delivered.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      companyId: v.string(),
      address: v.optional(AddressSchema),
      contact: v.optional(ContactSchema),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the shipping location, for use as `shippingLocationId` when creating an order.',
          ),
        ),
      ),
      name: v.optional(
        v.pipe(v.string(), v.description('The unique name of the shipping location.')),
      ),
    }),
  )
  .output(ShippingLocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompaniesCompanyIdTerminalActions = os
  .route({
    method: 'GET',
    path: '/companies/{companyId}/terminalActions',
    tags: ['Terminal actions - company level'],
    summary: 'Get a list of terminal actions',
    description:
      "Returns the [terminal actions](https://docs.adyen.com/point-of-sale/automating-terminal-management/terminal-actions-api) that have been scheduled for the company identified in the path.The response doesn't include actions that are scheduled by Adyen.\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal actions read\n* Management API—Terminal actions read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).",
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      companyId: v.string(),
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      status: v.optional(v.string()),
      type: v.optional(v.string()),
    }),
  )
  .output(ListExternalTerminalActionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompaniesCompanyIdTerminalActionsActionId = os
  .route({
    method: 'GET',
    path: '/companies/{companyId}/terminalActions/{actionId}',
    tags: ['Terminal actions - company level'],
    summary: 'Get terminal action',
    description:
      'Returns the details of the [terminal action](https://docs.adyen.com/point-of-sale/automating-terminal-management/terminal-actions-api) identified in the path.\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal actions read\n* Management API—Terminal actions read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ companyId: v.string(), actionId: v.string() }))
  .output(ExternalTerminalActionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompaniesCompanyIdTerminalLogos = os
  .route({
    method: 'GET',
    path: '/companies/{companyId}/terminalLogos',
    tags: ['Terminal settings - company level'],
    summary: 'Get the terminal logo',
    description:
      'Returns the logo that is configured for a specific payment terminal model at the company identified in the path. \n\nThe logo is returned as a Base64-encoded string. You need to Base64-decode the string to get the actual image file. \nThis logo applies to all terminals of the specified model under the company, unless a different logo is configured at a lower level (merchant account, store, or individual terminal).\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read\n* Management API—Terminal settings read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ companyId: v.string(), model: v.string() }))
  .output(LogoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCompaniesCompanyIdTerminalLogos = os
  .route({
    method: 'PATCH',
    path: '/companies/{companyId}/terminalLogos',
    tags: ['Terminal settings - company level'],
    summary: 'Update the terminal logo',
    description:
      'Updates the logo that is configured for a specific payment terminal model at the company identified in the path. You can update the logo for only one terminal model at a time.\nThis logo applies to all terminals of the specified model under the company, unless a different logo is configured at a lower level (merchant account, store, or individual terminal). \n* To change the logo, specify the image file as a Base64-encoded string.\n* To restore the logo inherited from the Adyen PSP level, specify an empty logo value.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      companyId: v.string(),
      model: v.string(),
      data: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(350000)),
          v.description(
            'The image file, converted to a Base64-encoded string, of the logo to be shown on the terminal.',
          ),
        ),
      ),
    }),
  )
  .output(LogoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompaniesCompanyIdTerminalModels = os
  .route({
    method: 'GET',
    path: '/companies/{companyId}/terminalModels',
    tags: ['Terminal orders - company level'],
    summary: 'Get a list of terminal models',
    description:
      'Returns a list of payment terminal models that the company identified in the path has access to.\nThe response includes the terminal model ID, which can be used as a query parameter when getting a list of terminals or a list of products for ordering.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ companyId: v.string() }))
  .output(TerminalModelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompaniesCompanyIdTerminalOrders = os
  .route({
    method: 'GET',
    path: '/companies/{companyId}/terminalOrders',
    tags: ['Terminal orders - company level'],
    summary: 'Get a list of orders',
    description:
      'Returns a lists of terminal products orders for the company identified in the path.\nTo filter the list, use one or more of the query parameters.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      companyId: v.string(),
      customerOrderReference: v.optional(v.string()),
      status: v.optional(v.string()),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(TerminalOrdersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCompaniesCompanyIdTerminalOrders = os
  .route({
    method: 'POST',
    path: '/companies/{companyId}/terminalOrders',
    tags: ['Terminal orders - company level'],
    summary: 'Create an order',
    description:
      'Creates an order for payment terminal products for the company identified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read and write\n>Requests to the Management API test endpoint do not create actual orders for test terminals. To order test terminals, you need to [submit a sales order](https://docs.adyen.com/point-of-sale/managing-terminals/order-terminals/#sales-order-steps) in your Customer Area.\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      companyId: v.string(),
      billingEntityId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The identification of the billing entity to use for the order. \n\n > When ordering products in Brazil, you do not need to include the `billingEntityId` in the request.',
          ),
        ),
      ),
      customerOrderReference: v.optional(
        v.pipe(v.string(), v.description('The merchant-defined purchase order reference.')),
      ),
      items: v.optional(
        v.pipe(v.array(OrderItemSchema), v.description('The products included in the order.')),
      ),
      orderType: v.optional(v.pipe(v.string(), v.description('Type of order'))),
      shippingLocationId: v.optional(
        v.pipe(
          v.string(),
          v.description('The identification of the shipping location to use for the order.'),
        ),
      ),
      taxId: v.optional(v.pipe(v.string(), v.description('The tax number of the billing entity.'))),
    }),
  )
  .output(TerminalOrderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompaniesCompanyIdTerminalOrdersOrderId = os
  .route({
    method: 'GET',
    path: '/companies/{companyId}/terminalOrders/{orderId}',
    tags: ['Terminal orders - company level'],
    summary: 'Get an order',
    description:
      'Returns the details of the terminal products order identified in the path.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ companyId: v.string(), orderId: v.string() }))
  .output(TerminalOrderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCompaniesCompanyIdTerminalOrdersOrderId = os
  .route({
    method: 'PATCH',
    path: '/companies/{companyId}/terminalOrders/{orderId}',
    tags: ['Terminal orders - company level'],
    summary: 'Update an order',
    description:
      'Updates the terminal products order identified in the path.\nUpdating is only possible while the order has the status **Placed**.\n\nThe request body only needs to contain what you want to change. \nHowever, to update the products in the `items` array, you must provide the entire array. For example, if the array has three items:\n To remove one item, the array must include the remaining two items. Or to add one item, the array must include all four items.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      companyId: v.string(),
      orderId: v.string(),
      billingEntityId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The identification of the billing entity to use for the order. \n\n > When ordering products in Brazil, you do not need to include the `billingEntityId` in the request.',
          ),
        ),
      ),
      customerOrderReference: v.optional(
        v.pipe(v.string(), v.description('The merchant-defined purchase order reference.')),
      ),
      items: v.optional(
        v.pipe(v.array(OrderItemSchema), v.description('The products included in the order.')),
      ),
      orderType: v.optional(v.pipe(v.string(), v.description('Type of order'))),
      shippingLocationId: v.optional(
        v.pipe(
          v.string(),
          v.description('The identification of the shipping location to use for the order.'),
        ),
      ),
      taxId: v.optional(v.pipe(v.string(), v.description('The tax number of the billing entity.'))),
    }),
  )
  .output(TerminalOrderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCompaniesCompanyIdTerminalOrdersOrderIdCancel = os
  .route({
    method: 'POST',
    path: '/companies/{companyId}/terminalOrders/{orderId}/cancel',
    tags: ['Terminal orders - company level'],
    summary: 'Cancel an order',
    description:
      'Cancels the terminal products order identified in the path.\nCancelling is only possible while the order has the status **Placed**.\nTo cancel an order, make a POST call without a request body. The response returns the full order details, but with the status changed to **Cancelled**.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ companyId: v.string(), orderId: v.string() }))
  .output(TerminalOrderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompaniesCompanyIdTerminalProducts = os
  .route({
    method: 'GET',
    path: '/companies/{companyId}/terminalProducts',
    tags: ['Terminal orders - company level'],
    summary: 'Get a list of terminal products',
    description:
      'Returns a country-specific list of payment terminal packages and parts that the company identified in the path has access to.\n \nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      companyId: v.string(),
      country: v.string(),
      terminalModelId: v.optional(v.string()),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(TerminalProductsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompaniesCompanyIdTerminalSettings = os
  .route({
    method: 'GET',
    path: '/companies/{companyId}/terminalSettings',
    tags: ['Terminal settings - company level'],
    summary: 'Get terminal settings',
    description:
      'Returns the payment terminal settings that are configured for the company identified in the path. These settings apply to all terminals under the company, unless different values are configured at a lower level (merchant account, store, or individual terminal).\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read\n* Management API—Terminal settings read and write\n\nFor [sensitive terminal settings](https://docs.adyen.com/point-of-sale/automating-terminal-management/configure-terminals-api#sensitive-terminal-settings), your API credential must have the following role:\n* Management API—Terminal settings Advanced read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ companyId: v.string() }))
  .output(TerminalSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCompaniesCompanyIdTerminalSettings = os
  .route({
    method: 'PATCH',
    path: '/companies/{companyId}/terminalSettings',
    tags: ['Terminal settings - company level'],
    summary: 'Update terminal settings',
    description:
      "Updates payment terminal settings for the company identified in the path. These settings apply to all terminals under the company, unless different values are configured at a lower level (merchant account, store, or individual terminal).\n\n* To change a parameter value, include the full object that contains the parameter, even if you don't want to change all parameters in the object.\n* To restore a parameter value inherited from the Adyen PSP level, include the full object that contains the parameter, and specify an empty value for the parameter or omit the parameter.\n* Objects that are not included in the request are not updated.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read and write\n\nFor [sensitive terminal settings](https://docs.adyen.com/point-of-sale/automating-terminal-management/configure-terminals-api#sensitive-terminal-settings), your API credential must have the following role:\n* Management API—Terminal settings Advanced read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).",
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      companyId: v.string(),
      cardholderReceipt: v.optional(CardholderReceiptSchema),
      connectivity: v.optional(ConnectivitySchema),
      dcc: v.optional(DccSchema),
      gratuities: v.optional(
        v.pipe(
          v.nullable(v.array(GratuitySchema)),
          v.description(
            'Settings for tipping with or without predefined options to choose from. The maximum number of predefined options is four, or three plus the option to enter a custom tip.',
          ),
        ),
      ),
      hardware: v.optional(HardwareSchema),
      homeScreen: v.optional(HomeScreenSettingsSchema),
      kioskMode: v.optional(KioskModeSettingsSchema),
      localization: v.optional(LocalizationSchema),
      moto: v.optional(MotoSchema),
      nexo: v.optional(NexoSchema),
      offlineProcessing: v.optional(OfflineProcessingSchema),
      opi: v.optional(OpiSchema),
      passcodes: v.optional(PasscodesSchema),
      payAtTable: v.optional(PayAtTableSchema),
      payment: v.optional(PaymentSchema),
      receiptOptions: v.optional(ReceiptOptionsSchema),
      receiptPrinting: v.optional(ReceiptPrintingSchema),
      refunds: v.optional(RefundsSchema),
      showCalculatedPercentageTippingAmount: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Show the tipping amount calculated from the percentage next to each tipping percentage option on the terminal screen, for example `10 % | 10 EUR` for a 100 EUR payment.',
          ),
        ),
      ),
      signature: v.optional(SignatureSchema),
      skipTipConfirmationOnTerminal: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Skip the tip confirmation step of the Adyen payment app on the terminal. Set to **true** only if your own app that handles tipping is installed on the same terminal. If your app is not installed on the terminal, set to **false**.',
          ),
        ),
      ),
      standalone: v.optional(StandaloneSchema),
      storeAndForward: v.optional(StoreAndForwardSchema),
      surcharge: v.optional(SurchargeSchema),
      tapToPay: v.optional(TapToPaySchema),
      terminalInstructions: v.optional(TerminalInstructionsSchema),
      timeouts: v.optional(TimeoutsSchema),
      wifiProfiles: v.optional(WifiProfilesSchema),
    }),
  )
  .output(TerminalSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompaniesCompanyIdUsers = os
  .route({
    method: 'GET',
    path: '/companies/{companyId}/users',
    tags: ['Users - company level'],
    summary: 'Get a list of users',
    description:
      'Returns the list of users for the `companyId` identified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Users read and write\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      companyId: v.string(),
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      username: v.optional(v.string()),
    }),
  )
  .output(ListCompanyUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCompaniesCompanyIdUsers = os
  .route({
    method: 'POST',
    path: '/companies/{companyId}/users',
    tags: ['Users - company level'],
    summary: 'Create a new user',
    description:
      'Creates the user for the `companyId` identified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Users read and write\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      companyId: v.string(),
      accountGroups: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
          ),
        ),
      ),
      associatedMerchantAccounts: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) associated with this user.',
          ),
        ),
      ),
      email: v.pipe(v.string(), v.description('The email address of the user.')),
      loginMethod: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
          ),
        ),
      ),
      name: NameSchema,
      roles: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
          ),
        ),
      ),
      timeZoneCode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
          ),
        ),
      ),
      username: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          "The user's email address that will be their username. Must be the same as the one in the `email` field.",
        ),
      ),
    }),
  )
  .output(CreateCompanyUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompaniesCompanyIdUsersUserId = os
  .route({
    method: 'GET',
    path: '/companies/{companyId}/users/{userId}',
    tags: ['Users - company level'],
    summary: 'Get user details',
    description:
      'Returns user details for the `userId` and the `companyId` identified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Users read and write\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ companyId: v.string(), userId: v.string() }))
  .output(CompanyUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCompaniesCompanyIdUsersUserId = os
  .route({
    method: 'PATCH',
    path: '/companies/{companyId}/users/{userId}',
    tags: ['Users - company level'],
    summary: 'Update user details',
    description:
      'Updates user details for the `userId` and the `companyId` identified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Users read and write\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      companyId: v.string(),
      userId: v.string(),
      accountGroups: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
          ),
        ),
      ),
      active: v.optional(
        v.pipe(v.boolean(), v.description('Indicates whether this user is active.')),
      ),
      associatedMerchantAccounts: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) to associate the user with.',
          ),
        ),
      ),
      email: v.optional(v.pipe(v.string(), v.description('The email address of the user.'))),
      loginMethod: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
          ),
        ),
      ),
      name: v.optional(Name2Schema),
      roles: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
          ),
        ),
      ),
      timeZoneCode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
          ),
        ),
      ),
    }),
  )
  .output(CompanyUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompaniesCompanyIdWebhooks = os
  .route({
    method: 'GET',
    path: '/companies/{companyId}/webhooks',
    tags: ['Webhooks - company level'],
    summary: 'List all webhooks',
    description:
      'Lists all webhook configurations for the company account.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Webhooks read\n* Management API—Webhooks read and write',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      companyId: v.string(),
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(ListWebhooksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCompaniesCompanyIdWebhooks = os
  .route({
    method: 'POST',
    path: '/companies/{companyId}/webhooks',
    tags: ['Webhooks - company level'],
    summary: 'Set up a webhook',
    description:
      'Subscribe to receive webhook notifications about events related to your company account. You can add basic authentication to make sure the data is secure.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Webhooks read and write',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      companyId: v.string(),
      acceptsExpiredCertificate: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates if expired SSL certificates are accepted. Default value: **false**.',
          ),
        ),
      ),
      acceptsSelfSignedCertificate: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
          ),
        ),
      ),
      acceptsUntrustedRootCertificate: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
          ),
        ),
      ),
      active: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
        ),
      ),
      additionalSettings: v.optional(AdditionalSettingsSchema),
      communicationFormat: v.pipe(
        v.picklist(['http', 'json', 'soap']),
        v.description(
          'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
        ),
        v.metadata({ examples: ['soap'] }),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('Your description for this webhook configuration.')),
      ),
      encryptionProtocol: v.optional(
        v.pipe(
          v.picklist(['HTTP', 'TLSv1.2', 'TLSv1.3']),
          v.description(
            'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
          ),
          v.metadata({ examples: ['TLSv1.2'] }),
        ),
      ),
      filterMerchantAccountType: v.pipe(
        v.picklist(['allAccounts', 'excludeAccounts', 'includeAccounts']),
        v.description(
          'Shows how merchant accounts are filtered when configuring the webhook. \n\nPossible values:\n*  **allAccounts** : Includes all merchant accounts, and does not require specifying `filterMerchantAccounts`.\n*  **includeAccounts** : The webhook is configured for the merchant accounts listed in `filterMerchantAccounts`.\n*  **excludeAccounts** : The webhook is not configured for the merchant accounts listed in `filterMerchantAccounts`.\n\n',
        ),
      ),
      filterMerchantAccounts: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of merchant account names that are included or excluded from receiving the webhook. Inclusion or exclusion is based on the value defined for `filterMerchantAccountType`.\n\nRequired if `filterMerchantAccountType` is either:\n* **includeAccounts**\n* **excludeAccounts**\n\nNot needed for `filterMerchantAccountType`: **allAccounts**.',
        ),
      ),
      networkType: v.optional(
        v.pipe(
          v.picklist(['local', 'public']),
          v.description(
            'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
          ),
        ),
      ),
      password: v.optional(
        v.pipe(v.string(), v.description('Password to access the webhook URL.')),
      ),
      populateSoapActionHeader: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
          ),
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'The type of webhook that is being created. Possible values are:\n\n- **standard**\n- **account-settings-notification**\n- **banktransfer-notification**\n- **boletobancario-notification**\n- **directdebit-notification**\n- **ach-notification-of-change-notification**\n- **direct-debit-notice-of-change-notification**\n- **pending-notification**\n- **ideal-notification**\n- **ideal-pending-notification**\n- **report-notification**\n- **rreq-notification**\n- **terminal-settings**\n- **terminal-boarding**\n\nFind out more about [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes) and [other types of webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#other-webhooks).',
        ),
      ),
      url: v.pipe(
        v.string(),
        v.description(
          'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
        ),
        v.metadata({ examples: ['http://www.adyen.com'] }),
      ),
      username: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Username to access the webhook URL.'),
        ),
      ),
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompaniesCompanyIdWebhooksWebhookId = os
  .route({
    method: 'GET',
    path: '/companies/{companyId}/webhooks/{webhookId}',
    tags: ['Webhooks - company level'],
    summary: 'Get a webhook',
    description:
      'Returns the configuration for the webhook identified in the path.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Webhooks read\n* Management API—Webhooks read and write',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ companyId: v.string(), webhookId: v.string() }))
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCompaniesCompanyIdWebhooksWebhookId = os
  .route({
    method: 'DELETE',
    path: '/companies/{companyId}/webhooks/{webhookId}',
    tags: ['Webhooks - company level'],
    summary: 'Remove a webhook',
    description:
      'Remove the configuration for the webhook identified in the path.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Webhooks read and write',
    successStatus: 204,
    successDescription:
      'No Content - look at the actual response code for the status of the request. ',
  })
  .input(v.object({ companyId: v.string(), webhookId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCompaniesCompanyIdWebhooksWebhookId = os
  .route({
    method: 'PATCH',
    path: '/companies/{companyId}/webhooks/{webhookId}',
    tags: ['Webhooks - company level'],
    summary: 'Update a webhook',
    description:
      'Make changes to the configuration of the webhook identified in the path. The request contains the new values you want to have in the webhook configuration. The response contains the full configuration for the webhook, which includes the new values from the request.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Webhooks read and write',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      companyId: v.string(),
      webhookId: v.string(),
      acceptsExpiredCertificate: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates if expired SSL certificates are accepted. Default value: **false**.',
          ),
        ),
      ),
      acceptsSelfSignedCertificate: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
          ),
        ),
      ),
      acceptsUntrustedRootCertificate: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
          ),
        ),
      ),
      active: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
          ),
        ),
      ),
      additionalSettings: v.optional(AdditionalSettingsSchema),
      communicationFormat: v.optional(
        v.pipe(
          v.picklist(['http', 'json', 'soap']),
          v.description(
            'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
          ),
          v.metadata({ examples: ['soap'] }),
        ),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('Your description for this webhook configuration.')),
      ),
      encryptionProtocol: v.optional(
        v.pipe(
          v.picklist(['HTTP', 'TLSv1.2', 'TLSv1.3']),
          v.description(
            'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
          ),
          v.metadata({ examples: ['TLSv1.2'] }),
        ),
      ),
      filterMerchantAccountType: v.optional(
        v.pipe(
          v.picklist(['allAccounts', 'excludeAccounts', 'includeAccounts']),
          v.description(
            'Shows how merchant accounts are filtered when configuring the webhook. Possible values:\n* **includeAccounts**: The webhook is configured for the merchant accounts listed in `filterMerchantAccounts`.\n* **excludeAccounts**: The webhook is not configured for the merchant accounts listed in `filterMerchantAccounts`.\n* **allAccounts**: Includes all merchant accounts, and does not require specifying `filterMerchantAccounts`.',
          ),
        ),
      ),
      filterMerchantAccounts: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A list of merchant account names that are included or excluded from receiving the webhook. Inclusion or exclusion is based on the value defined for `filterMerchantAccountType`.\n\nRequired if `filterMerchantAccountType` is either:\n* **includeAccounts**\n* **excludeAccounts**\n\nNot needed for `filterMerchantAccountType`: **allAccounts**.',
          ),
        ),
      ),
      networkType: v.optional(
        v.pipe(
          v.picklist(['local', 'public']),
          v.description(
            'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
          ),
        ),
      ),
      password: v.optional(
        v.pipe(v.string(), v.description('Password to access the webhook URL.')),
      ),
      populateSoapActionHeader: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
          ),
        ),
      ),
      url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
          ),
          v.metadata({ examples: ['http://www.adyen.com'] }),
        ),
      ),
      username: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Username to access the webhook URL.'),
        ),
      ),
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCompaniesCompanyIdWebhooksWebhookIdGenerateHmac = os
  .route({
    method: 'POST',
    path: '/companies/{companyId}/webhooks/{webhookId}/generateHmac',
    tags: ['Webhooks - company level'],
    summary: 'Generate an HMAC key',
    description:
      'Returns an [HMAC key](https://en.wikipedia.org/wiki/HMAC) for the webhook identified in the path. This key allows you to check the integrity and the origin of the notifications you receive.By creating an HMAC key, you start receiving [HMAC-signed notifications](https://docs.adyen.com/development-resources/webhooks/verify-hmac-signatures#enable-hmac-signatures) from Adyen. Find out more about how to [verify HMAC signatures](https://docs.adyen.com/development-resources/webhooks/verify-hmac-signatures).\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Webhooks read and write',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ companyId: v.string(), webhookId: v.string() }))
  .output(GenerateHmacKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCompaniesCompanyIdWebhooksWebhookIdTest = os
  .route({
    method: 'POST',
    path: '/companies/{companyId}/webhooks/{webhookId}/test',
    tags: ['Webhooks - company level'],
    summary: 'Test a webhook',
    description:
      'Sends sample notifications to test if the webhook is set up correctly.\n\nWe send sample notifications for maximum 20 of the merchant accounts that the webhook is configured for. If the webhook is configured for more than 20 merchant accounts, use the `merchantIds` array to specify a subset of the merchant accounts for which to send test notifications.\n\nWe send four test notifications for each event code you choose. They cover success and failure scenarios for the hard-coded currencies EUR and GBP, regardless of the currencies configured in the merchant accounts. For custom notifications, we only send the specified custom notification.\n\nThe response describes the result of the test. The `status` field tells you if the test was successful or not. You can use the other response fields to troubleshoot unsuccessful tests.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Webhooks read and write',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      companyId: v.string(),
      webhookId: v.string(),
      merchantIds: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'List of `merchantId` values for which test webhooks will be sent. The list can have a maximum of 20 `merchantId` values.\n\nIf not specified, we send sample notifications to all the merchant accounts that the webhook is configured for. If this is more than 20 merchant accounts, use this list to specify a subset of the merchant accounts for which to send test notifications.',
          ),
        ),
      ),
      notification: v.optional(CustomNotificationSchema),
      types: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'List of event codes for which to send test notifications. Only the webhook types below are supported. \n\nPossible values if webhook `type`: **standard**:\n\n* **AUTHORISATION**\n* **CHARGEBACK_REVERSED**\n* **ORDER_CLOSED**\n* **ORDER_OPENED**\n* **PAIDOUT_REVERSED**\n* **PAYOUT_THIRDPARTY**\n* **REFUNDED_REVERSED**\n* **REFUND_WITH_DATA**\n* **REPORT_AVAILABLE**\n* **CUSTOM** - set your custom notification fields in the [`notification`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookId}/test__reqParam_notification) object.\n\nPossible values if webhook `type`: **banktransfer-notification**:\n\n* **PENDING**\n\nPossible values if webhook `type`: **report-notification**:\n\n* **REPORT_AVAILABLE**\n\nPossible values if webhook `type`: **ideal-notification**:\n\n* **AUTHORISATION**\n\nPossible values if webhook `type`: **pending-notification**:\n\n* **PENDING**\n',
          ),
        ),
      ),
    }),
  )
  .output(TestWebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCompaniesCompanyIdCampaignManagement = os
  .route({
    method: 'POST',
    path: '/companies/{companyId}/campaignManagement',
    tags: ['Donation campaigns'],
    summary: 'Create a donation campaign',
    description:
      'Creates a new donation campaign, to give shoppers the option to donate to a nonprofit organization when making a payment. A campaign can be for online payments, in-person payments, or both online and in-person payments.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Campaign Management read and write',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      companyId: v.string(),
      accountHolderIds: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The unique identifiers of the account holders associated with the donation campaign.',
          ),
        ),
      ),
      inPerson: v.optional(InPersonDonationSettingsSchema),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('The name of the donation campaign.'),
      ),
      nonprofitCauseId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('The unique identifier of the nonprofit cause that the campaign supports.'),
      ),
      online: v.optional(OnlineDonationSettingsSchema),
    }),
  )
  .output(DonationCampaignSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompaniesCompanyIdCampaignManagementAccountHoldersAccountHolderId = os
  .route({
    method: 'GET',
    path: '/companies/{companyId}/campaignManagement/accountHolders/{accountHolderId}',
    tags: ['Donation campaigns'],
    summary: 'Get the donation campaigns for an account holder',
    description:
      'Returns a paginated list of donation campaigns associated with the account holder specified in the path. You can filter the list by campaign status.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Campaign Management read\n* Management API—Campaign Management read and write',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      companyId: v.string(),
      accountHolderId: v.string(),
      status: v.optional(v.string()),
      pageNumber: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
    }),
  )
  .output(ListDonationCampaignsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCompaniesCompanyIdCampaignManagementDonationCampaignId = os
  .route({
    method: 'DELETE',
    path: '/companies/{companyId}/campaignManagement/{donationCampaignId}',
    tags: ['Donation campaigns'],
    summary: 'Delete a donation campaign',
    description:
      'Removes the donation campaign specified in the path. This request is only allowed if the campaign has the status **inactive**.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Campaign Management read and write',
    successStatus: 204,
    successDescription:
      'No Content - the request has been successfully processed, but there is no additional content.',
  })
  .input(v.object({ companyId: v.string(), donationCampaignId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCompaniesCompanyIdCampaignManagementDonationCampaignId = os
  .route({
    method: 'PATCH',
    path: '/companies/{companyId}/campaignManagement/{donationCampaignId}',
    tags: ['Donation campaigns'],
    summary: 'Update a donation campaign',
    description:
      'Updates the properties of the donation campaign specified in the path. Note the following restrictions: \n\n* You cannot use a PATCH request to update the campaign status. To activate or end a campaign, make a POST request to the `/campaignManagement/{campaignId}/status/{status}` endpoint.\n* You get a validation error if you add account holders that are not compatible with the nonprofit.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Campaign Management read and write',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      companyId: v.string(),
      donationCampaignId: v.string(),
      accountHolderIds: v.optional(
        v.pipe(
          v.nullable(v.array(v.string())),
          v.description(
            'The unique identifiers of the account holders associated with the donation campaign.',
          ),
        ),
      ),
      inPerson: v.optional(
        v.pipe(
          v.union([InPersonDonationSettingsUpdateSchema, v.null()]),
          v.description('The settings for in-person donations collected as part of the campaign.'),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The name of the donation campaign.'),
        ),
      ),
      online: v.optional(
        v.pipe(
          v.union([OnlineDonationSettingsUpdateSchema, v.null()]),
          v.description('The settings for online donations collected as part of the campaign.'),
        ),
      ),
    }),
  )
  .output(DonationCampaignSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCompaniesCompanyIdCampaignManagementDonationCampaignIdStatusStatus = os
  .route({
    method: 'POST',
    path: '/companies/{companyId}/campaignManagement/{donationCampaignId}/status/{status}',
    tags: ['Donation campaigns'],
    summary: 'Activate or end a donation campaign',
    description:
      'Starts or stops the donation campaign specified in the path, by providing a path parameter. \nUse the path parameter **activate** to start an inactive campaign, or **end** to stop an active campaign. Other status transitions are not allowed.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Campaign Management read and write',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      companyId: v.string(),
      donationCampaignId: v.string(),
      status: CampaignStatusTransitionSchema,
    }),
  )
  .output(DonationCampaignSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompaniesCompanyIdClientCertificates = os
  .route({
    method: 'GET',
    path: '/companies/{companyId}/clientCertificates',
    tags: ['Client certificates - company level'],
    summary: 'Retrieve all valid client certificates for this company\n',
    description:
      'Retrieve all previously issued client certificates under this company account which are still valid (neither expired nor revoked).\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API - Client certificates read\n',
    successDescription: 'OK - All valid client certificates were returned successfully.',
  })
  .input(
    v.object({
      companyId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('The unique identifier of the company account.'),
      ),
    }),
  )
  .output(CertificateSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCompaniesCompanyIdClientCertificates = os
  .route({
    method: 'POST',
    path: '/companies/{companyId}/clientCertificates',
    tags: ['Client certificates - company level'],
    summary: 'Generate a client certificate\n',
    description:
      'Generates a client certificate for secure communication with Adyen using mutual TLS (mTLS). Provide a certificate signing request (CSR). Adyen signs it and returns the client certificate.\n\nThe CSR must be generated by a key pair that meets the following criteria:\n* Key ownership: the CSR must be signed by the associated private key.\n* Key type: RSA with a minimum key size of 2048 bits, or ECC with a minimum key size of 224 bits.\n\nA company account can have a maximum of 10 valid client certificates at a time.\n\nThe subject distinguished name (`subjectDN`) of the issued certificate is constructed by Adyen from the path `companyId` and the request `apiCredential`. The subject in your CSR is not used. The returned `subjectDN` has the format `UID={apiCredential}-Company.{companyId},CN={apiCredential}-Company.{companyId},O=Company.{companyId}`.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API - Client certificates read and write\n',
    successStatus: 201,
    successDescription: 'Created - Client certificate was generated successfully.',
  })
  .input(
    v.object({
      companyId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('The unique identifier of the company account.'),
      ),
      apiCredential: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          "The API Credential that you want to use this certificate with, in the format 'ws_*@Company.*'.\nNOTE: You must assign the DN on that specified API credential with the one from the generated client certificate. Accomplish this either through the Customer Area API Credential page or the PATCH endpoint for apiCredentials\n",
        ),
      ),
      certificateSigningRequest: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'Certificate signing request. Must be a Base64-encoded DER string. Only the public key is enrolled; see the enroll operation for subject handling.',
        ),
      ),
    }),
  )
  .output(ClientCertificateWithChainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCompaniesCompanyIdNonprofits = os
  .route({
    method: 'POST',
    path: '/companies/{companyId}/nonprofits',
    tags: ['Donation campaigns'],
    summary: 'Get a list of nonprofits',
    description:
      'Returns a list of supported nonprofit organizations to choose from when creating a donation campaign. The list only contains nonprofits that are compatible with all the account holders specified in the request.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      companyId: v.string(),
      searchTerm: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      goal: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      accountHolderIds: v.pipe(
        v.pipe(v.array(v.string()), v.minLength(1)),
        v.description(
          'The unique identifiers of the account holders to be included in a donation campaign.',
        ),
      ),
    }),
  )
  .output(ListNonprofitsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompaniesCompanyIdTerminalThemes = os
  .route({
    method: 'GET',
    path: '/companies/{companyId}/terminalThemes',
    tags: ['Terminal themes - company level'],
    summary: 'List terminal themes',
    description:
      'Returns a paginated list of terminal themes for the company specified in the path and all the associated merchant accounts. The response provides only the metadata of the themes. Assets (images and videos) are not included. To obtain the URLs for the assets of a specific theme, make a GET request to the `/companies/{companyId}/terminalThemes/{id}` endpoint.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions): \n- Management API - Terminal themes read and write',
  })
  .input(
    v.object({
      companyId: v.string(),
      pageSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(10000),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      search: v.optional(v.string()),
    }),
  )
  .output(ListThemesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCompaniesCompanyIdTerminalThemes = os
  .route({
    method: 'POST',
    path: '/companies/{companyId}/terminalThemes',
    tags: ['Terminal themes - company level'],
    summary: 'Create a terminal theme',
    description:
      'Creates a terminal theme for the company specified in the path, to customize screens shown on Android payment terminals. This request only creates a basic theme with a name and a dark or light mode. We refer to this as the metadata of the theme. \n\nNext steps are to add terminal model-specific assets (images or videos) to the theme, and to apply (activate) the theme. \n\nThe theme name must be unique for the company account; other accounts can have a theme with the same name. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions):\n- Management API - Terminal themes read and write',
    successStatus: 201,
  })
  .input(
    v.object({
      companyId: v.string(),
      mode: ThemeModeSchema,
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
        v.description(
          'The name of the theme. Must be unique within the account specified in the path. Maximum 255 characters.',
        ),
      ),
    }),
  )
  .output(CreateThemeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCompaniesCompanyIdTerminalThemesUnapply = os
  .route({
    method: 'POST',
    path: '/companies/{companyId}/terminalThemes/unapply',
    tags: ['Terminal themes - company level'],
    summary: 'Unapply a terminal theme',
    description:
      'Resets the theme assignment for the company specified in the path. The terminals under this company will switch to the default Adyen theme. However, if a custom theme is applied at a lower level (merchant account, store, or individual terminal) those terminals continue to use their current theme.\n\nThe theme itself remains unchanged and is not deleted. \n\nIf no custom theme is currently applied to the company, this request returns a **200 OK** response without error. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions): \n- Management API - Terminal themes read and write',
  })
  .input(v.object({ companyId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompaniesCompanyIdTerminalThemesId = os
  .route({
    method: 'GET',
    path: '/companies/{companyId}/terminalThemes/{id}',
    tags: ['Terminal themes - company level'],
    summary: 'Get a terminal theme',
    description:
      'Returns the details of the terminal theme specified in the path. The response includes the metadata of the theme and the content delivery network (CDN) URLs for all assets that have been added to the theme. \nThe URL for the logo of the theme will lead to the Adyen logo if the theme is not associated with the permission to customize terminal logos. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions): \n- Management API - Terminal themes read and write',
  })
  .input(v.object({ companyId: v.string(), id: v.string() }))
  .output(ThemeWithAssetDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCompaniesCompanyIdTerminalThemesId = os
  .route({
    method: 'DELETE',
    path: '/companies/{companyId}/terminalThemes/{id}',
    tags: ['Terminal themes - company level'],
    summary: 'Delete a terminal theme',
    description:
      'Deletes the terminal theme identified in the path. If the theme is currently in use, you must first deactivate it using a call to the `/companies/{companyId}/terminalThemes/unapply` endpoint before you can delete the theme. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions): \n- Management API - Terminal themes read and write',
    successStatus: 204,
    successDescription: 'No Content - theme deleted',
  })
  .input(v.object({ companyId: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCompaniesCompanyIdTerminalThemesId = os
  .route({
    method: 'PATCH',
    path: '/companies/{companyId}/terminalThemes/{id}',
    tags: ['Terminal themes - company level'],
    summary: 'Update the metadata of a terminal theme',
    description:
      'Changes the metadata, consisting of the name and dark or light mode, of the terminal theme specified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions):\n- Management API - Terminal themes read and write',
  })
  .input(
    v.object({
      companyId: v.string(),
      id: v.string(),
      mode: v.optional(
        v.pipe(
          v.picklist(['dark', 'light']),
          v.description('The terminal display mode. Possible values: **dark**, **light**.'),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The name of the theme. Must be unique per account within the same company context.',
          ),
        ),
      ),
    }),
  )
  .output(UpdateThemeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCompaniesCompanyIdTerminalThemesIdApply = os
  .route({
    method: 'POST',
    path: '/companies/{companyId}/terminalThemes/{id}/apply',
    tags: ['Terminal themes - company level'],
    summary: 'Apply a terminal theme',
    description:
      'Applies the terminal theme specified by its ID to all Android terminals under this company, unless a different theme is applied at a lower level (merchant account, store, or individual terminal).\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions):\n- Management API - Terminal themes read and write',
  })
  .input(v.object({ companyId: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCompaniesCompanyIdTerminalThemesIdAssets = os
  .route({
    method: 'POST',
    path: '/companies/{companyId}/terminalThemes/{id}/assets',
    tags: ['Terminal themes - company level'],
    summary: 'Add an asset to a terminal theme',
    description:
      "Adds an image or video (an 'asset') to a terminal theme owned by the company specified in the path. This endpoint is [rate limited](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).\n\nAn asset is used for a specific screen type or screen element, and a specific Android terminal model. You must specify this using the query parameters `type` and `model`. The asset binary itself is uploaded as multipart/form-data with a single file part called `file`, which must declare one of the following supported Content-Type values:\n\n- **image/svg+xml**: only for the combination `type` **logo** with `model` **All**.\n- **video/mp4** or **video/quicktime**: for all `model` values except **All**.\n- **image/jpeg** (or **image/jpg**): for all `model` values except **All**.\n- **image/png**: for all `model` values except **All**.\n- **image/gif**: for all `model` values except **SFO1** and **M450**.\n\nThe maximum size of the asset depends on the terminal model: 100 MB for `model` **SFO1** and **M450**, or 10 MB for all other `model` values.\n\nIf the theme already has an asset for the same combination of `type` and `model`, the request fails and you need to upload the new asset using the `/companies/{companyId}/terminalThemes/{id}/assets/replace` endpoint.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions): \n- Management API - Terminal themes read and write",
    successStatus: 201,
  })
  .input(
    v.object({
      companyId: v.string(),
      id: v.string(),
      type: v.picklist([
        'logo',
        'homeScreen',
        'idleScreen',
        'afterPaymentScreen',
        'shopperEngagementScreen',
      ]),
      model: v.picklist([
        'All',
        'SFO1',
        'M450',
        'S1F2',
        'S1E2L',
        'S1F2L',
        'S1F4Pro',
        'S1E4Pro',
        'S1U2',
        'S1U2M4',
        'LDN1',
        'AMS1',
        'P630',
      ]),
    }),
  )
  .output(ThemeAssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCompaniesCompanyIdTerminalThemesIdAssets = os
  .route({
    method: 'DELETE',
    path: '/companies/{companyId}/terminalThemes/{id}/assets',
    tags: ['Terminal themes - company level'],
    summary: 'Delete an asset from a terminal theme',
    description:
      'Deletes a single asset from a terminal theme owned by the company specified in the path. To identify the asset you want to remove, you must use the query parameters `type` and `model`.\n\nWhen the `type` is **logo**, deleting the asset is blocked if the theme owner is not allowed to edit logos. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions): \n- Management API - Terminal themes read and write',
    successStatus: 204,
    successDescription: 'No Content - asset deleted',
  })
  .input(
    v.object({
      companyId: v.string(),
      id: v.string(),
      type: v.picklist([
        'logo',
        'homeScreen',
        'idleScreen',
        'afterPaymentScreen',
        'shopperEngagementScreen',
      ]),
      model: v.picklist([
        'All',
        'SFO1',
        'M450',
        'S1F2',
        'S1E2L',
        'S1F2L',
        'S1F4Pro',
        'S1E4Pro',
        'S1U2',
        'S1U2M4',
        'LDN1',
        'AMS1',
        'P630',
      ]),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCompaniesCompanyIdTerminalThemesIdAssetsReplace = os
  .route({
    method: 'POST',
    path: '/companies/{companyId}/terminalThemes/{id}/assets/replace',
    tags: ['Terminal themes - company level'],
    summary: 'Replace a theme asset',
    description:
      "Replaces an existing image or video (an 'asset') of a terminal theme owned by the company specified in the path. This endpoint is [rate limited](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).\\n\\n\"\nAn asset is used for a specific screen type or screen element, and a specific Android \nterminal model. You must specify this using the query parameters `type` and `model`. \nThe asset binary itself is uploaded as multipart/form-data with a single file part \ncalled `file`, which must declare one of the following supported Content-Type values:\n\n- **image/svg+xml**: only for the combination `type` **logo** with `model` **All**.\n- **video/mp4** or **video/quicktime**: for all `model` values except **All**.\n- **image/jpeg** (or **image/jpg**): for all `model` values except **All**.\n- **image/png**: for all `model` values except **All**.\n- **image/gif**: for all `model` values except **SFO1** and **M450**.\nThe maximum size of the asset depends on the terminal model: 100 MB for `model` **SFO1** \nand **M450**, or 10 MB for all other `model` values.\n\nYou can upload an asset using this endpoint if the theme already has an asset with the specified combination of `type` and `model`. If that is not the case, the request fails and you need to use the endpoint `/companies/{companyId}/terminalThemes/{id}/assets` instead.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions): \n- Management API - Terminal themes read and write",
  })
  .input(
    v.object({
      companyId: v.string(),
      id: v.string(),
      type: v.picklist([
        'logo',
        'homeScreen',
        'idleScreen',
        'afterPaymentScreen',
        'shopperEngagementScreen',
      ]),
      model: v.picklist([
        'All',
        'SFO1',
        'M450',
        'S1F2',
        'S1E2L',
        'S1F2L',
        'S1F4Pro',
        'S1E4Pro',
        'S1U2',
        'S1U2M4',
        'LDN1',
        'AMS1',
        'P630',
      ]),
    }),
  )
  .output(ThemeAssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AccelInfoSchema,
  AccelUpdateInfoSchema,
  AdditionalCommissionSchema,
  AdditionalSettingsSchema,
  AddressSchema,
  AffirmInfoSchema,
  AffirmUpdateInfoSchema,
  AfterpayTouchInfoSchema,
  AlipayPlusInfoSchema,
  AllowedOriginSchema,
  AllowedOriginsResponseSchema,
  AmexInfoSchema,
  AncvInfoSchema,
  AndroidAppSchema,
  AndroidAppsResponseSchema,
  AndroidCertificatesResponseSchema,
  ApiCredentialSchema,
  ApplePayInfoSchema,
  ApplePayResponseInfoSchema,
  BcmcInfoSchema,
  BcmcUpdateInfoSchema,
  BillingEntitiesResponseSchema,
  BoncardInfoSchema,
  BoncardUpdateInfoSchema,
  CampaignStatusTransitionSchema,
  CardholderReceiptSchema,
  CarnetInfoSchema,
  CartesBancairesInfoSchema,
  CartesBancairesUpdateInfoSchema,
  CashAppUpdateInfoSchema,
  CertificateSearchResponseSchema,
  ClearpayInfoSchema,
  ClientCertificateWithChainSchema,
  CommissionSchema,
  CompanyApiCredentialSchema,
  CompanySchema,
  CompanyUserSchema,
  ConnectivitySchema,
  ContactSchema,
  CreateAllowedOriginRequestSchema,
  CreateApiCredentialResponseSchema,
  CreateCompanyApiCredentialResponseSchema,
  CreateCompanyUserResponseSchema,
  CreateMerchantRequestSchema,
  CreateMerchantResponseSchema,
  CreateThemeResponseSchema,
  CreateUserResponseSchema,
  CustomNotificationSchema,
  DccSchema,
  DinersInfoSchema,
  DonationCampaignSchema,
  EbtInfoSchema,
  EbtUpdateInfoSchema,
  ExternalTerminalActionSchema,
  GenerateApiKeyResponseSchema,
  GenerateClientKeyResponseSchema,
  GenerateHmacKeyResponseSchema,
  GenericPmWithTdiInfoSchema,
  GenericPmWithTdiUpdateInfoSchema,
  GivexInfoSchema,
  GooglePayInfoSchema,
  GratuitySchema,
  HardwareSchema,
  HomeScreenSettingsSchema,
  InPersonDonationSettingsSchema,
  InPersonDonationSettingsUpdateSchema,
  JCBInfoSchema,
  KioskModeSettingsSchema,
  KlarnaInfoSchema,
  LinksSchema,
  ListCompanyApiCredentialsResponseSchema,
  ListCompanyResponseSchema,
  ListCompanyUsersResponseSchema,
  ListDonationCampaignsResponseSchema,
  ListExternalTerminalActionsResponseSchema,
  ListMerchantApiCredentialsResponseSchema,
  ListMerchantResponseSchema,
  ListMerchantUsersResponseSchema,
  ListNonprofitsResponseSchema,
  ListStoresResponseSchema,
  ListTerminalsResponseSchema,
  ListThemesResponseSchema,
  ListWebhooksResponseSchema,
  LocalizationSchema,
  LocalizedInformationSchema,
  LogoSchema,
  MeApiCredentialSchema,
  MealVoucherFRInfoSchema,
  MerchantSchema,
  MotoSchema,
  Name2Schema,
  NameSchema,
  NexoSchema,
  NyceInfoSchema,
  NyceUpdateInfoSchema,
  OfflineProcessingSchema,
  OnlineDonationSettingsSchema,
  OnlineDonationSettingsUpdateSchema,
  OpiSchema,
  OrderItemSchema,
  PasscodesSchema,
  PayAtTableSchema,
  PayByBankPlaidInfoSchema,
  PayByBankPlaidUpdateInfoSchema,
  PayMeInfoSchema,
  PayPalInfoSchema,
  PayToInfoSchema,
  PaymentMethodResponseSchema,
  PaymentMethodSchema,
  PaymentSchema,
  PayoutSettingsResponseSchema,
  PayoutSettingsSchema,
  PixInfoSchema,
  PulseInfoSchema,
  PulseUpdateInfoSchema,
  ReceiptOptionsSchema,
  ReceiptPrintingSchema,
  RefundsSchema,
  ReprocessAndroidAppResponseSchema,
  RequestActivationResponseSchema,
  ScheduleTerminalActionsRequestSchema,
  ScheduleTerminalActionsResponseSchema,
  SepaDirectDebitInfoSchema,
  SepaDirectDebitUpdateInfoSchema,
  ShippingLocationSchema,
  ShippingLocationsResponseSchema,
  SignatureSchema,
  SodexoInfoSchema,
  SofortInfoSchema,
  SplitConfigurationListSchema,
  SplitConfigurationLogicSchema,
  SplitConfigurationRuleSchema,
  SplitConfigurationSchema,
  SplitDccSchema,
  StandaloneSchema,
  StarInfoSchema,
  StarUpdateInfoSchema,
  StoreAndForwardSchema,
  StoreCreationWithMerchantCodeRequestSchema,
  StoreLocationSchema,
  StoreSchema,
  StoreSplitConfigurationSchema,
  SubMerchantDataSchema,
  SurchargeSchema,
  SvsInfoSchema,
  SwishInfoSchema,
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
  TicketInfoSchema,
  TimeoutsSchema,
  TwintInfoSchema,
  UpdatableAddressSchema,
  UpdateThemeResponseSchema,
  UploadAndroidAppResponseSchema,
  UploadAndroidCertificateResponseSchema,
  UserSchema,
  ValuelinkInfoSchema,
  VippsInfoSchema,
  WeChatPayInfoSchema,
  WeChatPayPosInfoSchema,
  WebhookSchema,
  WifiProfilesSchema,
} from './components'

export const contract = {
  getCompanies: oc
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
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(ListCompanyResponseSchema),
  getCompaniesCompanyId: oc
    .route({
      method: 'GET',
      path: '/companies/{companyId}',
      tags: ['Account - company level'],
      summary: 'Get a company account',
      description:
        'Returns the company account specified in the path. Your API credential must have access to the company account. \n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Account read',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ companyId: z.string() }))
    .output(CompanySchema),
  getCompaniesCompanyIdAndroidApps: oc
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
      z.object({
        companyId: z.string(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        packageName: z.string().exactOptional(),
        versionCode: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(AndroidAppsResponseSchema),
  postCompaniesCompanyIdAndroidApps: oc
    .route({
      method: 'POST',
      path: '/companies/{companyId}/androidApps',
      tags: ['Android files - company level'],
      summary: 'Upload Android App',
      description:
        'Uploads an Android APK file to Adyen.\nThe maximum APK file size is 200 MB.\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Android files read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).\n>By choosing to upload, install, or run any third-party applications on an Adyen payment terminal, you accept full responsibility and liability for any consequences of uploading, installing, or running any such applications.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ companyId: z.string() }))
    .output(UploadAndroidAppResponseSchema),
  getCompaniesCompanyIdAndroidAppsId: oc
    .route({
      method: 'GET',
      path: '/companies/{companyId}/androidApps/{id}',
      tags: ['Android files - company level'],
      summary: 'Get Android app',
      description:
        'Returns the details of the Android app identified in the path. \nThese apps have been uploaded to Adyen and can be installed or uninstalled on Android payment terminals through [terminal actions](https://docs.adyen.com/point-of-sale/automating-terminal-management/terminal-actions-api).\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Android files read\n* Management API—Android files read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ companyId: z.string(), id: z.string() }))
    .output(AndroidAppSchema),
  patchCompaniesCompanyIdAndroidAppsId: oc
    .route({
      method: 'PATCH',
      path: '/companies/{companyId}/androidApps/{id}',
      tags: ['Android files - company level'],
      summary: 'Reprocess Android App',
      description:
        'Reuploads the Android app identified in the path. \nTo make this request, your API credential must have this [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Android files read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).\n>By choosing to upload, install, or run any third-party applications on an Adyen payment terminal, you accept full responsibility and liability for any consequences of uploading, installing, or running any such applications.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ companyId: z.string(), id: z.string() }))
    .output(ReprocessAndroidAppResponseSchema),
  getCompaniesCompanyIdAndroidCertificates: oc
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
      z.object({
        companyId: z.string(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        certificateName: z.string().exactOptional(),
      }),
    )
    .output(AndroidCertificatesResponseSchema),
  postCompaniesCompanyIdAndroidCertificates: oc
    .route({
      method: 'POST',
      path: '/companies/{companyId}/androidCertificates',
      tags: ['Android files - company level'],
      summary: 'Upload Android certificate',
      description:
        'Uploads an Android certificate file to Adyen.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions):\n* Management API—Android files read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ companyId: z.string() }))
    .output(UploadAndroidCertificateResponseSchema),
  getCompaniesCompanyIdApiCredentials: oc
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
      z.object({
        companyId: z.string(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(ListCompanyApiCredentialsResponseSchema),
  postCompaniesCompanyIdApiCredentials: oc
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
      z.object({
        companyId: z.string(),
        allowedOrigins: z
          .array(z.string())
          .meta({
            description:
              'List of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the new API credential.',
          })
          .exactOptional(),
        associatedMerchantAccounts: z
          .array(z.string())
          .meta({ description: 'List of merchant accounts that the API credential has access to.' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Description of the API credential.' })
          .exactOptional(),
        roles: z
          .array(z.string())
          .meta({
            description:
              "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
          })
          .exactOptional(),
      }),
    )
    .output(CreateCompanyApiCredentialResponseSchema),
  getCompaniesCompanyIdApiCredentialsApiCredentialId: oc
    .route({
      method: 'GET',
      path: '/companies/{companyId}/apiCredentials/{apiCredentialId}',
      tags: ['API credentials - company level'],
      summary: 'Get an API credential',
      description:
        'Returns the [API credential](https://docs.adyen.com/development-resources/api-credentials) identified in the path.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ companyId: z.string(), apiCredentialId: z.string() }))
    .output(CompanyApiCredentialSchema),
  patchCompaniesCompanyIdApiCredentialsApiCredentialId: oc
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
      z.object({
        companyId: z.string(),
        apiCredentialId: z.string(),
        active: z
          .boolean()
          .meta({ description: 'Indicates if the API credential is enabled.' })
          .exactOptional(),
        allowedOrigins: z
          .array(z.string())
          .meta({
            description:
              'The new list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the API credential.',
          })
          .exactOptional(),
        associatedMerchantAccounts: z
          .array(z.string())
          .meta({ description: 'List of merchant accounts that the API credential has access to.' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Description of the API credential.' })
          .exactOptional(),
        roles: z
          .array(z.string())
          .meta({
            description:
              "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
          })
          .exactOptional(),
        subjectDN: z
          .string()
          .meta({ description: 'The subject DN of the certificate issued by Adyen.' })
          .exactOptional(),
      }),
    )
    .output(CompanyApiCredentialSchema),
  getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOrigins: oc
    .route({
      method: 'GET',
      path: '/companies/{companyId}/apiCredentials/{apiCredentialId}/allowedOrigins',
      tags: ['Allowed origins - company level'],
      summary: 'Get a list of allowed origins',
      description:
        'Returns the list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the API credential identified in the path.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ companyId: z.string(), apiCredentialId: z.string() }))
    .output(AllowedOriginsResponseSchema),
  postCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOrigins: oc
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
      z.object({
        companyId: z.string(),
        apiCredentialId: z.string(),
        _links: LinksSchema.exactOptional(),
        domain: z
          .string()
          .meta({ description: 'Domain of the allowed origin.', examples: ['https://adyen.com'] }),
        id: z
          .string()
          .meta({ description: 'Unique identifier of the allowed origin.' })
          .exactOptional(),
      }),
    )
    .output(AllowedOriginSchema),
  getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginId: oc
    .route({
      method: 'GET',
      path: '/companies/{companyId}/apiCredentials/{apiCredentialId}/allowedOrigins/{originId}',
      tags: ['Allowed origins - company level'],
      summary: 'Get an allowed origin',
      description:
        'Returns the [allowed origin](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) identified in the path.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ companyId: z.string(), apiCredentialId: z.string(), originId: z.string() }))
    .output(AllowedOriginSchema),
  deleteCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginId: oc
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
    .input(z.object({ companyId: z.string(), apiCredentialId: z.string(), originId: z.string() })),
  postCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateApiKey: oc
    .route({
      method: 'POST',
      path: '/companies/{companyId}/apiCredentials/{apiCredentialId}/generateApiKey',
      tags: ['API key - company level'],
      summary: 'Generate new API key',
      description:
        'Returns a new API key for the API credential. You can use the new API key a few minutes after generating it. The old API key stops working 24 hours after generating a new one.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ companyId: z.string(), apiCredentialId: z.string() }))
    .output(GenerateApiKeyResponseSchema),
  postCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateClientKey: oc
    .route({
      method: 'POST',
      path: '/companies/{companyId}/apiCredentials/{apiCredentialId}/generateClientKey',
      tags: ['Client key - company level'],
      summary: 'Generate new client key',
      description:
        'Returns a new [client key](https://docs.adyen.com/development-resources/client-side-authentication#how-it-works) for the API credential identified in the path. You can use the new client key a few minutes after generating it. The old client key stops working 24 hours after generating a new one.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ companyId: z.string(), apiCredentialId: z.string() }))
    .output(GenerateClientKeyResponseSchema),
  getCompaniesCompanyIdBillingEntities: oc
    .route({
      method: 'GET',
      path: '/companies/{companyId}/billingEntities',
      tags: ['Terminal orders - company level'],
      summary: 'Get a list of billing entities',
      description:
        'Returns the billing entities of the company identified in the path and all merchant accounts belonging to the company.\nA billing entity is a legal entity where we charge orders to. An order for terminal products must contain the ID of a billing entity.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ companyId: z.string(), name: z.string().exactOptional() }))
    .output(BillingEntitiesResponseSchema),
  getCompaniesCompanyIdMerchants: oc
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
      z.object({
        companyId: z.string(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(ListMerchantResponseSchema),
  getCompaniesCompanyIdShippingLocations: oc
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
      z.object({
        companyId: z.string(),
        name: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(ShippingLocationsResponseSchema),
  postCompaniesCompanyIdShippingLocations: oc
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
      z.object({
        companyId: z.string(),
        address: AddressSchema.exactOptional(),
        contact: ContactSchema.exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'The unique identifier of the shipping location, for use as `shippingLocationId` when creating an order.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The unique name of the shipping location.' })
          .exactOptional(),
      }),
    )
    .output(ShippingLocationSchema),
  getCompaniesCompanyIdTerminalActions: oc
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
      z.object({
        companyId: z.string(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        status: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(ListExternalTerminalActionsResponseSchema),
  getCompaniesCompanyIdTerminalActionsActionId: oc
    .route({
      method: 'GET',
      path: '/companies/{companyId}/terminalActions/{actionId}',
      tags: ['Terminal actions - company level'],
      summary: 'Get terminal action',
      description:
        'Returns the details of the [terminal action](https://docs.adyen.com/point-of-sale/automating-terminal-management/terminal-actions-api) identified in the path.\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal actions read\n* Management API—Terminal actions read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ companyId: z.string(), actionId: z.string() }))
    .output(ExternalTerminalActionSchema),
  getCompaniesCompanyIdTerminalLogos: oc
    .route({
      method: 'GET',
      path: '/companies/{companyId}/terminalLogos',
      tags: ['Terminal settings - company level'],
      summary: 'Get the terminal logo',
      description:
        'Returns the logo that is configured for a specific payment terminal model at the company identified in the path. \n\nThe logo is returned as a Base64-encoded string. You need to Base64-decode the string to get the actual image file. \nThis logo applies to all terminals of the specified model under the company, unless a different logo is configured at a lower level (merchant account, store, or individual terminal).\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read\n* Management API—Terminal settings read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ companyId: z.string(), model: z.string() }))
    .output(LogoSchema),
  patchCompaniesCompanyIdTerminalLogos: oc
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
      z.object({
        companyId: z.string(),
        model: z.string(),
        data: z
          .string()
          .max(350000)
          .meta({
            description:
              'The image file, converted to a Base64-encoded string, of the logo to be shown on the terminal.',
          })
          .exactOptional(),
      }),
    )
    .output(LogoSchema),
  getCompaniesCompanyIdTerminalModels: oc
    .route({
      method: 'GET',
      path: '/companies/{companyId}/terminalModels',
      tags: ['Terminal orders - company level'],
      summary: 'Get a list of terminal models',
      description:
        'Returns a list of payment terminal models that the company identified in the path has access to.\nThe response includes the terminal model ID, which can be used as a query parameter when getting a list of terminals or a list of products for ordering.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ companyId: z.string() }))
    .output(TerminalModelsResponseSchema),
  getCompaniesCompanyIdTerminalOrders: oc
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
      z.object({
        companyId: z.string(),
        customerOrderReference: z.string().exactOptional(),
        status: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(TerminalOrdersResponseSchema),
  postCompaniesCompanyIdTerminalOrders: oc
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
      z.object({
        companyId: z.string(),
        billingEntityId: z
          .string()
          .meta({
            description:
              'The identification of the billing entity to use for the order. \n\n > When ordering products in Brazil, you do not need to include the `billingEntityId` in the request.',
          })
          .exactOptional(),
        customerOrderReference: z
          .string()
          .meta({ description: 'The merchant-defined purchase order reference.' })
          .exactOptional(),
        items: z
          .array(OrderItemSchema)
          .meta({ description: 'The products included in the order.' })
          .exactOptional(),
        orderType: z.string().meta({ description: 'Type of order' }).exactOptional(),
        shippingLocationId: z
          .string()
          .meta({
            description: 'The identification of the shipping location to use for the order.',
          })
          .exactOptional(),
        taxId: z
          .string()
          .meta({ description: 'The tax number of the billing entity.' })
          .exactOptional(),
      }),
    )
    .output(TerminalOrderSchema),
  getCompaniesCompanyIdTerminalOrdersOrderId: oc
    .route({
      method: 'GET',
      path: '/companies/{companyId}/terminalOrders/{orderId}',
      tags: ['Terminal orders - company level'],
      summary: 'Get an order',
      description:
        'Returns the details of the terminal products order identified in the path.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ companyId: z.string(), orderId: z.string() }))
    .output(TerminalOrderSchema),
  patchCompaniesCompanyIdTerminalOrdersOrderId: oc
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
      z.object({
        companyId: z.string(),
        orderId: z.string(),
        billingEntityId: z
          .string()
          .meta({
            description:
              'The identification of the billing entity to use for the order. \n\n > When ordering products in Brazil, you do not need to include the `billingEntityId` in the request.',
          })
          .exactOptional(),
        customerOrderReference: z
          .string()
          .meta({ description: 'The merchant-defined purchase order reference.' })
          .exactOptional(),
        items: z
          .array(OrderItemSchema)
          .meta({ description: 'The products included in the order.' })
          .exactOptional(),
        orderType: z.string().meta({ description: 'Type of order' }).exactOptional(),
        shippingLocationId: z
          .string()
          .meta({
            description: 'The identification of the shipping location to use for the order.',
          })
          .exactOptional(),
        taxId: z
          .string()
          .meta({ description: 'The tax number of the billing entity.' })
          .exactOptional(),
      }),
    )
    .output(TerminalOrderSchema),
  postCompaniesCompanyIdTerminalOrdersOrderIdCancel: oc
    .route({
      method: 'POST',
      path: '/companies/{companyId}/terminalOrders/{orderId}/cancel',
      tags: ['Terminal orders - company level'],
      summary: 'Cancel an order',
      description:
        'Cancels the terminal products order identified in the path.\nCancelling is only possible while the order has the status **Placed**.\nTo cancel an order, make a POST call without a request body. The response returns the full order details, but with the status changed to **Cancelled**.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ companyId: z.string(), orderId: z.string() }))
    .output(TerminalOrderSchema),
  getCompaniesCompanyIdTerminalProducts: oc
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
      z.object({
        companyId: z.string(),
        country: z.string(),
        terminalModelId: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(TerminalProductsResponseSchema),
  getCompaniesCompanyIdTerminalSettings: oc
    .route({
      method: 'GET',
      path: '/companies/{companyId}/terminalSettings',
      tags: ['Terminal settings - company level'],
      summary: 'Get terminal settings',
      description:
        'Returns the payment terminal settings that are configured for the company identified in the path. These settings apply to all terminals under the company, unless different values are configured at a lower level (merchant account, store, or individual terminal).\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read\n* Management API—Terminal settings read and write\n\nFor [sensitive terminal settings](https://docs.adyen.com/point-of-sale/automating-terminal-management/configure-terminals-api#sensitive-terminal-settings), your API credential must have the following role:\n* Management API—Terminal settings Advanced read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ companyId: z.string() }))
    .output(TerminalSettingsSchema),
  patchCompaniesCompanyIdTerminalSettings: oc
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
      z.object({
        companyId: z.string(),
        cardholderReceipt: CardholderReceiptSchema.exactOptional(),
        connectivity: ConnectivitySchema.exactOptional(),
        dcc: DccSchema.exactOptional(),
        gratuities: z
          .array(GratuitySchema)
          .nullable()
          .meta({
            description:
              'Settings for tipping with or without predefined options to choose from. The maximum number of predefined options is four, or three plus the option to enter a custom tip.',
          })
          .exactOptional(),
        hardware: HardwareSchema.exactOptional(),
        homeScreen: HomeScreenSettingsSchema.exactOptional(),
        kioskMode: KioskModeSettingsSchema.exactOptional(),
        localization: LocalizationSchema.exactOptional(),
        moto: MotoSchema.exactOptional(),
        nexo: NexoSchema.exactOptional(),
        offlineProcessing: OfflineProcessingSchema.exactOptional(),
        opi: OpiSchema.exactOptional(),
        passcodes: PasscodesSchema.exactOptional(),
        payAtTable: PayAtTableSchema.exactOptional(),
        payment: PaymentSchema.exactOptional(),
        receiptOptions: ReceiptOptionsSchema.exactOptional(),
        receiptPrinting: ReceiptPrintingSchema.exactOptional(),
        refunds: RefundsSchema.exactOptional(),
        showCalculatedPercentageTippingAmount: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Show the tipping amount calculated from the percentage next to each tipping percentage option on the terminal screen, for example `10 % | 10 EUR` for a 100 EUR payment.',
          })
          .exactOptional(),
        signature: SignatureSchema.exactOptional(),
        skipTipConfirmationOnTerminal: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Skip the tip confirmation step of the Adyen payment app on the terminal. Set to **true** only if your own app that handles tipping is installed on the same terminal. If your app is not installed on the terminal, set to **false**.',
          })
          .exactOptional(),
        standalone: StandaloneSchema.exactOptional(),
        storeAndForward: StoreAndForwardSchema.exactOptional(),
        surcharge: SurchargeSchema.exactOptional(),
        tapToPay: TapToPaySchema.exactOptional(),
        terminalInstructions: TerminalInstructionsSchema.exactOptional(),
        timeouts: TimeoutsSchema.exactOptional(),
        wifiProfiles: WifiProfilesSchema.exactOptional(),
      }),
    )
    .output(TerminalSettingsSchema),
  getCompaniesCompanyIdUsers: oc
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
      z.object({
        companyId: z.string(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        username: z.string().exactOptional(),
      }),
    )
    .output(ListCompanyUsersResponseSchema),
  postCompaniesCompanyIdUsers: oc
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
      z.object({
        companyId: z.string(),
        accountGroups: z
          .array(z.string())
          .meta({
            description:
              'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
          })
          .exactOptional(),
        associatedMerchantAccounts: z
          .array(z.string())
          .meta({
            description:
              'The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) associated with this user.',
          })
          .exactOptional(),
        email: z.string().meta({ description: 'The email address of the user.' }),
        loginMethod: z
          .string()
          .meta({
            description:
              'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
          })
          .exactOptional(),
        name: NameSchema,
        roles: z
          .array(z.string())
          .meta({
            description:
              'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
          })
          .exactOptional(),
        timeZoneCode: z
          .string()
          .meta({
            description:
              'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
          })
          .exactOptional(),
        username: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              "The user's email address that will be their username. Must be the same as the one in the `email` field.",
          }),
      }),
    )
    .output(CreateCompanyUserResponseSchema),
  getCompaniesCompanyIdUsersUserId: oc
    .route({
      method: 'GET',
      path: '/companies/{companyId}/users/{userId}',
      tags: ['Users - company level'],
      summary: 'Get user details',
      description:
        'Returns user details for the `userId` and the `companyId` identified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Users read and write\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ companyId: z.string(), userId: z.string() }))
    .output(CompanyUserSchema),
  patchCompaniesCompanyIdUsersUserId: oc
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
      z.object({
        companyId: z.string(),
        userId: z.string(),
        accountGroups: z
          .array(z.string())
          .meta({
            description:
              'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
          })
          .exactOptional(),
        active: z
          .boolean()
          .meta({ description: 'Indicates whether this user is active.' })
          .exactOptional(),
        associatedMerchantAccounts: z
          .array(z.string())
          .meta({
            description:
              'The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) to associate the user with.',
          })
          .exactOptional(),
        email: z.string().meta({ description: 'The email address of the user.' }).exactOptional(),
        loginMethod: z
          .string()
          .meta({
            description:
              'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
          })
          .exactOptional(),
        name: Name2Schema.exactOptional(),
        roles: z
          .array(z.string())
          .meta({
            description:
              'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
          })
          .exactOptional(),
        timeZoneCode: z
          .string()
          .meta({
            description:
              'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
          })
          .exactOptional(),
      }),
    )
    .output(CompanyUserSchema),
  getCompaniesCompanyIdWebhooks: oc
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
      z.object({
        companyId: z.string(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(ListWebhooksResponseSchema),
  postCompaniesCompanyIdWebhooks: oc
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
      z.object({
        companyId: z.string(),
        acceptsExpiredCertificate: z
          .boolean()
          .meta({
            description:
              'Indicates if expired SSL certificates are accepted. Default value: **false**.',
          })
          .exactOptional(),
        acceptsSelfSignedCertificate: z
          .boolean()
          .meta({
            description:
              'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
          })
          .exactOptional(),
        acceptsUntrustedRootCertificate: z
          .boolean()
          .meta({
            description:
              'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
          })
          .exactOptional(),
        active: z
          .boolean()
          .meta({
            description:
              'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
          }),
        additionalSettings: AdditionalSettingsSchema.exactOptional(),
        communicationFormat: z
          .enum(['http', 'json', 'soap'])
          .meta({
            description:
              'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
            examples: ['soap'],
          }),
        description: z
          .string()
          .meta({ description: 'Your description for this webhook configuration.' })
          .exactOptional(),
        encryptionProtocol: z
          .enum(['HTTP', 'TLSv1.2', 'TLSv1.3'])
          .meta({
            description:
              'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
            examples: ['TLSv1.2'],
          })
          .exactOptional(),
        filterMerchantAccountType: z
          .enum(['allAccounts', 'excludeAccounts', 'includeAccounts'])
          .meta({
            description:
              'Shows how merchant accounts are filtered when configuring the webhook. \n\nPossible values:\n*  **allAccounts** : Includes all merchant accounts, and does not require specifying `filterMerchantAccounts`.\n*  **includeAccounts** : The webhook is configured for the merchant accounts listed in `filterMerchantAccounts`.\n*  **excludeAccounts** : The webhook is not configured for the merchant accounts listed in `filterMerchantAccounts`.\n\n',
          }),
        filterMerchantAccounts: z
          .array(z.string())
          .meta({
            description:
              'A list of merchant account names that are included or excluded from receiving the webhook. Inclusion or exclusion is based on the value defined for `filterMerchantAccountType`.\n\nRequired if `filterMerchantAccountType` is either:\n* **includeAccounts**\n* **excludeAccounts**\n\nNot needed for `filterMerchantAccountType`: **allAccounts**.',
          }),
        networkType: z
          .enum(['local', 'public'])
          .meta({
            description:
              'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
          })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: 'Password to access the webhook URL.' })
          .exactOptional(),
        populateSoapActionHeader: z
          .boolean()
          .meta({
            description:
              'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'The type of webhook that is being created. Possible values are:\n\n- **standard**\n- **account-settings-notification**\n- **banktransfer-notification**\n- **boletobancario-notification**\n- **directdebit-notification**\n- **ach-notification-of-change-notification**\n- **direct-debit-notice-of-change-notification**\n- **pending-notification**\n- **ideal-notification**\n- **ideal-pending-notification**\n- **report-notification**\n- **rreq-notification**\n- **terminal-settings**\n- **terminal-boarding**\n\nFind out more about [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes) and [other types of webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#other-webhooks).',
          }),
        url: z
          .string()
          .meta({
            description:
              'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
            examples: ['http://www.adyen.com'],
          }),
        username: z
          .string()
          .max(255)
          .meta({ description: 'Username to access the webhook URL.' })
          .exactOptional(),
      }),
    )
    .output(WebhookSchema),
  getCompaniesCompanyIdWebhooksWebhookId: oc
    .route({
      method: 'GET',
      path: '/companies/{companyId}/webhooks/{webhookId}',
      tags: ['Webhooks - company level'],
      summary: 'Get a webhook',
      description:
        'Returns the configuration for the webhook identified in the path.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Webhooks read\n* Management API—Webhooks read and write',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ companyId: z.string(), webhookId: z.string() }))
    .output(WebhookSchema),
  deleteCompaniesCompanyIdWebhooksWebhookId: oc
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
    .input(z.object({ companyId: z.string(), webhookId: z.string() })),
  patchCompaniesCompanyIdWebhooksWebhookId: oc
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
      z.object({
        companyId: z.string(),
        webhookId: z.string(),
        acceptsExpiredCertificate: z
          .boolean()
          .meta({
            description:
              'Indicates if expired SSL certificates are accepted. Default value: **false**.',
          })
          .exactOptional(),
        acceptsSelfSignedCertificate: z
          .boolean()
          .meta({
            description:
              'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
          })
          .exactOptional(),
        acceptsUntrustedRootCertificate: z
          .boolean()
          .meta({
            description:
              'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
          })
          .exactOptional(),
        active: z
          .boolean()
          .meta({
            description:
              'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
          })
          .exactOptional(),
        additionalSettings: AdditionalSettingsSchema.exactOptional(),
        communicationFormat: z
          .enum(['http', 'json', 'soap'])
          .meta({
            description:
              'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
            examples: ['soap'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Your description for this webhook configuration.' })
          .exactOptional(),
        encryptionProtocol: z
          .enum(['HTTP', 'TLSv1.2', 'TLSv1.3'])
          .meta({
            description:
              'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
            examples: ['TLSv1.2'],
          })
          .exactOptional(),
        filterMerchantAccountType: z
          .enum(['allAccounts', 'excludeAccounts', 'includeAccounts'])
          .meta({
            description:
              'Shows how merchant accounts are filtered when configuring the webhook. Possible values:\n* **includeAccounts**: The webhook is configured for the merchant accounts listed in `filterMerchantAccounts`.\n* **excludeAccounts**: The webhook is not configured for the merchant accounts listed in `filterMerchantAccounts`.\n* **allAccounts**: Includes all merchant accounts, and does not require specifying `filterMerchantAccounts`.',
          })
          .exactOptional(),
        filterMerchantAccounts: z
          .array(z.string())
          .meta({
            description:
              'A list of merchant account names that are included or excluded from receiving the webhook. Inclusion or exclusion is based on the value defined for `filterMerchantAccountType`.\n\nRequired if `filterMerchantAccountType` is either:\n* **includeAccounts**\n* **excludeAccounts**\n\nNot needed for `filterMerchantAccountType`: **allAccounts**.',
          })
          .exactOptional(),
        networkType: z
          .enum(['local', 'public'])
          .meta({
            description:
              'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
          })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: 'Password to access the webhook URL.' })
          .exactOptional(),
        populateSoapActionHeader: z
          .boolean()
          .meta({
            description:
              'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
            examples: ['http://www.adyen.com'],
          })
          .exactOptional(),
        username: z
          .string()
          .max(255)
          .meta({ description: 'Username to access the webhook URL.' })
          .exactOptional(),
      }),
    )
    .output(WebhookSchema),
  postCompaniesCompanyIdWebhooksWebhookIdGenerateHmac: oc
    .route({
      method: 'POST',
      path: '/companies/{companyId}/webhooks/{webhookId}/generateHmac',
      tags: ['Webhooks - company level'],
      summary: 'Generate an HMAC key',
      description:
        'Returns an [HMAC key](https://en.wikipedia.org/wiki/HMAC) for the webhook identified in the path. This key allows you to check the integrity and the origin of the notifications you receive.By creating an HMAC key, you start receiving [HMAC-signed notifications](https://docs.adyen.com/development-resources/webhooks/verify-hmac-signatures#enable-hmac-signatures) from Adyen. Find out more about how to [verify HMAC signatures](https://docs.adyen.com/development-resources/webhooks/verify-hmac-signatures).\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Webhooks read and write',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ companyId: z.string(), webhookId: z.string() }))
    .output(GenerateHmacKeyResponseSchema),
  postCompaniesCompanyIdWebhooksWebhookIdTest: oc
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
      z.object({
        companyId: z.string(),
        webhookId: z.string(),
        merchantIds: z
          .array(z.string())
          .meta({
            description:
              'List of `merchantId` values for which test webhooks will be sent. The list can have a maximum of 20 `merchantId` values.\n\nIf not specified, we send sample notifications to all the merchant accounts that the webhook is configured for. If this is more than 20 merchant accounts, use this list to specify a subset of the merchant accounts for which to send test notifications.',
          })
          .exactOptional(),
        notification: CustomNotificationSchema.exactOptional(),
        types: z
          .array(z.string())
          .meta({
            description:
              'List of event codes for which to send test notifications. Only the webhook types below are supported. \n\nPossible values if webhook `type`: **standard**:\n\n* **AUTHORISATION**\n* **CHARGEBACK_REVERSED**\n* **ORDER_CLOSED**\n* **ORDER_OPENED**\n* **PAIDOUT_REVERSED**\n* **PAYOUT_THIRDPARTY**\n* **REFUNDED_REVERSED**\n* **REFUND_WITH_DATA**\n* **REPORT_AVAILABLE**\n* **CUSTOM** - set your custom notification fields in the [`notification`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookId}/test__reqParam_notification) object.\n\nPossible values if webhook `type`: **banktransfer-notification**:\n\n* **PENDING**\n\nPossible values if webhook `type`: **report-notification**:\n\n* **REPORT_AVAILABLE**\n\nPossible values if webhook `type`: **ideal-notification**:\n\n* **AUTHORISATION**\n\nPossible values if webhook `type`: **pending-notification**:\n\n* **PENDING**\n',
          })
          .exactOptional(),
      }),
    )
    .output(TestWebhookResponseSchema),
  getMe: oc
    .route({
      method: 'GET',
      path: '/me',
      tags: ['My API credential'],
      summary: 'Get API credential details',
      description:
        'Returns your [API credential](https://docs.adyen.com/development-resources/api-credentials) details based on the API Key you used in the request.\n\nYou can make this request with any of the Management API roles.',
      successDescription: 'OK - the request has succeeded.',
    })
    .output(MeApiCredentialSchema),
  getMeAllowedOrigins: oc
    .route({
      method: 'GET',
      path: '/me/allowedOrigins',
      tags: ['My API credential'],
      summary: 'Get allowed origins',
      description:
        'Returns the list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) of your [API credential](https://docs.adyen.com/development-resources/api-credentials) based on the API key you used in the request.\n\nYou can make this request with any of the Management API roles.',
      successDescription: 'OK - the request has succeeded.',
    })
    .output(AllowedOriginsResponseSchema),
  postMeAllowedOrigins: oc
    .route({
      method: 'POST',
      path: '/me/allowedOrigins',
      tags: ['My API credential'],
      summary: 'Add allowed origin',
      description:
        'Adds an allowed origin to the list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) of your API credential.\nThe API key from the request is used to identify the [API credential](https://docs.adyen.com/development-resources/api-credentials).\n\nYou can make this request with any of the Management API roles.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(CreateAllowedOriginRequestSchema)
    .output(AllowedOriginSchema),
  getMeAllowedOriginsOriginId: oc
    .route({
      method: 'GET',
      path: '/me/allowedOrigins/{originId}',
      tags: ['My API credential'],
      summary: 'Get allowed origin details',
      description:
        'Returns the details of the [allowed origin](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) specified in the path.\nThe API key from the request is used to identify the [API credential](https://docs.adyen.com/development-resources/api-credentials).\n\nYou can make this request with any of the Management API roles.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ originId: z.string() }))
    .output(AllowedOriginSchema),
  deleteMeAllowedOriginsOriginId: oc
    .route({
      method: 'DELETE',
      path: '/me/allowedOrigins/{originId}',
      tags: ['My API credential'],
      summary: 'Remove allowed origin',
      description:
        'Removes the [allowed origin](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) specified in the path.\nThe API key from the request is used to identify the [API credential](https://docs.adyen.com/development-resources/api-credentials).\n\nYou can make this request with any of the Management API roles.',
      successStatus: 204,
      successDescription:
        'No Content - look at the actual response code for the status of the request. ',
    })
    .input(z.object({ originId: z.string() })),
  postMeGenerateClientKey: oc
    .route({
      method: 'POST',
      path: '/me/generateClientKey',
      tags: ['My API credential'],
      summary: 'Generate a client key',
      description:
        'Generates a new [client key](https://docs.adyen.com/development-resources/client-side-authentication/) used to authenticate requests from your payment environment.\nYou can use the new client key a few minutes after generating it.\nThe old client key stops working 24 hours after generating a new one.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write',
      successDescription: 'OK - the request has succeeded.',
    })
    .output(GenerateClientKeyResponseSchema),
  getMerchants: oc
    .route({
      method: 'GET',
      path: '/merchants',
      tags: ['Account - merchant level'],
      summary: 'Get a list of merchant accounts',
      description:
        'Returns the list of merchant accounts that your API credential has access to. The list is grouped into pages as defined by the query parameters. \n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Account read',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(ListMerchantResponseSchema),
  postMerchants: oc
    .route({
      method: 'POST',
      path: '/merchants',
      tags: ['Account - merchant level'],
      summary: 'Create a merchant account',
      description:
        'Creates a merchant account for the company account specified in the request.\n\nUse this endpoint if your integration requires it, such as Adyen for Platforms Manage. Your Adyen contact will set up your access.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Accounts read and write',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(CreateMerchantRequestSchema)
    .output(CreateMerchantResponseSchema),
  getMerchantsMerchantId: oc
    .route({
      method: 'GET',
      path: '/merchants/{merchantId}',
      tags: ['Account - merchant level'],
      summary: 'Get a merchant account',
      description:
        'Returns the merchant account specified in the path. Your API credential must have access to the merchant account.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Account read',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ merchantId: z.string() }))
    .output(MerchantSchema),
  postMerchantsMerchantIdActivate: oc
    .route({
      method: 'POST',
      path: '/merchants/{merchantId}/activate',
      tags: ['Account - merchant level'],
      summary: 'Request to activate a merchant account',
      description:
        'Sends a request to activate the merchant account identified in the path.\n\nYou get the result of the activation asynchronously through a [`merchant.updated`](https://docs.adyen.com/api-explorer/ManagementNotification/latest/post/merchant.updated) webhook. Once the merchant account is activated, you can start using it to accept payments and payouts.\n\nUse this endpoint if your integration requires it, such as Adyen for Platforms Manage. Your Adyen contact will set up your access.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Accounts read and write',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ merchantId: z.string() }))
    .output(RequestActivationResponseSchema),
  getMerchantsMerchantIdApiCredentials: oc
    .route({
      method: 'GET',
      path: '/merchants/{merchantId}/apiCredentials',
      tags: ['API credentials - merchant level'],
      summary: 'Get a list of API credentials',
      description:
        'Returns the list of [API credentials](https://docs.adyen.com/development-resources/api-credentials) for the merchant account. The list is grouped into pages as defined by the query parameters.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        merchantId: z.string(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(ListMerchantApiCredentialsResponseSchema),
  postMerchantsMerchantIdApiCredentials: oc
    .route({
      method: 'POST',
      path: '/merchants/{merchantId}/apiCredentials',
      tags: ['API credentials - merchant level'],
      summary: 'Create an API credential',
      description:
        "Creates an [API credential](https://docs.adyen.com/development-resources/api-credentials) for the company account identified in the path. In the request, you can specify the roles and allowed origins for the new API credential.\n\nThe response includes the:\n* [API key](https://docs.adyen.com/development-resources/api-authentication#api-key-authentication): used for API request authentication.\n* [Client key](https://docs.adyen.com/development-resources/client-side-authentication#how-it-works): public key used for client-side authentication.\n* [Username and password](https://docs.adyen.com/development-resources/api-authentication#using-basic-authentication): used for basic authentication.\n\n> Make sure you store the API key securely in your system. You won't be able to retrieve it later.\n\nIf your API key is lost or compromised, you need to [generate a new API key](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/merchants/{merchantId}/apiCredentials/{apiCredentialId}/generateApiKey).\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write",
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        merchantId: z.string(),
        allowedOrigins: z
          .array(z.string())
          .meta({
            description:
              'The list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the new API credential.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Description of the API credential.' })
          .exactOptional(),
        roles: z
          .array(z.string())
          .meta({
            description:
              "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
          })
          .exactOptional(),
      }),
    )
    .output(CreateApiCredentialResponseSchema),
  getMerchantsMerchantIdApiCredentialsApiCredentialId: oc
    .route({
      method: 'GET',
      path: '/merchants/{merchantId}/apiCredentials/{apiCredentialId}',
      tags: ['API credentials - merchant level'],
      summary: 'Get an API credential',
      description:
        'Returns the [API credential](https://docs.adyen.com/development-resources/api-credentials) identified in the path.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ merchantId: z.string(), apiCredentialId: z.string() }))
    .output(ApiCredentialSchema),
  patchMerchantsMerchantIdApiCredentialsApiCredentialId: oc
    .route({
      method: 'PATCH',
      path: '/merchants/{merchantId}/apiCredentials/{apiCredentialId}',
      tags: ['API credentials - merchant level'],
      summary: 'Update an API credential',
      description:
        "Changes the API credential's roles, or allowed origins. The request has the new values for the fields you want to change. The response contains the full updated API credential, including the new values from the request. \n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write",
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        merchantId: z.string(),
        apiCredentialId: z.string(),
        active: z
          .boolean()
          .meta({ description: 'Indicates if the API credential is enabled.' })
          .exactOptional(),
        allowedOrigins: z
          .array(z.string())
          .meta({
            description:
              'The new list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the API credential.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Description of the API credential.' })
          .exactOptional(),
        roles: z
          .array(z.string())
          .meta({
            description:
              "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
          })
          .exactOptional(),
        subjectDN: z
          .string()
          .meta({ description: 'The subject DN of the certificate issued by Adyen.' })
          .exactOptional(),
      }),
    )
    .output(ApiCredentialSchema),
  getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOrigins: oc
    .route({
      method: 'GET',
      path: '/merchants/{merchantId}/apiCredentials/{apiCredentialId}/allowedOrigins',
      tags: ['Allowed origins - merchant level'],
      summary: 'Get a list of allowed origins',
      description:
        'Returns the list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the API credential identified in the path.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ merchantId: z.string(), apiCredentialId: z.string() }))
    .output(AllowedOriginsResponseSchema),
  postMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOrigins: oc
    .route({
      method: 'POST',
      path: '/merchants/{merchantId}/apiCredentials/{apiCredentialId}/allowedOrigins',
      tags: ['Allowed origins - merchant level'],
      summary: 'Create an allowed origin',
      description:
        "Adds a new [allowed origin](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) to the API credential's list of allowed origins.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write",
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        merchantId: z.string(),
        apiCredentialId: z.string(),
        _links: LinksSchema.exactOptional(),
        domain: z
          .string()
          .meta({ description: 'Domain of the allowed origin.', examples: ['https://adyen.com'] }),
        id: z
          .string()
          .meta({ description: 'Unique identifier of the allowed origin.' })
          .exactOptional(),
      }),
    )
    .output(AllowedOriginSchema),
  getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginId: oc
    .route({
      method: 'GET',
      path: '/merchants/{merchantId}/apiCredentials/{apiCredentialId}/allowedOrigins/{originId}',
      tags: ['Allowed origins - merchant level'],
      summary: 'Get an allowed origin',
      description:
        'Returns the [allowed origin](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) identified in the path.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ merchantId: z.string(), apiCredentialId: z.string(), originId: z.string() }))
    .output(AllowedOriginSchema),
  deleteMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginId: oc
    .route({
      method: 'DELETE',
      path: '/merchants/{merchantId}/apiCredentials/{apiCredentialId}/allowedOrigins/{originId}',
      tags: ['Allowed origins - merchant level'],
      summary: 'Delete an allowed origin',
      description:
        'Removes the [allowed origin](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) identified in the path. As soon as an allowed origin is removed, we no longer accept client-side requests from that domain.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write',
      successStatus: 204,
      successDescription:
        'No Content - look at the actual response code for the status of the request. ',
    })
    .input(z.object({ merchantId: z.string(), apiCredentialId: z.string(), originId: z.string() })),
  postMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateApiKey: oc
    .route({
      method: 'POST',
      path: '/merchants/{merchantId}/apiCredentials/{apiCredentialId}/generateApiKey',
      tags: ['API key - merchant level'],
      summary: 'Generate new API key',
      description:
        'Returns a new API key for the API credential. You can use the new API key a few minutes after generating it. The old API key stops working 24 hours after generating a new one.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ merchantId: z.string(), apiCredentialId: z.string() }))
    .output(GenerateApiKeyResponseSchema),
  postMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateClientKey: oc
    .route({
      method: 'POST',
      path: '/merchants/{merchantId}/apiCredentials/{apiCredentialId}/generateClientKey',
      tags: ['Client key - merchant level'],
      summary: 'Generate new client key',
      description:
        'Returns a new [client key](https://docs.adyen.com/development-resources/client-side-authentication#how-it-works) for the API credential identified in the path. You can use the new client key a few minutes after generating it. The old client key stops working 24 hours after generating a new one.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ merchantId: z.string(), apiCredentialId: z.string() }))
    .output(GenerateClientKeyResponseSchema),
  getMerchantsMerchantIdBillingEntities: oc
    .route({
      method: 'GET',
      path: '/merchants/{merchantId}/billingEntities',
      tags: ['Terminal orders - merchant level'],
      summary: 'Get a list of billing entities',
      description:
        'Returns the billing entities of the merchant account identified in the path.\nA billing entity is a legal entity where we charge orders to. An order for terminal products must contain the ID of a billing entity.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ merchantId: z.string(), name: z.string().exactOptional() }))
    .output(BillingEntitiesResponseSchema),
  getMerchantsMerchantIdPaymentMethodSettings: oc
    .route({
      method: 'GET',
      path: '/merchants/{merchantId}/paymentMethodSettings',
      tags: ['Payment methods - merchant level'],
      summary: 'Get all payment methods',
      description:
        'Returns details for all payment methods of the merchant account identified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Payment methods read\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        merchantId: z.string(),
        storeId: z.string().exactOptional(),
        businessLineId: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(PaymentMethodResponseSchema),
  postMerchantsMerchantIdPaymentMethodSettings: oc
    .route({
      method: 'POST',
      path: '/merchants/{merchantId}/paymentMethodSettings',
      tags: ['Payment methods - merchant level'],
      summary: 'Request a payment method',
      description:
        'Sends a request to add a new payment method to the merchant account identified in the path.\nDepending the payment method [`type`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/_merchantId_/paymentMethodSettings#request-type), you may need to send an additional object required for the payment method.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Payment methods read and write\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        merchantId: z.string(),
        accel: AccelInfoSchema.exactOptional(),
        affirm: AffirmInfoSchema.exactOptional(),
        afterpayTouch: AfterpayTouchInfoSchema.exactOptional(),
        alipayPlus: AlipayPlusInfoSchema.exactOptional(),
        amex: AmexInfoSchema.exactOptional(),
        ancv: AncvInfoSchema.exactOptional(),
        applePay: ApplePayInfoSchema.exactOptional(),
        bcmc: BcmcInfoSchema.exactOptional(),
        boncard: BoncardInfoSchema.exactOptional(),
        businessLineId: z
          .string()
          .meta({
            description:
              'The unique identifier of the business line. Required if you are a [platform model](https://docs.adyen.com/platforms).',
          })
          .exactOptional(),
        carnet: CarnetInfoSchema.exactOptional(),
        cartesBancaires: CartesBancairesInfoSchema.exactOptional(),
        clearpay: ClearpayInfoSchema.exactOptional(),
        countries: z
          .array(z.string())
          .meta({
            description:
              'The list of countries where a payment method is available. By default, all countries supported by the payment method.',
          })
          .exactOptional(),
        cup: GenericPmWithTdiInfoSchema.exactOptional(),
        currencies: z
          .array(z.string())
          .meta({
            description:
              'The list of currencies that a payment method supports. By default, all currencies supported by the payment method.',
          })
          .exactOptional(),
        customRoutingFlags: z
          .array(z.string())
          .meta({
            description:
              'The list of custom routing flags to route payment to the intended acquirer.',
          })
          .exactOptional(),
        diners: DinersInfoSchema.exactOptional(),
        discover: GenericPmWithTdiInfoSchema.exactOptional(),
        ebt: EbtInfoSchema.exactOptional(),
        eft_directdebit_CA: GenericPmWithTdiInfoSchema.exactOptional(),
        eftpos_australia: GenericPmWithTdiInfoSchema.exactOptional(),
        girocard: GenericPmWithTdiInfoSchema.exactOptional(),
        givex: GivexInfoSchema.exactOptional(),
        googlePay: GooglePayInfoSchema.exactOptional(),
        ideal: GenericPmWithTdiInfoSchema.exactOptional(),
        interac_card: GenericPmWithTdiInfoSchema.exactOptional(),
        jcb: JCBInfoSchema.exactOptional(),
        klarna: KlarnaInfoSchema.exactOptional(),
        maestro: GenericPmWithTdiInfoSchema.exactOptional(),
        maestro_usa: GenericPmWithTdiInfoSchema.exactOptional(),
        mc: GenericPmWithTdiInfoSchema.exactOptional(),
        mealVoucher_FR: MealVoucherFRInfoSchema.exactOptional(),
        nyce: NyceInfoSchema.exactOptional(),
        paybybank_plaid: PayByBankPlaidInfoSchema.exactOptional(),
        paybybank_plaid_ca: PayByBankPlaidInfoSchema.exactOptional(),
        payme: PayMeInfoSchema.exactOptional(),
        paypal: PayPalInfoSchema.exactOptional(),
        payto: PayToInfoSchema.exactOptional(),
        pix: PixInfoSchema.exactOptional(),
        pulse: PulseInfoSchema.exactOptional(),
        reference: z
          .string()
          .max(150)
          .meta({
            description:
              'Your reference for the payment method. Supported characters a-z, A-Z, 0-9.',
          })
          .exactOptional(),
        sepadirectdebit: SepaDirectDebitInfoSchema.exactOptional(),
        shopperInteraction: z
          .enum(['eCommerce', 'pos', 'moto', 'contAuth'])
          .meta({
            description:
              'The sales channel. Required if:\n- The merchant account does not have a sales channel.\n- `type` is **alipay**.\n\nWhen you provide this field, it overrides the default sales channel set on the merchant account.\n\nPossible values: **eCommerce**, **pos**, **contAuth**, and **moto**. ',
          })
          .exactOptional(),
        sodexo: SodexoInfoSchema.exactOptional(),
        sofort: SofortInfoSchema.exactOptional(),
        star: StarInfoSchema.exactOptional(),
        storeIds: z
          .array(z.string())
          .meta({
            description:
              'The unique identifier of the store for which to configure the payment method, if any.',
          })
          .exactOptional(),
        svs: SvsInfoSchema.exactOptional(),
        swish: SwishInfoSchema.exactOptional(),
        ticket: TicketInfoSchema.exactOptional(),
        twint: TwintInfoSchema.exactOptional(),
        type: z
          .enum([
            'abrapetite',
            'abrapetite_credit',
            'abrapetite_debit',
            'abrapetite_prepaid',
            'accel',
            'ach',
            'affirm',
            'afterpaytouch',
            'alelo',
            'alipay',
            'alipay_hk',
            'alipay_plus',
            'alipay_plus_alipay_cn',
            'alipay_plus_alipay_hk',
            'alipay_plus_dana',
            'alipay_plus_gcash',
            'alipay_plus_kakaopay',
            'alipay_plus_kplus',
            'alipay_plus_naverpay',
            'alipay_plus_rabbitlinepay',
            'alipay_plus_tosspay',
            'alipay_plus_touchngo',
            'alipay_plus_truemoney',
            'alipay_wap',
            'amex',
            'ancv',
            'applepay',
            'avancard',
            'avancard_credit',
            'avancard_debit',
            'banese_card',
            'banese_card_credit',
            'banese_card_debit',
            'banese_card_prepaid',
            'bcmc',
            'blik',
            'blik_pos',
            'boncard',
            'br_schemes',
            'carnet',
            'cartebancaire',
            'cashapp',
            'clearpay',
            'clicktopay',
            'cooper',
            'cooper_credit',
            'cooper_debit',
            'cooper_food_debit',
            'cooper_meal_debit',
            'cooper_prepaid',
            'cooper_private_credit',
            'cooper_retail_credit',
            'credtodos',
            'credtodos_private_credit',
            'credtodos_private_debit',
            'cup',
            'diners',
            'directdebit_GB',
            'discover',
            'ebanking_FI',
            'ebt',
            'eft_directdebit_CA',
            'eftpos_australia',
            'elo',
            'elocredit',
            'elodebit',
            'girocard',
            'givex',
            'googlepay',
            'green_card',
            'green_card_credit',
            'green_card_debit',
            'green_card_food_prepaid',
            'green_card_meal_prepaid',
            'green_card_prepaid',
            'hiper',
            'hipercard',
            'ideal',
            'interac_card',
            'jcb',
            'klarna',
            'klarna_account',
            'klarna_b2b',
            'klarna_paynow',
            'le_card',
            'le_card_credit',
            'le_card_debit',
            'maestro',
            'maestro_usa',
            'maxifrota',
            'maxifrota_prepaid',
            'mbway',
            'mc',
            'mcdebit',
            'mealVoucher_FR',
            'megaleve',
            'megaleve_credit',
            'megaleve_debit',
            'mobilepay',
            'multibanco',
            'nutricash',
            'nutricash_prepaid',
            'nyce',
            'onlineBanking_PL',
            'paybybank',
            'paybybank_plaid',
            'paybybank_plaid_ca',
            'payme',
            'payme_pos',
            'paynow',
            'paynow_pos',
            'paypal',
            'payto',
            'personal_card',
            'personal_card_credit',
            'personal_card_debit',
            'pix',
            'pulse',
            'romcard',
            'romcard_credit',
            'romcard_debit',
            'senff',
            'senff_credit',
            'sepadirectdebit',
            'sodexo',
            'star',
            'svs',
            'swish',
            'ticket',
            'todo_giftcard',
            'trustly',
            'twint',
            'twint_pos',
            'up_brazil',
            'up_brazil_credit',
            'up_brazil_debit',
            'up_brazil_prepaid',
            'vale_refeicao',
            'vale_refeicao_prepaid',
            'valuelink',
            'vegas_card',
            'vegas_card_credit',
            'vegas_card_debit',
            'vero_card',
            'vero_card_credit',
            'vero_card_debit',
            'vero_card_prepaid',
            'vipps',
            'visa',
            'visadebit',
            'vpay',
            'wechatpay',
            'wechatpay_pos',
            'wero',
          ])
          .meta({
            description:
              'Payment method [variant](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api).\n\nFor payment method variant **cartebancaire**, method-specific details are returned in the [`cartesBancaires`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings#responses-200-cartesBancaires) object of the response.',
          }),
        valuelink: ValuelinkInfoSchema.exactOptional(),
        vipps: VippsInfoSchema.exactOptional(),
        visa: GenericPmWithTdiInfoSchema.exactOptional(),
        wechatpay: WeChatPayInfoSchema.exactOptional(),
        wechatpay_pos: WeChatPayPosInfoSchema.exactOptional(),
      }),
    )
    .output(PaymentMethodSchema),
  getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodId: oc
    .route({
      method: 'GET',
      path: '/merchants/{merchantId}/paymentMethodSettings/{paymentMethodId}',
      tags: ['Payment methods - merchant level'],
      summary: 'Get payment method details',
      description:
        'Returns details for the merchant account and the payment method identified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Payment methods read\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ merchantId: z.string(), paymentMethodId: z.string() }))
    .output(PaymentMethodSchema),
  patchMerchantsMerchantIdPaymentMethodSettingsPaymentMethodId: oc
    .route({
      method: 'PATCH',
      path: '/merchants/{merchantId}/paymentMethodSettings/{paymentMethodId}',
      tags: ['Payment methods - merchant level'],
      summary: 'Update a payment method',
      description:
        'Updates payment method details for the merchant account and the payment method identified in the path.\nDepending the payment method [`type`](https://docs.adyen.com/api-explorer/Management/latest/patch/merchants/_merchantId_/paymentMethodSettings#request-type), you may need to send an additional object required for the payment method.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Payment methods read and write\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        merchantId: z.string(),
        paymentMethodId: z.string(),
        accel: AccelUpdateInfoSchema.exactOptional(),
        affirm: AffirmUpdateInfoSchema.exactOptional(),
        bcmc: BcmcUpdateInfoSchema.exactOptional(),
        boncard: BoncardUpdateInfoSchema.exactOptional(),
        carnet: GenericPmWithTdiUpdateInfoSchema.exactOptional(),
        cartesBancaires: CartesBancairesUpdateInfoSchema.exactOptional(),
        cashapp: CashAppUpdateInfoSchema.exactOptional(),
        countries: z
          .array(z.string())
          .meta({
            description:
              'The list of countries where a payment method is available. By default, all countries supported by the payment method.',
          })
          .exactOptional(),
        cup: GenericPmWithTdiUpdateInfoSchema.exactOptional(),
        currencies: z
          .array(z.string())
          .meta({
            description:
              'The list of currencies that a payment method supports. By default, all currencies supported by the payment method.',
          })
          .exactOptional(),
        customRoutingFlags: z
          .array(z.string())
          .meta({ description: 'Custom routing flags for acquirer routing.' })
          .exactOptional(),
        diners: GenericPmWithTdiUpdateInfoSchema.exactOptional(),
        discover: GenericPmWithTdiUpdateInfoSchema.exactOptional(),
        ebt: EbtUpdateInfoSchema.exactOptional(),
        eft_directdebit_CA: GenericPmWithTdiUpdateInfoSchema.exactOptional(),
        eftpos_australia: GenericPmWithTdiUpdateInfoSchema.exactOptional(),
        enabled: z
          .boolean()
          .meta({
            description:
              'Indicates whether the payment method is enabled (**true**) or disabled (**false**).',
          })
          .exactOptional(),
        girocard: GenericPmWithTdiUpdateInfoSchema.exactOptional(),
        ideal: GenericPmWithTdiUpdateInfoSchema.exactOptional(),
        interac_card: GenericPmWithTdiUpdateInfoSchema.exactOptional(),
        jcb: GenericPmWithTdiUpdateInfoSchema.exactOptional(),
        maestro: GenericPmWithTdiUpdateInfoSchema.exactOptional(),
        maestro_usa: GenericPmWithTdiUpdateInfoSchema.exactOptional(),
        mc: GenericPmWithTdiUpdateInfoSchema.exactOptional(),
        nyce: NyceUpdateInfoSchema.exactOptional(),
        paybybank_plaid: PayByBankPlaidUpdateInfoSchema.exactOptional(),
        paybybank_plaid_ca: PayByBankPlaidUpdateInfoSchema.exactOptional(),
        pulse: PulseUpdateInfoSchema.exactOptional(),
        sepadirectdebit: SepaDirectDebitUpdateInfoSchema.exactOptional(),
        star: StarUpdateInfoSchema.exactOptional(),
        storeId: z
          .string()
          .meta({ description: 'The store for this payment method' })
          .exactOptional(),
        storeIds: z
          .array(z.string())
          .meta({ description: 'The list of stores for this payment method', deprecated: true })
          .exactOptional(),
        visa: GenericPmWithTdiUpdateInfoSchema.exactOptional(),
      }),
    )
    .output(PaymentMethodSchema),
  postMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdAddApplePayDomains: oc
    .route({
      method: 'POST',
      path: '/merchants/{merchantId}/paymentMethodSettings/{paymentMethodId}/addApplePayDomains',
      tags: ['Payment methods - merchant level'],
      summary: 'Add an Apple Pay domain',
      description:
        'Adds the new domain to the list of Apple Pay domains that are registered with the merchant account and the payment method identified in the path. For more information, see [Apple Pay documentation](https://docs.adyen.com/payment-methods/apple-pay/web-drop-in/?tab=adyen-certificate-live_1#going-live).\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Payment methods read and write\n',
      successStatus: 204,
      successDescription:
        'No Content - look at the actual response code for the status of the request. ',
    })
    .input(
      z.object({
        merchantId: z.string(),
        paymentMethodId: z.string(),
        domains: z
          .array(z.string())
          .meta({
            description:
              'The list of merchant domains. Maximum: 99 domains per request.\n\nFor more information, see [Apple Pay documentation](https://docs.adyen.com/payment-methods/apple-pay/web-drop-in?tab=adyen-certificate-live_1#going-live).',
          }),
      }),
    ),
  getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdGetApplePayDomains: oc
    .route({
      method: 'GET',
      path: '/merchants/{merchantId}/paymentMethodSettings/{paymentMethodId}/getApplePayDomains',
      tags: ['Payment methods - merchant level'],
      summary: 'Get Apple Pay domains',
      description:
        'Returns all Apple Pay domains that are registered with the merchant account and the payment method identified in the path. For more information, see [Apple Pay documentation](https://docs.adyen.com/payment-methods/apple-pay/enable-apple-pay#register-merchant-domain).\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Payment methods read\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ merchantId: z.string(), paymentMethodId: z.string() }))
    .output(ApplePayResponseInfoSchema),
  getMerchantsMerchantIdPayoutSettings: oc
    .route({
      method: 'GET',
      path: '/merchants/{merchantId}/payoutSettings',
      tags: ['Payout settings - merchant level'],
      summary: 'Get a list of payout settings',
      description:
        'Returns the list of payout settings for the merchant account identified in the path.\n\nUse this endpoint if your integration requires it, such as Adyen for Platforms Manage. Your Adyen contact will set up your access.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Payout account settings read',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ merchantId: z.string() }))
    .output(PayoutSettingsResponseSchema),
  postMerchantsMerchantIdPayoutSettings: oc
    .route({
      method: 'POST',
      path: '/merchants/{merchantId}/payoutSettings',
      tags: ['Payout settings - merchant level'],
      summary: 'Add a payout setting',
      description:
        "Sends a request to add a payout setting for the merchant account specified in the path. A payout setting links the merchant account to the [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments) that contains the details of the payout bank account. Adyen verifies the bank account before allowing and enabling the payout setting.\n\nIf you're accepting payments in multiple currencies, you may add multiple payout settings for the merchant account.\n\nUse this endpoint if your integration requires it, such as Adyen for Platforms Manage. Your Adyen contact will set up your access.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n\n* Management API—Payout account settings read and write",
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        merchantId: z.string(),
        enabled: z
          .boolean()
          .meta({
            description:
              'Indicates if payouts to this bank account are enabled. Default: **true**.\n\nTo receive payouts into this bank account, both `enabled` and `allowed` must be **true**.',
          })
          .exactOptional(),
        enabledFromDate: z
          .string()
          .meta({
            description:
              'The date when Adyen starts paying out to this bank account.\n\nFormat: [ISO 8601](https://www.w3.org/TR/NOTE-datetime), for example, **2019-11-23T12:25:28Z** or **2020-05-27T20:25:28+08:00**.\n\nIf not specified, the `enabled` field indicates if payouts are enabled for this bank account.\n\nIf a date is specified and:\n\n* `enabled`: **true**, payouts are enabled starting the specified date.\n* `enabled`: **false**, payouts are disabled until the specified date. On the specified date, `enabled` changes to **true** and this field is reset to **null**.',
          })
          .exactOptional(),
        transferInstrumentId: z
          .string()
          .meta({
            description:
              'The unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments) that contains the details of the bank account.',
          }),
      }),
    )
    .output(PayoutSettingsSchema),
  getMerchantsMerchantIdPayoutSettingsPayoutSettingsId: oc
    .route({
      method: 'GET',
      path: '/merchants/{merchantId}/payoutSettings/{payoutSettingsId}',
      tags: ['Payout settings - merchant level'],
      summary: 'Get a payout setting',
      description:
        'Returns the payout setting identified in the path.\n\nUse this endpoint if your integration requires it, such as Adyen for Platforms Manage. Your Adyen contact will set up your access.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Payout account settings read',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ merchantId: z.string(), payoutSettingsId: z.string() }))
    .output(PayoutSettingsSchema),
  deleteMerchantsMerchantIdPayoutSettingsPayoutSettingsId: oc
    .route({
      method: 'DELETE',
      path: '/merchants/{merchantId}/payoutSettings/{payoutSettingsId}',
      tags: ['Payout settings - merchant level'],
      summary: 'Delete a payout setting',
      description:
        'Deletes the payout setting identified in the path.\n\nUse this endpoint if your integration requires it, such as Adyen for Platforms Manage. Your Adyen contact will set up your access.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n\n* Management API—Payout account settings read and write',
      successStatus: 204,
      successDescription:
        'No Content - look at the actual response code for the status of the request. ',
    })
    .input(z.object({ merchantId: z.string(), payoutSettingsId: z.string() })),
  patchMerchantsMerchantIdPayoutSettingsPayoutSettingsId: oc
    .route({
      method: 'PATCH',
      path: '/merchants/{merchantId}/payoutSettings/{payoutSettingsId}',
      tags: ['Payout settings - merchant level'],
      summary: 'Update a payout setting',
      description:
        'Updates the payout setting identified in the path. You can enable or disable the payout setting.\n\nUse this endpoint if your integration requires it, such as Adyen for Platforms Manage. Your Adyen contact will set up your access.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n\n* Management API—Payout account settings read and write',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        merchantId: z.string(),
        payoutSettingsId: z.string(),
        enabled: z
          .boolean()
          .meta({
            description:
              'Indicates if payouts to this bank account are enabled. Default: **true**.\n\nTo receive payouts into this bank account, both `enabled` and `allowed` must be **true**.',
          })
          .exactOptional(),
      }),
    )
    .output(PayoutSettingsSchema),
  getMerchantsMerchantIdShippingLocations: oc
    .route({
      method: 'GET',
      path: '/merchants/{merchantId}/shippingLocations',
      tags: ['Terminal orders - merchant level'],
      summary: 'Get a list of shipping locations',
      description:
        'Returns the shipping locations for the merchant account identified in the path.\nA shipping location includes the address where orders can be delivered, and an ID which you need to specify when ordering terminal products.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        merchantId: z.string(),
        name: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(ShippingLocationsResponseSchema),
  postMerchantsMerchantIdShippingLocations: oc
    .route({
      method: 'POST',
      path: '/merchants/{merchantId}/shippingLocations',
      tags: ['Terminal orders - merchant level'],
      summary: 'Create a shipping location',
      description:
        'Creates a shipping location for the merchant account identified in the path. A shipping location defines an address where orders can be shipped to. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        merchantId: z.string(),
        address: AddressSchema.exactOptional(),
        contact: ContactSchema.exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'The unique identifier of the shipping location, for use as `shippingLocationId` when creating an order.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The unique name of the shipping location.' })
          .exactOptional(),
      }),
    )
    .output(ShippingLocationSchema),
  getMerchantsMerchantIdSplitConfigurations: oc
    .route({
      method: 'GET',
      path: '/merchants/{merchantId}/splitConfigurations',
      tags: ['Split configuration - merchant level'],
      summary: 'Get a list of split configuration profiles',
      description:
        'Returns the list of split configuration profiles for the merchant account.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API - SplitConfiguration read and write',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ merchantId: z.string() }))
    .output(SplitConfigurationListSchema),
  postMerchantsMerchantIdSplitConfigurations: oc
    .route({
      method: 'POST',
      path: '/merchants/{merchantId}/splitConfigurations',
      tags: ['Split configuration - merchant level'],
      summary: 'Create a split configuration profile',
      description:
        "Creates a split configuration profile to [split payments automatically](https://docs.adyen.com/platforms/automatic-split-configuration/). After you [associate it with a store](https://docs.adyen.com/api-explorer/Management/latest/patch/merchants/(merchantId)/stores/(storeId)#request-splitConfiguration) in your merchant account, it splits the funds of all transactions processed through that store between your liable balance account and [your user's balance account](https://docs.adyen.com/api-explorer/Management/latest/patch/merchants/(merchantId)/stores/(storeId)#request-splitConfiguration-balanceAccountId).\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API - SplitConfiguration read and write",
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        merchantId: z.string(),
        description: z
          .string()
          .max(300)
          .meta({ description: 'Your description for the split configuration.' }),
        rules: z
          .array(SplitConfigurationRuleSchema)
          .meta({ description: 'Array of rules that define the split configuration behavior.' }),
        splitConfigurationId: z
          .string()
          .meta({ description: 'Unique identifier of the split configuration.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(SplitConfigurationSchema),
  getMerchantsMerchantIdSplitConfigurationsSplitConfigurationId: oc
    .route({
      method: 'GET',
      path: '/merchants/{merchantId}/splitConfigurations/{splitConfigurationId}',
      tags: ['Split configuration - merchant level'],
      summary: 'Get a split configuration profile',
      description:
        'Returns the details of the split configuration profile specified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API - SplitConfiguration read and write',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ merchantId: z.string(), splitConfigurationId: z.string() }))
    .output(SplitConfigurationSchema),
  postMerchantsMerchantIdSplitConfigurationsSplitConfigurationId: oc
    .route({
      method: 'POST',
      path: '/merchants/{merchantId}/splitConfigurations/{splitConfigurationId}',
      tags: ['Split configuration - merchant level'],
      summary: 'Create a rule',
      description:
        '[Creates a rule](https://docs.adyen.com/platforms/automatic-split-configuration/manage-split-configurations/api/#create-rule) in the split configuration profile specified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API - SplitConfiguration read and write',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        merchantId: z.string(),
        splitConfigurationId: z.string(),
        cardRegion: z
          .enum(['international', 'intraEEA', 'intraRegional', 'interRegional', 'domestic', 'ANY'])
          .meta({
            description:
              'The card region condition that determines whether the [split logic](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic) applies to the transaction.\n\nPossible values:\n* **domestic**: The card issuer and the store where the transaction is processed are registered in the same country.\n* **international**: The card issuer and the store where the transaction is processed are registered in different countries or regions. Includes all **interRegional** and **intraRegional** transactions.\n* **interRegional**: The card issuer and the store where the transaction is processed are registered in different regions.\n* **intraRegional**: The card issuer and the store where the transaction is processed are registered in different countries, but in the same region.\n* **intraEEA**: The card issuer and the store where the transaction is processed are registered in different countries, but in the European Economic Area (EEA).\n* **ANY**: Applies to all transactions, regardless of the processing and issuing country/region.',
          })
          .exactOptional(),
        cardUsageType: z
          .enum(['commercial', 'consumer', 'ANY'])
          .meta({
            description:
              'The card usage type condition that determines whether the split logic applies to commercial cards, consumer cards, or all cards.\n\n* **ANY** (default): The split logic applies to all cards, regardless of its usage type.\n* **commercial**: The split logic applies to commercial cards only.\n* **consumer**: The split logic applies to consumer cards only.',
          })
          .exactOptional(),
        currency: z
          .string()
          .meta({
            description:
              'The currency condition that defines whether the split logic applies.\nIts value must be a three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217).',
          }),
        fundingSource: z
          .enum(['charged', 'credit', 'debit', 'deferred_debit', 'prepaid', 'ANY'])
          .meta({
            description:
              'The funding source of the payment method.\n\nPossible values:\n* **credit**\n* **debit**\n* **prepaid**\n* **deferred_debit**\n* **charged**\n* **ANY**',
          }),
        paymentMethod: z
          .string()
          .meta({
            description:
              'The payment method condition that defines whether the split logic applies.\n\nPossible values:\n* [Payment method variant](https://docs.adyen.com/development-resources/paymentmethodvariant): Apply the split logic for a specific payment method.\n* **ANY**: Apply the split logic for all available payment methods.',
          }),
        ruleId: z
          .string()
          .meta({
            description: 'The unique identifier of the split configuration rule.',
            readOnly: true,
          })
          .exactOptional(),
        shopperInteraction: z
          .enum(['Ecommerce', 'ContAuth', 'Moto', 'POS', 'ANY'])
          .meta({
            description:
              'The sales channel condition that defines whether the split logic applies.\n\nPossible values:\n* **Ecommerce**: Online transactions where the cardholder is present.\n* **ContAuth**: Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer).\n* **Moto**: Mail-order and telephone-order transactions where the customer is in contact with the merchant via email or telephone.\n* **POS**: Point-of-sale transactions where the customer is physically present to make a payment using a secure payment terminal.\n* **ANY**: All sales channels.',
          }),
        splitLogic: SplitConfigurationLogicSchema,
      }),
    )
    .output(SplitConfigurationSchema),
  deleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationId: oc
    .route({
      method: 'DELETE',
      path: '/merchants/{merchantId}/splitConfigurations/{splitConfigurationId}',
      tags: ['Split configuration - merchant level'],
      summary: 'Delete a split configuration profile',
      description:
        'Deletes the split configuration profile specified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API - SplitConfiguration read and write',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ merchantId: z.string(), splitConfigurationId: z.string() }))
    .output(SplitConfigurationSchema),
  patchMerchantsMerchantIdSplitConfigurationsSplitConfigurationId: oc
    .route({
      method: 'PATCH',
      path: '/merchants/{merchantId}/splitConfigurations/{splitConfigurationId}',
      tags: ['Split configuration - merchant level'],
      summary: 'Update the description of the split configuration profile',
      description:
        'Changes the description of the split configuration profile specified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API - SplitConfiguration read and write',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        merchantId: z.string(),
        splitConfigurationId: z.string(),
        description: z
          .string()
          .max(300)
          .meta({ description: 'Your description for the split configuration.' }),
      }),
    )
    .output(SplitConfigurationSchema),
  deleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleId: oc
    .route({
      method: 'DELETE',
      path: '/merchants/{merchantId}/splitConfigurations/{splitConfigurationId}/rules/{ruleId}',
      tags: ['Split configuration - merchant level'],
      summary: 'Delete a rule',
      description:
        'Deletes the rule specified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API - SplitConfiguration read and write',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({ merchantId: z.string(), splitConfigurationId: z.string(), ruleId: z.string() }),
    )
    .output(SplitConfigurationSchema),
  patchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleId: oc
    .route({
      method: 'PATCH',
      path: '/merchants/{merchantId}/splitConfigurations/{splitConfigurationId}/rules/{ruleId}',
      tags: ['Split configuration - merchant level'],
      summary: 'Update the split conditions',
      description:
        'Changes the [split conditions of the rule](https://docs.adyen.com/platforms/automatic-split-configuration/manage-split-configurations/api/#update-condition) specified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API - SplitConfiguration read and write',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        merchantId: z.string(),
        splitConfigurationId: z.string(),
        ruleId: z.string(),
        cardUsageType: z
          .enum(['commercial', 'consumer', 'ANY'])
          .meta({
            description:
              'The card usage type condition that determines whether the split logic applies to commercial cards, consumer cards, or all cards.\n\n* **ANY** (default): The split logic applies to all cards, regardless of its usage type.\n* **commercial**: The split logic applies to commercial cards only.\n* **consumer**: The split logic applies to consumer cards only.',
          })
          .exactOptional(),
        currency: z
          .string()
          .meta({
            description:
              'The currency condition that defines whether the split logic applies.\nIts value must be a three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217).',
          }),
        fundingSource: z
          .string()
          .meta({
            description:
              'The funding source of the payment method.\n\nPossible values:\n* **credit**\n* **debit**\n* **prepaid**\n* **deferred_debit**\n* **charged**\n* **ANY**',
          }),
        paymentMethod: z
          .string()
          .meta({
            description:
              'The payment method condition that defines whether the split logic applies.\n\nPossible values:\n* [Payment method variant](https://docs.adyen.com/development-resources/paymentmethodvariant): Apply the split logic for a specific payment method.\n* **ANY**: Apply the split logic for all available payment methods.',
          }),
        shopperInteraction: z
          .string()
          .meta({
            description:
              'The sales channel condition that defines whether the split logic applies.\n\nPossible values:\n* **Ecommerce**: Online transactions where the cardholder is present.\n* **ContAuth**: Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer).\n* **Moto**: Mail-order and telephone-order transactions where the customer is in contact with the merchant via email or telephone.\n* **POS**: Point-of-sale transactions where the customer is physically present to make a payment using a secure payment terminal.\n* **ANY**: All sales channels.',
          }),
      }),
    )
    .output(SplitConfigurationSchema),
  patchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdSplitLogicSplitLogicId:
    oc
      .route({
        method: 'PATCH',
        path: '/merchants/{merchantId}/splitConfigurations/{splitConfigurationId}/rules/{ruleId}/splitLogic/{splitLogicId}',
        tags: ['Split configuration - merchant level'],
        summary: 'Update the split logic',
        description:
          'Changes the [split logic](https://docs.adyen.com/platforms/automatic-split-configuration/manage-split-configurations/api/#update-split-logic) specified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API - SplitConfiguration read and write',
        successDescription: 'OK - the request has succeeded.',
      })
      .input(
        z.object({
          merchantId: z.string(),
          splitConfigurationId: z.string(),
          ruleId: z.string(),
          splitLogicId: z.string(),
          acquiringFees: z
            .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'])
            .meta({
              description:
                'Deducts the acquiring fees (the aggregated amount of interchange and scheme fee) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
            })
            .exactOptional(),
          additionalCommission: AdditionalCommissionSchema.exactOptional(),
          adyenCommission: z
            .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'])
            .meta({
              description:
                'Deducts the transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/guides/payments-training-guide/get-the-best-from-your-card-processing) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
            })
            .exactOptional(),
          adyenFees: z
            .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'])
            .meta({
              description:
                'Deducts the fees due to Adyen (markup or commission) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
            })
            .exactOptional(),
          adyenMarkup: z
            .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'])
            .meta({
              description:
                'Deducts the transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/what-is-interchange) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
            })
            .exactOptional(),
          chargeback: z
            .enum([
              'deductFromLiableAccount',
              'deductFromOneBalanceAccount',
              'deductAccordingToSplitRatio',
            ])
            .meta({
              description:
                'Specifies how and from which balance account(s) to deduct the chargeback amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**.',
            })
            .exactOptional(),
          chargebackCostAllocation: z
            .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'])
            .meta({
              description:
                'Deducts the chargeback costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
            })
            .exactOptional(),
          commission: CommissionSchema,
          dcc: SplitDccSchema.exactOptional(),
          interchange: z
            .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'])
            .meta({
              description:
                'Deducts the interchange fee from specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
            })
            .exactOptional(),
          paymentFee: z
            .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'])
            .meta({
              description:
                "Deducts all transaction fees incurred by the payment from the specified balance account. The transaction fees include the acquiring fees (interchange and scheme fee), and the fees due to Adyen (markup or commission). You can book any and all these fees to different balance account by specifying other transaction fee parameters in your split configuration profile:\n\n- [`adyenCommission`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenCommission): The transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`adyenMarkup`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenMarkup): The transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`schemeFee`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-schemeFee): The fee paid to the card scheme for using their network.\n- [`interchange`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-interchange): The fee paid to the issuer for each payment transaction made with the card network.\n- [`adyenFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenFees): The aggregated amount of Adyen's commission and markup.\n- [`acquiringFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-acquiringFees): The aggregated amount of the interchange and scheme fees.\n\nIf you don't include at least one transaction fee type in the `splitLogic` object, Adyen updates the payment request with the `paymentFee` parameter, booking all transaction fees to your platform's liable balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.",
            })
            .exactOptional(),
          refund: z
            .enum([
              'deductFromLiableAccount',
              'deductFromOneBalanceAccount',
              'deductAccordingToSplitRatio',
            ])
            .meta({
              description:
                'Specifies how and from which balance account(s) to deduct the refund amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**',
            })
            .exactOptional(),
          refundCostAllocation: z
            .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'])
            .meta({
              description:
                'Deducts the refund costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
            })
            .exactOptional(),
          remainder: z
            .enum(['addToLiableAccount', 'addToOneBalanceAccount'])
            .meta({
              description:
                'Books the amount left over after currency conversion to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
            })
            .exactOptional(),
          schemeFee: z
            .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'])
            .meta({
              description:
                'Deducts the scheme fee from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
            })
            .exactOptional(),
          surcharge: z
            .enum(['addToLiableAccount', 'addToOneBalanceAccount'])
            .meta({
              description:
                'Books the surcharge amount to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**',
            })
            .exactOptional(),
          tip: z
            .enum(['addToLiableAccount', 'addToOneBalanceAccount'])
            .meta({
              description:
                'Books the tips (gratuity) to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
            })
            .exactOptional(),
        }),
      )
      .output(SplitConfigurationSchema),
  getMerchantsMerchantIdStores: oc
    .route({
      method: 'GET',
      path: '/merchants/{merchantId}/stores',
      tags: ['Account - store level'],
      summary: 'Get a list of stores',
      description:
        'Returns a list of stores for the merchant account identified in the path. The list is grouped into pages as defined by the query parameters.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Stores read\n* Management API—Stores read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        merchantId: z.string(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        reference: z.string().exactOptional(),
      }),
    )
    .output(ListStoresResponseSchema),
  postMerchantsMerchantIdStores: oc
    .route({
      method: 'POST',
      path: '/merchants/{merchantId}/stores',
      tags: ['Account - store level'],
      summary: 'Create a store',
      description:
        'Creates a store for the merchant account identified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Stores read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        merchantId: z.string(),
        address: StoreLocationSchema,
        businessLineIds: z
          .array(z.string())
          .meta({
            description:
              'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/legalentity/latest/post/businessLines#responses-200-id) that the store is associated with.\nIf not specified, the business line of the merchant account is used. Required when there are multiple business lines under the merchant account.',
          })
          .exactOptional(),
        description: z.string().meta({ description: 'Your description of the store.' }),
        externalReferenceId: z
          .string()
          .meta({
            description:
              'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
          })
          .exactOptional(),
        localizedInformation: LocalizedInformationSchema.exactOptional(),
        phoneNumber: z
          .string()
          .meta({
            description:
              'The phone number of the store in [E.164](https://en.wikipedia.org/wiki/E.164) format: a plus sign (`+`), the country code, and the phone number. For example, **+13123456789**.\n\nYou can include spaces, hyphens, or brackets, such as **+1 (312) 345-6789**. We reject phone numbers that do not start with `+` and the country code, such as **3123456789** or **0031201234567**.\n\nThe phone number can be from a different country than the store address.',
          }),
        reference: z
          .string()
          .meta({
            description:
              'Your reference to recognize the store by. Also known as the store code.\n Allowed characters: lowercase and uppercase letters without diacritics, numbers 0 through 9, hyphen (-), and underscore (_).\n\nIf you do not provide a reference in your POST request, it is populated with the Adyen-generated [id](https://docs.adyen.com/api-explorer/Management/latest/post/stores#responses-200-id).',
          })
          .exactOptional(),
        shopperStatement: z
          .string()
          .meta({
            description:
              "The store name to be shown on the shopper's bank or credit card statement and on the shopper receipt.\nMaximum length: 22 characters; can't be all numbers.",
          }),
        splitConfiguration: StoreSplitConfigurationSchema.exactOptional(),
        subMerchantData: SubMerchantDataSchema.exactOptional(),
      }),
    )
    .output(StoreSchema),
  getMerchantsMerchantIdStoresReferenceTerminalLogos: oc
    .route({
      method: 'GET',
      path: '/merchants/{merchantId}/stores/{reference}/terminalLogos',
      tags: ['Terminal settings - store level'],
      summary: 'Get the terminal logo',
      description:
        'Returns the logo that is configured for a specific payment terminal model at the store identified in the path. \nThe logo is returned as a Base64-encoded string. You need to Base64-decode the string to get the actual image file. \nThis logo applies to all terminals of the specified model under the store, unless a different logo is configured for an individual terminal.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read\n* Management API—Terminal settings read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ merchantId: z.string(), reference: z.string(), model: z.string() }))
    .output(LogoSchema),
  patchMerchantsMerchantIdStoresReferenceTerminalLogos: oc
    .route({
      method: 'PATCH',
      path: '/merchants/{merchantId}/stores/{reference}/terminalLogos',
      tags: ['Terminal settings - store level'],
      summary: 'Update the terminal logo',
      description:
        'Updates the logo that is configured for a specific payment terminal model at the store identified in the path. You can update the logo for only one terminal model at a time.\nThis logo applies to all terminals of the specified model under the store, unless a different logo is configured for an individual terminal. \n\n* To change the logo, specify the image file as a Base64-encoded string.\n* To restore the logo inherited from a higher level (merchant or company account), specify an empty logo value.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        merchantId: z.string(),
        reference: z.string(),
        model: z.string(),
        data: z
          .string()
          .max(350000)
          .meta({
            description:
              'The image file, converted to a Base64-encoded string, of the logo to be shown on the terminal.',
          })
          .exactOptional(),
      }),
    )
    .output(LogoSchema),
  getMerchantsMerchantIdStoresReferenceTerminalSettings: oc
    .route({
      method: 'GET',
      path: '/merchants/{merchantId}/stores/{reference}/terminalSettings',
      tags: ['Terminal settings - store level'],
      summary: 'Get terminal settings',
      description:
        'Returns the payment terminal settings that are configured for the store identified in the path. These settings apply to all terminals under the store unless different values are configured for an individual terminal.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read\n* Management API—Terminal settings read and write\n\nFor [sensitive terminal settings](https://docs.adyen.com/point-of-sale/automating-terminal-management/configure-terminals-api#sensitive-terminal-settings), your API credential must have the following role:\n* Management API—Terminal settings Advanced read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ merchantId: z.string(), reference: z.string() }))
    .output(TerminalSettingsSchema),
  patchMerchantsMerchantIdStoresReferenceTerminalSettings: oc
    .route({
      method: 'PATCH',
      path: '/merchants/{merchantId}/stores/{reference}/terminalSettings',
      tags: ['Terminal settings - store level'],
      summary: 'Update terminal settings',
      description:
        "Updates payment terminal settings for the store identified in the path. These settings apply to all terminals under the store, unless different values are configured for an individual terminal.\n\n* To change a parameter value, include the full object that contains the parameter, even if you don't want to change all parameters in the object.\n* To restore a parameter value inherited from a higher level, include the full object that contains the parameter, and specify an empty value for the parameter or omit the parameter.\n* Objects that are not included in the request are not updated.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read and write\n\nFor [sensitive terminal settings](https://docs.adyen.com/point-of-sale/automating-terminal-management/configure-terminals-api#sensitive-terminal-settings), your API credential must have the following role:\n* Management API—Terminal settings Advanced read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).",
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        merchantId: z.string(),
        reference: z.string(),
        cardholderReceipt: CardholderReceiptSchema.exactOptional(),
        connectivity: ConnectivitySchema.exactOptional(),
        dcc: DccSchema.exactOptional(),
        gratuities: z
          .array(GratuitySchema)
          .nullable()
          .meta({
            description:
              'Settings for tipping with or without predefined options to choose from. The maximum number of predefined options is four, or three plus the option to enter a custom tip.',
          })
          .exactOptional(),
        hardware: HardwareSchema.exactOptional(),
        homeScreen: HomeScreenSettingsSchema.exactOptional(),
        kioskMode: KioskModeSettingsSchema.exactOptional(),
        localization: LocalizationSchema.exactOptional(),
        moto: MotoSchema.exactOptional(),
        nexo: NexoSchema.exactOptional(),
        offlineProcessing: OfflineProcessingSchema.exactOptional(),
        opi: OpiSchema.exactOptional(),
        passcodes: PasscodesSchema.exactOptional(),
        payAtTable: PayAtTableSchema.exactOptional(),
        payment: PaymentSchema.exactOptional(),
        receiptOptions: ReceiptOptionsSchema.exactOptional(),
        receiptPrinting: ReceiptPrintingSchema.exactOptional(),
        refunds: RefundsSchema.exactOptional(),
        showCalculatedPercentageTippingAmount: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Show the tipping amount calculated from the percentage next to each tipping percentage option on the terminal screen, for example `10 % | 10 EUR` for a 100 EUR payment.',
          })
          .exactOptional(),
        signature: SignatureSchema.exactOptional(),
        skipTipConfirmationOnTerminal: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Skip the tip confirmation step of the Adyen payment app on the terminal. Set to **true** only if your own app that handles tipping is installed on the same terminal. If your app is not installed on the terminal, set to **false**.',
          })
          .exactOptional(),
        standalone: StandaloneSchema.exactOptional(),
        storeAndForward: StoreAndForwardSchema.exactOptional(),
        surcharge: SurchargeSchema.exactOptional(),
        tapToPay: TapToPaySchema.exactOptional(),
        terminalInstructions: TerminalInstructionsSchema.exactOptional(),
        timeouts: TimeoutsSchema.exactOptional(),
        wifiProfiles: WifiProfilesSchema.exactOptional(),
      }),
    )
    .output(TerminalSettingsSchema),
  getMerchantsMerchantIdStoresStoreId: oc
    .route({
      method: 'GET',
      path: '/merchants/{merchantId}/stores/{storeId}',
      tags: ['Account - store level'],
      summary: 'Get a store',
      description:
        'Returns the details of the store identified in the path.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Stores read\n* Management API—Stores read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ merchantId: z.string(), storeId: z.string() }))
    .output(StoreSchema),
  patchMerchantsMerchantIdStoresStoreId: oc
    .route({
      method: 'PATCH',
      path: '/merchants/{merchantId}/stores/{storeId}',
      tags: ['Account - store level'],
      summary: 'Update a store',
      description:
        'Updates the store identified in the path. You can only update some store parameters.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Stores read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        merchantId: z.string(),
        storeId: z.string(),
        address: UpdatableAddressSchema.exactOptional(),
        businessLineIds: z
          .array(z.string())
          .meta({
            description:
              'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businessLines__resParam_id) that the store is associated with.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'The description of the store.' })
          .exactOptional(),
        externalReferenceId: z
          .string()
          .meta({
            description:
              'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
          })
          .exactOptional(),
        phoneNumber: z
          .string()
          .meta({
            description:
              'The phone number of the store in [E.164](https://en.wikipedia.org/wiki/E.164) format: a plus sign (`+`), the country code, and the phone number. For example, **+13123456789**.\n\nYou can include spaces, hyphens, or brackets, such as **+1 (312) 345-6789**. We reject phone numbers that do not start with `+` and the country code, such as **3123456789** or **0031201234567**.\n\nThe phone number can be from a different country than the store address.',
          })
          .exactOptional(),
        splitConfiguration: StoreSplitConfigurationSchema.exactOptional(),
        status: z
          .enum(['active', 'closed', 'inactive'])
          .meta({
            description:
              "The status of the store. Possible values are:\n\n- **active**: This value is assigned automatically when a store is created. \n- **inactive**: The maximum [transaction limits and number of Store-and-Forward transactions](https://docs.adyen.com/point-of-sale/determine-account-structure/configure-features#payment-features) for the store are set to 0. This blocks new transactions, but captures are still possible.\n- **closed**: The terminals of the store are reassigned to the merchant inventory, so they can't process payments.\n\nYou can change the status from **active** to **inactive**, and from **inactive** to **active** or **closed**. \nOnce **closed**, a store can't be reopened.",
          })
          .exactOptional(),
        subMerchantData: SubMerchantDataSchema.exactOptional(),
      }),
    )
    .output(StoreSchema),
  getMerchantsMerchantIdTerminalLogos: oc
    .route({
      method: 'GET',
      path: '/merchants/{merchantId}/terminalLogos',
      tags: ['Terminal settings - merchant level'],
      summary: 'Get the terminal logo',
      description:
        'Returns the logo that is configured for a specific payment terminal model at the merchant account identified in the path. \nThe logo is returned as a Base64-encoded string. You need to Base64-decode the string to get the actual image file. \nThis logo applies to all terminals of the specified model under the merchant account, unless a different logo is configured at a lower level (store or individual terminal).\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read\n* Management API—Terminal settings read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ merchantId: z.string(), model: z.string() }))
    .output(LogoSchema),
  patchMerchantsMerchantIdTerminalLogos: oc
    .route({
      method: 'PATCH',
      path: '/merchants/{merchantId}/terminalLogos',
      tags: ['Terminal settings - merchant level'],
      summary: 'Update the terminal logo',
      description:
        'Updates the logo for a specific payment terminal model at the merchant account identified in the path. You can update the logo for only one terminal model at a time. \nThis logo applies to all terminals of the specified model under the merchant account, unless a different logo is configured at a lower level (store or individual terminal).\n\n* To change the logo, specify the image file as a Base64-encoded string.\n* To restore the logo inherited from the company account, specify an empty logo value.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        merchantId: z.string(),
        model: z.string(),
        data: z
          .string()
          .max(350000)
          .meta({
            description:
              'The image file, converted to a Base64-encoded string, of the logo to be shown on the terminal.',
          })
          .exactOptional(),
      }),
    )
    .output(LogoSchema),
  getMerchantsMerchantIdTerminalModels: oc
    .route({
      method: 'GET',
      path: '/merchants/{merchantId}/terminalModels',
      tags: ['Terminal orders - merchant level'],
      summary: 'Get a list of terminal models',
      description:
        'Returns the payment terminal models that the merchant account identified in the path has access to. The response includes the terminal model ID, which can be used as a query parameter when getting a list of terminals or a list of products for ordering.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ merchantId: z.string() }))
    .output(TerminalModelsResponseSchema),
  getMerchantsMerchantIdTerminalOrders: oc
    .route({
      method: 'GET',
      path: '/merchants/{merchantId}/terminalOrders',
      tags: ['Terminal orders - merchant level'],
      summary: 'Get a list of orders',
      description:
        'Returns a list of terminal products orders for the merchant account identified in the path.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        merchantId: z.string(),
        customerOrderReference: z.string().exactOptional(),
        status: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(TerminalOrdersResponseSchema),
  postMerchantsMerchantIdTerminalOrders: oc
    .route({
      method: 'POST',
      path: '/merchants/{merchantId}/terminalOrders',
      tags: ['Terminal orders - merchant level'],
      summary: 'Create an order',
      description:
        'Creates an order for payment terminal products for the merchant account identified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read and write\n>Requests to the Management API test endpoint do not create actual orders for test terminals. To order test terminals, you need to [submit a sales order](https://docs.adyen.com/point-of-sale/managing-terminals/order-terminals/#sales-order-steps) in your Customer Area.\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        merchantId: z.string(),
        billingEntityId: z
          .string()
          .meta({
            description:
              'The identification of the billing entity to use for the order. \n\n > When ordering products in Brazil, you do not need to include the `billingEntityId` in the request.',
          })
          .exactOptional(),
        customerOrderReference: z
          .string()
          .meta({ description: 'The merchant-defined purchase order reference.' })
          .exactOptional(),
        items: z
          .array(OrderItemSchema)
          .meta({ description: 'The products included in the order.' })
          .exactOptional(),
        orderType: z.string().meta({ description: 'Type of order' }).exactOptional(),
        shippingLocationId: z
          .string()
          .meta({
            description: 'The identification of the shipping location to use for the order.',
          })
          .exactOptional(),
        taxId: z
          .string()
          .meta({ description: 'The tax number of the billing entity.' })
          .exactOptional(),
      }),
    )
    .output(TerminalOrderSchema),
  getMerchantsMerchantIdTerminalOrdersOrderId: oc
    .route({
      method: 'GET',
      path: '/merchants/{merchantId}/terminalOrders/{orderId}',
      tags: ['Terminal orders - merchant level'],
      summary: 'Get an order',
      description:
        'Returns the details of the terminal products order identified in the path.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ merchantId: z.string(), orderId: z.string() }))
    .output(TerminalOrderSchema),
  patchMerchantsMerchantIdTerminalOrdersOrderId: oc
    .route({
      method: 'PATCH',
      path: '/merchants/{merchantId}/terminalOrders/{orderId}',
      tags: ['Terminal orders - merchant level'],
      summary: 'Update an order',
      description:
        'Updates the terminal products order identified in the path.\nUpdating is only possible while the order has the status **Placed**.\n\nThe request body only needs to contain what you want to change. \nHowever, to update the products in the `items` array, you must provide the entire array. For example, if the array has three items:\n To remove one item, the array must include the remaining two items. Or to add one item, the array must include all four items.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        merchantId: z.string(),
        orderId: z.string(),
        billingEntityId: z
          .string()
          .meta({
            description:
              'The identification of the billing entity to use for the order. \n\n > When ordering products in Brazil, you do not need to include the `billingEntityId` in the request.',
          })
          .exactOptional(),
        customerOrderReference: z
          .string()
          .meta({ description: 'The merchant-defined purchase order reference.' })
          .exactOptional(),
        items: z
          .array(OrderItemSchema)
          .meta({ description: 'The products included in the order.' })
          .exactOptional(),
        orderType: z.string().meta({ description: 'Type of order' }).exactOptional(),
        shippingLocationId: z
          .string()
          .meta({
            description: 'The identification of the shipping location to use for the order.',
          })
          .exactOptional(),
        taxId: z
          .string()
          .meta({ description: 'The tax number of the billing entity.' })
          .exactOptional(),
      }),
    )
    .output(TerminalOrderSchema),
  postMerchantsMerchantIdTerminalOrdersOrderIdCancel: oc
    .route({
      method: 'POST',
      path: '/merchants/{merchantId}/terminalOrders/{orderId}/cancel',
      tags: ['Terminal orders - merchant level'],
      summary: 'Cancel an order',
      description:
        'Cancels the terminal products order identified in the path.\nCancelling is only possible while the order has the status **Placed**.\nTo cancel an order, make a POST call without a request body. The response returns the full order details, but with the status changed to **Cancelled**.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ merchantId: z.string(), orderId: z.string() }))
    .output(TerminalOrderSchema),
  getMerchantsMerchantIdTerminalProducts: oc
    .route({
      method: 'GET',
      path: '/merchants/{merchantId}/terminalProducts',
      tags: ['Terminal orders - merchant level'],
      summary: 'Get a list of terminal products',
      description:
        'Returns a country-specific list of payment terminal packages and parts that the merchant account identified in the path has access to.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        merchantId: z.string(),
        country: z.string(),
        terminalModelId: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(TerminalProductsResponseSchema),
  getMerchantsMerchantIdTerminalSettings: oc
    .route({
      method: 'GET',
      path: '/merchants/{merchantId}/terminalSettings',
      tags: ['Terminal settings - merchant level'],
      summary: 'Get terminal settings',
      description:
        'Returns the payment terminal settings that are configured for the merchant account identified in the path. These settings apply to all terminals under the merchant account unless different values are configured at a lower level (store or individual terminal).\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read\n* Management API—Terminal settings read and write\n\nFor [sensitive terminal settings](https://docs.adyen.com/point-of-sale/automating-terminal-management/configure-terminals-api#sensitive-terminal-settings), your API credential must have the following role:\n* Management API—Terminal settings Advanced read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ merchantId: z.string() }))
    .output(TerminalSettingsSchema),
  patchMerchantsMerchantIdTerminalSettings: oc
    .route({
      method: 'PATCH',
      path: '/merchants/{merchantId}/terminalSettings',
      tags: ['Terminal settings - merchant level'],
      summary: 'Update terminal settings',
      description:
        "Updates payment terminal settings for the merchant account identified in the path.\nThese settings apply to all terminals under the merchant account, unless different values are configured at a lower level (store or individual terminal).\n\n* To change a parameter value, include the full object that contains the parameter, even if you don't want to change all parameters in the object.\n* To restore a parameter value inherited from a higher level, include the full object that contains the parameter, and specify an empty value for the parameter or omit the parameter.\n* Objects that are not included in the request are not updated.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read and write\n\n\n\nFor [sensitive terminal settings](https://docs.adyen.com/point-of-sale/automating-terminal-management/configure-terminals-api#sensitive-terminal-settings), your API credential must have the following role:\n* Management API—Terminal settings Advanced read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).",
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        merchantId: z.string(),
        cardholderReceipt: CardholderReceiptSchema.exactOptional(),
        connectivity: ConnectivitySchema.exactOptional(),
        dcc: DccSchema.exactOptional(),
        gratuities: z
          .array(GratuitySchema)
          .nullable()
          .meta({
            description:
              'Settings for tipping with or without predefined options to choose from. The maximum number of predefined options is four, or three plus the option to enter a custom tip.',
          })
          .exactOptional(),
        hardware: HardwareSchema.exactOptional(),
        homeScreen: HomeScreenSettingsSchema.exactOptional(),
        kioskMode: KioskModeSettingsSchema.exactOptional(),
        localization: LocalizationSchema.exactOptional(),
        moto: MotoSchema.exactOptional(),
        nexo: NexoSchema.exactOptional(),
        offlineProcessing: OfflineProcessingSchema.exactOptional(),
        opi: OpiSchema.exactOptional(),
        passcodes: PasscodesSchema.exactOptional(),
        payAtTable: PayAtTableSchema.exactOptional(),
        payment: PaymentSchema.exactOptional(),
        receiptOptions: ReceiptOptionsSchema.exactOptional(),
        receiptPrinting: ReceiptPrintingSchema.exactOptional(),
        refunds: RefundsSchema.exactOptional(),
        showCalculatedPercentageTippingAmount: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Show the tipping amount calculated from the percentage next to each tipping percentage option on the terminal screen, for example `10 % | 10 EUR` for a 100 EUR payment.',
          })
          .exactOptional(),
        signature: SignatureSchema.exactOptional(),
        skipTipConfirmationOnTerminal: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Skip the tip confirmation step of the Adyen payment app on the terminal. Set to **true** only if your own app that handles tipping is installed on the same terminal. If your app is not installed on the terminal, set to **false**.',
          })
          .exactOptional(),
        standalone: StandaloneSchema.exactOptional(),
        storeAndForward: StoreAndForwardSchema.exactOptional(),
        surcharge: SurchargeSchema.exactOptional(),
        tapToPay: TapToPaySchema.exactOptional(),
        terminalInstructions: TerminalInstructionsSchema.exactOptional(),
        timeouts: TimeoutsSchema.exactOptional(),
        wifiProfiles: WifiProfilesSchema.exactOptional(),
      }),
    )
    .output(TerminalSettingsSchema),
  getMerchantsMerchantIdUsers: oc
    .route({
      method: 'GET',
      path: '/merchants/{merchantId}/users',
      tags: ['Users - merchant level'],
      summary: 'Get a list of users',
      description:
        'Returns a list of users associated with the `merchantId` specified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Users read and write\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        merchantId: z.string(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        username: z.string().exactOptional(),
      }),
    )
    .output(ListMerchantUsersResponseSchema),
  postMerchantsMerchantIdUsers: oc
    .route({
      method: 'POST',
      path: '/merchants/{merchantId}/users',
      tags: ['Users - merchant level'],
      summary: 'Create a new user',
      description:
        'Creates a user for the `merchantId` specified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Users read and write\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        merchantId: z.string(),
        accountGroups: z
          .array(z.string())
          .meta({
            description:
              'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
          })
          .exactOptional(),
        email: z.string().meta({ description: 'The email address of the user.' }),
        loginMethod: z
          .string()
          .meta({
            description:
              'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
          })
          .exactOptional(),
        name: NameSchema,
        roles: z
          .array(z.string())
          .meta({
            description:
              'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
          })
          .exactOptional(),
        timeZoneCode: z
          .string()
          .meta({
            description:
              'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
          })
          .exactOptional(),
        username: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              "The user's email address that will be their username. Must be the same as the one in the `email` field.",
          }),
      }),
    )
    .output(CreateUserResponseSchema),
  getMerchantsMerchantIdUsersUserId: oc
    .route({
      method: 'GET',
      path: '/merchants/{merchantId}/users/{userId}',
      tags: ['Users - merchant level'],
      summary: 'Get user details',
      description:
        'Returns user details for the `userId` and the `merchantId` specified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Users read and write\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ merchantId: z.string(), userId: z.string() }))
    .output(UserSchema),
  patchMerchantsMerchantIdUsersUserId: oc
    .route({
      method: 'PATCH',
      path: '/merchants/{merchantId}/users/{userId}',
      tags: ['Users - merchant level'],
      summary: 'Update a user',
      description:
        'Updates user details for the `userId` and the `merchantId` specified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Users read and write\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        merchantId: z.string(),
        userId: z.string(),
        accountGroups: z
          .array(z.string())
          .meta({
            description:
              'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
          })
          .exactOptional(),
        active: z
          .boolean()
          .meta({
            description:
              'Sets the status of the user to active (**true**) or inactive (**false**).',
          })
          .exactOptional(),
        email: z.string().meta({ description: 'The email address of the user.' }).exactOptional(),
        loginMethod: z
          .string()
          .meta({
            description:
              'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
          })
          .exactOptional(),
        name: Name2Schema.exactOptional(),
        roles: z
          .array(z.string())
          .meta({
            description:
              'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
          })
          .exactOptional(),
        timeZoneCode: z
          .string()
          .meta({
            description:
              'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
          })
          .exactOptional(),
      }),
    )
    .output(UserSchema),
  getMerchantsMerchantIdWebhooks: oc
    .route({
      method: 'GET',
      path: '/merchants/{merchantId}/webhooks',
      tags: ['Webhooks - merchant level'],
      summary: 'List all webhooks',
      description:
        'Lists all webhook configurations for the merchant account.\n\n> This call does not return webhook configurations for the company account to which the specified merchant account belongs. You can see these in your Customer Area under **Developers** > **Webhooks**.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Webhooks read\n* Management API—Webhooks read and write',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        merchantId: z.string(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(ListWebhooksResponseSchema),
  postMerchantsMerchantIdWebhooks: oc
    .route({
      method: 'POST',
      path: '/merchants/{merchantId}/webhooks',
      tags: ['Webhooks - merchant level'],
      summary: 'Set up a webhook',
      description:
        'Subscribe to receive webhook notifications about events related to your merchant account. You can add basic authentication to make sure the data is secure.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Webhooks read and write',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        merchantId: z.string(),
        acceptsExpiredCertificate: z
          .boolean()
          .meta({
            description:
              'Indicates if expired SSL certificates are accepted. Default value: **false**.',
          })
          .exactOptional(),
        acceptsSelfSignedCertificate: z
          .boolean()
          .meta({
            description:
              'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
          })
          .exactOptional(),
        acceptsUntrustedRootCertificate: z
          .boolean()
          .meta({
            description:
              'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
          })
          .exactOptional(),
        active: z
          .boolean()
          .meta({
            description:
              'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
          }),
        additionalSettings: AdditionalSettingsSchema.exactOptional(),
        communicationFormat: z
          .enum(['http', 'json', 'soap'])
          .meta({
            description:
              'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
            examples: ['soap'],
          }),
        description: z
          .string()
          .meta({ description: 'Your description for this webhook configuration.' })
          .exactOptional(),
        encryptionProtocol: z
          .enum(['HTTP', 'TLSv1.2', 'TLSv1.3'])
          .meta({
            description:
              'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
            examples: ['TLSv1.2'],
          })
          .exactOptional(),
        networkType: z
          .enum(['local', 'public'])
          .meta({
            description:
              'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
          })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: 'Password to access the webhook URL.' })
          .exactOptional(),
        populateSoapActionHeader: z
          .boolean()
          .meta({
            description:
              'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'The type of webhook that is being created. Possible values are:\n\n- **standard**\n- **account-settings-notification**\n- **banktransfer-notification**\n- **boletobancario-notification**\n- **directdebit-notification**\n- **ach-notification-of-change-notification**\n- **direct-debit-notice-of-change-notification**\n- **pending-notification**\n- **ideal-notification**\n- **ideal-pending-notification**\n- **report-notification**\n- **rreq-notification**\n- **terminal-settings**\n- **terminal-boarding**\n\nFind out more about [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes) and [other types of webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#other-webhooks).',
          }),
        url: z
          .string()
          .meta({
            description:
              'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
            examples: ['http://www.adyen.com'],
          }),
        username: z
          .string()
          .max(255)
          .meta({ description: 'Username to access the webhook URL.' })
          .exactOptional(),
      }),
    )
    .output(WebhookSchema),
  getMerchantsMerchantIdWebhooksWebhookId: oc
    .route({
      method: 'GET',
      path: '/merchants/{merchantId}/webhooks/{webhookId}',
      tags: ['Webhooks - merchant level'],
      summary: 'Get a webhook',
      description:
        'Returns the configuration for the webhook identified in the path.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Webhooks read\n* Management API—Webhooks read and write',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ merchantId: z.string(), webhookId: z.string() }))
    .output(WebhookSchema),
  deleteMerchantsMerchantIdWebhooksWebhookId: oc
    .route({
      method: 'DELETE',
      path: '/merchants/{merchantId}/webhooks/{webhookId}',
      tags: ['Webhooks - merchant level'],
      summary: 'Remove a webhook',
      description:
        'Remove the configuration for the webhook identified in the path.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Webhooks read and write',
      successStatus: 204,
      successDescription:
        'No Content - look at the actual response code for the status of the request. ',
    })
    .input(z.object({ merchantId: z.string(), webhookId: z.string() })),
  patchMerchantsMerchantIdWebhooksWebhookId: oc
    .route({
      method: 'PATCH',
      path: '/merchants/{merchantId}/webhooks/{webhookId}',
      tags: ['Webhooks - merchant level'],
      summary: 'Update a webhook',
      description:
        'Make changes to the configuration of the webhook identified in the path. The request contains the new values you want to have in the webhook configuration. The response contains the full configuration for the webhook, which includes the new values from the request.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Webhooks read and write',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        merchantId: z.string(),
        webhookId: z.string(),
        acceptsExpiredCertificate: z
          .boolean()
          .meta({
            description:
              'Indicates if expired SSL certificates are accepted. Default value: **false**.',
          })
          .exactOptional(),
        acceptsSelfSignedCertificate: z
          .boolean()
          .meta({
            description:
              'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
          })
          .exactOptional(),
        acceptsUntrustedRootCertificate: z
          .boolean()
          .meta({
            description:
              'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
          })
          .exactOptional(),
        active: z
          .boolean()
          .meta({
            description:
              'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
          })
          .exactOptional(),
        additionalSettings: AdditionalSettingsSchema.exactOptional(),
        communicationFormat: z
          .enum(['http', 'json', 'soap'])
          .meta({
            description:
              'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
            examples: ['soap'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Your description for this webhook configuration.' })
          .exactOptional(),
        encryptionProtocol: z
          .enum(['HTTP', 'TLSv1.2', 'TLSv1.3'])
          .meta({
            description:
              'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
            examples: ['TLSv1.2'],
          })
          .exactOptional(),
        networkType: z
          .enum(['local', 'public'])
          .meta({
            description:
              'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
          })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: 'Password to access the webhook URL.' })
          .exactOptional(),
        populateSoapActionHeader: z
          .boolean()
          .meta({
            description:
              'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
            examples: ['http://www.adyen.com'],
          })
          .exactOptional(),
        username: z
          .string()
          .max(255)
          .meta({ description: 'Username to access the webhook URL.' })
          .exactOptional(),
      }),
    )
    .output(WebhookSchema),
  postMerchantsMerchantIdWebhooksWebhookIdGenerateHmac: oc
    .route({
      method: 'POST',
      path: '/merchants/{merchantId}/webhooks/{webhookId}/generateHmac',
      tags: ['Webhooks - merchant level'],
      summary: 'Generate an HMAC key',
      description:
        'Returns an [HMAC key](https://en.wikipedia.org/wiki/HMAC) for the webhook identified in the path. This key allows you to check the integrity and the origin of the notifications you receive.By creating an HMAC key, you start receiving [HMAC-signed notifications](https://docs.adyen.com/development-resources/webhooks/verify-hmac-signatures#enable-hmac-signatures) from Adyen. Find out more about how to [verify HMAC signatures](https://docs.adyen.com/development-resources/webhooks/verify-hmac-signatures).\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Webhooks read and write',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ merchantId: z.string(), webhookId: z.string() }))
    .output(GenerateHmacKeyResponseSchema),
  postMerchantsMerchantIdWebhooksWebhookIdTest: oc
    .route({
      method: 'POST',
      path: '/merchants/{merchantId}/webhooks/{webhookId}/test',
      tags: ['Webhooks - merchant level'],
      summary: 'Test a webhook',
      description:
        'Sends sample notifications to test if the webhook is set up correctly.\n\nWe send four test notifications for each event code you choose. They cover success and failure scenarios for the hard-coded currencies EUR and GBP, regardless of the currencies configured in the merchant accounts. For custom notifications, we only send the specified custom notification.\n\nThe response describes the result of the test. The `status` field tells you if the test was successful or not. You can use the other fields to troubleshoot unsuccessful tests.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Webhooks read and write',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        merchantId: z.string(),
        webhookId: z.string(),
        notification: CustomNotificationSchema.exactOptional(),
        types: z
          .array(z.string())
          .meta({
            description:
              'List of event codes for which to send test notifications. Only the webhook types below are supported. \n\nPossible values if webhook `type`: **standard**:\n\n* **AUTHORISATION**\n* **CHARGEBACK_REVERSED**\n* **ORDER_CLOSED**\n* **ORDER_OPENED**\n* **PAIDOUT_REVERSED**\n* **PAYOUT_THIRDPARTY**\n* **REFUNDED_REVERSED**\n* **REFUND_WITH_DATA**\n* **REPORT_AVAILABLE**\n* **CUSTOM** - set your custom notification fields in the [`notification`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookId}/test__reqParam_notification) object.\n\nPossible values if webhook `type`: **banktransfer-notification**:\n\n* **PENDING**\n\nPossible values if webhook `type`: **report-notification**:\n\n* **REPORT_AVAILABLE**\n\nPossible values if webhook `type`: **ideal-notification**:\n\n* **AUTHORISATION**\n\nPossible values if webhook `type`: **pending-notification**:\n\n* **PENDING**\n',
          })
          .exactOptional(),
      }),
    )
    .output(TestWebhookResponseSchema),
  getStores: oc
    .route({
      method: 'GET',
      path: '/stores',
      tags: ['Account - store level'],
      summary: 'Get a list of stores',
      description:
        'Returns a list of stores. The list is grouped into pages as defined by the query parameters.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Stores read\n* Management API—Stores read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        reference: z.string().exactOptional(),
        merchantId: z.string().exactOptional(),
      }),
    )
    .output(ListStoresResponseSchema),
  postStores: oc
    .route({
      method: 'POST',
      path: '/stores',
      tags: ['Account - store level'],
      summary: 'Create a store',
      description:
        'Creates a store for the merchant account specified in the request.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Stores read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(StoreCreationWithMerchantCodeRequestSchema)
    .output(StoreSchema),
  getStoresStoreId: oc
    .route({
      method: 'GET',
      path: '/stores/{storeId}',
      tags: ['Account - store level'],
      summary: 'Get a store',
      description:
        'Returns the details of the store identified in the path.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Stores read\n* Management API—Stores read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ storeId: z.string() }))
    .output(StoreSchema),
  patchStoresStoreId: oc
    .route({
      method: 'PATCH',
      path: '/stores/{storeId}',
      tags: ['Account - store level'],
      summary: 'Update a store',
      description:
        'Updates the store identified in the path.\nYou can only update some store parameters.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Stores read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        storeId: z.string(),
        address: UpdatableAddressSchema.exactOptional(),
        businessLineIds: z
          .array(z.string())
          .meta({
            description:
              'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businessLines__resParam_id) that the store is associated with.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'The description of the store.' })
          .exactOptional(),
        externalReferenceId: z
          .string()
          .meta({
            description:
              'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
          })
          .exactOptional(),
        phoneNumber: z
          .string()
          .meta({
            description:
              'The phone number of the store in [E.164](https://en.wikipedia.org/wiki/E.164) format: a plus sign (`+`), the country code, and the phone number. For example, **+13123456789**.\n\nYou can include spaces, hyphens, or brackets, such as **+1 (312) 345-6789**. We reject phone numbers that do not start with `+` and the country code, such as **3123456789** or **0031201234567**.\n\nThe phone number can be from a different country than the store address.',
          })
          .exactOptional(),
        splitConfiguration: StoreSplitConfigurationSchema.exactOptional(),
        status: z
          .enum(['active', 'closed', 'inactive'])
          .meta({
            description:
              "The status of the store. Possible values are:\n\n- **active**: This value is assigned automatically when a store is created. \n- **inactive**: The maximum [transaction limits and number of Store-and-Forward transactions](https://docs.adyen.com/point-of-sale/determine-account-structure/configure-features#payment-features) for the store are set to 0. This blocks new transactions, but captures are still possible.\n- **closed**: The terminals of the store are reassigned to the merchant inventory, so they can't process payments.\n\nYou can change the status from **active** to **inactive**, and from **inactive** to **active** or **closed**. \nOnce **closed**, a store can't be reopened.",
          })
          .exactOptional(),
        subMerchantData: SubMerchantDataSchema.exactOptional(),
      }),
    )
    .output(StoreSchema),
  getStoresStoreIdTerminalLogos: oc
    .route({
      method: 'GET',
      path: '/stores/{storeId}/terminalLogos',
      tags: ['Terminal settings - store level'],
      summary: 'Get the terminal logo',
      description:
        'Returns the logo that is configured for a specific payment terminal model at the store identified in the path. \nThe logo is returned as a Base64-encoded string. You need to Base64-decode the string to get the actual image file. \nThis logo applies to all terminals of that model under the store unless a different logo is configured for an individual terminal.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read\n* Management API—Terminal settings read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ storeId: z.string(), model: z.string() }))
    .output(LogoSchema),
  patchStoresStoreIdTerminalLogos: oc
    .route({
      method: 'PATCH',
      path: '/stores/{storeId}/terminalLogos',
      tags: ['Terminal settings - store level'],
      summary: 'Update the terminal logo',
      description:
        'Updates the logo that is configured for a specific payment terminal model at the store identified in the path. You can update the logo for only one terminal model at a time.\nThis logo applies to all terminals of the specified model under the store, unless a different logo is configured for an individual terminal. \n\n* To change the logo, specify the image file as a Base64-encoded string.\n* To restore the logo inherited from a higher level (merchant or company account), specify an empty logo value.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        storeId: z.string(),
        model: z.string(),
        data: z
          .string()
          .max(350000)
          .meta({
            description:
              'The image file, converted to a Base64-encoded string, of the logo to be shown on the terminal.',
          })
          .exactOptional(),
      }),
    )
    .output(LogoSchema),
  getStoresStoreIdTerminalSettings: oc
    .route({
      method: 'GET',
      path: '/stores/{storeId}/terminalSettings',
      tags: ['Terminal settings - store level'],
      summary: 'Get terminal settings',
      description:
        'Returns the payment terminal settings that are configured for the store identified in the path. These settings apply to all terminals under the store unless different values are configured for an individual terminal.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read\n* Management API—Terminal settings read and write\n\nFor [sensitive terminal settings](https://docs.adyen.com/point-of-sale/automating-terminal-management/configure-terminals-api#sensitive-terminal-settings), your API credential must have the following role:\n* Management API—Terminal settings Advanced read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ storeId: z.string() }))
    .output(TerminalSettingsSchema),
  patchStoresStoreIdTerminalSettings: oc
    .route({
      method: 'PATCH',
      path: '/stores/{storeId}/terminalSettings',
      tags: ['Terminal settings - store level'],
      summary: 'Update terminal settings',
      description:
        "Updates payment terminal settings for the store identified in the path. These settings apply to all terminals under the store, unless different values are configured for an individual terminal.\n\n* To change a parameter value, include the full object that contains the parameter, even if you don't want to change all parameters in the object.\n* To restore a parameter value inherited from a higher level, include the full object that contains the parameter, and specify an empty value for the parameter or omit the parameter.\n* Objects that are not included in the request are not updated.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read and write\n\nFor [sensitive terminal settings](https://docs.adyen.com/point-of-sale/automating-terminal-management/configure-terminals-api#sensitive-terminal-settings), your API credential must have the following role:\n* Management API—Terminal settings Advanced read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).",
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        storeId: z.string(),
        cardholderReceipt: CardholderReceiptSchema.exactOptional(),
        connectivity: ConnectivitySchema.exactOptional(),
        dcc: DccSchema.exactOptional(),
        gratuities: z
          .array(GratuitySchema)
          .nullable()
          .meta({
            description:
              'Settings for tipping with or without predefined options to choose from. The maximum number of predefined options is four, or three plus the option to enter a custom tip.',
          })
          .exactOptional(),
        hardware: HardwareSchema.exactOptional(),
        homeScreen: HomeScreenSettingsSchema.exactOptional(),
        kioskMode: KioskModeSettingsSchema.exactOptional(),
        localization: LocalizationSchema.exactOptional(),
        moto: MotoSchema.exactOptional(),
        nexo: NexoSchema.exactOptional(),
        offlineProcessing: OfflineProcessingSchema.exactOptional(),
        opi: OpiSchema.exactOptional(),
        passcodes: PasscodesSchema.exactOptional(),
        payAtTable: PayAtTableSchema.exactOptional(),
        payment: PaymentSchema.exactOptional(),
        receiptOptions: ReceiptOptionsSchema.exactOptional(),
        receiptPrinting: ReceiptPrintingSchema.exactOptional(),
        refunds: RefundsSchema.exactOptional(),
        showCalculatedPercentageTippingAmount: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Show the tipping amount calculated from the percentage next to each tipping percentage option on the terminal screen, for example `10 % | 10 EUR` for a 100 EUR payment.',
          })
          .exactOptional(),
        signature: SignatureSchema.exactOptional(),
        skipTipConfirmationOnTerminal: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Skip the tip confirmation step of the Adyen payment app on the terminal. Set to **true** only if your own app that handles tipping is installed on the same terminal. If your app is not installed on the terminal, set to **false**.',
          })
          .exactOptional(),
        standalone: StandaloneSchema.exactOptional(),
        storeAndForward: StoreAndForwardSchema.exactOptional(),
        surcharge: SurchargeSchema.exactOptional(),
        tapToPay: TapToPaySchema.exactOptional(),
        terminalInstructions: TerminalInstructionsSchema.exactOptional(),
        timeouts: TimeoutsSchema.exactOptional(),
        wifiProfiles: WifiProfilesSchema.exactOptional(),
      }),
    )
    .output(TerminalSettingsSchema),
  getTerminals: oc
    .route({
      method: 'GET',
      path: '/terminals',
      tags: ['Terminals - terminal level'],
      summary: 'Get a list of terminals',
      description:
        'Returns the payment terminals that the API credential has access to and that match the query parameters. \nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API — Terminal actions read\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        searchQuery: z.string().exactOptional(),
        otpQuery: z.string().exactOptional(),
        countries: z.string().exactOptional(),
        merchantIds: z.string().exactOptional(),
        storeIds: z.string().exactOptional(),
        brandModels: z.string().exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(ListTerminalsResponseSchema),
  postTerminalsScheduleActions: oc
    .route({
      method: 'POST',
      path: '/terminals/scheduleActions',
      tags: ['Terminal actions - terminal level'],
      summary: 'Create a terminal action',
      description:
        'Schedules a [terminal action](https://docs.adyen.com/point-of-sale/automating-terminal-management/terminal-actions-api) by specifying the action and the terminals that the action must be applied to. \n\nThe following restrictions apply:\n* You can schedule only one action at a time. For example, to install a new app version and remove an old app version, you have to make two API requests. \n* The maximum number of terminals in a request is **100**. For example, to apply an action to 250 terminals, you have to divide the terminals over three API requests. \n* If there is an error with one or more terminal IDs in the request, the action is scheduled for none of the terminals. You need to fix the error and try again. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal actions read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(ScheduleTerminalActionsRequestSchema)
    .output(ScheduleTerminalActionsResponseSchema),
  postTerminalsTerminalIdReassign: oc
    .route({
      method: 'POST',
      path: '/terminals/{terminalId}/reassign',
      tags: ['Terminals - terminal level'],
      summary: 'Reassign a terminal',
      description:
        'Reassigns a payment terminal to a company account, merchant account, merchant account inventory, or a store.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Assign Terminal\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription:
        'No Content - look at the actual response code for the status of the request. ',
    })
    .input(
      z.object({
        terminalId: z.string(),
        companyId: z
          .string()
          .meta({
            description:
              'The unique identifier of the company account to which the terminal is reassigned.',
          })
          .exactOptional(),
        inventory: z
          .boolean()
          .meta({
            description:
              'Must be specified when reassigning terminals to a merchant account:\n\n- If set to **true**, reassigns terminals to the inventory of the merchant account and the terminals cannot process transactions.\n\n- If set to **false**, reassigns terminals directly to the merchant account and the terminals can process transactions.',
          })
          .exactOptional(),
        merchantId: z
          .string()
          .meta({
            description:
              'The unique identifier of the merchant account to which the terminal is reassigned. When reassigning terminals to a merchant account, you must specify the `inventory` field.',
          })
          .exactOptional(),
        storeId: z
          .string()
          .meta({
            description: 'The unique identifier of the store to which the terminal is reassigned.',
          })
          .exactOptional(),
      }),
    ),
  getTerminalsTerminalIdTerminalLogos: oc
    .route({
      method: 'GET',
      path: '/terminals/{terminalId}/terminalLogos',
      tags: ['Terminal settings - terminal level'],
      summary: 'Get the terminal logo',
      description:
        'Returns the logo that is configured for the payment terminal identified in the path.\nThe logo is returned as a Base64-encoded string. You need to Base64-decode the string to get the actual image file.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read\n* Management API—Terminal settings read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ terminalId: z.string() }))
    .output(LogoSchema),
  patchTerminalsTerminalIdTerminalLogos: oc
    .route({
      method: 'PATCH',
      path: '/terminals/{terminalId}/terminalLogos',
      tags: ['Terminal settings - terminal level'],
      summary: 'Update the logo',
      description:
        'Updates the logo for the payment terminal identified in the path.\n\n* To change the logo, specify the image file as a Base64-encoded string.\n* To restore the logo inherited from a higher level (store, merchant account, or company account), specify an empty logo value.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        terminalId: z.string(),
        data: z
          .string()
          .max(350000)
          .meta({
            description:
              'The image file, converted to a Base64-encoded string, of the logo to be shown on the terminal.',
          })
          .exactOptional(),
      }),
    )
    .output(LogoSchema),
  getTerminalsTerminalIdTerminalSettings: oc
    .route({
      method: 'GET',
      path: '/terminals/{terminalId}/terminalSettings',
      tags: ['Terminal settings - terminal level'],
      summary: 'Get terminal settings',
      description:
        'Returns the settings that are configured for the payment terminal identified in the path.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read\n* Management API—Terminal settings read and write\n\nFor [sensitive terminal settings](https://docs.adyen.com/point-of-sale/automating-terminal-management/configure-terminals-api#sensitive-terminal-settings), your API credential must have the following role:\n* Management API—Terminal settings Advanced read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ terminalId: z.string() }))
    .output(TerminalSettingsSchema),
  patchTerminalsTerminalIdTerminalSettings: oc
    .route({
      method: 'PATCH',
      path: '/terminals/{terminalId}/terminalSettings',
      tags: ['Terminal settings - terminal level'],
      summary: 'Update terminal settings',
      description:
        "Updates the settings that are configured for the payment terminal identified in the path.\n\n* To change a parameter value, include the full object that contains the parameter, even if you don't want to change all parameters in the object.\n* To restore a parameter value inherited from a higher level, include the full object that contains the parameter, and specify an empty value for the parameter or omit the parameter.\n* Objects that are not included in the request are not updated.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read and write\n\nFor [sensitive terminal settings](https://docs.adyen.com/point-of-sale/automating-terminal-management/configure-terminals-api#sensitive-terminal-settings), your API credential must have the following role:\n* Management API—Terminal settings Advanced read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).",
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        terminalId: z.string(),
        cardholderReceipt: CardholderReceiptSchema.exactOptional(),
        connectivity: ConnectivitySchema.exactOptional(),
        dcc: DccSchema.exactOptional(),
        gratuities: z
          .array(GratuitySchema)
          .nullable()
          .meta({
            description:
              'Settings for tipping with or without predefined options to choose from. The maximum number of predefined options is four, or three plus the option to enter a custom tip.',
          })
          .exactOptional(),
        hardware: HardwareSchema.exactOptional(),
        homeScreen: HomeScreenSettingsSchema.exactOptional(),
        kioskMode: KioskModeSettingsSchema.exactOptional(),
        localization: LocalizationSchema.exactOptional(),
        moto: MotoSchema.exactOptional(),
        nexo: NexoSchema.exactOptional(),
        offlineProcessing: OfflineProcessingSchema.exactOptional(),
        opi: OpiSchema.exactOptional(),
        passcodes: PasscodesSchema.exactOptional(),
        payAtTable: PayAtTableSchema.exactOptional(),
        payment: PaymentSchema.exactOptional(),
        receiptOptions: ReceiptOptionsSchema.exactOptional(),
        receiptPrinting: ReceiptPrintingSchema.exactOptional(),
        refunds: RefundsSchema.exactOptional(),
        showCalculatedPercentageTippingAmount: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Show the tipping amount calculated from the percentage next to each tipping percentage option on the terminal screen, for example `10 % | 10 EUR` for a 100 EUR payment.',
          })
          .exactOptional(),
        signature: SignatureSchema.exactOptional(),
        skipTipConfirmationOnTerminal: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Skip the tip confirmation step of the Adyen payment app on the terminal. Set to **true** only if your own app that handles tipping is installed on the same terminal. If your app is not installed on the terminal, set to **false**.',
          })
          .exactOptional(),
        standalone: StandaloneSchema.exactOptional(),
        storeAndForward: StoreAndForwardSchema.exactOptional(),
        surcharge: SurchargeSchema.exactOptional(),
        tapToPay: TapToPaySchema.exactOptional(),
        terminalInstructions: TerminalInstructionsSchema.exactOptional(),
        timeouts: TimeoutsSchema.exactOptional(),
        wifiProfiles: WifiProfilesSchema.exactOptional(),
      }),
    )
    .output(TerminalSettingsSchema),
  postCompaniesCompanyIdCampaignManagement: oc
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
      z.object({
        companyId: z.string(),
        accountHolderIds: z
          .array(z.string())
          .meta({
            description:
              'The unique identifiers of the account holders associated with the donation campaign.',
          })
          .exactOptional(),
        inPerson: InPersonDonationSettingsSchema.exactOptional(),
        name: z.string().min(1).meta({ description: 'The name of the donation campaign.' }),
        nonprofitCauseId: z
          .string()
          .min(1)
          .meta({
            description: 'The unique identifier of the nonprofit cause that the campaign supports.',
          }),
        online: OnlineDonationSettingsSchema.exactOptional(),
      }),
    )
    .output(DonationCampaignSchema),
  getCompaniesCompanyIdCampaignManagementAccountHoldersAccountHolderId: oc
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
      z.object({
        companyId: z.string(),
        accountHolderId: z.string(),
        status: z.string().exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(ListDonationCampaignsResponseSchema),
  deleteCompaniesCompanyIdCampaignManagementDonationCampaignId: oc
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
    .input(z.object({ companyId: z.string(), donationCampaignId: z.string() })),
  patchCompaniesCompanyIdCampaignManagementDonationCampaignId: oc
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
      z.object({
        companyId: z.string(),
        donationCampaignId: z.string(),
        accountHolderIds: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'The unique identifiers of the account holders associated with the donation campaign.',
          })
          .exactOptional(),
        inPerson: z
          .xor([InPersonDonationSettingsUpdateSchema, z.null()])
          .meta({
            description: 'The settings for in-person donations collected as part of the campaign.',
          })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .meta({ description: 'The name of the donation campaign.' })
          .exactOptional(),
        online: z
          .xor([OnlineDonationSettingsUpdateSchema, z.null()])
          .meta({
            description: 'The settings for online donations collected as part of the campaign.',
          })
          .exactOptional(),
      }),
    )
    .output(DonationCampaignSchema),
  postCompaniesCompanyIdCampaignManagementDonationCampaignIdStatusStatus: oc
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
      z.object({
        companyId: z.string(),
        donationCampaignId: z.string(),
        status: CampaignStatusTransitionSchema,
      }),
    )
    .output(DonationCampaignSchema),
  getCompaniesCompanyIdClientCertificates: oc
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
      z.object({
        companyId: z
          .string()
          .min(1)
          .meta({ description: 'The unique identifier of the company account.' }),
      }),
    )
    .output(CertificateSearchResponseSchema),
  postCompaniesCompanyIdClientCertificates: oc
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
      z.object({
        companyId: z
          .string()
          .min(1)
          .meta({ description: 'The unique identifier of the company account.' }),
        apiCredential: z
          .string()
          .min(1)
          .meta({
            description:
              "The API Credential that you want to use this certificate with, in the format 'ws_*@Company.*'.\nNOTE: You must assign the DN on that specified API credential with the one from the generated client certificate. Accomplish this either through the Customer Area API Credential page or the PATCH endpoint for apiCredentials\n",
          }),
        certificateSigningRequest: z
          .string()
          .min(1)
          .meta({
            description:
              'Certificate signing request. Must be a Base64-encoded DER string. Only the public key is enrolled; see the enroll operation for subject handling.',
          }),
      }),
    )
    .output(ClientCertificateWithChainSchema),
  postCompaniesCompanyIdNonprofits: oc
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
      z.object({
        companyId: z.string(),
        searchTerm: z.string().min(1).max(100).exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        goal: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        accountHolderIds: z
          .array(z.string())
          .min(1)
          .meta({
            description:
              'The unique identifiers of the account holders to be included in a donation campaign.',
          }),
      }),
    )
    .output(ListNonprofitsResponseSchema),
  getCompaniesCompanyIdTerminalThemes: oc
    .route({
      method: 'GET',
      path: '/companies/{companyId}/terminalThemes',
      tags: ['Terminal themes - company level'],
      summary: 'List terminal themes',
      description:
        'Returns a paginated list of terminal themes for the company specified in the path and all the associated merchant accounts. The response provides only the metadata of the themes. Assets (images and videos) are not included. To obtain the URLs for the assets of a specific theme, make a GET request to the `/companies/{companyId}/terminalThemes/{id}` endpoint.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions): \n- Management API - Terminal themes read and write',
    })
    .input(
      z.object({
        companyId: z.string(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(10000),
          )
          .default(1)
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(ListThemesResponseSchema),
  postCompaniesCompanyIdTerminalThemes: oc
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
      z.object({
        companyId: z.string(),
        mode: ThemeModeSchema,
        name: z
          .string()
          .min(0)
          .max(255)
          .meta({
            description:
              'The name of the theme. Must be unique within the account specified in the path. Maximum 255 characters.',
          }),
      }),
    )
    .output(CreateThemeResponseSchema),
  postCompaniesCompanyIdTerminalThemesUnapply: oc
    .route({
      method: 'POST',
      path: '/companies/{companyId}/terminalThemes/unapply',
      tags: ['Terminal themes - company level'],
      summary: 'Unapply a terminal theme',
      description:
        'Resets the theme assignment for the company specified in the path. The terminals under this company will switch to the default Adyen theme. However, if a custom theme is applied at a lower level (merchant account, store, or individual terminal) those terminals continue to use their current theme.\n\nThe theme itself remains unchanged and is not deleted. \n\nIf no custom theme is currently applied to the company, this request returns a **200 OK** response without error. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions): \n- Management API - Terminal themes read and write',
    })
    .input(z.object({ companyId: z.string() })),
  getCompaniesCompanyIdTerminalThemesId: oc
    .route({
      method: 'GET',
      path: '/companies/{companyId}/terminalThemes/{id}',
      tags: ['Terminal themes - company level'],
      summary: 'Get a terminal theme',
      description:
        'Returns the details of the terminal theme specified in the path. The response includes the metadata of the theme and the content delivery network (CDN) URLs for all assets that have been added to the theme. \nThe URL for the logo of the theme will lead to the Adyen logo if the theme is not associated with the permission to customize terminal logos. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions): \n- Management API - Terminal themes read and write',
    })
    .input(z.object({ companyId: z.string(), id: z.string() }))
    .output(ThemeWithAssetDetailsSchema),
  deleteCompaniesCompanyIdTerminalThemesId: oc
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
    .input(z.object({ companyId: z.string(), id: z.string() })),
  patchCompaniesCompanyIdTerminalThemesId: oc
    .route({
      method: 'PATCH',
      path: '/companies/{companyId}/terminalThemes/{id}',
      tags: ['Terminal themes - company level'],
      summary: 'Update the metadata of a terminal theme',
      description:
        'Changes the metadata, consisting of the name and dark or light mode, of the terminal theme specified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions):\n- Management API - Terminal themes read and write',
    })
    .input(
      z.object({
        companyId: z.string(),
        id: z.string(),
        mode: z
          .enum(['dark', 'light'])
          .meta({ description: 'The terminal display mode. Possible values: **dark**, **light**.' })
          .exactOptional(),
        name: z
          .string()
          .nullable()
          .meta({
            description:
              'The name of the theme. Must be unique per account within the same company context.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateThemeResponseSchema),
  postCompaniesCompanyIdTerminalThemesIdApply: oc
    .route({
      method: 'POST',
      path: '/companies/{companyId}/terminalThemes/{id}/apply',
      tags: ['Terminal themes - company level'],
      summary: 'Apply a terminal theme',
      description:
        'Applies the terminal theme specified by its ID to all Android terminals under this company, unless a different theme is applied at a lower level (merchant account, store, or individual terminal).\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions):\n- Management API - Terminal themes read and write',
    })
    .input(z.object({ companyId: z.string(), id: z.string() })),
  postCompaniesCompanyIdTerminalThemesIdAssets: oc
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
      z.object({
        companyId: z.string(),
        id: z.string(),
        type: z.enum([
          'logo',
          'homeScreen',
          'idleScreen',
          'afterPaymentScreen',
          'shopperEngagementScreen',
        ]),
        model: z.enum([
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
    .output(ThemeAssetSchema),
  deleteCompaniesCompanyIdTerminalThemesIdAssets: oc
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
      z.object({
        companyId: z.string(),
        id: z.string(),
        type: z.enum([
          'logo',
          'homeScreen',
          'idleScreen',
          'afterPaymentScreen',
          'shopperEngagementScreen',
        ]),
        model: z.enum([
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
    ),
  postCompaniesCompanyIdTerminalThemesIdAssetsReplace: oc
    .route({
      method: 'POST',
      path: '/companies/{companyId}/terminalThemes/{id}/assets/replace',
      tags: ['Terminal themes - company level'],
      summary: 'Replace a theme asset',
      description:
        "Replaces an existing image or video (an 'asset') of a terminal theme owned by the company specified in the path. This endpoint is [rate limited](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).\\n\\n\"\nAn asset is used for a specific screen type or screen element, and a specific Android \nterminal model. You must specify this using the query parameters `type` and `model`. \nThe asset binary itself is uploaded as multipart/form-data with a single file part \ncalled `file`, which must declare one of the following supported Content-Type values:\n\n- **image/svg+xml**: only for the combination `type` **logo** with `model` **All**.\n- **video/mp4** or **video/quicktime**: for all `model` values except **All**.\n- **image/jpeg** (or **image/jpg**): for all `model` values except **All**.\n- **image/png**: for all `model` values except **All**.\n- **image/gif**: for all `model` values except **SFO1** and **M450**.\nThe maximum size of the asset depends on the terminal model: 100 MB for `model` **SFO1** \nand **M450**, or 10 MB for all other `model` values.\n\nYou can upload an asset using this endpoint if the theme already has an asset with the specified combination of `type` and `model`. If that is not the case, the request fails and you need to use the endpoint `/companies/{companyId}/terminalThemes/{id}/assets` instead.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions): \n- Management API - Terminal themes read and write",
    })
    .input(
      z.object({
        companyId: z.string(),
        id: z.string(),
        type: z.enum([
          'logo',
          'homeScreen',
          'idleScreen',
          'afterPaymentScreen',
          'shopperEngagementScreen',
        ]),
        model: z.enum([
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
    .output(ThemeAssetSchema),
  getMerchantsMerchantIdTerminalThemes: oc
    .route({
      method: 'GET',
      path: '/merchants/{merchantId}/terminalThemes',
      tags: ['Terminal themes - merchant level'],
      summary: 'List terminal themes',
      description:
        'Returns a paginated list of terminal themes for the merchant account specified in the path. The response provides only the metadata of the themes. Assets (images and videos) are not included. To get the URLs for the assets of a specific theme, make a GET request to the `/merchants/{merchantId}/terminalThemes/{id}` endpoint \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions): \n- Management API - Terminal themes read and write',
    })
    .input(
      z.object({
        merchantId: z.string(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(10000),
          )
          .default(1)
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(ListThemesResponseSchema),
  postMerchantsMerchantIdTerminalThemes: oc
    .route({
      method: 'POST',
      path: '/merchants/{merchantId}/terminalThemes',
      tags: ['Terminal themes - merchant level'],
      summary: 'Create a terminal theme',
      description:
        'Creates a terminal theme for the merchant account specified in the path, to customize screens shown on Android payment terminals. This request only creates a basic theme with a name and a dark or light mode. We refer to this as the metadata of the theme. \n\nNext steps are to add terminal model-specific assets (images or videos) to the theme, and to apply (activate) the theme. \n\nThe theme name must be unique for the merchant account; other accounts can have a theme with the same name. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions):\n- Management API - Terminal themes read and write',
      successStatus: 201,
    })
    .input(
      z.object({
        merchantId: z.string(),
        mode: ThemeModeSchema,
        name: z
          .string()
          .min(0)
          .max(255)
          .meta({
            description:
              'The name of the theme. Must be unique within the account specified in the path. Maximum 255 characters.',
          }),
      }),
    )
    .output(CreateThemeResponseSchema),
  postMerchantsMerchantIdTerminalThemesUnapply: oc
    .route({
      method: 'POST',
      path: '/merchants/{merchantId}/terminalThemes/unapply',
      tags: ['Terminal themes - merchant level'],
      summary: 'Unapply a terminal theme',
      description:
        'Resets the theme assignment for the merchant account specified in the path. The Android terminals under this merchant account will switch to the custom theme applied at the company level, or to the default Adyen theme if there is no custom theme applied at the company level. However, if a custom theme is applied at a lower level (store or individual terminal) those terminals continue to use their current theme.\n\nThe theme itself remains unchanged and is not deleted. \n\nIf no custom theme is currently applied to the merchant account, this request returns a **200 OK** response without error. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions): \n- Management API - Terminal themes read and write',
    })
    .input(z.object({ merchantId: z.string() })),
  getMerchantsMerchantIdTerminalThemesId: oc
    .route({
      method: 'GET',
      path: '/merchants/{merchantId}/terminalThemes/{id}',
      tags: ['Terminal themes - merchant level'],
      summary: 'Get a terminal theme',
      description:
        'Returns the details of the terminal theme specified in the path. The response includes the metadata of the theme and the content delivery network (CDN) URLs for all assets that have been added to the theme. \nThe URL for the logo of the theme will lead to the Adyen logo if the theme is not associated with the permission to customize terminal logos. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions): \n- Management API - Terminal themes read and write',
    })
    .input(z.object({ merchantId: z.string(), id: z.string() }))
    .output(ThemeWithAssetDetailsSchema),
  deleteMerchantsMerchantIdTerminalThemesId: oc
    .route({
      method: 'DELETE',
      path: '/merchants/{merchantId}/terminalThemes/{id}',
      tags: ['Terminal themes - merchant level'],
      summary: 'Delete a terminal theme',
      description:
        'Deletes the terminal theme identified in the path. If the theme is currently in use, you must first deactivate it using a call to the `/merchants/{merchantId}/terminalThemes/unapply` endpoint before you can delete the theme. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions): \n- Management API - Terminal themes read and write',
      successStatus: 204,
      successDescription: 'No Content - theme deleted',
    })
    .input(z.object({ merchantId: z.string(), id: z.string() })),
  patchMerchantsMerchantIdTerminalThemesId: oc
    .route({
      method: 'PATCH',
      path: '/merchants/{merchantId}/terminalThemes/{id}',
      tags: ['Terminal themes - merchant level'],
      summary: 'Update the metadata of a terminal theme',
      description:
        'Changes the metadata, consisting of the name and dark or light mode, of the terminal theme specified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions):\n- Management API - Terminal themes read and write',
    })
    .input(
      z.object({
        merchantId: z.string(),
        id: z.string(),
        mode: z
          .enum(['dark', 'light'])
          .meta({ description: 'The terminal display mode. Possible values: **dark**, **light**.' })
          .exactOptional(),
        name: z
          .string()
          .nullable()
          .meta({
            description:
              'The name of the theme. Must be unique per account within the same company context.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateThemeResponseSchema),
  postMerchantsMerchantIdTerminalThemesIdApply: oc
    .route({
      method: 'POST',
      path: '/merchants/{merchantId}/terminalThemes/{id}/apply',
      tags: ['Terminal themes - merchant level'],
      summary: 'Apply a terminal theme',
      description:
        'Applies the terminal theme specified by its ID to all Android terminals under this merchant account, unless a different theme is applied at a lower level (store or individual terminal).\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions):\n- Management API - Terminal themes read and write',
    })
    .input(z.object({ merchantId: z.string(), id: z.string() })),
  postMerchantsMerchantIdTerminalThemesIdAssets: oc
    .route({
      method: 'POST',
      path: '/merchants/{merchantId}/terminalThemes/{id}/assets',
      tags: ['Terminal themes - merchant level'],
      summary: 'Add an asset to a terminal theme',
      description:
        "Adds an image or video (an 'asset') to a terminal theme owned by the merchant account specified in the path. This endpoint is [rate limited](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).\n\nAn asset is used for a specific screen type or screen element, and a specific Android terminal model. You must specify this using the query parameters `type` and `model`. The asset binary itself is uploaded as multipart/form-data with a single file part called `file`, which must declare one of the following supported Content-Type values:\n\n- **image/svg+xml**: only for the combination `type` **logo** with `model` **All**.\n- **video/mp4** or **video/quicktime**: for all `model` values except **All**.\n- **image/jpeg** (or **image/jpg**): for all `model` values except **All**.\n- **image/png**: for all `model` values except **All**.\n- **image/gif**: for all `model` values except **SFO1** and **M450**.\n\nThe maximum size of the asset depends on the terminal model: 100 MB for `model` **SFO1** and **M450**, or 10 MB for all other `model` values.\n\nIf the theme already has an asset for the same combination of `type` and `model`, the request fails and you need to upload the new asset using the `/merchants/{merchantId}/terminalThemes/{id}/assets/replace` endpoint.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions): \n- Management API - Terminal themes read and write",
      successStatus: 201,
    })
    .input(
      z.object({
        merchantId: z.string(),
        id: z.string(),
        type: z.enum([
          'logo',
          'homeScreen',
          'idleScreen',
          'afterPaymentScreen',
          'shopperEngagementScreen',
        ]),
        model: z.enum([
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
    .output(ThemeAssetSchema),
  deleteMerchantsMerchantIdTerminalThemesIdAssets: oc
    .route({
      method: 'DELETE',
      path: '/merchants/{merchantId}/terminalThemes/{id}/assets',
      tags: ['Terminal themes - merchant level'],
      summary: 'Delete an asset from a terminal theme',
      description:
        'Deletes a single asset from a terminal theme owned by the merchant account specified in the path. To identify the asset you want to remove, you must use the query parameters `type` and `model`.\n\nWhen the `type` is **logo**, deleting the asset is blocked if the theme owner is not allowed to edit logos. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions): \n- Management API - Terminal themes read and write',
      successStatus: 204,
      successDescription: 'No Content - asset deleted',
    })
    .input(
      z.object({
        merchantId: z.string(),
        id: z.string(),
        type: z.enum([
          'logo',
          'homeScreen',
          'idleScreen',
          'afterPaymentScreen',
          'shopperEngagementScreen',
        ]),
        model: z.enum([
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
    ),
  postMerchantsMerchantIdTerminalThemesIdAssetsReplace: oc
    .route({
      method: 'POST',
      path: '/merchants/{merchantId}/terminalThemes/{id}/assets/replace',
      tags: ['Terminal themes - merchant level'],
      summary: 'Replace a theme asset',
      description:
        "Replaces an existing image or video (an 'asset') of a terminal theme owned by the merchant account specified in the path. This endpoint is [rate limited](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).\\n\\n\"\nAn asset is used for a specific screen type or screen element, and a specific Android \nterminal model. You must specify this using the query parameters `type` and `model`. \nThe asset binary itself is uploaded as multipart/form-data with a single file part \ncalled `file`, which must declare one of the following supported Content-Type values:\n\n- **image/svg+xml**: only for the combination `type` **logo** with `model` **All**.\n- **video/mp4** or **video/quicktime**: for all `model` values except **All**.\n- **image/jpeg** (or **image/jpg**): for all `model` values except **All**.\n- **image/png**: for all `model` values except **All**.\n- **image/gif**: for all `model` values except **SFO1** and **M450**.\nThe maximum size of the asset depends on the terminal model: 100 MB for `model` **SFO1** \nand **M450**, or 10 MB for all other `model` values.\n\nYou can upload an asset using this endpoint if the theme already has an asset with the specified combination of `type` and `model`. If that is not the case, the request fails and you need to use the endpoint `/merchants/{merchantId}/terminalThemes/{id}/assets` instead.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions): \n- Management API - Terminal themes read and write",
    })
    .input(
      z.object({
        merchantId: z.string(),
        id: z.string(),
        type: z.enum([
          'logo',
          'homeScreen',
          'idleScreen',
          'afterPaymentScreen',
          'shopperEngagementScreen',
        ]),
        model: z.enum([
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
    .output(ThemeAssetSchema),
  postStoresStoreIdTerminalThemesUnapply: oc
    .route({
      method: 'POST',
      path: '/stores/{storeId}/terminalThemes/unapply',
      tags: ['Terminal themes - store level'],
      summary: 'Unapply a terminal theme',
      description:
        'Resets the theme assignment for the store specified in the path. The Android terminals under this store will switch to the theme from the next higher level where a custom theme is applied (merchant account or company) or the default Adyen theme. However, if a custom theme is applied to individual terminals, those terminals continue to use their current theme.\n\nThe theme itself remains unchanged and is not deleted. \n\nIf no custom theme is currently applied to the store, this request returns a **200 OK** response without error. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions):\n- Management API - Terminal themes read and write',
    })
    .input(z.object({ storeId: z.string() })),
  postStoresStoreIdTerminalThemesIdApply: oc
    .route({
      method: 'POST',
      path: '/stores/{storeId}/terminalThemes/{id}/apply',
      tags: ['Terminal themes - store level'],
      summary: 'Apply a terminal theme',
      description:
        'Applies the terminal theme specified by its ID to all Android terminals under this store, unless a different theme is applied to an individual terminal.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions):\n- Management API - Terminal themes read and write',
    })
    .input(z.object({ storeId: z.string(), id: z.string() })),
  postTerminalsTerminalIdTerminalThemesUnapply: oc
    .route({
      method: 'POST',
      path: '/terminals/{terminalId}/terminalThemes/unapply',
      tags: ['Terminal themes - terminal level'],
      summary: 'Unapply a terminal theme',
      description:
        'Resets the theme assignment for the Android terminal specified in the path. The terminal will switch to the theme from the next higher level where a custom theme is applied (store, merchant account, or company) or the default Adyen theme. The terminal must be [deployed or boarded](https://docs.adyen.com/api-explorer/Management/3/get/terminals#responses-200-data-assignment-status).\n\nThe theme itself remains unchanged and is not deleted. \n\nIf no custom theme is currently applied to the terminal, this request returns a **200 OK** response without error. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions):\n- Management API - Terminal themes read and write',
    })
    .input(z.object({ terminalId: z.string() })),
  postTerminalsTerminalIdTerminalThemesIdApply: oc
    .route({
      method: 'POST',
      path: '/terminals/{terminalId}/terminalThemes/{id}/apply',
      tags: ['Terminal themes - terminal level'],
      summary: 'Apply a terminal theme',
      description:
        'Applies the terminal theme specified by its ID to the specified Android terminal. The terminal must be [deployed or boarded](https://docs.adyen.com/api-explorer/Management/3/get/terminals#responses-200-data-assignment-status).\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions):\n- Management API - Terminal themes read and write',
    })
    .input(z.object({ terminalId: z.string(), id: z.string() })),
}

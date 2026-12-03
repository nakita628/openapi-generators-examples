import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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

const t = initTRPC.create()

export const companiesRouter = t.router({
  getCompanies: t.procedure
    .input(z.object({ pageNumber: z.int32().exactOptional(), pageSize: z.int32().exactOptional() }))
    .output(ListCompanyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyId: t.procedure
    .input(z.object({ companyId: z.string() }))
    .output(CompanySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdAndroidApps: t.procedure
    .input(
      z.object({
        companyId: z.string(),
        pageNumber: z.int32().exactOptional(),
        pageSize: z.int32().exactOptional(),
        packageName: z.string().exactOptional(),
        versionCode: z.int32().exactOptional(),
      }),
    )
    .output(AndroidAppsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdAndroidApps: t.procedure
    .input(z.object({ companyId: z.string() }))
    .output(UploadAndroidAppResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdAndroidAppsId: t.procedure
    .input(z.object({ companyId: z.string(), id: z.string() }))
    .output(AndroidAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesCompanyIdAndroidAppsId: t.procedure
    .input(z.object({ companyId: z.string(), id: z.string() }))
    .output(ReprocessAndroidAppResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdAndroidCertificates: t.procedure
    .input(
      z.object({
        companyId: z.string(),
        pageNumber: z.int32().exactOptional(),
        pageSize: z.int32().exactOptional(),
        certificateName: z.string().exactOptional(),
      }),
    )
    .output(AndroidCertificatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdAndroidCertificates: t.procedure
    .input(z.object({ companyId: z.string() }))
    .output(UploadAndroidCertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdApiCredentials: t.procedure
    .input(
      z.object({
        companyId: z.string(),
        pageNumber: z.int32().exactOptional(),
        pageSize: z.int32().exactOptional(),
      }),
    )
    .output(ListCompanyApiCredentialsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdApiCredentials: t.procedure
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
    .output(CreateCompanyApiCredentialResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdApiCredentialsApiCredentialId: t.procedure
    .input(z.object({ companyId: z.string(), apiCredentialId: z.string() }))
    .output(CompanyApiCredentialSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesCompanyIdApiCredentialsApiCredentialId: t.procedure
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
    .output(CompanyApiCredentialSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOrigins: t.procedure
    .input(z.object({ companyId: z.string(), apiCredentialId: z.string() }))
    .output(AllowedOriginsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOrigins: t.procedure
    .input(
      z.object({
        companyId: z.string(),
        apiCredentialId: z.string(),
        _links: LinksSchema.meta({
          description: 'References to resources linked to the allowed origin.',
        }).exactOptional(),
        domain: z
          .string()
          .meta({ description: 'Domain of the allowed origin.', examples: ['https://adyen.com'] }),
        id: z
          .string()
          .meta({ description: 'Unique identifier of the allowed origin.' })
          .exactOptional(),
      }),
    )
    .output(AllowedOriginSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginId: t.procedure
    .input(z.object({ companyId: z.string(), apiCredentialId: z.string(), originId: z.string() }))
    .output(AllowedOriginSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginId: t.procedure
    .input(z.object({ companyId: z.string(), apiCredentialId: z.string(), originId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateApiKey: t.procedure
    .input(z.object({ companyId: z.string(), apiCredentialId: z.string() }))
    .output(GenerateApiKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateClientKey: t.procedure
    .input(z.object({ companyId: z.string(), apiCredentialId: z.string() }))
    .output(GenerateClientKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdBillingEntities: t.procedure
    .input(z.object({ companyId: z.string(), name: z.string().exactOptional() }))
    .output(BillingEntitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdMerchants: t.procedure
    .input(
      z.object({
        companyId: z.string(),
        pageNumber: z.int32().exactOptional(),
        pageSize: z.int32().exactOptional(),
      }),
    )
    .output(ListMerchantResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdShippingLocations: t.procedure
    .input(
      z.object({
        companyId: z.string(),
        name: z.string().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(ShippingLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdShippingLocations: t.procedure
    .input(
      z.object({
        companyId: z.string(),
        address: AddressSchema.meta({
          description: 'The address details of the shipping location.',
        }).exactOptional(),
        contact: ContactSchema.meta({
          description: 'The contact details for the shipping location.',
        }).exactOptional(),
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
    .output(ShippingLocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalActions: t.procedure
    .input(
      z.object({
        companyId: z.string(),
        pageNumber: z.int32().exactOptional(),
        pageSize: z.int32().exactOptional(),
        status: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(ListExternalTerminalActionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalActionsActionId: t.procedure
    .input(z.object({ companyId: z.string(), actionId: z.string() }))
    .output(ExternalTerminalActionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalLogos: t.procedure
    .input(z.object({ companyId: z.string(), model: z.string() }))
    .output(LogoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesCompanyIdTerminalLogos: t.procedure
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
    .output(LogoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalModels: t.procedure
    .input(z.object({ companyId: z.string() }))
    .output(TerminalModelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalOrders: t.procedure
    .input(
      z.object({
        companyId: z.string(),
        customerOrderReference: z.string().exactOptional(),
        status: z.string().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(TerminalOrdersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdTerminalOrders: t.procedure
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
    .output(TerminalOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalOrdersOrderId: t.procedure
    .input(z.object({ companyId: z.string(), orderId: z.string() }))
    .output(TerminalOrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesCompanyIdTerminalOrdersOrderId: t.procedure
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
    .output(TerminalOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdTerminalOrdersOrderIdCancel: t.procedure
    .input(z.object({ companyId: z.string(), orderId: z.string() }))
    .output(TerminalOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalProducts: t.procedure
    .input(
      z.object({
        companyId: z.string(),
        country: z.string(),
        terminalModelId: z.string().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(TerminalProductsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalSettings: t.procedure
    .input(z.object({ companyId: z.string() }))
    .output(TerminalSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesCompanyIdTerminalSettings: t.procedure
    .input(
      z.object({
        companyId: z.string(),
        cardholderReceipt: CardholderReceiptSchema.nullable()
          .meta({ description: 'Settings to define the header of the shopper receipt.' })
          .exactOptional(),
        connectivity: ConnectivitySchema.nullable()
          .meta({ description: 'Settings for terminal connectivity features.' })
          .exactOptional(),
        dcc: DccSchema.nullable()
          .meta({ description: 'Settings for Dynamic Currency Conversion (DCC).' })
          .exactOptional(),
        gratuities: z
          .array(GratuitySchema)
          .nullable()
          .meta({
            description:
              'Settings for tipping with or without predefined options to choose from. The maximum number of predefined options is four, or three plus the option to enter a custom tip.',
          })
          .exactOptional(),
        hardware: HardwareSchema.nullable()
          .meta({ description: 'Settings for terminal hardware features.' })
          .exactOptional(),
        homeScreen: HomeScreenSettingsSchema.nullable()
          .meta({ description: 'Settings for the home screen.' })
          .exactOptional(),
        kioskMode: KioskModeSettingsSchema.nullable()
          .meta({ description: 'Settings for kiosk mode.' })
          .exactOptional(),
        localization: LocalizationSchema.nullable()
          .meta({ description: 'Settings for localization.' })
          .exactOptional(),
        moto: MotoSchema.nullable()
          .meta({ description: 'Settings for Mail Order/Telephone Order transactions.' })
          .exactOptional(),
        nexo: NexoSchema.nullable()
          .meta({ description: 'Settings for a Terminal API integration.' })
          .exactOptional(),
        offlineProcessing: OfflineProcessingSchema.nullable()
          .meta({
            description:
              'Settings for EMV [offline payment](https://docs.adyen.com/point-of-sale/offline-payments) features.',
          })
          .exactOptional(),
        opi: OpiSchema.nullable()
          .meta({ description: 'Settings for an Oracle Payment Interface (OPI) integration.' })
          .exactOptional(),
        passcodes: PasscodesSchema.nullable()
          .meta({
            description:
              'Settings for [passcodes](https://docs.adyen.com/point-of-sale/managing-terminals/menu-access?tab=manage_passcodes_with_an_api_call_2#manage-passcodes) features.',
          })
          .exactOptional(),
        payAtTable: PayAtTableSchema.nullable()
          .meta({
            description:
              'Settings for [Pay-at-table](https://docs.adyen.com/point-of-sale/pay-at-x) features.',
          })
          .exactOptional(),
        payment: PaymentSchema.nullable()
          .meta({ description: 'Settings for payment features.' })
          .exactOptional(),
        receiptOptions: ReceiptOptionsSchema.nullable()
          .meta({ description: 'Generic receipt settings.' })
          .exactOptional(),
        receiptPrinting: ReceiptPrintingSchema.nullable()
          .meta({
            description:
              'Transaction outcomes that you want the terminal to print a merchant receipt or a shopper receipt for.',
          })
          .exactOptional(),
        refunds: RefundsSchema.nullable()
          .meta({ description: 'Settings for refunds.' })
          .exactOptional(),
        showCalculatedPercentageTippingAmount: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Show the tipping amount calculated from the percentage next to each tipping percentage option on the terminal screen, for example `10 % | 10 EUR` for a 100 EUR payment.',
          })
          .exactOptional(),
        signature: SignatureSchema.nullable()
          .meta({ description: 'Settings to skip signature, sign on display, or sign on receipt.' })
          .exactOptional(),
        skipTipConfirmationOnTerminal: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Skip the tip confirmation step of the Adyen payment app on the terminal. Set to **true** only if your own app that handles tipping is installed on the same terminal. If your app is not installed on the terminal, set to **false**.',
          })
          .exactOptional(),
        standalone: StandaloneSchema.nullable()
          .meta({
            description:
              'Settings for [standalone](https://docs.adyen.com/point-of-sale/standalone/standalone-build/set-up-standalone#set-up-standalone-using-an-api-call) features.',
          })
          .exactOptional(),
        storeAndForward: StoreAndForwardSchema.nullable()
          .meta({
            description:
              'Settings for store-and-forward offline payments. The `maxAmount`, `maxPayments`, and `supportedCardTypes` parameters must be configured, either in the request or inherited from a higher level in your account structure.',
          })
          .exactOptional(),
        surcharge: SurchargeSchema.nullable()
          .meta({
            description:
              'Settings for payment [surcharge](https://docs.adyen.com/point-of-sale/surcharge) features.',
          })
          .exactOptional(),
        tapToPay: TapToPaySchema.nullable()
          .meta({ description: 'Settings for Tap to Pay.' })
          .exactOptional(),
        terminalInstructions: TerminalInstructionsSchema.nullable()
          .meta({ description: 'Settings to define the behaviour of the payment terminal.' })
          .exactOptional(),
        timeouts: TimeoutsSchema.nullable()
          .meta({
            description:
              'Settings for device [time-outs](https://docs.adyen.com/point-of-sale/pos-timeouts#device-time-out).',
          })
          .exactOptional(),
        wifiProfiles: WifiProfilesSchema.nullable()
          .meta({
            description: 'Remote Wi-Fi profiles for WPA and WPA2 PSK and EAP Wi-Fi networks.',
          })
          .exactOptional(),
      }),
    )
    .output(TerminalSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdUsers: t.procedure
    .input(
      z.object({
        companyId: z.string(),
        pageNumber: z.int32().exactOptional(),
        pageSize: z.int32().exactOptional(),
        username: z.string().exactOptional(),
      }),
    )
    .output(ListCompanyUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdUsers: t.procedure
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
        name: NameSchema.meta({
          description: "The user's full name.\n\nAllowed length: 1—80 characters.",
        }),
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
    .output(CreateCompanyUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdUsersUserId: t.procedure
    .input(z.object({ companyId: z.string(), userId: z.string() }))
    .output(CompanyUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesCompanyIdUsersUserId: t.procedure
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
        name: Name2Schema.meta({ description: "The user's full name." }).exactOptional(),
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
    .output(CompanyUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdWebhooks: t.procedure
    .input(
      z.object({
        companyId: z.string(),
        pageNumber: z.int32().exactOptional(),
        pageSize: z.int32().exactOptional(),
      }),
    )
    .output(ListWebhooksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdWebhooks: t.procedure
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
        additionalSettings: AdditionalSettingsSchema.meta({
          description:
            'Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional settings](https://docs.adyen.com/development-resources/webhooks/additional-settings).',
        }).exactOptional(),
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
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdWebhooksWebhookId: t.procedure
    .input(z.object({ companyId: z.string(), webhookId: z.string() }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompaniesCompanyIdWebhooksWebhookId: t.procedure
    .input(z.object({ companyId: z.string(), webhookId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesCompanyIdWebhooksWebhookId: t.procedure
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
        additionalSettings: AdditionalSettingsSchema.meta({
          description:
            'Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional settings](https://docs.adyen.com/development-resources/webhooks/additional-settings).',
        }).exactOptional(),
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
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdWebhooksWebhookIdGenerateHmac: t.procedure
    .input(z.object({ companyId: z.string(), webhookId: z.string() }))
    .output(GenerateHmacKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdWebhooksWebhookIdTest: t.procedure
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
        notification: CustomNotificationSchema.meta({
          description:
            'Custom test notification object. Required when the [`types`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookId}/test__reqParam_types) list contains **CUSTOM**.',
        }).exactOptional(),
        types: z
          .array(z.string())
          .meta({
            description:
              'List of event codes for which to send test notifications. Only the webhook types below are supported. \n\nPossible values if webhook `type`: **standard**:\n\n* **AUTHORISATION**\n* **CHARGEBACK_REVERSED**\n* **ORDER_CLOSED**\n* **ORDER_OPENED**\n* **PAIDOUT_REVERSED**\n* **PAYOUT_THIRDPARTY**\n* **REFUNDED_REVERSED**\n* **REFUND_WITH_DATA**\n* **REPORT_AVAILABLE**\n* **CUSTOM** - set your custom notification fields in the [`notification`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookId}/test__reqParam_notification) object.\n\nPossible values if webhook `type`: **banktransfer-notification**:\n\n* **PENDING**\n\nPossible values if webhook `type`: **report-notification**:\n\n* **REPORT_AVAILABLE**\n\nPossible values if webhook `type`: **ideal-notification**:\n\n* **AUTHORISATION**\n\nPossible values if webhook `type`: **pending-notification**:\n\n* **PENDING**\n',
          })
          .exactOptional(),
      }),
    )
    .output(TestWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdCampaignManagement: t.procedure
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
        inPerson: InPersonDonationSettingsSchema.meta({
          description: 'The settings for in-person donations collected as part of the campaign.',
        }).exactOptional(),
        name: z.string().min(1).meta({ description: 'The name of the donation campaign.' }),
        nonprofitCauseId: z
          .string()
          .min(1)
          .meta({
            description: 'The unique identifier of the nonprofit cause that the campaign supports.',
          }),
        online: OnlineDonationSettingsSchema.meta({
          description: 'The settings for online donations collected as part of the campaign.',
        }).exactOptional(),
      }),
    )
    .output(DonationCampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdCampaignManagementAccountHoldersAccountHolderId: t.procedure
    .input(
      z.object({
        companyId: z.string(),
        accountHolderId: z.string(),
        status: z.string().exactOptional(),
        pageNumber: z.int32().min(1).default(1).exactOptional(),
        pageSize: z.int32().min(1).max(100).default(10).exactOptional(),
      }),
    )
    .output(ListDonationCampaignsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompaniesCompanyIdCampaignManagementDonationCampaignId: t.procedure
    .input(z.object({ companyId: z.string(), donationCampaignId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesCompanyIdCampaignManagementDonationCampaignId: t.procedure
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
    .output(DonationCampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdCampaignManagementDonationCampaignIdStatusStatus: t.procedure
    .input(
      z.object({
        companyId: z.string(),
        donationCampaignId: z.string(),
        status: CampaignStatusTransitionSchema,
      }),
    )
    .output(DonationCampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdClientCertificates: t.procedure
    .input(
      z.object({
        companyId: z
          .string()
          .min(1)
          .meta({ description: 'The unique identifier of the company account.' }),
      }),
    )
    .output(CertificateSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdClientCertificates: t.procedure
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
    .output(ClientCertificateWithChainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdNonprofits: t.procedure
    .input(
      z.object({
        companyId: z.string(),
        searchTerm: z.string().min(1).max(100).exactOptional(),
        pageNumber: z.int32().min(1).exactOptional(),
        pageSize: z.int32().min(1).max(100).default(10).exactOptional(),
        goal: z.array(z.string()).exactOptional(),
        accountHolderIds: z
          .array(z.string())
          .min(1)
          .meta({
            description:
              'The unique identifiers of the account holders to be included in a donation campaign.',
          }),
      }),
    )
    .output(ListNonprofitsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalThemes: t.procedure
    .input(
      z.object({
        companyId: z.string(),
        pageSize: z.int32().min(1).max(100).default(10).exactOptional(),
        page: z.int32().min(1).max(10000).default(1).exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(ListThemesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdTerminalThemes: t.procedure
    .input(
      z.object({
        companyId: z.string(),
        mode: ThemeModeSchema.meta({
          description:
            'The terminal display mode. Possible values: **dark** for a dark screen background, or **light** for a light screen background.',
        }),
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
    .output(CreateThemeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdTerminalThemesUnapply: t.procedure
    .input(z.object({ companyId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalThemesId: t.procedure
    .input(z.object({ companyId: z.string(), id: z.string() }))
    .output(ThemeWithAssetDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompaniesCompanyIdTerminalThemesId: t.procedure
    .input(z.object({ companyId: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesCompanyIdTerminalThemesId: t.procedure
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
    .output(UpdateThemeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdTerminalThemesIdApply: t.procedure
    .input(z.object({ companyId: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdTerminalThemesIdAssets: t.procedure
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
    .output(ThemeAssetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompaniesCompanyIdTerminalThemesIdAssets: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdTerminalThemesIdAssetsReplace: t.procedure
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
    .output(ThemeAssetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

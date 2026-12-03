import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const companiesRouter = t.router({
  getCompanies: t.procedure
    .input(
      v.partial(
        v.object({
          pageNumber: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageSize: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(ListCompanyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyId: t.procedure
    .input(v.object({ companyId: v.string() }))
    .output(CompanySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdAndroidApps: t.procedure
    .input(
      v.object({
        companyId: v.string(),
        pageNumber: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        packageName: v.optional(v.string()),
        versionCode: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(AndroidAppsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdAndroidApps: t.procedure
    .input(v.object({ companyId: v.string() }))
    .output(UploadAndroidAppResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdAndroidAppsId: t.procedure
    .input(v.object({ companyId: v.string(), id: v.string() }))
    .output(AndroidAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesCompanyIdAndroidAppsId: t.procedure
    .input(v.object({ companyId: v.string(), id: v.string() }))
    .output(ReprocessAndroidAppResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdAndroidCertificates: t.procedure
    .input(
      v.object({
        companyId: v.string(),
        pageNumber: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        certificateName: v.optional(v.string()),
      }),
    )
    .output(AndroidCertificatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdAndroidCertificates: t.procedure
    .input(v.object({ companyId: v.string() }))
    .output(UploadAndroidCertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdApiCredentials: t.procedure
    .input(
      v.object({
        companyId: v.string(),
        pageNumber: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(ListCompanyApiCredentialsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdApiCredentials: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdApiCredentialsApiCredentialId: t.procedure
    .input(v.object({ companyId: v.string(), apiCredentialId: v.string() }))
    .output(CompanyApiCredentialSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesCompanyIdApiCredentialsApiCredentialId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOrigins: t.procedure
    .input(v.object({ companyId: v.string(), apiCredentialId: v.string() }))
    .output(AllowedOriginsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOrigins: t.procedure
    .input(
      v.object({
        companyId: v.string(),
        apiCredentialId: v.string(),
        _links: v.optional(
          v.pipe(
            LinksSchema,
            v.description('References to resources linked to the allowed origin.'),
          ),
        ),
        domain: v.pipe(
          v.string(),
          v.description('Domain of the allowed origin.'),
          v.metadata({ examples: ['https://adyen.com'] }),
        ),
        id: v.optional(
          v.pipe(v.string(), v.description('Unique identifier of the allowed origin.')),
        ),
      }),
    )
    .output(AllowedOriginSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginId: t.procedure
    .input(v.object({ companyId: v.string(), apiCredentialId: v.string(), originId: v.string() }))
    .output(AllowedOriginSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginId: t.procedure
    .input(v.object({ companyId: v.string(), apiCredentialId: v.string(), originId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateApiKey: t.procedure
    .input(v.object({ companyId: v.string(), apiCredentialId: v.string() }))
    .output(GenerateApiKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateClientKey: t.procedure
    .input(v.object({ companyId: v.string(), apiCredentialId: v.string() }))
    .output(GenerateClientKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdBillingEntities: t.procedure
    .input(v.object({ companyId: v.string(), name: v.optional(v.string()) }))
    .output(BillingEntitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdMerchants: t.procedure
    .input(
      v.object({
        companyId: v.string(),
        pageNumber: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(ListMerchantResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdShippingLocations: t.procedure
    .input(
      v.object({
        companyId: v.string(),
        name: v.optional(v.string()),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(ShippingLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdShippingLocations: t.procedure
    .input(
      v.object({
        companyId: v.string(),
        address: v.optional(
          v.pipe(AddressSchema, v.description('The address details of the shipping location.')),
        ),
        contact: v.optional(
          v.pipe(ContactSchema, v.description('The contact details for the shipping location.')),
        ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalActions: t.procedure
    .input(
      v.object({
        companyId: v.string(),
        pageNumber: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        status: v.optional(v.string()),
        type: v.optional(v.string()),
      }),
    )
    .output(ListExternalTerminalActionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalActionsActionId: t.procedure
    .input(v.object({ companyId: v.string(), actionId: v.string() }))
    .output(ExternalTerminalActionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalLogos: t.procedure
    .input(v.object({ companyId: v.string(), model: v.string() }))
    .output(LogoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesCompanyIdTerminalLogos: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalModels: t.procedure
    .input(v.object({ companyId: v.string() }))
    .output(TerminalModelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalOrders: t.procedure
    .input(
      v.object({
        companyId: v.string(),
        customerOrderReference: v.optional(v.string()),
        status: v.optional(v.string()),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(TerminalOrdersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdTerminalOrders: t.procedure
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
        taxId: v.optional(
          v.pipe(v.string(), v.description('The tax number of the billing entity.')),
        ),
      }),
    )
    .output(TerminalOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalOrdersOrderId: t.procedure
    .input(v.object({ companyId: v.string(), orderId: v.string() }))
    .output(TerminalOrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesCompanyIdTerminalOrdersOrderId: t.procedure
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
        taxId: v.optional(
          v.pipe(v.string(), v.description('The tax number of the billing entity.')),
        ),
      }),
    )
    .output(TerminalOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdTerminalOrdersOrderIdCancel: t.procedure
    .input(v.object({ companyId: v.string(), orderId: v.string() }))
    .output(TerminalOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalProducts: t.procedure
    .input(
      v.object({
        companyId: v.string(),
        country: v.string(),
        terminalModelId: v.optional(v.string()),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(TerminalProductsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalSettings: t.procedure
    .input(v.object({ companyId: v.string() }))
    .output(TerminalSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesCompanyIdTerminalSettings: t.procedure
    .input(
      v.object({
        companyId: v.string(),
        cardholderReceipt: v.optional(
          v.pipe(
            v.nullable(CardholderReceiptSchema),
            v.description('Settings to define the header of the shopper receipt.'),
          ),
        ),
        connectivity: v.optional(
          v.pipe(
            v.nullable(ConnectivitySchema),
            v.description('Settings for terminal connectivity features.'),
          ),
        ),
        dcc: v.optional(
          v.pipe(
            v.nullable(DccSchema),
            v.description('Settings for Dynamic Currency Conversion (DCC).'),
          ),
        ),
        gratuities: v.optional(
          v.pipe(
            v.nullable(v.array(GratuitySchema)),
            v.description(
              'Settings for tipping with or without predefined options to choose from. The maximum number of predefined options is four, or three plus the option to enter a custom tip.',
            ),
          ),
        ),
        hardware: v.optional(
          v.pipe(
            v.nullable(HardwareSchema),
            v.description('Settings for terminal hardware features.'),
          ),
        ),
        homeScreen: v.optional(
          v.pipe(
            v.nullable(HomeScreenSettingsSchema),
            v.description('Settings for the home screen.'),
          ),
        ),
        kioskMode: v.optional(
          v.pipe(v.nullable(KioskModeSettingsSchema), v.description('Settings for kiosk mode.')),
        ),
        localization: v.optional(
          v.pipe(v.nullable(LocalizationSchema), v.description('Settings for localization.')),
        ),
        moto: v.optional(
          v.pipe(
            v.nullable(MotoSchema),
            v.description('Settings for Mail Order/Telephone Order transactions.'),
          ),
        ),
        nexo: v.optional(
          v.pipe(v.nullable(NexoSchema), v.description('Settings for a Terminal API integration.')),
        ),
        offlineProcessing: v.optional(
          v.pipe(
            v.nullable(OfflineProcessingSchema),
            v.description(
              'Settings for EMV [offline payment](https://docs.adyen.com/point-of-sale/offline-payments) features.',
            ),
          ),
        ),
        opi: v.optional(
          v.pipe(
            v.nullable(OpiSchema),
            v.description('Settings for an Oracle Payment Interface (OPI) integration.'),
          ),
        ),
        passcodes: v.optional(
          v.pipe(
            v.nullable(PasscodesSchema),
            v.description(
              'Settings for [passcodes](https://docs.adyen.com/point-of-sale/managing-terminals/menu-access?tab=manage_passcodes_with_an_api_call_2#manage-passcodes) features.',
            ),
          ),
        ),
        payAtTable: v.optional(
          v.pipe(
            v.nullable(PayAtTableSchema),
            v.description(
              'Settings for [Pay-at-table](https://docs.adyen.com/point-of-sale/pay-at-x) features.',
            ),
          ),
        ),
        payment: v.optional(
          v.pipe(v.nullable(PaymentSchema), v.description('Settings for payment features.')),
        ),
        receiptOptions: v.optional(
          v.pipe(v.nullable(ReceiptOptionsSchema), v.description('Generic receipt settings.')),
        ),
        receiptPrinting: v.optional(
          v.pipe(
            v.nullable(ReceiptPrintingSchema),
            v.description(
              'Transaction outcomes that you want the terminal to print a merchant receipt or a shopper receipt for.',
            ),
          ),
        ),
        refunds: v.optional(
          v.pipe(v.nullable(RefundsSchema), v.description('Settings for refunds.')),
        ),
        showCalculatedPercentageTippingAmount: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Show the tipping amount calculated from the percentage next to each tipping percentage option on the terminal screen, for example `10 % | 10 EUR` for a 100 EUR payment.',
            ),
          ),
        ),
        signature: v.optional(
          v.pipe(
            v.nullable(SignatureSchema),
            v.description('Settings to skip signature, sign on display, or sign on receipt.'),
          ),
        ),
        skipTipConfirmationOnTerminal: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Skip the tip confirmation step of the Adyen payment app on the terminal. Set to **true** only if your own app that handles tipping is installed on the same terminal. If your app is not installed on the terminal, set to **false**.',
            ),
          ),
        ),
        standalone: v.optional(
          v.pipe(
            v.nullable(StandaloneSchema),
            v.description(
              'Settings for [standalone](https://docs.adyen.com/point-of-sale/standalone/standalone-build/set-up-standalone#set-up-standalone-using-an-api-call) features.',
            ),
          ),
        ),
        storeAndForward: v.optional(
          v.pipe(
            v.nullable(StoreAndForwardSchema),
            v.description(
              'Settings for store-and-forward offline payments. The `maxAmount`, `maxPayments`, and `supportedCardTypes` parameters must be configured, either in the request or inherited from a higher level in your account structure.',
            ),
          ),
        ),
        surcharge: v.optional(
          v.pipe(
            v.nullable(SurchargeSchema),
            v.description(
              'Settings for payment [surcharge](https://docs.adyen.com/point-of-sale/surcharge) features.',
            ),
          ),
        ),
        tapToPay: v.optional(
          v.pipe(v.nullable(TapToPaySchema), v.description('Settings for Tap to Pay.')),
        ),
        terminalInstructions: v.optional(
          v.pipe(
            v.nullable(TerminalInstructionsSchema),
            v.description('Settings to define the behaviour of the payment terminal.'),
          ),
        ),
        timeouts: v.optional(
          v.pipe(
            v.nullable(TimeoutsSchema),
            v.description(
              'Settings for device [time-outs](https://docs.adyen.com/point-of-sale/pos-timeouts#device-time-out).',
            ),
          ),
        ),
        wifiProfiles: v.optional(
          v.pipe(
            v.nullable(WifiProfilesSchema),
            v.description('Remote Wi-Fi profiles for WPA and WPA2 PSK and EAP Wi-Fi networks.'),
          ),
        ),
      }),
    )
    .output(TerminalSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdUsers: t.procedure
    .input(
      v.object({
        companyId: v.string(),
        pageNumber: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        username: v.optional(v.string()),
      }),
    )
    .output(ListCompanyUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdUsers: t.procedure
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
        name: v.pipe(
          NameSchema,
          v.description("The user's full name.\n\nAllowed length: 1—80 characters."),
        ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdUsersUserId: t.procedure
    .input(v.object({ companyId: v.string(), userId: v.string() }))
    .output(CompanyUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesCompanyIdUsersUserId: t.procedure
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
        name: v.optional(v.pipe(Name2Schema, v.description("The user's full name."))),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdWebhooks: t.procedure
    .input(
      v.object({
        companyId: v.string(),
        pageNumber: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(ListWebhooksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdWebhooks: t.procedure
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
        additionalSettings: v.optional(
          v.pipe(
            AdditionalSettingsSchema,
            v.description(
              'Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional settings](https://docs.adyen.com/development-resources/webhooks/additional-settings).',
            ),
          ),
        ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdWebhooksWebhookId: t.procedure
    .input(v.object({ companyId: v.string(), webhookId: v.string() }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompaniesCompanyIdWebhooksWebhookId: t.procedure
    .input(v.object({ companyId: v.string(), webhookId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesCompanyIdWebhooksWebhookId: t.procedure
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
        additionalSettings: v.optional(
          v.pipe(
            AdditionalSettingsSchema,
            v.description(
              'Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional settings](https://docs.adyen.com/development-resources/webhooks/additional-settings).',
            ),
          ),
        ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdWebhooksWebhookIdGenerateHmac: t.procedure
    .input(v.object({ companyId: v.string(), webhookId: v.string() }))
    .output(GenerateHmacKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdWebhooksWebhookIdTest: t.procedure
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
        notification: v.optional(
          v.pipe(
            CustomNotificationSchema,
            v.description(
              'Custom test notification object. Required when the [`types`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookId}/test__reqParam_types) list contains **CUSTOM**.',
            ),
          ),
        ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdCampaignManagement: t.procedure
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
        inPerson: v.optional(
          v.pipe(
            InPersonDonationSettingsSchema,
            v.description(
              'The settings for in-person donations collected as part of the campaign.',
            ),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The name of the donation campaign.'),
        ),
        nonprofitCauseId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The unique identifier of the nonprofit cause that the campaign supports.'),
        ),
        online: v.optional(
          v.pipe(
            OnlineDonationSettingsSchema,
            v.description('The settings for online donations collected as part of the campaign.'),
          ),
        ),
      }),
    )
    .output(DonationCampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdCampaignManagementAccountHoldersAccountHolderId: t.procedure
    .input(
      v.object({
        companyId: v.string(),
        accountHolderId: v.string(),
        status: v.optional(v.string()),
        pageNumber: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        pageSize: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
          10,
        ),
      }),
    )
    .output(ListDonationCampaignsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompaniesCompanyIdCampaignManagementDonationCampaignId: t.procedure
    .input(v.object({ companyId: v.string(), donationCampaignId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesCompanyIdCampaignManagementDonationCampaignId: t.procedure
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
            v.description(
              'The settings for in-person donations collected as part of the campaign.',
            ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdCampaignManagementDonationCampaignIdStatusStatus: t.procedure
    .input(
      v.object({
        companyId: v.string(),
        donationCampaignId: v.string(),
        status: CampaignStatusTransitionSchema,
      }),
    )
    .output(DonationCampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdClientCertificates: t.procedure
    .input(
      v.object({
        companyId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The unique identifier of the company account.'),
        ),
      }),
    )
    .output(CertificateSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdClientCertificates: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdNonprofits: t.procedure
    .input(
      v.object({
        companyId: v.string(),
        searchTerm: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        pageNumber: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
          10,
        ),
        goal: v.optional(v.array(v.string())),
        accountHolderIds: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1)),
          v.description(
            'The unique identifiers of the account holders to be included in a donation campaign.',
          ),
        ),
      }),
    )
    .output(ListNonprofitsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalThemes: t.procedure
    .input(
      v.object({
        companyId: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
          10,
        ),
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(10000),
          ),
          1,
        ),
        search: v.optional(v.string()),
      }),
    )
    .output(ListThemesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdTerminalThemes: t.procedure
    .input(
      v.object({
        companyId: v.string(),
        mode: v.pipe(
          ThemeModeSchema,
          v.description(
            'The terminal display mode. Possible values: **dark** for a dark screen background, or **light** for a light screen background.',
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
          v.description(
            'The name of the theme. Must be unique within the account specified in the path. Maximum 255 characters.',
          ),
        ),
      }),
    )
    .output(CreateThemeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdTerminalThemesUnapply: t.procedure
    .input(v.object({ companyId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalThemesId: t.procedure
    .input(v.object({ companyId: v.string(), id: v.string() }))
    .output(ThemeWithAssetDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompaniesCompanyIdTerminalThemesId: t.procedure
    .input(v.object({ companyId: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesCompanyIdTerminalThemesId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdTerminalThemesIdApply: t.procedure
    .input(v.object({ companyId: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdTerminalThemesIdAssets: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompaniesCompanyIdTerminalThemesIdAssets: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdTerminalThemesIdAssetsReplace: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

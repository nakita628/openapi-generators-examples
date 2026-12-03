import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CardholderReceiptSchema,
  ConnectivitySchema,
  DccSchema,
  GratuitySchema,
  HardwareSchema,
  HomeScreenSettingsSchema,
  KioskModeSettingsSchema,
  ListStoresResponseSchema,
  LocalizationSchema,
  LogoSchema,
  MotoSchema,
  NexoSchema,
  OfflineProcessingSchema,
  OpiSchema,
  PasscodesSchema,
  PayAtTableSchema,
  PaymentSchema,
  ReceiptOptionsSchema,
  ReceiptPrintingSchema,
  RefundsSchema,
  SignatureSchema,
  StandaloneSchema,
  StoreAndForwardSchema,
  StoreCreationWithMerchantCodeRequestSchema,
  StoreSchema,
  StoreSplitConfigurationSchema,
  SubMerchantDataSchema,
  SurchargeSchema,
  TapToPaySchema,
  TerminalInstructionsSchema,
  TerminalSettingsSchema,
  TimeoutsSchema,
  UpdatableAddressSchema,
  WifiProfilesSchema,
} from '../components'

const t = initTRPC.create()

export const storesRouter = t.router({
  getStores: t.procedure
    .input(
      z.object({
        pageNumber: z.int32().exactOptional(),
        pageSize: z.int32().exactOptional(),
        reference: z.string().exactOptional(),
        merchantId: z.string().exactOptional(),
      }),
    )
    .output(ListStoresResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStores: t.procedure
    .input(StoreCreationWithMerchantCodeRequestSchema)
    .output(StoreSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoresStoreId: t.procedure
    .input(z.object({ storeId: z.string() }))
    .output(StoreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStoresStoreId: t.procedure
    .input(
      z.object({
        storeId: z.string(),
        address: UpdatableAddressSchema.meta({
          description:
            'The address of the store. It is not possible to update the country of the store.',
        }).exactOptional(),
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
        splitConfiguration: StoreSplitConfigurationSchema.meta({
          description:
            'Rules for Adyen for Platforms merchants to split the transaction amount and fees.',
        }).exactOptional(),
        status: z
          .enum(['active', 'closed', 'inactive'])
          .meta({
            description:
              "The status of the store. Possible values are:\n\n- **active**: This value is assigned automatically when a store is created. \n- **inactive**: The maximum [transaction limits and number of Store-and-Forward transactions](https://docs.adyen.com/point-of-sale/determine-account-structure/configure-features#payment-features) for the store are set to 0. This blocks new transactions, but captures are still possible.\n- **closed**: The terminals of the store are reassigned to the merchant inventory, so they can't process payments.\n\nYou can change the status from **active** to **inactive**, and from **inactive** to **active** or **closed**. \nOnce **closed**, a store can't be reopened.",
          })
          .exactOptional(),
        subMerchantData: SubMerchantDataSchema.meta({
          description:
            'The sub-merchant data relevant for registered payment facilitators transacting on standalone terminals.',
        }).exactOptional(),
      }),
    )
    .output(StoreSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoresStoreIdTerminalLogos: t.procedure
    .input(z.object({ storeId: z.string(), model: z.string() }))
    .output(LogoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStoresStoreIdTerminalLogos: t.procedure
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
    .output(LogoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoresStoreIdTerminalSettings: t.procedure
    .input(z.object({ storeId: z.string() }))
    .output(TerminalSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStoresStoreIdTerminalSettings: t.procedure
    .input(
      z.object({
        storeId: z.string(),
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
  postStoresStoreIdTerminalThemesUnapply: t.procedure
    .input(z.object({ storeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoresStoreIdTerminalThemesIdApply: t.procedure
    .input(z.object({ storeId: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

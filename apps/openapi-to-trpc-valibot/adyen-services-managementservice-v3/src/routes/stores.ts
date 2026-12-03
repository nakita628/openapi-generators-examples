import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
          reference: v.string(),
          merchantId: v.string(),
        }),
      ),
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
    .input(v.object({ storeId: v.string() }))
    .output(StoreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStoresStoreId: t.procedure
    .input(
      v.object({
        storeId: v.string(),
        address: v.optional(
          v.pipe(
            UpdatableAddressSchema,
            v.description(
              'The address of the store. It is not possible to update the country of the store.',
            ),
          ),
        ),
        businessLineIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businessLines__resParam_id) that the store is associated with.',
            ),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('The description of the store.'))),
        externalReferenceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
            ),
          ),
        ),
        phoneNumber: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The phone number of the store in [E.164](https://en.wikipedia.org/wiki/E.164) format: a plus sign (`+`), the country code, and the phone number. For example, **+13123456789**.\n\nYou can include spaces, hyphens, or brackets, such as **+1 (312) 345-6789**. We reject phone numbers that do not start with `+` and the country code, such as **3123456789** or **0031201234567**.\n\nThe phone number can be from a different country than the store address.',
            ),
          ),
        ),
        splitConfiguration: v.optional(
          v.pipe(
            StoreSplitConfigurationSchema,
            v.description(
              'Rules for Adyen for Platforms merchants to split the transaction amount and fees.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'closed', 'inactive']),
            v.description(
              "The status of the store. Possible values are:\n\n- **active**: This value is assigned automatically when a store is created. \n- **inactive**: The maximum [transaction limits and number of Store-and-Forward transactions](https://docs.adyen.com/point-of-sale/determine-account-structure/configure-features#payment-features) for the store are set to 0. This blocks new transactions, but captures are still possible.\n- **closed**: The terminals of the store are reassigned to the merchant inventory, so they can't process payments.\n\nYou can change the status from **active** to **inactive**, and from **inactive** to **active** or **closed**. \nOnce **closed**, a store can't be reopened.",
            ),
          ),
        ),
        subMerchantData: v.optional(
          v.pipe(
            SubMerchantDataSchema,
            v.description(
              'The sub-merchant data relevant for registered payment facilitators transacting on standalone terminals.',
            ),
          ),
        ),
      }),
    )
    .output(StoreSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoresStoreIdTerminalLogos: t.procedure
    .input(v.object({ storeId: v.string(), model: v.string() }))
    .output(LogoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStoresStoreIdTerminalLogos: t.procedure
    .input(
      v.object({
        storeId: v.string(),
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
  getStoresStoreIdTerminalSettings: t.procedure
    .input(v.object({ storeId: v.string() }))
    .output(TerminalSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStoresStoreIdTerminalSettings: t.procedure
    .input(
      v.object({
        storeId: v.string(),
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
  postStoresStoreIdTerminalThemesUnapply: t.procedure
    .input(v.object({ storeId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoresStoreIdTerminalThemesIdApply: t.procedure
    .input(v.object({ storeId: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

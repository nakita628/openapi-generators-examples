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
  ListTerminalsResponseSchema,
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
  ScheduleTerminalActionsRequestSchema,
  ScheduleTerminalActionsResponseSchema,
  SignatureSchema,
  StandaloneSchema,
  StoreAndForwardSchema,
  SurchargeSchema,
  TapToPaySchema,
  TerminalInstructionsSchema,
  TerminalSettingsSchema,
  TimeoutsSchema,
  WifiProfilesSchema,
} from '../components'

const t = initTRPC.create()

export const terminalsRouter = t.router({
  getTerminals: t.procedure
    .input(
      v.partial(
        v.object({
          searchQuery: v.string(),
          otpQuery: v.string(),
          countries: v.string(),
          merchantIds: v.string(),
          storeIds: v.string(),
          brandModels: v.string(),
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
    .output(ListTerminalsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTerminalsScheduleActions: t.procedure
    .input(ScheduleTerminalActionsRequestSchema)
    .output(ScheduleTerminalActionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTerminalsTerminalIdReassign: t.procedure
    .input(
      v.object({
        terminalId: v.string(),
        companyId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique identifier of the company account to which the terminal is reassigned.',
            ),
          ),
        ),
        inventory: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Must be specified when reassigning terminals to a merchant account:\n\n- If set to **true**, reassigns terminals to the inventory of the merchant account and the terminals cannot process transactions.\n\n- If set to **false**, reassigns terminals directly to the merchant account and the terminals can process transactions.',
            ),
          ),
        ),
        merchantId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique identifier of the merchant account to which the terminal is reassigned. When reassigning terminals to a merchant account, you must specify the `inventory` field.',
            ),
          ),
        ),
        storeId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique identifier of the store to which the terminal is reassigned.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTerminalsTerminalIdTerminalLogos: t.procedure
    .input(v.object({ terminalId: v.string() }))
    .output(LogoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTerminalsTerminalIdTerminalLogos: t.procedure
    .input(
      v.object({
        terminalId: v.string(),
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
  getTerminalsTerminalIdTerminalSettings: t.procedure
    .input(v.object({ terminalId: v.string() }))
    .output(TerminalSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTerminalsTerminalIdTerminalSettings: t.procedure
    .input(
      v.object({
        terminalId: v.string(),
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
  postTerminalsTerminalIdTerminalThemesUnapply: t.procedure
    .input(v.object({ terminalId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTerminalsTerminalIdTerminalThemesIdApply: t.procedure
    .input(v.object({ terminalId: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

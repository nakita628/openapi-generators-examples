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
      z.object({
        searchQuery: z.string().exactOptional(),
        otpQuery: z.string().exactOptional(),
        countries: z.string().exactOptional(),
        merchantIds: z.string().exactOptional(),
        storeIds: z.string().exactOptional(),
        brandModels: z.string().exactOptional(),
        pageNumber: z.int32().exactOptional(),
        pageSize: z.int32().exactOptional(),
      }),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTerminalsTerminalIdTerminalLogos: t.procedure
    .input(z.object({ terminalId: z.string() }))
    .output(LogoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTerminalsTerminalIdTerminalLogos: t.procedure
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
    .output(LogoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTerminalsTerminalIdTerminalSettings: t.procedure
    .input(z.object({ terminalId: z.string() }))
    .output(TerminalSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTerminalsTerminalIdTerminalSettings: t.procedure
    .input(
      z.object({
        terminalId: z.string(),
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
  postTerminalsTerminalIdTerminalThemesUnapply: t.procedure
    .input(z.object({ terminalId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTerminalsTerminalIdTerminalThemesIdApply: t.procedure
    .input(z.object({ terminalId: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

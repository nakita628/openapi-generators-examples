import { os } from '@orpc/server'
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

export const getTerminals = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(ListTerminalsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTerminalsScheduleActions = os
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
  .output(ScheduleTerminalActionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTerminalsTerminalIdReassign = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTerminalsTerminalIdTerminalLogos = os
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
  .output(LogoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTerminalsTerminalIdTerminalLogos = os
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
  .output(LogoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTerminalsTerminalIdTerminalSettings = os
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
  .output(TerminalSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTerminalsTerminalIdTerminalSettings = os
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
  .output(TerminalSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTerminalsTerminalIdTerminalThemesUnapply = os
  .route({
    method: 'POST',
    path: '/terminals/{terminalId}/terminalThemes/unapply',
    tags: ['Terminal themes - terminal level'],
    summary: 'Unapply a terminal theme',
    description:
      'Resets the theme assignment for the Android terminal specified in the path. The terminal will switch to the theme from the next higher level where a custom theme is applied (store, merchant account, or company) or the default Adyen theme. The terminal must be [deployed or boarded](https://docs.adyen.com/api-explorer/Management/3/get/terminals#responses-200-data-assignment-status).\n\nThe theme itself remains unchanged and is not deleted. \n\nIf no custom theme is currently applied to the terminal, this request returns a **200 OK** response without error. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions):\n- Management API - Terminal themes read and write',
  })
  .input(z.object({ terminalId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTerminalsTerminalIdTerminalThemesIdApply = os
  .route({
    method: 'POST',
    path: '/terminals/{terminalId}/terminalThemes/{id}/apply',
    tags: ['Terminal themes - terminal level'],
    summary: 'Apply a terminal theme',
    description:
      'Applies the terminal theme specified by its ID to the specified Android terminal. The terminal must be [deployed or boarded](https://docs.adyen.com/api-explorer/Management/3/get/terminals#responses-200-data-assignment-status).\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions):\n- Management API - Terminal themes read and write',
  })
  .input(z.object({ terminalId: z.string(), id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

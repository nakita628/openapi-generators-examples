import { os } from '@orpc/server'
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
    v.object({
      searchQuery: v.optional(v.string()),
      otpQuery: v.optional(v.string()),
      countries: v.optional(v.string()),
      merchantIds: v.optional(v.string()),
      storeIds: v.optional(v.string()),
      brandModels: v.optional(v.string()),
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
          v.description('The unique identifier of the store to which the terminal is reassigned.'),
        ),
      ),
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
  .input(v.object({ terminalId: v.string() }))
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
  .input(v.object({ terminalId: v.string() }))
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
    v.object({
      terminalId: v.string(),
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

export const postTerminalsTerminalIdTerminalThemesUnapply = os
  .route({
    method: 'POST',
    path: '/terminals/{terminalId}/terminalThemes/unapply',
    tags: ['Terminal themes - terminal level'],
    summary: 'Unapply a terminal theme',
    description:
      'Resets the theme assignment for the Android terminal specified in the path. The terminal will switch to the theme from the next higher level where a custom theme is applied (store, merchant account, or company) or the default Adyen theme. The terminal must be [deployed or boarded](https://docs.adyen.com/api-explorer/Management/3/get/terminals#responses-200-data-assignment-status).\n\nThe theme itself remains unchanged and is not deleted. \n\nIf no custom theme is currently applied to the terminal, this request returns a **200 OK** response without error. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions):\n- Management API - Terminal themes read and write',
  })
  .input(v.object({ terminalId: v.string() }))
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
  .input(v.object({ terminalId: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

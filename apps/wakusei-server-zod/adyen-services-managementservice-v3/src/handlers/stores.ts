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

export const getStores = os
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
      reference: z.string().exactOptional(),
      merchantId: z.string().exactOptional(),
    }),
  )
  .output(ListStoresResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStores = os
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
  .output(StoreSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoresStoreId = os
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
  .output(StoreSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStoresStoreId = os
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
  .output(StoreSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoresStoreIdTerminalLogos = os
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
  .output(LogoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStoresStoreIdTerminalLogos = os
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
  .output(LogoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoresStoreIdTerminalSettings = os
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
  .output(TerminalSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStoresStoreIdTerminalSettings = os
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
  .output(TerminalSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStoresStoreIdTerminalThemesUnapply = os
  .route({
    method: 'POST',
    path: '/stores/{storeId}/terminalThemes/unapply',
    tags: ['Terminal themes - store level'],
    summary: 'Unapply a terminal theme',
    description:
      'Resets the theme assignment for the store specified in the path. The Android terminals under this store will switch to the theme from the next higher level where a custom theme is applied (merchant account or company) or the default Adyen theme. However, if a custom theme is applied to individual terminals, those terminals continue to use their current theme.\n\nThe theme itself remains unchanged and is not deleted. \n\nIf no custom theme is currently applied to the store, this request returns a **200 OK** response without error. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions):\n- Management API - Terminal themes read and write',
  })
  .input(z.object({ storeId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStoresStoreIdTerminalThemesIdApply = os
  .route({
    method: 'POST',
    path: '/stores/{storeId}/terminalThemes/{id}/apply',
    tags: ['Terminal themes - store level'],
    summary: 'Apply a terminal theme',
    description:
      'Applies the terminal theme specified by its ID to all Android terminals under this store, unless a different theme is applied to an individual terminal.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions):\n- Management API - Terminal themes read and write',
  })
  .input(z.object({ storeId: z.string(), id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

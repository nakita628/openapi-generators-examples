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
    v.object({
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
      reference: v.optional(v.string()),
      merchantId: v.optional(v.string()),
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
  .input(v.object({ storeId: v.string() }))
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
    v.object({
      storeId: v.string(),
      address: v.optional(UpdatableAddressSchema),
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
      splitConfiguration: v.optional(StoreSplitConfigurationSchema),
      status: v.optional(
        v.pipe(
          v.picklist(['active', 'closed', 'inactive']),
          v.description(
            "The status of the store. Possible values are:\n\n- **active**: This value is assigned automatically when a store is created. \n- **inactive**: The maximum [transaction limits and number of Store-and-Forward transactions](https://docs.adyen.com/point-of-sale/determine-account-structure/configure-features#payment-features) for the store are set to 0. This blocks new transactions, but captures are still possible.\n- **closed**: The terminals of the store are reassigned to the merchant inventory, so they can't process payments.\n\nYou can change the status from **active** to **inactive**, and from **inactive** to **active** or **closed**. \nOnce **closed**, a store can't be reopened.",
          ),
        ),
      ),
      subMerchantData: v.optional(SubMerchantDataSchema),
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
  .input(v.object({ storeId: v.string(), model: v.string() }))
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
  .input(v.object({ storeId: v.string() }))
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
    v.object({
      storeId: v.string(),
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

export const postStoresStoreIdTerminalThemesUnapply = os
  .route({
    method: 'POST',
    path: '/stores/{storeId}/terminalThemes/unapply',
    tags: ['Terminal themes - store level'],
    summary: 'Unapply a terminal theme',
    description:
      'Resets the theme assignment for the store specified in the path. The Android terminals under this store will switch to the theme from the next higher level where a custom theme is applied (merchant account or company) or the default Adyen theme. However, if a custom theme is applied to individual terminals, those terminals continue to use their current theme.\n\nThe theme itself remains unchanged and is not deleted. \n\nIf no custom theme is currently applied to the store, this request returns a **200 OK** response without error. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions):\n- Management API - Terminal themes read and write',
  })
  .input(v.object({ storeId: v.string() }))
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
  .input(v.object({ storeId: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

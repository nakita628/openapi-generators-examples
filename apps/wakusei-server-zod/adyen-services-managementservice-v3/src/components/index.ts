import * as z from 'zod'

export const TransactionDescriptionInfoSchema = z.strictObject({
  doingBusinessAsName: z
    .string()
    .max(22)
    .meta({
      description:
        "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
    })
    .exactOptional(),
  type: z
    .enum(['append', 'dynamic', 'fixed'])
    .default('dynamic')
    .meta({
      description:
        'The type of transaction description you want to use:\n- **fixed**: The transaction description set in this request is used for all payments with this payment method.\n- **append**: The transaction description set in this request is used as a base for all payments with this payment method. The [transaction description set in the request to process the payment](https://docs.adyen.com/api-explorer/Checkout/70/post/sessions#request-shopperStatement) is appended to this base description. Note that if the combined length exceeds 22 characters, banks may truncate the string.\n- **dynamic**: Only the [transaction description set in the request to process the payment](https://docs.adyen.com/api-explorer/Checkout/70/post/sessions#request-shopperStatement) is used for payments with this payment method.',
    })
    .exactOptional(),
})

export type TransactionDescriptionInfoSchema = z.infer<typeof TransactionDescriptionInfoSchema>

export const AccelInfoSchema = z.strictObject({
  processingType: z
    .enum(['billpay', 'ecom', 'pos'])
    .meta({
      description:
        'The type of transactions processed over this payment method. The recommended usage is to not specify a processing type. We then set up the payment method to process all transaction types. \n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
    })
    .exactOptional(),
  transactionDescription: TransactionDescriptionInfoSchema.meta({
    description:
      'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  }).exactOptional(),
})

export type AccelInfoSchema = z.infer<typeof AccelInfoSchema>

export const TransactionDescriptionResponseInfoSchema = z.strictObject({
  doingBusinessAsName: z
    .string()
    .max(22)
    .meta({
      description:
        "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
    })
    .exactOptional(),
  type: z
    .enum(['append', 'dynamic', 'fixed'])
    .default('dynamic')
    .meta({
      description:
        'The type of transaction description you want to use:\n- **fixed**: The transaction description set in this request is used for all payments with this payment method.\n- **append**: The transaction description set in this request is used as a base for all payments with this payment method. The [transaction description set in the request to process the payment](https://docs.adyen.com/api-explorer/Checkout/70/post/sessions#request-shopperStatement) is appended to this base description. Note that if the combined length exceeds 22 characters, banks may truncate the string.\n- **dynamic**: Only the [transaction description set in the request to process the payment](https://docs.adyen.com/api-explorer/Checkout/70/post/sessions#request-shopperStatement) is used for payments with this payment method.',
    })
    .exactOptional(),
})

export type TransactionDescriptionResponseInfoSchema = z.infer<
  typeof TransactionDescriptionResponseInfoSchema
>

export const AccelResponseInfoSchema = z.strictObject({
  networkProcessingMode: z
    .enum(['auth', 'sale'])
    .meta({
      description:
        'Indicates the processing flow for the payment method. Possible values:\n- **auth**: If you have not [configured automatic capture](https://docs.adyen.com/online-payments/capture#types-of-capture) for the transaction, you must manually capture the funds. \n- **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction, together with authorization.\n',
    })
    .exactOptional(),
  processingType: z
    .enum(['billpay', 'ecom', 'pos'])
    .meta({
      description:
        'The type of transactions processed over this payment method.\n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
    })
    .exactOptional(),
  transactionDescription: TransactionDescriptionResponseInfoSchema.meta({
    description: 'Information regarding the transaction description.',
  }).exactOptional(),
})

export type AccelResponseInfoSchema = z.infer<typeof AccelResponseInfoSchema>

export const AccelUpdateInfoSchema = z.strictObject({
  transactionDescription: TransactionDescriptionInfoSchema.meta({
    description:
      'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  }).exactOptional(),
})

export type AccelUpdateInfoSchema = z.infer<typeof AccelUpdateInfoSchema>

export const AdditionalCommissionSchema = z.strictObject({
  balanceAccountId: z
    .string()
    .meta({
      description:
        'Unique identifier of the balance account to which the additional commission is booked.',
    })
    .exactOptional(),
  fixedAmount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'A fixed commission fee, in minor units.' })
    .exactOptional(),
  variablePercentage: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'A variable commission fee, in basis points.' })
    .exactOptional(),
})

export type AdditionalCommissionSchema = z.infer<typeof AdditionalCommissionSchema>

export const AdditionalSettingsSchema = z.strictObject({
  includeEventCodes: z
    .array(z.string())
    .meta({
      description:
        'Object containing list of event codes for which the notification will be sent. ',
    })
    .exactOptional(),
  properties: z
    .record(z.string(), z.boolean())
    .meta({
      description:
        'Object containing boolean key-value pairs. The key can be any [standard webhook additional setting](https://docs.adyen.com/development-resources/webhooks/additional-settings), and the value indicates if the setting is enabled.\nFor example, `includeCaptureDelayHours`: **true** means the standard notifications you get will contain the number of hours remaining until the payment will be captured.',
    })
    .exactOptional(),
})

export type AdditionalSettingsSchema = z.infer<typeof AdditionalSettingsSchema>

export const AdditionalSettingsResponseSchema = z.strictObject({
  excludeEventCodes: z
    .array(z.string())
    .meta({
      description:
        'Object containing list of event codes for which the notification will not be sent. ',
    })
    .exactOptional(),
  includeEventCodes: z
    .array(z.string())
    .meta({
      description:
        'Object containing list of event codes for which the notification will be sent. ',
    })
    .exactOptional(),
  properties: z
    .record(z.string(), z.boolean())
    .meta({
      description:
        'Object containing boolean key-value pairs. The key can be any [standard webhook additional setting](https://docs.adyen.com/development-resources/webhooks/additional-settings), and the value indicates if the setting is enabled.\nFor example, `includeCaptureDelayHours`: **true** means the standard notifications you get will contain the number of hours remaining until the payment will be captured.',
    })
    .exactOptional(),
})

export type AdditionalSettingsResponseSchema = z.infer<typeof AdditionalSettingsResponseSchema>

export const AddressSchema = z.strictObject({
  city: z.string().meta({ description: 'The name of the city.' }).exactOptional(),
  companyName: z.string().meta({ description: 'The name of the company.' }).exactOptional(),
  country: z
    .string()
    .meta({
      description:
        'The two-letter country code, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
    })
    .exactOptional(),
  postalCode: z.string().meta({ description: 'The postal code.' }).exactOptional(),
  stateOrProvince: z
    .string()
    .meta({
      description:
        'The state or province as defined in [ISO 3166-2](https://www.iso.org/standard/72483.html). For example, **ON** for Ontario, Canada. \n\nApplicable for the following countries:\n- Australia\n- Brazil\n- Canada\n- India\n- Mexico\n- New Zealand\n- United States',
    })
    .exactOptional(),
  streetAddress: z
    .string()
    .meta({ description: 'The name of the street, and the house or building number.' })
    .exactOptional(),
  streetAddress2: z
    .string()
    .meta({ description: 'Additional address details, if any.' })
    .exactOptional(),
})

export type AddressSchema = z.infer<typeof AddressSchema>

export const AffirmInfoSchema = z.strictObject({
  pricePlan: z
    .string()
    .meta({
      description:
        'Selected Affirm financing package. Choose from **core**, **standard**, or **signature**. Defaults to **core** if no selection made.',
    })
    .exactOptional(),
  supportEmail: z.string().meta({ description: 'Merchant support email used to manage disputes.' }),
})

export type AffirmInfoSchema = z.infer<typeof AffirmInfoSchema>

export const AffirmResponseInfoSchema = z.strictObject({
  publicApiKey: z.string().meta({ description: 'Affirm public API key' }).exactOptional(),
})

export type AffirmResponseInfoSchema = z.infer<typeof AffirmResponseInfoSchema>

export const AffirmUpdateInfoSchema = z.strictObject({
  pricePlan: z
    .string()
    .meta({
      description:
        'Selected Affirm financing package. Choose from **core**, **standard**, or **signature**. Defaults to **core** if no selection made.',
    })
    .exactOptional(),
})

export type AffirmUpdateInfoSchema = z.infer<typeof AffirmUpdateInfoSchema>

export const AfterpayTouchInfoSchema = z.strictObject({
  supportEmail: z.string().meta({ description: 'Support Email' }).exactOptional(),
  supportUrl: z.string().meta({ description: 'Support Url' }),
})

export type AfterpayTouchInfoSchema = z.infer<typeof AfterpayTouchInfoSchema>

export const AfterpayTouchResponseInfoSchema = z.strictObject({
  supportEmail: z.string().meta({ description: 'Support Email' }).exactOptional(),
  supportUrl: z.string().meta({ description: 'Support Url' }).exactOptional(),
})

export type AfterpayTouchResponseInfoSchema = z.infer<typeof AfterpayTouchResponseInfoSchema>

export const AlipayPlusInfoSchema = z.strictObject({
  branchName: z
    .string()
    .meta({ description: 'The name of the company branch. Required for TrueMoney.' })
    .exactOptional(),
  merchantMobileAppName: z
    .string()
    .meta({ description: 'The name of your mobile app. Required for TrueMoney.' })
    .exactOptional(),
  productServiceDescription: z
    .string()
    .meta({ description: 'The description of the product or service. Required for TrueMoney.' })
    .exactOptional(),
  settlementCurrencyCode: z
    .string()
    .meta({ description: 'The currency used for settlement. Defaults to USD.' })
    .exactOptional(),
})

export type AlipayPlusInfoSchema = z.infer<typeof AlipayPlusInfoSchema>

export const AlipayPlusResponseInfoSchema = z.strictObject({
  settlementCurrencyCode: z
    .string()
    .meta({ description: 'The currency used for settlement.' })
    .exactOptional(),
})

export type AlipayPlusResponseInfoSchema = z.infer<typeof AlipayPlusResponseInfoSchema>

export const LinksElementSchema = z.object({ href: z.string().exactOptional() })

export type LinksElementSchema = z.infer<typeof LinksElementSchema>

export const LinksSchema = z.strictObject({
  self: LinksElementSchema.meta({ description: 'Link to the resource itself.' }),
})

export type LinksSchema = z.infer<typeof LinksSchema>

export const AllowedOriginSchema = z.strictObject({
  _links: LinksSchema.meta({
    description: 'References to resources linked to the allowed origin.',
  }).exactOptional(),
  domain: z
    .string()
    .meta({ description: 'Domain of the allowed origin.', examples: ['https://adyen.com'] }),
  id: z.string().meta({ description: 'Unique identifier of the allowed origin.' }).exactOptional(),
})

export type AllowedOriginSchema = z.infer<typeof AllowedOriginSchema>

export const AllowedOriginsResponseSchema = z.strictObject({
  data: z
    .array(AllowedOriginSchema)
    .meta({ description: 'List of allowed origins.' })
    .exactOptional(),
})

export type AllowedOriginsResponseSchema = z.infer<typeof AllowedOriginsResponseSchema>

export const AmexInfoSchema = z.strictObject({
  midNumber: z
    .string()
    .max(10)
    .meta({
      description:
        'Merchant ID (MID) number. Format: 10 numeric characters.\n You must provide this field when you request `gatewayContract` or `paymentDesignatorContract` service levels.',
    })
    .exactOptional(),
  reuseMidNumber: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Indicates whether the Amex Merchant ID is reused from a previously setup Amex payment method. \nThis is only applicable for `gatewayContract` and `paymentDesignatorContract` service levels. \nThe default value is **false**.',
    })
    .exactOptional(),
  serviceLevel: z
    .enum(['noContract', 'gatewayContract', 'paymentDesignatorContract'])
    .meta({
      description:
        'Specifies the service level (settlement type) of this payment method. Possible values:\n* **noContract**: Adyen holds the contract with American Express.\n* **gatewayContract**: American Express receives the settlement and handles disputes, then pays out to you or your sub-merchant directly.\n* **paymentDesignatorContract**: Adyen receives the settlement, and handles disputes and payouts.',
    }),
})

export type AmexInfoSchema = z.infer<typeof AmexInfoSchema>

export const AmexResponseInfoSchema = z.strictObject({
  midNumber: z.string().meta({ description: 'Merchant ID (MID) number.' }).exactOptional(),
  reuseMidNumber: z
    .boolean()
    .meta({
      description:
        'Indicates whether the Amex Merchant ID is reused from a previously setup Amex payment method.',
    })
    .exactOptional(),
  serviceLevel: z
    .string()
    .meta({
      description:
        ' The service level (settlement type) of this payment method. Possible values:\n* **noContract**: Adyen holds the contract with American Express.\n* **gatewayContract**: American Express receives the settlement and handles disputes, then pays out to you or your sub-merchant directly.\n* **paymentDesignatorContract**: Adyen receives the settlement, and handles disputes and payouts.',
    })
    .exactOptional(),
})

export type AmexResponseInfoSchema = z.infer<typeof AmexResponseInfoSchema>

export const AmountSchema = z.strictObject({
  currency: z
    .string()
    .length(3)
    .meta({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
    }),
  value: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    }),
})

export type AmountSchema = z.infer<typeof AmountSchema>

export const AncvInfoSchema = z.strictObject({
  shopId: z
    .string()
    .regex(/^[19][0-9]{7}$/)
    .length(8)
    .meta({
      description:
        'ANCV [Shop ID](https://static.ancv.com/ddmc/connect/PTL/PAP_PTL_avec_interm%C3%A9diaire_Raccordement_et_Shop_ID.pdf). Format: exactly 8 numeric characters with the first digit set as **1** in the live environment and **9** in the test environment.\nExample: 10000008.',
    }),
})

export type AncvInfoSchema = z.infer<typeof AncvInfoSchema>

export const AncvResponseInfoSchema = z.strictObject({
  shopId: z
    .string()
    .meta({
      description:
        'ANCV [Shop ID](https://static.ancv.com/ddmc/connect/PTL/PAP_PTL_avec_interm%C3%A9diaire_Raccordement_et_Shop_ID.pdf). Format: exactly 8 numeric characters with the first digit set as **1** in the live environment and **9** in the test environment.\nExample: 10000008.',
    })
    .exactOptional(),
})

export type AncvResponseInfoSchema = z.infer<typeof AncvResponseInfoSchema>

export const AndroidAppErrorSchema = z.strictObject({
  errorCode: z
    .string()
    .meta({
      description:
        'The error code of the Android app with the `status` of either **error** or **invalid**.',
    })
    .exactOptional(),
  terminalModels: z
    .array(z.string())
    .meta({
      description: 'The list of payment terminal models to which the returned `errorCode` applies.',
    })
    .exactOptional(),
})

export type AndroidAppErrorSchema = z.infer<typeof AndroidAppErrorSchema>

export const AndroidAppSchema = z.strictObject({
  description: z
    .string()
    .meta({
      description:
        'The description that was provided when uploading the app. The description is not shown on the terminal.',
    })
    .exactOptional(),
  errorCode: z
    .string()
    .meta({
      description:
        'The error code of the Android app with the `status` of either **error** or **invalid**.',
      deprecated: true,
    })
    .exactOptional(),
  errors: z
    .array(AndroidAppErrorSchema)
    .meta({ description: 'The list of errors of the Android app.' })
    .exactOptional(),
  id: z.string().meta({ description: 'The unique identifier of the app.' }),
  label: z
    .string()
    .meta({ description: 'The app name that is shown on the terminal.' })
    .exactOptional(),
  packageName: z
    .string()
    .meta({ description: 'The package name that uniquely identifies the Android app.' })
    .exactOptional(),
  status: z
    .enum(['archived', 'error', 'invalid', 'processing', 'ready'])
    .meta({
      description:
        'The status of the app. Possible values: \n* `processing`: the app is being signed and converted to a format that the terminal can handle.\n* `error`: something went wrong. Check that the app matches the [requirements](https://docs.adyen.com/point-of-sale/android-terminals/app-requirements).\n* `invalid`: there is something wrong with the APK file of the app.\n* `ready`: the app has been signed and converted.\n* `archived`: the app is no longer available.',
    }),
  versionCode: z.int32().meta({ description: 'The version number of the app.' }).exactOptional(),
  versionName: z
    .string()
    .meta({ description: 'The app version number that is shown on the terminal.' })
    .exactOptional(),
})

export type AndroidAppSchema = z.infer<typeof AndroidAppSchema>

export const AndroidAppsResponseSchema = z.strictObject({
  data: z
    .array(AndroidAppSchema)
    .meta({ description: 'Apps uploaded for Android payment terminals.' })
    .exactOptional(),
})

export type AndroidAppsResponseSchema = z.infer<typeof AndroidAppsResponseSchema>

export const AndroidCertificateSchema = z.strictObject({
  description: z
    .string()
    .meta({ description: 'The description that was provided when uploading the certificate.' })
    .exactOptional(),
  extension: z
    .string()
    .meta({
      description:
        'The file format of the certificate, as indicated by the file extension. For example, **.cert** or **.pem**.',
    })
    .exactOptional(),
  id: z.string().meta({ description: 'The unique identifier of the certificate.' }),
  name: z
    .string()
    .meta({ description: 'The file name of the certificate. For example, **mycert**.' })
    .exactOptional(),
  notAfter: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date when the certificate stops to be valid.' })
    .exactOptional(),
  notBefore: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date when the certificate starts to be valid.' })
    .exactOptional(),
  status: z.string().meta({ description: 'The status of the certificate.' }).exactOptional(),
})

export type AndroidCertificateSchema = z.infer<typeof AndroidCertificateSchema>

export const AndroidCertificatesResponseSchema = z.strictObject({
  data: z
    .array(AndroidCertificateSchema)
    .meta({ description: 'Uploaded Android certificates for Android payment terminals.' })
    .exactOptional(),
})

export type AndroidCertificatesResponseSchema = z.infer<typeof AndroidCertificatesResponseSchema>

export const ApiCredentialLinksSchema = z.strictObject({
  allowedOrigins: LinksElementSchema.meta({
    description: 'List of allowed origins.',
  }).exactOptional(),
  company: LinksElementSchema.meta({
    description:
      'Company account that the API credential is linked to. Only present for company-level webhooks.',
  }).exactOptional(),
  generateApiKey: LinksElementSchema.meta({
    description:
      'Generates a new API key. When you generate a new one, the existing key remains valid for 24 hours. ',
  }).exactOptional(),
  generateClientKey: LinksElementSchema.meta({
    description:
      'Generates a new client key, used to authenticate client-side requests. When you generate a new one, the existing key remains valid for 24 hours.',
  }).exactOptional(),
  merchant: LinksElementSchema.meta({
    description:
      'The merchant account that the API credential is linked to. Only present for merchant-level API credentials.',
  }).exactOptional(),
  self: LinksElementSchema.meta({ description: 'Link to the resource itself.' }),
})

export type ApiCredentialLinksSchema = z.infer<typeof ApiCredentialLinksSchema>

export const ApiCredentialSchema = z.strictObject({
  _links: ApiCredentialLinksSchema.meta({
    description: 'References to resources linked to the API credential.',
  }).exactOptional(),
  active: z
    .boolean()
    .meta({
      description:
        'Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration.',
    }),
  allowedIpAddresses: z
    .array(z.string())
    .meta({
      description:
        'List of IP addresses from which your client can make requests.\n\nIf the list is empty, we allow requests from any IP.\nIf the list is not empty and we get a request from an IP which is not on the list, you get a security error.',
    }),
  allowedOrigins: z
    .array(AllowedOriginSchema)
    .meta({
      description:
        'List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential.',
    })
    .exactOptional(),
  clientKey: z
    .string()
    .meta({
      description:
        'Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations.',
    }),
  description: z
    .string()
    .max(50)
    .meta({ description: 'Description of the API credential.' })
    .exactOptional(),
  id: z.string().meta({ description: 'Unique identifier of the API credential.' }),
  roles: z
    .array(z.string())
    .meta({
      description:
        'List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential.',
    }),
  subjectDN: z
    .string()
    .meta({ description: 'The subject DN of the certificate issued by Adyen.' })
    .exactOptional(),
  username: z
    .string()
    .meta({
      description:
        'The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**.',
    }),
})

export type ApiCredentialSchema = z.infer<typeof ApiCredentialSchema>

export const ApplePayInfoSchema = z.strictObject({
  domains: z
    .array(z.string())
    .meta({
      description:
        'The list of merchant domains. Maximum: 99 domains per request.\n\nFor more information, see [Apple Pay documentation](https://docs.adyen.com/payment-methods/apple-pay/web-drop-in?tab=adyen-certificate-live_1#going-live).',
    }),
})

export type ApplePayInfoSchema = z.infer<typeof ApplePayInfoSchema>

export const ApplePayResponseInfoSchema = z.strictObject({
  domains: z
    .array(z.string())
    .meta({
      description:
        'The list of merchant domains.\n\nFor more information, see [Apple Pay documentation](https://docs.adyen.com/payment-methods/apple-pay/web-drop-in?tab=adyen-certificate-live_1#going-live).',
    })
    .exactOptional(),
})

export type ApplePayResponseInfoSchema = z.infer<typeof ApplePayResponseInfoSchema>

export const AssociatedPaymentMethodSchema = z.strictObject({
  enabled: z
    .boolean()
    .meta({
      description:
        'Indicates whether the payment method is enabled (**true**) or disabled (**false**).',
    }),
  id: z.string().meta({ description: 'The identifier of the payment method.' }),
  type: z
    .string()
    .meta({
      description:
        'Payment method [variant](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api).\n\nFor payment method variant **cartebancaire**, method-specific details are returned in the [`cartesBancaires`](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/paymentMethodSettings#responses-200-cartesBancaires) object.',
    }),
})

export type AssociatedPaymentMethodSchema = z.infer<typeof AssociatedPaymentMethodSchema>

export const BcmcInfoSchema = z.strictObject({
  enableBcmcMobile: z
    .boolean()
    .meta({
      description:
        'Indicates if [Bancontact mobile](https://docs.adyen.com/payment-methods/bancontact/bancontact-mobile) is enabled.',
    })
    .exactOptional(),
})

export type BcmcInfoSchema = z.infer<typeof BcmcInfoSchema>

export const BcmcResponseInfoSchema = z.strictObject({
  enableBcmcMobile: z
    .boolean()
    .meta({
      description:
        'Indicates if [Bancontact mobile](https://docs.adyen.com/payment-methods/bancontact/bancontact-mobile) is enabled.',
    })
    .exactOptional(),
  transactionDescription: TransactionDescriptionResponseInfoSchema.meta({
    description: 'Information regarding the transaction description.',
  }).exactOptional(),
})

export type BcmcResponseInfoSchema = z.infer<typeof BcmcResponseInfoSchema>

export const BcmcUpdateInfoSchema = z.strictObject({
  transactionDescription: TransactionDescriptionInfoSchema.meta({
    description:
      'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  }).exactOptional(),
})

export type BcmcUpdateInfoSchema = z.infer<typeof BcmcUpdateInfoSchema>

export const BoncardInfoSchema = z.strictObject({
  terminalId: z
    .string()
    .regex(/^[A-Za-z0-9]{6,10}$/)
    .min(6)
    .max(10)
    .meta({
      description:
        'The TerminalID that Boncard assigns to the merchant. Format: 6 to 10 alphanumeric characters.\nExample: 5Z6G8PV9.',
    }),
})

export type BoncardInfoSchema = z.infer<typeof BoncardInfoSchema>

export const BoncardResponseInfoSchema = z.strictObject({
  terminalId: z
    .string()
    .meta({
      description:
        'The TerminalID that Boncard assigns to the merchant. Format: 6 to 10 alphanumeric characters.\nExample: 5Z6G8PV9.',
    })
    .exactOptional(),
})

export type BoncardResponseInfoSchema = z.infer<typeof BoncardResponseInfoSchema>

export const BoncardUpdateInfoSchema = z.strictObject({
  terminalId: z
    .string()
    .regex(/^[A-Za-z0-9]{6,10}$/)
    .min(6)
    .max(10)
    .meta({
      description:
        'The TerminalID that Boncard assigns to the merchant. Format: 6 to 10 alphanumeric characters.\nExample: 5Z6G8PV9.',
    })
    .exactOptional(),
})

export type BoncardUpdateInfoSchema = z.infer<typeof BoncardUpdateInfoSchema>

export const BillingEntitySchema = z.strictObject({
  address: AddressSchema.meta({
    description: 'The address details of the billing entity.',
  }).exactOptional(),
  email: z
    .string()
    .meta({ description: 'The email address of the billing entity.' })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description:
        'The unique identifier of the billing entity, for use as `billingEntityId` when creating an order.',
    })
    .exactOptional(),
  name: z.string().meta({ description: 'The unique name of the billing entity.' }).exactOptional(),
  taxId: z.string().meta({ description: 'The tax number of the billing entity.' }).exactOptional(),
})

export type BillingEntitySchema = z.infer<typeof BillingEntitySchema>

export const BillingEntitiesResponseSchema = z.strictObject({
  data: z
    .array(BillingEntitySchema)
    .meta({ description: 'List of legal entities that can be used for the billing of orders.' })
    .exactOptional(),
})

export type BillingEntitiesResponseSchema = z.infer<typeof BillingEntitiesResponseSchema>

export const CardholderReceiptSchema = z.strictObject({
  headerForAuthorizedReceipt: z
    .string()
    .meta({
      description:
        'The structure of the header to show on the shopper receipt. You can define the order of one or two header lines and blank lines. For example, **header1,header2,filler**. The text of the header lines is defined in the Customer Area under **In-person payments** > **Terminal settings** > **Receipts** in the **Receipt lines** block.',
    })
    .exactOptional(),
})

export type CardholderReceiptSchema = z.infer<typeof CardholderReceiptSchema>

export const CarnetInfoSchema = z.strictObject({
  addMccAcronym: z
    .boolean()
    .meta({
      description:
        'Indicates whether to add the MCC acronym to the merchant name for Prosa acquirer in Mexico.\nWhen set to **true**, the MCC acronym is automatically appended to the merchant name.\nDefault: **false**.',
    })
    .exactOptional(),
  transactionDescription: TransactionDescriptionInfoSchema.meta({
    description:
      'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  }).exactOptional(),
})

export type CarnetInfoSchema = z.infer<typeof CarnetInfoSchema>

export const CarnetResponseInfoSchema = z.strictObject({
  transactionDescription: TransactionDescriptionResponseInfoSchema.meta({
    description: 'Information regarding the transaction description.',
  }).exactOptional(),
})

export type CarnetResponseInfoSchema = z.infer<typeof CarnetResponseInfoSchema>

export const CartesBancairesInfoSchema = z.strictObject({
  siret: z.string().meta({ description: 'Cartes Bancaires SIRET. Format: 14 digits.' }),
  transactionDescription: TransactionDescriptionInfoSchema.meta({
    description:
      'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  }).exactOptional(),
})

export type CartesBancairesInfoSchema = z.infer<typeof CartesBancairesInfoSchema>

export const CartesBancairesResponseInfoSchema = z.strictObject({
  siret: z
    .string()
    .meta({ description: 'Cartes Bancaires SIRET. Format: 14 digits.' })
    .exactOptional(),
  transactionDescription: TransactionDescriptionResponseInfoSchema.meta({
    description: 'Information regarding the transaction description.',
  }).exactOptional(),
})

export type CartesBancairesResponseInfoSchema = z.infer<typeof CartesBancairesResponseInfoSchema>

export const CartesBancairesUpdateInfoSchema = z.strictObject({
  transactionDescription: TransactionDescriptionInfoSchema.meta({
    description:
      'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  }).exactOptional(),
})

export type CartesBancairesUpdateInfoSchema = z.infer<typeof CartesBancairesUpdateInfoSchema>

export const CashAppUpdateInfoSchema = z.strictObject({
  logoUrl: z
    .string()
    .meta({ description: 'The URL of the logo image shown in Cash App checkout next to payments.' })
    .exactOptional(),
  merchantName: z
    .string()
    .meta({ description: 'The merchant display name shown in Cash App checkout.' })
    .exactOptional(),
})

export type CashAppUpdateInfoSchema = z.infer<typeof CashAppUpdateInfoSchema>

export const ClearpayInfoSchema = z.strictObject({
  supportUrl: z.string().meta({ description: 'Support Url' }),
})

export type ClearpayInfoSchema = z.infer<typeof ClearpayInfoSchema>

export const ClearpayResponseInfoSchema = z.strictObject({
  supportUrl: z.string().meta({ description: 'Support Url' }).exactOptional(),
})

export type ClearpayResponseInfoSchema = z.infer<typeof ClearpayResponseInfoSchema>

export const CommissionSchema = z.strictObject({
  fixedAmount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'A fixed commission fee, in minor units.' })
    .exactOptional(),
  variablePercentage: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'A variable commission fee, in basis points.' })
    .exactOptional(),
})

export type CommissionSchema = z.infer<typeof CommissionSchema>

export const CompanyLinksSchema = z.strictObject({
  apiCredentials: LinksElementSchema.exactOptional(),
  self: LinksElementSchema.meta({ description: 'Link to the resource itself.' }),
  users: LinksElementSchema.exactOptional(),
  webhooks: LinksElementSchema.exactOptional(),
})

export type CompanyLinksSchema = z.infer<typeof CompanyLinksSchema>

export const DataCenterSchema = z.strictObject({
  livePrefix: z
    .string()
    .meta({
      description:
        'The unique [live URL prefix](https://docs.adyen.com/development-resources/live-endpoints#live-url-prefix) for your live endpoint. Each data center has its own live URL prefix.\n\nThis field is empty for requests made in the test environment.',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'The name assigned to a data center, for example **EU** for the European data center. Possible values are:\n\n* **default**: the European data center. This value is always returned in the test environment. \n* **AU**\n* **EU**\n* **US**',
    })
    .exactOptional(),
})

export type DataCenterSchema = z.infer<typeof DataCenterSchema>

export const CompanySchema = z.strictObject({
  _links: CompanyLinksSchema.meta({
    description: 'References to resources connected with this company.',
  }).exactOptional(),
  dataCenters: z
    .array(DataCenterSchema)
    .meta({
      description:
        'List of available data centers.\n\nAdyen has several data centers around the world.In the URL that you use for making API requests, we recommend you use the live URL prefix from the data center closest to your shoppers.',
    })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'Your description for the company account, maximum 300 characters' })
    .exactOptional(),
  id: z
    .string()
    .meta({ description: 'The unique identifier of the company account.' })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The legal or trading name of the company.' })
    .exactOptional(),
  reference: z.string().meta({ description: 'Your reference to the account' }).exactOptional(),
  status: z
    .string()
    .meta({
      description:
        'The status of the company account.\n\nPossible values:\n\n* **Active**: Users can log in. Processing and payout capabilities depend on the status of the merchant account.\n* **Inactive**: Users can log in. Payment processing and payouts are disabled.\n* **Closed**: The company account is closed and this cannot be reversed. Users cannot log in. Payment processing and payouts are disabled.',
    })
    .exactOptional(),
})

export type CompanySchema = z.infer<typeof CompanySchema>

export const CompanyApiCredentialSchema = z.strictObject({
  _links: ApiCredentialLinksSchema.meta({
    description: 'References to resources linked to the API credential.',
  }).exactOptional(),
  active: z
    .boolean()
    .meta({
      description:
        'Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration.',
    }),
  allowedIpAddresses: z
    .array(z.string())
    .meta({
      description:
        'List of IP addresses from which your client can make requests.\n\nIf the list is empty, we allow requests from any IP.\nIf the list is not empty and we get a request from an IP which is not on the list, you get a security error.',
    }),
  allowedOrigins: z
    .array(AllowedOriginSchema)
    .meta({
      description:
        'List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential.',
    })
    .exactOptional(),
  associatedMerchantAccounts: z
    .array(z.string())
    .meta({
      description:
        'List of merchant accounts that the API credential has explicit access to. \n If the credential has access to a company, this implies access to all merchant accounts and no merchants for that company will be included.',
    })
    .exactOptional(),
  clientKey: z
    .string()
    .meta({
      description:
        'Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations.',
    }),
  description: z
    .string()
    .max(50)
    .meta({ description: 'Description of the API credential.' })
    .exactOptional(),
  id: z.string().meta({ description: 'Unique identifier of the API credential.' }),
  roles: z
    .array(z.string())
    .meta({
      description:
        'List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential.',
    }),
  subjectDN: z
    .string()
    .meta({ description: 'The subject DN of the certificate issued by Adyen.' })
    .exactOptional(),
  username: z
    .string()
    .meta({
      description:
        'The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**.',
    }),
})

export type CompanyApiCredentialSchema = z.infer<typeof CompanyApiCredentialSchema>

export const NameSchema = z.strictObject({
  firstName: z.string().max(80).meta({ description: 'The first name.' }),
  lastName: z.string().max(80).meta({ description: 'The last name.' }),
})

export type NameSchema = z.infer<typeof NameSchema>

export const CompanyUserSchema = z.strictObject({
  _links: LinksSchema.meta({
    description: 'References to resources connected with this user.',
  }).exactOptional(),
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
  apps: z
    .array(z.string())
    .meta({ description: 'Set of apps available to this user' })
    .exactOptional(),
  associatedMerchantAccounts: z
    .array(z.string())
    .meta({
      description:
        'The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) associated with this user.',
    })
    .exactOptional(),
  email: z.string().meta({ description: 'The email address of the user.' }),
  id: z.string().meta({ description: 'The unique identifier of the user.' }),
  name: NameSchema.meta({ description: "The user's full name." }).exactOptional(),
  roles: z
    .array(z.string())
    .meta({
      description: 'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
    }),
  timeZoneCode: z
    .string()
    .meta({
      description:
        'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
    }),
  username: z.string().min(1).max(255).meta({ description: 'The username for this user.' }),
})

export type CompanyUserSchema = z.infer<typeof CompanyUserSchema>

export const CurrencySchema = z.strictObject({
  amount: z
    .int32()
    .meta({
      description:
        'Surcharge amount per transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
    })
    .exactOptional(),
  currencyCode: z
    .string()
    .meta({
      description:
        'Three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes). For example, **AUD**.',
    }),
  maxAmount: z
    .int32()
    .meta({
      description:
        'The maximum surcharge amount per transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
    })
    .exactOptional(),
  percentage: z
    .number()
    .meta({
      description:
        'Surcharge percentage per transaction. The maximum number of decimal places is two. For example, **1%** or **2.27%**.',
    })
    .exactOptional(),
})

export type CurrencySchema = z.infer<typeof CurrencySchema>

export const ConfigurationSchema = z.strictObject({
  brand: z
    .string()
    .meta({
      description:
        'Payment method, like **eftpos_australia** or **mc**. See the [possible values](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api). ',
    }),
  commercial: z
    .boolean()
    .meta({ description: 'Set to **true** to apply surcharges only to commercial/business cards.' })
    .exactOptional(),
  country: z
    .array(z.string())
    .meta({
      description:
        'The country/region of the card issuer. If used, the surcharge settings only apply to the card issued in that country/region.',
    })
    .exactOptional(),
  currencies: z
    .array(CurrencySchema)
    .meta({ description: 'Currency and percentage or amount of the surcharge.' }),
  sources: z
    .array(z.string())
    .meta({ description: 'Funding source. Possible values:\n* **Credit**\n* **Debit**' })
    .exactOptional(),
})

export type ConfigurationSchema = z.infer<typeof ConfigurationSchema>

export const UrlSchema = z.strictObject({
  encrypted: z
    .boolean()
    .meta({ description: 'Indicates if the message sent to this URL should be encrypted.' })
    .exactOptional(),
  password: z
    .string()
    .meta({ description: 'The password for authentication of the notifications.' })
    .exactOptional(),
  url: z
    .string()
    .meta({ description: 'The URL in the format: http(s)://domain.com.' })
    .exactOptional(),
  username: z
    .string()
    .meta({ description: 'The username for authentication of the notifications.' })
    .exactOptional(),
})

export type UrlSchema = z.infer<typeof UrlSchema>

export const EventUrlSchema = z.strictObject({
  eventLocalUrls: z
    .array(UrlSchema)
    .meta({
      description: 'One or more local URLs to send event notifications to when using Terminal API.',
    })
    .exactOptional(),
  eventPublicUrls: z
    .array(UrlSchema)
    .meta({
      description:
        'One or more public URLs to send event notifications to when using Terminal API.',
    })
    .exactOptional(),
})

export type EventUrlSchema = z.infer<typeof EventUrlSchema>

export const ConnectivitySchema = z.strictObject({
  simcardStatus: z
    .enum(['ACTIVATED', 'INVENTORY'])
    .meta({
      description:
        "Indicates the status of the SIM card in the payment terminal. Can be updated and received only at terminal level, and only for models that support cellular connectivity.\n\nPossible values:\n* **ACTIVATED**: the SIM card is activated. Cellular connectivity may still need to be enabled on the terminal itself, in the **Network** settings.\n* **INVENTORY**: the SIM card is not activated. The terminal can't use cellular connectivity.",
    })
    .exactOptional(),
  terminalIPAddressURL: EventUrlSchema.meta({
    description:
      'The list of local and public URLs to send notifications to when using local integrations.',
  }).exactOptional(),
})

export type ConnectivitySchema = z.infer<typeof ConnectivitySchema>

export const ContactSchema = z.strictObject({
  email: z.string().meta({ description: "The individual's email address." }).exactOptional(),
  firstName: z.string().meta({ description: "The individual's first name." }).exactOptional(),
  infix: z
    .string()
    .meta({ description: "The infix in the individual's name, if any." })
    .exactOptional(),
  lastName: z.string().meta({ description: "The individual's last name." }).exactOptional(),
  phoneNumber: z
    .string()
    .meta({
      description:
        "The individual's phone number, specified as 10-14 digits with an optional `+` prefix.",
    })
    .exactOptional(),
})

export type ContactSchema = z.infer<typeof ContactSchema>

export const CreateAllowedOriginRequestSchema = z.strictObject({
  _links: LinksSchema.meta({
    description: 'References to resources linked to the allowed origin.',
  }).exactOptional(),
  domain: z
    .string()
    .meta({ description: 'Domain of the allowed origin.', examples: ['https://adyen.com'] }),
  id: z.string().meta({ description: 'Unique identifier of the allowed origin.' }).exactOptional(),
})

export type CreateAllowedOriginRequestSchema = z.infer<typeof CreateAllowedOriginRequestSchema>

export const CreateApiCredentialResponseSchema = z.strictObject({
  _links: ApiCredentialLinksSchema.meta({
    description: 'References to resources linked to the API credential.',
  }).exactOptional(),
  active: z
    .boolean()
    .meta({
      description:
        'Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration.',
    }),
  allowedIpAddresses: z
    .array(z.string())
    .meta({
      description:
        'List of IP addresses from which your client can make requests.\n\nIf the list is empty, we allow requests from any IP.\nIf the list is not empty and we get a request from an IP which is not on the list, you get a security error.',
    }),
  allowedOrigins: z
    .array(AllowedOriginSchema)
    .meta({
      description:
        'List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential.',
    })
    .exactOptional(),
  apiKey: z.string().meta({ description: 'The API key for the API credential that was created.' }),
  clientKey: z
    .string()
    .meta({
      description:
        'Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations.',
    }),
  description: z
    .string()
    .max(50)
    .meta({ description: 'Description of the API credential.' })
    .exactOptional(),
  id: z.string().meta({ description: 'Unique identifier of the API credential.' }),
  password: z
    .string()
    .meta({ description: 'The password for the API credential that was created.' }),
  roles: z
    .array(z.string())
    .meta({
      description:
        'List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential.',
    }),
  subjectDN: z
    .string()
    .meta({ description: 'The subject DN of the certificate issued by Adyen.' })
    .exactOptional(),
  username: z
    .string()
    .meta({
      description:
        'The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**.',
    }),
})

export type CreateApiCredentialResponseSchema = z.infer<typeof CreateApiCredentialResponseSchema>

export const CreateCompanyApiCredentialRequestSchema = z.strictObject({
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
})

export type CreateCompanyApiCredentialRequestSchema = z.infer<
  typeof CreateCompanyApiCredentialRequestSchema
>

export const CreateCompanyApiCredentialResponseSchema = z.strictObject({
  _links: ApiCredentialLinksSchema.meta({
    description: 'References to resources linked to the API credential.',
  }).exactOptional(),
  active: z
    .boolean()
    .meta({
      description:
        'Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration.',
    }),
  allowedIpAddresses: z
    .array(z.string())
    .meta({
      description:
        'List of IP addresses from which your client can make requests.\n\nIf the list is empty, we allow requests from any IP.\nIf the list is not empty and we get a request from an IP which is not on the list, you get a security error.',
    }),
  allowedOrigins: z
    .array(AllowedOriginSchema)
    .meta({
      description:
        'List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential.',
    })
    .exactOptional(),
  apiKey: z.string().meta({ description: 'The API key for the API credential that was created.' }),
  associatedMerchantAccounts: z
    .array(z.string())
    .meta({ description: 'List of merchant accounts that the API credential has access to.' }),
  clientKey: z
    .string()
    .meta({
      description:
        'Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations.',
    }),
  description: z
    .string()
    .max(50)
    .meta({ description: 'Description of the API credential.' })
    .exactOptional(),
  id: z.string().meta({ description: 'Unique identifier of the API credential.' }),
  password: z
    .string()
    .meta({ description: 'The password for the API credential that was created.' }),
  roles: z
    .array(z.string())
    .meta({
      description:
        'List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential.',
    }),
  subjectDN: z
    .string()
    .meta({ description: 'The subject DN of the certificate issued by Adyen.' })
    .exactOptional(),
  username: z
    .string()
    .meta({
      description:
        'The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**.',
    }),
})

export type CreateCompanyApiCredentialResponseSchema = z.infer<
  typeof CreateCompanyApiCredentialResponseSchema
>

export const CreateCompanyUserRequestSchema = z.strictObject({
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
      description: 'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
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
})

export type CreateCompanyUserRequestSchema = z.infer<typeof CreateCompanyUserRequestSchema>

export const CreateCompanyUserResponseSchema = z.strictObject({
  _links: LinksSchema.meta({
    description: 'References to resources connected with this user.',
  }).exactOptional(),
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
  apps: z
    .array(z.string())
    .meta({ description: 'Set of apps available to this user' })
    .exactOptional(),
  associatedMerchantAccounts: z
    .array(z.string())
    .meta({
      description:
        'The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) associated with this user.',
    })
    .exactOptional(),
  email: z.string().meta({ description: 'The email address of the user.' }),
  id: z.string().meta({ description: 'The unique identifier of the user.' }),
  name: NameSchema.meta({ description: "The user's full name." }).exactOptional(),
  roles: z
    .array(z.string())
    .meta({
      description: 'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
    }),
  timeZoneCode: z
    .string()
    .meta({
      description:
        'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
    }),
  username: z.string().min(1).max(255).meta({ description: 'The username for this user.' }),
})

export type CreateCompanyUserResponseSchema = z.infer<typeof CreateCompanyUserResponseSchema>

export const CreateCompanyWebhookRequestSchema = z.strictObject({
  acceptsExpiredCertificate: z
    .boolean()
    .meta({
      description: 'Indicates if expired SSL certificates are accepted. Default value: **false**.',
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
  password: z.string().meta({ description: 'Password to access the webhook URL.' }).exactOptional(),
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
})

export type CreateCompanyWebhookRequestSchema = z.infer<typeof CreateCompanyWebhookRequestSchema>

export const CreateMerchantApiCredentialRequestSchema = z.strictObject({
  allowedOrigins: z
    .array(z.string())
    .meta({
      description:
        'The list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the new API credential.',
    })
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
})

export type CreateMerchantApiCredentialRequestSchema = z.infer<
  typeof CreateMerchantApiCredentialRequestSchema
>

export const CreateMerchantRequestSchema = z.strictObject({
  businessLineId: z
    .string()
    .meta({
      description:
        'The unique identifier of the [business line](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businessLines). Required for an Adyen for Platforms Manage integration.',
    })
    .exactOptional(),
  companyId: z.string().meta({ description: 'The unique identifier of the company account.' }),
  description: z
    .string()
    .max(300)
    .meta({ description: 'Your description for the merchant account, maximum 300 characters.' })
    .exactOptional(),
  legalEntityId: z
    .string()
    .meta({
      description:
        'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities). Required for an Adyen for Platforms Manage integration.',
    })
    .exactOptional(),
  pricingPlan: z
    .string()
    .meta({
      description:
        'Sets the pricing plan for the merchant account. Required for an Adyen for Platforms Manage integration. Your Adyen contact will provide the values that you can use.',
    })
    .exactOptional(),
  reference: z
    .string()
    .meta({
      description:
        'Your reference for the merchant account. To make this reference the unique identifier of the merchant account, your Adyen contact can set up a template on your company account. The template can have 6 to 255 characters with upper- and lower-case letters, underscores, and numbers. When your company account has a template, then the `reference` is required and must be unique within the company account.',
    })
    .exactOptional(),
  salesChannels: z
    .array(z.string())
    .meta({ description: 'List of sales channels that the merchant will process payments with' })
    .exactOptional(),
})

export type CreateMerchantRequestSchema = z.infer<typeof CreateMerchantRequestSchema>

export const CreateMerchantResponseSchema = z.strictObject({
  businessLineId: z
    .string()
    .meta({
      description:
        'The unique identifier of the [business line](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businessLines).',
    })
    .exactOptional(),
  companyId: z
    .string()
    .meta({ description: 'The unique identifier of the company account.' })
    .exactOptional(),
  description: z
    .string()
    .max(300)
    .meta({ description: 'Your description for the merchant account, maximum 300 characters.' })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description:
        'The unique identifier of the merchant account. If Adyen set up a template for the `reference`, then the `id` will have the same value as the `reference` that you sent in the request. Otherwise, the value is generated by Adyen.',
    })
    .exactOptional(),
  legalEntityId: z
    .string()
    .meta({
      description:
        'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities).',
    })
    .exactOptional(),
  pricingPlan: z
    .string()
    .meta({
      description:
        'Partner pricing plan for the merchant, applicable for merchants under AfP managed company accounts.',
    })
    .exactOptional(),
  reference: z
    .string()
    .meta({ description: 'Your reference for the merchant account.' })
    .exactOptional(),
})

export type CreateMerchantResponseSchema = z.infer<typeof CreateMerchantResponseSchema>

export const CreateMerchantUserRequestSchema = z.strictObject({
  accountGroups: z
    .array(z.string())
    .meta({
      description:
        'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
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
      description: 'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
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
})

export type CreateMerchantUserRequestSchema = z.infer<typeof CreateMerchantUserRequestSchema>

export const CreateMerchantWebhookRequestSchema = z.strictObject({
  acceptsExpiredCertificate: z
    .boolean()
    .meta({
      description: 'Indicates if expired SSL certificates are accepted. Default value: **false**.',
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
  networkType: z
    .enum(['local', 'public'])
    .meta({
      description:
        'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
    })
    .exactOptional(),
  password: z.string().meta({ description: 'Password to access the webhook URL.' }).exactOptional(),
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
})

export type CreateMerchantWebhookRequestSchema = z.infer<typeof CreateMerchantWebhookRequestSchema>

export const CreateUserResponseSchema = z.strictObject({
  _links: LinksSchema.meta({
    description: 'References to resources connected with this user.',
  }).exactOptional(),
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
  apps: z
    .array(z.string())
    .meta({ description: 'Set of apps available to this user' })
    .exactOptional(),
  email: z.string().meta({ description: 'The email address of the user.' }),
  id: z.string().meta({ description: 'The unique identifier of the user.' }),
  name: NameSchema.meta({ description: "The user's full name." }).exactOptional(),
  roles: z
    .array(z.string())
    .meta({
      description: 'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
    }),
  timeZoneCode: z
    .string()
    .meta({
      description:
        'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
    }),
  username: z.string().min(1).max(255).meta({ description: 'The username for this user.' }),
})

export type CreateUserResponseSchema = z.infer<typeof CreateUserResponseSchema>

export const CupResponseInfoSchema = z.strictObject({
  transactionDescription: TransactionDescriptionResponseInfoSchema.meta({
    description: 'Information regarding the transaction description.',
  }).exactOptional(),
})

export type CupResponseInfoSchema = z.infer<typeof CupResponseInfoSchema>

export const CustomNotificationSchema = z.strictObject({
  amount: AmountSchema.meta({
    description:
      'The amount of the payment that the notification is about. Set the value in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
  }).exactOptional(),
  eventCode: z
    .string()
    .meta({
      description:
        'The event that caused the notification to be sent.Currently supported values:\n* **AUTHORISATION**\n* **CANCELLATION**\n* **REFUND**\n* **CAPTURE**\n* **REPORT_AVAILABLE**\n* **CHARGEBACK**\n* **REQUEST_FOR_INFORMATION**\n* **NOTIFICATION_OF_CHARGEBACK**\n* **NOTIFICATIONTEST**\n* **ORDER_OPENED**\n* **ORDER_CLOSED**\n* **CHARGEBACK_REVERSED**\n* **REFUNDED_REVERSED**\n* **REFUND_WITH_DATA**',
    })
    .exactOptional(),
  eventDate: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time of the event. Format: [ISO 8601](http://www.w3.org/TR/NOTE-datetime), YYYY-MM-DDThh:mm:ssTZD.',
    })
    .exactOptional(),
  merchantReference: z
    .string()
    .meta({ description: 'Your reference for the custom test notification.' })
    .exactOptional(),
  paymentMethod: z
    .string()
    .meta({
      description:
        'The payment method for the payment that the notification is about. Possible values:\n* **amex**\n* **visa**\n* **mc**\n* **maestro**\n* **bcmc**\n* **paypal**\n * **sms**\n * **bankTransfer_NL**\n* **bankTransfer_DE**\n* **bankTransfer_BE**\n* **ideal**\n* **elv**\n* **sepadirectdebit**\n',
    })
    .exactOptional(),
  reason: z
    .string()
    .meta({ description: 'A description of what caused the notification.' })
    .exactOptional(),
  success: z
    .boolean()
    .meta({
      description:
        'The outcome of the event which the notification is about. Set to either **true** or **false**. ',
    })
    .exactOptional(),
})

export type CustomNotificationSchema = z.infer<typeof CustomNotificationSchema>

export const DccSchema = z.strictObject({
  enableDcc: z
    .boolean()
    .meta({
      description:
        'Enable Dynamic Currency Conversion (DCC). When you enable DCC, you are responsible for complying with [DCC receipt requirements and terms of use](https://help.adyen.com/en_US/knowledge/in-person-payments/terminal-features/dynamic-currency-conversion-dcc-rules-regulations).',
    })
    .exactOptional(),
})

export type DccSchema = z.infer<typeof DccSchema>

export const DinersInfoSchema = z.strictObject({
  midNumber: z
    .string()
    .max(14)
    .meta({
      description:
        'MID (Merchant ID) number. Required for merchants operating in Japan.\nFormat: 14 numeric characters.',
    })
    .exactOptional(),
  reuseMidNumber: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Indicates whether the JCB Merchant ID is reused from a previously configured JCB payment method.\nThe default value is **false**.\nFor merchants operating in Japan, this field is required and must be set to **true**.',
    }),
  serviceLevel: z
    .enum(['noContract', 'gatewayContract'])
    .meta({
      description:
        'Specifies the service level (settlement type) of this payment method. Required for merchants operating in Japan. Possible values:\n * **noContract**: Adyen holds the contract with JCB.\n * **gatewayContract**: JCB receives the settlement and handles disputes, then pays out to you or your sub-merchant directly.',
    })
    .exactOptional(),
  transactionDescription: TransactionDescriptionInfoSchema.meta({
    description:
      'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  }).exactOptional(),
})

export type DinersInfoSchema = z.infer<typeof DinersInfoSchema>

export const DinersResponseInfoSchema = z.strictObject({
  midNumber: z.string().meta({ description: 'MID (Merchant ID) number.' }).exactOptional(),
  reuseMidNumber: z
    .boolean()
    .meta({
      description:
        'Indicates whether the JCB Merchant ID is reused from a previously configured JCB payment method.',
    })
    .exactOptional(),
  serviceLevel: z
    .string()
    .meta({
      description:
        'The service level (settlement type) of this payment method. Possible values:\n * **noContract**: Adyen holds the contract with JCB.\n * **gatewayContract**: JCB receives the settlement and handles disputes, then pays out to you or your sub-merchant directly.',
    })
    .exactOptional(),
  transactionDescription: TransactionDescriptionResponseInfoSchema.meta({
    description: 'Information regarding the transaction description.',
  }).exactOptional(),
})

export type DinersResponseInfoSchema = z.infer<typeof DinersResponseInfoSchema>

export const DiscoverResponseInfoSchema = z.strictObject({
  transactionDescription: TransactionDescriptionResponseInfoSchema.meta({
    description: 'Information regarding the transaction description.',
  }).exactOptional(),
})

export type DiscoverResponseInfoSchema = z.infer<typeof DiscoverResponseInfoSchema>

export const EFTDirectDebitCAResponseInfoSchema = z.strictObject({
  transactionDescription: TransactionDescriptionResponseInfoSchema.meta({
    description: 'Information regarding the transaction description.',
  }).exactOptional(),
})

export type EFTDirectDebitCAResponseInfoSchema = z.infer<typeof EFTDirectDebitCAResponseInfoSchema>

export const EbtInfoSchema = z.strictObject({
  fnaNumber: z
    .string()
    .regex(/^[0-9]{7}$/)
    .max(7)
    .meta({ description: 'Food and Nutrition Administration (FNA) number for EBT.' }),
})

export type EbtInfoSchema = z.infer<typeof EbtInfoSchema>

export const EbtResponseInfoSchema = z.strictObject({
  fnaNumber: z
    .string()
    .meta({ description: 'Food and Nutrition Administration (FNA) number for EBT.' })
    .exactOptional(),
})

export type EbtResponseInfoSchema = z.infer<typeof EbtResponseInfoSchema>

export const EbtUpdateInfoSchema = z.strictObject({
  fnaNumber: z
    .string()
    .regex(/^[0-9]{7}$/)
    .max(7)
    .meta({ description: 'Food and Nutrition Administration (FNA) number for EBT.' }),
})

export type EbtUpdateInfoSchema = z.infer<typeof EbtUpdateInfoSchema>

export const EftPosAustraliaResponseInfoSchema = z.strictObject({
  transactionDescription: TransactionDescriptionResponseInfoSchema.meta({
    description: 'Information regarding the transaction description.',
  }).exactOptional(),
})

export type EftPosAustraliaResponseInfoSchema = z.infer<typeof EftPosAustraliaResponseInfoSchema>

export const ExternalTerminalActionSchema = z.strictObject({
  actionType: z
    .string()
    .meta({
      description:
        'The type of terminal action: **InstallAndroidApp**, **UninstallAndroidApp**, **InstallAndroidCertificate**, or **UninstallAndroidCertificate**.',
    })
    .exactOptional(),
  config: z
    .string()
    .meta({ description: 'Technical information about the terminal action.' })
    .exactOptional(),
  confirmedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time when the action was carried out.' })
    .exactOptional(),
  id: z.string().meta({ description: 'The unique ID of the terminal action.' }).exactOptional(),
  result: z.string().meta({ description: 'The result message for the action.' }).exactOptional(),
  scheduledAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time when the action was scheduled to happen.' })
    .exactOptional(),
  status: z
    .string()
    .meta({
      description:
        'The status of the terminal action: **pending**, **successful**, **failed**, **cancelled**, or **tryLater**.',
    })
    .exactOptional(),
  terminalId: z
    .string()
    .meta({ description: 'The unique ID of the terminal that the action applies to.' })
    .exactOptional(),
})

export type ExternalTerminalActionSchema = z.infer<typeof ExternalTerminalActionSchema>

export const FileSchema = z.strictObject({
  data: z
    .string()
    .meta({ description: 'The certificate content converted to a Base64-encoded string.' }),
  name: z
    .string()
    .meta({ description: 'The name of the certificate. Must be unique across Wi-Fi profiles.' }),
})

export type FileSchema = z.infer<typeof FileSchema>

export const ForceRebootDetailsSchema = z.strictObject({
  type: z
    .literal('ForceReboot')
    .default('ForceReboot')
    .meta({
      description:
        'The type of terminal action. The value **ForceReboot** triggers an immediate reboot of the specified terminal(s).',
    })
    .exactOptional(),
})

export type ForceRebootDetailsSchema = z.infer<typeof ForceRebootDetailsSchema>

export const GenerateApiKeyResponseSchema = z.strictObject({
  apiKey: z.string().meta({ description: 'The generated API key.' }),
})

export type GenerateApiKeyResponseSchema = z.infer<typeof GenerateApiKeyResponseSchema>

export const GenerateClientKeyResponseSchema = z.strictObject({
  clientKey: z.string().meta({ description: 'Generated client key' }),
})

export type GenerateClientKeyResponseSchema = z.infer<typeof GenerateClientKeyResponseSchema>

export const GenerateHmacKeyResponseSchema = z.strictObject({
  hmacKey: z.string().meta({ description: 'The HMAC key generated for this webhook.' }),
})

export type GenerateHmacKeyResponseSchema = z.infer<typeof GenerateHmacKeyResponseSchema>

export const GenericPmWithTdiInfoSchema = z.strictObject({
  transactionDescription: TransactionDescriptionInfoSchema.meta({
    description:
      'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  }).exactOptional(),
})

export type GenericPmWithTdiInfoSchema = z.infer<typeof GenericPmWithTdiInfoSchema>

export const GenericPmWithTdiUpdateInfoSchema = z.strictObject({
  transactionDescription: TransactionDescriptionInfoSchema.meta({
    description:
      'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  }).exactOptional(),
})

export type GenericPmWithTdiUpdateInfoSchema = z.infer<typeof GenericPmWithTdiUpdateInfoSchema>

export const GirocardResponseInfoSchema = z.strictObject({
  transactionDescription: TransactionDescriptionResponseInfoSchema.meta({
    description: 'Information regarding the transaction description.',
  }).exactOptional(),
})

export type GirocardResponseInfoSchema = z.infer<typeof GirocardResponseInfoSchema>

export const GivexInfoSchema = z.strictObject({
  currencyCode: z
    .string()
    .meta({ description: 'The three-character ISO currency code, such as **EUR**.' }),
  password: z.string().meta({ description: 'The password provided by the acquirer.' }),
  paymentFlow: z
    .enum(['Ecommerce', 'POS'])
    .meta({ description: 'The sales channel used for the payment.' }),
  username: z.string().meta({ description: 'The username provided by the acquirer.' }),
})

export type GivexInfoSchema = z.infer<typeof GivexInfoSchema>

export const GivexResponseInfoSchema = z.strictObject({
  currencyCode: z
    .string()
    .meta({ description: 'The three-character ISO currency code' })
    .exactOptional(),
  password: z
    .string()
    .meta({ description: 'The password provided by the acquirer.' })
    .exactOptional(),
  paymentFlow: z
    .string()
    .meta({ description: 'The sales channel used for the payment.' })
    .exactOptional(),
  username: z
    .string()
    .meta({ description: 'The username provided by the acquirer.' })
    .exactOptional(),
})

export type GivexResponseInfoSchema = z.infer<typeof GivexResponseInfoSchema>

export const GooglePayInfoSchema = z.strictObject({
  merchantId: z
    .string()
    .min(16)
    .max(20)
    .meta({
      description:
        'Google Pay [Merchant ID](https://support.google.com/paymentscenter/answer/7163092?hl=en). Character length and limitations: 16 alphanumeric characters or 20 numeric characters.',
    }),
  reuseMerchantId: z
    .boolean()
    .meta({
      description:
        'Indicates whether the Google Pay Merchant ID is used for several merchant accounts. Default value: **false**.',
    })
    .exactOptional(),
})

export type GooglePayInfoSchema = z.infer<typeof GooglePayInfoSchema>

export const GooglePayResponseInfoSchema = z.strictObject({
  merchantId: z.string().meta({ description: 'Google Pay [Merchant ID]' }).exactOptional(),
  reuseMerchantId: z
    .boolean()
    .meta({
      description:
        'Indicates whether the Google Pay Merchant ID is used for several merchant accounts.',
    })
    .exactOptional(),
})

export type GooglePayResponseInfoSchema = z.infer<typeof GooglePayResponseInfoSchema>

export const GratuitySchema = z.strictObject({
  allowCustomAmount: z
    .boolean()
    .meta({
      description:
        'Indicates whether one of the predefined tipping options is to let the shopper enter a custom tip. If **true**, only three of the other options defined in `predefinedTipEntries` are shown.',
    })
    .exactOptional(),
  currency: z
    .string()
    .meta({ description: 'The currency that the tipping settings apply to.' })
    .exactOptional(),
  predefinedTipEntries: z
    .array(z.string())
    .meta({
      description:
        'Tipping options the shopper can choose from if `usePredefinedTipEntries` is **true**. The maximum number of predefined options is four, or three plus the option to enter a custom tip.\nThe options can be a mix of:\n\n- A percentage of the transaction amount. Example: **5%**\n- A tip amount in [minor units](https://docs.adyen.com/development-resources/currency-codes). Example: **500** for a EUR 5 tip.',
    })
    .exactOptional(),
  usePredefinedTipEntries: z
    .boolean()
    .meta({
      description:
        'Indicates whether the terminal shows a prompt to enter a tip (**false**), or predefined tipping options to choose from (**true**).',
    })
    .exactOptional(),
})

export type GratuitySchema = z.infer<typeof GratuitySchema>

export const HardwareSchema = z.strictObject({
  displayMaximumBackLight: z
    .int32()
    .meta({
      description:
        'The brightness of the display when the terminal is being used, expressed as a percentage.',
    })
    .exactOptional(),
  resetTotalsHour: z
    .int32()
    .meta({
      description:
        'The hour of the day when the terminal is set to reset the Totals report. By default, the reset hour is at 6:00 AM in the timezone of the terminal. Minimum value: 0, maximum value: 23.',
    })
    .exactOptional(),
  restartHour: z
    .int32()
    .meta({
      description:
        'The hour of the day when the terminal is set to reboot to apply the configuration and software updates. By default, the restart hour is at 6:00 AM in the timezone of the terminal. Minimum value: 0, maximum value: 23.',
    })
    .exactOptional(),
})

export type HardwareSchema = z.infer<typeof HardwareSchema>

export const HomeScreenSettingsSchema = z.strictObject({
  hideNavigationBar: z
    .boolean()
    .meta({ description: 'Hide/show the navigation bar.' })
    .exactOptional(),
  showPaymentsMenu: z
    .boolean()
    .meta({ description: 'Show/hide the payments menu.' })
    .exactOptional(),
  showSettingsMenu: z
    .boolean()
    .meta({ description: 'Show/hide the settings menu.' })
    .exactOptional(),
})

export type HomeScreenSettingsSchema = z.infer<typeof HomeScreenSettingsSchema>

export const IdNameSchema = z.strictObject({
  id: z.string().meta({ description: 'The identifier of the terminal model.' }).exactOptional(),
  name: z.string().meta({ description: 'The name of the terminal model.' }).exactOptional(),
})

export type IdNameSchema = z.infer<typeof IdNameSchema>

export const IdealResponseInfoSchema = z.strictObject({
  transactionDescription: TransactionDescriptionResponseInfoSchema.meta({
    description: 'Information regarding the transaction description.',
  }).exactOptional(),
})

export type IdealResponseInfoSchema = z.infer<typeof IdealResponseInfoSchema>

export const InstallAndroidAppDetailsSchema = z.strictObject({
  appId: z
    .string()
    .meta({ description: 'The unique identifier of the app to be installed.' })
    .exactOptional(),
  type: z
    .literal('InstallAndroidApp')
    .default('InstallAndroidApp')
    .meta({ description: 'Type of terminal action: Install an Android app.' })
    .exactOptional(),
})

export type InstallAndroidAppDetailsSchema = z.infer<typeof InstallAndroidAppDetailsSchema>

export const InstallAndroidCertificateDetailsSchema = z.strictObject({
  certificateId: z
    .string()
    .meta({ description: 'The unique identifier of the certificate to be installed.' })
    .exactOptional(),
  type: z
    .literal('InstallAndroidCertificate')
    .default('InstallAndroidCertificate')
    .meta({ description: 'Type of terminal action: Install an Android certificate.' })
    .exactOptional(),
})

export type InstallAndroidCertificateDetailsSchema = z.infer<
  typeof InstallAndroidCertificateDetailsSchema
>

export const InstalledAPKsSchema = z.strictObject({
  confirmationDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time when the app was installed.' })
    .exactOptional(),
  packageName: z.string().meta({ description: 'The package name of the app.' }).exactOptional(),
  versionName: z.string().meta({ description: 'The version name of the app.' }).exactOptional(),
})

export type InstalledAPKsSchema = z.infer<typeof InstalledAPKsSchema>

export const InteracCardResponseInfoSchema = z.strictObject({
  transactionDescription: TransactionDescriptionResponseInfoSchema.meta({
    description: 'Information regarding the transaction description.',
  }).exactOptional(),
})

export type InteracCardResponseInfoSchema = z.infer<typeof InteracCardResponseInfoSchema>

export const InvalidFieldSchema = z.object({
  message: z.string().meta({ description: 'Description of the validation error.' }),
  name: z.string().meta({ description: 'The field that has an invalid value.' }),
  value: z.string().meta({ description: 'The invalid value.' }),
})

export type InvalidFieldSchema = z.infer<typeof InvalidFieldSchema>

export const JCBInfoSchema = z.strictObject({
  midNumber: z
    .string()
    .max(14)
    .meta({
      description:
        'MID (Merchant ID) number. Required for merchants operating in Japan or merchants operating in Canada, Australia and New Zealand when requesting `gatewayContract` or `paymentDesignatorContract` service levels.Format: 14 numeric characters for Japan, 10 numeric characters for Canada, Australia and New Zealand.',
    })
    .exactOptional(),
  reuseMidNumber: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Indicates whether the JCB Merchant ID is reused from a previously setup JCB payment method. \nThe default value is **false**.For merchants operating in Japan, this field is required and must be set to **true**.',
    })
    .exactOptional(),
  serviceLevel: z
    .enum(['noContract', 'gatewayContract', 'paymentDesignatorContract'])
    .meta({
      description:
        'Specifies the service level (settlement type) of this payment method. Required for merchants operating in Japan.\nPossible values:\n* **noContract**: Adyen holds the contract with JCB for merchants operating in Japan or American Express for merchants operating in Canada, Australia and New Zealand.\n* **gatewayContract**: JCB or American Express receives the settlement and handles disputes, then pays out to you or your sub-merchant directly.\n* **paymentDesignatorContract**: Available only for merchants operating in Canada, Australia and New Zealand. Adyen receives the settlement, and handles disputes and payouts.',
    })
    .exactOptional(),
  transactionDescription: TransactionDescriptionInfoSchema.meta({
    description:
      'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  }).exactOptional(),
})

export type JCBInfoSchema = z.infer<typeof JCBInfoSchema>

export const JCBResponseInfoSchema = z.strictObject({
  midNumber: z.string().meta({ description: 'MID (Merchant ID) number.' }).exactOptional(),
  reuseMidNumber: z
    .boolean()
    .meta({
      description:
        'Indicates whether the JCB Merchant ID is reused from a previously setup JCB payment method.',
    })
    .exactOptional(),
  serviceLevel: z
    .string()
    .meta({ description: 'Specifies the service level (settlement type) of this payment method.' })
    .exactOptional(),
  transactionDescription: TransactionDescriptionResponseInfoSchema.meta({
    description: 'Information regarding the transaction description.',
  }).exactOptional(),
})

export type JCBResponseInfoSchema = z.infer<typeof JCBResponseInfoSchema>

export const JSONObjectSchema = z.object({})

export type JSONObjectSchema = z.infer<typeof JSONObjectSchema>

export const JapaneseLocalizedAddressFieldsSchema = z.strictObject({
  building: z
    .string()
    .meta({ description: 'The building name, floor, and room number (建物名・階・部屋番号).' })
    .exactOptional(),
  city: z
    .string()
    .meta({
      description: 'The city (市区町村).\n\nRequired for both `ja-Hani` and `ja-Kana` addresses.',
    }),
  district: z
    .string()
    .meta({ description: 'The town or locality  (町域 / 町名).' })
    .exactOptional(),
  line1: z
    .string()
    .meta({
      description:
        'The street address including chōme, block/lot, and house number (丁目・番地・号等).\n\nRequired for both `ja-Hani` and `ja-Kana` addresses.',
    }),
  postalCode: z
    .string()
    .meta({
      description:
        'The postal code (郵便番号).\n\nRequired for both `ja-Hani` and `ja-Kana` addresses only when `address.postalCode` is omitted. \nOtherwise, the value in `address.postalCode` is used.',
    })
    .exactOptional(),
  prefecture: z
    .string()
    .meta({
      description:
        'The prefecture, state, or province (都道府県).\n\nRequired for both `ja-Hani` and `ja-Kana` addresses.',
    }),
})

export type JapaneseLocalizedAddressFieldsSchema = z.infer<
  typeof JapaneseLocalizedAddressFieldsSchema
>

export const JapaneseLocalizedAddressSchema = z.strictObject({
  fields: JapaneseLocalizedAddressFieldsSchema.meta({
    description: 'The address fields in the specified character set.',
  }),
  script: z
    .enum(['ja-Kana', 'ja-Hani'])
    .default('ja-Kana')
    .meta({
      description:
        'The character set of the localized address.\n\nPossible values: **ja-Hani**, **ja-Kana**.',
    }),
})

export type JapaneseLocalizedAddressSchema = z.infer<typeof JapaneseLocalizedAddressSchema>

export const KeySchema = z.strictObject({
  identifier: z
    .string()
    .meta({ description: 'The unique identifier of the shared key.' })
    .exactOptional(),
  passphrase: z
    .string()
    .meta({
      description:
        'The secure passphrase to protect the shared key. Must consist of: \n\n* At least 12 characters.\n\n* At least 1 uppercase letter: `[A-Z]`. \n\n* At least 1 lowercase letter: `[a-z]`. \n\n* At least 1 digit: `[0-9]`. \n\n * At least 1 special character. Limited to the following: `~`, `!`, `@`, `#`, `$`, `%`, `^`, `&`, `*`, `(`, `)`, `_`, `+`, `=`, `}`, `{`, `]`, `[`, `;`, `:`, `?`, `.`, `,`, `>`, `<`. \n\n ',
    })
    .exactOptional(),
  version: z.int32().meta({ description: 'The version number of the shared key.' }).exactOptional(),
})

export type KeySchema = z.infer<typeof KeySchema>

export const KioskModeSettingsSchema = z.strictObject({
  allowedAppsInKioskMode: z
    .array(z.string())
    .meta({ description: 'List of package names for apps allowed to run in kiosk mode.' })
    .exactOptional(),
  kioskAppOnStartup: z
    .string()
    .meta({
      description:
        'The package name of the app to launch on startup. This must be one of the apps included in `allowedAppsInKioskMode`.',
    })
    .exactOptional(),
})

export type KioskModeSettingsSchema = z.infer<typeof KioskModeSettingsSchema>

export const KlarnaInfoSchema = z.strictObject({
  autoCapture: z
    .boolean()
    .meta({
      description:
        'Indicates the status of [Automatic capture](https://docs.adyen.com/online-payments/capture#automatic-capture). Default value: **false**.',
    })
    .exactOptional(),
  disputeEmail: z.string().meta({ description: 'The email address for disputes.' }),
  region: z
    .enum(['NA', 'EU', 'CH', 'AU'])
    .meta({ description: 'The region of operation. For example, **NA**, **EU**, **CH**, **AU**.' }),
  supportEmail: z.string().meta({ description: 'The email address of merchant support.' }),
})

export type KlarnaInfoSchema = z.infer<typeof KlarnaInfoSchema>

export const KlarnaResponseInfoSchema = z.strictObject({
  autoCapture: z
    .boolean()
    .meta({
      description:
        'Indicates the status of [Automatic capture](https://docs.adyen.com/online-payments/capture#automatic-capture).',
    })
    .exactOptional(),
  disputeEmail: z.string().meta({ description: 'The email address for disputes.' }).exactOptional(),
  region: z
    .enum(['AU', 'CH', 'EU', 'NA'])
    .meta({ description: 'The region of operation.' })
    .exactOptional(),
  supportEmail: z
    .string()
    .meta({ description: 'The email address of merchant support.' })
    .exactOptional(),
})

export type KlarnaResponseInfoSchema = z.infer<typeof KlarnaResponseInfoSchema>

export const PaginationLinksSchema = z.object({
  first: LinksElementSchema.meta({ description: 'The first page.' }),
  last: LinksElementSchema.meta({ description: 'The last page.' }),
  next: LinksElementSchema.meta({
    description: 'The next page. Only present if there is a next page.',
  }).exactOptional(),
  prev: LinksElementSchema.meta({
    description: 'The previous page. Only present if there is a previous page.',
  }).exactOptional(),
  self: LinksElementSchema.meta({ description: 'The current page.' }),
})

export type PaginationLinksSchema = z.infer<typeof PaginationLinksSchema>

export const ListCompanyApiCredentialsResponseSchema = z.strictObject({
  _links: PaginationLinksSchema.meta({ description: 'Pagination references.' }).exactOptional(),
  data: z
    .array(CompanyApiCredentialSchema)
    .meta({ description: 'The list of API credentials.' })
    .exactOptional(),
  itemsTotal: z.int32().meta({ description: 'Total number of items.' }),
  pagesTotal: z.int32().meta({ description: 'Total number of pages.' }),
})

export type ListCompanyApiCredentialsResponseSchema = z.infer<
  typeof ListCompanyApiCredentialsResponseSchema
>

export const ListCompanyResponseSchema = z.strictObject({
  _links: PaginationLinksSchema.meta({ description: 'Pagination references.' }).exactOptional(),
  data: z.array(CompanySchema).meta({ description: 'The list of companies.' }).exactOptional(),
  itemsTotal: z.int32().meta({ description: 'Total number of items.' }),
  pagesTotal: z.int32().meta({ description: 'Total number of pages.' }),
})

export type ListCompanyResponseSchema = z.infer<typeof ListCompanyResponseSchema>

export const ListCompanyUsersResponseSchema = z.strictObject({
  _links: PaginationLinksSchema.meta({ description: 'Pagination references.' }).exactOptional(),
  data: z.array(CompanyUserSchema).meta({ description: 'The list of users.' }).exactOptional(),
  itemsTotal: z.int32().meta({ description: 'Total number of items.' }),
  pagesTotal: z.int32().meta({ description: 'Total number of pages.' }),
})

export type ListCompanyUsersResponseSchema = z.infer<typeof ListCompanyUsersResponseSchema>

export const ListExternalTerminalActionsResponseSchema = z.strictObject({
  data: z
    .array(ExternalTerminalActionSchema)
    .meta({ description: 'The list of terminal actions.' })
    .exactOptional(),
})

export type ListExternalTerminalActionsResponseSchema = z.infer<
  typeof ListExternalTerminalActionsResponseSchema
>

export const ListMerchantApiCredentialsResponseSchema = z.strictObject({
  _links: PaginationLinksSchema.meta({ description: 'Pagination references.' }).exactOptional(),
  data: z
    .array(ApiCredentialSchema)
    .meta({ description: 'The list of API credentials.' })
    .exactOptional(),
  itemsTotal: z.int32().meta({ description: 'Total number of items.' }),
  pagesTotal: z.int32().meta({ description: 'Total number of pages.' }),
})

export type ListMerchantApiCredentialsResponseSchema = z.infer<
  typeof ListMerchantApiCredentialsResponseSchema
>

export const MerchantLinksSchema = z.strictObject({
  apiCredentials: LinksElementSchema.exactOptional(),
  self: LinksElementSchema.meta({ description: 'Link to the resource itself.' }),
  users: LinksElementSchema.exactOptional(),
  webhooks: LinksElementSchema.exactOptional(),
})

export type MerchantLinksSchema = z.infer<typeof MerchantLinksSchema>

export const MerchantSchema = z.strictObject({
  _links: MerchantLinksSchema.meta({
    description: 'References to resources connected with this merchant.',
  }).exactOptional(),
  captureDelay: z
    .string()
    .meta({
      description:
        'The [capture delay](https://docs.adyen.com/online-payments/capture#capture-delay) set for the merchant account.\n\nPossible values:\n* **Immediate**\n* **Manual**\n* Number of days from **1** to **29**',
    })
    .exactOptional(),
  companyId: z
    .string()
    .meta({ description: 'The unique identifier of the company account this merchant belongs to' })
    .exactOptional(),
  dataCenters: z
    .array(DataCenterSchema)
    .meta({
      description:
        'List of available data centers.\n\nAdyen has several data centers around the world.In the URL that you use for making API requests, we recommend you use the live URL prefix from the data center closest to your shoppers.',
    })
    .exactOptional(),
  defaultShopperInteraction: z
    .string()
    .meta({
      description:
        'The default [`shopperInteraction`](https://docs.adyen.com/api-explorer/#/CheckoutService/v68/post/payments__reqParam_shopperInteraction) value used when processing payments through this merchant account.',
    })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'Your description for the merchant account, maximum 300 characters' })
    .exactOptional(),
  id: z
    .string()
    .meta({ description: 'The unique identifier of the merchant account.' })
    .exactOptional(),
  merchantCity: z
    .string()
    .meta({
      description: 'The city where the legal entity of this merchant account is registered.',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the legal entity associated with the merchant account.' })
    .exactOptional(),
  pricingPlan: z
    .string()
    .meta({
      description:
        "Only applies to merchant accounts managed by Adyen's partners. The name of the pricing plan assigned to the merchant account.",
    })
    .exactOptional(),
  primarySettlementCurrency: z
    .string()
    .meta({
      description:
        'The currency of the country where the legal entity of this merchant account is registered. Format: [ISO currency code](https://docs.adyen.com/development-resources/currency-codes). For example, a legal entity based in the United States has USD as the primary settlement currency.',
    })
    .exactOptional(),
  reference: z.string().meta({ description: 'Reference of the merchant account.' }).exactOptional(),
  shopWebAddress: z
    .string()
    .meta({ description: 'The URL for the ecommerce website used with this merchant account.' })
    .exactOptional(),
  status: z
    .string()
    .meta({
      description:
        'The status of the merchant account.\n\nPossible values:\n\n* **PreActive**: The merchant account has been created. Users cannot access the merchant account in the Customer Area. The account cannot process payments.\n* **Active**: Users can access the merchant account in the Customer Area. If the company account is also **Active**, then payment processing and payouts are enabled.\n* **InactiveWithModifications**: Users can access the merchant account in the Customer Area. You cannot process new payments but you can still modify payments, for example issue refunds. You can still receive payouts.\n* **Inactive**: Users can access the merchant account in the Customer Area. Payment processing and payouts are disabled.\n* **Closed**: The account is closed and this cannot be reversed. Users cannot log in. Payment processing and payouts are disabled.',
    })
    .exactOptional(),
})

export type MerchantSchema = z.infer<typeof MerchantSchema>

export const ListMerchantResponseSchema = z.strictObject({
  _links: PaginationLinksSchema.meta({ description: 'Pagination references.' }).exactOptional(),
  data: z
    .array(MerchantSchema)
    .meta({ description: 'The list of merchant accounts.' })
    .exactOptional(),
  itemsTotal: z.int32().meta({ description: 'Total number of items.' }),
  pagesTotal: z.int32().meta({ description: 'Total number of pages.' }),
})

export type ListMerchantResponseSchema = z.infer<typeof ListMerchantResponseSchema>

export const UserSchema = z.strictObject({
  _links: LinksSchema.meta({
    description: 'References to resources connected with this user.',
  }).exactOptional(),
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
  apps: z
    .array(z.string())
    .meta({ description: 'Set of apps available to this user' })
    .exactOptional(),
  email: z.string().meta({ description: 'The email address of the user.' }),
  id: z.string().meta({ description: 'The unique identifier of the user.' }),
  name: NameSchema.meta({ description: "The user's full name." }).exactOptional(),
  roles: z
    .array(z.string())
    .meta({
      description: 'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
    }),
  timeZoneCode: z
    .string()
    .meta({
      description:
        'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
    }),
  username: z.string().min(1).max(255).meta({ description: 'The username for this user.' }),
})

export type UserSchema = z.infer<typeof UserSchema>

export const ListMerchantUsersResponseSchema = z.strictObject({
  _links: PaginationLinksSchema.meta({ description: 'Pagination references.' }).exactOptional(),
  data: z.array(UserSchema).meta({ description: 'The list of users.' }).exactOptional(),
  itemsTotal: z.int32().meta({ description: 'Total number of items.' }),
  pagesTotal: z.int32().meta({ description: 'Total number of pages.' }),
})

export type ListMerchantUsersResponseSchema = z.infer<typeof ListMerchantUsersResponseSchema>

export const StoreLocationSchema = z.strictObject({
  city: z.string().meta({ description: 'The name of the city.' }).exactOptional(),
  country: z
    .string()
    .meta({
      description:
        'The two-letter country code in [ISO_3166-1_alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
    }),
  line1: z.string().meta({ description: 'The street address.' }).exactOptional(),
  line2: z.string().meta({ description: 'Second address line.' }).exactOptional(),
  line3: z.string().meta({ description: 'Third address line.' }).exactOptional(),
  postalCode: z.string().meta({ description: 'The postal code.' }).exactOptional(),
  stateOrProvince: z
    .string()
    .meta({
      description:
        'The state or province code as defined in [ISO 3166-2](https://www.iso.org/standard/72483.html). For example, **ON** for Ontario, Canada.\n\nRequired for the following countries:\n - Australia\n- Brazil\n- Canada\n- India\n- Mexico\n- New Zealand\n- United States',
    })
    .exactOptional(),
})

export type StoreLocationSchema = z.infer<typeof StoreLocationSchema>

export const LocalShopperStatementSchema = z.strictObject({
  script: z
    .string()
    .meta({
      description:
        'The character set of the local shopper statement.\n\nPossible values: **ja-Hani**, **ja-Kana**.',
    }),
  value: z
    .string()
    .meta({
      description:
        'The localized shopper statement in the specified character set.\n\n* For `ja-Hani` the allowed characters are: Full-width kanji including letters, numbers, and symbols.\n\n* For `ja-Kana` the allowed characters are:\n    * `Half-width katakana`\n    * Letters: `a-z`, `A-Z`\n    * Numbers: `0-9`\n    * Symbols: `!`, `"`, `#`, `$`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `-`, `.`, `/`, `:`, `;`, `<`, `=`, `>`, `?`, `@`, `[`, `\\`, `]`, `^`, `_`, `` ` ``, `{`, `|`, `}`, `~`, `｡`, `｢`, `｣`, `､`, `･`, `ｰ`\n',
    }),
})

export type LocalShopperStatementSchema = z.infer<typeof LocalShopperStatementSchema>

export const LocalStoreNameSchema = z.strictObject({
  script: z
    .string()
    .meta({
      description:
        'The character set of the localized store name.\n\nPossible values: **ja-Hani**, **ja-Kana**.',
    }),
  value: z
    .string()
    .meta({
      description:
        'The text of the localized store name in the specified character set.\n* For `ja-Hani` the allowed characters are: Full-width kanji including letters, numbers and symbols.\n\n* For `ja-Kana` the allowed characters are:\n    * Half-width katakana\n    * Letters: `a-z`, `A-Z`\n    * Numbers: `0-9`\n    * Symbols: `-`,`ｰ`,`･`,`.`\n',
    }),
})

export type LocalStoreNameSchema = z.infer<typeof LocalStoreNameSchema>

export const LocalizedInformationSchema = z.strictObject({
  localShopperStatement: z
    .array(LocalShopperStatementSchema)
    .meta({
      description:
        'An array of local shopper statements. Card schemes use this in the bank statement.\n\nFor Japan local shopper statements in both ja-Hani and ja-Kana are required.',
    }),
  localStoreName: z
    .array(LocalStoreNameSchema)
    .meta({
      description:
        'An array of localized store names. Used for payment method onboarding in Japan.\n\nPossible scripts: **ja-Hani**, **ja-Kana**.',
    })
    .exactOptional(),
  localizedAddress: z
    .array(
      z.xor([
        z.intersection(
          JapaneseLocalizedAddressSchema,
          z.object({ script: z.enum(['ja-Kana', 'ja-Hani']) }),
        ),
      ]),
    )
    .meta({
      description:
        'An array of localized addresses. Used for payment method onboarding in Japan.\n\nThe `script` of each address selects which fields it carries, so each locale sends the fields its addresses have.\n\nFor Japanese stores, both **ja-Hani** and **ja-Kana** addresses are required.',
    })
    .exactOptional(),
})

export type LocalizedInformationSchema = z.infer<typeof LocalizedInformationSchema>

export const StoreSplitConfigurationSchema = z.strictObject({
  balanceAccountId: z
    .string()
    .meta({
      description:
        'The [unique identifier of the balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balanceAccounts/{id}__queryParam_id) to which the split amount must be booked, depending on the defined [split logic](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/_merchantId_/splitConfigurations#request-rules-splitLogic).',
    })
    .exactOptional(),
  splitConfigurationId: z
    .string()
    .meta({
      description:
        'The unique identifier of the [split configuration profile](https://docs.adyen.com/platforms/automatic-split-configuration/create-split-configuration/).',
    })
    .exactOptional(),
})

export type StoreSplitConfigurationSchema = z.infer<typeof StoreSplitConfigurationSchema>

export const SubMerchantDataSchema = z.strictObject({
  email: z
    .string()
    .max(320)
    .meta({ description: "The email associated with the sub-merchant's account." }),
  id: z
    .string()
    .meta({
      description:
        'A unique identifier that you create for the sub-merchant, used by schemes to identify the sub-merchant.\n* Format: Alphanumeric\n* Maximum length: 15 characters',
    }),
  mcc: z
    .string()
    .meta({
      description:
        "The sub-merchant's 4-digit Merchant Category Code (MCC).\n* Format: Numeric\n* Fixed length: 4 digits",
    }),
  name: z
    .string()
    .meta({
      description:
        'The name of the sub-merchant. Based on scheme specifications, this value will overwrite the shopper statement that will appear in the card statement.\n* Format: Alphanumeric\n* Maximum length: 22 characters',
    }),
})

export type SubMerchantDataSchema = z.infer<typeof SubMerchantDataSchema>

export const StoreSchema = z.strictObject({
  _links: LinksSchema.meta({
    description: 'Reference to resources connected with the store.',
  }).exactOptional(),
  address: StoreLocationSchema.meta({ description: 'The address of the store.' }).exactOptional(),
  businessLineIds: z
    .array(z.string())
    .meta({
      description:
        'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businesslines__resParam_id) that the store is associated with.\n If not specified, the business line of the merchant account is used. Required when there are multiple business lines under the merchant account.',
    })
    .exactOptional(),
  description: z.string().meta({ description: 'The description of the store.' }).exactOptional(),
  externalReferenceId: z
    .string()
    .meta({
      description:
        'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
    })
    .exactOptional(),
  id: z
    .string()
    .meta({ description: 'The unique identifier of the store. This value is generated by Adyen.' })
    .exactOptional(),
  localizedInformation: LocalizedInformationSchema.meta({
    description: 'The localized information of the store.',
  }).exactOptional(),
  merchantId: z
    .string()
    .meta({
      description: 'The unique identifier of the merchant account that the store belongs to.',
    })
    .exactOptional(),
  phoneNumber: z
    .string()
    .meta({
      description:
        "The phone number of the store, including '+' and country code in the [E.164](https://en.wikipedia.org/wiki/E.164) format.",
    })
    .exactOptional(),
  reference: z
    .string()
    .meta({
      description:
        'A reference to recognize the store by. Also known as the store code.\n Allowed characters: lowercase and uppercase letters without diacritics, numbers 0 through 9, hyphen (-), and underscore (_)',
    })
    .exactOptional(),
  shopperStatement: z
    .string()
    .meta({
      description:
        "The store name shown on the shopper's bank or credit card statement and on the shopper receipt.",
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
        'The status of the store. Possible values are:\n\n- **active**. This value is assigned automatically when a store is created. \n- **inactive**. The terminals under the store are blocked from accepting new transactions, but capturing outstanding transactions is still possible.\n- **closed**. This status is irreversible. The terminals under the store are reassigned to the merchant inventory.',
    })
    .exactOptional(),
  subMerchantData: SubMerchantDataSchema.meta({
    description:
      'The sub-merchant data relevant for registered payment facilitators transacting on standalone terminals.',
  }).exactOptional(),
})

export type StoreSchema = z.infer<typeof StoreSchema>

export const ListStoresResponseSchema = z.strictObject({
  _links: PaginationLinksSchema.meta({ description: 'Pagination references.' }).exactOptional(),
  data: z.array(StoreSchema).meta({ description: 'List of stores' }).exactOptional(),
  itemsTotal: z.int32().meta({ description: 'Total number of items.' }),
  pagesTotal: z.int32().meta({ description: 'Total number of pages.' }),
})

export type ListStoresResponseSchema = z.infer<typeof ListStoresResponseSchema>

export const TerminalReassignmentTargetSchema = z.strictObject({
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
        'Indicates if the terminal is reassigned to the inventory of the merchant account.\n- If **true**, the terminal is in the inventory of the merchant account and cannot process transactions.\n- If **false**, the terminal is reassigned directly to the merchant account and can process transactions.',
    }),
  merchantId: z
    .string()
    .meta({
      description:
        'The unique identifier of the merchant account to which the terminal is reassigned.',
    })
    .exactOptional(),
  storeId: z
    .string()
    .meta({
      description: 'The unique identifier of the store to which the terminal is reassigned.',
    })
    .exactOptional(),
})

export type TerminalReassignmentTargetSchema = z.infer<typeof TerminalReassignmentTargetSchema>

export const TerminalAssignmentSchema = z.strictObject({
  companyId: z
    .string()
    .meta({
      description: 'The unique identifier of the company account to which terminal is assigned.',
    }),
  merchantId: z
    .string()
    .meta({
      description: 'The unique identifier of the merchant account to which terminal is assigned.',
    })
    .exactOptional(),
  reassignmentTarget: TerminalReassignmentTargetSchema.meta({
    description: 'Indicates where the terminal is in the process of being reassigned to.',
  }).exactOptional(),
  status: z
    .enum(['boarded', 'deployed', 'inventory', 'reassignmentInProgress'])
    .meta({
      description:
        'The status of the reassignment. Possible values: \n * `reassignmentInProgress`: the terminal was boarded and is now scheduled to remove the configuration. Wait for the terminal to synchronize with the Adyen platform.\n * `deployed`: the terminal is deployed and reassigned. \n * `inventory`: the terminal is in inventory and cannot process transactions. \n * `boarded`: the terminal is boarded to a store, or a merchant account representing a store, and can process transactions. \n',
    }),
  storeId: z
    .string()
    .meta({ description: 'The unique identifier of the store to which terminal is assigned.' })
    .exactOptional(),
})

export type TerminalAssignmentSchema = z.infer<typeof TerminalAssignmentSchema>

export const TerminalConnectivityBluetoothSchema = z.strictObject({
  ipAddress: z
    .string()
    .meta({ description: "The terminal's Bluetooth IP address." })
    .exactOptional(),
  macAddress: z
    .string()
    .meta({ description: "The terminal's Bluetooth MAC address." })
    .exactOptional(),
})

export type TerminalConnectivityBluetoothSchema = z.infer<
  typeof TerminalConnectivityBluetoothSchema
>

export const TerminalConnectivityCellularSchema = z.strictObject({
  iccid: z
    .string()
    .meta({
      description:
        'The integrated circuit card identifier (ICCID) of the primary SIM card in the terminal.',
    })
    .exactOptional(),
  iccid2: z
    .string()
    .meta({
      description:
        'The integrated circuit card identifier (ICCID) of the secondary SIM card in the terminal, typically used for a [third-party SIM card](https://docs.adyen.com/point-of-sale/design-your-integration/network-and-connectivity/cellular-failover/#using-a-third-party-sim-card).',
    })
    .exactOptional(),
  status: z
    .enum(['activated', 'deactivated', 'deprecated', 'inventory', 'readyForActivation'])
    .meta({
      description:
        'On a terminal that supports 3G or 4G connectivity, indicates the status of the primary SIM card in the terminal.',
    })
    .exactOptional(),
})

export type TerminalConnectivityCellularSchema = z.infer<typeof TerminalConnectivityCellularSchema>

export const TerminalConnectivityEthernetSchema = z.strictObject({
  ipAddress: z
    .string()
    .meta({ description: "The terminal's ethernet IP address." })
    .exactOptional(),
  linkNegotiation: z
    .string()
    .meta({ description: 'The ethernet link negotiation that the terminal uses.' })
    .exactOptional(),
  macAddress: z
    .string()
    .meta({ description: "The terminal's ethernet MAC address." })
    .exactOptional(),
})

export type TerminalConnectivityEthernetSchema = z.infer<typeof TerminalConnectivityEthernetSchema>

export const TerminalConnectivityWifiSchema = z.strictObject({
  ipAddress: z
    .string()
    .meta({ description: "The terminal's IP address in the Wi-Fi network." })
    .exactOptional(),
  macAddress: z
    .string()
    .meta({ description: "The terminal's MAC address in the Wi-Fi network." })
    .exactOptional(),
  ssid: z
    .string()
    .meta({ description: 'The SSID of the Wi-Fi network that the terminal is connected to.' })
    .exactOptional(),
})

export type TerminalConnectivityWifiSchema = z.infer<typeof TerminalConnectivityWifiSchema>

export const TerminalConnectivitySchema = z.strictObject({
  bluetooth: TerminalConnectivityBluetoothSchema.exactOptional(),
  cellular: TerminalConnectivityCellularSchema.exactOptional(),
  ethernet: TerminalConnectivityEthernetSchema.exactOptional(),
  wifi: TerminalConnectivityWifiSchema.exactOptional(),
})

export type TerminalConnectivitySchema = z.infer<typeof TerminalConnectivitySchema>

export const TerminalSchema = z.strictObject({
  assignment: TerminalAssignmentSchema.meta({
    description:
      'Indicates the account level to which the terminal is assigned, the [assignment status](https://docs.adyen.com/point-of-sale/automating-terminal-management/assign-terminals-api), and where the terminals is in the process of being reassigned to.',
  }).exactOptional(),
  cloudDeviceApiEndpoint: z
    .string()
    .meta({
      description:
        'The [regional base URL](https://docs.adyen.com/api-explorer/terminal-api/1/overview#endpoints-for-cloud-communications) to use for sending Terminal API requests when using cloud communications.',
    })
    .exactOptional(),
  connectivity: TerminalConnectivitySchema.meta({
    description:
      'Information about bluetooth, cellular, ethernet and wifi connectivity for the terminal.',
  }).exactOptional(),
  countryCode: z
    .string()
    .meta({ description: 'The country code of the country where the terminal is located.' })
    .exactOptional(),
  firmwareVersion: z
    .string()
    .meta({ description: 'The software release currently in use on the terminal.' })
    .exactOptional(),
  id: z.string().meta({ description: 'The unique identifier of the terminal.' }).exactOptional(),
  installedAPKs: z
    .array(InstalledAPKsSchema)
    .meta({ description: 'A list of Android apps installed on the terminal.' })
    .exactOptional(),
  lastActivityAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Date and time of the last activity on the terminal. Not included when the last activity was more than 14 days ago.',
    })
    .exactOptional(),
  lastTransactionAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Date and time of the last transaction on the terminal. Not included when the last transaction was more than 14 days ago.',
    })
    .exactOptional(),
  model: z.string().meta({ description: 'The model name of the terminal.' }).exactOptional(),
  restartLocalTime: z
    .string()
    .meta({
      description:
        'The exact time of the terminal reboot, in the timezone of the terminal in **HH:mm** format.',
    })
    .exactOptional(),
  serialNumber: z
    .string()
    .meta({ description: 'The serial number of the terminal.' })
    .exactOptional(),
})

export type TerminalSchema = z.infer<typeof TerminalSchema>

export const ListTerminalsResponseSchema = z.strictObject({
  _links: PaginationLinksSchema.meta({ description: 'Pagination references.' }).exactOptional(),
  data: z
    .array(TerminalSchema)
    .meta({ description: 'The list of terminals and their details.' })
    .exactOptional(),
  itemsTotal: z.int32().meta({ description: 'Total number of items.' }),
  pagesTotal: z.int32().meta({ description: 'Total number of pages.' }),
})

export type ListTerminalsResponseSchema = z.infer<typeof ListTerminalsResponseSchema>

export const WebhookLinksSchema = z.strictObject({
  company: LinksElementSchema.meta({
    description:
      'The company account that the webhook is configured for. Only present for company-level webhooks.',
  }).exactOptional(),
  generateHmac: LinksElementSchema.meta({ description: 'Generate an HMAC key.' }),
  merchant: LinksElementSchema.meta({
    description:
      'The merchant account that the webhook is configured for. Only present for merchant-level webhooks.',
  }).exactOptional(),
  self: LinksElementSchema.meta({ description: 'Link to the resource itself.' }),
  testWebhook: LinksElementSchema.meta({ description: 'Test the webhook setup.' }),
})

export type WebhookLinksSchema = z.infer<typeof WebhookLinksSchema>

export const WebhookSchema = z.strictObject({
  _links: WebhookLinksSchema.meta({
    description: 'References to resources connected with this webhook.',
  }).exactOptional(),
  acceptsExpiredCertificate: z
    .boolean()
    .meta({
      description: 'Indicates if expired SSL certificates are accepted. Default value: **false**.',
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
  accountReference: z
    .string()
    .meta({ description: 'Reference to the account the webook is set on.' })
    .exactOptional(),
  active: z
    .boolean()
    .meta({
      description:
        'Indicates if the webhook configuration is active. The field must be **true** for you to receive webhooks about events related an account.',
    }),
  additionalSettings: AdditionalSettingsResponseSchema.meta({
    description:
      'Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional settings](https://docs.adyen.com/development-resources/webhooks/additional-settings).',
  }).exactOptional(),
  certificateAlias: z
    .string()
    .meta({
      description:
        'The alias of our SSL certificate. When you receive a notification from us, the alias from the HMAC signature will match this alias.',
    })
    .exactOptional(),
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
        'Shows how merchant accounts are included in company-level webhooks. Possible values:\n* **includeAccounts**\n* **excludeAccounts**\n* **allAccounts**: Includes all merchant accounts, and does not require specifying `filterMerchantAccounts`.',
    })
    .exactOptional(),
  filterMerchantAccounts: z
    .array(z.string())
    .meta({
      description:
        'A list of merchant account names that are included or excluded from receiving the webhook. Inclusion or exclusion is based on the value defined for `filterMerchantAccountType`.\n\nRequired if `filterMerchantAccountType` is either:\n* **includeAccounts**\n* **excludeAccounts**\n\nNot needed for `filterMerchantAccountType`: **allAccounts**.',
    })
    .exactOptional(),
  hasError: z
    .boolean()
    .meta({
      description:
        'Indicates if the webhook configuration has errors that need troubleshooting. If the value is **true**, troubleshoot the configuration using the [testing endpoint](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookid}/test).',
    })
    .exactOptional(),
  hasPassword: z
    .boolean()
    .meta({ description: 'Indicates if the webhook is password protected.' })
    .exactOptional(),
  hmacKeyCheckValue: z
    .string()
    .meta({
      description:
        'The [checksum](https://en.wikipedia.org/wiki/Key_checksum_value) of the HMAC key generated for this webhook. You can use this value to uniquely identify the HMAC key configured for this webhook.',
    })
    .exactOptional(),
  id: z.string().meta({ description: 'Unique identifier for this webhook.' }).exactOptional(),
  networkType: z
    .enum(['local', 'public'])
    .meta({ description: 'Network type for Terminal API details webhooks.' })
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
        'The type of webhook. Possible values are:\n\n- **standard**\n- **account-settings-notification**\n- **banktransfer-notification**\n- **boletobancario-notification**\n- **directdebit-notification**\n- **ach-notification-of-change-notification**\n- **direct-debit-notice-of-change-notification**\n- **pending-notification**\n- **ideal-notification**\n- **ideal-pending-notification**\n- **report-notification**\n- **terminal-api-notification**\n- **terminal-settings**\n- **terminal-boarding**\n\nFind out more about [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes) and [other types of webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#other-webhooks).',
    }),
  url: z
    .string()
    .meta({
      description:
        'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
      examples: ['http://www.adyen.com'],
    }),
  username: z.string().meta({ description: 'Username to access the webhook URL.' }).exactOptional(),
})

export type WebhookSchema = z.infer<typeof WebhookSchema>

export const ListWebhooksResponseSchema = z.strictObject({
  _links: PaginationLinksSchema.meta({ description: 'Pagination references.' }).exactOptional(),
  accountReference: z.string().meta({ description: 'Reference to the account.' }).exactOptional(),
  data: z
    .array(WebhookSchema)
    .meta({ description: 'The list of webhooks configured for this account.' })
    .exactOptional(),
  itemsTotal: z.int32().meta({ description: 'Total number of items.' }),
  pagesTotal: z.int32().meta({ description: 'Total number of pages.' }),
})

export type ListWebhooksResponseSchema = z.infer<typeof ListWebhooksResponseSchema>

export const LocalizationSchema = z.strictObject({
  language: z.string().meta({ description: 'Language of the terminal.' }).exactOptional(),
  secondaryLanguage: z
    .string()
    .meta({ description: 'Secondary language of the terminal.' })
    .exactOptional(),
  timezone: z.string().meta({ description: 'The time zone of the terminal.' }).exactOptional(),
})

export type LocalizationSchema = z.infer<typeof LocalizationSchema>

export const LogoSchema = z.strictObject({
  data: z
    .string()
    .max(350000)
    .meta({
      description:
        'The image file, converted to a Base64-encoded string, of the logo to be shown on the terminal.',
    })
    .exactOptional(),
})

export type LogoSchema = z.infer<typeof LogoSchema>

export const MCResponseInfoSchema = z.strictObject({
  transactionDescription: TransactionDescriptionResponseInfoSchema.meta({
    description: 'Information regarding the transaction description.',
  }).exactOptional(),
})

export type MCResponseInfoSchema = z.infer<typeof MCResponseInfoSchema>

export const MaestroResponseInfoSchema = z.strictObject({
  transactionDescription: TransactionDescriptionResponseInfoSchema.meta({
    description: 'Information regarding the transaction description.',
  }).exactOptional(),
})

export type MaestroResponseInfoSchema = z.infer<typeof MaestroResponseInfoSchema>

export const MaestroUSAResponseInfoSchema = z.strictObject({
  transactionDescription: TransactionDescriptionResponseInfoSchema.meta({
    description: 'Information regarding the transaction description.',
  }).exactOptional(),
})

export type MaestroUSAResponseInfoSchema = z.infer<typeof MaestroUSAResponseInfoSchema>

export const MeApiCredentialSchema = z.strictObject({
  _links: ApiCredentialLinksSchema.meta({
    description: 'References to resources linked to the API credential.',
  }).exactOptional(),
  active: z
    .boolean()
    .meta({
      description:
        'Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration.',
    }),
  allowedIpAddresses: z
    .array(z.string())
    .meta({
      description:
        'List of IP addresses from which your client can make requests.\n\nIf the list is empty, we allow requests from any IP.\nIf the list is not empty and we get a request from an IP which is not on the list, you get a security error.',
    }),
  allowedOrigins: z
    .array(AllowedOriginSchema)
    .meta({
      description:
        'List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential.',
    })
    .exactOptional(),
  clientKey: z
    .string()
    .meta({
      description:
        'Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations.',
    }),
  companyName: z
    .string()
    .meta({ description: 'Name of the company linked to the API credential.' })
    .exactOptional(),
  description: z
    .string()
    .max(50)
    .meta({ description: 'Description of the API credential.' })
    .exactOptional(),
  id: z.string().meta({ description: 'Unique identifier of the API credential.' }),
  roles: z
    .array(z.string())
    .meta({
      description:
        'List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential.',
    }),
  subjectDN: z
    .string()
    .meta({ description: 'The subject DN of the certificate issued by Adyen.' })
    .exactOptional(),
  username: z
    .string()
    .meta({
      description:
        'The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**.',
    }),
})

export type MeApiCredentialSchema = z.infer<typeof MeApiCredentialSchema>

export const MealVoucherFRInfoSchema = z.strictObject({
  conecsId: z.string().meta({ description: 'Meal Voucher conecsId. Format: digits only' }),
  siret: z.string().length(14).meta({ description: 'Meal Voucher siret. Format: 14 digits.' }),
  subTypes: z
    .array(z.string())
    .meta({
      description:
        'The list of additional payment methods. Allowed values: **mealVoucher_FR_endenred**, **mealVoucher_FR_groupeup**, **mealVoucher_FR_natixis**, **mealVoucher_FR_sodexo**.',
    }),
})

export type MealVoucherFRInfoSchema = z.infer<typeof MealVoucherFRInfoSchema>

export const MealVoucherFRResponseInfoSchema = z.strictObject({
  conecsId: z.string().meta({ description: 'Meal Voucher conecsId.' }).exactOptional(),
  siret: z.string().meta({ description: 'Meal Voucher siret.' }).exactOptional(),
  subTypes: z
    .array(z.string())
    .meta({ description: 'The list of additional payment methods.' })
    .exactOptional(),
})

export type MealVoucherFRResponseInfoSchema = z.infer<typeof MealVoucherFRResponseInfoSchema>

export const MinorUnitsMonetaryValueSchema = z.strictObject({
  amount: z
    .int32()
    .meta({
      description:
        'The transaction amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
    })
    .exactOptional(),
  currencyCode: z
    .string()
    .meta({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
    })
    .exactOptional(),
})

export type MinorUnitsMonetaryValueSchema = z.infer<typeof MinorUnitsMonetaryValueSchema>

export const MotoSchema = z.strictObject({
  enableMoto: z.boolean().meta({ description: 'Enable MOTO transactions.' }).exactOptional(),
  maxAmount: z
    .int32()
    .meta({
      description:
        'The maximum amount for MOTO transactions. You need to set the currency for this amount using the [`standalone.currencyCode`](https://docs.adyen.com/api-explorer/Management/1/patch/companies/(companyId)/terminalSettings#request-standalone-currencyCode) parameter. Do not enable standalone, unless you are using a standalone solution.',
    })
    .exactOptional(),
})

export type MotoSchema = z.infer<typeof MotoSchema>

export const Name2Schema = z.strictObject({
  firstName: z.string().max(80).meta({ description: 'The first name.' }).exactOptional(),
  lastName: z.string().max(80).meta({ description: 'The last name.' }).exactOptional(),
})

export type Name2Schema = z.infer<typeof Name2Schema>

export const NotificationUrlSchema = z.strictObject({
  localUrls: z
    .array(UrlSchema)
    .meta({
      description: 'One or more local URLs to send notifications to when using Terminal API.',
    })
    .exactOptional(),
  publicUrls: z
    .array(UrlSchema)
    .meta({
      description: 'One or more public URLs to send notifications to when using Terminal API.',
    })
    .exactOptional(),
})

export type NotificationUrlSchema = z.infer<typeof NotificationUrlSchema>

export const NotificationSchema = z.strictObject({
  category: z
    .enum(['SaleWakeUp', 'KeyPressed', ''])
    .meta({
      description: 'The type of event notification sent when you select the notification button.',
    })
    .exactOptional(),
  details: z
    .string()
    .meta({
      description:
        'The text shown in the prompt which opens when you select the notification button. For example, the description of the input box for pay-at-table.',
    })
    .exactOptional(),
  enabled: z
    .boolean()
    .meta({
      description:
        'Enables sending event notifications either by pressing the Confirm key on terminals with a keypad or by tapping the event notification button on the terminal screen.',
    })
    .exactOptional(),
  showButton: z
    .boolean()
    .meta({
      description:
        'Shows or hides the event notification button on the screen of terminal models that have a keypad.',
    })
    .exactOptional(),
  title: z
    .string()
    .meta({ description: 'The name of the notification button on the terminal screen.' })
    .exactOptional(),
})

export type NotificationSchema = z.infer<typeof NotificationSchema>

export const NexoSchema = z.strictObject({
  displayUrls: NotificationUrlSchema.meta({
    description:
      'The list of local and public URLs to send display notifications to when using Terminal API.',
  }).exactOptional(),
  encryptionKey: KeySchema.meta({
    description:
      'The key you share with Adyen to secure local communications when using Terminal API.',
  }).exactOptional(),
  eventUrls: EventUrlSchema.meta({
    description:
      'The list of local and public URLs to send event notifications to when using Terminal API.',
  }).exactOptional(),
  nexoEventUrls: z
    .array(z.string())
    .meta({
      description: 'One or more URLs to send event messages to when using Terminal API.',
      deprecated: true,
    })
    .exactOptional(),
  notification: NotificationSchema.meta({
    description:
      'Configures sending event notifications by pressing a button on a terminal, for example used for pay-at-table.',
  }).exactOptional(),
})

export type NexoSchema = z.infer<typeof NexoSchema>

export const NyceInfoSchema = z.strictObject({
  processingType: z
    .enum(['billpay', 'ecom', 'pos'])
    .meta({
      description:
        'The type of transactions processed over this payment method. The recommended usage is to not specify a processing type. We then set up the payment method to process all transaction types. \n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
    })
    .exactOptional(),
  transactionDescription: TransactionDescriptionInfoSchema.meta({
    description:
      'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  }).exactOptional(),
})

export type NyceInfoSchema = z.infer<typeof NyceInfoSchema>

export const NyceResponseInfoSchema = z.strictObject({
  networkProcessingMode: z
    .enum(['auth', 'sale'])
    .meta({
      description:
        'Indicates the processing flow for the payment method. Possible values:\n- **auth**: If you have not [configured automatic capture](https://docs.adyen.com/online-payments/capture#types-of-capture) for the transaction, you must manually capture the funds. \n- **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction, together with authorization.\n',
    })
    .exactOptional(),
  processingType: z
    .enum(['billpay', 'ecom', 'pos'])
    .meta({
      description:
        'The type of transactions processed over this payment method.\n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
    })
    .exactOptional(),
  transactionDescription: TransactionDescriptionResponseInfoSchema.meta({
    description: 'Information regarding the transaction description.',
  }).exactOptional(),
})

export type NyceResponseInfoSchema = z.infer<typeof NyceResponseInfoSchema>

export const NyceUpdateInfoSchema = z.strictObject({
  transactionDescription: TransactionDescriptionInfoSchema.meta({
    description:
      'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  }).exactOptional(),
})

export type NyceUpdateInfoSchema = z.infer<typeof NyceUpdateInfoSchema>

export const OfflineProcessingSchema = z.strictObject({
  chipFloorLimit: z
    .int32()
    .meta({
      description:
        'The maximum offline transaction amount for chip cards, in the processing currency and specified in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
    })
    .exactOptional(),
})

export type OfflineProcessingSchema = z.infer<typeof OfflineProcessingSchema>

export const OpiSchema = z.strictObject({
  enablePayAtTable: z
    .boolean()
    .meta({ description: 'Indicates if Pay at table is enabled.' })
    .exactOptional(),
  payAtTableStoreNumber: z
    .string()
    .meta({ description: 'The store number to use for Pay at Table.' })
    .exactOptional(),
  payAtTableURL: z
    .string()
    .meta({ description: 'The URL and port number used for Pay at Table communication.' })
    .exactOptional(),
})

export type OpiSchema = z.infer<typeof OpiSchema>

export const OrderItemSchema = z.strictObject({
  id: z.string().meta({ description: 'The unique identifier of the product.' }).exactOptional(),
  installments: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The number of installments for the specified product `id`.' })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the product.' }).exactOptional(),
  quantity: z
    .int32()
    .meta({
      description: 'The number of items with the specified product `id` included in the order.',
    })
    .exactOptional(),
})

export type OrderItemSchema = z.infer<typeof OrderItemSchema>

export const PasscodesSchema = z.strictObject({
  adminMenuPin: z
    .string()
    .max(6)
    .meta({ description: 'The passcode for the Admin menu and the Settings menu.' })
    .exactOptional(),
  refundPin: z
    .string()
    .max(6)
    .meta({
      description: 'The passcode for referenced and unreferenced refunds on standalone terminals.',
    })
    .exactOptional(),
  screenLockPin: z
    .string()
    .min(4)
    .max(6)
    .meta({ description: 'The passcode to unlock the terminal screen after a timeout.' })
    .exactOptional(),
  txMenuPin: z
    .string()
    .max(6)
    .meta({ description: 'The passcode for the Transactions menu.' })
    .exactOptional(),
})

export type PasscodesSchema = z.infer<typeof PasscodesSchema>

export const PayAtTableSchema = z.strictObject({
  authenticationMethod: z
    .enum(['MAGSWIPE', 'MKE'])
    .meta({ description: 'Allowed authentication methods: Magswipe, Manual Entry.' })
    .exactOptional(),
  enablePayAtTable: z.boolean().meta({ description: 'Enable Pay at table.' }).exactOptional(),
  paymentInstrument: z
    .enum(['Cash', 'Card'])
    .nullable()
    .meta({
      description:
        'Sets the allowed payment instrument for Pay at table transactions.  Can be: **cash** or **card**. If not set, the terminal presents both options.',
    })
    .exactOptional(),
})

export type PayAtTableSchema = z.infer<typeof PayAtTableSchema>

export const PayByBankPlaidInfoSchema = z.strictObject({
  logo: z
    .string()
    .meta({
      description: 'Merchant logo (max. size 150kB). Format: Base64-encoded string.',
      deprecated: true,
    })
    .exactOptional(),
  transactionDescription: TransactionDescriptionInfoSchema.meta({
    description:
      'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  }).exactOptional(),
})

export type PayByBankPlaidInfoSchema = z.infer<typeof PayByBankPlaidInfoSchema>

export const PayByBankPlaidResponseInfoSchema = z.strictObject({
  logo: z.string().meta({ description: 'Merchant logo', deprecated: true }).exactOptional(),
  transactionDescription: TransactionDescriptionResponseInfoSchema.meta({
    description: 'Information regarding the transaction description.',
  }).exactOptional(),
})

export type PayByBankPlaidResponseInfoSchema = z.infer<typeof PayByBankPlaidResponseInfoSchema>

export const PayByBankPlaidUpdateInfoSchema = z.strictObject({
  transactionDescription: TransactionDescriptionInfoSchema.meta({
    description:
      'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  }).exactOptional(),
})

export type PayByBankPlaidUpdateInfoSchema = z.infer<typeof PayByBankPlaidUpdateInfoSchema>

export const PayMeInfoSchema = z.strictObject({
  displayName: z.string().meta({ description: 'Merchant display name' }),
  logo: z.string().meta({ description: 'Merchant logo. Format: Base64-encoded string.' }),
  supportEmail: z.string().meta({ description: 'The email address of merchant support.' }),
})

export type PayMeInfoSchema = z.infer<typeof PayMeInfoSchema>

export const PayMeResponseInfoSchema = z.strictObject({
  displayName: z.string().meta({ description: 'Merchant display name' }).exactOptional(),
  logo: z
    .string()
    .meta({ description: 'Merchant logo. Format: Base64-encoded string.' })
    .exactOptional(),
  supportEmail: z
    .string()
    .meta({ description: 'The email address of merchant support.' })
    .exactOptional(),
})

export type PayMeResponseInfoSchema = z.infer<typeof PayMeResponseInfoSchema>

export const PayPalInfoSchema = z.strictObject({
  directCapture: z
    .boolean()
    .meta({
      description:
        'Indicates if direct (immediate) capture for PayPal is enabled. If set to **true**, this setting overrides the [capture](https://docs.adyen.com/online-payments/capture) settings of your merchant account. Default value: **true**.',
    })
    .exactOptional(),
  payerId: z
    .string()
    .length(13)
    .meta({
      description:
        'PayPal Merchant ID. Character length and limitations: 13 single-byte alphanumeric characters.',
    }),
  subject: z.string().meta({ description: 'Your business email address.' }),
})

export type PayPalInfoSchema = z.infer<typeof PayPalInfoSchema>

export const PayPalResponseInfoSchema = z.strictObject({
  directCapture: z
    .boolean()
    .meta({
      description:
        'Indicates if direct (immediate) capture for PayPal is enabled. If set to **true**, this setting overrides the [capture](https://docs.adyen.com/online-payments/capture) settings of your merchant account. Default value: **true**.',
    })
    .exactOptional(),
  payerId: z
    .string()
    .length(13)
    .meta({
      description:
        'PayPal Merchant ID. Character length and limitations: 13 single-byte alphanumeric characters.',
    })
    .exactOptional(),
  subject: z.string().meta({ description: 'Your business email address.' }).exactOptional(),
})

export type PayPalResponseInfoSchema = z.infer<typeof PayPalResponseInfoSchema>

export const PayToInfoSchema = z.strictObject({
  merchantName: z
    .string()
    .meta({ description: 'Merchant name displayed to the shopper in the Agreements' }),
  payToPurpose: z
    .string()
    .meta({
      description:
        'Represents the purpose of the Agreements created, it relates to the business type\n**Allowed values**: mortgage, utility, loan, gambling, retail, salary, personal, government, pension, tax, other',
    }),
})

export type PayToInfoSchema = z.infer<typeof PayToInfoSchema>

export const PayToResponseInfoSchema = z.strictObject({
  merchantName: z
    .string()
    .meta({ description: 'Merchant name displayed to the shopper in the Agreements' })
    .exactOptional(),
  payToPurpose: z
    .string()
    .meta({
      description:
        'Represents the purpose of the Agreements created, it relates to the business type\n**Allowed values**: mortgage, utility, loan, gambling, retail, salary, personal, government, pension, tax, other',
    })
    .exactOptional(),
})

export type PayToResponseInfoSchema = z.infer<typeof PayToResponseInfoSchema>

export const PaymentSchema = z.strictObject({
  contactlessCurrency: z
    .string()
    .length(3)
    .meta({
      description:
        'The default currency for contactless payments on the payment terminal, in three-letter [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code format.\n\nContact Adyen before you update this setting for the first time. To enable you to change the contactless currency, we first need to check if you meet the compliance requirements.',
    })
    .exactOptional(),
  hideMinorUnitsInCurrencies: z
    .array(z.string())
    .meta({
      description:
        'Hides the minor units for the listed [ISO currency codes](https://en.wikipedia.org/wiki/ISO_4217).',
    })
    .exactOptional(),
})

export type PaymentSchema = z.infer<typeof PaymentSchema>

export const PixResponseInfoSchema = z.strictObject({
  allowRecurring: z
    .boolean()
    .meta({
      description:
        'Indicates whether the Pix payment method is set up as Pix Recurring (Pix Automático) instead of standard Pix.',
    })
    .exactOptional(),
  allowPayByBank: z
    .boolean()
    .meta({
      description:
        'Indicates whether the Pix payment method is set up as Pix Pay by Bank instead of standard Pix.',
    })
    .exactOptional(),
})

export type PixResponseInfoSchema = z.infer<typeof PixResponseInfoSchema>

export const PulseResponseInfoSchema = z.strictObject({
  networkProcessingMode: z
    .enum(['auth', 'sale'])
    .meta({
      description:
        'Indicates the processing flow for the payment method. Possible values:\n- **auth**: If you have not [configured automatic capture](https://docs.adyen.com/online-payments/capture#types-of-capture) for the transaction, you must manually capture the funds. \n- **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction, together with authorization.\n',
    })
    .exactOptional(),
  processingType: z
    .enum(['billpay', 'ecom', 'pos'])
    .meta({
      description:
        'The type of transactions processed over this payment method.\n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
    })
    .exactOptional(),
  transactionDescription: TransactionDescriptionResponseInfoSchema.meta({
    description: 'Information regarding the transaction description.',
  }).exactOptional(),
})

export type PulseResponseInfoSchema = z.infer<typeof PulseResponseInfoSchema>

export const SepaDirectDebitResponseInfoSchema = z.strictObject({
  creditorId: z.string().meta({ description: 'Creditor id' }).exactOptional(),
  transactionDescription: TransactionDescriptionResponseInfoSchema.meta({
    description: 'Information regarding the transaction description.',
  }).exactOptional(),
})

export type SepaDirectDebitResponseInfoSchema = z.infer<typeof SepaDirectDebitResponseInfoSchema>

export const SodexoResponseInfoSchema = z.strictObject({
  merchantContactPhone: z
    .string()
    .meta({ description: 'Sodexo merchantContactPhone' })
    .exactOptional(),
})

export type SodexoResponseInfoSchema = z.infer<typeof SodexoResponseInfoSchema>

export const SofortResponseInfoSchema = z.strictObject({
  currencyCode: z
    .string()
    .meta({ description: 'Sofort currency code. For example, **EUR**.' })
    .exactOptional(),
  logo: z
    .string()
    .meta({ description: 'Sofort logo. Format: Base64-encoded string.' })
    .exactOptional(),
})

export type SofortResponseInfoSchema = z.infer<typeof SofortResponseInfoSchema>

export const StarResponseInfoSchema = z.strictObject({
  networkProcessingMode: z
    .enum(['auth', 'sale'])
    .meta({
      description:
        'Indicates the processing flow for the payment method. Possible values:\n- **auth**: If you have not [configured automatic capture](https://docs.adyen.com/online-payments/capture#types-of-capture) for the transaction, you must manually capture the funds. \n- **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction, together with authorization.\n',
    })
    .exactOptional(),
  processingType: z
    .enum(['billpay', 'ecom', 'pos'])
    .meta({
      description:
        'The type of transactions processed over this payment method.\n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
    })
    .exactOptional(),
  transactionDescription: TransactionDescriptionResponseInfoSchema.meta({
    description: 'Information regarding the transaction description.',
  }).exactOptional(),
})

export type StarResponseInfoSchema = z.infer<typeof StarResponseInfoSchema>

export const SvsResponseInfoSchema = z.strictObject({
  authorisationMid: z
    .string()
    .meta({ description: 'The merchant ID (MID) that the acquirer recognizes you by.' })
    .exactOptional(),
  currencyCode: z
    .string()
    .meta({ description: 'The three-character ISO currency code, example **USD**' })
    .exactOptional(),
})

export type SvsResponseInfoSchema = z.infer<typeof SvsResponseInfoSchema>

export const SwishResponseInfoSchema = z.strictObject({
  swishNumber: z
    .string()
    .length(10)
    .meta({
      description: 'Swish number. Format: 10 digits without spaces. For example, **1231111111**.',
    })
    .exactOptional(),
})

export type SwishResponseInfoSchema = z.infer<typeof SwishResponseInfoSchema>

export const TicketResponseInfoSchema = z.strictObject({
  requestorId: z.string().meta({ description: 'Ticket requestorId' }).exactOptional(),
})

export type TicketResponseInfoSchema = z.infer<typeof TicketResponseInfoSchema>

export const TwintResponseInfoSchema = z.strictObject({
  logo: z
    .string()
    .meta({ description: 'Twint logo. Format: Base64-encoded string.' })
    .exactOptional(),
})

export type TwintResponseInfoSchema = z.infer<typeof TwintResponseInfoSchema>

export const ValuelinkResponseInfoSchema = z.strictObject({
  alternateMerchantNumber: z
    .string()
    .meta({ description: 'Alternate Merchant Number' })
    .exactOptional(),
  authorisationMid: z.string().meta({ description: 'Authorisation Mid' }).exactOptional(),
  pinSupport: z
    .enum(['PIN', 'NO PIN'])
    .meta({ description: 'PIN Support. For ecommerce, PIN is required.' })
    .exactOptional(),
  terminalId: z.string().meta({ description: 'Terminal ID' }).exactOptional(),
})

export type ValuelinkResponseInfoSchema = z.infer<typeof ValuelinkResponseInfoSchema>

export const VippsResponseInfoSchema = z.strictObject({
  logo: z
    .string()
    .meta({ description: 'Vipps logo. Format: Base64-encoded string.' })
    .exactOptional(),
  subscriptionCancelUrl: z
    .string()
    .meta({
      description:
        'Vipps subscription cancel url (required in case of [recurring payments](https://docs.adyen.com/online-payments/tokenization))',
    })
    .exactOptional(),
})

export type VippsResponseInfoSchema = z.infer<typeof VippsResponseInfoSchema>

export const VisaResponseInfoSchema = z.strictObject({
  transactionDescription: TransactionDescriptionResponseInfoSchema.meta({
    description: 'Information regarding the transaction description.',
  }).exactOptional(),
})

export type VisaResponseInfoSchema = z.infer<typeof VisaResponseInfoSchema>

export const WeChatPayResponseInfoSchema = z.strictObject({
  contactPersonName: z
    .string()
    .meta({ description: 'The name of the contact person from merchant support.' })
    .exactOptional(),
  email: z.string().meta({ description: 'The email address of merchant support.' }).exactOptional(),
})

export type WeChatPayResponseInfoSchema = z.infer<typeof WeChatPayResponseInfoSchema>

export const WeChatPayPosResponseInfoSchema = z.strictObject({
  contactPersonName: z
    .string()
    .meta({ description: 'The name of the contact person from merchant support.' })
    .exactOptional(),
  email: z.string().meta({ description: 'The email address of merchant support.' }).exactOptional(),
})

export type WeChatPayPosResponseInfoSchema = z.infer<typeof WeChatPayPosResponseInfoSchema>

export const PaymentMethodSchema = z.strictObject({
  accel: AccelResponseInfoSchema.meta({ description: '**accel** details' }).exactOptional(),
  affirm: AffirmResponseInfoSchema.meta({ description: '**affirm** details' }).exactOptional(),
  afterpayTouch: AfterpayTouchResponseInfoSchema.meta({
    description: '**afterpaytouch** details',
  }).exactOptional(),
  alipayPlus: AlipayPlusResponseInfoSchema.meta({
    description: '**alipay_plus** details',
  }).exactOptional(),
  allowed: z
    .boolean()
    .meta({
      description:
        'Indicates whether receiving payments is allowed. This value is set to **true** by Adyen after screening your merchant account.',
    })
    .exactOptional(),
  amex: AmexResponseInfoSchema.meta({ description: '**amex** details' }).exactOptional(),
  ancv: AncvResponseInfoSchema.meta({ description: '**ancv** details' }).exactOptional(),
  applePay: ApplePayResponseInfoSchema.meta({
    description: '**applepay** details',
  }).exactOptional(),
  associatedPaymentMethods: z
    .array(AssociatedPaymentMethodSchema)
    .meta({
      description: 'Payment methods that were also updated as part of an associated transition.',
    })
    .exactOptional(),
  bcmc: BcmcResponseInfoSchema.meta({
    description: '**bcmc** (Bancontact) details',
  }).exactOptional(),
  boncard: BoncardResponseInfoSchema.meta({ description: '**boncard** details' }).exactOptional(),
  businessLineId: z
    .string()
    .meta({
      description:
        'The unique identifier of the business line. Required if you are a [platform model](https://docs.adyen.com/platforms).',
    })
    .exactOptional(),
  carnet: CarnetResponseInfoSchema.meta({ description: '**carnet** details' }).exactOptional(),
  cartesBancaires: CartesBancairesResponseInfoSchema.meta({
    description: '**cartesbancaires** details',
  }).exactOptional(),
  clearpay: ClearpayResponseInfoSchema.meta({
    description: '**clearpay** details',
  }).exactOptional(),
  countries: z
    .array(z.string())
    .meta({
      description:
        'The list of countries where a payment method is available. By default, all countries supported by the payment method.',
    })
    .exactOptional(),
  cup: CupResponseInfoSchema.meta({
    description: '**cup** (China Union Pay) details',
  }).exactOptional(),
  currencies: z
    .array(z.string())
    .meta({
      description:
        'The list of currencies that a payment method supports. By default, all currencies supported by the payment method.',
    })
    .exactOptional(),
  customRoutingFlags: z
    .array(z.string())
    .meta({
      description: 'The list of custom routing flags to route payment to the intended acquirer.',
    })
    .exactOptional(),
  diners: DinersResponseInfoSchema.meta({ description: '**diners** details' }).exactOptional(),
  discover: DiscoverResponseInfoSchema.meta({
    description: '**discover** details',
  }).exactOptional(),
  ebt: EbtResponseInfoSchema.meta({ description: '**ebt** details' }).exactOptional(),
  eft_directdebit_CA: EFTDirectDebitCAResponseInfoSchema.meta({
    description: '**eft_directdebit_CA** (EFT PAD) details',
  }).exactOptional(),
  eftpos_australia: EftPosAustraliaResponseInfoSchema.meta({
    description: '**eftpos_australia** details',
  }).exactOptional(),
  enabled: z
    .boolean()
    .meta({
      description:
        'Indicates whether the payment method is enabled (**true**) or disabled (**false**).',
    })
    .exactOptional(),
  girocard: GirocardResponseInfoSchema.meta({
    description: '**girocard** details',
  }).exactOptional(),
  givex: GivexResponseInfoSchema.meta({ description: '**givex** details' }).exactOptional(),
  googlePay: GooglePayResponseInfoSchema.meta({
    description: '**googlepay** details',
  }).exactOptional(),
  id: z.string().meta({ description: 'The identifier of the resource.' }),
  ideal: IdealResponseInfoSchema.meta({ description: '**ideal** details' }).exactOptional(),
  interac_card: InteracCardResponseInfoSchema.meta({
    description: '**interac_card** details',
  }).exactOptional(),
  jcb: JCBResponseInfoSchema.meta({ description: '**jcb** details' }).exactOptional(),
  klarna: KlarnaResponseInfoSchema.meta({
    description: '**klarna** or its variant details',
  }).exactOptional(),
  maestro: MaestroResponseInfoSchema.meta({ description: '**maestro** details' }).exactOptional(),
  maestro_usa: MaestroUSAResponseInfoSchema.meta({
    description: '**maestro_usa** details',
  }).exactOptional(),
  mc: MCResponseInfoSchema.meta({ description: '**mc** details' }).exactOptional(),
  mealVoucher_FR: MealVoucherFRResponseInfoSchema.meta({
    description: '**mealVoucher_FR** details',
  }).exactOptional(),
  merchantCategoryCode: z
    .string()
    .meta({ description: 'The Merchant Category Code (MCC) associated with the payment method.' })
    .exactOptional(),
  mid: z
    .string()
    .meta({ description: 'The Merchant Identifier (MID) associated with the payment method.' })
    .exactOptional(),
  nyce: NyceResponseInfoSchema.meta({ description: '**nyce** details' }).exactOptional(),
  paybybank_plaid: PayByBankPlaidResponseInfoSchema.meta({
    description: '**paybybank_plaid** details',
  }).exactOptional(),
  paybybank_plaid_ca: PayByBankPlaidResponseInfoSchema.meta({
    description: '**paybybank_plaid_ca** details',
  }).exactOptional(),
  payme: PayMeResponseInfoSchema.meta({ description: '**payme** details' }).exactOptional(),
  paypal: PayPalResponseInfoSchema.meta({ description: '**paypal** details' }).exactOptional(),
  payto: PayToResponseInfoSchema.meta({ description: '**payto** details' }).exactOptional(),
  pix: PixResponseInfoSchema.meta({ description: '**pix** details' }).exactOptional(),
  pulse: PulseResponseInfoSchema.meta({ description: '**pulse** details' }).exactOptional(),
  reference: z
    .string()
    .max(150)
    .meta({
      description: 'Your reference for the payment method. Supported characters a-z, A-Z, 0-9.',
    })
    .exactOptional(),
  sepadirectdebit: SepaDirectDebitResponseInfoSchema.meta({
    description: '**sepadirectdebit** details',
  }).exactOptional(),
  shopperInteraction: z.string().meta({ description: 'The sales channel.' }).exactOptional(),
  sodexo: SodexoResponseInfoSchema.meta({ description: '**sodexo** details' }).exactOptional(),
  sofort: SofortResponseInfoSchema.meta({
    description: 'Sofort details.',
    deprecated: true,
  }).exactOptional(),
  star: StarResponseInfoSchema.meta({ description: '**star** details' }).exactOptional(),
  storeIds: z
    .array(z.string())
    .meta({
      description:
        'The unique identifier of the store for which to configure the payment method, if any.',
    })
    .exactOptional(),
  svs: SvsResponseInfoSchema.meta({ description: '**svs** details' }).exactOptional(),
  swish: SwishResponseInfoSchema.meta({
    description: '**swish** or its variant details',
  }).exactOptional(),
  ticket: TicketResponseInfoSchema.meta({
    description: '**ticket** (Edenred Brazil) details',
  }).exactOptional(),
  twint: TwintResponseInfoSchema.meta({ description: '**twint** details' }).exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'Payment method [variant](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api).\n\nFor payment method variant **cartebancaire**, method-specific details are returned in the [`cartesBancaires`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings#responses-200-cartesBancaires) object.',
    })
    .exactOptional(),
  valuelink: ValuelinkResponseInfoSchema.meta({
    description: '**valuelink** details',
  }).exactOptional(),
  verificationStatus: z
    .enum(['valid', 'pending', 'invalid', 'rejected'])
    .meta({
      description:
        'Payment method status. Possible values:\n* **valid**\n* **pending**\n* **invalid**\n* **rejected**',
    })
    .exactOptional(),
  vipps: VippsResponseInfoSchema.meta({ description: '**vipps** details' }).exactOptional(),
  visa: VisaResponseInfoSchema.meta({ description: '**visa** details' }).exactOptional(),
  wechatpay: WeChatPayResponseInfoSchema.meta({
    description: '**wechatpay** details',
  }).exactOptional(),
  wechatpay_pos: WeChatPayPosResponseInfoSchema.meta({
    description: '**wechatpay_pos** details',
  }).exactOptional(),
})

export type PaymentMethodSchema = z.infer<typeof PaymentMethodSchema>

export const PaymentMethodResponseSchema = z.strictObject({
  _links: PaginationLinksSchema.meta({ description: 'Pagination references.' }).exactOptional(),
  data: z
    .array(PaymentMethodSchema)
    .meta({ description: 'The list of supported payment methods and their details.' })
    .exactOptional(),
  itemsTotal: z.int32().meta({ description: 'Total number of items.' }),
  pagesTotal: z.int32().meta({ description: 'Total number of pages.' }),
  typesWithErrors: z
    .array(
      z.enum([
        'abrapetite',
        'abrapetite_credit',
        'abrapetite_debit',
        'abrapetite_prepaid',
        'accel',
        'ach',
        'affirm',
        'afterpaytouch',
        'alelo',
        'alipay',
        'alipay_hk',
        'alipay_plus',
        'alipay_plus_alipay_cn',
        'alipay_plus_alipay_hk',
        'alipay_plus_dana',
        'alipay_plus_gcash',
        'alipay_plus_kakaopay',
        'alipay_plus_kplus',
        'alipay_plus_naverpay',
        'alipay_plus_rabbitlinepay',
        'alipay_plus_tosspay',
        'alipay_plus_touchngo',
        'alipay_plus_truemoney',
        'alipay_wap',
        'amex',
        'ancv',
        'applepay',
        'avancard',
        'avancard_credit',
        'avancard_debit',
        'banese_card',
        'banese_card_credit',
        'banese_card_debit',
        'banese_card_prepaid',
        'bcmc',
        'blik',
        'blik_pos',
        'boncard',
        'br_schemes',
        'carnet',
        'cartebancaire',
        'cashapp',
        'clearpay',
        'clicktopay',
        'cooper',
        'cooper_credit',
        'cooper_debit',
        'cooper_food_debit',
        'cooper_meal_debit',
        'cooper_prepaid',
        'cooper_private_credit',
        'cooper_retail_credit',
        'credtodos',
        'credtodos_private_credit',
        'credtodos_private_debit',
        'cup',
        'diners',
        'directdebit_GB',
        'discover',
        'ebanking_FI',
        'ebt',
        'eft_directdebit_CA',
        'eftpos_australia',
        'elo',
        'elocredit',
        'elodebit',
        'girocard',
        'givex',
        'googlepay',
        'green_card',
        'green_card_credit',
        'green_card_debit',
        'green_card_food_prepaid',
        'green_card_meal_prepaid',
        'green_card_prepaid',
        'hiper',
        'hipercard',
        'ideal',
        'interac_card',
        'jcb',
        'klarna',
        'klarna_account',
        'klarna_b2b',
        'klarna_paynow',
        'le_card',
        'le_card_credit',
        'le_card_debit',
        'maestro',
        'maestro_usa',
        'maxifrota',
        'maxifrota_prepaid',
        'mbway',
        'mc',
        'mcdebit',
        'mealVoucher_FR',
        'megaleve',
        'megaleve_credit',
        'megaleve_debit',
        'mobilepay',
        'multibanco',
        'nutricash',
        'nutricash_prepaid',
        'nyce',
        'onlineBanking_PL',
        'paybybank',
        'paybybank_plaid',
        'paybybank_plaid_ca',
        'payme',
        'payme_pos',
        'paynow',
        'paynow_pos',
        'paypal',
        'payto',
        'personal_card',
        'personal_card_credit',
        'personal_card_debit',
        'pix',
        'pulse',
        'romcard',
        'romcard_credit',
        'romcard_debit',
        'senff',
        'senff_credit',
        'sepadirectdebit',
        'sodexo',
        'star',
        'svs',
        'swish',
        'ticket',
        'todo_giftcard',
        'trustly',
        'twint',
        'twint_pos',
        'up_brazil',
        'up_brazil_credit',
        'up_brazil_debit',
        'up_brazil_prepaid',
        'vale_refeicao',
        'vale_refeicao_prepaid',
        'valuelink',
        'vegas_card',
        'vegas_card_credit',
        'vegas_card_debit',
        'vero_card',
        'vero_card_credit',
        'vero_card_debit',
        'vero_card_prepaid',
        'vipps',
        'visa',
        'visadebit',
        'vpay',
        'wechatpay',
        'wechatpay_pos',
        'wero',
      ]),
    )
    .meta({
      description:
        'The payment method types that were not successfully requested and their corresponding errors.',
    })
    .exactOptional(),
})

export type PaymentMethodResponseSchema = z.infer<typeof PaymentMethodResponseSchema>

export const PixInfoSchema = z.strictObject({
  allowRecurring: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Indicates whether to set up Pix Recurring (Pix Automático) instead of standard Pix. The default value is **false**.',
    })
    .exactOptional(),
  allowPayByBank: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Indicates whether to set up Pix Pay by Bank instead of standard Pix. The default value is **false**.',
    })
    .exactOptional(),
})

export type PixInfoSchema = z.infer<typeof PixInfoSchema>

export const PulseInfoSchema = z.strictObject({
  processingType: z
    .enum(['billpay', 'ecom', 'pos'])
    .meta({
      description:
        'The type of transactions processed over this payment method. The recommended usage is to not specify a processing type. We then set up the payment method to process all transaction types. \n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
    })
    .exactOptional(),
  transactionDescription: TransactionDescriptionInfoSchema.meta({
    description:
      'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  }).exactOptional(),
})

export type PulseInfoSchema = z.infer<typeof PulseInfoSchema>

export const SepaDirectDebitInfoSchema = z.strictObject({
  creditorId: z.string().meta({ description: 'Creditor id' }).exactOptional(),
  transactionDescription: TransactionDescriptionInfoSchema.meta({
    description:
      'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  }).exactOptional(),
})

export type SepaDirectDebitInfoSchema = z.infer<typeof SepaDirectDebitInfoSchema>

export const SodexoInfoSchema = z.strictObject({
  merchantContactPhone: z.string().meta({ description: 'Sodexo merchantContactPhone' }),
})

export type SodexoInfoSchema = z.infer<typeof SodexoInfoSchema>

export const SofortInfoSchema = z.strictObject({
  currencyCode: z.string().meta({ description: 'Sofort currency code. For example, **EUR**.' }),
  logo: z.string().meta({ description: 'Sofort logo. Format: Base64-encoded string.' }),
})

export type SofortInfoSchema = z.infer<typeof SofortInfoSchema>

export const StarInfoSchema = z.strictObject({
  processingType: z
    .enum(['billpay', 'ecom', 'pos'])
    .meta({
      description:
        'The type of transactions processed over this payment method. The recommended usage is to not specify a processing type. We then set up the payment method to process all transaction types. \n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
    })
    .exactOptional(),
  transactionDescription: TransactionDescriptionInfoSchema.meta({
    description:
      'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  }).exactOptional(),
})

export type StarInfoSchema = z.infer<typeof StarInfoSchema>

export const SvsInfoSchema = z.strictObject({
  authorisationMid: z
    .string()
    .meta({ description: 'The merchant ID (MID) that the acquirer recognizes you by.' }),
  currencyCode: z
    .string()
    .meta({ description: 'The three-character ISO currency code, example **USD**' }),
})

export type SvsInfoSchema = z.infer<typeof SvsInfoSchema>

export const SwishInfoSchema = z.strictObject({
  swishNumber: z
    .string()
    .length(10)
    .meta({
      description: 'Swish number. Format: 10 digits without spaces. For example, **1231111111**.',
    }),
})

export type SwishInfoSchema = z.infer<typeof SwishInfoSchema>

export const TicketInfoSchema = z.strictObject({
  requestorId: z.string().meta({ description: 'Ticket requestorId' }).exactOptional(),
})

export type TicketInfoSchema = z.infer<typeof TicketInfoSchema>

export const TwintInfoSchema = z.strictObject({
  logo: z.string().meta({ description: 'Twint logo. Format: Base64-encoded string.' }),
})

export type TwintInfoSchema = z.infer<typeof TwintInfoSchema>

export const ValuelinkInfoSchema = z.strictObject({
  alternateMerchantNumber: z
    .string()
    .meta({ description: 'Alternate Merchant Number' })
    .exactOptional(),
  authorisationMid: z.string().meta({ description: 'Authorisation Mid' }),
  pinSupport: z
    .enum(['PIN', 'NO PIN'])
    .meta({ description: 'PIN Support. For ecommerce, PIN is required.' }),
  terminalId: z.string().meta({ description: 'Terminal ID' }).exactOptional(),
})

export type ValuelinkInfoSchema = z.infer<typeof ValuelinkInfoSchema>

export const VippsInfoSchema = z.strictObject({
  logo: z.string().meta({ description: 'Vipps logo. Format: Base64-encoded string.' }),
  subscriptionCancelUrl: z
    .string()
    .meta({
      description:
        'Vipps subscription cancel url (required in case of [recurring payments](https://docs.adyen.com/online-payments/tokenization))',
    })
    .exactOptional(),
})

export type VippsInfoSchema = z.infer<typeof VippsInfoSchema>

export const WeChatPayInfoSchema = z.strictObject({
  contactPersonName: z
    .string()
    .meta({ description: 'The name of the contact person from merchant support.' }),
  email: z.string().meta({ description: 'The email address of merchant support.' }),
})

export type WeChatPayInfoSchema = z.infer<typeof WeChatPayInfoSchema>

export const WeChatPayPosInfoSchema = z.strictObject({
  contactPersonName: z
    .string()
    .meta({ description: 'The name of the contact person from merchant support.' }),
  email: z.string().meta({ description: 'The email address of merchant support.' }),
})

export type WeChatPayPosInfoSchema = z.infer<typeof WeChatPayPosInfoSchema>

export const PaymentMethodSetupInfoSchema = z.strictObject({
  accel: AccelInfoSchema.meta({
    description: 'Details to provide if `type` is **accel**.',
  }).exactOptional(),
  affirm: AffirmInfoSchema.meta({
    description: 'Details to provide if `type` is **affirm**.',
  }).exactOptional(),
  afterpayTouch: AfterpayTouchInfoSchema.meta({
    description: 'Details to provide if `type` is **afterpaytouch**.',
  }).exactOptional(),
  alipayPlus: AlipayPlusInfoSchema.meta({
    description: 'Details to provide if `type` is **alipay_plus**.',
  }).exactOptional(),
  amex: AmexInfoSchema.meta({
    description:
      'Details to provide if `type` is **amex**.\nFor merchants operating in Australia, New Zealand & Canada, JCB and American Express are automatically requested together.',
  }).exactOptional(),
  ancv: AncvInfoSchema.meta({
    description: 'Details to provide if `type` is **ancv**.',
  }).exactOptional(),
  applePay: ApplePayInfoSchema.meta({
    description: 'Details to provide if `type` is **applepay**.',
  }).exactOptional(),
  bcmc: BcmcInfoSchema.meta({
    description: 'Details to provide if `type` is **bcmc** (Bancontact).',
  }).exactOptional(),
  boncard: BoncardInfoSchema.meta({
    description: 'Details to provide if `type` is **boncard**.',
  }).exactOptional(),
  businessLineId: z
    .string()
    .meta({
      description:
        'The unique identifier of the business line. Required if you are a [platform model](https://docs.adyen.com/platforms).',
    })
    .exactOptional(),
  carnet: CarnetInfoSchema.meta({
    description: 'Details to provide if `type` is **carnet**.',
  }).exactOptional(),
  cartesBancaires: CartesBancairesInfoSchema.meta({
    description: 'Details to provide if `type` is **cartebancaire**.',
  }).exactOptional(),
  clearpay: ClearpayInfoSchema.meta({
    description: 'Details to provide if `type` is **clearpay**.',
  }).exactOptional(),
  countries: z
    .array(z.string())
    .meta({
      description:
        'The list of countries where a payment method is available. By default, all countries supported by the payment method.',
    })
    .exactOptional(),
  cup: GenericPmWithTdiInfoSchema.meta({
    description: 'Details to provide if `type` is **cup** (China Union Pay).',
  }).exactOptional(),
  currencies: z
    .array(z.string())
    .meta({
      description:
        'The list of currencies that a payment method supports. By default, all currencies supported by the payment method.',
    })
    .exactOptional(),
  customRoutingFlags: z
    .array(z.string())
    .meta({
      description: 'The list of custom routing flags to route payment to the intended acquirer.',
    })
    .exactOptional(),
  diners: DinersInfoSchema.meta({
    description:
      'Details to provide if `type` is **diners**.\nFor merchants operating in Japan, Diners payments are processed through the JCB network. This means that you must include [JCB-specific fields](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-jcb) in this object.',
  }).exactOptional(),
  discover: GenericPmWithTdiInfoSchema.meta({
    description:
      'Details to provide if `type` is **discover**.\nFor merchants operating in Japan, request [Diners](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-diners) payment method instead. Discover is automatically requested, together with Diners.',
  }).exactOptional(),
  ebt: EbtInfoSchema.meta({
    description: 'Details to provide if `type` is **ebt**.',
  }).exactOptional(),
  eft_directdebit_CA: GenericPmWithTdiInfoSchema.meta({
    description: 'Details to provide if `type` is **eft_directdebit_CA** (EFT PAD).',
  }).exactOptional(),
  eftpos_australia: GenericPmWithTdiInfoSchema.meta({
    description: 'Details to provide if `type` is **eftpos_australia**.',
  }).exactOptional(),
  girocard: GenericPmWithTdiInfoSchema.meta({
    description: 'Details to provide if `type` is **girocard**.',
  }).exactOptional(),
  givex: GivexInfoSchema.meta({
    description: 'Details to provide if `type` is **givex**.',
  }).exactOptional(),
  googlePay: GooglePayInfoSchema.meta({
    description: 'Details to provide if `type` is **googlepay**.',
  }).exactOptional(),
  ideal: GenericPmWithTdiInfoSchema.meta({
    description: 'Details to provide if `type` is **ideal**.',
  }).exactOptional(),
  interac_card: GenericPmWithTdiInfoSchema.meta({
    description: 'Details to provide if `type` is **interac_card**.',
  }).exactOptional(),
  jcb: JCBInfoSchema.meta({
    description:
      'Details to provide if `type` is **jcb**.\nFor merchants operating in Japan, `midNumber`, `reuseMidNumber`, and `serviceLevel` fields are required.\nFor merchants operating outside of Japan, these fields are not required.\nFor merchants operating in Australia, New Zealand & Canada, JCB and American Express are automatically requested together.',
  }).exactOptional(),
  klarna: KlarnaInfoSchema.meta({
    description:
      'Details to provide if `type` is **klarna** or its variant.\n\nYou can use the following payment method `type` values for Klarna:\n* **klarna**: Klarna Pay Later\n* **klarna_account**: Klarna Pay over time\n* **klarna_paynow**: Klarna Pay now\n* **klarna_b2b**: [Billie via Klarna](https://docs.adyen.com/payment-methods/klarna/billie)\n',
  }).exactOptional(),
  maestro: GenericPmWithTdiInfoSchema.meta({
    description:
      'Details to provide if `type` is **maestro**.\nIn the US, `maestro` is not supported; use `maestro_usa` instead. ',
  }).exactOptional(),
  maestro_usa: GenericPmWithTdiInfoSchema.meta({
    description:
      'Details to provide if `type` is **maestro_usa**.\nOnly for Maestro USA, otherwise use `maestro`.',
  }).exactOptional(),
  mc: GenericPmWithTdiInfoSchema.meta({
    description: 'Details to provide if `type` is **mc**.',
  }).exactOptional(),
  mealVoucher_FR: MealVoucherFRInfoSchema.meta({
    description: 'Details to provide if `type` is **mealVoucher_FR**.',
  }).exactOptional(),
  nyce: NyceInfoSchema.meta({
    description: 'Details to provide if `type` is **nyce**.',
  }).exactOptional(),
  paybybank_plaid: PayByBankPlaidInfoSchema.meta({
    description: 'Details to provide if `type` is **paybybank_plaid**.',
  }).exactOptional(),
  paybybank_plaid_ca: PayByBankPlaidInfoSchema.meta({
    description: 'Details to provide if `type` is **paybybank_plaid_ca**.',
  }).exactOptional(),
  payme: PayMeInfoSchema.meta({
    description: 'Details to provide if `type` is **payme**.',
  }).exactOptional(),
  paypal: PayPalInfoSchema.meta({
    description: 'Details to provide if `type` is **paypal**.',
  }).exactOptional(),
  payto: PayToInfoSchema.meta({
    description: 'Details to provide if `type` is **payto**.',
  }).exactOptional(),
  pix: PixInfoSchema.meta({
    description: 'Details to provide if `type` is **pix**.',
  }).exactOptional(),
  pulse: PulseInfoSchema.meta({
    description: 'Details to provide if `type` is **pulse**.',
  }).exactOptional(),
  reference: z
    .string()
    .max(150)
    .meta({
      description: 'Your reference for the payment method. Supported characters a-z, A-Z, 0-9.',
    })
    .exactOptional(),
  sepadirectdebit: SepaDirectDebitInfoSchema.meta({
    description: 'Details to provide if `type` is **sepadirectdebit**.',
  }).exactOptional(),
  shopperInteraction: z
    .enum(['eCommerce', 'pos', 'moto', 'contAuth'])
    .meta({
      description:
        'The sales channel. Required if:\n- The merchant account does not have a sales channel.\n- `type` is **alipay**.\n\nWhen you provide this field, it overrides the default sales channel set on the merchant account.\n\nPossible values: **eCommerce**, **pos**, **contAuth**, and **moto**. ',
    })
    .exactOptional(),
  sodexo: SodexoInfoSchema.meta({
    description: 'Details to provide if `type` is **sodexo**.',
  }).exactOptional(),
  sofort: SofortInfoSchema.meta({
    description: 'Sofort details.',
    deprecated: true,
  }).exactOptional(),
  star: StarInfoSchema.meta({
    description: 'Details to provide if `type` is **star**.',
  }).exactOptional(),
  storeIds: z
    .array(z.string())
    .meta({
      description:
        'The unique identifier of the store for which to configure the payment method, if any.',
    })
    .exactOptional(),
  svs: SvsInfoSchema.meta({
    description: 'Details to provide if `type` is **svs**.',
  }).exactOptional(),
  swish: SwishInfoSchema.meta({
    description:
      "Details to provide if `type` is **swish**.\n - This field is required only if you have a contract with Swish. Swish handles settlement directly with you (not through Adyen).\n - If not specified then it's assumed that you are using Adyen's contract with Swish.You don't have a direct relationship with Swish.\n",
  }).exactOptional(),
  ticket: TicketInfoSchema.meta({
    description: 'Details to provide if `type` is **ticket** (Edenred Brazil).',
  }).exactOptional(),
  twint: TwintInfoSchema.meta({
    description: 'Details to provide if `type` is **twint**.',
  }).exactOptional(),
  type: z
    .enum([
      'abrapetite',
      'abrapetite_credit',
      'abrapetite_debit',
      'abrapetite_prepaid',
      'accel',
      'ach',
      'affirm',
      'afterpaytouch',
      'alelo',
      'alipay',
      'alipay_hk',
      'alipay_plus',
      'alipay_plus_alipay_cn',
      'alipay_plus_alipay_hk',
      'alipay_plus_dana',
      'alipay_plus_gcash',
      'alipay_plus_kakaopay',
      'alipay_plus_kplus',
      'alipay_plus_naverpay',
      'alipay_plus_rabbitlinepay',
      'alipay_plus_tosspay',
      'alipay_plus_touchngo',
      'alipay_plus_truemoney',
      'alipay_wap',
      'amex',
      'ancv',
      'applepay',
      'avancard',
      'avancard_credit',
      'avancard_debit',
      'banese_card',
      'banese_card_credit',
      'banese_card_debit',
      'banese_card_prepaid',
      'bcmc',
      'blik',
      'blik_pos',
      'boncard',
      'br_schemes',
      'carnet',
      'cartebancaire',
      'cashapp',
      'clearpay',
      'clicktopay',
      'cooper',
      'cooper_credit',
      'cooper_debit',
      'cooper_food_debit',
      'cooper_meal_debit',
      'cooper_prepaid',
      'cooper_private_credit',
      'cooper_retail_credit',
      'credtodos',
      'credtodos_private_credit',
      'credtodos_private_debit',
      'cup',
      'diners',
      'directdebit_GB',
      'discover',
      'ebanking_FI',
      'ebt',
      'eft_directdebit_CA',
      'eftpos_australia',
      'elo',
      'elocredit',
      'elodebit',
      'girocard',
      'givex',
      'googlepay',
      'green_card',
      'green_card_credit',
      'green_card_debit',
      'green_card_food_prepaid',
      'green_card_meal_prepaid',
      'green_card_prepaid',
      'hiper',
      'hipercard',
      'ideal',
      'interac_card',
      'jcb',
      'klarna',
      'klarna_account',
      'klarna_b2b',
      'klarna_paynow',
      'le_card',
      'le_card_credit',
      'le_card_debit',
      'maestro',
      'maestro_usa',
      'maxifrota',
      'maxifrota_prepaid',
      'mbway',
      'mc',
      'mcdebit',
      'mealVoucher_FR',
      'megaleve',
      'megaleve_credit',
      'megaleve_debit',
      'mobilepay',
      'multibanco',
      'nutricash',
      'nutricash_prepaid',
      'nyce',
      'onlineBanking_PL',
      'paybybank',
      'paybybank_plaid',
      'paybybank_plaid_ca',
      'payme',
      'payme_pos',
      'paynow',
      'paynow_pos',
      'paypal',
      'payto',
      'personal_card',
      'personal_card_credit',
      'personal_card_debit',
      'pix',
      'pulse',
      'romcard',
      'romcard_credit',
      'romcard_debit',
      'senff',
      'senff_credit',
      'sepadirectdebit',
      'sodexo',
      'star',
      'svs',
      'swish',
      'ticket',
      'todo_giftcard',
      'trustly',
      'twint',
      'twint_pos',
      'up_brazil',
      'up_brazil_credit',
      'up_brazil_debit',
      'up_brazil_prepaid',
      'vale_refeicao',
      'vale_refeicao_prepaid',
      'valuelink',
      'vegas_card',
      'vegas_card_credit',
      'vegas_card_debit',
      'vero_card',
      'vero_card_credit',
      'vero_card_debit',
      'vero_card_prepaid',
      'vipps',
      'visa',
      'visadebit',
      'vpay',
      'wechatpay',
      'wechatpay_pos',
      'wero',
    ])
    .meta({
      description:
        'Payment method [variant](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api).\n\nFor payment method variant **cartebancaire**, method-specific details are returned in the [`cartesBancaires`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings#responses-200-cartesBancaires) object of the response.',
    }),
  valuelink: ValuelinkInfoSchema.meta({
    description: 'Details to provide if `type` is **valuelink**.',
  }).exactOptional(),
  vipps: VippsInfoSchema.meta({
    description: 'Details to provide if `type` is **vipps**.',
  }).exactOptional(),
  visa: GenericPmWithTdiInfoSchema.meta({
    description: 'Details to provide if `type` is **visa**.',
  }).exactOptional(),
  wechatpay: WeChatPayInfoSchema.meta({
    description: 'Details to provide if `type` is **wechatpay**.',
  }).exactOptional(),
  wechatpay_pos: WeChatPayPosInfoSchema.meta({
    description: 'Details to provide if `type` is **wechatpay_pos**.',
  }).exactOptional(),
})

export type PaymentMethodSetupInfoSchema = z.infer<typeof PaymentMethodSetupInfoSchema>

export const PayoutSettingsSchema = z.strictObject({
  allowed: z
    .boolean()
    .meta({
      description:
        'Indicates if payouts to the bank account are allowed. This value is set automatically based on the status of the verification process. The value is:\n\n* **true** if `verificationStatus` is **valid**.\n* **false** for all other values.',
    })
    .exactOptional(),
  enabled: z
    .boolean()
    .meta({
      description:
        'Indicates if payouts to this bank account are enabled. Default: **true**.\n\nTo receive payouts into this bank account, both `enabled` and `allowed` must be **true**.',
    })
    .exactOptional(),
  enabledFromDate: z
    .string()
    .meta({
      description:
        'The date when Adyen starts paying out to this bank account.\n\nFormat: [ISO 8601](https://www.w3.org/TR/NOTE-datetime), for example, **2019-11-23T12:25:28Z** or **2020-05-27T20:25:28+08:00**.\n\nIf not specified, the `enabled` field indicates if payouts are enabled for this bank account.\n\nIf a date is specified and:\n\n* `enabled`: **true**, payouts are enabled starting the specified date.\n* `enabled`: **false**, payouts are disabled until the specified date. On the specified date, `enabled` changes to **true** and this field is reset to **null**.',
    })
    .exactOptional(),
  id: z.string().meta({ description: 'The unique identifier of the payout setting.' }),
  priority: z
    .enum(['first', 'normal', 'urgent'])
    .meta({
      description:
        'Determines how long it takes for the funds to reach the bank account. Adyen pays out based on the [payout frequency](https://docs.adyen.com/account/getting-paid#payout-frequency). Depending on the currencies and banks involved in transferring the money, it may take up to three days for the payout funds to arrive in the bank account.\n\n Possible values:\n* **first**: same day.\n* **urgent**: the next day.\n* **normal**: between 1 and 3 days.',
    })
    .exactOptional(),
  transferInstrumentId: z
    .string()
    .meta({
      description:
        'The unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments) that contains the details of the bank account.',
    }),
  verificationStatus: z
    .enum(['invalid', 'pending', 'rejected', 'valid'])
    .meta({
      description:
        'The status of the verification process for the bank account.\n\nPossible values:\n* **valid**: the verification was successful.\n* **pending**: the verification is in progress.\n* **invalid**: the information provided is not complete.\n* **rejected**:  there are reasons to refuse working with this entity.',
    })
    .exactOptional(),
})

export type PayoutSettingsSchema = z.infer<typeof PayoutSettingsSchema>

export const PayoutSettingsRequestSchema = z.strictObject({
  enabled: z
    .boolean()
    .meta({
      description:
        'Indicates if payouts to this bank account are enabled. Default: **true**.\n\nTo receive payouts into this bank account, both `enabled` and `allowed` must be **true**.',
    })
    .exactOptional(),
  enabledFromDate: z
    .string()
    .meta({
      description:
        'The date when Adyen starts paying out to this bank account.\n\nFormat: [ISO 8601](https://www.w3.org/TR/NOTE-datetime), for example, **2019-11-23T12:25:28Z** or **2020-05-27T20:25:28+08:00**.\n\nIf not specified, the `enabled` field indicates if payouts are enabled for this bank account.\n\nIf a date is specified and:\n\n* `enabled`: **true**, payouts are enabled starting the specified date.\n* `enabled`: **false**, payouts are disabled until the specified date. On the specified date, `enabled` changes to **true** and this field is reset to **null**.',
    })
    .exactOptional(),
  transferInstrumentId: z
    .string()
    .meta({
      description:
        'The unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments) that contains the details of the bank account.',
    }),
})

export type PayoutSettingsRequestSchema = z.infer<typeof PayoutSettingsRequestSchema>

export const PayoutSettingsResponseSchema = z.strictObject({
  data: z
    .array(PayoutSettingsSchema)
    .meta({ description: 'The list of payout accounts.' })
    .exactOptional(),
})

export type PayoutSettingsResponseSchema = z.infer<typeof PayoutSettingsResponseSchema>

export const ProfileSchema = z.strictObject({
  authType: z
    .string()
    .meta({
      description:
        'The type of Wi-Fi network. Possible values: **wpa-psk**, **wpa2-psk**, **wpa-eap**, **wpa2-eap**.',
    }),
  autoWifi: z
    .boolean()
    .meta({
      description:
        'Indicates whether to automatically select the best authentication method available. Does not work on older terminal models.',
    })
    .exactOptional(),
  bssType: z
    .string()
    .meta({
      description:
        'Use **infra** for infrastructure-based networks. This applies to most networks. Use **adhoc** only if the communication is p2p-based between base stations.',
    }),
  channel: z
    .int32()
    .meta({
      description:
        'The channel number of the Wi-Fi network. The recommended setting is **0** for automatic channel selection.',
    })
    .exactOptional(),
  defaultProfile: z
    .boolean()
    .meta({
      description:
        'Indicates whether this is your preferred wireless network. If **true**, the terminal will try connecting to this network first.',
    })
    .exactOptional(),
  domainSuffix: z
    .string()
    .meta({
      description:
        'Specifies the server domain name for EAP-TLS and EAP-PEAP WiFi profiles on Android 11 and above.',
    })
    .exactOptional(),
  eap: z
    .string()
    .meta({
      description:
        'For `authType` **wpa-eap** or **wpa2-eap**. Possible values: **tls**, **peap**, **leap**, **fast**',
    })
    .exactOptional(),
  eapCaCert: FileSchema.meta({
    description:
      'For `authType` **wpa-eap** or **wpa2-eap**. The root certificate from the CA that signed the certificate of the RADIUS server that is part of your wireless network.',
  }).exactOptional(),
  eapClientCert: FileSchema.meta({
    description:
      'For `eap` **tls**. The certificate chain for the terminals. All terminals in the same network will use the same EAP client certificate.',
  }).exactOptional(),
  eapClientKey: FileSchema.meta({
    description:
      'For `eap` **tls**. The RSA private key for the client. Include the lines BEGIN RSA PRIVATE KEY and END RSA PRIVATE KEY.',
  }).exactOptional(),
  eapClientPwd: z
    .string()
    .meta({
      description:
        'For `eap` **tls**. The password of the RSA key file, if that file is password-protected.',
    })
    .exactOptional(),
  eapIdentity: z
    .string()
    .meta({
      description:
        'For `authType` **wpa-eap** or **wpa2-eap**. The EAP-PEAP username from your MS-CHAP account. Must match the configuration of your RADIUS server.',
    })
    .exactOptional(),
  eapIntermediateCert: FileSchema.meta({
    description: 'For `eap` **tls**. The EAP intermediate certificate.',
  }).exactOptional(),
  eapPwd: z
    .string()
    .meta({
      description:
        'For `eap` **peap**. The EAP-PEAP password from your MS-CHAP account. Must match the configuration of your RADIUS server.',
    })
    .exactOptional(),
  hiddenSsid: z
    .boolean()
    .meta({
      description:
        "Indicates if the network doesn't broadcast its SSID. Mandatory for Android terminals, because these terminals rely on this setting to be able to connect to any network.",
    })
    .exactOptional(),
  name: z.string().meta({ description: 'Your name for the Wi-Fi profile.' }).exactOptional(),
  psk: z
    .string()
    .meta({
      description:
        'For `authType` **wpa-psk or **wpa2-psk**. The password to the wireless network.',
    })
    .exactOptional(),
  ssid: z.string().meta({ description: 'The name of the wireless network.' }),
  wsec: z
    .string()
    .meta({
      description:
        'The type of encryption. Possible values: **auto**, **ccmp** (recommended), **tkip**',
    }),
})

export type ProfileSchema = z.infer<typeof ProfileSchema>

export const PulseUpdateInfoSchema = z.strictObject({
  transactionDescription: TransactionDescriptionInfoSchema.meta({
    description:
      'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  }).exactOptional(),
})

export type PulseUpdateInfoSchema = z.infer<typeof PulseUpdateInfoSchema>

export const ReceiptOptionsSchema = z.strictObject({
  headerLine1: z
    .string()
    .max(100)
    .meta({ description: 'The text of the first header line to be shown on the receipt.' })
    .exactOptional(),
  headerLine2: z
    .string()
    .max(100)
    .meta({ description: 'The text of the second header line to be shown on the receipt.' })
    .exactOptional(),
  logo: z
    .string()
    .max(350000)
    .meta({
      description:
        'The receipt logo converted to a Base64-encoded string. The image must be a .bmp file of < 256 KB, dimensions 240 (H) x 384 (W) px.',
    })
    .exactOptional(),
  promptBeforePrinting: z
    .boolean()
    .meta({
      description:
        'Indicates whether a screen appears asking if you want to print the shopper receipt.',
    })
    .exactOptional(),
  qrCodeData: z
    .string()
    .meta({
      description:
        'Data to print on the receipt as a QR code. This can include static text and the following variables:\n\n- `${merchantreference}`: the merchant reference of the transaction.\n- `${pspreference}`: the PSP reference of the transaction.\n\n For example, **http://www.example.com/order/${pspreference}/${merchantreference}**.',
    })
    .exactOptional(),
})

export type ReceiptOptionsSchema = z.infer<typeof ReceiptOptionsSchema>

export const ReceiptPrintingSchema = z.strictObject({
  merchantApproved: z
    .boolean()
    .meta({ description: 'Print a merchant receipt when the payment is approved.' })
    .exactOptional(),
  merchantCancelled: z
    .boolean()
    .meta({ description: 'Print a merchant receipt when the transaction is cancelled.' })
    .exactOptional(),
  merchantCaptureApproved: z
    .boolean()
    .meta({ description: 'Print a merchant receipt when capturing the payment is approved.' })
    .exactOptional(),
  merchantCaptureRefused: z
    .boolean()
    .meta({ description: 'Print a merchant receipt when capturing the payment is refused.' })
    .exactOptional(),
  merchantRefundApproved: z
    .boolean()
    .meta({ description: 'Print a merchant receipt when the refund is approved.' })
    .exactOptional(),
  merchantRefundRefused: z
    .boolean()
    .meta({ description: 'Print a merchant receipt when the refund is refused.' })
    .exactOptional(),
  merchantRefused: z
    .boolean()
    .meta({ description: 'Print a merchant receipt when the payment is refused.' })
    .exactOptional(),
  merchantVoid: z
    .boolean()
    .meta({ description: 'Print a merchant receipt when a previous transaction is voided.' })
    .exactOptional(),
  shopperApproved: z
    .boolean()
    .meta({ description: 'Print a shopper receipt when the payment is approved.' })
    .exactOptional(),
  shopperCancelled: z
    .boolean()
    .meta({ description: 'Print a shopper receipt when the transaction is cancelled.' })
    .exactOptional(),
  shopperCaptureApproved: z
    .boolean()
    .meta({ description: 'Print a shopper receipt when capturing the payment is approved.' })
    .exactOptional(),
  shopperCaptureRefused: z
    .boolean()
    .meta({ description: 'Print a shopper receipt when capturing the payment is refused.' })
    .exactOptional(),
  shopperRefundApproved: z
    .boolean()
    .meta({ description: 'Print a shopper receipt when the refund is approved.' })
    .exactOptional(),
  shopperRefundRefused: z
    .boolean()
    .meta({ description: 'Print a shopper receipt when the refund is refused.' })
    .exactOptional(),
  shopperRefused: z
    .boolean()
    .meta({ description: 'Print a shopper receipt when the payment is refused.' })
    .exactOptional(),
  shopperVoid: z
    .boolean()
    .meta({ description: 'Print a shopper receipt when a previous transaction is voided.' })
    .exactOptional(),
})

export type ReceiptPrintingSchema = z.infer<typeof ReceiptPrintingSchema>

export const ReferencedSchema = z.strictObject({
  enableStandaloneRefunds: z
    .boolean()
    .meta({
      description: 'Indicates whether referenced refunds are enabled on the standalone terminal.',
    })
    .exactOptional(),
})

export type ReferencedSchema = z.infer<typeof ReferencedSchema>

export const UnreferencedSchema = z.strictObject({
  enableUnreferencedRefunds: z
    .boolean()
    .meta({
      description:
        "Indicates whether unreferenced refunds are enabled on the terminal.\n\n> You're fully liable for losses resulting from fraudulent or duplicate unreferenced refunds. We recommend that you [set an unreferenced refund limit and a refund delay](https://docs.adyen.com/point-of-sale/basic-tapi-integration/refund-payment/unreferenced/#risk-with-unreferenced-refunds) to reduce this risk.",
    })
    .exactOptional(),
})

export type UnreferencedSchema = z.infer<typeof UnreferencedSchema>

export const RefundsSchema = z.strictObject({
  referenced: ReferencedSchema.meta({
    description: 'Settings for referenced refunds.',
  }).exactOptional(),
  unreferenced: UnreferencedSchema.meta({
    description: 'Settings for unreferenced refunds.',
  }).exactOptional(),
})

export type RefundsSchema = z.infer<typeof RefundsSchema>

export const ReleaseUpdateDetailsSchema = z.strictObject({
  type: z
    .literal('ReleaseUpdate')
    .default('ReleaseUpdate')
    .meta({ description: 'Type of terminal action: Update Release.' })
    .exactOptional(),
  updateAtFirstMaintenanceCall: z
    .boolean()
    .meta({
      description:
        'Boolean flag that tells if the terminal should update at the first next maintenance call. If false, terminal will update on its configured reboot time.',
    })
    .exactOptional(),
})

export type ReleaseUpdateDetailsSchema = z.infer<typeof ReleaseUpdateDetailsSchema>

export const ReprocessAndroidAppResponseSchema = z.strictObject({
  Message: z.string().meta({ description: 'The result of the reprocess.' }).exactOptional(),
})

export type ReprocessAndroidAppResponseSchema = z.infer<typeof ReprocessAndroidAppResponseSchema>

export const RequestActivationResponseSchema = z.strictObject({
  companyId: z
    .string()
    .meta({ description: 'The unique identifier of the company account.' })
    .exactOptional(),
  merchantId: z
    .string()
    .meta({
      description: 'The unique identifier of the merchant account you requested to activate.',
    })
    .exactOptional(),
})

export type RequestActivationResponseSchema = z.infer<typeof RequestActivationResponseSchema>

export const RestServiceErrorSchema = z.strictObject({
  detail: z
    .string()
    .meta({
      description: 'A human-readable explanation specific to this occurrence of the problem.',
    }),
  errorCode: z.string().meta({ description: 'A code that identifies the problem type.' }),
  instance: z
    .string()
    .meta({ description: 'A unique URI that identifies the specific occurrence of the problem.' })
    .exactOptional(),
  invalidFields: z
    .array(InvalidFieldSchema)
    .meta({ description: 'Detailed explanation of each validation error, when applicable.' })
    .exactOptional(),
  requestId: z
    .string()
    .meta({
      description: 'A unique reference for the request, essentially the same as `pspReference`.',
    })
    .exactOptional(),
  response: JSONObjectSchema.meta({ description: 'JSON response payload.' }).exactOptional(),
  status: z.int32().meta({ description: 'The HTTP status code.' }),
  title: z.string().meta({ description: 'A short, human-readable summary of the problem type.' }),
  type: z
    .string()
    .meta({
      description:
        'A URI that identifies the problem type, pointing to human-readable documentation on this problem type.',
    }),
})

export type RestServiceErrorSchema = z.infer<typeof RestServiceErrorSchema>

export const UninstallAndroidAppDetailsSchema = z.strictObject({
  appId: z
    .string()
    .meta({ description: 'The unique identifier of the app to be uninstalled.' })
    .exactOptional(),
  type: z
    .literal('UninstallAndroidApp')
    .default('UninstallAndroidApp')
    .meta({ description: 'Type of terminal action: Uninstall an Android app.' })
    .exactOptional(),
})

export type UninstallAndroidAppDetailsSchema = z.infer<typeof UninstallAndroidAppDetailsSchema>

export const UninstallAndroidCertificateDetailsSchema = z.strictObject({
  certificateId: z
    .string()
    .meta({ description: 'The unique identifier of the certificate to be uninstalled.' })
    .exactOptional(),
  type: z
    .literal('UninstallAndroidCertificate')
    .default('UninstallAndroidCertificate')
    .meta({ description: 'Type of terminal action: Uninstall an Android certificate.' })
    .exactOptional(),
})

export type UninstallAndroidCertificateDetailsSchema = z.infer<
  typeof UninstallAndroidCertificateDetailsSchema
>

export const ScheduleTerminalActionsRequestSchema = z.strictObject({
  actionDetails: z
    .xor([
      z.intersection(ForceRebootDetailsSchema, z.object({ type: z.literal('ForceReboot') })),
      z.intersection(
        InstallAndroidAppDetailsSchema,
        z.object({ type: z.literal('InstallAndroidApp') }),
      ),
      z.intersection(
        InstallAndroidCertificateDetailsSchema,
        z.object({ type: z.literal('InstallAndroidCertificate') }),
      ),
      z.intersection(ReleaseUpdateDetailsSchema, z.object({ type: z.literal('ReleaseUpdate') })),
      z.intersection(
        UninstallAndroidAppDetailsSchema,
        z.object({ type: z.literal('UninstallAndroidApp') }),
      ),
      z.intersection(
        UninstallAndroidCertificateDetailsSchema,
        z.object({ type: z.literal('UninstallAndroidCertificate') }),
      ),
    ])
    .meta({ description: 'Information about the action to take.' })
    .exactOptional(),
  scheduledAt: z
    .string()
    .meta({
      description:
        'The date and time when the action should happen. \nFormat: [RFC 3339](https://www.rfc-editor.org/rfc/rfc3339), but without the **Z** before the time offset. For example, **2021-11-15T12:16:21+0100** \nThe action is sent with the first [maintenance call](https://docs.adyen.com/point-of-sale/automating-terminal-management/terminal-actions-api#when-actions-take-effect) after the specified date and time in the time zone of the terminal. \nAn empty value causes the action to be sent as soon as possible: at the next maintenance call.',
    })
    .exactOptional(),
  storeId: z
    .string()
    .meta({
      description:
        'The unique ID of the [store](https://docs.adyen.com/api-explorer/#/ManagementService/latest/get/stores). If present, all terminals in the `terminalIds` list must be assigned to this store.',
    })
    .exactOptional(),
  terminalIds: z
    .array(z.string())
    .meta({
      description:
        'A list of unique IDs of the terminals to apply the action to. You can extract the IDs from the [GET `/terminals`](https://docs.adyen.com/api-explorer/#/ManagementService/latest/get/terminals) response. Maximum length: 100 IDs.',
    })
    .exactOptional(),
})

export type ScheduleTerminalActionsRequestSchema = z.infer<
  typeof ScheduleTerminalActionsRequestSchema
>

export const TerminalActionScheduleDetailSchema = z.strictObject({
  id: z
    .string()
    .meta({ description: 'The ID of the action on the specified terminal.' })
    .exactOptional(),
  terminalId: z
    .string()
    .meta({ description: 'The unique ID of the terminal that the action applies to.' })
    .exactOptional(),
})

export type TerminalActionScheduleDetailSchema = z.infer<typeof TerminalActionScheduleDetailSchema>

export const ScheduleTerminalActionsResponseSchema = z.strictObject({
  actionDetails: z
    .xor([
      z.intersection(ForceRebootDetailsSchema, z.object({ type: z.literal('ForceReboot') })),
      z.intersection(
        InstallAndroidAppDetailsSchema,
        z.object({ type: z.literal('InstallAndroidApp') }),
      ),
      z.intersection(
        InstallAndroidCertificateDetailsSchema,
        z.object({ type: z.literal('InstallAndroidCertificate') }),
      ),
      z.intersection(ReleaseUpdateDetailsSchema, z.object({ type: z.literal('ReleaseUpdate') })),
      z.intersection(
        UninstallAndroidAppDetailsSchema,
        z.object({ type: z.literal('UninstallAndroidApp') }),
      ),
      z.intersection(
        UninstallAndroidCertificateDetailsSchema,
        z.object({ type: z.literal('UninstallAndroidCertificate') }),
      ),
    ])
    .meta({ description: 'Information about the action to take.' })
    .exactOptional(),
  items: z
    .array(TerminalActionScheduleDetailSchema)
    .meta({
      description:
        'A list containing a terminal ID and an action ID for each terminal that the action was scheduled for.',
    })
    .exactOptional(),
  scheduledAt: z
    .string()
    .meta({
      description:
        'The date and time when the action should happen. \nFormat: [RFC 3339](https://www.rfc-editor.org/rfc/rfc3339), but without the **Z** before the time offset. For example, **2021-11-15T12:16:21+0100** \nThe action is sent with the first [maintenance call](https://docs.adyen.com/point-of-sale/automating-terminal-management/terminal-actions-api#when-actions-take-effect) after the specified date and time in the time zone of the terminal. \nAn empty value causes the action to be sent as soon as possible: at the next maintenance call.',
    })
    .exactOptional(),
  storeId: z
    .string()
    .meta({
      description:
        'The unique ID of the [store](https://docs.adyen.com/api-explorer/#/ManagementService/latest/get/stores). If present, all terminals in the `terminalIds` list must be assigned to this store.',
    })
    .exactOptional(),
  terminalsWithErrors: z
    .record(z.string(), z.array(z.string()))
    .meta({
      description:
        'The validation errors that occurred in the list of terminals, and for each error the IDs of the terminals that the error applies to.',
    })
    .exactOptional(),
  totalErrors: z
    .int32()
    .meta({ description: 'The number of terminals for which scheduling the action failed.' })
    .exactOptional(),
  totalScheduled: z
    .int32()
    .meta({
      description:
        "The number of terminals for which the action was successfully scheduled. This doesn't mean the action has happened yet.",
    })
    .exactOptional(),
})

export type ScheduleTerminalActionsResponseSchema = z.infer<
  typeof ScheduleTerminalActionsResponseSchema
>

export const SepaDirectDebitUpdateInfoSchema = z.strictObject({
  transactionDescription: TransactionDescriptionInfoSchema.meta({
    description:
      'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  }).exactOptional(),
})

export type SepaDirectDebitUpdateInfoSchema = z.infer<typeof SepaDirectDebitUpdateInfoSchema>

export const SettingsSchema = z.strictObject({
  band: z
    .string()
    .meta({
      description:
        'The preferred Wi-Fi band, for use if the terminals support multiple bands. Possible values: All, 2.4GHz, 5GHz.',
    })
    .exactOptional(),
  roaming: z
    .boolean()
    .meta({ description: 'Indicates whether roaming is enabled on the terminals.' })
    .exactOptional(),
  timeout: z
    .int32()
    .meta({ description: 'The connection time-out in seconds. Minimum value: 0.' })
    .exactOptional(),
})

export type SettingsSchema = z.infer<typeof SettingsSchema>

export const ShippingLocationSchema = z.strictObject({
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
})

export type ShippingLocationSchema = z.infer<typeof ShippingLocationSchema>

export const ShippingLocationsResponseSchema = z.strictObject({
  data: z
    .array(ShippingLocationSchema)
    .meta({ description: 'Physical locations where orders can be shipped to.' })
    .exactOptional(),
})

export type ShippingLocationsResponseSchema = z.infer<typeof ShippingLocationsResponseSchema>

export const SignatureSchema = z.strictObject({
  askSignatureOnScreen: z
    .boolean()
    .meta({
      description:
        'If `skipSignature` is false, indicates whether the shopper should provide a signature on the display (**true**) or on the merchant receipt (**false**).',
    })
    .exactOptional(),
  deviceName: z
    .string()
    .meta({ description: 'Name that identifies the terminal.' })
    .exactOptional(),
  deviceSlogan: z
    .string()
    .max(50)
    .meta({ description: 'Slogan shown on the start screen of the device.' })
    .exactOptional(),
  skipSignature: z
    .boolean()
    .meta({
      description:
        'Skip asking for a signature. This is possible because all global card schemes (American Express, Diners, Discover, JCB, MasterCard, VISA, and UnionPay) regard a signature as optional.',
    })
    .exactOptional(),
})

export type SignatureSchema = z.infer<typeof SignatureSchema>

export const SplitDccSchema = z.strictObject({
  accountHolderPercentage: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type SplitDccSchema = z.infer<typeof SplitDccSchema>

export const SplitConfigurationLogicSchema = z.strictObject({
  acquiringFees: z
    .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'])
    .meta({
      description:
        'Deducts the acquiring fees (the aggregated amount of interchange and scheme fee) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
    })
    .exactOptional(),
  additionalCommission: AdditionalCommissionSchema.meta({
    description:
      "Defines whether to book an additional commission for payments to your user's balance account. The commission amount can be defined as a fixed amount (specified in minor units), a percentage (specified in basis points), or both.",
  }).exactOptional(),
  adyenCommission: z
    .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'])
    .meta({
      description:
        'Deducts the transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/guides/payments-training-guide/get-the-best-from-your-card-processing) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
    })
    .exactOptional(),
  adyenFees: z
    .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'])
    .meta({
      description:
        'Deducts the fees due to Adyen (markup or commission) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
    })
    .exactOptional(),
  adyenMarkup: z
    .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'])
    .meta({
      description:
        'Deducts the transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/what-is-interchange) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
    })
    .exactOptional(),
  chargeback: z
    .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount', 'deductAccordingToSplitRatio'])
    .meta({
      description:
        'Specifies how and from which balance account(s) to deduct the chargeback amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**.',
    })
    .exactOptional(),
  chargebackCostAllocation: z
    .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'])
    .meta({
      description:
        'Deducts the chargeback costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
    })
    .exactOptional(),
  commission: CommissionSchema.meta({
    description:
      "Defines your platform's commission for the processed payments as a fixed amount (specified in minor units), a percentage (specified in basis points), or both. The commission is booked to your platform's liable balance account.",
  }),
  dcc: SplitDccSchema.meta({
    description:
      'Defines the logic for booking the markup paid by the customer for Dynamic Currency Conversion (DCC).\n\n> This field is in pilot phase, and not yet available for all platforms.',
  }).exactOptional(),
  interchange: z
    .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'])
    .meta({
      description:
        'Deducts the interchange fee from specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
    })
    .exactOptional(),
  paymentFee: z
    .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'])
    .meta({
      description:
        "Deducts all transaction fees incurred by the payment from the specified balance account. The transaction fees include the acquiring fees (interchange and scheme fee), and the fees due to Adyen (markup or commission). You can book any and all these fees to different balance account by specifying other transaction fee parameters in your split configuration profile:\n\n- [`adyenCommission`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenCommission): The transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`adyenMarkup`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenMarkup): The transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`schemeFee`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-schemeFee): The fee paid to the card scheme for using their network.\n- [`interchange`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-interchange): The fee paid to the issuer for each payment transaction made with the card network.\n- [`adyenFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenFees): The aggregated amount of Adyen's commission and markup.\n- [`acquiringFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-acquiringFees): The aggregated amount of the interchange and scheme fees.\n\nIf you don't include at least one transaction fee type in the `splitLogic` object, Adyen updates the payment request with the `paymentFee` parameter, booking all transaction fees to your platform's liable balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.",
    })
    .exactOptional(),
  refund: z
    .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount', 'deductAccordingToSplitRatio'])
    .meta({
      description:
        'Specifies how and from which balance account(s) to deduct the refund amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**',
    })
    .exactOptional(),
  refundCostAllocation: z
    .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'])
    .meta({
      description:
        'Deducts the refund costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
    })
    .exactOptional(),
  remainder: z
    .enum(['addToLiableAccount', 'addToOneBalanceAccount'])
    .meta({
      description:
        'Books the amount left over after currency conversion to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
    })
    .exactOptional(),
  schemeFee: z
    .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'])
    .meta({
      description:
        'Deducts the scheme fee from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
    })
    .exactOptional(),
  splitLogicId: z
    .string()
    .meta({
      description:
        'Unique identifier of the collection of split instructions that are applied when the rule conditions are met.',
      readOnly: true,
    })
    .exactOptional(),
  surcharge: z
    .enum(['addToLiableAccount', 'addToOneBalanceAccount'])
    .meta({
      description:
        'Books the surcharge amount to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**',
    })
    .exactOptional(),
  tip: z
    .enum(['addToLiableAccount', 'addToOneBalanceAccount'])
    .meta({
      description:
        'Books the tips (gratuity) to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
    })
    .exactOptional(),
})

export type SplitConfigurationLogicSchema = z.infer<typeof SplitConfigurationLogicSchema>

export const SplitConfigurationRuleSchema = z.strictObject({
  cardRegion: z
    .enum(['international', 'intraEEA', 'intraRegional', 'interRegional', 'domestic', 'ANY'])
    .meta({
      description:
        'The card region condition that determines whether the [split logic](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic) applies to the transaction.\n\nPossible values:\n* **domestic**: The card issuer and the store where the transaction is processed are registered in the same country.\n* **international**: The card issuer and the store where the transaction is processed are registered in different countries or regions. Includes all **interRegional** and **intraRegional** transactions.\n* **interRegional**: The card issuer and the store where the transaction is processed are registered in different regions.\n* **intraRegional**: The card issuer and the store where the transaction is processed are registered in different countries, but in the same region.\n* **intraEEA**: The card issuer and the store where the transaction is processed are registered in different countries, but in the European Economic Area (EEA).\n* **ANY**: Applies to all transactions, regardless of the processing and issuing country/region.',
    })
    .exactOptional(),
  cardUsageType: z
    .enum(['commercial', 'consumer', 'ANY'])
    .meta({
      description:
        'The card usage type condition that determines whether the split logic applies to commercial cards, consumer cards, or all cards.\n\n* **ANY** (default): The split logic applies to all cards, regardless of its usage type.\n* **commercial**: The split logic applies to commercial cards only.\n* **consumer**: The split logic applies to consumer cards only.',
    })
    .exactOptional(),
  currency: z
    .string()
    .meta({
      description:
        'The currency condition that defines whether the split logic applies.\nIts value must be a three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217).',
    }),
  fundingSource: z
    .enum(['charged', 'credit', 'debit', 'deferred_debit', 'prepaid', 'ANY'])
    .meta({
      description:
        'The funding source of the payment method.\n\nPossible values:\n* **credit**\n* **debit**\n* **prepaid**\n* **deferred_debit**\n* **charged**\n* **ANY**',
    }),
  paymentMethod: z
    .string()
    .meta({
      description:
        'The payment method condition that defines whether the split logic applies.\n\nPossible values:\n* [Payment method variant](https://docs.adyen.com/development-resources/paymentmethodvariant): Apply the split logic for a specific payment method.\n* **ANY**: Apply the split logic for all available payment methods.',
    }),
  ruleId: z
    .string()
    .meta({ description: 'The unique identifier of the split configuration rule.', readOnly: true })
    .exactOptional(),
  shopperInteraction: z
    .enum(['Ecommerce', 'ContAuth', 'Moto', 'POS', 'ANY'])
    .meta({
      description:
        'The sales channel condition that defines whether the split logic applies.\n\nPossible values:\n* **Ecommerce**: Online transactions where the cardholder is present.\n* **ContAuth**: Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer).\n* **Moto**: Mail-order and telephone-order transactions where the customer is in contact with the merchant via email or telephone.\n* **POS**: Point-of-sale transactions where the customer is physically present to make a payment using a secure payment terminal.\n* **ANY**: All sales channels.',
    }),
  splitLogic: SplitConfigurationLogicSchema.meta({
    description: 'Contains the split logic that is applied if the rule conditions are met.',
  }),
})

export type SplitConfigurationRuleSchema = z.infer<typeof SplitConfigurationRuleSchema>

export const SplitConfigurationSchema = z.strictObject({
  description: z
    .string()
    .max(300)
    .meta({ description: 'Your description for the split configuration.' }),
  rules: z
    .array(SplitConfigurationRuleSchema)
    .meta({ description: 'Array of rules that define the split configuration behavior.' }),
  splitConfigurationId: z
    .string()
    .meta({ description: 'Unique identifier of the split configuration.', readOnly: true })
    .exactOptional(),
})

export type SplitConfigurationSchema = z.infer<typeof SplitConfigurationSchema>

export const SplitConfigurationListSchema = z.strictObject({
  data: z
    .array(SplitConfigurationSchema)
    .meta({
      description: 'List of split configurations applied to the stores under the merchant account.',
    })
    .exactOptional(),
})

export type SplitConfigurationListSchema = z.infer<typeof SplitConfigurationListSchema>

export const StandaloneSchema = z.strictObject({
  currencyCode: z
    .string()
    .length(3)
    .meta({
      description:
        'The default currency of the standalone payment terminal as an [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code.',
    })
    .exactOptional(),
  enableGratuities: z
    .boolean()
    .meta({
      description:
        'Indicates whether the tipping options specified in `gratuities` are enabled on the standalone terminal.',
    })
    .exactOptional(),
  enableStandalone: z.boolean().meta({ description: 'Enable standalone mode.' }).exactOptional(),
  merchantReference: z
    .string()
    .meta({
      description:
        'The merchant reference to be sent with every transaction when the terminal is in standalone mode. Used for reconciliation.\n\nThis property also accepts one or more variables as input, together with plain text. When this property reaches the terminal, the terminal replaces the variables with the values that apply to it. For the list of allowed variables, see [Configure the merchant reference](https://docs.adyen.com/point-of-sale/standalone/standalone-build/set-up-standalone#configure-merchant-reference).\n',
    })
    .exactOptional(),
})

export type StandaloneSchema = z.infer<typeof StandaloneSchema>

export const StarUpdateInfoSchema = z.strictObject({
  transactionDescription: TransactionDescriptionInfoSchema.meta({
    description:
      'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  }).exactOptional(),
})

export type StarUpdateInfoSchema = z.infer<typeof StarUpdateInfoSchema>

export const SupportedCardTypesSchema = z.strictObject({
  credit: z
    .boolean()
    .meta({ description: 'Set to **true** to accept credit cards.' })
    .exactOptional(),
  debit: z
    .boolean()
    .meta({ description: 'Set to **true** to accept debit cards.' })
    .exactOptional(),
  deferredDebit: z
    .boolean()
    .meta({ description: 'Set to **true** to accept cards that allow deferred debit.' })
    .exactOptional(),
  prepaid: z
    .boolean()
    .meta({ description: 'Set to **true** to accept prepaid cards.' })
    .exactOptional(),
  unknown: z
    .boolean()
    .meta({
      description:
        "Set to **true** to accept card types for which the terminal can't determine the funding source while offline.",
    })
    .exactOptional(),
})

export type SupportedCardTypesSchema = z.infer<typeof SupportedCardTypesSchema>

export const StoreAndForwardSchema = z.strictObject({
  maxAmount: z
    .array(MinorUnitsMonetaryValueSchema)
    .meta({
      description:
        'The maximum amount that the terminal accepts for a single store-and-forward payment.',
    })
    .exactOptional(),
  maxPayments: z
    .int32()
    .meta({
      description:
        'The maximum number of store-and-forward transactions per terminal that you can process while offline.',
    })
    .exactOptional(),
  supportedCardTypes: SupportedCardTypesSchema.meta({
    description:
      'The type of card for which the terminal accepts store-and-forward payments. You can specify multiple card types. ',
  }).exactOptional(),
})

export type StoreAndForwardSchema = z.infer<typeof StoreAndForwardSchema>

export const StoreCreationRequestSchema = z.strictObject({
  address: StoreLocationSchema.meta({ description: 'The address of the store.' }),
  businessLineIds: z
    .array(z.string())
    .meta({
      description:
        'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/legalentity/latest/post/businessLines#responses-200-id) that the store is associated with.\nIf not specified, the business line of the merchant account is used. Required when there are multiple business lines under the merchant account.',
    })
    .exactOptional(),
  description: z.string().meta({ description: 'Your description of the store.' }),
  externalReferenceId: z
    .string()
    .meta({
      description:
        'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
    })
    .exactOptional(),
  localizedInformation: LocalizedInformationSchema.meta({
    description: 'Localized information about the store.',
  }).exactOptional(),
  phoneNumber: z
    .string()
    .meta({
      description:
        'The phone number of the store in [E.164](https://en.wikipedia.org/wiki/E.164) format: a plus sign (`+`), the country code, and the phone number. For example, **+13123456789**.\n\nYou can include spaces, hyphens, or brackets, such as **+1 (312) 345-6789**. We reject phone numbers that do not start with `+` and the country code, such as **3123456789** or **0031201234567**.\n\nThe phone number can be from a different country than the store address.',
    }),
  reference: z
    .string()
    .meta({
      description:
        'Your reference to recognize the store by. Also known as the store code.\n Allowed characters: lowercase and uppercase letters without diacritics, numbers 0 through 9, hyphen (-), and underscore (_).\n\nIf you do not provide a reference in your POST request, it is populated with the Adyen-generated [id](https://docs.adyen.com/api-explorer/Management/latest/post/stores#responses-200-id).',
    })
    .exactOptional(),
  shopperStatement: z
    .string()
    .meta({
      description:
        "The store name to be shown on the shopper's bank or credit card statement and on the shopper receipt.\nMaximum length: 22 characters; can't be all numbers.",
    }),
  splitConfiguration: StoreSplitConfigurationSchema.meta({
    description:
      'Rules for Adyen for Platforms merchants to split the transaction amount and fees.',
  }).exactOptional(),
  subMerchantData: SubMerchantDataSchema.meta({
    description:
      'The sub-merchant data relevant for registered payment facilitators transacting on standalone terminals.',
  }).exactOptional(),
})

export type StoreCreationRequestSchema = z.infer<typeof StoreCreationRequestSchema>

export const StoreCreationWithMerchantCodeRequestSchema = z.strictObject({
  address: StoreLocationSchema.meta({ description: 'The address of the store.' }),
  businessLineIds: z
    .array(z.string())
    .meta({
      description:
        'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/legalentity/latest/post/businessLines#responses-200-id) that the store is associated with.\nIf not specified, the business line of the merchant account is used. Required when there are multiple business lines under the merchant account.',
    })
    .exactOptional(),
  description: z.string().meta({ description: 'Your description of the store.' }),
  externalReferenceId: z
    .string()
    .meta({
      description:
        'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
    })
    .exactOptional(),
  localizedInformation: LocalizedInformationSchema.meta({
    description: 'Localized information about the store.',
  }).exactOptional(),
  merchantId: z
    .string()
    .meta({
      description: 'The unique identifier of the merchant account that the store belongs to.',
    }),
  phoneNumber: z
    .string()
    .meta({
      description:
        'The phone number of the store in [E.164](https://en.wikipedia.org/wiki/E.164) format: a plus sign (`+`), the country code, and the phone number. For example, **+13123456789**.\n\nYou can include spaces, hyphens, or brackets, such as **+1 (312) 345-6789**. We reject phone numbers that do not start with `+` and the country code, such as **3123456789** or **0031201234567**.\n\nThe phone number can be from a different country than the store address.',
    }),
  reference: z
    .string()
    .meta({
      description:
        'Your reference to recognize the store by. Also known as the store code.\n Allowed characters: lowercase and uppercase letters without diacritics, numbers 0 through 9, hyphen (-), and underscore (_).\n\nIf you do not provide a reference in your POST request, it is populated with the Adyen-generated [id](https://docs.adyen.com/api-explorer/Management/latest/post/stores#responses-200-id).',
    })
    .exactOptional(),
  shopperStatement: z
    .string()
    .meta({
      description:
        "The store name to be shown on the shopper's bank or credit card statement and on the shopper receipt.\nMaximum length: 22 characters; can't be all numbers.",
    }),
  splitConfiguration: StoreSplitConfigurationSchema.meta({
    description:
      'Rules for Adyen for Platforms merchants to split the transaction amount and fees.',
  }).exactOptional(),
  subMerchantData: SubMerchantDataSchema.meta({
    description:
      'The sub-merchant data relevant for registered payment facilitators transacting on standalone terminals.',
  }).exactOptional(),
})

export type StoreCreationWithMerchantCodeRequestSchema = z.infer<
  typeof StoreCreationWithMerchantCodeRequestSchema
>

export const SurchargeSchema = z.strictObject({
  askConfirmation: z
    .boolean()
    .meta({
      description: 'Show the surcharge details on the terminal, so the shopper can confirm.',
    })
    .exactOptional(),
  configurations: z
    .array(ConfigurationSchema)
    .meta({
      description:
        'Surcharge fees or percentages for specific cards, funding sources (credit or debit), and currencies.',
    })
    .exactOptional(),
  disclosureOnPresentCard: z
    .boolean()
    .meta({
      description:
        'Show the maximum surcharge rate to the shopper on the present card screen before they tap.',
      deprecated: true,
    })
    .exactOptional(),
  excludeGratuityFromSurcharge: z
    .boolean()
    .meta({ description: 'Exclude the tip amount from the surcharge calculation.' })
    .exactOptional(),
})

export type SurchargeSchema = z.infer<typeof SurchargeSchema>

export const TapToPaySchema = z.strictObject({
  merchantDisplayName: z
    .string()
    .meta({ description: 'The text shown on the screen during the Tap to Pay transaction.' })
    .exactOptional(),
})

export type TapToPaySchema = z.infer<typeof TapToPaySchema>

export const TerminalInstructionsSchema = z.strictObject({
  adyenAppRestart: z
    .boolean()
    .meta({
      description:
        'Indicates whether the Adyen app on the payment terminal restarts automatically when the configuration is updated.',
    })
    .exactOptional(),
})

export type TerminalInstructionsSchema = z.infer<typeof TerminalInstructionsSchema>

export const TerminalModelsResponseSchema = z.strictObject({
  data: z
    .array(IdNameSchema)
    .meta({ description: 'The terminal models that the API credential has access to.' })
    .exactOptional(),
})

export type TerminalModelsResponseSchema = z.infer<typeof TerminalModelsResponseSchema>

export const TerminalOrderSchema = z.strictObject({
  billingEntity: BillingEntitySchema.meta({
    description: 'The details of the entity that the order is billed to.',
  }).exactOptional(),
  customerOrderReference: z
    .string()
    .meta({
      description:
        'The merchant-defined purchase order number. This will be printed on the packing list.',
    })
    .exactOptional(),
  id: z.string().meta({ description: 'The unique identifier of the order.' }).exactOptional(),
  items: z
    .array(OrderItemSchema)
    .meta({ description: 'The products included in the order.' })
    .exactOptional(),
  orderDate: z
    .string()
    .meta({
      description:
        'The date and time that the order was placed, in UTC ISO 8601 format. For example, "2011-12-03T10:15:30Z".',
    })
    .exactOptional(),
  shippingLocation: ShippingLocationSchema.meta({
    description: 'The details of the location where the order is shipped to.',
  }).exactOptional(),
  status: z.string().meta({ description: 'The processing status of the order.' }).exactOptional(),
  trackingUrl: z
    .string()
    .meta({
      description: 'The URL, provided by the carrier company, where the shipment can be tracked.',
    })
    .exactOptional(),
})

export type TerminalOrderSchema = z.infer<typeof TerminalOrderSchema>

export const TerminalOrderRequestSchema = z.strictObject({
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
    .meta({ description: 'The identification of the shipping location to use for the order.' })
    .exactOptional(),
  taxId: z.string().meta({ description: 'The tax number of the billing entity.' }).exactOptional(),
})

export type TerminalOrderRequestSchema = z.infer<typeof TerminalOrderRequestSchema>

export const TerminalOrdersResponseSchema = z.strictObject({
  data: z
    .array(TerminalOrderSchema)
    .meta({ description: 'List of orders for payment terminal packages and parts.' })
    .exactOptional(),
})

export type TerminalOrdersResponseSchema = z.infer<typeof TerminalOrdersResponseSchema>

export const TerminalProductPriceSchema = z.strictObject({
  currency: z
    .string()
    .meta({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
    })
    .exactOptional(),
  value: z.number().meta({ description: 'The price of the item.' }).exactOptional(),
})

export type TerminalProductPriceSchema = z.infer<typeof TerminalProductPriceSchema>

export const TerminalProductSchema = z.strictObject({
  description: z
    .string()
    .meta({ description: 'Information about items included and integration options.' })
    .exactOptional(),
  id: z.string().meta({ description: 'The unique identifier of the product.' }).exactOptional(),
  itemsIncluded: z
    .array(z.string())
    .meta({ description: 'A list of parts included in the terminal package.' })
    .exactOptional(),
  name: z.string().meta({ description: 'The descriptive name of the product.' }).exactOptional(),
  price: TerminalProductPriceSchema.meta({
    description: 'The price of the product.',
  }).exactOptional(),
})

export type TerminalProductSchema = z.infer<typeof TerminalProductSchema>

export const TerminalProductsResponseSchema = z.strictObject({
  data: z
    .array(TerminalProductSchema)
    .meta({ description: 'Terminal products that can be ordered.' })
    .exactOptional(),
})

export type TerminalProductsResponseSchema = z.infer<typeof TerminalProductsResponseSchema>

export const TerminalReassignmentRequestSchema = z.strictObject({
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
})

export type TerminalReassignmentRequestSchema = z.infer<typeof TerminalReassignmentRequestSchema>

export const TimeoutsSchema = z.strictObject({
  fromActiveToSleep: z
    .int32()
    .meta({
      description:
        'Indicates the number of seconds of inactivity after which the terminal display goes into sleep mode.',
    })
    .exactOptional(),
})

export type TimeoutsSchema = z.infer<typeof TimeoutsSchema>

export const WifiProfilesSchema = z.strictObject({
  profiles: z
    .array(ProfileSchema)
    .meta({ description: 'List of remote Wi-Fi profiles.' })
    .exactOptional(),
  settings: SettingsSchema.meta({ description: 'General Wi-Fi settings.' }).exactOptional(),
})

export type WifiProfilesSchema = z.infer<typeof WifiProfilesSchema>

export const TerminalSettingsSchema = z.strictObject({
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
  refunds: RefundsSchema.nullable().meta({ description: 'Settings for refunds.' }).exactOptional(),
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
    .meta({ description: 'Remote Wi-Fi profiles for WPA and WPA2 PSK and EAP Wi-Fi networks.' })
    .exactOptional(),
})

export type TerminalSettingsSchema = z.infer<typeof TerminalSettingsSchema>

export const TestCompanyWebhookRequestSchema = z.strictObject({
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
})

export type TestCompanyWebhookRequestSchema = z.infer<typeof TestCompanyWebhookRequestSchema>

export const TestOutputSchema = z.strictObject({
  merchantId: z
    .string()
    .meta({
      description: 'Unique identifier of the merchant account that the notification is about.',
    })
    .exactOptional(),
  output: z
    .string()
    .meta({
      description:
        'A short, human-readable explanation of the test result.\n\nYour server must respond with **HTTP 2xx* for the test webhook to be successful (`data.status`: **success**). Find out more about [accepting notifications](https://docs.adyen.com/development-resources/webhooks/#accept-webhooks)\n\nYou can use the value of this field together with the [`responseCode`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/merchants/{merchantId}/webhooks/{id}/test__resParam_data-responseCode) value to troubleshoot unsuccessful test webhooks.',
    })
    .exactOptional(),
  requestSent: z
    .string()
    .meta({
      description:
        'The [body of the notification webhook](https://docs.adyen.com/development-resources/webhooks/understand-notifications#notification-structure) that was sent to your server.',
    })
    .exactOptional(),
  responseCode: z
    .string()
    .meta({
      description:
        "The HTTP response code for your server's response to the test webhook.\n\nYou can use the value of this field together with the the [`output`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/merchants/{merchantId}/webhooks/{id}/test__resParam_data-output) field value to troubleshoot failed test webhooks.",
      examples: ['200'],
    })
    .exactOptional(),
  responseTime: z
    .string()
    .meta({
      description:
        'The time between sending the test webhook and receiving the response from your server. You can use it as an indication of how long your server takes to process a webhook notification. Measured in milliseconds, for example **304 ms**.',
    })
    .exactOptional(),
  status: z
    .string()
    .meta({
      description:
        'The status of the test request. Possible values are:\n* **success**, `data.responseCode`: **2xx**.\n* **failed**, in all other cases.\n\nYou can use the value of the [`output`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/merchants/{merchantId}/webhooks/{id}/test__resParam_data-output) field together with the [`responseCode`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/merchants/{merchantId}/webhooks/{id}/test__resParam_data-responseCode) value to troubleshoot failed test webhooks.',
    }),
})

export type TestOutputSchema = z.infer<typeof TestOutputSchema>

export const TestWebhookRequestSchema = z.strictObject({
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
})

export type TestWebhookRequestSchema = z.infer<typeof TestWebhookRequestSchema>

export const TestWebhookResponseSchema = z.strictObject({
  data: z
    .array(TestOutputSchema)
    .meta({
      description:
        'List with test results. Each test webhook we send has a list element with the result.',
    })
    .exactOptional(),
})

export type TestWebhookResponseSchema = z.infer<typeof TestWebhookResponseSchema>

export const UpdatableAddressSchema = z.strictObject({
  city: z.string().meta({ description: 'The name of the city.' }).exactOptional(),
  line1: z.string().meta({ description: 'The street address.' }).exactOptional(),
  line2: z.string().meta({ description: 'Second address line.' }).exactOptional(),
  line3: z.string().meta({ description: 'Third address line.' }).exactOptional(),
  postalCode: z.string().meta({ description: 'The postal code.' }).exactOptional(),
  stateOrProvince: z
    .string()
    .meta({
      description:
        'The state or province code as defined in [ISO 3166-2](https://www.iso.org/standard/72483.html). For example, **ON** for Ontario, Canada.\n\nRequired for the following countries:\n - Australia\n- Brazil\n- Canada\n- India\n- Mexico\n- New Zealand\n- United States',
    })
    .exactOptional(),
})

export type UpdatableAddressSchema = z.infer<typeof UpdatableAddressSchema>

export const UpdateCompanyApiCredentialRequestSchema = z.strictObject({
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
})

export type UpdateCompanyApiCredentialRequestSchema = z.infer<
  typeof UpdateCompanyApiCredentialRequestSchema
>

export const UpdateCompanyUserRequestSchema = z.strictObject({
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
      description: 'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
    })
    .exactOptional(),
  timeZoneCode: z
    .string()
    .meta({
      description:
        'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
    })
    .exactOptional(),
})

export type UpdateCompanyUserRequestSchema = z.infer<typeof UpdateCompanyUserRequestSchema>

export const UpdateCompanyWebhookRequestSchema = z.strictObject({
  acceptsExpiredCertificate: z
    .boolean()
    .meta({
      description: 'Indicates if expired SSL certificates are accepted. Default value: **false**.',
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
  password: z.string().meta({ description: 'Password to access the webhook URL.' }).exactOptional(),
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
})

export type UpdateCompanyWebhookRequestSchema = z.infer<typeof UpdateCompanyWebhookRequestSchema>

export const UpdateMerchantApiCredentialRequestSchema = z.strictObject({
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
})

export type UpdateMerchantApiCredentialRequestSchema = z.infer<
  typeof UpdateMerchantApiCredentialRequestSchema
>

export const UpdateMerchantUserRequestSchema = z.strictObject({
  accountGroups: z
    .array(z.string())
    .meta({
      description:
        'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
    })
    .exactOptional(),
  active: z
    .boolean()
    .meta({
      description: 'Sets the status of the user to active (**true**) or inactive (**false**).',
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
      description: 'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
    })
    .exactOptional(),
  timeZoneCode: z
    .string()
    .meta({
      description:
        'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
    })
    .exactOptional(),
})

export type UpdateMerchantUserRequestSchema = z.infer<typeof UpdateMerchantUserRequestSchema>

export const UpdateMerchantWebhookRequestSchema = z.strictObject({
  acceptsExpiredCertificate: z
    .boolean()
    .meta({
      description: 'Indicates if expired SSL certificates are accepted. Default value: **false**.',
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
  networkType: z
    .enum(['local', 'public'])
    .meta({
      description:
        'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
    })
    .exactOptional(),
  password: z.string().meta({ description: 'Password to access the webhook URL.' }).exactOptional(),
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
})

export type UpdateMerchantWebhookRequestSchema = z.infer<typeof UpdateMerchantWebhookRequestSchema>

export const UpdatePaymentMethodInfoSchema = z.strictObject({
  accel: AccelUpdateInfoSchema.meta({
    description: 'Details to provide if `type` is **accel**.',
  }).exactOptional(),
  affirm: AffirmUpdateInfoSchema.meta({
    description: 'Details to provide if `type` is **affirm**.',
  }).exactOptional(),
  bcmc: BcmcUpdateInfoSchema.meta({
    description: 'Details to provide if `type` is **bcmc** (Bancontact).',
  }).exactOptional(),
  boncard: BoncardUpdateInfoSchema.meta({
    description: 'Details to provide if `type` is **boncard**.',
  }).exactOptional(),
  carnet: GenericPmWithTdiUpdateInfoSchema.meta({
    description: 'Details to provide if `type` is **carnet**.',
  }).exactOptional(),
  cartesBancaires: CartesBancairesUpdateInfoSchema.meta({
    description: 'Details to provide if `type` is **cartebancaire**.',
  }).exactOptional(),
  cashapp: CashAppUpdateInfoSchema.meta({
    description: 'Details to provide if `type` is **cashapp**.',
  }).exactOptional(),
  countries: z
    .array(z.string())
    .meta({
      description:
        'The list of countries where a payment method is available. By default, all countries supported by the payment method.',
    })
    .exactOptional(),
  cup: GenericPmWithTdiUpdateInfoSchema.meta({
    description: 'Details to provide if `type` is **cup** (China Union Pay).',
  }).exactOptional(),
  currencies: z
    .array(z.string())
    .meta({
      description:
        'The list of currencies that a payment method supports. By default, all currencies supported by the payment method.',
    })
    .exactOptional(),
  customRoutingFlags: z
    .array(z.string())
    .meta({ description: 'Custom routing flags for acquirer routing.' })
    .exactOptional(),
  diners: GenericPmWithTdiUpdateInfoSchema.meta({
    description:
      'Details to provide if `type` is **diners**.\nFor merchants operating in Japan, Diners payments are processed through the JCB network. This means that you must include [JCB-specific fields](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-jcb) in this object.',
  }).exactOptional(),
  discover: GenericPmWithTdiUpdateInfoSchema.meta({
    description:
      'Details to provide if `type` is **discover**.\nFor merchants operating in Japan, request [Diners](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-diners) payment method instead. Discover is automatically requested, together with Diners.',
  }).exactOptional(),
  ebt: EbtUpdateInfoSchema.meta({
    description: 'Details to provide if `type` is **ebt**.',
  }).exactOptional(),
  eft_directdebit_CA: GenericPmWithTdiUpdateInfoSchema.meta({
    description: 'Details to provide if `type` is **eft_directdebit_CA** (EFT PAD).',
  }).exactOptional(),
  eftpos_australia: GenericPmWithTdiUpdateInfoSchema.meta({
    description: 'Details to provide if `type` is **eftpos_australia**.',
  }).exactOptional(),
  enabled: z
    .boolean()
    .meta({
      description:
        'Indicates whether the payment method is enabled (**true**) or disabled (**false**).',
    })
    .exactOptional(),
  girocard: GenericPmWithTdiUpdateInfoSchema.meta({
    description: 'Details to provide if `type` is **girocard**.',
  }).exactOptional(),
  ideal: GenericPmWithTdiUpdateInfoSchema.meta({
    description: 'Details to provide if `type` is **ideal**.',
  }).exactOptional(),
  interac_card: GenericPmWithTdiUpdateInfoSchema.meta({
    description: 'Details to provide if `type` is **interac_card**.',
  }).exactOptional(),
  jcb: GenericPmWithTdiUpdateInfoSchema.meta({
    description:
      'Details to provide if `type` is **jcb**.\nFor merchants operating in Japan, `midNumber`, `reuseMidNumber`, and `serviceLevel` fields are required.\nFor merchants operating outside of Japan, these fields are not required.',
  }).exactOptional(),
  maestro: GenericPmWithTdiUpdateInfoSchema.meta({
    description:
      'Details to provide if `type` is **maestro**.\nIn the US, `maestro` is not supported; use `maestro_usa` instead. ',
  }).exactOptional(),
  maestro_usa: GenericPmWithTdiUpdateInfoSchema.meta({
    description:
      'Details to provide if `type` is **maestro_usa**.\nOnly for Maestro USA, otherwise use `maestro`.',
  }).exactOptional(),
  mc: GenericPmWithTdiUpdateInfoSchema.meta({
    description: 'Details to provide if `type` is **mc**.',
  }).exactOptional(),
  nyce: NyceUpdateInfoSchema.meta({
    description: 'Details to provide if `type` is **nyce**.',
  }).exactOptional(),
  paybybank_plaid: PayByBankPlaidUpdateInfoSchema.meta({
    description: 'Details to provide if `type` is **paybybank_plaid**.',
  }).exactOptional(),
  paybybank_plaid_ca: PayByBankPlaidUpdateInfoSchema.meta({
    description: 'Details to provide if `type` is **paybybank_plaid_ca**.',
  }).exactOptional(),
  pulse: PulseUpdateInfoSchema.meta({
    description: 'Details to provide if `type` is **pulse**.',
  }).exactOptional(),
  sepadirectdebit: SepaDirectDebitUpdateInfoSchema.meta({
    description: 'Details to provide if `type` is **sepadirectdebit**.',
  }).exactOptional(),
  star: StarUpdateInfoSchema.meta({
    description: 'Details to provide if `type` is **star**.',
  }).exactOptional(),
  storeId: z.string().meta({ description: 'The store for this payment method' }).exactOptional(),
  storeIds: z
    .array(z.string())
    .meta({ description: 'The list of stores for this payment method', deprecated: true })
    .exactOptional(),
  visa: GenericPmWithTdiUpdateInfoSchema.meta({
    description: 'Details to provide if `type` is **visa**.',
  }).exactOptional(),
})

export type UpdatePaymentMethodInfoSchema = z.infer<typeof UpdatePaymentMethodInfoSchema>

export const UpdatePayoutSettingsRequestSchema = z.strictObject({
  enabled: z
    .boolean()
    .meta({
      description:
        'Indicates if payouts to this bank account are enabled. Default: **true**.\n\nTo receive payouts into this bank account, both `enabled` and `allowed` must be **true**.',
    })
    .exactOptional(),
})

export type UpdatePayoutSettingsRequestSchema = z.infer<typeof UpdatePayoutSettingsRequestSchema>

export const UpdateSplitConfigurationLogicRequestSchema = z.strictObject({
  acquiringFees: z
    .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'])
    .meta({
      description:
        'Deducts the acquiring fees (the aggregated amount of interchange and scheme fee) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
    })
    .exactOptional(),
  additionalCommission: AdditionalCommissionSchema.meta({
    description:
      "Defines whether to book an additional commission for payments to your user's balance account. The commission amount can be defined as a fixed amount (specified in minor units), a percentage (specified in basis points), or both.",
  }).exactOptional(),
  adyenCommission: z
    .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'])
    .meta({
      description:
        'Deducts the transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/guides/payments-training-guide/get-the-best-from-your-card-processing) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
    })
    .exactOptional(),
  adyenFees: z
    .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'])
    .meta({
      description:
        'Deducts the fees due to Adyen (markup or commission) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
    })
    .exactOptional(),
  adyenMarkup: z
    .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'])
    .meta({
      description:
        'Deducts the transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/what-is-interchange) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
    })
    .exactOptional(),
  chargeback: z
    .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount', 'deductAccordingToSplitRatio'])
    .meta({
      description:
        'Specifies how and from which balance account(s) to deduct the chargeback amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**.',
    })
    .exactOptional(),
  chargebackCostAllocation: z
    .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'])
    .meta({
      description:
        'Deducts the chargeback costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
    })
    .exactOptional(),
  commission: CommissionSchema.meta({
    description:
      "Defines your platform's commission for the processed payments as a fixed amount (specified in minor units), a percentage (specified in basis points), or both. The commission is booked to your platform's liable balance account.",
  }),
  dcc: SplitDccSchema.meta({
    description:
      'Defines the logic for booking the markup paid by the customer for Dynamic Currency Conversion (DCC).\n\n> This field is in pilot phase, and not yet available for all platforms.',
  }).exactOptional(),
  interchange: z
    .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'])
    .meta({
      description:
        'Deducts the interchange fee from specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
    })
    .exactOptional(),
  paymentFee: z
    .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'])
    .meta({
      description:
        "Deducts all transaction fees incurred by the payment from the specified balance account. The transaction fees include the acquiring fees (interchange and scheme fee), and the fees due to Adyen (markup or commission). You can book any and all these fees to different balance account by specifying other transaction fee parameters in your split configuration profile:\n\n- [`adyenCommission`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenCommission): The transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`adyenMarkup`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenMarkup): The transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`schemeFee`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-schemeFee): The fee paid to the card scheme for using their network.\n- [`interchange`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-interchange): The fee paid to the issuer for each payment transaction made with the card network.\n- [`adyenFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenFees): The aggregated amount of Adyen's commission and markup.\n- [`acquiringFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-acquiringFees): The aggregated amount of the interchange and scheme fees.\n\nIf you don't include at least one transaction fee type in the `splitLogic` object, Adyen updates the payment request with the `paymentFee` parameter, booking all transaction fees to your platform's liable balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.",
    })
    .exactOptional(),
  refund: z
    .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount', 'deductAccordingToSplitRatio'])
    .meta({
      description:
        'Specifies how and from which balance account(s) to deduct the refund amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**',
    })
    .exactOptional(),
  refundCostAllocation: z
    .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'])
    .meta({
      description:
        'Deducts the refund costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
    })
    .exactOptional(),
  remainder: z
    .enum(['addToLiableAccount', 'addToOneBalanceAccount'])
    .meta({
      description:
        'Books the amount left over after currency conversion to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
    })
    .exactOptional(),
  schemeFee: z
    .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'])
    .meta({
      description:
        'Deducts the scheme fee from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
    })
    .exactOptional(),
  splitLogicId: z
    .string()
    .meta({
      description:
        'Unique identifier of the collection of split instructions that are applied when the rule conditions are met.',
      readOnly: true,
    })
    .exactOptional(),
  surcharge: z
    .enum(['addToLiableAccount', 'addToOneBalanceAccount'])
    .meta({
      description:
        'Books the surcharge amount to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**',
    })
    .exactOptional(),
  tip: z
    .enum(['addToLiableAccount', 'addToOneBalanceAccount'])
    .meta({
      description:
        'Books the tips (gratuity) to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
    })
    .exactOptional(),
})

export type UpdateSplitConfigurationLogicRequestSchema = z.infer<
  typeof UpdateSplitConfigurationLogicRequestSchema
>

export const UpdateSplitConfigurationRequestSchema = z.strictObject({
  description: z
    .string()
    .max(300)
    .meta({ description: 'Your description for the split configuration.' }),
})

export type UpdateSplitConfigurationRequestSchema = z.infer<
  typeof UpdateSplitConfigurationRequestSchema
>

export const UpdateSplitConfigurationRuleRequestSchema = z.strictObject({
  cardUsageType: z
    .enum(['commercial', 'consumer', 'ANY'])
    .meta({
      description:
        'The card usage type condition that determines whether the split logic applies to commercial cards, consumer cards, or all cards.\n\n* **ANY** (default): The split logic applies to all cards, regardless of its usage type.\n* **commercial**: The split logic applies to commercial cards only.\n* **consumer**: The split logic applies to consumer cards only.',
    })
    .exactOptional(),
  currency: z
    .string()
    .meta({
      description:
        'The currency condition that defines whether the split logic applies.\nIts value must be a three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217).',
    }),
  fundingSource: z
    .string()
    .meta({
      description:
        'The funding source of the payment method.\n\nPossible values:\n* **credit**\n* **debit**\n* **prepaid**\n* **deferred_debit**\n* **charged**\n* **ANY**',
    }),
  paymentMethod: z
    .string()
    .meta({
      description:
        'The payment method condition that defines whether the split logic applies.\n\nPossible values:\n* [Payment method variant](https://docs.adyen.com/development-resources/paymentmethodvariant): Apply the split logic for a specific payment method.\n* **ANY**: Apply the split logic for all available payment methods.',
    }),
  shopperInteraction: z
    .string()
    .meta({
      description:
        'The sales channel condition that defines whether the split logic applies.\n\nPossible values:\n* **Ecommerce**: Online transactions where the cardholder is present.\n* **ContAuth**: Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer).\n* **Moto**: Mail-order and telephone-order transactions where the customer is in contact with the merchant via email or telephone.\n* **POS**: Point-of-sale transactions where the customer is physically present to make a payment using a secure payment terminal.\n* **ANY**: All sales channels.',
    }),
})

export type UpdateSplitConfigurationRuleRequestSchema = z.infer<
  typeof UpdateSplitConfigurationRuleRequestSchema
>

export const UpdateStoreRequestSchema = z.strictObject({
  address: UpdatableAddressSchema.meta({
    description: 'The address of the store. It is not possible to update the country of the store.',
  }).exactOptional(),
  businessLineIds: z
    .array(z.string())
    .meta({
      description:
        'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businessLines__resParam_id) that the store is associated with.',
    })
    .exactOptional(),
  description: z.string().meta({ description: 'The description of the store.' }).exactOptional(),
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
})

export type UpdateStoreRequestSchema = z.infer<typeof UpdateStoreRequestSchema>

export const UploadAndroidAppResponseSchema = z.strictObject({
  id: z
    .string()
    .meta({ description: 'The unique identifier of the uploaded Android app.' })
    .exactOptional(),
})

export type UploadAndroidAppResponseSchema = z.infer<typeof UploadAndroidAppResponseSchema>

export const UploadAndroidCertificateResponseSchema = z.strictObject({
  id: z
    .string()
    .meta({ description: 'The unique identifier of the uploaded Android certificate.' })
    .exactOptional(),
})

export type UploadAndroidCertificateResponseSchema = z.infer<
  typeof UploadAndroidCertificateResponseSchema
>

export const AssetUploadRequestSchema = z
  .object({
    file: z
      .file()
      .meta({
        description:
          'The asset file. The part must declare a specific supported Content-Type; which Content-Type is accepted depends on the asset `type` and terminal `model` (see the endpoint description for the full mapping). The file extension is derived from it. A request with a generic or missing Content-Type such as application/octet-stream is rejected with response code **422**. The maximum asset size depends on the terminal model: up to 100 MB for SFO1 and M450, or 10 MB for all other models.',
      }),
  })
  .meta({ description: 'Multipart form data for uploading a single terminal theme asset.' })

export type AssetUploadRequestSchema = z.infer<typeof AssetUploadRequestSchema>

export const CampaignStatusTransitionSchema = z.enum(['activate', 'end'])

export type CampaignStatusTransitionSchema = z.infer<typeof CampaignStatusTransitionSchema>

export const ClientCertificateWithChainSchema = z.object({
  caChain: z
    .array(z.string())
    .meta({
      description:
        'Certificate chain with intermediates and Management Certificate Authority Root which excludes the signed client certificate leaf',
    }),
  id: z.string().min(1).meta({ description: 'The unique identifier of the client certificate' }),
  leaf: z
    .string()
    .meta({ description: 'Signed client certificate as a Base64-encoded DER string' }),
  serialNumber: z.string().min(1).meta({ description: 'Serial number of client certificate' }),
  subjectDN: z
    .string()
    .min(1)
    .meta({
      description:
        'Subject DN (Distinguished Name) of client certificate. Server-generated from `companyId` and `apiCredential`; see the enroll operation for details.',
    }),
})

export type ClientCertificateWithChainSchema = z.infer<typeof ClientCertificateWithChainSchema>

export const CertificateSearchResponseSchema = z.object({
  data: z.array(ClientCertificateWithChainSchema),
})

export type CertificateSearchResponseSchema = z.infer<typeof CertificateSearchResponseSchema>

export const ClientCertificateRequestSchema = z.object({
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
})

export type ClientCertificateRequestSchema = z.infer<typeof ClientCertificateRequestSchema>

export const ThemeModeSchema = z
  .enum(['dark', 'light'])
  .meta({ description: 'The terminal display mode. Possible values: **dark**, **light**.' })

export type ThemeModeSchema = z.infer<typeof ThemeModeSchema>

export const CreateThemeRequestSchema = z
  .object({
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
  })
  .meta({ description: 'The request body for creating a new terminal theme.' })

export type CreateThemeRequestSchema = z.infer<typeof CreateThemeRequestSchema>

export const CreateThemeResponseSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier of the theme. This value is generated by Adyen.',
      }),
    mode: ThemeModeSchema.meta({
      description: 'The terminal display mode. Possible values: **dark**, **light**.',
    }),
    name: z.string().meta({ description: 'The name of the theme.' }),
  })
  .meta({ description: 'The response containing the created terminal theme details.' })

export type CreateThemeResponseSchema = z.infer<typeof CreateThemeResponseSchema>

export const DefaultErrorResponseEntitySchema = z
  .object({
    detail: z
      .string()
      .meta({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
      })
      .exactOptional(),
    errorCode: z.string().meta({ description: 'Unique business error code.' }).exactOptional(),
    instance: z
      .string()
      .meta({
        description: 'A URI that identifies the specific occurrence of the problem if applicable.',
      })
      .exactOptional(),
    invalidFields: z
      .array(InvalidFieldSchema)
      .meta({ description: 'Array of fields with validation errors when applicable.' })
      .exactOptional(),
    requestId: z
      .string()
      .meta({ description: 'The unique reference for the request.' })
      .exactOptional(),
    status: z.int32().meta({ description: 'The HTTP status code.' }).exactOptional(),
    title: z
      .string()
      .meta({ description: 'A short, human-readable summary of the problem type.' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Standardized error response following RFC-7807 format',
    externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' },
  })

export type DefaultErrorResponseEntitySchema = z.infer<typeof DefaultErrorResponseEntitySchema>

export const DisplayTextFieldSchema = z.enum(['causeName', 'nonprofitName'])

export type DisplayTextFieldSchema = z.infer<typeof DisplayTextFieldSchema>

export const DonationAmountSchema = z.object({
  amounts: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .min(1)
    .max(3)
    .meta({
      description:
        'The donation amounts in minor units. The list must contain at least one amount and no more than three amounts.',
    }),
  currencyCode: z
    .string()
    .regex(/^[A-Z]{3}$/)
    .meta({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes).',
    }),
})

export type DonationAmountSchema = z.infer<typeof DonationAmountSchema>

export const DonationAmountUpdateSchema = z.object({
  amounts: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .min(1)
    .max(3)
    .meta({
      description:
        'The donation amounts in minor units. The list must contain at least one amount and no more than three amounts.',
    })
    .exactOptional(),
  currencyCode: z
    .string()
    .regex(/^[A-Z]{3}$/)
    .meta({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes).',
    })
    .exactOptional(),
})

export type DonationAmountUpdateSchema = z.infer<typeof DonationAmountUpdateSchema>

export const DonationFlowSchema = z.enum(['oneStep', 'twoStep'])

export type DonationFlowSchema = z.infer<typeof DonationFlowSchema>

export const DonationTypeSchema = z.enum(['roundup', 'fixedAmounts', 'fixedAmountsRoundup'])

export type DonationTypeSchema = z.infer<typeof DonationTypeSchema>

export const InPersonDonationSettingsResponseSchema = z.object({
  amounts: z
    .array(DonationAmountSchema)
    .meta({
      description:
        'The currency and fixed amounts for donations. We automatically add calculated amounts in other currencies for participating stores that use a different currency than the default.',
    })
    .exactOptional(),
  defaultCurrency: z
    .string()
    .meta({
      description:
        'The currency that was used in the request to set fixed donation amounts. Format: three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes).',
    })
    .exactOptional(),
  displayTextField: DisplayTextFieldSchema.meta({
    description: 'The text shown on the payment terminal, asking the shopper for a donation.',
  }).exactOptional(),
  donationFlow: DonationFlowSchema.meta({
    description:
      'The interaction flow for in-person donations: complete payment for the purchase and the donation in one go, or separately.',
  }).exactOptional(),
  donationType: DonationTypeSchema.meta({
    description:
      'The type of donation to collect from the shopper. Possible values: \n\n- **roundup**: Round up the transaction amount.\n\n- **fixedAmounts**: Choose a fixed amount.\n\n- **fixedAmountsRoundup**: Round up, or choose a fixed amount.',
  }).exactOptional(),
  merchantAccounts: z
    .array(z.string())
    .meta({
      description:
        'The merchant accounts for this sales channel that are associated with the donation campaign.',
    })
    .exactOptional(),
  presentCardTimeoutMs: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The time, in milliseconds, that the terminal waits for the shopper to present their card.',
    })
    .exactOptional(),
  promptTimeoutMs: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The time, in milliseconds, that the terminal waits for the shopper to respond to the text asking for a donation.',
    })
    .exactOptional(),
  storeIds: z
    .array(z.string())
    .meta({
      description:
        'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
    })
    .exactOptional(),
})

export type InPersonDonationSettingsResponseSchema = z.infer<
  typeof InPersonDonationSettingsResponseSchema
>

export const DonationCampaignNonprofitCauseSchema = z.object({
  bannerUrl: z
    .string()
    .meta({
      description:
        'The URL to the banner showing the cause that the nonprofit organization supports.',
    })
    .exactOptional(),
  causeId: z
    .string()
    .meta({
      description:
        'The unique identifier of the nonprofit cause. This value is generated by Adyen.',
    })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'The description of the cause that the nonprofit supports.' })
    .exactOptional(),
  globalWebsiteUrl: z
    .string()
    .meta({ description: 'The URL to the website of the nonprofit organization.' })
    .exactOptional(),
  goals: z
    .array(z.string())
    .meta({
      description:
        'The United Nations Sustainable Development Goals (UN SDGs) supported by the nonprofit organization, specified in the format `unsdg_<number>`, where the number is the number of the UN SDG. For example, **unsdg_1**.',
    })
    .exactOptional(),
  logoUrl: z
    .string()
    .meta({ description: 'The URL to the logo of the nonprofit organization.' })
    .exactOptional(),
  nonprofitName: z
    .string()
    .meta({ description: 'The name of the nonprofit organization.' })
    .exactOptional(),
  termsAndConditionsUrl: z
    .string()
    .meta({ description: 'The URL to the terms and conditions of the nonprofit organization.' })
    .exactOptional(),
})

export type DonationCampaignNonprofitCauseSchema = z.infer<
  typeof DonationCampaignNonprofitCauseSchema
>

export const OnlineDonationSettingsResponseSchema = z.object({
  amounts: z
    .array(DonationAmountSchema)
    .meta({
      description:
        'The currency and fixed amounts for donations. We automatically add calculated amounts in other currencies for participating stores that use a different currency than the default.',
    })
    .exactOptional(),
  defaultCurrency: z
    .string()
    .meta({
      description:
        'The currency that was used in the request to set fixed donation amounts. Format: three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes).',
    })
    .exactOptional(),
  donationType: DonationTypeSchema.meta({
    description:
      'The type of donation to collect from the shopper. Possible values: \n\n- **roundup**: Round up the transaction amount.\n\n- **fixedAmounts**: Choose a fixed amount.\n\n- **fixedAmountsRoundup**: Round up, or choose a fixed amount.',
  }).exactOptional(),
  merchantAccounts: z
    .array(z.string())
    .meta({
      description:
        'The merchant accounts for this sales channel that are associated with the donation campaign.',
    })
    .exactOptional(),
  storeIds: z
    .array(z.string())
    .meta({
      description:
        'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
    })
    .exactOptional(),
})

export type OnlineDonationSettingsResponseSchema = z.infer<
  typeof OnlineDonationSettingsResponseSchema
>

export const DonationCampaignStatusSchema = z.enum(['active', 'inactive', 'ended'])

export type DonationCampaignStatusSchema = z.infer<typeof DonationCampaignStatusSchema>

export const DonationCampaignSchema = z.object({
  accountHolderIds: z
    .array(z.string())
    .meta({
      description:
        'The unique identifiers of the account holders associated with the donation campaign.',
    })
    .exactOptional(),
  activatedAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time when the campaign started, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. For example, 2026-06-18T10:28:59.820+00:00',
      readOnly: true,
    })
    .exactOptional(),
  endedAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time when the campaign stopped, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.  For example, 2026-06-18T10:28:59.820+00:00.',
      readOnly: true,
    })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description:
        'The unique identifier of the donation campaign. This value is generated by Adyen.',
      readOnly: true,
    }),
  inPerson: InPersonDonationSettingsResponseSchema.meta({
    description: 'The settings for in-person donations collected as part of the campaign.',
  }).exactOptional(),
  name: z.string().meta({ description: 'The name of the donation campaign.' }),
  nonprofitCause: DonationCampaignNonprofitCauseSchema.meta({
    description: 'The nonprofit cause that the campaign supports.',
  }),
  online: OnlineDonationSettingsResponseSchema.meta({
    description: 'The settings for online donations collected as part of the campaign.',
  }).exactOptional(),
  status: DonationCampaignStatusSchema.meta({
    description: 'The current status of the donation campaign.',
  }),
})

export type DonationCampaignSchema = z.infer<typeof DonationCampaignSchema>

export const InPersonDonationSettingsSchema = z.object({
  defaultAmount: DonationAmountSchema.meta({
    description: 'The default amount for donations.',
  }).exactOptional(),
  displayTextField: DisplayTextFieldSchema.meta({
    description:
      'The text shown on the payment terminal, either the name or the cause of the nonprofit organization.',
  }),
  donationFlow: DonationFlowSchema.meta({
    description:
      'The interaction flow for in-person donations. Possible values: \n\n- **oneStep**: The shopper presents their payment method for the payment and the donation in one go, after the donation. \n\n- **twoStep**: The shopper presents their payment method twice: after the payment and after the donation.',
  }),
  donationType: DonationTypeSchema.meta({
    description:
      'The type of donation to collect from the shopper. Possible values: \n\n- **roundup**: Round up the transaction amount.\n\n- **fixedAmounts**: Choose a fixed amount.\n\n- **fixedAmountsRoundup**: Round up, or choose a fixed amount.',
  }).exactOptional(),
  merchantAccounts: z
    .array(z.string())
    .meta({
      description:
        'The merchant accounts for this sales channel that are associated with the donation campaign.',
    })
    .exactOptional(),
  presentCardTimeoutMs: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Required if `donationFlow` is set to **twoStep**. The time, in milliseconds, that the terminal waits for the shopper to present their card. Defaults to **10000** (10 seconds). Range: 5000 to 15000.',
    })
    .exactOptional(),
  promptTimeoutMs: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The time, in milliseconds, that the terminal waits for the shopper to make a selection on the donation screen. Defaults to **10000** (10 seconds). Range: 5000 to 15000.',
    })
    .exactOptional(),
  storeIds: z
    .array(z.string())
    .meta({
      description:
        'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
    })
    .exactOptional(),
})

export type InPersonDonationSettingsSchema = z.infer<typeof InPersonDonationSettingsSchema>

export const OnlineDonationSettingsSchema = z.object({
  defaultAmount: DonationAmountSchema.meta({
    description: 'The default amount for donations.',
  }).exactOptional(),
  donationType: DonationTypeSchema.meta({
    description:
      'The type of donation to collect from the shopper. Possible values: \n\n- **roundup**: Round up the transaction amount.\n\n- **fixedAmounts**: Choose a fixed amount.\n\n- **fixedAmountsRoundup**: Round up, or choose a fixed amount.',
  }).exactOptional(),
  merchantAccounts: z
    .array(z.string())
    .meta({
      description:
        'The merchant accounts for this sales channel that are associated with the donation campaign.',
    })
    .exactOptional(),
  storeIds: z
    .array(z.string())
    .meta({
      description:
        'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
    })
    .exactOptional(),
})

export type OnlineDonationSettingsSchema = z.infer<typeof OnlineDonationSettingsSchema>

export const DonationCampaignRequestSchema = z.object({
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
})

export type DonationCampaignRequestSchema = z.infer<typeof DonationCampaignRequestSchema>

export const InPersonDonationSettingsUpdateSchema = z.object({
  defaultAmount: z
    .xor([DonationAmountUpdateSchema, z.null()])
    .meta({ description: 'The default amount for donations.' })
    .exactOptional(),
  displayTextField: DisplayTextFieldSchema.meta({
    description:
      'The text shown on the payment terminal, either the name or the cause of the nonprofit organization.',
  }).exactOptional(),
  donationFlow: DonationFlowSchema.meta({
    description:
      'The interaction flow for in-person donations. Possible values: \n\n- **oneStep**: The shopper presents their payment method for the payment and the donation in one go, after the donation. \n\n- **twoStep**: The shopper presents their payment method twice: after the payment and after the donation.',
  }).exactOptional(),
  donationType: z
    .xor([DonationTypeSchema, z.null()])
    .meta({
      description:
        'The type of donation to collect from the shopper. Possible values: \n\n- **roundup**: Round up the transaction amount.\n\n- **fixedAmounts**: Choose a fixed amount.\n\n- **fixedAmountsRoundup**: Round up, or choose a fixed amount.',
    })
    .exactOptional(),
  merchantAccounts: z
    .array(z.string())
    .nullable()
    .meta({
      description:
        'The merchant accounts for this sales channel that are associated with the donation campaign.',
    })
    .exactOptional(),
  presentCardTimeoutMs: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({
      description:
        'Required if `donationFlow` is set to **twoStep**. The time, in milliseconds, that the terminal waits for the shopper to present their card. Defaults to **10000** (10 seconds). Range: 5000 to 15000.',
    })
    .exactOptional(),
  promptTimeoutMs: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({
      description:
        'The time, in milliseconds, that the terminal waits for the shopper to make a selection on the donation screen. Defaults to **10000** (10 seconds). Range: 5000 to 15000.',
    })
    .exactOptional(),
  storeIds: z
    .array(z.string())
    .nullable()
    .meta({
      description:
        'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
    })
    .exactOptional(),
})

export type InPersonDonationSettingsUpdateSchema = z.infer<
  typeof InPersonDonationSettingsUpdateSchema
>

export const OnlineDonationSettingsUpdateSchema = z.object({
  defaultAmount: z
    .xor([DonationAmountUpdateSchema, z.null()])
    .meta({ description: 'The default amount for donations.' })
    .exactOptional(),
  donationType: z
    .xor([DonationTypeSchema, z.null()])
    .meta({
      description:
        'The type of donation to collect from the shopper. Possible values: \n\n- **roundup**: Round up the transaction amount.\n\n- **fixedAmounts**: Choose a fixed amount.\n\n- **fixedAmountsRoundup**: Round up, or choose a fixed amount.',
    })
    .exactOptional(),
  merchantAccounts: z
    .array(z.string())
    .nullable()
    .meta({
      description:
        'The merchant accounts for this sales channel that are associated with the donation campaign.',
    })
    .exactOptional(),
  storeIds: z
    .array(z.string())
    .nullable()
    .meta({
      description:
        'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
    })
    .exactOptional(),
})

export type OnlineDonationSettingsUpdateSchema = z.infer<typeof OnlineDonationSettingsUpdateSchema>

export const DonationCampaignUpdateSchema = z.object({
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
    .meta({ description: 'The settings for online donations collected as part of the campaign.' })
    .exactOptional(),
})

export type DonationCampaignUpdateSchema = z.infer<typeof DonationCampaignUpdateSchema>

export const ListDonationCampaignsResponseSchema = z.object({
  _links: PaginationLinksSchema.meta({ description: 'Pagination references.' }).exactOptional(),
  campaigns: z
    .array(DonationCampaignSchema)
    .meta({ description: 'The list of donation campaigns.' })
    .exactOptional(),
  itemsTotal: z.int32().meta({ description: 'Total number of items.' }),
  pagesTotal: z.int32().meta({ description: 'Total number of pages.' }),
})

export type ListDonationCampaignsResponseSchema = z.infer<
  typeof ListDonationCampaignsResponseSchema
>

export const ListNonprofitsRequestSchema = z.object({
  accountHolderIds: z
    .array(z.string())
    .min(1)
    .meta({
      description:
        'The unique identifiers of the account holders to be included in a donation campaign.',
    }),
})

export type ListNonprofitsRequestSchema = z.infer<typeof ListNonprofitsRequestSchema>

export const NonprofitCauseSchema = z.object({
  bannerUrl: z.string().meta({ description: 'The URL to the banner of the cause.' }),
  description: z.string().meta({ description: 'The description of the cause.' }),
  id: z
    .string()
    .meta({ description: 'The unique identifier of the cause. This value is generated by Adyen.' })
    .exactOptional(),
  locales: z
    .array(z.string())
    .meta({
      description:
        'The locales that the cause supports, in [IETF BCP 47](https://en.wikipedia.org/wiki/IETF_language_tag) format.',
    }),
  name: z.string().meta({ description: 'The name of the cause.' }),
})

export type NonprofitCauseSchema = z.infer<typeof NonprofitCauseSchema>

export const NonprofitSchema = z.object({
  causes: z
    .array(NonprofitCauseSchema)
    .min(1)
    .meta({ description: 'The causes that the nonprofit supports.' }),
  description: z.string().meta({ description: 'The description of the nonprofit.' }),
  goals: z.array(z.string()).min(1).meta({ description: 'The goals of the nonprofit.' }),
  id: z
    .string()
    .meta({
      description:
        'The unique identifier of the nonprofit organization. This value is generated by Adyen.',
    })
    .exactOptional(),
  locales: z
    .array(z.string())
    .min(1)
    .meta({
      description:
        'The locales that the nonprofit supports, in [IETF BCP 47](https://en.wikipedia.org/wiki/IETF_language_tag) format.',
    }),
  logoUrl: z.string().meta({ description: 'The URL to the logo of the nonprofit.' }),
  name: z.string().meta({ description: 'The name of the nonprofit.' }),
  regions: z
    .array(z.string())
    .min(1)
    .meta({
      description:
        'The regions where the nonprofit operates, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
    }),
  termsAndConditionsUrl: z
    .string()
    .meta({ description: 'The URL to the terms and conditions of the nonprofit.' }),
  website: z.string().meta({ description: 'The URL to the website of the nonprofit.' }),
})

export type NonprofitSchema = z.infer<typeof NonprofitSchema>

export const ListNonprofitsResponseSchema = z.object({
  _links: PaginationLinksSchema.meta({ description: 'Pagination references.' }).exactOptional(),
  itemsTotal: z.int32().meta({ description: 'Total number of items.' }),
  nonprofits: z
    .array(NonprofitSchema)
    .meta({ description: 'The supported nonprofit organizations.' })
    .exactOptional(),
  pagesTotal: z.int32().meta({ description: 'Total number of pages.' }),
})

export type ListNonprofitsResponseSchema = z.infer<typeof ListNonprofitsResponseSchema>

export const ThemeSummarySchema = z
  .object({
    id: z.string().meta({ description: 'The unique identifier of the theme.' }),
    mode: ThemeModeSchema.meta({
      description: 'The terminal display mode. Possible values: **dark**, **light**.',
    }),
    name: z.string().meta({ description: 'The name of the theme.' }),
  })
  .meta({ description: 'The summary for a terminal theme in a list response.' })

export type ThemeSummarySchema = z.infer<typeof ThemeSummarySchema>

export const ListThemesResponseSchema = z
  .object({
    data: z
      .array(ThemeSummarySchema)
      .meta({ description: 'The list of themes for the requested page.' }),
    hasNextPage: z
      .boolean()
      .meta({ description: 'Indicates whether there are more themes after the current page.' }),
  })
  .meta({
    description:
      'The response with the paginated list of terminal themes containing the metadata of the themes.',
  })

export type ListThemesResponseSchema = z.infer<typeof ListThemesResponseSchema>

export const ThemeAssetSchema = z
  .object({
    model: z
      .string()
      .meta({
        description:
          'The terminal model that the asset is for. Must be one of the supported terminal models.',
      }),
    type: z
      .string()
      .meta({
        description:
          'The screen type that the asset is for. Possible values: **logo**, **homeScreen**, **idleScreen**, **afterPaymentScreen**, **shopperEngagementScreen**.',
      }),
    url: z
      .string()
      .meta({
        description:
          'The CDN URL for this asset, including the token as a query parameter (?token=). This URL is valid for 24 hours.',
      }),
  })
  .meta({ description: 'A single asset within a terminal theme, with a CDN URL.' })

export type ThemeAssetSchema = z.infer<typeof ThemeAssetSchema>

export const ThemeUpdateRequestSchema = z
  .object({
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
  })
  .meta({ description: 'The request body for updating the metadata of a terminal theme.' })

export type ThemeUpdateRequestSchema = z.infer<typeof ThemeUpdateRequestSchema>

export const ThemeWithAssetDetailsSchema = z
  .object({
    assets: z
      .array(ThemeAssetSchema)
      .meta({
        description:
          'The list of assets that have been added to the theme, including the CDN URLs of the assets.',
      }),
    id: z.string().meta({ description: 'The unique identifier of the theme.' }),
    mode: ThemeModeSchema.meta({
      description: 'The terminal display mode. Possible values: **dark**, **light**.',
    }),
    name: z.string().meta({ description: 'The name of the theme.' }),
  })
  .meta({
    description: 'The response containing full terminal theme details including asset CDN URLs.',
  })

export type ThemeWithAssetDetailsSchema = z.infer<typeof ThemeWithAssetDetailsSchema>

export const UpdateThemeResponseSchema = z
  .object({
    id: z.string().meta({ description: 'The unique identifier of the theme.' }),
    mode: ThemeModeSchema.meta({
      description: 'The terminal display mode. Possible values: **dark**, **light**.',
    }),
    name: z.string().meta({ description: 'The name of the theme.' }),
  })
  .meta({ description: 'The response containing the updated terminal theme details.' })

export type UpdateThemeResponseSchema = z.infer<typeof UpdateThemeResponseSchema>

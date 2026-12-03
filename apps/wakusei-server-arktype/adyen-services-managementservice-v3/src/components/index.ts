import { type } from 'arktype'

export const TransactionDescriptionInfoSchema = type({
  'doingBusinessAsName?': type('string')
    .narrow((data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'))
    .describe(
      "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
    ),
  'type?': type("'append' | 'dynamic' | 'fixed'").describe(
    'The type of transaction description you want to use:\n- **fixed**: The transaction description set in this request is used for all payments with this payment method.\n- **append**: The transaction description set in this request is used as a base for all payments with this payment method. The [transaction description set in the request to process the payment](https://docs.adyen.com/api-explorer/Checkout/70/post/sessions#request-shopperStatement) is appended to this base description. Note that if the combined length exceeds 22 characters, banks may truncate the string.\n- **dynamic**: Only the [transaction description set in the request to process the payment](https://docs.adyen.com/api-explorer/Checkout/70/post/sessions#request-shopperStatement) is used for payments with this payment method.',
  ),
  '+': 'reject',
})

export type TransactionDescriptionInfoSchema = typeof TransactionDescriptionInfoSchema.infer

export const AccelInfoSchema = type({
  'processingType?': type("'billpay' | 'ecom' | 'pos'").describe(
    'The type of transactions processed over this payment method. The recommended usage is to not specify a processing type. We then set up the payment method to process all transaction types. \n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
  ),
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type AccelInfoSchema = typeof AccelInfoSchema.infer

export const TransactionDescriptionResponseInfoSchema = type({
  'doingBusinessAsName?': type('string')
    .narrow((data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'))
    .describe(
      "The text to be shown on the shopper's bank statement.\n We recommend sending a maximum of 22 characters, otherwise banks might truncate the string.\n Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**.",
    ),
  'type?': type("'append' | 'dynamic' | 'fixed'").describe(
    'The type of transaction description you want to use:\n- **fixed**: The transaction description set in this request is used for all payments with this payment method.\n- **append**: The transaction description set in this request is used as a base for all payments with this payment method. The [transaction description set in the request to process the payment](https://docs.adyen.com/api-explorer/Checkout/70/post/sessions#request-shopperStatement) is appended to this base description. Note that if the combined length exceeds 22 characters, banks may truncate the string.\n- **dynamic**: Only the [transaction description set in the request to process the payment](https://docs.adyen.com/api-explorer/Checkout/70/post/sessions#request-shopperStatement) is used for payments with this payment method.',
  ),
  '+': 'reject',
})

export type TransactionDescriptionResponseInfoSchema =
  typeof TransactionDescriptionResponseInfoSchema.infer

export const AccelResponseInfoSchema = type({
  'networkProcessingMode?': type("'auth' | 'sale'").describe(
    'Indicates the processing flow for the payment method. Possible values:\n- **auth**: If you have not [configured automatic capture](https://docs.adyen.com/online-payments/capture#types-of-capture) for the transaction, you must manually capture the funds. \n- **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction, together with authorization.\n',
  ),
  'processingType?': type("'billpay' | 'ecom' | 'pos'").describe(
    'The type of transactions processed over this payment method.\n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
  ),
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type AccelResponseInfoSchema = typeof AccelResponseInfoSchema.infer

export const AccelUpdateInfoSchema = type({
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type AccelUpdateInfoSchema = typeof AccelUpdateInfoSchema.infer

export const AdditionalCommissionSchema = type({
  'balanceAccountId?': type('string').describe(
    'Unique identifier of the balance account to which the additional commission is booked.',
  ),
  'fixedAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A fixed commission fee, in minor units.'),
  'variablePercentage?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A variable commission fee, in basis points.'),
  '+': 'reject',
})

export type AdditionalCommissionSchema = typeof AdditionalCommissionSchema.infer

export const AdditionalSettingsSchema = type({
  'includeEventCodes?': type('string[]').describe(
    'Object containing list of event codes for which the notification will be sent. ',
  ),
  'properties?': type({ '[string]': 'boolean' }).describe(
    'Object containing boolean key-value pairs. The key can be any [standard webhook additional setting](https://docs.adyen.com/development-resources/webhooks/additional-settings), and the value indicates if the setting is enabled.\nFor example, `includeCaptureDelayHours`: **true** means the standard notifications you get will contain the number of hours remaining until the payment will be captured.',
  ),
  '+': 'reject',
})

export type AdditionalSettingsSchema = typeof AdditionalSettingsSchema.infer

export const AdditionalSettingsResponseSchema = type({
  'excludeEventCodes?': type('string[]').describe(
    'Object containing list of event codes for which the notification will not be sent. ',
  ),
  'includeEventCodes?': type('string[]').describe(
    'Object containing list of event codes for which the notification will be sent. ',
  ),
  'properties?': type({ '[string]': 'boolean' }).describe(
    'Object containing boolean key-value pairs. The key can be any [standard webhook additional setting](https://docs.adyen.com/development-resources/webhooks/additional-settings), and the value indicates if the setting is enabled.\nFor example, `includeCaptureDelayHours`: **true** means the standard notifications you get will contain the number of hours remaining until the payment will be captured.',
  ),
  '+': 'reject',
})

export type AdditionalSettingsResponseSchema = typeof AdditionalSettingsResponseSchema.infer

export const AddressSchema = type({
  'city?': type('string').describe('The name of the city.'),
  'companyName?': type('string').describe('The name of the company.'),
  'country?': type('string').describe(
    'The two-letter country code, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
  ),
  'postalCode?': type('string').describe('The postal code.'),
  'stateOrProvince?': type('string').describe(
    'The state or province as defined in [ISO 3166-2](https://www.iso.org/standard/72483.html). For example, **ON** for Ontario, Canada. \n\nApplicable for the following countries:\n- Australia\n- Brazil\n- Canada\n- India\n- Mexico\n- New Zealand\n- United States',
  ),
  'streetAddress?': type('string').describe(
    'The name of the street, and the house or building number.',
  ),
  'streetAddress2?': type('string').describe('Additional address details, if any.'),
  '+': 'reject',
})

export type AddressSchema = typeof AddressSchema.infer

export const AffirmInfoSchema = type({
  'pricePlan?': type('string').describe(
    'Selected Affirm financing package. Choose from **core**, **standard**, or **signature**. Defaults to **core** if no selection made.',
  ),
  supportEmail: type('string').describe('Merchant support email used to manage disputes.'),
  '+': 'reject',
})

export type AffirmInfoSchema = typeof AffirmInfoSchema.infer

export const AffirmResponseInfoSchema = type({
  'publicApiKey?': type('string').describe('Affirm public API key'),
  '+': 'reject',
})

export type AffirmResponseInfoSchema = typeof AffirmResponseInfoSchema.infer

export const AffirmUpdateInfoSchema = type({
  'pricePlan?': type('string').describe(
    'Selected Affirm financing package. Choose from **core**, **standard**, or **signature**. Defaults to **core** if no selection made.',
  ),
  '+': 'reject',
})

export type AffirmUpdateInfoSchema = typeof AffirmUpdateInfoSchema.infer

export const AfterpayTouchInfoSchema = type({
  'supportEmail?': type('string').describe('Support Email'),
  supportUrl: type('string').describe('Support Url'),
  '+': 'reject',
})

export type AfterpayTouchInfoSchema = typeof AfterpayTouchInfoSchema.infer

export const AfterpayTouchResponseInfoSchema = type({
  'supportEmail?': type('string').describe('Support Email'),
  'supportUrl?': type('string').describe('Support Url'),
  '+': 'reject',
})

export type AfterpayTouchResponseInfoSchema = typeof AfterpayTouchResponseInfoSchema.infer

export const AlipayPlusInfoSchema = type({
  'branchName?': type('string').describe('The name of the company branch. Required for TrueMoney.'),
  'merchantMobileAppName?': type('string').describe(
    'The name of your mobile app. Required for TrueMoney.',
  ),
  'productServiceDescription?': type('string').describe(
    'The description of the product or service. Required for TrueMoney.',
  ),
  'settlementCurrencyCode?': type('string').describe(
    'The currency used for settlement. Defaults to USD.',
  ),
  '+': 'reject',
})

export type AlipayPlusInfoSchema = typeof AlipayPlusInfoSchema.infer

export const AlipayPlusResponseInfoSchema = type({
  'settlementCurrencyCode?': type('string').describe('The currency used for settlement.'),
  '+': 'reject',
})

export type AlipayPlusResponseInfoSchema = typeof AlipayPlusResponseInfoSchema.infer

export const LinksElementSchema = type({ 'href?': 'string' })

export type LinksElementSchema = typeof LinksElementSchema.infer

export const LinksSchema = type({
  self: LinksElementSchema.describe('Link to the resource itself.'),
  '+': 'reject',
})

export type LinksSchema = typeof LinksSchema.infer

export const AllowedOriginSchema = type({
  '_links?': LinksSchema.describe('References to resources linked to the allowed origin.'),
  domain: type('string').describe('Domain of the allowed origin.'),
  'id?': type('string').describe('Unique identifier of the allowed origin.'),
  '+': 'reject',
})

export type AllowedOriginSchema = typeof AllowedOriginSchema.infer

export const AllowedOriginsResponseSchema = type({
  'data?': type(AllowedOriginSchema).array().describe('List of allowed origins.'),
  '+': 'reject',
})

export type AllowedOriginsResponseSchema = typeof AllowedOriginsResponseSchema.infer

export const AmexInfoSchema = type({
  'midNumber?': type('string')
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe(
      'Merchant ID (MID) number. Format: 10 numeric characters.\n You must provide this field when you request `gatewayContract` or `paymentDesignatorContract` service levels.',
    ),
  'reuseMidNumber?': type('boolean').describe(
    'Indicates whether the Amex Merchant ID is reused from a previously setup Amex payment method. \nThis is only applicable for `gatewayContract` and `paymentDesignatorContract` service levels. \nThe default value is **false**.',
  ),
  serviceLevel: type("'noContract' | 'gatewayContract' | 'paymentDesignatorContract'").describe(
    'Specifies the service level (settlement type) of this payment method. Possible values:\n* **noContract**: Adyen holds the contract with American Express.\n* **gatewayContract**: American Express receives the settlement and handles disputes, then pays out to you or your sub-merchant directly.\n* **paymentDesignatorContract**: Adyen receives the settlement, and handles disputes and payouts.',
  ),
  '+': 'reject',
})

export type AmexInfoSchema = typeof AmexInfoSchema.infer

export const AmexResponseInfoSchema = type({
  'midNumber?': type('string').describe('Merchant ID (MID) number.'),
  'reuseMidNumber?': type('boolean').describe(
    'Indicates whether the Amex Merchant ID is reused from a previously setup Amex payment method.',
  ),
  'serviceLevel?': type('string').describe(
    ' The service level (settlement type) of this payment method. Possible values:\n* **noContract**: Adyen holds the contract with American Express.\n* **gatewayContract**: American Express receives the settlement and handles disputes, then pays out to you or your sub-merchant directly.\n* **paymentDesignatorContract**: Adyen receives the settlement, and handles disputes and payouts.',
  ),
  '+': 'reject',
})

export type AmexResponseInfoSchema = typeof AmexResponseInfoSchema.infer

export const AmountSchema = type({
  currency: type('string')
    .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
    .describe(
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
    ),
  value: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    ),
  '+': 'reject',
})

export type AmountSchema = typeof AmountSchema.infer

export const AncvInfoSchema = type({
  shopId: type('string')
    .and(/^[19][0-9]{7}$/)
    .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
    .describe(
      'ANCV [Shop ID](https://static.ancv.com/ddmc/connect/PTL/PAP_PTL_avec_interm%C3%A9diaire_Raccordement_et_Shop_ID.pdf). Format: exactly 8 numeric characters with the first digit set as **1** in the live environment and **9** in the test environment.\nExample: 10000008.',
    ),
  '+': 'reject',
})

export type AncvInfoSchema = typeof AncvInfoSchema.infer

export const AncvResponseInfoSchema = type({
  'shopId?': type('string').describe(
    'ANCV [Shop ID](https://static.ancv.com/ddmc/connect/PTL/PAP_PTL_avec_interm%C3%A9diaire_Raccordement_et_Shop_ID.pdf). Format: exactly 8 numeric characters with the first digit set as **1** in the live environment and **9** in the test environment.\nExample: 10000008.',
  ),
  '+': 'reject',
})

export type AncvResponseInfoSchema = typeof AncvResponseInfoSchema.infer

export const AndroidAppErrorSchema = type({
  'errorCode?': type('string').describe(
    'The error code of the Android app with the `status` of either **error** or **invalid**.',
  ),
  'terminalModels?': type('string[]').describe(
    'The list of payment terminal models to which the returned `errorCode` applies.',
  ),
  '+': 'reject',
})

export type AndroidAppErrorSchema = typeof AndroidAppErrorSchema.infer

export const AndroidAppSchema = type({
  'description?': type('string').describe(
    'The description that was provided when uploading the app. The description is not shown on the terminal.',
  ),
  'errorCode?': type('string').describe(
    'The error code of the Android app with the `status` of either **error** or **invalid**.',
  ),
  'errors?': type(AndroidAppErrorSchema).array().describe('The list of errors of the Android app.'),
  id: type('string').describe('The unique identifier of the app.'),
  'label?': type('string').describe('The app name that is shown on the terminal.'),
  'packageName?': type('string').describe(
    'The package name that uniquely identifies the Android app.',
  ),
  status: type("'archived' | 'error' | 'invalid' | 'processing' | 'ready'").describe(
    'The status of the app. Possible values: \n* `processing`: the app is being signed and converted to a format that the terminal can handle.\n* `error`: something went wrong. Check that the app matches the [requirements](https://docs.adyen.com/point-of-sale/android-terminals/app-requirements).\n* `invalid`: there is something wrong with the APK file of the app.\n* `ready`: the app has been signed and converted.\n* `archived`: the app is no longer available.',
  ),
  'versionCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The version number of the app.',
  ),
  'versionName?': type('string').describe('The app version number that is shown on the terminal.'),
  '+': 'reject',
})

export type AndroidAppSchema = typeof AndroidAppSchema.infer

export const AndroidAppsResponseSchema = type({
  'data?': type(AndroidAppSchema).array().describe('Apps uploaded for Android payment terminals.'),
  '+': 'reject',
})

export type AndroidAppsResponseSchema = typeof AndroidAppsResponseSchema.infer

export const AndroidCertificateSchema = type({
  'description?': type('string').describe(
    'The description that was provided when uploading the certificate.',
  ),
  'extension?': type('string').describe(
    'The file format of the certificate, as indicated by the file extension. For example, **.cert** or **.pem**.',
  ),
  id: type('string').describe('The unique identifier of the certificate.'),
  'name?': type('string').describe('The file name of the certificate. For example, **mycert**.'),
  'notAfter?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when the certificate stops to be valid.'),
  'notBefore?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when the certificate starts to be valid.'),
  'status?': type('string').describe('The status of the certificate.'),
  '+': 'reject',
})

export type AndroidCertificateSchema = typeof AndroidCertificateSchema.infer

export const AndroidCertificatesResponseSchema = type({
  'data?': type(AndroidCertificateSchema)
    .array()
    .describe('Uploaded Android certificates for Android payment terminals.'),
  '+': 'reject',
})

export type AndroidCertificatesResponseSchema = typeof AndroidCertificatesResponseSchema.infer

export const ApiCredentialLinksSchema = type({
  'allowedOrigins?': LinksElementSchema.describe('List of allowed origins.'),
  'company?': LinksElementSchema.describe(
    'Company account that the API credential is linked to. Only present for company-level webhooks.',
  ),
  'generateApiKey?': LinksElementSchema.describe(
    'Generates a new API key. When you generate a new one, the existing key remains valid for 24 hours. ',
  ),
  'generateClientKey?': LinksElementSchema.describe(
    'Generates a new client key, used to authenticate client-side requests. When you generate a new one, the existing key remains valid for 24 hours.',
  ),
  'merchant?': LinksElementSchema.describe(
    'The merchant account that the API credential is linked to. Only present for merchant-level API credentials.',
  ),
  self: LinksElementSchema.describe('Link to the resource itself.'),
  '+': 'reject',
})

export type ApiCredentialLinksSchema = typeof ApiCredentialLinksSchema.infer

export const ApiCredentialSchema = type({
  '_links?': ApiCredentialLinksSchema.describe(
    'References to resources linked to the API credential.',
  ),
  active: type('boolean').describe(
    'Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration.',
  ),
  allowedIpAddresses: type('string[]').describe(
    'List of IP addresses from which your client can make requests.\n\nIf the list is empty, we allow requests from any IP.\nIf the list is not empty and we get a request from an IP which is not on the list, you get a security error.',
  ),
  'allowedOrigins?': type(AllowedOriginSchema)
    .array()
    .describe(
      'List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential.',
    ),
  clientKey: type('string').describe(
    'Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations.',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Description of the API credential.'),
  id: type('string').describe('Unique identifier of the API credential.'),
  roles: type('string[]').describe(
    'List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential.',
  ),
  'subjectDN?': type('string').describe('The subject DN of the certificate issued by Adyen.'),
  username: type('string').describe(
    'The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**.',
  ),
  '+': 'reject',
})

export type ApiCredentialSchema = typeof ApiCredentialSchema.infer

export const ApplePayInfoSchema = type({
  domains: type('string[]').describe(
    'The list of merchant domains. Maximum: 99 domains per request.\n\nFor more information, see [Apple Pay documentation](https://docs.adyen.com/payment-methods/apple-pay/web-drop-in?tab=adyen-certificate-live_1#going-live).',
  ),
  '+': 'reject',
})

export type ApplePayInfoSchema = typeof ApplePayInfoSchema.infer

export const ApplePayResponseInfoSchema = type({
  'domains?': type('string[]').describe(
    'The list of merchant domains.\n\nFor more information, see [Apple Pay documentation](https://docs.adyen.com/payment-methods/apple-pay/web-drop-in?tab=adyen-certificate-live_1#going-live).',
  ),
  '+': 'reject',
})

export type ApplePayResponseInfoSchema = typeof ApplePayResponseInfoSchema.infer

export const AssociatedPaymentMethodSchema = type({
  enabled: type('boolean').describe(
    'Indicates whether the payment method is enabled (**true**) or disabled (**false**).',
  ),
  id: type('string').describe('The identifier of the payment method.'),
  type: type('string').describe(
    'Payment method [variant](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api).\n\nFor payment method variant **cartebancaire**, method-specific details are returned in the [`cartesBancaires`](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/paymentMethodSettings#responses-200-cartesBancaires) object.',
  ),
  '+': 'reject',
})

export type AssociatedPaymentMethodSchema = typeof AssociatedPaymentMethodSchema.infer

export const BcmcInfoSchema = type({
  'enableBcmcMobile?': type('boolean').describe(
    'Indicates if [Bancontact mobile](https://docs.adyen.com/payment-methods/bancontact/bancontact-mobile) is enabled.',
  ),
  '+': 'reject',
})

export type BcmcInfoSchema = typeof BcmcInfoSchema.infer

export const BcmcResponseInfoSchema = type({
  'enableBcmcMobile?': type('boolean').describe(
    'Indicates if [Bancontact mobile](https://docs.adyen.com/payment-methods/bancontact/bancontact-mobile) is enabled.',
  ),
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type BcmcResponseInfoSchema = typeof BcmcResponseInfoSchema.infer

export const BcmcUpdateInfoSchema = type({
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type BcmcUpdateInfoSchema = typeof BcmcUpdateInfoSchema.infer

export const BoncardInfoSchema = type({
  terminalId: type('string')
    .and(/^[A-Za-z0-9]{6,10}$/)
    .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe(
      'The TerminalID that Boncard assigns to the merchant. Format: 6 to 10 alphanumeric characters.\nExample: 5Z6G8PV9.',
    ),
  '+': 'reject',
})

export type BoncardInfoSchema = typeof BoncardInfoSchema.infer

export const BoncardResponseInfoSchema = type({
  'terminalId?': type('string').describe(
    'The TerminalID that Boncard assigns to the merchant. Format: 6 to 10 alphanumeric characters.\nExample: 5Z6G8PV9.',
  ),
  '+': 'reject',
})

export type BoncardResponseInfoSchema = typeof BoncardResponseInfoSchema.infer

export const BoncardUpdateInfoSchema = type({
  'terminalId?': type('string')
    .and(/^[A-Za-z0-9]{6,10}$/)
    .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe(
      'The TerminalID that Boncard assigns to the merchant. Format: 6 to 10 alphanumeric characters.\nExample: 5Z6G8PV9.',
    ),
  '+': 'reject',
})

export type BoncardUpdateInfoSchema = typeof BoncardUpdateInfoSchema.infer

export const BillingEntitySchema = type({
  'address?': AddressSchema.describe('The address details of the billing entity.'),
  'email?': type('string').describe('The email address of the billing entity.'),
  'id?': type('string').describe(
    'The unique identifier of the billing entity, for use as `billingEntityId` when creating an order.',
  ),
  'name?': type('string').describe('The unique name of the billing entity.'),
  'taxId?': type('string').describe('The tax number of the billing entity.'),
  '+': 'reject',
})

export type BillingEntitySchema = typeof BillingEntitySchema.infer

export const BillingEntitiesResponseSchema = type({
  'data?': type(BillingEntitySchema)
    .array()
    .describe('List of legal entities that can be used for the billing of orders.'),
  '+': 'reject',
})

export type BillingEntitiesResponseSchema = typeof BillingEntitiesResponseSchema.infer

export const CardholderReceiptSchema = type({
  'headerForAuthorizedReceipt?': type('string').describe(
    'The structure of the header to show on the shopper receipt. You can define the order of one or two header lines and blank lines. For example, **header1,header2,filler**. The text of the header lines is defined in the Customer Area under **In-person payments** > **Terminal settings** > **Receipts** in the **Receipt lines** block.',
  ),
  '+': 'reject',
})

export type CardholderReceiptSchema = typeof CardholderReceiptSchema.infer

export const CarnetInfoSchema = type({
  'addMccAcronym?': type('boolean').describe(
    'Indicates whether to add the MCC acronym to the merchant name for Prosa acquirer in Mexico.\nWhen set to **true**, the MCC acronym is automatically appended to the merchant name.\nDefault: **false**.',
  ),
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type CarnetInfoSchema = typeof CarnetInfoSchema.infer

export const CarnetResponseInfoSchema = type({
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type CarnetResponseInfoSchema = typeof CarnetResponseInfoSchema.infer

export const CartesBancairesInfoSchema = type({
  siret: type('string').describe('Cartes Bancaires SIRET. Format: 14 digits.'),
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type CartesBancairesInfoSchema = typeof CartesBancairesInfoSchema.infer

export const CartesBancairesResponseInfoSchema = type({
  'siret?': type('string').describe('Cartes Bancaires SIRET. Format: 14 digits.'),
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type CartesBancairesResponseInfoSchema = typeof CartesBancairesResponseInfoSchema.infer

export const CartesBancairesUpdateInfoSchema = type({
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type CartesBancairesUpdateInfoSchema = typeof CartesBancairesUpdateInfoSchema.infer

export const CashAppUpdateInfoSchema = type({
  'logoUrl?': type('string').describe(
    'The URL of the logo image shown in Cash App checkout next to payments.',
  ),
  'merchantName?': type('string').describe('The merchant display name shown in Cash App checkout.'),
  '+': 'reject',
})

export type CashAppUpdateInfoSchema = typeof CashAppUpdateInfoSchema.infer

export const ClearpayInfoSchema = type({
  supportUrl: type('string').describe('Support Url'),
  '+': 'reject',
})

export type ClearpayInfoSchema = typeof ClearpayInfoSchema.infer

export const ClearpayResponseInfoSchema = type({
  'supportUrl?': type('string').describe('Support Url'),
  '+': 'reject',
})

export type ClearpayResponseInfoSchema = typeof ClearpayResponseInfoSchema.infer

export const CommissionSchema = type({
  'fixedAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A fixed commission fee, in minor units.'),
  'variablePercentage?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A variable commission fee, in basis points.'),
  '+': 'reject',
})

export type CommissionSchema = typeof CommissionSchema.infer

export const CompanyLinksSchema = type({
  'apiCredentials?': LinksElementSchema,
  self: LinksElementSchema.describe('Link to the resource itself.'),
  'users?': LinksElementSchema,
  'webhooks?': LinksElementSchema,
  '+': 'reject',
})

export type CompanyLinksSchema = typeof CompanyLinksSchema.infer

export const DataCenterSchema = type({
  'livePrefix?': type('string').describe(
    'The unique [live URL prefix](https://docs.adyen.com/development-resources/live-endpoints#live-url-prefix) for your live endpoint. Each data center has its own live URL prefix.\n\nThis field is empty for requests made in the test environment.',
  ),
  'name?': type('string').describe(
    'The name assigned to a data center, for example **EU** for the European data center. Possible values are:\n\n* **default**: the European data center. This value is always returned in the test environment. \n* **AU**\n* **EU**\n* **US**',
  ),
  '+': 'reject',
})

export type DataCenterSchema = typeof DataCenterSchema.infer

export const CompanySchema = type({
  '_links?': CompanyLinksSchema.describe('References to resources connected with this company.'),
  'dataCenters?': type(DataCenterSchema)
    .array()
    .describe(
      'List of available data centers.\n\nAdyen has several data centers around the world.In the URL that you use for making API requests, we recommend you use the live URL prefix from the data center closest to your shoppers.',
    ),
  'description?': type('string').describe(
    'Your description for the company account, maximum 300 characters',
  ),
  'id?': type('string').describe('The unique identifier of the company account.'),
  'name?': type('string').describe('The legal or trading name of the company.'),
  'reference?': type('string').describe('Your reference to the account'),
  'status?': type('string').describe(
    'The status of the company account.\n\nPossible values:\n\n* **Active**: Users can log in. Processing and payout capabilities depend on the status of the merchant account.\n* **Inactive**: Users can log in. Payment processing and payouts are disabled.\n* **Closed**: The company account is closed and this cannot be reversed. Users cannot log in. Payment processing and payouts are disabled.',
  ),
  '+': 'reject',
})

export type CompanySchema = typeof CompanySchema.infer

export const CompanyApiCredentialSchema = type({
  '_links?': ApiCredentialLinksSchema.describe(
    'References to resources linked to the API credential.',
  ),
  active: type('boolean').describe(
    'Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration.',
  ),
  allowedIpAddresses: type('string[]').describe(
    'List of IP addresses from which your client can make requests.\n\nIf the list is empty, we allow requests from any IP.\nIf the list is not empty and we get a request from an IP which is not on the list, you get a security error.',
  ),
  'allowedOrigins?': type(AllowedOriginSchema)
    .array()
    .describe(
      'List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential.',
    ),
  'associatedMerchantAccounts?': type('string[]').describe(
    'List of merchant accounts that the API credential has explicit access to. \n If the credential has access to a company, this implies access to all merchant accounts and no merchants for that company will be included.',
  ),
  clientKey: type('string').describe(
    'Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations.',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Description of the API credential.'),
  id: type('string').describe('Unique identifier of the API credential.'),
  roles: type('string[]').describe(
    'List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential.',
  ),
  'subjectDN?': type('string').describe('The subject DN of the certificate issued by Adyen.'),
  username: type('string').describe(
    'The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**.',
  ),
  '+': 'reject',
})

export type CompanyApiCredentialSchema = typeof CompanyApiCredentialSchema.infer

export const NameSchema = type({
  firstName: type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('The first name.'),
  lastName: type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('The last name.'),
  '+': 'reject',
})

export type NameSchema = typeof NameSchema.infer

export const CompanyUserSchema = type({
  '_links?': LinksSchema.describe('References to resources connected with this user.'),
  'accountGroups?': type('string[]').describe(
    'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
  ),
  'active?': type('boolean').describe('Indicates whether this user is active.'),
  'apps?': type('string[]').describe('Set of apps available to this user'),
  'associatedMerchantAccounts?': type('string[]').describe(
    'The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) associated with this user.',
  ),
  email: type('string').describe('The email address of the user.'),
  id: type('string').describe('The unique identifier of the user.'),
  'name?': NameSchema.describe("The user's full name."),
  roles: type('string[]').describe(
    'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
  ),
  timeZoneCode: type('string').describe(
    'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
  ),
  username: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The username for this user.'),
  '+': 'reject',
})

export type CompanyUserSchema = typeof CompanyUserSchema.infer

export const CurrencySchema = type({
  'amount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Surcharge amount per transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
  ),
  currencyCode: type('string').describe(
    'Three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes). For example, **AUD**.',
  ),
  'maxAmount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum surcharge amount per transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
  ),
  'percentage?': type('number').describe(
    'Surcharge percentage per transaction. The maximum number of decimal places is two. For example, **1%** or **2.27%**.',
  ),
  '+': 'reject',
})

export type CurrencySchema = typeof CurrencySchema.infer

export const ConfigurationSchema = type({
  brand: type('string').describe(
    'Payment method, like **eftpos_australia** or **mc**. See the [possible values](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api). ',
  ),
  'commercial?': type('boolean').describe(
    'Set to **true** to apply surcharges only to commercial/business cards.',
  ),
  'country?': type('string[]').describe(
    'The country/region of the card issuer. If used, the surcharge settings only apply to the card issued in that country/region.',
  ),
  currencies: type(CurrencySchema)
    .array()
    .describe('Currency and percentage or amount of the surcharge.'),
  'sources?': type('string[]').describe(
    'Funding source. Possible values:\n* **Credit**\n* **Debit**',
  ),
  '+': 'reject',
})

export type ConfigurationSchema = typeof ConfigurationSchema.infer

export const UrlSchema = type({
  'encrypted?': type('boolean').describe(
    'Indicates if the message sent to this URL should be encrypted.',
  ),
  'password?': type('string').describe('The password for authentication of the notifications.'),
  'url?': type('string').describe('The URL in the format: http(s)://domain.com.'),
  'username?': type('string').describe('The username for authentication of the notifications.'),
  '+': 'reject',
})

export type UrlSchema = typeof UrlSchema.infer

export const EventUrlSchema = type({
  'eventLocalUrls?': type(UrlSchema)
    .array()
    .describe('One or more local URLs to send event notifications to when using Terminal API.'),
  'eventPublicUrls?': type(UrlSchema)
    .array()
    .describe('One or more public URLs to send event notifications to when using Terminal API.'),
  '+': 'reject',
})

export type EventUrlSchema = typeof EventUrlSchema.infer

export const ConnectivitySchema = type({
  'simcardStatus?': type("'ACTIVATED' | 'INVENTORY'").describe(
    "Indicates the status of the SIM card in the payment terminal. Can be updated and received only at terminal level, and only for models that support cellular connectivity.\n\nPossible values:\n* **ACTIVATED**: the SIM card is activated. Cellular connectivity may still need to be enabled on the terminal itself, in the **Network** settings.\n* **INVENTORY**: the SIM card is not activated. The terminal can't use cellular connectivity.",
  ),
  'terminalIPAddressURL?': EventUrlSchema.describe(
    'The list of local and public URLs to send notifications to when using local integrations.',
  ),
  '+': 'reject',
})

export type ConnectivitySchema = typeof ConnectivitySchema.infer

export const ContactSchema = type({
  'email?': type('string').describe("The individual's email address."),
  'firstName?': type('string').describe("The individual's first name."),
  'infix?': type('string').describe("The infix in the individual's name, if any."),
  'lastName?': type('string').describe("The individual's last name."),
  'phoneNumber?': type('string').describe(
    "The individual's phone number, specified as 10-14 digits with an optional `+` prefix.",
  ),
  '+': 'reject',
})

export type ContactSchema = typeof ContactSchema.infer

export const CreateAllowedOriginRequestSchema = type({
  '_links?': LinksSchema.describe('References to resources linked to the allowed origin.'),
  domain: type('string').describe('Domain of the allowed origin.'),
  'id?': type('string').describe('Unique identifier of the allowed origin.'),
  '+': 'reject',
})

export type CreateAllowedOriginRequestSchema = typeof CreateAllowedOriginRequestSchema.infer

export const CreateApiCredentialResponseSchema = type({
  '_links?': ApiCredentialLinksSchema.describe(
    'References to resources linked to the API credential.',
  ),
  active: type('boolean').describe(
    'Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration.',
  ),
  allowedIpAddresses: type('string[]').describe(
    'List of IP addresses from which your client can make requests.\n\nIf the list is empty, we allow requests from any IP.\nIf the list is not empty and we get a request from an IP which is not on the list, you get a security error.',
  ),
  'allowedOrigins?': type(AllowedOriginSchema)
    .array()
    .describe(
      'List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential.',
    ),
  apiKey: type('string').describe('The API key for the API credential that was created.'),
  clientKey: type('string').describe(
    'Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations.',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Description of the API credential.'),
  id: type('string').describe('Unique identifier of the API credential.'),
  password: type('string').describe('The password for the API credential that was created.'),
  roles: type('string[]').describe(
    'List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential.',
  ),
  'subjectDN?': type('string').describe('The subject DN of the certificate issued by Adyen.'),
  username: type('string').describe(
    'The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**.',
  ),
  '+': 'reject',
})

export type CreateApiCredentialResponseSchema = typeof CreateApiCredentialResponseSchema.infer

export const CreateCompanyApiCredentialRequestSchema = type({
  'allowedOrigins?': type('string[]').describe(
    'List of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the new API credential.',
  ),
  'associatedMerchantAccounts?': type('string[]').describe(
    'List of merchant accounts that the API credential has access to.',
  ),
  'description?': type('string').describe('Description of the API credential.'),
  'roles?': type('string[]').describe(
    "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
  ),
  '+': 'reject',
})

export type CreateCompanyApiCredentialRequestSchema =
  typeof CreateCompanyApiCredentialRequestSchema.infer

export const CreateCompanyApiCredentialResponseSchema = type({
  '_links?': ApiCredentialLinksSchema.describe(
    'References to resources linked to the API credential.',
  ),
  active: type('boolean').describe(
    'Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration.',
  ),
  allowedIpAddresses: type('string[]').describe(
    'List of IP addresses from which your client can make requests.\n\nIf the list is empty, we allow requests from any IP.\nIf the list is not empty and we get a request from an IP which is not on the list, you get a security error.',
  ),
  'allowedOrigins?': type(AllowedOriginSchema)
    .array()
    .describe(
      'List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential.',
    ),
  apiKey: type('string').describe('The API key for the API credential that was created.'),
  associatedMerchantAccounts: type('string[]').describe(
    'List of merchant accounts that the API credential has access to.',
  ),
  clientKey: type('string').describe(
    'Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations.',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Description of the API credential.'),
  id: type('string').describe('Unique identifier of the API credential.'),
  password: type('string').describe('The password for the API credential that was created.'),
  roles: type('string[]').describe(
    'List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential.',
  ),
  'subjectDN?': type('string').describe('The subject DN of the certificate issued by Adyen.'),
  username: type('string').describe(
    'The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**.',
  ),
  '+': 'reject',
})

export type CreateCompanyApiCredentialResponseSchema =
  typeof CreateCompanyApiCredentialResponseSchema.infer

export const CreateCompanyUserRequestSchema = type({
  'accountGroups?': type('string[]').describe(
    'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
  ),
  'associatedMerchantAccounts?': type('string[]').describe(
    'The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) associated with this user.',
  ),
  email: type('string').describe('The email address of the user.'),
  'loginMethod?': type('string').describe(
    'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
  ),
  name: NameSchema.describe("The user's full name.\n\nAllowed length: 1—80 characters."),
  'roles?': type('string[]').describe(
    'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
  ),
  'timeZoneCode?': type('string').describe(
    'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
  ),
  username: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      "The user's email address that will be their username. Must be the same as the one in the `email` field.",
    ),
  '+': 'reject',
})

export type CreateCompanyUserRequestSchema = typeof CreateCompanyUserRequestSchema.infer

export const CreateCompanyUserResponseSchema = type({
  '_links?': LinksSchema.describe('References to resources connected with this user.'),
  'accountGroups?': type('string[]').describe(
    'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
  ),
  'active?': type('boolean').describe('Indicates whether this user is active.'),
  'apps?': type('string[]').describe('Set of apps available to this user'),
  'associatedMerchantAccounts?': type('string[]').describe(
    'The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) associated with this user.',
  ),
  email: type('string').describe('The email address of the user.'),
  id: type('string').describe('The unique identifier of the user.'),
  'name?': NameSchema.describe("The user's full name."),
  roles: type('string[]').describe(
    'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
  ),
  timeZoneCode: type('string').describe(
    'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
  ),
  username: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The username for this user.'),
  '+': 'reject',
})

export type CreateCompanyUserResponseSchema = typeof CreateCompanyUserResponseSchema.infer

export const CreateCompanyWebhookRequestSchema = type({
  'acceptsExpiredCertificate?': type('boolean').describe(
    'Indicates if expired SSL certificates are accepted. Default value: **false**.',
  ),
  'acceptsSelfSignedCertificate?': type('boolean').describe(
    'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
  ),
  'acceptsUntrustedRootCertificate?': type('boolean').describe(
    'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
  ),
  active: type('boolean').describe(
    'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
  ),
  'additionalSettings?': AdditionalSettingsSchema.describe(
    'Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional settings](https://docs.adyen.com/development-resources/webhooks/additional-settings).',
  ),
  communicationFormat: type("'http' | 'json' | 'soap'").describe(
    'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
  ),
  'description?': type('string').describe('Your description for this webhook configuration.'),
  'encryptionProtocol?': type("'HTTP' | 'TLSv1.2' | 'TLSv1.3'").describe(
    'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
  ),
  filterMerchantAccountType: type("'allAccounts' | 'excludeAccounts' | 'includeAccounts'").describe(
    'Shows how merchant accounts are filtered when configuring the webhook. \n\nPossible values:\n*  **allAccounts** : Includes all merchant accounts, and does not require specifying `filterMerchantAccounts`.\n*  **includeAccounts** : The webhook is configured for the merchant accounts listed in `filterMerchantAccounts`.\n*  **excludeAccounts** : The webhook is not configured for the merchant accounts listed in `filterMerchantAccounts`.\n\n',
  ),
  filterMerchantAccounts: type('string[]').describe(
    'A list of merchant account names that are included or excluded from receiving the webhook. Inclusion or exclusion is based on the value defined for `filterMerchantAccountType`.\n\nRequired if `filterMerchantAccountType` is either:\n* **includeAccounts**\n* **excludeAccounts**\n\nNot needed for `filterMerchantAccountType`: **allAccounts**.',
  ),
  'networkType?': type("'local' | 'public'").describe(
    'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
  ),
  'password?': type('string').describe('Password to access the webhook URL.'),
  'populateSoapActionHeader?': type('boolean').describe(
    'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
  ),
  type: type('string').describe(
    'The type of webhook that is being created. Possible values are:\n\n- **standard**\n- **account-settings-notification**\n- **banktransfer-notification**\n- **boletobancario-notification**\n- **directdebit-notification**\n- **ach-notification-of-change-notification**\n- **direct-debit-notice-of-change-notification**\n- **pending-notification**\n- **ideal-notification**\n- **ideal-pending-notification**\n- **report-notification**\n- **rreq-notification**\n- **terminal-settings**\n- **terminal-boarding**\n\nFind out more about [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes) and [other types of webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#other-webhooks).',
  ),
  url: type('string').describe(
    'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
  ),
  'username?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Username to access the webhook URL.'),
  '+': 'reject',
})

export type CreateCompanyWebhookRequestSchema = typeof CreateCompanyWebhookRequestSchema.infer

export const CreateMerchantApiCredentialRequestSchema = type({
  'allowedOrigins?': type('string[]').describe(
    'The list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the new API credential.',
  ),
  'description?': type('string').describe('Description of the API credential.'),
  'roles?': type('string[]').describe(
    "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
  ),
  '+': 'reject',
})

export type CreateMerchantApiCredentialRequestSchema =
  typeof CreateMerchantApiCredentialRequestSchema.infer

export const CreateMerchantRequestSchema = type({
  'businessLineId?': type('string').describe(
    'The unique identifier of the [business line](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businessLines). Required for an Adyen for Platforms Manage integration.',
  ),
  companyId: type('string').describe('The unique identifier of the company account.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe('Your description for the merchant account, maximum 300 characters.'),
  'legalEntityId?': type('string').describe(
    'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities). Required for an Adyen for Platforms Manage integration.',
  ),
  'pricingPlan?': type('string').describe(
    'Sets the pricing plan for the merchant account. Required for an Adyen for Platforms Manage integration. Your Adyen contact will provide the values that you can use.',
  ),
  'reference?': type('string').describe(
    'Your reference for the merchant account. To make this reference the unique identifier of the merchant account, your Adyen contact can set up a template on your company account. The template can have 6 to 255 characters with upper- and lower-case letters, underscores, and numbers. When your company account has a template, then the `reference` is required and must be unique within the company account.',
  ),
  'salesChannels?': type('string[]').describe(
    'List of sales channels that the merchant will process payments with',
  ),
  '+': 'reject',
})

export type CreateMerchantRequestSchema = typeof CreateMerchantRequestSchema.infer

export const CreateMerchantResponseSchema = type({
  'businessLineId?': type('string').describe(
    'The unique identifier of the [business line](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businessLines).',
  ),
  'companyId?': type('string').describe('The unique identifier of the company account.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe('Your description for the merchant account, maximum 300 characters.'),
  'id?': type('string').describe(
    'The unique identifier of the merchant account. If Adyen set up a template for the `reference`, then the `id` will have the same value as the `reference` that you sent in the request. Otherwise, the value is generated by Adyen.',
  ),
  'legalEntityId?': type('string').describe(
    'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities).',
  ),
  'pricingPlan?': type('string').describe(
    'Partner pricing plan for the merchant, applicable for merchants under AfP managed company accounts.',
  ),
  'reference?': type('string').describe('Your reference for the merchant account.'),
  '+': 'reject',
})

export type CreateMerchantResponseSchema = typeof CreateMerchantResponseSchema.infer

export const CreateMerchantUserRequestSchema = type({
  'accountGroups?': type('string[]').describe(
    'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
  ),
  email: type('string').describe('The email address of the user.'),
  'loginMethod?': type('string').describe(
    'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
  ),
  name: NameSchema.describe("The user's full name.\n\nAllowed length: 1—80 characters."),
  'roles?': type('string[]').describe(
    'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
  ),
  'timeZoneCode?': type('string').describe(
    'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
  ),
  username: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      "The user's email address that will be their username. Must be the same as the one in the `email` field.",
    ),
  '+': 'reject',
})

export type CreateMerchantUserRequestSchema = typeof CreateMerchantUserRequestSchema.infer

export const CreateMerchantWebhookRequestSchema = type({
  'acceptsExpiredCertificate?': type('boolean').describe(
    'Indicates if expired SSL certificates are accepted. Default value: **false**.',
  ),
  'acceptsSelfSignedCertificate?': type('boolean').describe(
    'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
  ),
  'acceptsUntrustedRootCertificate?': type('boolean').describe(
    'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
  ),
  active: type('boolean').describe(
    'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
  ),
  'additionalSettings?': AdditionalSettingsSchema.describe(
    'Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional settings](https://docs.adyen.com/development-resources/webhooks/additional-settings).',
  ),
  communicationFormat: type("'http' | 'json' | 'soap'").describe(
    'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
  ),
  'description?': type('string').describe('Your description for this webhook configuration.'),
  'encryptionProtocol?': type("'HTTP' | 'TLSv1.2' | 'TLSv1.3'").describe(
    'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
  ),
  'networkType?': type("'local' | 'public'").describe(
    'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
  ),
  'password?': type('string').describe('Password to access the webhook URL.'),
  'populateSoapActionHeader?': type('boolean').describe(
    'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
  ),
  type: type('string').describe(
    'The type of webhook that is being created. Possible values are:\n\n- **standard**\n- **account-settings-notification**\n- **banktransfer-notification**\n- **boletobancario-notification**\n- **directdebit-notification**\n- **ach-notification-of-change-notification**\n- **direct-debit-notice-of-change-notification**\n- **pending-notification**\n- **ideal-notification**\n- **ideal-pending-notification**\n- **report-notification**\n- **rreq-notification**\n- **terminal-settings**\n- **terminal-boarding**\n\nFind out more about [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes) and [other types of webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#other-webhooks).',
  ),
  url: type('string').describe(
    'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
  ),
  'username?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Username to access the webhook URL.'),
  '+': 'reject',
})

export type CreateMerchantWebhookRequestSchema = typeof CreateMerchantWebhookRequestSchema.infer

export const CreateUserResponseSchema = type({
  '_links?': LinksSchema.describe('References to resources connected with this user.'),
  'accountGroups?': type('string[]').describe(
    'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
  ),
  'active?': type('boolean').describe('Indicates whether this user is active.'),
  'apps?': type('string[]').describe('Set of apps available to this user'),
  email: type('string').describe('The email address of the user.'),
  id: type('string').describe('The unique identifier of the user.'),
  'name?': NameSchema.describe("The user's full name."),
  roles: type('string[]').describe(
    'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
  ),
  timeZoneCode: type('string').describe(
    'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
  ),
  username: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The username for this user.'),
  '+': 'reject',
})

export type CreateUserResponseSchema = typeof CreateUserResponseSchema.infer

export const CupResponseInfoSchema = type({
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type CupResponseInfoSchema = typeof CupResponseInfoSchema.infer

export const CustomNotificationSchema = type({
  'amount?': AmountSchema.describe(
    'The amount of the payment that the notification is about. Set the value in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
  ),
  'eventCode?': type('string').describe(
    'The event that caused the notification to be sent.Currently supported values:\n* **AUTHORISATION**\n* **CANCELLATION**\n* **REFUND**\n* **CAPTURE**\n* **REPORT_AVAILABLE**\n* **CHARGEBACK**\n* **REQUEST_FOR_INFORMATION**\n* **NOTIFICATION_OF_CHARGEBACK**\n* **NOTIFICATIONTEST**\n* **ORDER_OPENED**\n* **ORDER_CLOSED**\n* **CHARGEBACK_REVERSED**\n* **REFUNDED_REVERSED**\n* **REFUND_WITH_DATA**',
  ),
  'eventDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time of the event. Format: [ISO 8601](http://www.w3.org/TR/NOTE-datetime), YYYY-MM-DDThh:mm:ssTZD.',
  ),
  'merchantReference?': type('string').describe('Your reference for the custom test notification.'),
  'paymentMethod?': type('string').describe(
    'The payment method for the payment that the notification is about. Possible values:\n* **amex**\n* **visa**\n* **mc**\n* **maestro**\n* **bcmc**\n* **paypal**\n * **sms**\n * **bankTransfer_NL**\n* **bankTransfer_DE**\n* **bankTransfer_BE**\n* **ideal**\n* **elv**\n* **sepadirectdebit**\n',
  ),
  'reason?': type('string').describe('A description of what caused the notification.'),
  'success?': type('boolean').describe(
    'The outcome of the event which the notification is about. Set to either **true** or **false**. ',
  ),
  '+': 'reject',
})

export type CustomNotificationSchema = typeof CustomNotificationSchema.infer

export const DccSchema = type({
  'enableDcc?': type('boolean').describe(
    'Enable Dynamic Currency Conversion (DCC). When you enable DCC, you are responsible for complying with [DCC receipt requirements and terms of use](https://help.adyen.com/en_US/knowledge/in-person-payments/terminal-features/dynamic-currency-conversion-dcc-rules-regulations).',
  ),
  '+': 'reject',
})

export type DccSchema = typeof DccSchema.infer

export const DinersInfoSchema = type({
  'midNumber?': type('string')
    .narrow((data, ctx) => [...data].length <= 14 || ctx.mustBe('at most 14 characters'))
    .describe(
      'MID (Merchant ID) number. Required for merchants operating in Japan.\nFormat: 14 numeric characters.',
    ),
  reuseMidNumber: type('boolean').describe(
    'Indicates whether the JCB Merchant ID is reused from a previously configured JCB payment method.\nThe default value is **false**.\nFor merchants operating in Japan, this field is required and must be set to **true**.',
  ),
  'serviceLevel?': type("'noContract' | 'gatewayContract'").describe(
    'Specifies the service level (settlement type) of this payment method. Required for merchants operating in Japan. Possible values:\n * **noContract**: Adyen holds the contract with JCB.\n * **gatewayContract**: JCB receives the settlement and handles disputes, then pays out to you or your sub-merchant directly.',
  ),
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type DinersInfoSchema = typeof DinersInfoSchema.infer

export const DinersResponseInfoSchema = type({
  'midNumber?': type('string').describe('MID (Merchant ID) number.'),
  'reuseMidNumber?': type('boolean').describe(
    'Indicates whether the JCB Merchant ID is reused from a previously configured JCB payment method.',
  ),
  'serviceLevel?': type('string').describe(
    'The service level (settlement type) of this payment method. Possible values:\n * **noContract**: Adyen holds the contract with JCB.\n * **gatewayContract**: JCB receives the settlement and handles disputes, then pays out to you or your sub-merchant directly.',
  ),
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type DinersResponseInfoSchema = typeof DinersResponseInfoSchema.infer

export const DiscoverResponseInfoSchema = type({
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type DiscoverResponseInfoSchema = typeof DiscoverResponseInfoSchema.infer

export const EFTDirectDebitCAResponseInfoSchema = type({
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type EFTDirectDebitCAResponseInfoSchema = typeof EFTDirectDebitCAResponseInfoSchema.infer

export const EbtInfoSchema = type({
  fnaNumber: type('string')
    .and(/^[0-9]{7}$/)
    .narrow((data, ctx) => [...data].length <= 7 || ctx.mustBe('at most 7 characters'))
    .describe('Food and Nutrition Administration (FNA) number for EBT.'),
  '+': 'reject',
})

export type EbtInfoSchema = typeof EbtInfoSchema.infer

export const EbtResponseInfoSchema = type({
  'fnaNumber?': type('string').describe('Food and Nutrition Administration (FNA) number for EBT.'),
  '+': 'reject',
})

export type EbtResponseInfoSchema = typeof EbtResponseInfoSchema.infer

export const EbtUpdateInfoSchema = type({
  fnaNumber: type('string')
    .and(/^[0-9]{7}$/)
    .narrow((data, ctx) => [...data].length <= 7 || ctx.mustBe('at most 7 characters'))
    .describe('Food and Nutrition Administration (FNA) number for EBT.'),
  '+': 'reject',
})

export type EbtUpdateInfoSchema = typeof EbtUpdateInfoSchema.infer

export const EftPosAustraliaResponseInfoSchema = type({
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type EftPosAustraliaResponseInfoSchema = typeof EftPosAustraliaResponseInfoSchema.infer

export const ExternalTerminalActionSchema = type({
  'actionType?': type('string').describe(
    'The type of terminal action: **InstallAndroidApp**, **UninstallAndroidApp**, **InstallAndroidCertificate**, or **UninstallAndroidCertificate**.',
  ),
  'config?': type('string').describe('Technical information about the terminal action.'),
  'confirmedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the action was carried out.'),
  'id?': type('string').describe('The unique ID of the terminal action.'),
  'result?': type('string').describe('The result message for the action.'),
  'scheduledAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the action was scheduled to happen.'),
  'status?': type('string').describe(
    'The status of the terminal action: **pending**, **successful**, **failed**, **cancelled**, or **tryLater**.',
  ),
  'terminalId?': type('string').describe(
    'The unique ID of the terminal that the action applies to.',
  ),
  '+': 'reject',
})

export type ExternalTerminalActionSchema = typeof ExternalTerminalActionSchema.infer

export const FileSchema = type({
  data: type('string').describe('The certificate content converted to a Base64-encoded string.'),
  name: type('string').describe(
    'The name of the certificate. Must be unique across Wi-Fi profiles.',
  ),
  '+': 'reject',
})

export type FileSchema = typeof FileSchema.infer

export const ForceRebootDetailsSchema = type({
  'type?': type("'ForceReboot'").describe(
    'The type of terminal action. The value **ForceReboot** triggers an immediate reboot of the specified terminal(s).',
  ),
  '+': 'reject',
})

export type ForceRebootDetailsSchema = typeof ForceRebootDetailsSchema.infer

export const GenerateApiKeyResponseSchema = type({
  apiKey: type('string').describe('The generated API key.'),
  '+': 'reject',
})

export type GenerateApiKeyResponseSchema = typeof GenerateApiKeyResponseSchema.infer

export const GenerateClientKeyResponseSchema = type({
  clientKey: type('string').describe('Generated client key'),
  '+': 'reject',
})

export type GenerateClientKeyResponseSchema = typeof GenerateClientKeyResponseSchema.infer

export const GenerateHmacKeyResponseSchema = type({
  hmacKey: type('string').describe('The HMAC key generated for this webhook.'),
  '+': 'reject',
})

export type GenerateHmacKeyResponseSchema = typeof GenerateHmacKeyResponseSchema.infer

export const GenericPmWithTdiInfoSchema = type({
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type GenericPmWithTdiInfoSchema = typeof GenericPmWithTdiInfoSchema.infer

export const GenericPmWithTdiUpdateInfoSchema = type({
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type GenericPmWithTdiUpdateInfoSchema = typeof GenericPmWithTdiUpdateInfoSchema.infer

export const GirocardResponseInfoSchema = type({
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type GirocardResponseInfoSchema = typeof GirocardResponseInfoSchema.infer

export const GivexInfoSchema = type({
  currencyCode: type('string').describe('The three-character ISO currency code, such as **EUR**.'),
  password: type('string').describe('The password provided by the acquirer.'),
  paymentFlow: type("'Ecommerce' | 'POS'").describe('The sales channel used for the payment.'),
  username: type('string').describe('The username provided by the acquirer.'),
  '+': 'reject',
})

export type GivexInfoSchema = typeof GivexInfoSchema.infer

export const GivexResponseInfoSchema = type({
  'currencyCode?': type('string').describe('The three-character ISO currency code'),
  'password?': type('string').describe('The password provided by the acquirer.'),
  'paymentFlow?': type('string').describe('The sales channel used for the payment.'),
  'username?': type('string').describe('The username provided by the acquirer.'),
  '+': 'reject',
})

export type GivexResponseInfoSchema = typeof GivexResponseInfoSchema.infer

export const GooglePayInfoSchema = type({
  merchantId: type('string')
    .narrow((data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe(
      'Google Pay [Merchant ID](https://support.google.com/paymentscenter/answer/7163092?hl=en). Character length and limitations: 16 alphanumeric characters or 20 numeric characters.',
    ),
  'reuseMerchantId?': type('boolean').describe(
    'Indicates whether the Google Pay Merchant ID is used for several merchant accounts. Default value: **false**.',
  ),
  '+': 'reject',
})

export type GooglePayInfoSchema = typeof GooglePayInfoSchema.infer

export const GooglePayResponseInfoSchema = type({
  'merchantId?': type('string').describe('Google Pay [Merchant ID]'),
  'reuseMerchantId?': type('boolean').describe(
    'Indicates whether the Google Pay Merchant ID is used for several merchant accounts.',
  ),
  '+': 'reject',
})

export type GooglePayResponseInfoSchema = typeof GooglePayResponseInfoSchema.infer

export const GratuitySchema = type({
  'allowCustomAmount?': type('boolean').describe(
    'Indicates whether one of the predefined tipping options is to let the shopper enter a custom tip. If **true**, only three of the other options defined in `predefinedTipEntries` are shown.',
  ),
  'currency?': type('string').describe('The currency that the tipping settings apply to.'),
  'predefinedTipEntries?': type('string[]').describe(
    'Tipping options the shopper can choose from if `usePredefinedTipEntries` is **true**. The maximum number of predefined options is four, or three plus the option to enter a custom tip.\nThe options can be a mix of:\n\n- A percentage of the transaction amount. Example: **5%**\n- A tip amount in [minor units](https://docs.adyen.com/development-resources/currency-codes). Example: **500** for a EUR 5 tip.',
  ),
  'usePredefinedTipEntries?': type('boolean').describe(
    'Indicates whether the terminal shows a prompt to enter a tip (**false**), or predefined tipping options to choose from (**true**).',
  ),
  '+': 'reject',
})

export type GratuitySchema = typeof GratuitySchema.infer

export const HardwareSchema = type({
  'displayMaximumBackLight?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The brightness of the display when the terminal is being used, expressed as a percentage.',
  ),
  'resetTotalsHour?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The hour of the day when the terminal is set to reset the Totals report. By default, the reset hour is at 6:00 AM in the timezone of the terminal. Minimum value: 0, maximum value: 23.',
  ),
  'restartHour?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The hour of the day when the terminal is set to reboot to apply the configuration and software updates. By default, the restart hour is at 6:00 AM in the timezone of the terminal. Minimum value: 0, maximum value: 23.',
  ),
  '+': 'reject',
})

export type HardwareSchema = typeof HardwareSchema.infer

export const HomeScreenSettingsSchema = type({
  'hideNavigationBar?': type('boolean').describe('Hide/show the navigation bar.'),
  'showPaymentsMenu?': type('boolean').describe('Show/hide the payments menu.'),
  'showSettingsMenu?': type('boolean').describe('Show/hide the settings menu.'),
  '+': 'reject',
})

export type HomeScreenSettingsSchema = typeof HomeScreenSettingsSchema.infer

export const IdNameSchema = type({
  'id?': type('string').describe('The identifier of the terminal model.'),
  'name?': type('string').describe('The name of the terminal model.'),
  '+': 'reject',
})

export type IdNameSchema = typeof IdNameSchema.infer

export const IdealResponseInfoSchema = type({
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type IdealResponseInfoSchema = typeof IdealResponseInfoSchema.infer

export const InstallAndroidAppDetailsSchema = type({
  'appId?': type('string').describe('The unique identifier of the app to be installed.'),
  'type?': type("'InstallAndroidApp'").describe('Type of terminal action: Install an Android app.'),
  '+': 'reject',
})

export type InstallAndroidAppDetailsSchema = typeof InstallAndroidAppDetailsSchema.infer

export const InstallAndroidCertificateDetailsSchema = type({
  'certificateId?': type('string').describe(
    'The unique identifier of the certificate to be installed.',
  ),
  'type?': type("'InstallAndroidCertificate'").describe(
    'Type of terminal action: Install an Android certificate.',
  ),
  '+': 'reject',
})

export type InstallAndroidCertificateDetailsSchema =
  typeof InstallAndroidCertificateDetailsSchema.infer

export const InstalledAPKsSchema = type({
  'confirmationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the app was installed.'),
  'packageName?': type('string').describe('The package name of the app.'),
  'versionName?': type('string').describe('The version name of the app.'),
  '+': 'reject',
})

export type InstalledAPKsSchema = typeof InstalledAPKsSchema.infer

export const InteracCardResponseInfoSchema = type({
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type InteracCardResponseInfoSchema = typeof InteracCardResponseInfoSchema.infer

export const InvalidFieldSchema = type({
  message: type('string').describe('Description of the validation error.'),
  name: type('string').describe('The field that has an invalid value.'),
  value: type('string').describe('The invalid value.'),
})

export type InvalidFieldSchema = typeof InvalidFieldSchema.infer

export const JCBInfoSchema = type({
  'midNumber?': type('string')
    .narrow((data, ctx) => [...data].length <= 14 || ctx.mustBe('at most 14 characters'))
    .describe(
      'MID (Merchant ID) number. Required for merchants operating in Japan or merchants operating in Canada, Australia and New Zealand when requesting `gatewayContract` or `paymentDesignatorContract` service levels.Format: 14 numeric characters for Japan, 10 numeric characters for Canada, Australia and New Zealand.',
    ),
  'reuseMidNumber?': type('boolean').describe(
    'Indicates whether the JCB Merchant ID is reused from a previously setup JCB payment method. \nThe default value is **false**.For merchants operating in Japan, this field is required and must be set to **true**.',
  ),
  'serviceLevel?': type("'noContract' | 'gatewayContract' | 'paymentDesignatorContract'").describe(
    'Specifies the service level (settlement type) of this payment method. Required for merchants operating in Japan.\nPossible values:\n* **noContract**: Adyen holds the contract with JCB for merchants operating in Japan or American Express for merchants operating in Canada, Australia and New Zealand.\n* **gatewayContract**: JCB or American Express receives the settlement and handles disputes, then pays out to you or your sub-merchant directly.\n* **paymentDesignatorContract**: Available only for merchants operating in Canada, Australia and New Zealand. Adyen receives the settlement, and handles disputes and payouts.',
  ),
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type JCBInfoSchema = typeof JCBInfoSchema.infer

export const JCBResponseInfoSchema = type({
  'midNumber?': type('string').describe('MID (Merchant ID) number.'),
  'reuseMidNumber?': type('boolean').describe(
    'Indicates whether the JCB Merchant ID is reused from a previously setup JCB payment method.',
  ),
  'serviceLevel?': type('string').describe(
    'Specifies the service level (settlement type) of this payment method.',
  ),
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type JCBResponseInfoSchema = typeof JCBResponseInfoSchema.infer

export const JSONObjectSchema = type({})

export type JSONObjectSchema = typeof JSONObjectSchema.infer

export const JapaneseLocalizedAddressFieldsSchema = type({
  'building?': type('string').describe(
    'The building name, floor, and room number (建物名・階・部屋番号).',
  ),
  city: type('string').describe(
    'The city (市区町村).\n\nRequired for both `ja-Hani` and `ja-Kana` addresses.',
  ),
  'district?': type('string').describe('The town or locality  (町域 / 町名).'),
  line1: type('string').describe(
    'The street address including chōme, block/lot, and house number (丁目・番地・号等).\n\nRequired for both `ja-Hani` and `ja-Kana` addresses.',
  ),
  'postalCode?': type('string').describe(
    'The postal code (郵便番号).\n\nRequired for both `ja-Hani` and `ja-Kana` addresses only when `address.postalCode` is omitted. \nOtherwise, the value in `address.postalCode` is used.',
  ),
  prefecture: type('string').describe(
    'The prefecture, state, or province (都道府県).\n\nRequired for both `ja-Hani` and `ja-Kana` addresses.',
  ),
  '+': 'reject',
})

export type JapaneseLocalizedAddressFieldsSchema = typeof JapaneseLocalizedAddressFieldsSchema.infer

export const JapaneseLocalizedAddressSchema = type({
  fields: JapaneseLocalizedAddressFieldsSchema.describe(
    'The address fields in the specified character set.',
  ),
  script: type("'ja-Kana' | 'ja-Hani'").describe(
    'The character set of the localized address.\n\nPossible values: **ja-Hani**, **ja-Kana**.',
  ),
  '+': 'reject',
})

export type JapaneseLocalizedAddressSchema = typeof JapaneseLocalizedAddressSchema.infer

export const KeySchema = type({
  'identifier?': type('string').describe('The unique identifier of the shared key.'),
  'passphrase?': type('string').describe(
    'The secure passphrase to protect the shared key. Must consist of: \n\n* At least 12 characters.\n\n* At least 1 uppercase letter: `[A-Z]`. \n\n* At least 1 lowercase letter: `[a-z]`. \n\n* At least 1 digit: `[0-9]`. \n\n * At least 1 special character. Limited to the following: `~`, `!`, `@`, `#`, `$`, `%`, `^`, `&`, `*`, `(`, `)`, `_`, `+`, `=`, `}`, `{`, `]`, `[`, `;`, `:`, `?`, `.`, `,`, `>`, `<`. \n\n ',
  ),
  'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The version number of the shared key.',
  ),
  '+': 'reject',
})

export type KeySchema = typeof KeySchema.infer

export const KioskModeSettingsSchema = type({
  'allowedAppsInKioskMode?': type('string[]').describe(
    'List of package names for apps allowed to run in kiosk mode.',
  ),
  'kioskAppOnStartup?': type('string').describe(
    'The package name of the app to launch on startup. This must be one of the apps included in `allowedAppsInKioskMode`.',
  ),
  '+': 'reject',
})

export type KioskModeSettingsSchema = typeof KioskModeSettingsSchema.infer

export const KlarnaInfoSchema = type({
  'autoCapture?': type('boolean').describe(
    'Indicates the status of [Automatic capture](https://docs.adyen.com/online-payments/capture#automatic-capture). Default value: **false**.',
  ),
  disputeEmail: type('string').describe('The email address for disputes.'),
  region: type("'NA' | 'EU' | 'CH' | 'AU'").describe(
    'The region of operation. For example, **NA**, **EU**, **CH**, **AU**.',
  ),
  supportEmail: type('string').describe('The email address of merchant support.'),
  '+': 'reject',
})

export type KlarnaInfoSchema = typeof KlarnaInfoSchema.infer

export const KlarnaResponseInfoSchema = type({
  'autoCapture?': type('boolean').describe(
    'Indicates the status of [Automatic capture](https://docs.adyen.com/online-payments/capture#automatic-capture).',
  ),
  'disputeEmail?': type('string').describe('The email address for disputes.'),
  'region?': type("'AU' | 'CH' | 'EU' | 'NA'").describe('The region of operation.'),
  'supportEmail?': type('string').describe('The email address of merchant support.'),
  '+': 'reject',
})

export type KlarnaResponseInfoSchema = typeof KlarnaResponseInfoSchema.infer

export const PaginationLinksSchema = type({
  first: LinksElementSchema.describe('The first page.'),
  last: LinksElementSchema.describe('The last page.'),
  'next?': LinksElementSchema.describe('The next page. Only present if there is a next page.'),
  'prev?': LinksElementSchema.describe(
    'The previous page. Only present if there is a previous page.',
  ),
  self: LinksElementSchema.describe('The current page.'),
})

export type PaginationLinksSchema = typeof PaginationLinksSchema.infer

export const ListCompanyApiCredentialsResponseSchema = type({
  '_links?': PaginationLinksSchema.describe('Pagination references.'),
  'data?': type(CompanyApiCredentialSchema).array().describe('The list of API credentials.'),
  itemsTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of items.',
  ),
  pagesTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of pages.',
  ),
  '+': 'reject',
})

export type ListCompanyApiCredentialsResponseSchema =
  typeof ListCompanyApiCredentialsResponseSchema.infer

export const ListCompanyResponseSchema = type({
  '_links?': PaginationLinksSchema.describe('Pagination references.'),
  'data?': type(CompanySchema).array().describe('The list of companies.'),
  itemsTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of items.',
  ),
  pagesTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of pages.',
  ),
  '+': 'reject',
})

export type ListCompanyResponseSchema = typeof ListCompanyResponseSchema.infer

export const ListCompanyUsersResponseSchema = type({
  '_links?': PaginationLinksSchema.describe('Pagination references.'),
  'data?': type(CompanyUserSchema).array().describe('The list of users.'),
  itemsTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of items.',
  ),
  pagesTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of pages.',
  ),
  '+': 'reject',
})

export type ListCompanyUsersResponseSchema = typeof ListCompanyUsersResponseSchema.infer

export const ListExternalTerminalActionsResponseSchema = type({
  'data?': type(ExternalTerminalActionSchema).array().describe('The list of terminal actions.'),
  '+': 'reject',
})

export type ListExternalTerminalActionsResponseSchema =
  typeof ListExternalTerminalActionsResponseSchema.infer

export const ListMerchantApiCredentialsResponseSchema = type({
  '_links?': PaginationLinksSchema.describe('Pagination references.'),
  'data?': type(ApiCredentialSchema).array().describe('The list of API credentials.'),
  itemsTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of items.',
  ),
  pagesTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of pages.',
  ),
  '+': 'reject',
})

export type ListMerchantApiCredentialsResponseSchema =
  typeof ListMerchantApiCredentialsResponseSchema.infer

export const MerchantLinksSchema = type({
  'apiCredentials?': LinksElementSchema,
  self: LinksElementSchema.describe('Link to the resource itself.'),
  'users?': LinksElementSchema,
  'webhooks?': LinksElementSchema,
  '+': 'reject',
})

export type MerchantLinksSchema = typeof MerchantLinksSchema.infer

export const MerchantSchema = type({
  '_links?': MerchantLinksSchema.describe('References to resources connected with this merchant.'),
  'captureDelay?': type('string').describe(
    'The [capture delay](https://docs.adyen.com/online-payments/capture#capture-delay) set for the merchant account.\n\nPossible values:\n* **Immediate**\n* **Manual**\n* Number of days from **1** to **29**',
  ),
  'companyId?': type('string').describe(
    'The unique identifier of the company account this merchant belongs to',
  ),
  'dataCenters?': type(DataCenterSchema)
    .array()
    .describe(
      'List of available data centers.\n\nAdyen has several data centers around the world.In the URL that you use for making API requests, we recommend you use the live URL prefix from the data center closest to your shoppers.',
    ),
  'defaultShopperInteraction?': type('string').describe(
    'The default [`shopperInteraction`](https://docs.adyen.com/api-explorer/#/CheckoutService/v68/post/payments__reqParam_shopperInteraction) value used when processing payments through this merchant account.',
  ),
  'description?': type('string').describe(
    'Your description for the merchant account, maximum 300 characters',
  ),
  'id?': type('string').describe('The unique identifier of the merchant account.'),
  'merchantCity?': type('string').describe(
    'The city where the legal entity of this merchant account is registered.',
  ),
  'name?': type('string').describe(
    'The name of the legal entity associated with the merchant account.',
  ),
  'pricingPlan?': type('string').describe(
    "Only applies to merchant accounts managed by Adyen's partners. The name of the pricing plan assigned to the merchant account.",
  ),
  'primarySettlementCurrency?': type('string').describe(
    'The currency of the country where the legal entity of this merchant account is registered. Format: [ISO currency code](https://docs.adyen.com/development-resources/currency-codes). For example, a legal entity based in the United States has USD as the primary settlement currency.',
  ),
  'reference?': type('string').describe('Reference of the merchant account.'),
  'shopWebAddress?': type('string').describe(
    'The URL for the ecommerce website used with this merchant account.',
  ),
  'status?': type('string').describe(
    'The status of the merchant account.\n\nPossible values:\n\n* **PreActive**: The merchant account has been created. Users cannot access the merchant account in the Customer Area. The account cannot process payments.\n* **Active**: Users can access the merchant account in the Customer Area. If the company account is also **Active**, then payment processing and payouts are enabled.\n* **InactiveWithModifications**: Users can access the merchant account in the Customer Area. You cannot process new payments but you can still modify payments, for example issue refunds. You can still receive payouts.\n* **Inactive**: Users can access the merchant account in the Customer Area. Payment processing and payouts are disabled.\n* **Closed**: The account is closed and this cannot be reversed. Users cannot log in. Payment processing and payouts are disabled.',
  ),
  '+': 'reject',
})

export type MerchantSchema = typeof MerchantSchema.infer

export const ListMerchantResponseSchema = type({
  '_links?': PaginationLinksSchema.describe('Pagination references.'),
  'data?': type(MerchantSchema).array().describe('The list of merchant accounts.'),
  itemsTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of items.',
  ),
  pagesTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of pages.',
  ),
  '+': 'reject',
})

export type ListMerchantResponseSchema = typeof ListMerchantResponseSchema.infer

export const UserSchema = type({
  '_links?': LinksSchema.describe('References to resources connected with this user.'),
  'accountGroups?': type('string[]').describe(
    'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
  ),
  'active?': type('boolean').describe('Indicates whether this user is active.'),
  'apps?': type('string[]').describe('Set of apps available to this user'),
  email: type('string').describe('The email address of the user.'),
  id: type('string').describe('The unique identifier of the user.'),
  'name?': NameSchema.describe("The user's full name."),
  roles: type('string[]').describe(
    'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
  ),
  timeZoneCode: type('string').describe(
    'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
  ),
  username: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The username for this user.'),
  '+': 'reject',
})

export type UserSchema = typeof UserSchema.infer

export const ListMerchantUsersResponseSchema = type({
  '_links?': PaginationLinksSchema.describe('Pagination references.'),
  'data?': type(UserSchema).array().describe('The list of users.'),
  itemsTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of items.',
  ),
  pagesTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of pages.',
  ),
  '+': 'reject',
})

export type ListMerchantUsersResponseSchema = typeof ListMerchantUsersResponseSchema.infer

export const StoreLocationSchema = type({
  'city?': type('string').describe('The name of the city.'),
  country: type('string').describe(
    'The two-letter country code in [ISO_3166-1_alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
  ),
  'line1?': type('string').describe('The street address.'),
  'line2?': type('string').describe('Second address line.'),
  'line3?': type('string').describe('Third address line.'),
  'postalCode?': type('string').describe('The postal code.'),
  'stateOrProvince?': type('string').describe(
    'The state or province code as defined in [ISO 3166-2](https://www.iso.org/standard/72483.html). For example, **ON** for Ontario, Canada.\n\nRequired for the following countries:\n - Australia\n- Brazil\n- Canada\n- India\n- Mexico\n- New Zealand\n- United States',
  ),
  '+': 'reject',
})

export type StoreLocationSchema = typeof StoreLocationSchema.infer

export const LocalShopperStatementSchema = type({
  script: type('string').describe(
    'The character set of the local shopper statement.\n\nPossible values: **ja-Hani**, **ja-Kana**.',
  ),
  value: type('string').describe(
    'The localized shopper statement in the specified character set.\n\n* For `ja-Hani` the allowed characters are: Full-width kanji including letters, numbers, and symbols.\n\n* For `ja-Kana` the allowed characters are:\n    * `Half-width katakana`\n    * Letters: `a-z`, `A-Z`\n    * Numbers: `0-9`\n    * Symbols: `!`, `"`, `#`, `$`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `-`, `.`, `/`, `:`, `;`, `<`, `=`, `>`, `?`, `@`, `[`, `\\`, `]`, `^`, `_`, `` ` ``, `{`, `|`, `}`, `~`, `｡`, `｢`, `｣`, `､`, `･`, `ｰ`\n',
  ),
  '+': 'reject',
})

export type LocalShopperStatementSchema = typeof LocalShopperStatementSchema.infer

export const LocalStoreNameSchema = type({
  script: type('string').describe(
    'The character set of the localized store name.\n\nPossible values: **ja-Hani**, **ja-Kana**.',
  ),
  value: type('string').describe(
    'The text of the localized store name in the specified character set.\n* For `ja-Hani` the allowed characters are: Full-width kanji including letters, numbers and symbols.\n\n* For `ja-Kana` the allowed characters are:\n    * Half-width katakana\n    * Letters: `a-z`, `A-Z`\n    * Numbers: `0-9`\n    * Symbols: `-`,`ｰ`,`･`,`.`\n',
  ),
  '+': 'reject',
})

export type LocalStoreNameSchema = typeof LocalStoreNameSchema.infer

export const LocalizedInformationSchema = type({
  localShopperStatement: type(LocalShopperStatementSchema)
    .array()
    .describe(
      'An array of local shopper statements. Card schemes use this in the bank statement.\n\nFor Japan local shopper statements in both ja-Hani and ja-Kana are required.',
    ),
  'localStoreName?': type(LocalStoreNameSchema)
    .array()
    .describe(
      'An array of localized store names. Used for payment method onboarding in Japan.\n\nPossible scripts: **ja-Hani**, **ja-Kana**.',
    ),
  'localizedAddress?': type(
    type(JapaneseLocalizedAddressSchema).and({ script: "'ja-Kana' | 'ja-Hani'" }),
  )
    .array()
    .describe(
      'An array of localized addresses. Used for payment method onboarding in Japan.\n\nThe `script` of each address selects which fields it carries, so each locale sends the fields its addresses have.\n\nFor Japanese stores, both **ja-Hani** and **ja-Kana** addresses are required.',
    ),
  '+': 'reject',
})

export type LocalizedInformationSchema = typeof LocalizedInformationSchema.infer

export const StoreSplitConfigurationSchema = type({
  'balanceAccountId?': type('string').describe(
    'The [unique identifier of the balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balanceAccounts/{id}__queryParam_id) to which the split amount must be booked, depending on the defined [split logic](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/_merchantId_/splitConfigurations#request-rules-splitLogic).',
  ),
  'splitConfigurationId?': type('string').describe(
    'The unique identifier of the [split configuration profile](https://docs.adyen.com/platforms/automatic-split-configuration/create-split-configuration/).',
  ),
  '+': 'reject',
})

export type StoreSplitConfigurationSchema = typeof StoreSplitConfigurationSchema.infer

export const SubMerchantDataSchema = type({
  email: type('string')
    .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters'))
    .describe("The email associated with the sub-merchant's account."),
  id: type('string').describe(
    'A unique identifier that you create for the sub-merchant, used by schemes to identify the sub-merchant.\n* Format: Alphanumeric\n* Maximum length: 15 characters',
  ),
  mcc: type('string').describe(
    "The sub-merchant's 4-digit Merchant Category Code (MCC).\n* Format: Numeric\n* Fixed length: 4 digits",
  ),
  name: type('string').describe(
    'The name of the sub-merchant. Based on scheme specifications, this value will overwrite the shopper statement that will appear in the card statement.\n* Format: Alphanumeric\n* Maximum length: 22 characters',
  ),
  '+': 'reject',
})

export type SubMerchantDataSchema = typeof SubMerchantDataSchema.infer

export const StoreSchema = type({
  '_links?': LinksSchema.describe('Reference to resources connected with the store.'),
  'address?': StoreLocationSchema.describe('The address of the store.'),
  'businessLineIds?': type('string[]').describe(
    'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businesslines__resParam_id) that the store is associated with.\n If not specified, the business line of the merchant account is used. Required when there are multiple business lines under the merchant account.',
  ),
  'description?': type('string').describe('The description of the store.'),
  'externalReferenceId?': type('string').describe(
    'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
  ),
  'id?': type('string').describe(
    'The unique identifier of the store. This value is generated by Adyen.',
  ),
  'localizedInformation?': LocalizedInformationSchema.describe(
    'The localized information of the store.',
  ),
  'merchantId?': type('string').describe(
    'The unique identifier of the merchant account that the store belongs to.',
  ),
  'phoneNumber?': type('string').describe(
    "The phone number of the store, including '+' and country code in the [E.164](https://en.wikipedia.org/wiki/E.164) format.",
  ),
  'reference?': type('string').describe(
    'A reference to recognize the store by. Also known as the store code.\n Allowed characters: lowercase and uppercase letters without diacritics, numbers 0 through 9, hyphen (-), and underscore (_)',
  ),
  'shopperStatement?': type('string').describe(
    "The store name shown on the shopper's bank or credit card statement and on the shopper receipt.",
  ),
  'splitConfiguration?': StoreSplitConfigurationSchema.describe(
    'Rules for Adyen for Platforms merchants to split the transaction amount and fees.',
  ),
  'status?': type("'active' | 'closed' | 'inactive'").describe(
    'The status of the store. Possible values are:\n\n- **active**. This value is assigned automatically when a store is created. \n- **inactive**. The terminals under the store are blocked from accepting new transactions, but capturing outstanding transactions is still possible.\n- **closed**. This status is irreversible. The terminals under the store are reassigned to the merchant inventory.',
  ),
  'subMerchantData?': SubMerchantDataSchema.describe(
    'The sub-merchant data relevant for registered payment facilitators transacting on standalone terminals.',
  ),
  '+': 'reject',
})

export type StoreSchema = typeof StoreSchema.infer

export const ListStoresResponseSchema = type({
  '_links?': PaginationLinksSchema.describe('Pagination references.'),
  'data?': type(StoreSchema).array().describe('List of stores'),
  itemsTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of items.',
  ),
  pagesTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of pages.',
  ),
  '+': 'reject',
})

export type ListStoresResponseSchema = typeof ListStoresResponseSchema.infer

export const TerminalReassignmentTargetSchema = type({
  'companyId?': type('string').describe(
    'The unique identifier of the company account to which the terminal is reassigned.',
  ),
  inventory: type('boolean').describe(
    'Indicates if the terminal is reassigned to the inventory of the merchant account.\n- If **true**, the terminal is in the inventory of the merchant account and cannot process transactions.\n- If **false**, the terminal is reassigned directly to the merchant account and can process transactions.',
  ),
  'merchantId?': type('string').describe(
    'The unique identifier of the merchant account to which the terminal is reassigned.',
  ),
  'storeId?': type('string').describe(
    'The unique identifier of the store to which the terminal is reassigned.',
  ),
  '+': 'reject',
})

export type TerminalReassignmentTargetSchema = typeof TerminalReassignmentTargetSchema.infer

export const TerminalAssignmentSchema = type({
  companyId: type('string').describe(
    'The unique identifier of the company account to which terminal is assigned.',
  ),
  'merchantId?': type('string').describe(
    'The unique identifier of the merchant account to which terminal is assigned.',
  ),
  'reassignmentTarget?': TerminalReassignmentTargetSchema.describe(
    'Indicates where the terminal is in the process of being reassigned to.',
  ),
  status: type("'boarded' | 'deployed' | 'inventory' | 'reassignmentInProgress'").describe(
    'The status of the reassignment. Possible values: \n * `reassignmentInProgress`: the terminal was boarded and is now scheduled to remove the configuration. Wait for the terminal to synchronize with the Adyen platform.\n * `deployed`: the terminal is deployed and reassigned. \n * `inventory`: the terminal is in inventory and cannot process transactions. \n * `boarded`: the terminal is boarded to a store, or a merchant account representing a store, and can process transactions. \n',
  ),
  'storeId?': type('string').describe(
    'The unique identifier of the store to which terminal is assigned.',
  ),
  '+': 'reject',
})

export type TerminalAssignmentSchema = typeof TerminalAssignmentSchema.infer

export const TerminalConnectivityBluetoothSchema = type({
  'ipAddress?': type('string').describe("The terminal's Bluetooth IP address."),
  'macAddress?': type('string').describe("The terminal's Bluetooth MAC address."),
  '+': 'reject',
})

export type TerminalConnectivityBluetoothSchema = typeof TerminalConnectivityBluetoothSchema.infer

export const TerminalConnectivityCellularSchema = type({
  'iccid?': type('string').describe(
    'The integrated circuit card identifier (ICCID) of the primary SIM card in the terminal.',
  ),
  'iccid2?': type('string').describe(
    'The integrated circuit card identifier (ICCID) of the secondary SIM card in the terminal, typically used for a [third-party SIM card](https://docs.adyen.com/point-of-sale/design-your-integration/network-and-connectivity/cellular-failover/#using-a-third-party-sim-card).',
  ),
  'status?': type(
    "'activated' | 'deactivated' | 'deprecated' | 'inventory' | 'readyForActivation'",
  ).describe(
    'On a terminal that supports 3G or 4G connectivity, indicates the status of the primary SIM card in the terminal.',
  ),
  '+': 'reject',
})

export type TerminalConnectivityCellularSchema = typeof TerminalConnectivityCellularSchema.infer

export const TerminalConnectivityEthernetSchema = type({
  'ipAddress?': type('string').describe("The terminal's ethernet IP address."),
  'linkNegotiation?': type('string').describe(
    'The ethernet link negotiation that the terminal uses.',
  ),
  'macAddress?': type('string').describe("The terminal's ethernet MAC address."),
  '+': 'reject',
})

export type TerminalConnectivityEthernetSchema = typeof TerminalConnectivityEthernetSchema.infer

export const TerminalConnectivityWifiSchema = type({
  'ipAddress?': type('string').describe("The terminal's IP address in the Wi-Fi network."),
  'macAddress?': type('string').describe("The terminal's MAC address in the Wi-Fi network."),
  'ssid?': type('string').describe(
    'The SSID of the Wi-Fi network that the terminal is connected to.',
  ),
  '+': 'reject',
})

export type TerminalConnectivityWifiSchema = typeof TerminalConnectivityWifiSchema.infer

export const TerminalConnectivitySchema = type({
  'bluetooth?': TerminalConnectivityBluetoothSchema,
  'cellular?': TerminalConnectivityCellularSchema,
  'ethernet?': TerminalConnectivityEthernetSchema,
  'wifi?': TerminalConnectivityWifiSchema,
  '+': 'reject',
})

export type TerminalConnectivitySchema = typeof TerminalConnectivitySchema.infer

export const TerminalSchema = type({
  'assignment?': TerminalAssignmentSchema.describe(
    'Indicates the account level to which the terminal is assigned, the [assignment status](https://docs.adyen.com/point-of-sale/automating-terminal-management/assign-terminals-api), and where the terminals is in the process of being reassigned to.',
  ),
  'cloudDeviceApiEndpoint?': type('string').describe(
    'The [regional base URL](https://docs.adyen.com/api-explorer/terminal-api/1/overview#endpoints-for-cloud-communications) to use for sending Terminal API requests when using cloud communications.',
  ),
  'connectivity?': TerminalConnectivitySchema.describe(
    'Information about bluetooth, cellular, ethernet and wifi connectivity for the terminal.',
  ),
  'countryCode?': type('string').describe(
    'The country code of the country where the terminal is located.',
  ),
  'firmwareVersion?': type('string').describe(
    'The software release currently in use on the terminal.',
  ),
  'id?': type('string').describe('The unique identifier of the terminal.'),
  'installedAPKs?': type(InstalledAPKsSchema)
    .array()
    .describe('A list of Android apps installed on the terminal.'),
  'lastActivityAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Date and time of the last activity on the terminal. Not included when the last activity was more than 14 days ago.',
  ),
  'lastTransactionAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Date and time of the last transaction on the terminal. Not included when the last transaction was more than 14 days ago.',
  ),
  'model?': type('string').describe('The model name of the terminal.'),
  'restartLocalTime?': type('string').describe(
    'The exact time of the terminal reboot, in the timezone of the terminal in **HH:mm** format.',
  ),
  'serialNumber?': type('string').describe('The serial number of the terminal.'),
  '+': 'reject',
})

export type TerminalSchema = typeof TerminalSchema.infer

export const ListTerminalsResponseSchema = type({
  '_links?': PaginationLinksSchema.describe('Pagination references.'),
  'data?': type(TerminalSchema).array().describe('The list of terminals and their details.'),
  itemsTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of items.',
  ),
  pagesTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of pages.',
  ),
  '+': 'reject',
})

export type ListTerminalsResponseSchema = typeof ListTerminalsResponseSchema.infer

export const WebhookLinksSchema = type({
  'company?': LinksElementSchema.describe(
    'The company account that the webhook is configured for. Only present for company-level webhooks.',
  ),
  generateHmac: LinksElementSchema.describe('Generate an HMAC key.'),
  'merchant?': LinksElementSchema.describe(
    'The merchant account that the webhook is configured for. Only present for merchant-level webhooks.',
  ),
  self: LinksElementSchema.describe('Link to the resource itself.'),
  testWebhook: LinksElementSchema.describe('Test the webhook setup.'),
  '+': 'reject',
})

export type WebhookLinksSchema = typeof WebhookLinksSchema.infer

export const WebhookSchema = type({
  '_links?': WebhookLinksSchema.describe('References to resources connected with this webhook.'),
  'acceptsExpiredCertificate?': type('boolean').describe(
    'Indicates if expired SSL certificates are accepted. Default value: **false**.',
  ),
  'acceptsSelfSignedCertificate?': type('boolean').describe(
    'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
  ),
  'acceptsUntrustedRootCertificate?': type('boolean').describe(
    'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
  ),
  'accountReference?': type('string').describe('Reference to the account the webook is set on.'),
  active: type('boolean').describe(
    'Indicates if the webhook configuration is active. The field must be **true** for you to receive webhooks about events related an account.',
  ),
  'additionalSettings?': AdditionalSettingsResponseSchema.describe(
    'Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional settings](https://docs.adyen.com/development-resources/webhooks/additional-settings).',
  ),
  'certificateAlias?': type('string').describe(
    'The alias of our SSL certificate. When you receive a notification from us, the alias from the HMAC signature will match this alias.',
  ),
  communicationFormat: type("'http' | 'json' | 'soap'").describe(
    'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
  ),
  'description?': type('string').describe('Your description for this webhook configuration.'),
  'encryptionProtocol?': type("'HTTP' | 'TLSv1.2' | 'TLSv1.3'").describe(
    'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
  ),
  'filterMerchantAccountType?': type(
    "'allAccounts' | 'excludeAccounts' | 'includeAccounts'",
  ).describe(
    'Shows how merchant accounts are included in company-level webhooks. Possible values:\n* **includeAccounts**\n* **excludeAccounts**\n* **allAccounts**: Includes all merchant accounts, and does not require specifying `filterMerchantAccounts`.',
  ),
  'filterMerchantAccounts?': type('string[]').describe(
    'A list of merchant account names that are included or excluded from receiving the webhook. Inclusion or exclusion is based on the value defined for `filterMerchantAccountType`.\n\nRequired if `filterMerchantAccountType` is either:\n* **includeAccounts**\n* **excludeAccounts**\n\nNot needed for `filterMerchantAccountType`: **allAccounts**.',
  ),
  'hasError?': type('boolean').describe(
    'Indicates if the webhook configuration has errors that need troubleshooting. If the value is **true**, troubleshoot the configuration using the [testing endpoint](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookid}/test).',
  ),
  'hasPassword?': type('boolean').describe('Indicates if the webhook is password protected.'),
  'hmacKeyCheckValue?': type('string').describe(
    'The [checksum](https://en.wikipedia.org/wiki/Key_checksum_value) of the HMAC key generated for this webhook. You can use this value to uniquely identify the HMAC key configured for this webhook.',
  ),
  'id?': type('string').describe('Unique identifier for this webhook.'),
  'networkType?': type("'local' | 'public'").describe(
    'Network type for Terminal API details webhooks.',
  ),
  'populateSoapActionHeader?': type('boolean').describe(
    'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
  ),
  type: type('string').describe(
    'The type of webhook. Possible values are:\n\n- **standard**\n- **account-settings-notification**\n- **banktransfer-notification**\n- **boletobancario-notification**\n- **directdebit-notification**\n- **ach-notification-of-change-notification**\n- **direct-debit-notice-of-change-notification**\n- **pending-notification**\n- **ideal-notification**\n- **ideal-pending-notification**\n- **report-notification**\n- **terminal-api-notification**\n- **terminal-settings**\n- **terminal-boarding**\n\nFind out more about [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes) and [other types of webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#other-webhooks).',
  ),
  url: type('string').describe(
    'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
  ),
  'username?': type('string').describe('Username to access the webhook URL.'),
  '+': 'reject',
})

export type WebhookSchema = typeof WebhookSchema.infer

export const ListWebhooksResponseSchema = type({
  '_links?': PaginationLinksSchema.describe('Pagination references.'),
  'accountReference?': type('string').describe('Reference to the account.'),
  'data?': type(WebhookSchema)
    .array()
    .describe('The list of webhooks configured for this account.'),
  itemsTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of items.',
  ),
  pagesTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of pages.',
  ),
  '+': 'reject',
})

export type ListWebhooksResponseSchema = typeof ListWebhooksResponseSchema.infer

export const LocalizationSchema = type({
  'language?': type('string').describe('Language of the terminal.'),
  'secondaryLanguage?': type('string').describe('Secondary language of the terminal.'),
  'timezone?': type('string').describe('The time zone of the terminal.'),
  '+': 'reject',
})

export type LocalizationSchema = typeof LocalizationSchema.infer

export const LogoSchema = type({
  'data?': type('string')
    .narrow((data, ctx) => [...data].length <= 350000 || ctx.mustBe('at most 350000 characters'))
    .describe(
      'The image file, converted to a Base64-encoded string, of the logo to be shown on the terminal.',
    ),
  '+': 'reject',
})

export type LogoSchema = typeof LogoSchema.infer

export const MCResponseInfoSchema = type({
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type MCResponseInfoSchema = typeof MCResponseInfoSchema.infer

export const MaestroResponseInfoSchema = type({
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type MaestroResponseInfoSchema = typeof MaestroResponseInfoSchema.infer

export const MaestroUSAResponseInfoSchema = type({
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type MaestroUSAResponseInfoSchema = typeof MaestroUSAResponseInfoSchema.infer

export const MeApiCredentialSchema = type({
  '_links?': ApiCredentialLinksSchema.describe(
    'References to resources linked to the API credential.',
  ),
  active: type('boolean').describe(
    'Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration.',
  ),
  allowedIpAddresses: type('string[]').describe(
    'List of IP addresses from which your client can make requests.\n\nIf the list is empty, we allow requests from any IP.\nIf the list is not empty and we get a request from an IP which is not on the list, you get a security error.',
  ),
  'allowedOrigins?': type(AllowedOriginSchema)
    .array()
    .describe(
      'List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential.',
    ),
  clientKey: type('string').describe(
    'Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations.',
  ),
  'companyName?': type('string').describe('Name of the company linked to the API credential.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Description of the API credential.'),
  id: type('string').describe('Unique identifier of the API credential.'),
  roles: type('string[]').describe(
    'List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential.',
  ),
  'subjectDN?': type('string').describe('The subject DN of the certificate issued by Adyen.'),
  username: type('string').describe(
    'The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**.',
  ),
  '+': 'reject',
})

export type MeApiCredentialSchema = typeof MeApiCredentialSchema.infer

export const MealVoucherFRInfoSchema = type({
  conecsId: type('string').describe('Meal Voucher conecsId. Format: digits only'),
  siret: type('string')
    .narrow((data, ctx) => [...data].length === 14 || ctx.mustBe('exactly 14 characters'))
    .describe('Meal Voucher siret. Format: 14 digits.'),
  subTypes: type('string[]').describe(
    'The list of additional payment methods. Allowed values: **mealVoucher_FR_endenred**, **mealVoucher_FR_groupeup**, **mealVoucher_FR_natixis**, **mealVoucher_FR_sodexo**.',
  ),
  '+': 'reject',
})

export type MealVoucherFRInfoSchema = typeof MealVoucherFRInfoSchema.infer

export const MealVoucherFRResponseInfoSchema = type({
  'conecsId?': type('string').describe('Meal Voucher conecsId.'),
  'siret?': type('string').describe('Meal Voucher siret.'),
  'subTypes?': type('string[]').describe('The list of additional payment methods.'),
  '+': 'reject',
})

export type MealVoucherFRResponseInfoSchema = typeof MealVoucherFRResponseInfoSchema.infer

export const MinorUnitsMonetaryValueSchema = type({
  'amount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The transaction amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
  ),
  'currencyCode?': type('string').describe(
    'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
  ),
  '+': 'reject',
})

export type MinorUnitsMonetaryValueSchema = typeof MinorUnitsMonetaryValueSchema.infer

export const MotoSchema = type({
  'enableMoto?': type('boolean').describe('Enable MOTO transactions.'),
  'maxAmount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum amount for MOTO transactions. You need to set the currency for this amount using the [`standalone.currencyCode`](https://docs.adyen.com/api-explorer/Management/1/patch/companies/(companyId)/terminalSettings#request-standalone-currencyCode) parameter. Do not enable standalone, unless you are using a standalone solution.',
  ),
  '+': 'reject',
})

export type MotoSchema = typeof MotoSchema.infer

export const Name2Schema = type({
  'firstName?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('The first name.'),
  'lastName?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('The last name.'),
  '+': 'reject',
})

export type Name2Schema = typeof Name2Schema.infer

export const NotificationUrlSchema = type({
  'localUrls?': type(UrlSchema)
    .array()
    .describe('One or more local URLs to send notifications to when using Terminal API.'),
  'publicUrls?': type(UrlSchema)
    .array()
    .describe('One or more public URLs to send notifications to when using Terminal API.'),
  '+': 'reject',
})

export type NotificationUrlSchema = typeof NotificationUrlSchema.infer

export const NotificationSchema = type({
  'category?': type("'SaleWakeUp' | 'KeyPressed' | ''").describe(
    'The type of event notification sent when you select the notification button.',
  ),
  'details?': type('string').describe(
    'The text shown in the prompt which opens when you select the notification button. For example, the description of the input box for pay-at-table.',
  ),
  'enabled?': type('boolean').describe(
    'Enables sending event notifications either by pressing the Confirm key on terminals with a keypad or by tapping the event notification button on the terminal screen.',
  ),
  'showButton?': type('boolean').describe(
    'Shows or hides the event notification button on the screen of terminal models that have a keypad.',
  ),
  'title?': type('string').describe('The name of the notification button on the terminal screen.'),
  '+': 'reject',
})

export type NotificationSchema = typeof NotificationSchema.infer

export const NexoSchema = type({
  'displayUrls?': NotificationUrlSchema.describe(
    'The list of local and public URLs to send display notifications to when using Terminal API.',
  ),
  'encryptionKey?': KeySchema.describe(
    'The key you share with Adyen to secure local communications when using Terminal API.',
  ),
  'eventUrls?': EventUrlSchema.describe(
    'The list of local and public URLs to send event notifications to when using Terminal API.',
  ),
  'nexoEventUrls?': type('string[]').describe(
    'One or more URLs to send event messages to when using Terminal API.',
  ),
  'notification?': NotificationSchema.describe(
    'Configures sending event notifications by pressing a button on a terminal, for example used for pay-at-table.',
  ),
  '+': 'reject',
})

export type NexoSchema = typeof NexoSchema.infer

export const NyceInfoSchema = type({
  'processingType?': type("'billpay' | 'ecom' | 'pos'").describe(
    'The type of transactions processed over this payment method. The recommended usage is to not specify a processing type. We then set up the payment method to process all transaction types. \n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
  ),
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type NyceInfoSchema = typeof NyceInfoSchema.infer

export const NyceResponseInfoSchema = type({
  'networkProcessingMode?': type("'auth' | 'sale'").describe(
    'Indicates the processing flow for the payment method. Possible values:\n- **auth**: If you have not [configured automatic capture](https://docs.adyen.com/online-payments/capture#types-of-capture) for the transaction, you must manually capture the funds. \n- **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction, together with authorization.\n',
  ),
  'processingType?': type("'billpay' | 'ecom' | 'pos'").describe(
    'The type of transactions processed over this payment method.\n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
  ),
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type NyceResponseInfoSchema = typeof NyceResponseInfoSchema.infer

export const NyceUpdateInfoSchema = type({
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type NyceUpdateInfoSchema = typeof NyceUpdateInfoSchema.infer

export const OfflineProcessingSchema = type({
  'chipFloorLimit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum offline transaction amount for chip cards, in the processing currency and specified in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
  ),
  '+': 'reject',
})

export type OfflineProcessingSchema = typeof OfflineProcessingSchema.infer

export const OpiSchema = type({
  'enablePayAtTable?': type('boolean').describe('Indicates if Pay at table is enabled.'),
  'payAtTableStoreNumber?': type('string').describe('The store number to use for Pay at Table.'),
  'payAtTableURL?': type('string').describe(
    'The URL and port number used for Pay at Table communication.',
  ),
  '+': 'reject',
})

export type OpiSchema = typeof OpiSchema.infer

export const OrderItemSchema = type({
  'id?': type('string').describe('The unique identifier of the product.'),
  'installments?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of installments for the specified product `id`.'),
  'name?': type('string').describe('The name of the product.'),
  'quantity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of items with the specified product `id` included in the order.',
  ),
  '+': 'reject',
})

export type OrderItemSchema = typeof OrderItemSchema.infer

export const PasscodesSchema = type({
  'adminMenuPin?': type('string')
    .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters'))
    .describe('The passcode for the Admin menu and the Settings menu.'),
  'refundPin?': type('string')
    .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters'))
    .describe('The passcode for referenced and unreferenced refunds on standalone terminals.'),
  'screenLockPin?': type('string')
    .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
    .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters'))
    .describe('The passcode to unlock the terminal screen after a timeout.'),
  'txMenuPin?': type('string')
    .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters'))
    .describe('The passcode for the Transactions menu.'),
  '+': 'reject',
})

export type PasscodesSchema = typeof PasscodesSchema.infer

export const PayAtTableSchema = type({
  'authenticationMethod?': type("'MAGSWIPE' | 'MKE'").describe(
    'Allowed authentication methods: Magswipe, Manual Entry.',
  ),
  'enablePayAtTable?': type('boolean').describe('Enable Pay at table.'),
  'paymentInstrument?': type("'Cash' | 'Card' | null").describe(
    'Sets the allowed payment instrument for Pay at table transactions.  Can be: **cash** or **card**. If not set, the terminal presents both options.',
  ),
  '+': 'reject',
})

export type PayAtTableSchema = typeof PayAtTableSchema.infer

export const PayByBankPlaidInfoSchema = type({
  'logo?': type('string').describe(
    'Merchant logo (max. size 150kB). Format: Base64-encoded string.',
  ),
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type PayByBankPlaidInfoSchema = typeof PayByBankPlaidInfoSchema.infer

export const PayByBankPlaidResponseInfoSchema = type({
  'logo?': type('string').describe('Merchant logo'),
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type PayByBankPlaidResponseInfoSchema = typeof PayByBankPlaidResponseInfoSchema.infer

export const PayByBankPlaidUpdateInfoSchema = type({
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type PayByBankPlaidUpdateInfoSchema = typeof PayByBankPlaidUpdateInfoSchema.infer

export const PayMeInfoSchema = type({
  displayName: type('string').describe('Merchant display name'),
  logo: type('string').describe('Merchant logo. Format: Base64-encoded string.'),
  supportEmail: type('string').describe('The email address of merchant support.'),
  '+': 'reject',
})

export type PayMeInfoSchema = typeof PayMeInfoSchema.infer

export const PayMeResponseInfoSchema = type({
  'displayName?': type('string').describe('Merchant display name'),
  'logo?': type('string').describe('Merchant logo. Format: Base64-encoded string.'),
  'supportEmail?': type('string').describe('The email address of merchant support.'),
  '+': 'reject',
})

export type PayMeResponseInfoSchema = typeof PayMeResponseInfoSchema.infer

export const PayPalInfoSchema = type({
  'directCapture?': type('boolean').describe(
    'Indicates if direct (immediate) capture for PayPal is enabled. If set to **true**, this setting overrides the [capture](https://docs.adyen.com/online-payments/capture) settings of your merchant account. Default value: **true**.',
  ),
  payerId: type('string')
    .narrow((data, ctx) => [...data].length === 13 || ctx.mustBe('exactly 13 characters'))
    .describe(
      'PayPal Merchant ID. Character length and limitations: 13 single-byte alphanumeric characters.',
    ),
  subject: type('string').describe('Your business email address.'),
  '+': 'reject',
})

export type PayPalInfoSchema = typeof PayPalInfoSchema.infer

export const PayPalResponseInfoSchema = type({
  'directCapture?': type('boolean').describe(
    'Indicates if direct (immediate) capture for PayPal is enabled. If set to **true**, this setting overrides the [capture](https://docs.adyen.com/online-payments/capture) settings of your merchant account. Default value: **true**.',
  ),
  'payerId?': type('string')
    .narrow((data, ctx) => [...data].length === 13 || ctx.mustBe('exactly 13 characters'))
    .describe(
      'PayPal Merchant ID. Character length and limitations: 13 single-byte alphanumeric characters.',
    ),
  'subject?': type('string').describe('Your business email address.'),
  '+': 'reject',
})

export type PayPalResponseInfoSchema = typeof PayPalResponseInfoSchema.infer

export const PayToInfoSchema = type({
  merchantName: type('string').describe('Merchant name displayed to the shopper in the Agreements'),
  payToPurpose: type('string').describe(
    'Represents the purpose of the Agreements created, it relates to the business type\n**Allowed values**: mortgage, utility, loan, gambling, retail, salary, personal, government, pension, tax, other',
  ),
  '+': 'reject',
})

export type PayToInfoSchema = typeof PayToInfoSchema.infer

export const PayToResponseInfoSchema = type({
  'merchantName?': type('string').describe(
    'Merchant name displayed to the shopper in the Agreements',
  ),
  'payToPurpose?': type('string').describe(
    'Represents the purpose of the Agreements created, it relates to the business type\n**Allowed values**: mortgage, utility, loan, gambling, retail, salary, personal, government, pension, tax, other',
  ),
  '+': 'reject',
})

export type PayToResponseInfoSchema = typeof PayToResponseInfoSchema.infer

export const PaymentSchema = type({
  'contactlessCurrency?': type('string')
    .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
    .describe(
      'The default currency for contactless payments on the payment terminal, in three-letter [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code format.\n\nContact Adyen before you update this setting for the first time. To enable you to change the contactless currency, we first need to check if you meet the compliance requirements.',
    ),
  'hideMinorUnitsInCurrencies?': type('string[]').describe(
    'Hides the minor units for the listed [ISO currency codes](https://en.wikipedia.org/wiki/ISO_4217).',
  ),
  '+': 'reject',
})

export type PaymentSchema = typeof PaymentSchema.infer

export const PixResponseInfoSchema = type({
  'allowRecurring?': type('boolean').describe(
    'Indicates whether the Pix payment method is set up as Pix Recurring (Pix Automático) instead of standard Pix.',
  ),
  'allowPayByBank?': type('boolean').describe(
    'Indicates whether the Pix payment method is set up as Pix Pay by Bank instead of standard Pix.',
  ),
  '+': 'reject',
})

export type PixResponseInfoSchema = typeof PixResponseInfoSchema.infer

export const PulseResponseInfoSchema = type({
  'networkProcessingMode?': type("'auth' | 'sale'").describe(
    'Indicates the processing flow for the payment method. Possible values:\n- **auth**: If you have not [configured automatic capture](https://docs.adyen.com/online-payments/capture#types-of-capture) for the transaction, you must manually capture the funds. \n- **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction, together with authorization.\n',
  ),
  'processingType?': type("'billpay' | 'ecom' | 'pos'").describe(
    'The type of transactions processed over this payment method.\n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
  ),
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type PulseResponseInfoSchema = typeof PulseResponseInfoSchema.infer

export const SepaDirectDebitResponseInfoSchema = type({
  'creditorId?': type('string').describe('Creditor id'),
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type SepaDirectDebitResponseInfoSchema = typeof SepaDirectDebitResponseInfoSchema.infer

export const SodexoResponseInfoSchema = type({
  'merchantContactPhone?': type('string').describe('Sodexo merchantContactPhone'),
  '+': 'reject',
})

export type SodexoResponseInfoSchema = typeof SodexoResponseInfoSchema.infer

export const SofortResponseInfoSchema = type({
  'currencyCode?': type('string').describe('Sofort currency code. For example, **EUR**.'),
  'logo?': type('string').describe('Sofort logo. Format: Base64-encoded string.'),
  '+': 'reject',
})

export type SofortResponseInfoSchema = typeof SofortResponseInfoSchema.infer

export const StarResponseInfoSchema = type({
  'networkProcessingMode?': type("'auth' | 'sale'").describe(
    'Indicates the processing flow for the payment method. Possible values:\n- **auth**: If you have not [configured automatic capture](https://docs.adyen.com/online-payments/capture#types-of-capture) for the transaction, you must manually capture the funds. \n- **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction, together with authorization.\n',
  ),
  'processingType?': type("'billpay' | 'ecom' | 'pos'").describe(
    'The type of transactions processed over this payment method.\n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
  ),
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type StarResponseInfoSchema = typeof StarResponseInfoSchema.infer

export const SvsResponseInfoSchema = type({
  'authorisationMid?': type('string').describe(
    'The merchant ID (MID) that the acquirer recognizes you by.',
  ),
  'currencyCode?': type('string').describe(
    'The three-character ISO currency code, example **USD**',
  ),
  '+': 'reject',
})

export type SvsResponseInfoSchema = typeof SvsResponseInfoSchema.infer

export const SwishResponseInfoSchema = type({
  'swishNumber?': type('string')
    .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'))
    .describe('Swish number. Format: 10 digits without spaces. For example, **1231111111**.'),
  '+': 'reject',
})

export type SwishResponseInfoSchema = typeof SwishResponseInfoSchema.infer

export const TicketResponseInfoSchema = type({
  'requestorId?': type('string').describe('Ticket requestorId'),
  '+': 'reject',
})

export type TicketResponseInfoSchema = typeof TicketResponseInfoSchema.infer

export const TwintResponseInfoSchema = type({
  'logo?': type('string').describe('Twint logo. Format: Base64-encoded string.'),
  '+': 'reject',
})

export type TwintResponseInfoSchema = typeof TwintResponseInfoSchema.infer

export const ValuelinkResponseInfoSchema = type({
  'alternateMerchantNumber?': type('string').describe('Alternate Merchant Number'),
  'authorisationMid?': type('string').describe('Authorisation Mid'),
  'pinSupport?': type("'PIN' | 'NO PIN'").describe('PIN Support. For ecommerce, PIN is required.'),
  'terminalId?': type('string').describe('Terminal ID'),
  '+': 'reject',
})

export type ValuelinkResponseInfoSchema = typeof ValuelinkResponseInfoSchema.infer

export const VippsResponseInfoSchema = type({
  'logo?': type('string').describe('Vipps logo. Format: Base64-encoded string.'),
  'subscriptionCancelUrl?': type('string').describe(
    'Vipps subscription cancel url (required in case of [recurring payments](https://docs.adyen.com/online-payments/tokenization))',
  ),
  '+': 'reject',
})

export type VippsResponseInfoSchema = typeof VippsResponseInfoSchema.infer

export const VisaResponseInfoSchema = type({
  'transactionDescription?': TransactionDescriptionResponseInfoSchema.describe(
    'Information regarding the transaction description.',
  ),
  '+': 'reject',
})

export type VisaResponseInfoSchema = typeof VisaResponseInfoSchema.infer

export const WeChatPayResponseInfoSchema = type({
  'contactPersonName?': type('string').describe(
    'The name of the contact person from merchant support.',
  ),
  'email?': type('string').describe('The email address of merchant support.'),
  '+': 'reject',
})

export type WeChatPayResponseInfoSchema = typeof WeChatPayResponseInfoSchema.infer

export const WeChatPayPosResponseInfoSchema = type({
  'contactPersonName?': type('string').describe(
    'The name of the contact person from merchant support.',
  ),
  'email?': type('string').describe('The email address of merchant support.'),
  '+': 'reject',
})

export type WeChatPayPosResponseInfoSchema = typeof WeChatPayPosResponseInfoSchema.infer

export const PaymentMethodSchema = type({
  'accel?': AccelResponseInfoSchema.describe('**accel** details'),
  'affirm?': AffirmResponseInfoSchema.describe('**affirm** details'),
  'afterpayTouch?': AfterpayTouchResponseInfoSchema.describe('**afterpaytouch** details'),
  'alipayPlus?': AlipayPlusResponseInfoSchema.describe('**alipay_plus** details'),
  'allowed?': type('boolean').describe(
    'Indicates whether receiving payments is allowed. This value is set to **true** by Adyen after screening your merchant account.',
  ),
  'amex?': AmexResponseInfoSchema.describe('**amex** details'),
  'ancv?': AncvResponseInfoSchema.describe('**ancv** details'),
  'applePay?': ApplePayResponseInfoSchema.describe('**applepay** details'),
  'associatedPaymentMethods?': type(AssociatedPaymentMethodSchema)
    .array()
    .describe('Payment methods that were also updated as part of an associated transition.'),
  'bcmc?': BcmcResponseInfoSchema.describe('**bcmc** (Bancontact) details'),
  'boncard?': BoncardResponseInfoSchema.describe('**boncard** details'),
  'businessLineId?': type('string').describe(
    'The unique identifier of the business line. Required if you are a [platform model](https://docs.adyen.com/platforms).',
  ),
  'carnet?': CarnetResponseInfoSchema.describe('**carnet** details'),
  'cartesBancaires?': CartesBancairesResponseInfoSchema.describe('**cartesbancaires** details'),
  'clearpay?': ClearpayResponseInfoSchema.describe('**clearpay** details'),
  'countries?': type('string[]').describe(
    'The list of countries where a payment method is available. By default, all countries supported by the payment method.',
  ),
  'cup?': CupResponseInfoSchema.describe('**cup** (China Union Pay) details'),
  'currencies?': type('string[]').describe(
    'The list of currencies that a payment method supports. By default, all currencies supported by the payment method.',
  ),
  'customRoutingFlags?': type('string[]').describe(
    'The list of custom routing flags to route payment to the intended acquirer.',
  ),
  'diners?': DinersResponseInfoSchema.describe('**diners** details'),
  'discover?': DiscoverResponseInfoSchema.describe('**discover** details'),
  'ebt?': EbtResponseInfoSchema.describe('**ebt** details'),
  'eft_directdebit_CA?': EFTDirectDebitCAResponseInfoSchema.describe(
    '**eft_directdebit_CA** (EFT PAD) details',
  ),
  'eftpos_australia?': EftPosAustraliaResponseInfoSchema.describe('**eftpos_australia** details'),
  'enabled?': type('boolean').describe(
    'Indicates whether the payment method is enabled (**true**) or disabled (**false**).',
  ),
  'girocard?': GirocardResponseInfoSchema.describe('**girocard** details'),
  'givex?': GivexResponseInfoSchema.describe('**givex** details'),
  'googlePay?': GooglePayResponseInfoSchema.describe('**googlepay** details'),
  id: type('string').describe('The identifier of the resource.'),
  'ideal?': IdealResponseInfoSchema.describe('**ideal** details'),
  'interac_card?': InteracCardResponseInfoSchema.describe('**interac_card** details'),
  'jcb?': JCBResponseInfoSchema.describe('**jcb** details'),
  'klarna?': KlarnaResponseInfoSchema.describe('**klarna** or its variant details'),
  'maestro?': MaestroResponseInfoSchema.describe('**maestro** details'),
  'maestro_usa?': MaestroUSAResponseInfoSchema.describe('**maestro_usa** details'),
  'mc?': MCResponseInfoSchema.describe('**mc** details'),
  'mealVoucher_FR?': MealVoucherFRResponseInfoSchema.describe('**mealVoucher_FR** details'),
  'merchantCategoryCode?': type('string').describe(
    'The Merchant Category Code (MCC) associated with the payment method.',
  ),
  'mid?': type('string').describe(
    'The Merchant Identifier (MID) associated with the payment method.',
  ),
  'nyce?': NyceResponseInfoSchema.describe('**nyce** details'),
  'paybybank_plaid?': PayByBankPlaidResponseInfoSchema.describe('**paybybank_plaid** details'),
  'paybybank_plaid_ca?': PayByBankPlaidResponseInfoSchema.describe(
    '**paybybank_plaid_ca** details',
  ),
  'payme?': PayMeResponseInfoSchema.describe('**payme** details'),
  'paypal?': PayPalResponseInfoSchema.describe('**paypal** details'),
  'payto?': PayToResponseInfoSchema.describe('**payto** details'),
  'pix?': PixResponseInfoSchema.describe('**pix** details'),
  'pulse?': PulseResponseInfoSchema.describe('**pulse** details'),
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Your reference for the payment method. Supported characters a-z, A-Z, 0-9.'),
  'sepadirectdebit?': SepaDirectDebitResponseInfoSchema.describe('**sepadirectdebit** details'),
  'shopperInteraction?': type('string').describe('The sales channel.'),
  'sodexo?': SodexoResponseInfoSchema.describe('**sodexo** details'),
  'sofort?': SofortResponseInfoSchema.describe('Sofort details.'),
  'star?': StarResponseInfoSchema.describe('**star** details'),
  'storeIds?': type('string[]').describe(
    'The unique identifier of the store for which to configure the payment method, if any.',
  ),
  'svs?': SvsResponseInfoSchema.describe('**svs** details'),
  'swish?': SwishResponseInfoSchema.describe('**swish** or its variant details'),
  'ticket?': TicketResponseInfoSchema.describe('**ticket** (Edenred Brazil) details'),
  'twint?': TwintResponseInfoSchema.describe('**twint** details'),
  'type?': type('string').describe(
    'Payment method [variant](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api).\n\nFor payment method variant **cartebancaire**, method-specific details are returned in the [`cartesBancaires`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings#responses-200-cartesBancaires) object.',
  ),
  'valuelink?': ValuelinkResponseInfoSchema.describe('**valuelink** details'),
  'verificationStatus?': type("'valid' | 'pending' | 'invalid' | 'rejected'").describe(
    'Payment method status. Possible values:\n* **valid**\n* **pending**\n* **invalid**\n* **rejected**',
  ),
  'vipps?': VippsResponseInfoSchema.describe('**vipps** details'),
  'visa?': VisaResponseInfoSchema.describe('**visa** details'),
  'wechatpay?': WeChatPayResponseInfoSchema.describe('**wechatpay** details'),
  'wechatpay_pos?': WeChatPayPosResponseInfoSchema.describe('**wechatpay_pos** details'),
  '+': 'reject',
})

export type PaymentMethodSchema = typeof PaymentMethodSchema.infer

export const PaymentMethodResponseSchema = type({
  '_links?': PaginationLinksSchema.describe('Pagination references.'),
  'data?': type(PaymentMethodSchema)
    .array()
    .describe('The list of supported payment methods and their details.'),
  itemsTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of items.',
  ),
  pagesTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of pages.',
  ),
  'typesWithErrors?': type(
    type.enumerated(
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
    ),
  )
    .array()
    .describe(
      'The payment method types that were not successfully requested and their corresponding errors.',
    ),
  '+': 'reject',
})

export type PaymentMethodResponseSchema = typeof PaymentMethodResponseSchema.infer

export const PixInfoSchema = type({
  'allowRecurring?': type('boolean').describe(
    'Indicates whether to set up Pix Recurring (Pix Automático) instead of standard Pix. The default value is **false**.',
  ),
  'allowPayByBank?': type('boolean').describe(
    'Indicates whether to set up Pix Pay by Bank instead of standard Pix. The default value is **false**.',
  ),
  '+': 'reject',
})

export type PixInfoSchema = typeof PixInfoSchema.infer

export const PulseInfoSchema = type({
  'processingType?': type("'billpay' | 'ecom' | 'pos'").describe(
    'The type of transactions processed over this payment method. The recommended usage is to not specify a processing type. We then set up the payment method to process all transaction types. \n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
  ),
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type PulseInfoSchema = typeof PulseInfoSchema.infer

export const SepaDirectDebitInfoSchema = type({
  'creditorId?': type('string').describe('Creditor id'),
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type SepaDirectDebitInfoSchema = typeof SepaDirectDebitInfoSchema.infer

export const SodexoInfoSchema = type({
  merchantContactPhone: type('string').describe('Sodexo merchantContactPhone'),
  '+': 'reject',
})

export type SodexoInfoSchema = typeof SodexoInfoSchema.infer

export const SofortInfoSchema = type({
  currencyCode: type('string').describe('Sofort currency code. For example, **EUR**.'),
  logo: type('string').describe('Sofort logo. Format: Base64-encoded string.'),
  '+': 'reject',
})

export type SofortInfoSchema = typeof SofortInfoSchema.infer

export const StarInfoSchema = type({
  'processingType?': type("'billpay' | 'ecom' | 'pos'").describe(
    'The type of transactions processed over this payment method. The recommended usage is to not specify a processing type. We then set up the payment method to process all transaction types. \n Allowed values:\n- **pos** for in-person payments. \n- **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. \n- **ecom** for all other card not present transactions. This includes non-recurring transactions and transactions with `recurringProcessingModel` **CardOnFile** or **UnscheduledCardOnFile**.\n',
  ),
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type StarInfoSchema = typeof StarInfoSchema.infer

export const SvsInfoSchema = type({
  authorisationMid: type('string').describe(
    'The merchant ID (MID) that the acquirer recognizes you by.',
  ),
  currencyCode: type('string').describe('The three-character ISO currency code, example **USD**'),
  '+': 'reject',
})

export type SvsInfoSchema = typeof SvsInfoSchema.infer

export const SwishInfoSchema = type({
  swishNumber: type('string')
    .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'))
    .describe('Swish number. Format: 10 digits without spaces. For example, **1231111111**.'),
  '+': 'reject',
})

export type SwishInfoSchema = typeof SwishInfoSchema.infer

export const TicketInfoSchema = type({
  'requestorId?': type('string').describe('Ticket requestorId'),
  '+': 'reject',
})

export type TicketInfoSchema = typeof TicketInfoSchema.infer

export const TwintInfoSchema = type({
  logo: type('string').describe('Twint logo. Format: Base64-encoded string.'),
  '+': 'reject',
})

export type TwintInfoSchema = typeof TwintInfoSchema.infer

export const ValuelinkInfoSchema = type({
  'alternateMerchantNumber?': type('string').describe('Alternate Merchant Number'),
  authorisationMid: type('string').describe('Authorisation Mid'),
  pinSupport: type("'PIN' | 'NO PIN'").describe('PIN Support. For ecommerce, PIN is required.'),
  'terminalId?': type('string').describe('Terminal ID'),
  '+': 'reject',
})

export type ValuelinkInfoSchema = typeof ValuelinkInfoSchema.infer

export const VippsInfoSchema = type({
  logo: type('string').describe('Vipps logo. Format: Base64-encoded string.'),
  'subscriptionCancelUrl?': type('string').describe(
    'Vipps subscription cancel url (required in case of [recurring payments](https://docs.adyen.com/online-payments/tokenization))',
  ),
  '+': 'reject',
})

export type VippsInfoSchema = typeof VippsInfoSchema.infer

export const WeChatPayInfoSchema = type({
  contactPersonName: type('string').describe(
    'The name of the contact person from merchant support.',
  ),
  email: type('string').describe('The email address of merchant support.'),
  '+': 'reject',
})

export type WeChatPayInfoSchema = typeof WeChatPayInfoSchema.infer

export const WeChatPayPosInfoSchema = type({
  contactPersonName: type('string').describe(
    'The name of the contact person from merchant support.',
  ),
  email: type('string').describe('The email address of merchant support.'),
  '+': 'reject',
})

export type WeChatPayPosInfoSchema = typeof WeChatPayPosInfoSchema.infer

export const PaymentMethodSetupInfoSchema = type({
  'accel?': AccelInfoSchema.describe('Details to provide if `type` is **accel**.'),
  'affirm?': AffirmInfoSchema.describe('Details to provide if `type` is **affirm**.'),
  'afterpayTouch?': AfterpayTouchInfoSchema.describe(
    'Details to provide if `type` is **afterpaytouch**.',
  ),
  'alipayPlus?': AlipayPlusInfoSchema.describe('Details to provide if `type` is **alipay_plus**.'),
  'amex?': AmexInfoSchema.describe(
    'Details to provide if `type` is **amex**.\nFor merchants operating in Australia, New Zealand & Canada, JCB and American Express are automatically requested together.',
  ),
  'ancv?': AncvInfoSchema.describe('Details to provide if `type` is **ancv**.'),
  'applePay?': ApplePayInfoSchema.describe('Details to provide if `type` is **applepay**.'),
  'bcmc?': BcmcInfoSchema.describe('Details to provide if `type` is **bcmc** (Bancontact).'),
  'boncard?': BoncardInfoSchema.describe('Details to provide if `type` is **boncard**.'),
  'businessLineId?': type('string').describe(
    'The unique identifier of the business line. Required if you are a [platform model](https://docs.adyen.com/platforms).',
  ),
  'carnet?': CarnetInfoSchema.describe('Details to provide if `type` is **carnet**.'),
  'cartesBancaires?': CartesBancairesInfoSchema.describe(
    'Details to provide if `type` is **cartebancaire**.',
  ),
  'clearpay?': ClearpayInfoSchema.describe('Details to provide if `type` is **clearpay**.'),
  'countries?': type('string[]').describe(
    'The list of countries where a payment method is available. By default, all countries supported by the payment method.',
  ),
  'cup?': GenericPmWithTdiInfoSchema.describe(
    'Details to provide if `type` is **cup** (China Union Pay).',
  ),
  'currencies?': type('string[]').describe(
    'The list of currencies that a payment method supports. By default, all currencies supported by the payment method.',
  ),
  'customRoutingFlags?': type('string[]').describe(
    'The list of custom routing flags to route payment to the intended acquirer.',
  ),
  'diners?': DinersInfoSchema.describe(
    'Details to provide if `type` is **diners**.\nFor merchants operating in Japan, Diners payments are processed through the JCB network. This means that you must include [JCB-specific fields](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-jcb) in this object.',
  ),
  'discover?': GenericPmWithTdiInfoSchema.describe(
    'Details to provide if `type` is **discover**.\nFor merchants operating in Japan, request [Diners](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-diners) payment method instead. Discover is automatically requested, together with Diners.',
  ),
  'ebt?': EbtInfoSchema.describe('Details to provide if `type` is **ebt**.'),
  'eft_directdebit_CA?': GenericPmWithTdiInfoSchema.describe(
    'Details to provide if `type` is **eft_directdebit_CA** (EFT PAD).',
  ),
  'eftpos_australia?': GenericPmWithTdiInfoSchema.describe(
    'Details to provide if `type` is **eftpos_australia**.',
  ),
  'girocard?': GenericPmWithTdiInfoSchema.describe('Details to provide if `type` is **girocard**.'),
  'givex?': GivexInfoSchema.describe('Details to provide if `type` is **givex**.'),
  'googlePay?': GooglePayInfoSchema.describe('Details to provide if `type` is **googlepay**.'),
  'ideal?': GenericPmWithTdiInfoSchema.describe('Details to provide if `type` is **ideal**.'),
  'interac_card?': GenericPmWithTdiInfoSchema.describe(
    'Details to provide if `type` is **interac_card**.',
  ),
  'jcb?': JCBInfoSchema.describe(
    'Details to provide if `type` is **jcb**.\nFor merchants operating in Japan, `midNumber`, `reuseMidNumber`, and `serviceLevel` fields are required.\nFor merchants operating outside of Japan, these fields are not required.\nFor merchants operating in Australia, New Zealand & Canada, JCB and American Express are automatically requested together.',
  ),
  'klarna?': KlarnaInfoSchema.describe(
    'Details to provide if `type` is **klarna** or its variant.\n\nYou can use the following payment method `type` values for Klarna:\n* **klarna**: Klarna Pay Later\n* **klarna_account**: Klarna Pay over time\n* **klarna_paynow**: Klarna Pay now\n* **klarna_b2b**: [Billie via Klarna](https://docs.adyen.com/payment-methods/klarna/billie)\n',
  ),
  'maestro?': GenericPmWithTdiInfoSchema.describe(
    'Details to provide if `type` is **maestro**.\nIn the US, `maestro` is not supported; use `maestro_usa` instead. ',
  ),
  'maestro_usa?': GenericPmWithTdiInfoSchema.describe(
    'Details to provide if `type` is **maestro_usa**.\nOnly for Maestro USA, otherwise use `maestro`.',
  ),
  'mc?': GenericPmWithTdiInfoSchema.describe('Details to provide if `type` is **mc**.'),
  'mealVoucher_FR?': MealVoucherFRInfoSchema.describe(
    'Details to provide if `type` is **mealVoucher_FR**.',
  ),
  'nyce?': NyceInfoSchema.describe('Details to provide if `type` is **nyce**.'),
  'paybybank_plaid?': PayByBankPlaidInfoSchema.describe(
    'Details to provide if `type` is **paybybank_plaid**.',
  ),
  'paybybank_plaid_ca?': PayByBankPlaidInfoSchema.describe(
    'Details to provide if `type` is **paybybank_plaid_ca**.',
  ),
  'payme?': PayMeInfoSchema.describe('Details to provide if `type` is **payme**.'),
  'paypal?': PayPalInfoSchema.describe('Details to provide if `type` is **paypal**.'),
  'payto?': PayToInfoSchema.describe('Details to provide if `type` is **payto**.'),
  'pix?': PixInfoSchema.describe('Details to provide if `type` is **pix**.'),
  'pulse?': PulseInfoSchema.describe('Details to provide if `type` is **pulse**.'),
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Your reference for the payment method. Supported characters a-z, A-Z, 0-9.'),
  'sepadirectdebit?': SepaDirectDebitInfoSchema.describe(
    'Details to provide if `type` is **sepadirectdebit**.',
  ),
  'shopperInteraction?': type("'eCommerce' | 'pos' | 'moto' | 'contAuth'").describe(
    'The sales channel. Required if:\n- The merchant account does not have a sales channel.\n- `type` is **alipay**.\n\nWhen you provide this field, it overrides the default sales channel set on the merchant account.\n\nPossible values: **eCommerce**, **pos**, **contAuth**, and **moto**. ',
  ),
  'sodexo?': SodexoInfoSchema.describe('Details to provide if `type` is **sodexo**.'),
  'sofort?': SofortInfoSchema.describe('Sofort details.'),
  'star?': StarInfoSchema.describe('Details to provide if `type` is **star**.'),
  'storeIds?': type('string[]').describe(
    'The unique identifier of the store for which to configure the payment method, if any.',
  ),
  'svs?': SvsInfoSchema.describe('Details to provide if `type` is **svs**.'),
  'swish?': SwishInfoSchema.describe(
    "Details to provide if `type` is **swish**.\n - This field is required only if you have a contract with Swish. Swish handles settlement directly with you (not through Adyen).\n - If not specified then it's assumed that you are using Adyen's contract with Swish.You don't have a direct relationship with Swish.\n",
  ),
  'ticket?': TicketInfoSchema.describe(
    'Details to provide if `type` is **ticket** (Edenred Brazil).',
  ),
  'twint?': TwintInfoSchema.describe('Details to provide if `type` is **twint**.'),
  type: type
    .enumerated(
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
    )
    .describe(
      'Payment method [variant](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api).\n\nFor payment method variant **cartebancaire**, method-specific details are returned in the [`cartesBancaires`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings#responses-200-cartesBancaires) object of the response.',
    ),
  'valuelink?': ValuelinkInfoSchema.describe('Details to provide if `type` is **valuelink**.'),
  'vipps?': VippsInfoSchema.describe('Details to provide if `type` is **vipps**.'),
  'visa?': GenericPmWithTdiInfoSchema.describe('Details to provide if `type` is **visa**.'),
  'wechatpay?': WeChatPayInfoSchema.describe('Details to provide if `type` is **wechatpay**.'),
  'wechatpay_pos?': WeChatPayPosInfoSchema.describe(
    'Details to provide if `type` is **wechatpay_pos**.',
  ),
  '+': 'reject',
})

export type PaymentMethodSetupInfoSchema = typeof PaymentMethodSetupInfoSchema.infer

export const PayoutSettingsSchema = type({
  'allowed?': type('boolean').describe(
    'Indicates if payouts to the bank account are allowed. This value is set automatically based on the status of the verification process. The value is:\n\n* **true** if `verificationStatus` is **valid**.\n* **false** for all other values.',
  ),
  'enabled?': type('boolean').describe(
    'Indicates if payouts to this bank account are enabled. Default: **true**.\n\nTo receive payouts into this bank account, both `enabled` and `allowed` must be **true**.',
  ),
  'enabledFromDate?': type('string').describe(
    'The date when Adyen starts paying out to this bank account.\n\nFormat: [ISO 8601](https://www.w3.org/TR/NOTE-datetime), for example, **2019-11-23T12:25:28Z** or **2020-05-27T20:25:28+08:00**.\n\nIf not specified, the `enabled` field indicates if payouts are enabled for this bank account.\n\nIf a date is specified and:\n\n* `enabled`: **true**, payouts are enabled starting the specified date.\n* `enabled`: **false**, payouts are disabled until the specified date. On the specified date, `enabled` changes to **true** and this field is reset to **null**.',
  ),
  id: type('string').describe('The unique identifier of the payout setting.'),
  'priority?': type("'first' | 'normal' | 'urgent'").describe(
    'Determines how long it takes for the funds to reach the bank account. Adyen pays out based on the [payout frequency](https://docs.adyen.com/account/getting-paid#payout-frequency). Depending on the currencies and banks involved in transferring the money, it may take up to three days for the payout funds to arrive in the bank account.\n\n Possible values:\n* **first**: same day.\n* **urgent**: the next day.\n* **normal**: between 1 and 3 days.',
  ),
  transferInstrumentId: type('string').describe(
    'The unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments) that contains the details of the bank account.',
  ),
  'verificationStatus?': type("'invalid' | 'pending' | 'rejected' | 'valid'").describe(
    'The status of the verification process for the bank account.\n\nPossible values:\n* **valid**: the verification was successful.\n* **pending**: the verification is in progress.\n* **invalid**: the information provided is not complete.\n* **rejected**:  there are reasons to refuse working with this entity.',
  ),
  '+': 'reject',
})

export type PayoutSettingsSchema = typeof PayoutSettingsSchema.infer

export const PayoutSettingsRequestSchema = type({
  'enabled?': type('boolean').describe(
    'Indicates if payouts to this bank account are enabled. Default: **true**.\n\nTo receive payouts into this bank account, both `enabled` and `allowed` must be **true**.',
  ),
  'enabledFromDate?': type('string').describe(
    'The date when Adyen starts paying out to this bank account.\n\nFormat: [ISO 8601](https://www.w3.org/TR/NOTE-datetime), for example, **2019-11-23T12:25:28Z** or **2020-05-27T20:25:28+08:00**.\n\nIf not specified, the `enabled` field indicates if payouts are enabled for this bank account.\n\nIf a date is specified and:\n\n* `enabled`: **true**, payouts are enabled starting the specified date.\n* `enabled`: **false**, payouts are disabled until the specified date. On the specified date, `enabled` changes to **true** and this field is reset to **null**.',
  ),
  transferInstrumentId: type('string').describe(
    'The unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments) that contains the details of the bank account.',
  ),
  '+': 'reject',
})

export type PayoutSettingsRequestSchema = typeof PayoutSettingsRequestSchema.infer

export const PayoutSettingsResponseSchema = type({
  'data?': type(PayoutSettingsSchema).array().describe('The list of payout accounts.'),
  '+': 'reject',
})

export type PayoutSettingsResponseSchema = typeof PayoutSettingsResponseSchema.infer

export const ProfileSchema = type({
  authType: type('string').describe(
    'The type of Wi-Fi network. Possible values: **wpa-psk**, **wpa2-psk**, **wpa-eap**, **wpa2-eap**.',
  ),
  'autoWifi?': type('boolean').describe(
    'Indicates whether to automatically select the best authentication method available. Does not work on older terminal models.',
  ),
  bssType: type('string').describe(
    'Use **infra** for infrastructure-based networks. This applies to most networks. Use **adhoc** only if the communication is p2p-based between base stations.',
  ),
  'channel?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The channel number of the Wi-Fi network. The recommended setting is **0** for automatic channel selection.',
  ),
  'defaultProfile?': type('boolean').describe(
    'Indicates whether this is your preferred wireless network. If **true**, the terminal will try connecting to this network first.',
  ),
  'domainSuffix?': type('string').describe(
    'Specifies the server domain name for EAP-TLS and EAP-PEAP WiFi profiles on Android 11 and above.',
  ),
  'eap?': type('string').describe(
    'For `authType` **wpa-eap** or **wpa2-eap**. Possible values: **tls**, **peap**, **leap**, **fast**',
  ),
  'eapCaCert?': FileSchema.describe(
    'For `authType` **wpa-eap** or **wpa2-eap**. The root certificate from the CA that signed the certificate of the RADIUS server that is part of your wireless network.',
  ),
  'eapClientCert?': FileSchema.describe(
    'For `eap` **tls**. The certificate chain for the terminals. All terminals in the same network will use the same EAP client certificate.',
  ),
  'eapClientKey?': FileSchema.describe(
    'For `eap` **tls**. The RSA private key for the client. Include the lines BEGIN RSA PRIVATE KEY and END RSA PRIVATE KEY.',
  ),
  'eapClientPwd?': type('string').describe(
    'For `eap` **tls**. The password of the RSA key file, if that file is password-protected.',
  ),
  'eapIdentity?': type('string').describe(
    'For `authType` **wpa-eap** or **wpa2-eap**. The EAP-PEAP username from your MS-CHAP account. Must match the configuration of your RADIUS server.',
  ),
  'eapIntermediateCert?': FileSchema.describe(
    'For `eap` **tls**. The EAP intermediate certificate.',
  ),
  'eapPwd?': type('string').describe(
    'For `eap` **peap**. The EAP-PEAP password from your MS-CHAP account. Must match the configuration of your RADIUS server.',
  ),
  'hiddenSsid?': type('boolean').describe(
    "Indicates if the network doesn't broadcast its SSID. Mandatory for Android terminals, because these terminals rely on this setting to be able to connect to any network.",
  ),
  'name?': type('string').describe('Your name for the Wi-Fi profile.'),
  'psk?': type('string').describe(
    'For `authType` **wpa-psk or **wpa2-psk**. The password to the wireless network.',
  ),
  ssid: type('string').describe('The name of the wireless network.'),
  wsec: type('string').describe(
    'The type of encryption. Possible values: **auto**, **ccmp** (recommended), **tkip**',
  ),
  '+': 'reject',
})

export type ProfileSchema = typeof ProfileSchema.infer

export const PulseUpdateInfoSchema = type({
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type PulseUpdateInfoSchema = typeof PulseUpdateInfoSchema.infer

export const ReceiptOptionsSchema = type({
  'headerLine1?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The text of the first header line to be shown on the receipt.'),
  'headerLine2?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The text of the second header line to be shown on the receipt.'),
  'logo?': type('string')
    .narrow((data, ctx) => [...data].length <= 350000 || ctx.mustBe('at most 350000 characters'))
    .describe(
      'The receipt logo converted to a Base64-encoded string. The image must be a .bmp file of < 256 KB, dimensions 240 (H) x 384 (W) px.',
    ),
  'promptBeforePrinting?': type('boolean').describe(
    'Indicates whether a screen appears asking if you want to print the shopper receipt.',
  ),
  'qrCodeData?': type('string').describe(
    'Data to print on the receipt as a QR code. This can include static text and the following variables:\n\n- `${merchantreference}`: the merchant reference of the transaction.\n- `${pspreference}`: the PSP reference of the transaction.\n\n For example, **http://www.example.com/order/${pspreference}/${merchantreference}**.',
  ),
  '+': 'reject',
})

export type ReceiptOptionsSchema = typeof ReceiptOptionsSchema.infer

export const ReceiptPrintingSchema = type({
  'merchantApproved?': type('boolean').describe(
    'Print a merchant receipt when the payment is approved.',
  ),
  'merchantCancelled?': type('boolean').describe(
    'Print a merchant receipt when the transaction is cancelled.',
  ),
  'merchantCaptureApproved?': type('boolean').describe(
    'Print a merchant receipt when capturing the payment is approved.',
  ),
  'merchantCaptureRefused?': type('boolean').describe(
    'Print a merchant receipt when capturing the payment is refused.',
  ),
  'merchantRefundApproved?': type('boolean').describe(
    'Print a merchant receipt when the refund is approved.',
  ),
  'merchantRefundRefused?': type('boolean').describe(
    'Print a merchant receipt when the refund is refused.',
  ),
  'merchantRefused?': type('boolean').describe(
    'Print a merchant receipt when the payment is refused.',
  ),
  'merchantVoid?': type('boolean').describe(
    'Print a merchant receipt when a previous transaction is voided.',
  ),
  'shopperApproved?': type('boolean').describe(
    'Print a shopper receipt when the payment is approved.',
  ),
  'shopperCancelled?': type('boolean').describe(
    'Print a shopper receipt when the transaction is cancelled.',
  ),
  'shopperCaptureApproved?': type('boolean').describe(
    'Print a shopper receipt when capturing the payment is approved.',
  ),
  'shopperCaptureRefused?': type('boolean').describe(
    'Print a shopper receipt when capturing the payment is refused.',
  ),
  'shopperRefundApproved?': type('boolean').describe(
    'Print a shopper receipt when the refund is approved.',
  ),
  'shopperRefundRefused?': type('boolean').describe(
    'Print a shopper receipt when the refund is refused.',
  ),
  'shopperRefused?': type('boolean').describe(
    'Print a shopper receipt when the payment is refused.',
  ),
  'shopperVoid?': type('boolean').describe(
    'Print a shopper receipt when a previous transaction is voided.',
  ),
  '+': 'reject',
})

export type ReceiptPrintingSchema = typeof ReceiptPrintingSchema.infer

export const ReferencedSchema = type({
  'enableStandaloneRefunds?': type('boolean').describe(
    'Indicates whether referenced refunds are enabled on the standalone terminal.',
  ),
  '+': 'reject',
})

export type ReferencedSchema = typeof ReferencedSchema.infer

export const UnreferencedSchema = type({
  'enableUnreferencedRefunds?': type('boolean').describe(
    "Indicates whether unreferenced refunds are enabled on the terminal.\n\n> You're fully liable for losses resulting from fraudulent or duplicate unreferenced refunds. We recommend that you [set an unreferenced refund limit and a refund delay](https://docs.adyen.com/point-of-sale/basic-tapi-integration/refund-payment/unreferenced/#risk-with-unreferenced-refunds) to reduce this risk.",
  ),
  '+': 'reject',
})

export type UnreferencedSchema = typeof UnreferencedSchema.infer

export const RefundsSchema = type({
  'referenced?': ReferencedSchema.describe('Settings for referenced refunds.'),
  'unreferenced?': UnreferencedSchema.describe('Settings for unreferenced refunds.'),
  '+': 'reject',
})

export type RefundsSchema = typeof RefundsSchema.infer

export const ReleaseUpdateDetailsSchema = type({
  'type?': type("'ReleaseUpdate'").describe('Type of terminal action: Update Release.'),
  'updateAtFirstMaintenanceCall?': type('boolean').describe(
    'Boolean flag that tells if the terminal should update at the first next maintenance call. If false, terminal will update on its configured reboot time.',
  ),
  '+': 'reject',
})

export type ReleaseUpdateDetailsSchema = typeof ReleaseUpdateDetailsSchema.infer

export const ReprocessAndroidAppResponseSchema = type({
  'Message?': type('string').describe('The result of the reprocess.'),
  '+': 'reject',
})

export type ReprocessAndroidAppResponseSchema = typeof ReprocessAndroidAppResponseSchema.infer

export const RequestActivationResponseSchema = type({
  'companyId?': type('string').describe('The unique identifier of the company account.'),
  'merchantId?': type('string').describe(
    'The unique identifier of the merchant account you requested to activate.',
  ),
  '+': 'reject',
})

export type RequestActivationResponseSchema = typeof RequestActivationResponseSchema.infer

export const RestServiceErrorSchema = type({
  detail: type('string').describe(
    'A human-readable explanation specific to this occurrence of the problem.',
  ),
  errorCode: type('string').describe('A code that identifies the problem type.'),
  'instance?': type('string').describe(
    'A unique URI that identifies the specific occurrence of the problem.',
  ),
  'invalidFields?': type(InvalidFieldSchema)
    .array()
    .describe('Detailed explanation of each validation error, when applicable.'),
  'requestId?': type('string').describe(
    'A unique reference for the request, essentially the same as `pspReference`.',
  ),
  'response?': JSONObjectSchema.describe('JSON response payload.'),
  status: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP status code.',
  ),
  title: type('string').describe('A short, human-readable summary of the problem type.'),
  type: type('string').describe(
    'A URI that identifies the problem type, pointing to human-readable documentation on this problem type.',
  ),
  '+': 'reject',
})

export type RestServiceErrorSchema = typeof RestServiceErrorSchema.infer

export const UninstallAndroidAppDetailsSchema = type({
  'appId?': type('string').describe('The unique identifier of the app to be uninstalled.'),
  'type?': type("'UninstallAndroidApp'").describe(
    'Type of terminal action: Uninstall an Android app.',
  ),
  '+': 'reject',
})

export type UninstallAndroidAppDetailsSchema = typeof UninstallAndroidAppDetailsSchema.infer

export const UninstallAndroidCertificateDetailsSchema = type({
  'certificateId?': type('string').describe(
    'The unique identifier of the certificate to be uninstalled.',
  ),
  'type?': type("'UninstallAndroidCertificate'").describe(
    'Type of terminal action: Uninstall an Android certificate.',
  ),
  '+': 'reject',
})

export type UninstallAndroidCertificateDetailsSchema =
  typeof UninstallAndroidCertificateDetailsSchema.infer

export const ScheduleTerminalActionsRequestSchema = type({
  'actionDetails?': type(
    type(
      type(
        type(
          type(type(ForceRebootDetailsSchema).and({ type: "'ForceReboot'" })).or(
            type(InstallAndroidAppDetailsSchema).and({ type: "'InstallAndroidApp'" }),
          ),
        ).or(
          type(InstallAndroidCertificateDetailsSchema).and({ type: "'InstallAndroidCertificate'" }),
        ),
      ).or(type(ReleaseUpdateDetailsSchema).and({ type: "'ReleaseUpdate'" })),
    ).or(type(UninstallAndroidAppDetailsSchema).and({ type: "'UninstallAndroidApp'" })),
  )
    .or(
      type(UninstallAndroidCertificateDetailsSchema).and({ type: "'UninstallAndroidCertificate'" }),
    )
    .describe('Information about the action to take.'),
  'scheduledAt?': type('string').describe(
    'The date and time when the action should happen. \nFormat: [RFC 3339](https://www.rfc-editor.org/rfc/rfc3339), but without the **Z** before the time offset. For example, **2021-11-15T12:16:21+0100** \nThe action is sent with the first [maintenance call](https://docs.adyen.com/point-of-sale/automating-terminal-management/terminal-actions-api#when-actions-take-effect) after the specified date and time in the time zone of the terminal. \nAn empty value causes the action to be sent as soon as possible: at the next maintenance call.',
  ),
  'storeId?': type('string').describe(
    'The unique ID of the [store](https://docs.adyen.com/api-explorer/#/ManagementService/latest/get/stores). If present, all terminals in the `terminalIds` list must be assigned to this store.',
  ),
  'terminalIds?': type('string[]').describe(
    'A list of unique IDs of the terminals to apply the action to. You can extract the IDs from the [GET `/terminals`](https://docs.adyen.com/api-explorer/#/ManagementService/latest/get/terminals) response. Maximum length: 100 IDs.',
  ),
  '+': 'reject',
})

export type ScheduleTerminalActionsRequestSchema = typeof ScheduleTerminalActionsRequestSchema.infer

export const TerminalActionScheduleDetailSchema = type({
  'id?': type('string').describe('The ID of the action on the specified terminal.'),
  'terminalId?': type('string').describe(
    'The unique ID of the terminal that the action applies to.',
  ),
  '+': 'reject',
})

export type TerminalActionScheduleDetailSchema = typeof TerminalActionScheduleDetailSchema.infer

export const ScheduleTerminalActionsResponseSchema = type({
  'actionDetails?': type(
    type(
      type(
        type(
          type(type(ForceRebootDetailsSchema).and({ type: "'ForceReboot'" })).or(
            type(InstallAndroidAppDetailsSchema).and({ type: "'InstallAndroidApp'" }),
          ),
        ).or(
          type(InstallAndroidCertificateDetailsSchema).and({ type: "'InstallAndroidCertificate'" }),
        ),
      ).or(type(ReleaseUpdateDetailsSchema).and({ type: "'ReleaseUpdate'" })),
    ).or(type(UninstallAndroidAppDetailsSchema).and({ type: "'UninstallAndroidApp'" })),
  )
    .or(
      type(UninstallAndroidCertificateDetailsSchema).and({ type: "'UninstallAndroidCertificate'" }),
    )
    .describe('Information about the action to take.'),
  'items?': type(TerminalActionScheduleDetailSchema)
    .array()
    .describe(
      'A list containing a terminal ID and an action ID for each terminal that the action was scheduled for.',
    ),
  'scheduledAt?': type('string').describe(
    'The date and time when the action should happen. \nFormat: [RFC 3339](https://www.rfc-editor.org/rfc/rfc3339), but without the **Z** before the time offset. For example, **2021-11-15T12:16:21+0100** \nThe action is sent with the first [maintenance call](https://docs.adyen.com/point-of-sale/automating-terminal-management/terminal-actions-api#when-actions-take-effect) after the specified date and time in the time zone of the terminal. \nAn empty value causes the action to be sent as soon as possible: at the next maintenance call.',
  ),
  'storeId?': type('string').describe(
    'The unique ID of the [store](https://docs.adyen.com/api-explorer/#/ManagementService/latest/get/stores). If present, all terminals in the `terminalIds` list must be assigned to this store.',
  ),
  'terminalsWithErrors?': type({ '[string]': 'string[]' }).describe(
    'The validation errors that occurred in the list of terminals, and for each error the IDs of the terminals that the error applies to.',
  ),
  'totalErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of terminals for which scheduling the action failed.',
  ),
  'totalScheduled?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The number of terminals for which the action was successfully scheduled. This doesn't mean the action has happened yet.",
  ),
  '+': 'reject',
})

export type ScheduleTerminalActionsResponseSchema =
  typeof ScheduleTerminalActionsResponseSchema.infer

export const SepaDirectDebitUpdateInfoSchema = type({
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type SepaDirectDebitUpdateInfoSchema = typeof SepaDirectDebitUpdateInfoSchema.infer

export const SettingsSchema = type({
  'band?': type('string').describe(
    'The preferred Wi-Fi band, for use if the terminals support multiple bands. Possible values: All, 2.4GHz, 5GHz.',
  ),
  'roaming?': type('boolean').describe('Indicates whether roaming is enabled on the terminals.'),
  'timeout?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The connection time-out in seconds. Minimum value: 0.',
  ),
  '+': 'reject',
})

export type SettingsSchema = typeof SettingsSchema.infer

export const ShippingLocationSchema = type({
  'address?': AddressSchema.describe('The address details of the shipping location.'),
  'contact?': ContactSchema.describe('The contact details for the shipping location.'),
  'id?': type('string').describe(
    'The unique identifier of the shipping location, for use as `shippingLocationId` when creating an order.',
  ),
  'name?': type('string').describe('The unique name of the shipping location.'),
  '+': 'reject',
})

export type ShippingLocationSchema = typeof ShippingLocationSchema.infer

export const ShippingLocationsResponseSchema = type({
  'data?': type(ShippingLocationSchema)
    .array()
    .describe('Physical locations where orders can be shipped to.'),
  '+': 'reject',
})

export type ShippingLocationsResponseSchema = typeof ShippingLocationsResponseSchema.infer

export const SignatureSchema = type({
  'askSignatureOnScreen?': type('boolean').describe(
    'If `skipSignature` is false, indicates whether the shopper should provide a signature on the display (**true**) or on the merchant receipt (**false**).',
  ),
  'deviceName?': type('string').describe('Name that identifies the terminal.'),
  'deviceSlogan?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Slogan shown on the start screen of the device.'),
  'skipSignature?': type('boolean').describe(
    'Skip asking for a signature. This is possible because all global card schemes (American Express, Diners, Discover, JCB, MasterCard, VISA, and UnionPay) regard a signature as optional.',
  ),
  '+': 'reject',
})

export type SignatureSchema = typeof SignatureSchema.infer

export const SplitDccSchema = type({
  'accountHolderPercentage?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type SplitDccSchema = typeof SplitDccSchema.infer

export const SplitConfigurationLogicSchema = type({
  'acquiringFees?': type("'deductFromLiableAccount' | 'deductFromOneBalanceAccount'").describe(
    'Deducts the acquiring fees (the aggregated amount of interchange and scheme fee) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
  ),
  'additionalCommission?': AdditionalCommissionSchema.describe(
    "Defines whether to book an additional commission for payments to your user's balance account. The commission amount can be defined as a fixed amount (specified in minor units), a percentage (specified in basis points), or both.",
  ),
  'adyenCommission?': type("'deductFromLiableAccount' | 'deductFromOneBalanceAccount'").describe(
    'Deducts the transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/guides/payments-training-guide/get-the-best-from-your-card-processing) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
  ),
  'adyenFees?': type("'deductFromLiableAccount' | 'deductFromOneBalanceAccount'").describe(
    'Deducts the fees due to Adyen (markup or commission) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
  ),
  'adyenMarkup?': type("'deductFromLiableAccount' | 'deductFromOneBalanceAccount'").describe(
    'Deducts the transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/what-is-interchange) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
  ),
  'chargeback?': type(
    "'deductFromLiableAccount' | 'deductFromOneBalanceAccount' | 'deductAccordingToSplitRatio'",
  ).describe(
    'Specifies how and from which balance account(s) to deduct the chargeback amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**.',
  ),
  'chargebackCostAllocation?': type(
    "'deductFromLiableAccount' | 'deductFromOneBalanceAccount'",
  ).describe(
    'Deducts the chargeback costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
  ),
  commission: CommissionSchema.describe(
    "Defines your platform's commission for the processed payments as a fixed amount (specified in minor units), a percentage (specified in basis points), or both. The commission is booked to your platform's liable balance account.",
  ),
  'dcc?': SplitDccSchema.describe(
    'Defines the logic for booking the markup paid by the customer for Dynamic Currency Conversion (DCC).\n\n> This field is in pilot phase, and not yet available for all platforms.',
  ),
  'interchange?': type("'deductFromLiableAccount' | 'deductFromOneBalanceAccount'").describe(
    'Deducts the interchange fee from specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
  ),
  'paymentFee?': type("'deductFromLiableAccount' | 'deductFromOneBalanceAccount'").describe(
    "Deducts all transaction fees incurred by the payment from the specified balance account. The transaction fees include the acquiring fees (interchange and scheme fee), and the fees due to Adyen (markup or commission). You can book any and all these fees to different balance account by specifying other transaction fee parameters in your split configuration profile:\n\n- [`adyenCommission`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenCommission): The transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`adyenMarkup`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenMarkup): The transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`schemeFee`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-schemeFee): The fee paid to the card scheme for using their network.\n- [`interchange`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-interchange): The fee paid to the issuer for each payment transaction made with the card network.\n- [`adyenFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenFees): The aggregated amount of Adyen's commission and markup.\n- [`acquiringFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-acquiringFees): The aggregated amount of the interchange and scheme fees.\n\nIf you don't include at least one transaction fee type in the `splitLogic` object, Adyen updates the payment request with the `paymentFee` parameter, booking all transaction fees to your platform's liable balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.",
  ),
  'refund?': type(
    "'deductFromLiableAccount' | 'deductFromOneBalanceAccount' | 'deductAccordingToSplitRatio'",
  ).describe(
    'Specifies how and from which balance account(s) to deduct the refund amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**',
  ),
  'refundCostAllocation?': type(
    "'deductFromLiableAccount' | 'deductFromOneBalanceAccount'",
  ).describe(
    'Deducts the refund costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
  ),
  'remainder?': type("'addToLiableAccount' | 'addToOneBalanceAccount'").describe(
    'Books the amount left over after currency conversion to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
  ),
  'schemeFee?': type("'deductFromLiableAccount' | 'deductFromOneBalanceAccount'").describe(
    'Deducts the scheme fee from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
  ),
  'splitLogicId?': type('string').describe(
    'Unique identifier of the collection of split instructions that are applied when the rule conditions are met.',
  ),
  'surcharge?': type("'addToLiableAccount' | 'addToOneBalanceAccount'").describe(
    'Books the surcharge amount to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**',
  ),
  'tip?': type("'addToLiableAccount' | 'addToOneBalanceAccount'").describe(
    'Books the tips (gratuity) to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
  ),
  '+': 'reject',
})

export type SplitConfigurationLogicSchema = typeof SplitConfigurationLogicSchema.infer

export const SplitConfigurationRuleSchema = type({
  'cardRegion?': type(
    "'international' | 'intraEEA' | 'intraRegional' | 'interRegional' | 'domestic' | 'ANY'",
  ).describe(
    'The card region condition that determines whether the [split logic](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic) applies to the transaction.\n\nPossible values:\n* **domestic**: The card issuer and the store where the transaction is processed are registered in the same country.\n* **international**: The card issuer and the store where the transaction is processed are registered in different countries or regions. Includes all **interRegional** and **intraRegional** transactions.\n* **interRegional**: The card issuer and the store where the transaction is processed are registered in different regions.\n* **intraRegional**: The card issuer and the store where the transaction is processed are registered in different countries, but in the same region.\n* **intraEEA**: The card issuer and the store where the transaction is processed are registered in different countries, but in the European Economic Area (EEA).\n* **ANY**: Applies to all transactions, regardless of the processing and issuing country/region.',
  ),
  'cardUsageType?': type("'commercial' | 'consumer' | 'ANY'").describe(
    'The card usage type condition that determines whether the split logic applies to commercial cards, consumer cards, or all cards.\n\n* **ANY** (default): The split logic applies to all cards, regardless of its usage type.\n* **commercial**: The split logic applies to commercial cards only.\n* **consumer**: The split logic applies to consumer cards only.',
  ),
  currency: type('string').describe(
    'The currency condition that defines whether the split logic applies.\nIts value must be a three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217).',
  ),
  fundingSource: type(
    "'charged' | 'credit' | 'debit' | 'deferred_debit' | 'prepaid' | 'ANY'",
  ).describe(
    'The funding source of the payment method.\n\nPossible values:\n* **credit**\n* **debit**\n* **prepaid**\n* **deferred_debit**\n* **charged**\n* **ANY**',
  ),
  paymentMethod: type('string').describe(
    'The payment method condition that defines whether the split logic applies.\n\nPossible values:\n* [Payment method variant](https://docs.adyen.com/development-resources/paymentmethodvariant): Apply the split logic for a specific payment method.\n* **ANY**: Apply the split logic for all available payment methods.',
  ),
  'ruleId?': type('string').describe('The unique identifier of the split configuration rule.'),
  shopperInteraction: type("'Ecommerce' | 'ContAuth' | 'Moto' | 'POS' | 'ANY'").describe(
    'The sales channel condition that defines whether the split logic applies.\n\nPossible values:\n* **Ecommerce**: Online transactions where the cardholder is present.\n* **ContAuth**: Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer).\n* **Moto**: Mail-order and telephone-order transactions where the customer is in contact with the merchant via email or telephone.\n* **POS**: Point-of-sale transactions where the customer is physically present to make a payment using a secure payment terminal.\n* **ANY**: All sales channels.',
  ),
  splitLogic: SplitConfigurationLogicSchema.describe(
    'Contains the split logic that is applied if the rule conditions are met.',
  ),
  '+': 'reject',
})

export type SplitConfigurationRuleSchema = typeof SplitConfigurationRuleSchema.infer

export const SplitConfigurationSchema = type({
  description: type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe('Your description for the split configuration.'),
  rules: type(SplitConfigurationRuleSchema)
    .array()
    .describe('Array of rules that define the split configuration behavior.'),
  'splitConfigurationId?': type('string').describe('Unique identifier of the split configuration.'),
  '+': 'reject',
})

export type SplitConfigurationSchema = typeof SplitConfigurationSchema.infer

export const SplitConfigurationListSchema = type({
  'data?': type(SplitConfigurationSchema)
    .array()
    .describe('List of split configurations applied to the stores under the merchant account.'),
  '+': 'reject',
})

export type SplitConfigurationListSchema = typeof SplitConfigurationListSchema.infer

export const StandaloneSchema = type({
  'currencyCode?': type('string')
    .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
    .describe(
      'The default currency of the standalone payment terminal as an [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code.',
    ),
  'enableGratuities?': type('boolean').describe(
    'Indicates whether the tipping options specified in `gratuities` are enabled on the standalone terminal.',
  ),
  'enableStandalone?': type('boolean').describe('Enable standalone mode.'),
  'merchantReference?': type('string').describe(
    'The merchant reference to be sent with every transaction when the terminal is in standalone mode. Used for reconciliation.\n\nThis property also accepts one or more variables as input, together with plain text. When this property reaches the terminal, the terminal replaces the variables with the values that apply to it. For the list of allowed variables, see [Configure the merchant reference](https://docs.adyen.com/point-of-sale/standalone/standalone-build/set-up-standalone#configure-merchant-reference).\n',
  ),
  '+': 'reject',
})

export type StandaloneSchema = typeof StandaloneSchema.infer

export const StarUpdateInfoSchema = type({
  'transactionDescription?': TransactionDescriptionInfoSchema.describe(
    'Information regarding the transaction description.\n> You cannot configure the transaction description in the test environment.',
  ),
  '+': 'reject',
})

export type StarUpdateInfoSchema = typeof StarUpdateInfoSchema.infer

export const SupportedCardTypesSchema = type({
  'credit?': type('boolean').describe('Set to **true** to accept credit cards.'),
  'debit?': type('boolean').describe('Set to **true** to accept debit cards.'),
  'deferredDebit?': type('boolean').describe(
    'Set to **true** to accept cards that allow deferred debit.',
  ),
  'prepaid?': type('boolean').describe('Set to **true** to accept prepaid cards.'),
  'unknown?': type('boolean').describe(
    "Set to **true** to accept card types for which the terminal can't determine the funding source while offline.",
  ),
  '+': 'reject',
})

export type SupportedCardTypesSchema = typeof SupportedCardTypesSchema.infer

export const StoreAndForwardSchema = type({
  'maxAmount?': type(MinorUnitsMonetaryValueSchema)
    .array()
    .describe(
      'The maximum amount that the terminal accepts for a single store-and-forward payment.',
    ),
  'maxPayments?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of store-and-forward transactions per terminal that you can process while offline.',
  ),
  'supportedCardTypes?': SupportedCardTypesSchema.describe(
    'The type of card for which the terminal accepts store-and-forward payments. You can specify multiple card types. ',
  ),
  '+': 'reject',
})

export type StoreAndForwardSchema = typeof StoreAndForwardSchema.infer

export const StoreCreationRequestSchema = type({
  address: StoreLocationSchema.describe('The address of the store.'),
  'businessLineIds?': type('string[]').describe(
    'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/legalentity/latest/post/businessLines#responses-200-id) that the store is associated with.\nIf not specified, the business line of the merchant account is used. Required when there are multiple business lines under the merchant account.',
  ),
  description: type('string').describe('Your description of the store.'),
  'externalReferenceId?': type('string').describe(
    'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
  ),
  'localizedInformation?': LocalizedInformationSchema.describe(
    'Localized information about the store.',
  ),
  phoneNumber: type('string').describe(
    'The phone number of the store in [E.164](https://en.wikipedia.org/wiki/E.164) format: a plus sign (`+`), the country code, and the phone number. For example, **+13123456789**.\n\nYou can include spaces, hyphens, or brackets, such as **+1 (312) 345-6789**. We reject phone numbers that do not start with `+` and the country code, such as **3123456789** or **0031201234567**.\n\nThe phone number can be from a different country than the store address.',
  ),
  'reference?': type('string').describe(
    'Your reference to recognize the store by. Also known as the store code.\n Allowed characters: lowercase and uppercase letters without diacritics, numbers 0 through 9, hyphen (-), and underscore (_).\n\nIf you do not provide a reference in your POST request, it is populated with the Adyen-generated [id](https://docs.adyen.com/api-explorer/Management/latest/post/stores#responses-200-id).',
  ),
  shopperStatement: type('string').describe(
    "The store name to be shown on the shopper's bank or credit card statement and on the shopper receipt.\nMaximum length: 22 characters; can't be all numbers.",
  ),
  'splitConfiguration?': StoreSplitConfigurationSchema.describe(
    'Rules for Adyen for Platforms merchants to split the transaction amount and fees.',
  ),
  'subMerchantData?': SubMerchantDataSchema.describe(
    'The sub-merchant data relevant for registered payment facilitators transacting on standalone terminals.',
  ),
  '+': 'reject',
})

export type StoreCreationRequestSchema = typeof StoreCreationRequestSchema.infer

export const StoreCreationWithMerchantCodeRequestSchema = type({
  address: StoreLocationSchema.describe('The address of the store.'),
  'businessLineIds?': type('string[]').describe(
    'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/legalentity/latest/post/businessLines#responses-200-id) that the store is associated with.\nIf not specified, the business line of the merchant account is used. Required when there are multiple business lines under the merchant account.',
  ),
  description: type('string').describe('Your description of the store.'),
  'externalReferenceId?': type('string').describe(
    'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
  ),
  'localizedInformation?': LocalizedInformationSchema.describe(
    'Localized information about the store.',
  ),
  merchantId: type('string').describe(
    'The unique identifier of the merchant account that the store belongs to.',
  ),
  phoneNumber: type('string').describe(
    'The phone number of the store in [E.164](https://en.wikipedia.org/wiki/E.164) format: a plus sign (`+`), the country code, and the phone number. For example, **+13123456789**.\n\nYou can include spaces, hyphens, or brackets, such as **+1 (312) 345-6789**. We reject phone numbers that do not start with `+` and the country code, such as **3123456789** or **0031201234567**.\n\nThe phone number can be from a different country than the store address.',
  ),
  'reference?': type('string').describe(
    'Your reference to recognize the store by. Also known as the store code.\n Allowed characters: lowercase and uppercase letters without diacritics, numbers 0 through 9, hyphen (-), and underscore (_).\n\nIf you do not provide a reference in your POST request, it is populated with the Adyen-generated [id](https://docs.adyen.com/api-explorer/Management/latest/post/stores#responses-200-id).',
  ),
  shopperStatement: type('string').describe(
    "The store name to be shown on the shopper's bank or credit card statement and on the shopper receipt.\nMaximum length: 22 characters; can't be all numbers.",
  ),
  'splitConfiguration?': StoreSplitConfigurationSchema.describe(
    'Rules for Adyen for Platforms merchants to split the transaction amount and fees.',
  ),
  'subMerchantData?': SubMerchantDataSchema.describe(
    'The sub-merchant data relevant for registered payment facilitators transacting on standalone terminals.',
  ),
  '+': 'reject',
})

export type StoreCreationWithMerchantCodeRequestSchema =
  typeof StoreCreationWithMerchantCodeRequestSchema.infer

export const SurchargeSchema = type({
  'askConfirmation?': type('boolean').describe(
    'Show the surcharge details on the terminal, so the shopper can confirm.',
  ),
  'configurations?': type(ConfigurationSchema)
    .array()
    .describe(
      'Surcharge fees or percentages for specific cards, funding sources (credit or debit), and currencies.',
    ),
  'disclosureOnPresentCard?': type('boolean').describe(
    'Show the maximum surcharge rate to the shopper on the present card screen before they tap.',
  ),
  'excludeGratuityFromSurcharge?': type('boolean').describe(
    'Exclude the tip amount from the surcharge calculation.',
  ),
  '+': 'reject',
})

export type SurchargeSchema = typeof SurchargeSchema.infer

export const TapToPaySchema = type({
  'merchantDisplayName?': type('string').describe(
    'The text shown on the screen during the Tap to Pay transaction.',
  ),
  '+': 'reject',
})

export type TapToPaySchema = typeof TapToPaySchema.infer

export const TerminalInstructionsSchema = type({
  'adyenAppRestart?': type('boolean').describe(
    'Indicates whether the Adyen app on the payment terminal restarts automatically when the configuration is updated.',
  ),
  '+': 'reject',
})

export type TerminalInstructionsSchema = typeof TerminalInstructionsSchema.infer

export const TerminalModelsResponseSchema = type({
  'data?': type(IdNameSchema)
    .array()
    .describe('The terminal models that the API credential has access to.'),
  '+': 'reject',
})

export type TerminalModelsResponseSchema = typeof TerminalModelsResponseSchema.infer

export const TerminalOrderSchema = type({
  'billingEntity?': BillingEntitySchema.describe(
    'The details of the entity that the order is billed to.',
  ),
  'customerOrderReference?': type('string').describe(
    'The merchant-defined purchase order number. This will be printed on the packing list.',
  ),
  'id?': type('string').describe('The unique identifier of the order.'),
  'items?': type(OrderItemSchema).array().describe('The products included in the order.'),
  'orderDate?': type('string').describe(
    'The date and time that the order was placed, in UTC ISO 8601 format. For example, "2011-12-03T10:15:30Z".',
  ),
  'shippingLocation?': ShippingLocationSchema.describe(
    'The details of the location where the order is shipped to.',
  ),
  'status?': type('string').describe('The processing status of the order.'),
  'trackingUrl?': type('string').describe(
    'The URL, provided by the carrier company, where the shipment can be tracked.',
  ),
  '+': 'reject',
})

export type TerminalOrderSchema = typeof TerminalOrderSchema.infer

export const TerminalOrderRequestSchema = type({
  'billingEntityId?': type('string').describe(
    'The identification of the billing entity to use for the order. \n\n > When ordering products in Brazil, you do not need to include the `billingEntityId` in the request.',
  ),
  'customerOrderReference?': type('string').describe(
    'The merchant-defined purchase order reference.',
  ),
  'items?': type(OrderItemSchema).array().describe('The products included in the order.'),
  'orderType?': type('string').describe('Type of order'),
  'shippingLocationId?': type('string').describe(
    'The identification of the shipping location to use for the order.',
  ),
  'taxId?': type('string').describe('The tax number of the billing entity.'),
  '+': 'reject',
})

export type TerminalOrderRequestSchema = typeof TerminalOrderRequestSchema.infer

export const TerminalOrdersResponseSchema = type({
  'data?': type(TerminalOrderSchema)
    .array()
    .describe('List of orders for payment terminal packages and parts.'),
  '+': 'reject',
})

export type TerminalOrdersResponseSchema = typeof TerminalOrdersResponseSchema.infer

export const TerminalProductPriceSchema = type({
  'currency?': type('string').describe(
    'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
  ),
  'value?': type('number').describe('The price of the item.'),
  '+': 'reject',
})

export type TerminalProductPriceSchema = typeof TerminalProductPriceSchema.infer

export const TerminalProductSchema = type({
  'description?': type('string').describe(
    'Information about items included and integration options.',
  ),
  'id?': type('string').describe('The unique identifier of the product.'),
  'itemsIncluded?': type('string[]').describe('A list of parts included in the terminal package.'),
  'name?': type('string').describe('The descriptive name of the product.'),
  'price?': TerminalProductPriceSchema.describe('The price of the product.'),
  '+': 'reject',
})

export type TerminalProductSchema = typeof TerminalProductSchema.infer

export const TerminalProductsResponseSchema = type({
  'data?': type(TerminalProductSchema).array().describe('Terminal products that can be ordered.'),
  '+': 'reject',
})

export type TerminalProductsResponseSchema = typeof TerminalProductsResponseSchema.infer

export const TerminalReassignmentRequestSchema = type({
  'companyId?': type('string').describe(
    'The unique identifier of the company account to which the terminal is reassigned.',
  ),
  'inventory?': type('boolean').describe(
    'Must be specified when reassigning terminals to a merchant account:\n\n- If set to **true**, reassigns terminals to the inventory of the merchant account and the terminals cannot process transactions.\n\n- If set to **false**, reassigns terminals directly to the merchant account and the terminals can process transactions.',
  ),
  'merchantId?': type('string').describe(
    'The unique identifier of the merchant account to which the terminal is reassigned. When reassigning terminals to a merchant account, you must specify the `inventory` field.',
  ),
  'storeId?': type('string').describe(
    'The unique identifier of the store to which the terminal is reassigned.',
  ),
  '+': 'reject',
})

export type TerminalReassignmentRequestSchema = typeof TerminalReassignmentRequestSchema.infer

export const TimeoutsSchema = type({
  'fromActiveToSleep?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Indicates the number of seconds of inactivity after which the terminal display goes into sleep mode.',
  ),
  '+': 'reject',
})

export type TimeoutsSchema = typeof TimeoutsSchema.infer

export const WifiProfilesSchema = type({
  'profiles?': type(ProfileSchema).array().describe('List of remote Wi-Fi profiles.'),
  'settings?': SettingsSchema.describe('General Wi-Fi settings.'),
  '+': 'reject',
})

export type WifiProfilesSchema = typeof WifiProfilesSchema.infer

export const TerminalSettingsSchema = type({
  'cardholderReceipt?': type(CardholderReceiptSchema)
    .or('null')
    .describe('Settings to define the header of the shopper receipt.'),
  'connectivity?': type(ConnectivitySchema)
    .or('null')
    .describe('Settings for terminal connectivity features.'),
  'dcc?': type(DccSchema).or('null').describe('Settings for Dynamic Currency Conversion (DCC).'),
  'gratuities?': type(type(GratuitySchema).array())
    .or('null')
    .describe(
      'Settings for tipping with or without predefined options to choose from. The maximum number of predefined options is four, or three plus the option to enter a custom tip.',
    ),
  'hardware?': type(HardwareSchema).or('null').describe('Settings for terminal hardware features.'),
  'homeScreen?': type(HomeScreenSettingsSchema)
    .or('null')
    .describe('Settings for the home screen.'),
  'kioskMode?': type(KioskModeSettingsSchema).or('null').describe('Settings for kiosk mode.'),
  'localization?': type(LocalizationSchema).or('null').describe('Settings for localization.'),
  'moto?': type(MotoSchema)
    .or('null')
    .describe('Settings for Mail Order/Telephone Order transactions.'),
  'nexo?': type(NexoSchema).or('null').describe('Settings for a Terminal API integration.'),
  'offlineProcessing?': type(OfflineProcessingSchema)
    .or('null')
    .describe(
      'Settings for EMV [offline payment](https://docs.adyen.com/point-of-sale/offline-payments) features.',
    ),
  'opi?': type(OpiSchema)
    .or('null')
    .describe('Settings for an Oracle Payment Interface (OPI) integration.'),
  'passcodes?': type(PasscodesSchema)
    .or('null')
    .describe(
      'Settings for [passcodes](https://docs.adyen.com/point-of-sale/managing-terminals/menu-access?tab=manage_passcodes_with_an_api_call_2#manage-passcodes) features.',
    ),
  'payAtTable?': type(PayAtTableSchema)
    .or('null')
    .describe(
      'Settings for [Pay-at-table](https://docs.adyen.com/point-of-sale/pay-at-x) features.',
    ),
  'payment?': type(PaymentSchema).or('null').describe('Settings for payment features.'),
  'receiptOptions?': type(ReceiptOptionsSchema).or('null').describe('Generic receipt settings.'),
  'receiptPrinting?': type(ReceiptPrintingSchema)
    .or('null')
    .describe(
      'Transaction outcomes that you want the terminal to print a merchant receipt or a shopper receipt for.',
    ),
  'refunds?': type(RefundsSchema).or('null').describe('Settings for refunds.'),
  'showCalculatedPercentageTippingAmount?': type('boolean | null').describe(
    'Show the tipping amount calculated from the percentage next to each tipping percentage option on the terminal screen, for example `10 % | 10 EUR` for a 100 EUR payment.',
  ),
  'signature?': type(SignatureSchema)
    .or('null')
    .describe('Settings to skip signature, sign on display, or sign on receipt.'),
  'skipTipConfirmationOnTerminal?': type('boolean | null').describe(
    'Skip the tip confirmation step of the Adyen payment app on the terminal. Set to **true** only if your own app that handles tipping is installed on the same terminal. If your app is not installed on the terminal, set to **false**.',
  ),
  'standalone?': type(StandaloneSchema)
    .or('null')
    .describe(
      'Settings for [standalone](https://docs.adyen.com/point-of-sale/standalone/standalone-build/set-up-standalone#set-up-standalone-using-an-api-call) features.',
    ),
  'storeAndForward?': type(StoreAndForwardSchema)
    .or('null')
    .describe(
      'Settings for store-and-forward offline payments. The `maxAmount`, `maxPayments`, and `supportedCardTypes` parameters must be configured, either in the request or inherited from a higher level in your account structure.',
    ),
  'surcharge?': type(SurchargeSchema)
    .or('null')
    .describe(
      'Settings for payment [surcharge](https://docs.adyen.com/point-of-sale/surcharge) features.',
    ),
  'tapToPay?': type(TapToPaySchema).or('null').describe('Settings for Tap to Pay.'),
  'terminalInstructions?': type(TerminalInstructionsSchema)
    .or('null')
    .describe('Settings to define the behaviour of the payment terminal.'),
  'timeouts?': type(TimeoutsSchema)
    .or('null')
    .describe(
      'Settings for device [time-outs](https://docs.adyen.com/point-of-sale/pos-timeouts#device-time-out).',
    ),
  'wifiProfiles?': type(WifiProfilesSchema)
    .or('null')
    .describe('Remote Wi-Fi profiles for WPA and WPA2 PSK and EAP Wi-Fi networks.'),
  '+': 'reject',
})

export type TerminalSettingsSchema = typeof TerminalSettingsSchema.infer

export const TestCompanyWebhookRequestSchema = type({
  'merchantIds?': type('string[]').describe(
    'List of `merchantId` values for which test webhooks will be sent. The list can have a maximum of 20 `merchantId` values.\n\nIf not specified, we send sample notifications to all the merchant accounts that the webhook is configured for. If this is more than 20 merchant accounts, use this list to specify a subset of the merchant accounts for which to send test notifications.',
  ),
  'notification?': CustomNotificationSchema.describe(
    'Custom test notification object. Required when the [`types`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookId}/test__reqParam_types) list contains **CUSTOM**.',
  ),
  'types?': type('string[]').describe(
    'List of event codes for which to send test notifications. Only the webhook types below are supported. \n\nPossible values if webhook `type`: **standard**:\n\n* **AUTHORISATION**\n* **CHARGEBACK_REVERSED**\n* **ORDER_CLOSED**\n* **ORDER_OPENED**\n* **PAIDOUT_REVERSED**\n* **PAYOUT_THIRDPARTY**\n* **REFUNDED_REVERSED**\n* **REFUND_WITH_DATA**\n* **REPORT_AVAILABLE**\n* **CUSTOM** - set your custom notification fields in the [`notification`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookId}/test__reqParam_notification) object.\n\nPossible values if webhook `type`: **banktransfer-notification**:\n\n* **PENDING**\n\nPossible values if webhook `type`: **report-notification**:\n\n* **REPORT_AVAILABLE**\n\nPossible values if webhook `type`: **ideal-notification**:\n\n* **AUTHORISATION**\n\nPossible values if webhook `type`: **pending-notification**:\n\n* **PENDING**\n',
  ),
  '+': 'reject',
})

export type TestCompanyWebhookRequestSchema = typeof TestCompanyWebhookRequestSchema.infer

export const TestOutputSchema = type({
  'merchantId?': type('string').describe(
    'Unique identifier of the merchant account that the notification is about.',
  ),
  'output?': type('string').describe(
    'A short, human-readable explanation of the test result.\n\nYour server must respond with **HTTP 2xx* for the test webhook to be successful (`data.status`: **success**). Find out more about [accepting notifications](https://docs.adyen.com/development-resources/webhooks/#accept-webhooks)\n\nYou can use the value of this field together with the [`responseCode`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/merchants/{merchantId}/webhooks/{id}/test__resParam_data-responseCode) value to troubleshoot unsuccessful test webhooks.',
  ),
  'requestSent?': type('string').describe(
    'The [body of the notification webhook](https://docs.adyen.com/development-resources/webhooks/understand-notifications#notification-structure) that was sent to your server.',
  ),
  'responseCode?': type('string').describe(
    "The HTTP response code for your server's response to the test webhook.\n\nYou can use the value of this field together with the the [`output`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/merchants/{merchantId}/webhooks/{id}/test__resParam_data-output) field value to troubleshoot failed test webhooks.",
  ),
  'responseTime?': type('string').describe(
    'The time between sending the test webhook and receiving the response from your server. You can use it as an indication of how long your server takes to process a webhook notification. Measured in milliseconds, for example **304 ms**.',
  ),
  status: type('string').describe(
    'The status of the test request. Possible values are:\n* **success**, `data.responseCode`: **2xx**.\n* **failed**, in all other cases.\n\nYou can use the value of the [`output`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/merchants/{merchantId}/webhooks/{id}/test__resParam_data-output) field together with the [`responseCode`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/merchants/{merchantId}/webhooks/{id}/test__resParam_data-responseCode) value to troubleshoot failed test webhooks.',
  ),
  '+': 'reject',
})

export type TestOutputSchema = typeof TestOutputSchema.infer

export const TestWebhookRequestSchema = type({
  'notification?': CustomNotificationSchema.describe(
    'Custom test notification object. Required when the [`types`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookId}/test__reqParam_types) list contains **CUSTOM**.',
  ),
  'types?': type('string[]').describe(
    'List of event codes for which to send test notifications. Only the webhook types below are supported. \n\nPossible values if webhook `type`: **standard**:\n\n* **AUTHORISATION**\n* **CHARGEBACK_REVERSED**\n* **ORDER_CLOSED**\n* **ORDER_OPENED**\n* **PAIDOUT_REVERSED**\n* **PAYOUT_THIRDPARTY**\n* **REFUNDED_REVERSED**\n* **REFUND_WITH_DATA**\n* **REPORT_AVAILABLE**\n* **CUSTOM** - set your custom notification fields in the [`notification`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookId}/test__reqParam_notification) object.\n\nPossible values if webhook `type`: **banktransfer-notification**:\n\n* **PENDING**\n\nPossible values if webhook `type`: **report-notification**:\n\n* **REPORT_AVAILABLE**\n\nPossible values if webhook `type`: **ideal-notification**:\n\n* **AUTHORISATION**\n\nPossible values if webhook `type`: **pending-notification**:\n\n* **PENDING**\n',
  ),
  '+': 'reject',
})

export type TestWebhookRequestSchema = typeof TestWebhookRequestSchema.infer

export const TestWebhookResponseSchema = type({
  'data?': type(TestOutputSchema)
    .array()
    .describe(
      'List with test results. Each test webhook we send has a list element with the result.',
    ),
  '+': 'reject',
})

export type TestWebhookResponseSchema = typeof TestWebhookResponseSchema.infer

export const UpdatableAddressSchema = type({
  'city?': type('string').describe('The name of the city.'),
  'line1?': type('string').describe('The street address.'),
  'line2?': type('string').describe('Second address line.'),
  'line3?': type('string').describe('Third address line.'),
  'postalCode?': type('string').describe('The postal code.'),
  'stateOrProvince?': type('string').describe(
    'The state or province code as defined in [ISO 3166-2](https://www.iso.org/standard/72483.html). For example, **ON** for Ontario, Canada.\n\nRequired for the following countries:\n - Australia\n- Brazil\n- Canada\n- India\n- Mexico\n- New Zealand\n- United States',
  ),
  '+': 'reject',
})

export type UpdatableAddressSchema = typeof UpdatableAddressSchema.infer

export const UpdateCompanyApiCredentialRequestSchema = type({
  'active?': type('boolean').describe('Indicates if the API credential is enabled.'),
  'allowedOrigins?': type('string[]').describe(
    'The new list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the API credential.',
  ),
  'associatedMerchantAccounts?': type('string[]').describe(
    'List of merchant accounts that the API credential has access to.',
  ),
  'description?': type('string').describe('Description of the API credential.'),
  'roles?': type('string[]').describe(
    "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
  ),
  'subjectDN?': type('string').describe('The subject DN of the certificate issued by Adyen.'),
  '+': 'reject',
})

export type UpdateCompanyApiCredentialRequestSchema =
  typeof UpdateCompanyApiCredentialRequestSchema.infer

export const UpdateCompanyUserRequestSchema = type({
  'accountGroups?': type('string[]').describe(
    'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
  ),
  'active?': type('boolean').describe('Indicates whether this user is active.'),
  'associatedMerchantAccounts?': type('string[]').describe(
    'The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) to associate the user with.',
  ),
  'email?': type('string').describe('The email address of the user.'),
  'loginMethod?': type('string').describe(
    'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
  ),
  'name?': Name2Schema.describe("The user's full name."),
  'roles?': type('string[]').describe(
    'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
  ),
  'timeZoneCode?': type('string').describe(
    'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
  ),
  '+': 'reject',
})

export type UpdateCompanyUserRequestSchema = typeof UpdateCompanyUserRequestSchema.infer

export const UpdateCompanyWebhookRequestSchema = type({
  'acceptsExpiredCertificate?': type('boolean').describe(
    'Indicates if expired SSL certificates are accepted. Default value: **false**.',
  ),
  'acceptsSelfSignedCertificate?': type('boolean').describe(
    'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
  ),
  'acceptsUntrustedRootCertificate?': type('boolean').describe(
    'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
  ),
  'active?': type('boolean').describe(
    'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
  ),
  'additionalSettings?': AdditionalSettingsSchema.describe(
    'Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional settings](https://docs.adyen.com/development-resources/webhooks/additional-settings).',
  ),
  'communicationFormat?': type("'http' | 'json' | 'soap'").describe(
    'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
  ),
  'description?': type('string').describe('Your description for this webhook configuration.'),
  'encryptionProtocol?': type("'HTTP' | 'TLSv1.2' | 'TLSv1.3'").describe(
    'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
  ),
  'filterMerchantAccountType?': type(
    "'allAccounts' | 'excludeAccounts' | 'includeAccounts'",
  ).describe(
    'Shows how merchant accounts are filtered when configuring the webhook. Possible values:\n* **includeAccounts**: The webhook is configured for the merchant accounts listed in `filterMerchantAccounts`.\n* **excludeAccounts**: The webhook is not configured for the merchant accounts listed in `filterMerchantAccounts`.\n* **allAccounts**: Includes all merchant accounts, and does not require specifying `filterMerchantAccounts`.',
  ),
  'filterMerchantAccounts?': type('string[]').describe(
    'A list of merchant account names that are included or excluded from receiving the webhook. Inclusion or exclusion is based on the value defined for `filterMerchantAccountType`.\n\nRequired if `filterMerchantAccountType` is either:\n* **includeAccounts**\n* **excludeAccounts**\n\nNot needed for `filterMerchantAccountType`: **allAccounts**.',
  ),
  'networkType?': type("'local' | 'public'").describe(
    'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
  ),
  'password?': type('string').describe('Password to access the webhook URL.'),
  'populateSoapActionHeader?': type('boolean').describe(
    'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
  ),
  'url?': type('string').describe(
    'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
  ),
  'username?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Username to access the webhook URL.'),
  '+': 'reject',
})

export type UpdateCompanyWebhookRequestSchema = typeof UpdateCompanyWebhookRequestSchema.infer

export const UpdateMerchantApiCredentialRequestSchema = type({
  'active?': type('boolean').describe('Indicates if the API credential is enabled.'),
  'allowedOrigins?': type('string[]').describe(
    'The new list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the API credential.',
  ),
  'description?': type('string').describe('Description of the API credential.'),
  'roles?': type('string[]').describe(
    "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
  ),
  'subjectDN?': type('string').describe('The subject DN of the certificate issued by Adyen.'),
  '+': 'reject',
})

export type UpdateMerchantApiCredentialRequestSchema =
  typeof UpdateMerchantApiCredentialRequestSchema.infer

export const UpdateMerchantUserRequestSchema = type({
  'accountGroups?': type('string[]').describe(
    'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
  ),
  'active?': type('boolean').describe(
    'Sets the status of the user to active (**true**) or inactive (**false**).',
  ),
  'email?': type('string').describe('The email address of the user.'),
  'loginMethod?': type('string').describe(
    'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
  ),
  'name?': Name2Schema.describe("The user's full name."),
  'roles?': type('string[]').describe(
    'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
  ),
  'timeZoneCode?': type('string').describe(
    'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
  ),
  '+': 'reject',
})

export type UpdateMerchantUserRequestSchema = typeof UpdateMerchantUserRequestSchema.infer

export const UpdateMerchantWebhookRequestSchema = type({
  'acceptsExpiredCertificate?': type('boolean').describe(
    'Indicates if expired SSL certificates are accepted. Default value: **false**.',
  ),
  'acceptsSelfSignedCertificate?': type('boolean').describe(
    'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
  ),
  'acceptsUntrustedRootCertificate?': type('boolean').describe(
    'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
  ),
  'active?': type('boolean').describe(
    'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
  ),
  'additionalSettings?': AdditionalSettingsSchema.describe(
    'Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional settings](https://docs.adyen.com/development-resources/webhooks/additional-settings).',
  ),
  'communicationFormat?': type("'http' | 'json' | 'soap'").describe(
    'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
  ),
  'description?': type('string').describe('Your description for this webhook configuration.'),
  'encryptionProtocol?': type("'HTTP' | 'TLSv1.2' | 'TLSv1.3'").describe(
    'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
  ),
  'networkType?': type("'local' | 'public'").describe(
    'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
  ),
  'password?': type('string').describe('Password to access the webhook URL.'),
  'populateSoapActionHeader?': type('boolean').describe(
    'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
  ),
  'url?': type('string').describe(
    'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
  ),
  'username?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Username to access the webhook URL.'),
  '+': 'reject',
})

export type UpdateMerchantWebhookRequestSchema = typeof UpdateMerchantWebhookRequestSchema.infer

export const UpdatePaymentMethodInfoSchema = type({
  'accel?': AccelUpdateInfoSchema.describe('Details to provide if `type` is **accel**.'),
  'affirm?': AffirmUpdateInfoSchema.describe('Details to provide if `type` is **affirm**.'),
  'bcmc?': BcmcUpdateInfoSchema.describe('Details to provide if `type` is **bcmc** (Bancontact).'),
  'boncard?': BoncardUpdateInfoSchema.describe('Details to provide if `type` is **boncard**.'),
  'carnet?': GenericPmWithTdiUpdateInfoSchema.describe(
    'Details to provide if `type` is **carnet**.',
  ),
  'cartesBancaires?': CartesBancairesUpdateInfoSchema.describe(
    'Details to provide if `type` is **cartebancaire**.',
  ),
  'cashapp?': CashAppUpdateInfoSchema.describe('Details to provide if `type` is **cashapp**.'),
  'countries?': type('string[]').describe(
    'The list of countries where a payment method is available. By default, all countries supported by the payment method.',
  ),
  'cup?': GenericPmWithTdiUpdateInfoSchema.describe(
    'Details to provide if `type` is **cup** (China Union Pay).',
  ),
  'currencies?': type('string[]').describe(
    'The list of currencies that a payment method supports. By default, all currencies supported by the payment method.',
  ),
  'customRoutingFlags?': type('string[]').describe('Custom routing flags for acquirer routing.'),
  'diners?': GenericPmWithTdiUpdateInfoSchema.describe(
    'Details to provide if `type` is **diners**.\nFor merchants operating in Japan, Diners payments are processed through the JCB network. This means that you must include [JCB-specific fields](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-jcb) in this object.',
  ),
  'discover?': GenericPmWithTdiUpdateInfoSchema.describe(
    'Details to provide if `type` is **discover**.\nFor merchants operating in Japan, request [Diners](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-diners) payment method instead. Discover is automatically requested, together with Diners.',
  ),
  'ebt?': EbtUpdateInfoSchema.describe('Details to provide if `type` is **ebt**.'),
  'eft_directdebit_CA?': GenericPmWithTdiUpdateInfoSchema.describe(
    'Details to provide if `type` is **eft_directdebit_CA** (EFT PAD).',
  ),
  'eftpos_australia?': GenericPmWithTdiUpdateInfoSchema.describe(
    'Details to provide if `type` is **eftpos_australia**.',
  ),
  'enabled?': type('boolean').describe(
    'Indicates whether the payment method is enabled (**true**) or disabled (**false**).',
  ),
  'girocard?': GenericPmWithTdiUpdateInfoSchema.describe(
    'Details to provide if `type` is **girocard**.',
  ),
  'ideal?': GenericPmWithTdiUpdateInfoSchema.describe('Details to provide if `type` is **ideal**.'),
  'interac_card?': GenericPmWithTdiUpdateInfoSchema.describe(
    'Details to provide if `type` is **interac_card**.',
  ),
  'jcb?': GenericPmWithTdiUpdateInfoSchema.describe(
    'Details to provide if `type` is **jcb**.\nFor merchants operating in Japan, `midNumber`, `reuseMidNumber`, and `serviceLevel` fields are required.\nFor merchants operating outside of Japan, these fields are not required.',
  ),
  'maestro?': GenericPmWithTdiUpdateInfoSchema.describe(
    'Details to provide if `type` is **maestro**.\nIn the US, `maestro` is not supported; use `maestro_usa` instead. ',
  ),
  'maestro_usa?': GenericPmWithTdiUpdateInfoSchema.describe(
    'Details to provide if `type` is **maestro_usa**.\nOnly for Maestro USA, otherwise use `maestro`.',
  ),
  'mc?': GenericPmWithTdiUpdateInfoSchema.describe('Details to provide if `type` is **mc**.'),
  'nyce?': NyceUpdateInfoSchema.describe('Details to provide if `type` is **nyce**.'),
  'paybybank_plaid?': PayByBankPlaidUpdateInfoSchema.describe(
    'Details to provide if `type` is **paybybank_plaid**.',
  ),
  'paybybank_plaid_ca?': PayByBankPlaidUpdateInfoSchema.describe(
    'Details to provide if `type` is **paybybank_plaid_ca**.',
  ),
  'pulse?': PulseUpdateInfoSchema.describe('Details to provide if `type` is **pulse**.'),
  'sepadirectdebit?': SepaDirectDebitUpdateInfoSchema.describe(
    'Details to provide if `type` is **sepadirectdebit**.',
  ),
  'star?': StarUpdateInfoSchema.describe('Details to provide if `type` is **star**.'),
  'storeId?': type('string').describe('The store for this payment method'),
  'storeIds?': type('string[]').describe('The list of stores for this payment method'),
  'visa?': GenericPmWithTdiUpdateInfoSchema.describe('Details to provide if `type` is **visa**.'),
  '+': 'reject',
})

export type UpdatePaymentMethodInfoSchema = typeof UpdatePaymentMethodInfoSchema.infer

export const UpdatePayoutSettingsRequestSchema = type({
  'enabled?': type('boolean').describe(
    'Indicates if payouts to this bank account are enabled. Default: **true**.\n\nTo receive payouts into this bank account, both `enabled` and `allowed` must be **true**.',
  ),
  '+': 'reject',
})

export type UpdatePayoutSettingsRequestSchema = typeof UpdatePayoutSettingsRequestSchema.infer

export const UpdateSplitConfigurationLogicRequestSchema = type({
  'acquiringFees?': type("'deductFromLiableAccount' | 'deductFromOneBalanceAccount'").describe(
    'Deducts the acquiring fees (the aggregated amount of interchange and scheme fee) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
  ),
  'additionalCommission?': AdditionalCommissionSchema.describe(
    "Defines whether to book an additional commission for payments to your user's balance account. The commission amount can be defined as a fixed amount (specified in minor units), a percentage (specified in basis points), or both.",
  ),
  'adyenCommission?': type("'deductFromLiableAccount' | 'deductFromOneBalanceAccount'").describe(
    'Deducts the transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/guides/payments-training-guide/get-the-best-from-your-card-processing) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
  ),
  'adyenFees?': type("'deductFromLiableAccount' | 'deductFromOneBalanceAccount'").describe(
    'Deducts the fees due to Adyen (markup or commission) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
  ),
  'adyenMarkup?': type("'deductFromLiableAccount' | 'deductFromOneBalanceAccount'").describe(
    'Deducts the transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/what-is-interchange) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
  ),
  'chargeback?': type(
    "'deductFromLiableAccount' | 'deductFromOneBalanceAccount' | 'deductAccordingToSplitRatio'",
  ).describe(
    'Specifies how and from which balance account(s) to deduct the chargeback amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**.',
  ),
  'chargebackCostAllocation?': type(
    "'deductFromLiableAccount' | 'deductFromOneBalanceAccount'",
  ).describe(
    'Deducts the chargeback costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
  ),
  commission: CommissionSchema.describe(
    "Defines your platform's commission for the processed payments as a fixed amount (specified in minor units), a percentage (specified in basis points), or both. The commission is booked to your platform's liable balance account.",
  ),
  'dcc?': SplitDccSchema.describe(
    'Defines the logic for booking the markup paid by the customer for Dynamic Currency Conversion (DCC).\n\n> This field is in pilot phase, and not yet available for all platforms.',
  ),
  'interchange?': type("'deductFromLiableAccount' | 'deductFromOneBalanceAccount'").describe(
    'Deducts the interchange fee from specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
  ),
  'paymentFee?': type("'deductFromLiableAccount' | 'deductFromOneBalanceAccount'").describe(
    "Deducts all transaction fees incurred by the payment from the specified balance account. The transaction fees include the acquiring fees (interchange and scheme fee), and the fees due to Adyen (markup or commission). You can book any and all these fees to different balance account by specifying other transaction fee parameters in your split configuration profile:\n\n- [`adyenCommission`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenCommission): The transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`adyenMarkup`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenMarkup): The transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`schemeFee`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-schemeFee): The fee paid to the card scheme for using their network.\n- [`interchange`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-interchange): The fee paid to the issuer for each payment transaction made with the card network.\n- [`adyenFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenFees): The aggregated amount of Adyen's commission and markup.\n- [`acquiringFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-acquiringFees): The aggregated amount of the interchange and scheme fees.\n\nIf you don't include at least one transaction fee type in the `splitLogic` object, Adyen updates the payment request with the `paymentFee` parameter, booking all transaction fees to your platform's liable balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.",
  ),
  'refund?': type(
    "'deductFromLiableAccount' | 'deductFromOneBalanceAccount' | 'deductAccordingToSplitRatio'",
  ).describe(
    'Specifies how and from which balance account(s) to deduct the refund amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**',
  ),
  'refundCostAllocation?': type(
    "'deductFromLiableAccount' | 'deductFromOneBalanceAccount'",
  ).describe(
    'Deducts the refund costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
  ),
  'remainder?': type("'addToLiableAccount' | 'addToOneBalanceAccount'").describe(
    'Books the amount left over after currency conversion to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
  ),
  'schemeFee?': type("'deductFromLiableAccount' | 'deductFromOneBalanceAccount'").describe(
    'Deducts the scheme fee from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
  ),
  'splitLogicId?': type('string').describe(
    'Unique identifier of the collection of split instructions that are applied when the rule conditions are met.',
  ),
  'surcharge?': type("'addToLiableAccount' | 'addToOneBalanceAccount'").describe(
    'Books the surcharge amount to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**',
  ),
  'tip?': type("'addToLiableAccount' | 'addToOneBalanceAccount'").describe(
    'Books the tips (gratuity) to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
  ),
  '+': 'reject',
})

export type UpdateSplitConfigurationLogicRequestSchema =
  typeof UpdateSplitConfigurationLogicRequestSchema.infer

export const UpdateSplitConfigurationRequestSchema = type({
  description: type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe('Your description for the split configuration.'),
  '+': 'reject',
})

export type UpdateSplitConfigurationRequestSchema =
  typeof UpdateSplitConfigurationRequestSchema.infer

export const UpdateSplitConfigurationRuleRequestSchema = type({
  'cardUsageType?': type("'commercial' | 'consumer' | 'ANY'").describe(
    'The card usage type condition that determines whether the split logic applies to commercial cards, consumer cards, or all cards.\n\n* **ANY** (default): The split logic applies to all cards, regardless of its usage type.\n* **commercial**: The split logic applies to commercial cards only.\n* **consumer**: The split logic applies to consumer cards only.',
  ),
  currency: type('string').describe(
    'The currency condition that defines whether the split logic applies.\nIts value must be a three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217).',
  ),
  fundingSource: type('string').describe(
    'The funding source of the payment method.\n\nPossible values:\n* **credit**\n* **debit**\n* **prepaid**\n* **deferred_debit**\n* **charged**\n* **ANY**',
  ),
  paymentMethod: type('string').describe(
    'The payment method condition that defines whether the split logic applies.\n\nPossible values:\n* [Payment method variant](https://docs.adyen.com/development-resources/paymentmethodvariant): Apply the split logic for a specific payment method.\n* **ANY**: Apply the split logic for all available payment methods.',
  ),
  shopperInteraction: type('string').describe(
    'The sales channel condition that defines whether the split logic applies.\n\nPossible values:\n* **Ecommerce**: Online transactions where the cardholder is present.\n* **ContAuth**: Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer).\n* **Moto**: Mail-order and telephone-order transactions where the customer is in contact with the merchant via email or telephone.\n* **POS**: Point-of-sale transactions where the customer is physically present to make a payment using a secure payment terminal.\n* **ANY**: All sales channels.',
  ),
  '+': 'reject',
})

export type UpdateSplitConfigurationRuleRequestSchema =
  typeof UpdateSplitConfigurationRuleRequestSchema.infer

export const UpdateStoreRequestSchema = type({
  'address?': UpdatableAddressSchema.describe(
    'The address of the store. It is not possible to update the country of the store.',
  ),
  'businessLineIds?': type('string[]').describe(
    'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businessLines__resParam_id) that the store is associated with.',
  ),
  'description?': type('string').describe('The description of the store.'),
  'externalReferenceId?': type('string').describe(
    'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
  ),
  'phoneNumber?': type('string').describe(
    'The phone number of the store in [E.164](https://en.wikipedia.org/wiki/E.164) format: a plus sign (`+`), the country code, and the phone number. For example, **+13123456789**.\n\nYou can include spaces, hyphens, or brackets, such as **+1 (312) 345-6789**. We reject phone numbers that do not start with `+` and the country code, such as **3123456789** or **0031201234567**.\n\nThe phone number can be from a different country than the store address.',
  ),
  'splitConfiguration?': StoreSplitConfigurationSchema.describe(
    'Rules for Adyen for Platforms merchants to split the transaction amount and fees.',
  ),
  'status?': type("'active' | 'closed' | 'inactive'").describe(
    "The status of the store. Possible values are:\n\n- **active**: This value is assigned automatically when a store is created. \n- **inactive**: The maximum [transaction limits and number of Store-and-Forward transactions](https://docs.adyen.com/point-of-sale/determine-account-structure/configure-features#payment-features) for the store are set to 0. This blocks new transactions, but captures are still possible.\n- **closed**: The terminals of the store are reassigned to the merchant inventory, so they can't process payments.\n\nYou can change the status from **active** to **inactive**, and from **inactive** to **active** or **closed**. \nOnce **closed**, a store can't be reopened.",
  ),
  'subMerchantData?': SubMerchantDataSchema.describe(
    'The sub-merchant data relevant for registered payment facilitators transacting on standalone terminals.',
  ),
  '+': 'reject',
})

export type UpdateStoreRequestSchema = typeof UpdateStoreRequestSchema.infer

export const UploadAndroidAppResponseSchema = type({
  'id?': type('string').describe('The unique identifier of the uploaded Android app.'),
  '+': 'reject',
})

export type UploadAndroidAppResponseSchema = typeof UploadAndroidAppResponseSchema.infer

export const UploadAndroidCertificateResponseSchema = type({
  'id?': type('string').describe('The unique identifier of the uploaded Android certificate.'),
  '+': 'reject',
})

export type UploadAndroidCertificateResponseSchema =
  typeof UploadAndroidCertificateResponseSchema.infer

export const AssetUploadRequestSchema = type({
  file: type('File').describe(
    'The asset file. The part must declare a specific supported Content-Type; which Content-Type is accepted depends on the asset `type` and terminal `model` (see the endpoint description for the full mapping). The file extension is derived from it. A request with a generic or missing Content-Type such as application/octet-stream is rejected with response code **422**. The maximum asset size depends on the terminal model: up to 100 MB for SFO1 and M450, or 10 MB for all other models.',
  ),
}).describe('Multipart form data for uploading a single terminal theme asset.')

export type AssetUploadRequestSchema = typeof AssetUploadRequestSchema.infer

export const CampaignStatusTransitionSchema = type("'activate' | 'end'")

export type CampaignStatusTransitionSchema = typeof CampaignStatusTransitionSchema.infer

export const ClientCertificateWithChainSchema = type({
  caChain: type('string[]').describe(
    'Certificate chain with intermediates and Management Certificate Authority Root which excludes the signed client certificate leaf',
  ),
  id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The unique identifier of the client certificate'),
  leaf: type('string').describe('Signed client certificate as a Base64-encoded DER string'),
  serialNumber: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Serial number of client certificate'),
  subjectDN: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Subject DN (Distinguished Name) of client certificate. Server-generated from `companyId` and `apiCredential`; see the enroll operation for details.',
    ),
})

export type ClientCertificateWithChainSchema = typeof ClientCertificateWithChainSchema.infer

export const CertificateSearchResponseSchema = type({
  data: type(ClientCertificateWithChainSchema).array(),
})

export type CertificateSearchResponseSchema = typeof CertificateSearchResponseSchema.infer

export const ClientCertificateRequestSchema = type({
  apiCredential: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      "The API Credential that you want to use this certificate with, in the format 'ws_*@Company.*'.\nNOTE: You must assign the DN on that specified API credential with the one from the generated client certificate. Accomplish this either through the Customer Area API Credential page or the PATCH endpoint for apiCredentials\n",
    ),
  certificateSigningRequest: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Certificate signing request. Must be a Base64-encoded DER string. Only the public key is enrolled; see the enroll operation for subject handling.',
    ),
})

export type ClientCertificateRequestSchema = typeof ClientCertificateRequestSchema.infer

export const ThemeModeSchema = type("'dark' | 'light'").describe(
  'The terminal display mode. Possible values: **dark**, **light**.',
)

export type ThemeModeSchema = typeof ThemeModeSchema.infer

export const CreateThemeRequestSchema = type({
  mode: ThemeModeSchema.describe(
    'The terminal display mode. Possible values: **dark** for a dark screen background, or **light** for a light screen background.',
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'The name of the theme. Must be unique within the account specified in the path. Maximum 255 characters.',
    ),
}).describe('The request body for creating a new terminal theme.')

export type CreateThemeRequestSchema = typeof CreateThemeRequestSchema.infer

export const CreateThemeResponseSchema = type({
  id: type('string').describe(
    'The unique identifier of the theme. This value is generated by Adyen.',
  ),
  mode: ThemeModeSchema.describe(
    'The terminal display mode. Possible values: **dark**, **light**.',
  ),
  name: type('string').describe('The name of the theme.'),
}).describe('The response containing the created terminal theme details.')

export type CreateThemeResponseSchema = typeof CreateThemeResponseSchema.infer

export const DefaultErrorResponseEntitySchema = type({
  'detail?': type('string').describe(
    'A human-readable explanation specific to this occurrence of the problem.',
  ),
  'errorCode?': type('string').describe('Unique business error code.'),
  'instance?': type('string').describe(
    'A URI that identifies the specific occurrence of the problem if applicable.',
  ),
  'invalidFields?': type(InvalidFieldSchema)
    .array()
    .describe('Array of fields with validation errors when applicable.'),
  'requestId?': type('string').describe('The unique reference for the request.'),
  'status?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP status code.',
  ),
  'title?': type('string').describe('A short, human-readable summary of the problem type.'),
  'type?': type('string').describe(
    'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
  ),
}).describe('Standardized error response following RFC-7807 format')

export type DefaultErrorResponseEntitySchema = typeof DefaultErrorResponseEntitySchema.infer

export const DisplayTextFieldSchema = type("'causeName' | 'nonprofitName'")

export type DisplayTextFieldSchema = typeof DisplayTextFieldSchema.infer

export const DonationAmountSchema = type({
  amounts: type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 3'))
    .describe(
      'The donation amounts in minor units. The list must contain at least one amount and no more than three amounts.',
    ),
  currencyCode: type('string')
    .and(/^[A-Z]{3}$/)
    .describe(
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes).',
    ),
})

export type DonationAmountSchema = typeof DonationAmountSchema.infer

export const DonationAmountUpdateSchema = type({
  'amounts?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 3'))
    .describe(
      'The donation amounts in minor units. The list must contain at least one amount and no more than three amounts.',
    ),
  'currencyCode?': type('string')
    .and(/^[A-Z]{3}$/)
    .describe(
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes).',
    ),
})

export type DonationAmountUpdateSchema = typeof DonationAmountUpdateSchema.infer

export const DonationFlowSchema = type("'oneStep' | 'twoStep'")

export type DonationFlowSchema = typeof DonationFlowSchema.infer

export const DonationTypeSchema = type("'roundup' | 'fixedAmounts' | 'fixedAmountsRoundup'")

export type DonationTypeSchema = typeof DonationTypeSchema.infer

export const InPersonDonationSettingsResponseSchema = type({
  'amounts?': type(DonationAmountSchema)
    .array()
    .describe(
      'The currency and fixed amounts for donations. We automatically add calculated amounts in other currencies for participating stores that use a different currency than the default.',
    ),
  'defaultCurrency?': type('string').describe(
    'The currency that was used in the request to set fixed donation amounts. Format: three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes).',
  ),
  'displayTextField?': DisplayTextFieldSchema.describe(
    'The text shown on the payment terminal, asking the shopper for a donation.',
  ),
  'donationFlow?': DonationFlowSchema.describe(
    'The interaction flow for in-person donations: complete payment for the purchase and the donation in one go, or separately.',
  ),
  'donationType?': DonationTypeSchema.describe(
    'The type of donation to collect from the shopper. Possible values: \n\n- **roundup**: Round up the transaction amount.\n\n- **fixedAmounts**: Choose a fixed amount.\n\n- **fixedAmountsRoundup**: Round up, or choose a fixed amount.',
  ),
  'merchantAccounts?': type('string[]').describe(
    'The merchant accounts for this sales channel that are associated with the donation campaign.',
  ),
  'presentCardTimeoutMs?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The time, in milliseconds, that the terminal waits for the shopper to present their card.',
    ),
  'promptTimeoutMs?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The time, in milliseconds, that the terminal waits for the shopper to respond to the text asking for a donation.',
    ),
  'storeIds?': type('string[]').describe(
    'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
  ),
})

export type InPersonDonationSettingsResponseSchema =
  typeof InPersonDonationSettingsResponseSchema.infer

export const DonationCampaignNonprofitCauseSchema = type({
  'bannerUrl?': type('string').describe(
    'The URL to the banner showing the cause that the nonprofit organization supports.',
  ),
  'causeId?': type('string').describe(
    'The unique identifier of the nonprofit cause. This value is generated by Adyen.',
  ),
  'description?': type('string').describe(
    'The description of the cause that the nonprofit supports.',
  ),
  'globalWebsiteUrl?': type('string').describe(
    'The URL to the website of the nonprofit organization.',
  ),
  'goals?': type('string[]').describe(
    'The United Nations Sustainable Development Goals (UN SDGs) supported by the nonprofit organization, specified in the format `unsdg_<number>`, where the number is the number of the UN SDG. For example, **unsdg_1**.',
  ),
  'logoUrl?': type('string').describe('The URL to the logo of the nonprofit organization.'),
  'nonprofitName?': type('string').describe('The name of the nonprofit organization.'),
  'termsAndConditionsUrl?': type('string').describe(
    'The URL to the terms and conditions of the nonprofit organization.',
  ),
})

export type DonationCampaignNonprofitCauseSchema = typeof DonationCampaignNonprofitCauseSchema.infer

export const OnlineDonationSettingsResponseSchema = type({
  'amounts?': type(DonationAmountSchema)
    .array()
    .describe(
      'The currency and fixed amounts for donations. We automatically add calculated amounts in other currencies for participating stores that use a different currency than the default.',
    ),
  'defaultCurrency?': type('string').describe(
    'The currency that was used in the request to set fixed donation amounts. Format: three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes).',
  ),
  'donationType?': DonationTypeSchema.describe(
    'The type of donation to collect from the shopper. Possible values: \n\n- **roundup**: Round up the transaction amount.\n\n- **fixedAmounts**: Choose a fixed amount.\n\n- **fixedAmountsRoundup**: Round up, or choose a fixed amount.',
  ),
  'merchantAccounts?': type('string[]').describe(
    'The merchant accounts for this sales channel that are associated with the donation campaign.',
  ),
  'storeIds?': type('string[]').describe(
    'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
  ),
})

export type OnlineDonationSettingsResponseSchema = typeof OnlineDonationSettingsResponseSchema.infer

export const DonationCampaignStatusSchema = type("'active' | 'inactive' | 'ended'")

export type DonationCampaignStatusSchema = typeof DonationCampaignStatusSchema.infer

export const DonationCampaignSchema = type({
  'accountHolderIds?': type('string[]').describe(
    'The unique identifiers of the account holders associated with the donation campaign.',
  ),
  'activatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the campaign started, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. For example, 2026-06-18T10:28:59.820+00:00',
  ),
  'endedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the campaign stopped, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.  For example, 2026-06-18T10:28:59.820+00:00.',
  ),
  id: type('string').describe(
    'The unique identifier of the donation campaign. This value is generated by Adyen.',
  ),
  'inPerson?': InPersonDonationSettingsResponseSchema.describe(
    'The settings for in-person donations collected as part of the campaign.',
  ),
  name: type('string').describe('The name of the donation campaign.'),
  nonprofitCause: DonationCampaignNonprofitCauseSchema.describe(
    'The nonprofit cause that the campaign supports.',
  ),
  'online?': OnlineDonationSettingsResponseSchema.describe(
    'The settings for online donations collected as part of the campaign.',
  ),
  status: DonationCampaignStatusSchema.describe('The current status of the donation campaign.'),
})

export type DonationCampaignSchema = typeof DonationCampaignSchema.infer

export const InPersonDonationSettingsSchema = type({
  'defaultAmount?': DonationAmountSchema.describe('The default amount for donations.'),
  displayTextField: DisplayTextFieldSchema.describe(
    'The text shown on the payment terminal, either the name or the cause of the nonprofit organization.',
  ),
  donationFlow: DonationFlowSchema.describe(
    'The interaction flow for in-person donations. Possible values: \n\n- **oneStep**: The shopper presents their payment method for the payment and the donation in one go, after the donation. \n\n- **twoStep**: The shopper presents their payment method twice: after the payment and after the donation.',
  ),
  'donationType?': DonationTypeSchema.describe(
    'The type of donation to collect from the shopper. Possible values: \n\n- **roundup**: Round up the transaction amount.\n\n- **fixedAmounts**: Choose a fixed amount.\n\n- **fixedAmountsRoundup**: Round up, or choose a fixed amount.',
  ),
  'merchantAccounts?': type('string[]').describe(
    'The merchant accounts for this sales channel that are associated with the donation campaign.',
  ),
  'presentCardTimeoutMs?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Required if `donationFlow` is set to **twoStep**. The time, in milliseconds, that the terminal waits for the shopper to present their card. Defaults to **10000** (10 seconds). Range: 5000 to 15000.',
    ),
  'promptTimeoutMs?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The time, in milliseconds, that the terminal waits for the shopper to make a selection on the donation screen. Defaults to **10000** (10 seconds). Range: 5000 to 15000.',
    ),
  'storeIds?': type('string[]').describe(
    'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
  ),
})

export type InPersonDonationSettingsSchema = typeof InPersonDonationSettingsSchema.infer

export const OnlineDonationSettingsSchema = type({
  'defaultAmount?': DonationAmountSchema.describe('The default amount for donations.'),
  'donationType?': DonationTypeSchema.describe(
    'The type of donation to collect from the shopper. Possible values: \n\n- **roundup**: Round up the transaction amount.\n\n- **fixedAmounts**: Choose a fixed amount.\n\n- **fixedAmountsRoundup**: Round up, or choose a fixed amount.',
  ),
  'merchantAccounts?': type('string[]').describe(
    'The merchant accounts for this sales channel that are associated with the donation campaign.',
  ),
  'storeIds?': type('string[]').describe(
    'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
  ),
})

export type OnlineDonationSettingsSchema = typeof OnlineDonationSettingsSchema.infer

export const DonationCampaignRequestSchema = type({
  'accountHolderIds?': type('string[]').describe(
    'The unique identifiers of the account holders associated with the donation campaign.',
  ),
  'inPerson?': InPersonDonationSettingsSchema.describe(
    'The settings for in-person donations collected as part of the campaign.',
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The name of the donation campaign.'),
  nonprofitCauseId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The unique identifier of the nonprofit cause that the campaign supports.'),
  'online?': OnlineDonationSettingsSchema.describe(
    'The settings for online donations collected as part of the campaign.',
  ),
})

export type DonationCampaignRequestSchema = typeof DonationCampaignRequestSchema.infer

export const InPersonDonationSettingsUpdateSchema = type({
  'defaultAmount?': type(DonationAmountUpdateSchema)
    .or('null')
    .describe('The default amount for donations.'),
  'displayTextField?': DisplayTextFieldSchema.describe(
    'The text shown on the payment terminal, either the name or the cause of the nonprofit organization.',
  ),
  'donationFlow?': DonationFlowSchema.describe(
    'The interaction flow for in-person donations. Possible values: \n\n- **oneStep**: The shopper presents their payment method for the payment and the donation in one go, after the donation. \n\n- **twoStep**: The shopper presents their payment method twice: after the payment and after the donation.',
  ),
  'donationType?': type(DonationTypeSchema)
    .or('null')
    .describe(
      'The type of donation to collect from the shopper. Possible values: \n\n- **roundup**: Round up the transaction amount.\n\n- **fixedAmounts**: Choose a fixed amount.\n\n- **fixedAmountsRoundup**: Round up, or choose a fixed amount.',
    ),
  'merchantAccounts?': type('string[] | null').describe(
    'The merchant accounts for this sales channel that are associated with the donation campaign.',
  ),
  'presentCardTimeoutMs?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'Required if `donationFlow` is set to **twoStep**. The time, in milliseconds, that the terminal waits for the shopper to present their card. Defaults to **10000** (10 seconds). Range: 5000 to 15000.',
    ),
  'promptTimeoutMs?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'The time, in milliseconds, that the terminal waits for the shopper to make a selection on the donation screen. Defaults to **10000** (10 seconds). Range: 5000 to 15000.',
    ),
  'storeIds?': type('string[] | null').describe(
    'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
  ),
})

export type InPersonDonationSettingsUpdateSchema = typeof InPersonDonationSettingsUpdateSchema.infer

export const OnlineDonationSettingsUpdateSchema = type({
  'defaultAmount?': type(DonationAmountUpdateSchema)
    .or('null')
    .describe('The default amount for donations.'),
  'donationType?': type(DonationTypeSchema)
    .or('null')
    .describe(
      'The type of donation to collect from the shopper. Possible values: \n\n- **roundup**: Round up the transaction amount.\n\n- **fixedAmounts**: Choose a fixed amount.\n\n- **fixedAmountsRoundup**: Round up, or choose a fixed amount.',
    ),
  'merchantAccounts?': type('string[] | null').describe(
    'The merchant accounts for this sales channel that are associated with the donation campaign.',
  ),
  'storeIds?': type('string[] | null').describe(
    'The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign.',
  ),
})

export type OnlineDonationSettingsUpdateSchema = typeof OnlineDonationSettingsUpdateSchema.infer

export const DonationCampaignUpdateSchema = type({
  'accountHolderIds?': type('string[] | null').describe(
    'The unique identifiers of the account holders associated with the donation campaign.',
  ),
  'inPerson?': type(InPersonDonationSettingsUpdateSchema)
    .or('null')
    .describe('The settings for in-person donations collected as part of the campaign.'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The name of the donation campaign.'),
  'online?': type(OnlineDonationSettingsUpdateSchema)
    .or('null')
    .describe('The settings for online donations collected as part of the campaign.'),
})

export type DonationCampaignUpdateSchema = typeof DonationCampaignUpdateSchema.infer

export const ListDonationCampaignsResponseSchema = type({
  '_links?': PaginationLinksSchema.describe('Pagination references.'),
  'campaigns?': type(DonationCampaignSchema).array().describe('The list of donation campaigns.'),
  itemsTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of items.',
  ),
  pagesTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of pages.',
  ),
})

export type ListDonationCampaignsResponseSchema = typeof ListDonationCampaignsResponseSchema.infer

export const ListNonprofitsRequestSchema = type({
  accountHolderIds: type('string[]')
    .and(type('unknown[] >= 1'))
    .describe(
      'The unique identifiers of the account holders to be included in a donation campaign.',
    ),
})

export type ListNonprofitsRequestSchema = typeof ListNonprofitsRequestSchema.infer

export const NonprofitCauseSchema = type({
  bannerUrl: type('string').describe('The URL to the banner of the cause.'),
  description: type('string').describe('The description of the cause.'),
  'id?': type('string').describe(
    'The unique identifier of the cause. This value is generated by Adyen.',
  ),
  locales: type('string[]').describe(
    'The locales that the cause supports, in [IETF BCP 47](https://en.wikipedia.org/wiki/IETF_language_tag) format.',
  ),
  name: type('string').describe('The name of the cause.'),
})

export type NonprofitCauseSchema = typeof NonprofitCauseSchema.infer

export const NonprofitSchema = type({
  causes: type(type(NonprofitCauseSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('The causes that the nonprofit supports.'),
  description: type('string').describe('The description of the nonprofit.'),
  goals: type('string[]').and(type('unknown[] >= 1')).describe('The goals of the nonprofit.'),
  'id?': type('string').describe(
    'The unique identifier of the nonprofit organization. This value is generated by Adyen.',
  ),
  locales: type('string[]')
    .and(type('unknown[] >= 1'))
    .describe(
      'The locales that the nonprofit supports, in [IETF BCP 47](https://en.wikipedia.org/wiki/IETF_language_tag) format.',
    ),
  logoUrl: type('string').describe('The URL to the logo of the nonprofit.'),
  name: type('string').describe('The name of the nonprofit.'),
  regions: type('string[]')
    .and(type('unknown[] >= 1'))
    .describe(
      'The regions where the nonprofit operates, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
    ),
  termsAndConditionsUrl: type('string').describe(
    'The URL to the terms and conditions of the nonprofit.',
  ),
  website: type('string').describe('The URL to the website of the nonprofit.'),
})

export type NonprofitSchema = typeof NonprofitSchema.infer

export const ListNonprofitsResponseSchema = type({
  '_links?': PaginationLinksSchema.describe('Pagination references.'),
  itemsTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of items.',
  ),
  'nonprofits?': type(NonprofitSchema).array().describe('The supported nonprofit organizations.'),
  pagesTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of pages.',
  ),
})

export type ListNonprofitsResponseSchema = typeof ListNonprofitsResponseSchema.infer

export const ThemeSummarySchema = type({
  id: type('string').describe('The unique identifier of the theme.'),
  mode: ThemeModeSchema.describe(
    'The terminal display mode. Possible values: **dark**, **light**.',
  ),
  name: type('string').describe('The name of the theme.'),
}).describe('The summary for a terminal theme in a list response.')

export type ThemeSummarySchema = typeof ThemeSummarySchema.infer

export const ListThemesResponseSchema = type({
  data: type(ThemeSummarySchema).array().describe('The list of themes for the requested page.'),
  hasNextPage: type('boolean').describe(
    'Indicates whether there are more themes after the current page.',
  ),
}).describe(
  'The response with the paginated list of terminal themes containing the metadata of the themes.',
)

export type ListThemesResponseSchema = typeof ListThemesResponseSchema.infer

export const ThemeAssetSchema = type({
  model: type('string').describe(
    'The terminal model that the asset is for. Must be one of the supported terminal models.',
  ),
  type: type('string').describe(
    'The screen type that the asset is for. Possible values: **logo**, **homeScreen**, **idleScreen**, **afterPaymentScreen**, **shopperEngagementScreen**.',
  ),
  url: type('string').describe(
    'The CDN URL for this asset, including the token as a query parameter (?token=). This URL is valid for 24 hours.',
  ),
}).describe('A single asset within a terminal theme, with a CDN URL.')

export type ThemeAssetSchema = typeof ThemeAssetSchema.infer

export const ThemeUpdateRequestSchema = type({
  'mode?': type("'dark' | 'light'").describe(
    'The terminal display mode. Possible values: **dark**, **light**.',
  ),
  'name?': type('string | null').describe(
    'The name of the theme. Must be unique per account within the same company context.',
  ),
}).describe('The request body for updating the metadata of a terminal theme.')

export type ThemeUpdateRequestSchema = typeof ThemeUpdateRequestSchema.infer

export const ThemeWithAssetDetailsSchema = type({
  assets: type(ThemeAssetSchema)
    .array()
    .describe(
      'The list of assets that have been added to the theme, including the CDN URLs of the assets.',
    ),
  id: type('string').describe('The unique identifier of the theme.'),
  mode: ThemeModeSchema.describe(
    'The terminal display mode. Possible values: **dark**, **light**.',
  ),
  name: type('string').describe('The name of the theme.'),
}).describe('The response containing full terminal theme details including asset CDN URLs.')

export type ThemeWithAssetDetailsSchema = typeof ThemeWithAssetDetailsSchema.infer

export const UpdateThemeResponseSchema = type({
  id: type('string').describe('The unique identifier of the theme.'),
  mode: ThemeModeSchema.describe(
    'The terminal display mode. Possible values: **dark**, **light**.',
  ),
  name: type('string').describe('The name of the theme.'),
}).describe('The response containing the updated terminal theme details.')

export type UpdateThemeResponseSchema = typeof UpdateThemeResponseSchema.infer

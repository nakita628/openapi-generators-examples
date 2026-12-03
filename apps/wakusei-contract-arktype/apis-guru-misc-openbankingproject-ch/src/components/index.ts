import { type } from 'arktype'

export const CashAccountTypeSchema = type('string').describe(
  'ExternalCashAccountType1Code from ISO 20022.\n',
)

export type CashAccountTypeSchema = typeof CashAccountTypeSchema.infer

export const CurrencyCodeSchema = type('string')
  .and(/[A-Z]{3}/)
  .describe('ISO 4217 Alpha 3 currency code.\n')

export type CurrencyCodeSchema = typeof CurrencyCodeSchema.infer

export const IbanSchema = type('string')
  .and(/[A-Z]{2,2}[0-9]{2,2}[a-zA-Z0-9]{1,30}/)
  .describe('IBAN of an account.')

export type IbanSchema = typeof IbanSchema.infer

export const OtherAccountIdentification1CHSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'))
  .describe(
    'Other payment account Identifier.\nadapted from ISO pain.001.001.03.ch.02 GenericAccountIdentification1-CH\n',
  )

export type OtherAccountIdentification1CHSchema = typeof OtherAccountIdentification1CHSchema.infer

export const AccountReference16CHSchema = type({
  'cashAccountType?': CashAccountTypeSchema,
  'currency?': CurrencyCodeSchema,
  'iban?': IbanSchema,
  'otherAccountIdentification?': OtherAccountIdentification1CHSchema,
}).describe(
  'Reference to an account by either\n  * IBAN, of a payment accounts, or\n  * otherAccountIdentification, for payment accounts if there is no IBAN\nadapted from ISO pain.001.001.03.ch.02 CashAccount16-CH_IdTpCcy\n',
)

export type AccountReference16CHSchema = typeof AccountReference16CHSchema.infer

export const BicfiSchema = type('string')
  .and(/[A-Z]{6,6}[A-Z2-9][A-NP-Z0-9]([A-Z0-9]{3,3}){0,1}/)
  .describe('BICFI\n')

export type BicfiSchema = typeof BicfiSchema.infer

export const CreditorIdSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe('Identification of Creditors, e.g. a SEPA Creditor ID.')

export type CreditorIdSchema = typeof CreditorIdSchema.infer

export const CreditorNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
  .describe('Creditor name.')

export type CreditorNameSchema = typeof CreditorNameSchema.infer

export const ReportExchangeRateSchema = type({
  'contractIdentification?': 'string',
  exchangeRate: 'string',
  quotationDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  sourceCurrency: CurrencyCodeSchema,
  targetCurrency: CurrencyCodeSchema,
  unitCurrency: 'string',
}).describe('Exchange Rate.')

export type ReportExchangeRateSchema = typeof ReportExchangeRateSchema.infer

export const ReportExchangeRateListSchema = type(ReportExchangeRateSchema)
  .array()
  .describe('Array of exchange rates.')

export type ReportExchangeRateListSchema = typeof ReportExchangeRateListSchema.infer

export const DebtorNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
  .describe('Debtor name.')

export type DebtorNameSchema = typeof DebtorNameSchema.infer

export const PurposeCodeSchema = type("'SALA' | 'PENS'").describe(
  'ExternalPurpose1Code from ISO 20022.\n\nValues from ISO 20022 External Code List ExternalCodeSets_1Q2018 June 2018.\n',
)

export type PurposeCodeSchema = typeof PurposeCodeSchema.infer

export const RemittanceInformationStructuredSchema = type({
  'SCORorQRRorIPI?': "'SCOR' | 'QRR' | 'IPI'",
  'additionalRemittanceInformation?': type('string').narrow(
    (data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'),
  ),
  reference: type('string').narrow(
    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
  ),
  'referenceIssuer?': type('string').narrow(
    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
  ),
  'referenceType?': type('string').narrow(
    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
  ),
}).describe('Structured remittance information.\n')

export type RemittanceInformationStructuredSchema =
  typeof RemittanceInformationStructuredSchema.infer

export const RemittanceInformationStructuredArraySchema = type(
  RemittanceInformationStructuredSchema,
)
  .array()
  .describe('Array of structured remittance information.\n')

export type RemittanceInformationStructuredArraySchema =
  typeof RemittanceInformationStructuredArraySchema.infer

export const RemittanceInformationUnstructuredSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
  .describe('Unstructured remittance information.\n')

export type RemittanceInformationUnstructuredSchema =
  typeof RemittanceInformationUnstructuredSchema.infer

export const RemittanceInformationUnstructuredArraySchema = type(
  RemittanceInformationUnstructuredSchema,
)
  .array()
  .describe('Array of unstructured remittance information.\n')

export type RemittanceInformationUnstructuredArraySchema =
  typeof RemittanceInformationUnstructuredArraySchema.infer

export const AmountValueSchema = type('string')
  .and(/-?[0-9]{1,14}(\.[0-9]{1,3})?/)
  .describe(
    'The amount given with fractional digits, where fractions must be compliant to the currency definition.\nUp to 14 significant figures. Negative amounts are signed by minus.\nThe decimal separator is a dot.\n\n**Example:**\nValid representations for EUR with up to two decimals are:\n\n  * 1056\n  * 5768.2\n  * -1.50\n  * 5877.78\n',
  )

export type AmountValueSchema = typeof AmountValueSchema.infer

export const AmountSchema = type({ amount: AmountValueSchema, currency: CurrencyCodeSchema })

export type AmountSchema = typeof AmountSchema.infer

export const UltimateCreditorSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
  .describe('Ultimate creditor.')

export type UltimateCreditorSchema = typeof UltimateCreditorSchema.infer

export const UltimateDebtorSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
  .describe('Ultimate debtor.')

export type UltimateDebtorSchema = typeof UltimateDebtorSchema.infer

export const EntryDetailsElementSchema = type({
  'checkId?': type('string')
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Identification of a Cheque.'),
  'creditorAccount?': AccountReference16CHSchema,
  'creditorAgent?': BicfiSchema,
  'creditorId?': CreditorIdSchema,
  'creditorName?': CreditorNameSchema,
  'currencyExchange?': ReportExchangeRateListSchema,
  'debtorAccount?': AccountReference16CHSchema,
  'debtorAgent?': BicfiSchema,
  'debtorName?': DebtorNameSchema,
  'endToEndId?': type('string')
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Unique end to end identity.'),
  'mandateId?': type('string')
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Identification of Mandates, e.g. a SEPA Mandate ID.'),
  'purposeCode?': PurposeCodeSchema,
  'remittanceInformationStructured?': RemittanceInformationStructuredSchema,
  'remittanceInformationStructuredArray?': RemittanceInformationStructuredArraySchema,
  'remittanceInformationUnstructured?': RemittanceInformationUnstructuredSchema,
  'remittanceInformationUnstructuredArray?': RemittanceInformationUnstructuredArraySchema,
  transactionAmount: AmountSchema,
  'ultimateCreditor?': UltimateCreditorSchema,
  'ultimateDebtor?': UltimateDebtorSchema,
})

export type EntryDetailsElementSchema = typeof EntryDetailsElementSchema.infer

export const HrefEntrySchema = type('string').describe('Link to a resource.')

export type HrefEntrySchema = typeof HrefEntrySchema.infer

export const HrefTypeSchema = type({ 'href?': HrefEntrySchema }).describe('Link to a resource.')

export type HrefTypeSchema = typeof HrefTypeSchema.infer

export const LinksAllSchema = type({
  'account?': HrefTypeSchema,
  'authoriseTransaction?': HrefTypeSchema,
  'balances?': HrefTypeSchema,
  'cardAccount?': HrefTypeSchema,
  'cardTransactions?': HrefTypeSchema,
  'confirmation?': HrefTypeSchema,
  'download?': HrefTypeSchema,
  'first?': HrefTypeSchema,
  'last?': HrefTypeSchema,
  'next?': HrefTypeSchema,
  'previous?': HrefTypeSchema,
  'scaOAuth?': HrefTypeSchema,
  'scaRedirect?': HrefTypeSchema,
  'scaStatus?': HrefTypeSchema,
  'selectAuthenticationMethod?': HrefTypeSchema,
  'self?': HrefTypeSchema,
  'startAuthorisation?': HrefTypeSchema,
  'startAuthorisationWithAuthenticationMethodSelection?': HrefTypeSchema,
  'startAuthorisationWithEncryptedPsuAuthentication?': HrefTypeSchema,
  'startAuthorisationWithProprietaryData?': HrefTypeSchema,
  'startAuthorisationWithPsuAuthentication?': HrefTypeSchema,
  'startAuthorisationWithPsuIdentification?': HrefTypeSchema,
  'startAuthorisationWithTransactionAuthorisation?': HrefTypeSchema,
  'status?': HrefTypeSchema,
  'transactionDetails?': HrefTypeSchema,
  'transactions?': HrefTypeSchema,
  'updateAdditionalEncryptedPsuAuthentication?': HrefTypeSchema,
  'updateAdditionalPsuAuthentication?': HrefTypeSchema,
  'updateEncryptedPsuAuthentication?': HrefTypeSchema,
  'updateProprietaryData?': HrefTypeSchema,
  'updatePsuAuthentication?': HrefTypeSchema,
  'updatePsuIdentification?': HrefTypeSchema,
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        [
          'account',
          'authoriseTransaction',
          'balances',
          'cardAccount',
          'cardTransactions',
          'confirmation',
          'download',
          'first',
          'last',
          'next',
          'previous',
          'scaOAuth',
          'scaRedirect',
          'scaStatus',
          'selectAuthenticationMethod',
          'self',
          'startAuthorisation',
          'startAuthorisationWithAuthenticationMethodSelection',
          'startAuthorisationWithEncryptedPsuAuthentication',
          'startAuthorisationWithProprietaryData',
          'startAuthorisationWithPsuAuthentication',
          'startAuthorisationWithPsuIdentification',
          'startAuthorisationWithTransactionAuthorisation',
          'status',
          'transactionDetails',
          'transactions',
          'updateAdditionalEncryptedPsuAuthentication',
          'updateAdditionalPsuAuthentication',
          'updateEncryptedPsuAuthentication',
          'updateProprietaryData',
          'updatePsuAuthentication',
          'updatePsuIdentification',
        ].includes(key) || HrefTypeSchema.allows(value),
    ),
  )
  .describe('A _link object with all availabel link types.\n')

export type LinksAllSchema = typeof LinksAllSchema.infer

export const MessageCode400AISSchema = type(
  "'FORMAT_ERROR' | 'PARAMETER_NOT_CONSISTENT' | 'PARAMETER_NOT_SUPPORTED' | 'SERVICE_INVALID' | 'RESOURCE_UNKNOWN' | 'RESOURCE_EXPIRED' | 'RESOURCE_BLOCKED' | 'TIMESTAMP_INVALID' | 'PERIOD_INVALID' | 'SCA_METHOD_UNKNOWN' | 'SCA_INVALID' | 'CONSENT_UNKNOWN' | 'SESSIONS_NOT_SUPPORTED'",
).describe('Message codes defined for AIS for HTTP Error code 400 (BAD_REQUEST).')

export type MessageCode400AISSchema = typeof MessageCode400AISSchema.infer

export const TppErrorDetailSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .describe(
    'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
  )

export type TppErrorDetailSchema = typeof TppErrorDetailSchema.infer

export const TppErrorTitleSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
  .describe(
    'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
  )

export type TppErrorTitleSchema = typeof TppErrorTitleSchema.infer

export const Error400AISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode400AISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode400AISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 400 for AIS.\n',
)

export type Error400AISSchema = typeof Error400AISSchema.infer

export const TppMessageCategorySchema = type("'ERROR' | 'WARNING'").describe(
  'Category of the TPP message category.',
)

export type TppMessageCategorySchema = typeof TppMessageCategorySchema.infer

export const TppMessageTextSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .describe('Additional explaining text to the TPP.')

export type TppMessageTextSchema = typeof TppMessageTextSchema.infer

export const TppMessage400AISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode400AISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage400AISSchema = typeof TppMessage400AISSchema.infer

export const Error400NGAISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage400AISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 400.\n',
)

export type Error400NGAISSchema = typeof Error400NGAISSchema.infer

export const MessageCode400PIISSchema = type(
  "'FORMAT_ERROR' | 'PARAMETER_NOT_CONSISTENT' | 'PARAMETER_NOT_SUPPORTED' | 'SERVICE_INVALID' | 'RESOURCE_UNKNOWN' | 'RESOURCE_EXPIRED' | 'RESOURCE_BLOCKED' | 'TIMESTAMP_INVALID' | 'PERIOD_INVALID' | 'SCA_METHOD_UNKNOWN' | 'SCA_INVALID' | 'CONSENT_UNKNOWN' | 'CARD_INVALID' | 'NO_PIIS_ACTIVATION'",
).describe('Message codes defined for PIIS for HTTP Error code 400 (BAD_REQUEST).')

export type MessageCode400PIISSchema = typeof MessageCode400PIISSchema.infer

export const TppMessage400PIISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode400PIISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage400PIISSchema = typeof TppMessage400PIISSchema.infer

export const Error400NGPIISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage400PIISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 400.\n',
)

export type Error400NGPIISSchema = typeof Error400NGPIISSchema.infer

export const MessageCode400PISSchema = type(
  "'FORMAT_ERROR' | 'PARAMETER_NOT_CONSISTENT' | 'PARAMETER_NOT_SUPPORTED' | 'SERVICE_INVALID' | 'RESOURCE_UNKNOWN' | 'RESOURCE_EXPIRED' | 'RESOURCE_BLOCKED' | 'TIMESTAMP_INVALID' | 'PERIOD_INVALID' | 'SCA_METHOD_UNKNOWN' | 'SCA_INVALID' | 'CONSENT_UNKNOWN' | 'PAYMENT_FAILED' | 'EXECUTION_DATE_INVALID'",
).describe('Message codes defined for PIS for HTTP Error code 400 (BAD_REQUEST).')

export type MessageCode400PISSchema = typeof MessageCode400PISSchema.infer

export const TppMessage400PISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode400PISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage400PISSchema = typeof TppMessage400PISSchema.infer

export const Error400NGPISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage400PISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 400.\n',
)

export type Error400NGPISSchema = typeof Error400NGPISSchema.infer

export const MessageCode400SBSSchema = type(
  "'FORMAT_ERROR' | 'PARAMETER_NOT_CONSISTENT' | 'PARAMETER_NOT_SUPPORTED' | 'SERVICE_INVALID' | 'RESOURCE_UNKNOWN' | 'RESOURCE_EXPIRED' | 'RESOURCE_BLOCKED' | 'TIMESTAMP_INVALID' | 'PERIOD_INVALID' | 'SCA_METHOD_UNKNOWN' | 'SCA_INVALID' | 'CONSENT_UNKNOWN' | 'REFERENCE_MIX_INVALID'",
).describe('Message codes defined for signing baskets for HTTP Error code 400 (BAD_REQUEST).')

export type MessageCode400SBSSchema = typeof MessageCode400SBSSchema.infer

export const TppMessage400SBSSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode400SBSSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage400SBSSchema = typeof TppMessage400SBSSchema.infer

export const Error400NGSBSSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage400SBSSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 400.\n',
)

export type Error400NGSBSSchema = typeof Error400NGSBSSchema.infer

export const Error400PIISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode400PIISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode400PIISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 400 for PIIS.\n',
)

export type Error400PIISSchema = typeof Error400PIISSchema.infer

export const Error400PISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode400PISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode400PISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 400 for PIS.\n',
)

export type Error400PISSchema = typeof Error400PISSchema.infer

export const Error400SBSSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode400SBSSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode400SBSSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 400 for signing baskets.\n',
)

export type Error400SBSSchema = typeof Error400SBSSchema.infer

export const MessageCode401AISSchema = type(
  "'CERTIFICATE_INVALID' | 'ROLE_INVALID' | 'CERTIFICATE_EXPIRED' | 'CERTIFICATE_BLOCKED' | 'CERTIFICATE_REVOKE' | 'CERTIFICATE_MISSING' | 'SIGNATURE_INVALID' | 'SIGNATURE_MISSING' | 'CORPORATE_ID_INVALID' | 'PSU_CREDENTIALS_INVALID' | 'CONSENT_INVALID' | 'CONSENT_EXPIRED' | 'TOKEN_UNKNOWN' | 'TOKEN_INVALID' | 'TOKEN_EXPIRED'",
).describe('Message codes defined for AIS for HTTP Error code 401 (UNAUTHORIZED).')

export type MessageCode401AISSchema = typeof MessageCode401AISSchema.infer

export const Error401AISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode401AISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode401AISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 401 for AIS.\n',
)

export type Error401AISSchema = typeof Error401AISSchema.infer

export const TppMessage401AISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode401AISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage401AISSchema = typeof TppMessage401AISSchema.infer

export const Error401NGAISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage401AISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
)

export type Error401NGAISSchema = typeof Error401NGAISSchema.infer

export const MessageCode401PIISSchema = type(
  "'CERTIFICATE_INVALID' | 'ROLE_INVALID' | 'CERTIFICATE_EXPIRED' | 'CERTIFICATE_BLOCKED' | 'CERTIFICATE_REVOKE' | 'CERTIFICATE_MISSING' | 'SIGNATURE_INVALID' | 'SIGNATURE_MISSING' | 'CORPORATE_ID_INVALID' | 'PSU_CREDENTIALS_INVALID' | 'CONSENT_INVALID' | 'CONSENT_EXPIRED' | 'TOKEN_UNKNOWN' | 'TOKEN_INVALID' | 'TOKEN_EXPIRED'",
).describe('Message codes defined for PIIS for HTTP Error code 401 (UNAUTHORIZED).')

export type MessageCode401PIISSchema = typeof MessageCode401PIISSchema.infer

export const TppMessage401PIISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode401PIISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage401PIISSchema = typeof TppMessage401PIISSchema.infer

export const Error401NGPIISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage401PIISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
)

export type Error401NGPIISSchema = typeof Error401NGPIISSchema.infer

export const MessageCode401PISSchema = type(
  "'CERTIFICATE_INVALID' | 'ROLE_INVALID' | 'CERTIFICATE_EXPIRED' | 'CERTIFICATE_BLOCKED' | 'CERTIFICATE_REVOKE' | 'CERTIFICATE_MISSING' | 'SIGNATURE_INVALID' | 'SIGNATURE_MISSING' | 'CORPORATE_ID_INVALID' | 'PSU_CREDENTIALS_INVALID' | 'CONSENT_INVALID' | 'CONSENT_EXPIRED' | 'TOKEN_UNKNOWN' | 'TOKEN_INVALID' | 'TOKEN_EXPIRED' | 'REQUIRED_KID_MISSING'",
).describe('Message codes defined for PIS for HTTP Error code 401 (UNAUTHORIZED).')

export type MessageCode401PISSchema = typeof MessageCode401PISSchema.infer

export const TppMessage401PISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode401PISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage401PISSchema = typeof TppMessage401PISSchema.infer

export const Error401NGPISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage401PISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
)

export type Error401NGPISSchema = typeof Error401NGPISSchema.infer

export const MessageCode401SBSSchema = type(
  "'CERTIFICATE_INVALID' | 'ROLE_INVALID' | 'CERTIFICATE_EXPIRED' | 'CERTIFICATE_BLOCKED' | 'CERTIFICATE_REVOKE' | 'CERTIFICATE_MISSING' | 'SIGNATURE_INVALID' | 'SIGNATURE_MISSING' | 'CORPORATE_ID_INVALID' | 'PSU_CREDENTIALS_INVALID' | 'CONSENT_INVALID' | 'CONSENT_EXPIRED' | 'TOKEN_UNKNOWN' | 'TOKEN_INVALID' | 'TOKEN_EXPIRED'",
).describe('Message codes defined for signing baskets for HTTP Error code 401 (UNAUTHORIZED).')

export type MessageCode401SBSSchema = typeof MessageCode401SBSSchema.infer

export const TppMessage401SBSSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode401SBSSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage401SBSSchema = typeof TppMessage401SBSSchema.infer

export const Error401NGSBSSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage401SBSSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
)

export type Error401NGSBSSchema = typeof Error401NGSBSSchema.infer

export const Error401PIISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode401PIISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode401PISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 401 for PIIS.\n',
)

export type Error401PIISSchema = typeof Error401PIISSchema.infer

export const Error401PISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode401PISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode401PISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 401 for PIS.\n',
)

export type Error401PISSchema = typeof Error401PISSchema.infer

export const Error401SBSSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode401SBSSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode401SBSSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 401 for signing baskets.\n',
)

export type Error401SBSSchema = typeof Error401SBSSchema.infer

export const MessageCode403AISSchema = type(
  "'CONSENT_UNKNOWN' | 'SERVICE_BLOCKED' | 'RESOURCE_UNKNOWN' | 'RESOURCE_EXPIRED'",
).describe('Message codes defined for AIS for HTTP Error code 403 (FORBIDDEN).')

export type MessageCode403AISSchema = typeof MessageCode403AISSchema.infer

export const Error403AISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode403AISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode403AISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 403 for AIS.\n',
)

export type Error403AISSchema = typeof Error403AISSchema.infer

export const TppMessage403AISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode403AISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage403AISSchema = typeof TppMessage403AISSchema.infer

export const Error403NGAISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage403AISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 403.\n',
)

export type Error403NGAISSchema = typeof Error403NGAISSchema.infer

export const MessageCode403PIISSchema = type(
  "'CONSENT_UNKNOWN' | 'SERVICE_BLOCKED' | 'RESOURCE_UNKNOWN' | 'RESOURCE_EXPIRED'",
).describe('Message codes defined for PIIS for HTTP Error code 403 (FORBIDDEN).')

export type MessageCode403PIISSchema = typeof MessageCode403PIISSchema.infer

export const TppMessage403PIISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode403PIISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage403PIISSchema = typeof TppMessage403PIISSchema.infer

export const Error403NGPIISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage403PIISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 403.\n',
)

export type Error403NGPIISSchema = typeof Error403NGPIISSchema.infer

export const MessageCode403PISSchema = type(
  "'CONSENT_UNKNOWN' | 'SERVICE_BLOCKED' | 'RESOURCE_UNKNOWN' | 'RESOURCE_EXPIRED' | 'PRODUCT_INVALID'",
).describe('Message codes defined defined for PIS for PIS for HTTP Error code 403 (FORBIDDEN).')

export type MessageCode403PISSchema = typeof MessageCode403PISSchema.infer

export const TppMessage403PISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode403PISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage403PISSchema = typeof TppMessage403PISSchema.infer

export const Error403NGPISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage403PISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 403.\n',
)

export type Error403NGPISSchema = typeof Error403NGPISSchema.infer

export const MessageCode403SBSSchema = type(
  "'CONSENT_UNKNOWN' | 'SERVICE_BLOCKED' | 'RESOURCE_UNKNOWN' | 'RESOURCE_EXPIRED'",
).describe('Message codes defined for signing baskets for HTTP Error code 403 (FORBIDDEN).')

export type MessageCode403SBSSchema = typeof MessageCode403SBSSchema.infer

export const TppMessage403SBSSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode403SBSSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage403SBSSchema = typeof TppMessage403SBSSchema.infer

export const Error403NGSBSSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage403SBSSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 403.\n',
)

export type Error403NGSBSSchema = typeof Error403NGSBSSchema.infer

export const Error403PIISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode403PIISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode403PIISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 403 for PIIS.\n',
)

export type Error403PIISSchema = typeof Error403PIISSchema.infer

export const Error403PISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode403PISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode403PISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 403 for PIS.\n',
)

export type Error403PISSchema = typeof Error403PISSchema.infer

export const Error403SBSSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode403SBSSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode403SBSSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 403 for signing baskets.\n',
)

export type Error403SBSSchema = typeof Error403SBSSchema.infer

export const MessageCode404AISSchema = type("'RESOURCE_UNKNOWN'").describe(
  'Message codes defined for AIS for HTTP Error code 404 (NOT FOUND).',
)

export type MessageCode404AISSchema = typeof MessageCode404AISSchema.infer

export const Error404AISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode404AISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode404AISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 404 for AIS.\n',
)

export type Error404AISSchema = typeof Error404AISSchema.infer

export const TppMessage404AISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode404AISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage404AISSchema = typeof TppMessage404AISSchema.infer

export const Error404NGAISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage404AISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 404.\n',
)

export type Error404NGAISSchema = typeof Error404NGAISSchema.infer

export const MessageCode404PIISSchema = type("'RESOURCE_UNKNOWN'").describe(
  'Message codes defined for PIIS for HTTP Error code 404 (NOT FOUND).',
)

export type MessageCode404PIISSchema = typeof MessageCode404PIISSchema.infer

export const TppMessage404PIISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode404PIISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage404PIISSchema = typeof TppMessage404PIISSchema.infer

export const Error404NGPIISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage404PIISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 404.\n',
)

export type Error404NGPIISSchema = typeof Error404NGPIISSchema.infer

export const MessageCode404PISSchema = type("'RESOURCE_UNKNOWN' | 'PRODUCT_UNKNOWN'").describe(
  'Message codes defined for PIS for HTTP Error code 404 (NOT FOUND).',
)

export type MessageCode404PISSchema = typeof MessageCode404PISSchema.infer

export const TppMessage404PISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode404PISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage404PISSchema = typeof TppMessage404PISSchema.infer

export const Error404NGPISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage404PISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 404.\n',
)

export type Error404NGPISSchema = typeof Error404NGPISSchema.infer

export const MessageCode404SBSSchema = type("'RESOURCE_UNKNOWN'").describe(
  'Message codes defined for signing baskets for HTTP Error code 404 (NOT FOUND).',
)

export type MessageCode404SBSSchema = typeof MessageCode404SBSSchema.infer

export const TppMessage404SBSSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode404SBSSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage404SBSSchema = typeof TppMessage404SBSSchema.infer

export const Error404NGSBSSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage404SBSSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 404.\n',
)

export type Error404NGSBSSchema = typeof Error404NGSBSSchema.infer

export const Error404PIISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode404PIISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode404PIISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 404 for PIIS.\n',
)

export type Error404PIISSchema = typeof Error404PIISSchema.infer

export const Error404PISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode404PISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode404PISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 404 for PIS.\n',
)

export type Error404PISSchema = typeof Error404PISSchema.infer

export const Error404SBSSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode404SBSSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode404SBSSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 404 for signing baskets.\n',
)

export type Error404SBSSchema = typeof Error404SBSSchema.infer

export const MessageCode405AISSchema = type("'SERVICE_INVALID'").describe(
  'Message codes defined for AIS for HTTP Error code 405 (METHOD NOT ALLOWED).',
)

export type MessageCode405AISSchema = typeof MessageCode405AISSchema.infer

export const Error405AISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode405AISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode405AISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 405 for AIS.\n',
)

export type Error405AISSchema = typeof Error405AISSchema.infer

export const TppMessage405AISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode405AISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage405AISSchema = typeof TppMessage405AISSchema.infer

export const Error405NGAISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage405AISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
)

export type Error405NGAISSchema = typeof Error405NGAISSchema.infer

export const MessageCode405PIISSchema = type("'SERVICE_INVALID'").describe(
  'Message codes defined for PIIS for HTTP Error code 405 (METHOD NOT ALLOWED).',
)

export type MessageCode405PIISSchema = typeof MessageCode405PIISSchema.infer

export const TppMessage405PIISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode405PIISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage405PIISSchema = typeof TppMessage405PIISSchema.infer

export const Error405NGPIISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage405PIISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
)

export type Error405NGPIISSchema = typeof Error405NGPIISSchema.infer

export const MessageCode405PISSchema = type("'SERVICE_INVALID'").describe(
  'Message codes defined for payment cancelations PIS for HTTP Error code 405 (METHOD NOT ALLOWED).',
)

export type MessageCode405PISSchema = typeof MessageCode405PISSchema.infer

export const TppMessage405PISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode405PISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage405PISSchema = typeof TppMessage405PISSchema.infer

export const Error405NGPISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage405PISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
)

export type Error405NGPISSchema = typeof Error405NGPISSchema.infer

export const MessageCode405PISCANCSchema = type(
  "'CANCELLATION_INVALID' | 'SERVICE_INVALID'",
).describe(
  'Message codes defined for payment cancelations PIS for HTTP Error code 405 (METHOD NOT ALLOWED).',
)

export type MessageCode405PISCANCSchema = typeof MessageCode405PISCANCSchema.infer

export const TppMessage405PISCANCSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode405PISCANCSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage405PISCANCSchema = typeof TppMessage405PISCANCSchema.infer

export const Error405NGPISCANCSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage405PISCANCSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
)

export type Error405NGPISCANCSchema = typeof Error405NGPISCANCSchema.infer

export const MessageCode405SBSSchema = type("'SERVICE_INVALID'").describe(
  'Message codes defined for SBS for HTTP Error code 405 (METHOD NOT ALLOWED).',
)

export type MessageCode405SBSSchema = typeof MessageCode405SBSSchema.infer

export const TppMessage405SBSSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode405SBSSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage405SBSSchema = typeof TppMessage405SBSSchema.infer

export const Error405NGSBSSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage405SBSSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
)

export type Error405NGSBSSchema = typeof Error405NGSBSSchema.infer

export const Error405PIISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode405PIISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode405PIISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 405 for PIIS.\n',
)

export type Error405PIISSchema = typeof Error405PIISSchema.infer

export const Error405PISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode405PISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode405PISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 405 for PIS.\n',
)

export type Error405PISSchema = typeof Error405PISSchema.infer

export const Error405PISCANCSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode405PISCANCSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode405PISCANCSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 405 for a pament cancelation (PIS).\n',
)

export type Error405PISCANCSchema = typeof Error405PISCANCSchema.infer

export const Error405SBSSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode405SBSSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode405SBSSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 405 for signing baskets.\n',
)

export type Error405SBSSchema = typeof Error405SBSSchema.infer

export const MessageCode406AISSchema = type("'REQUESTED_FORMATS_INVALID'").describe(
  'Message codes defined for AIS for HTTP Error code 406 (NOT ACCEPTABLE).',
)

export type MessageCode406AISSchema = typeof MessageCode406AISSchema.infer

export const Error406AISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode406AISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode406AISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 406 for AIS.\n',
)

export type Error406AISSchema = typeof Error406AISSchema.infer

export const TppMessage406AISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode406AISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage406AISSchema = typeof TppMessage406AISSchema.infer

export const Error406NGAISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage406AISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 406.\n',
)

export type Error406NGAISSchema = typeof Error406NGAISSchema.infer

export const MessageCode409AISSchema = type("'STATUS_INVALID'").describe(
  'Message codes defined for AIS for HTTP Error code 409 (CONFLICT).',
)

export type MessageCode409AISSchema = typeof MessageCode409AISSchema.infer

export const Error409AISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode409AISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode409AISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 409 for AIS.\n',
)

export type Error409AISSchema = typeof Error409AISSchema.infer

export const TppMessage409AISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode409AISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage409AISSchema = typeof TppMessage409AISSchema.infer

export const Error409NGAISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage409AISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 409.\n',
)

export type Error409NGAISSchema = typeof Error409NGAISSchema.infer

export const MessageCode409PIISSchema = type("'STATUS_INVALID'").describe(
  'Message codes defined for PIIS for HTTP Error code 409 (CONFLICT).',
)

export type MessageCode409PIISSchema = typeof MessageCode409PIISSchema.infer

export const TppMessage409PIISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode409PIISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage409PIISSchema = typeof TppMessage409PIISSchema.infer

export const Error409NGPIISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage409PIISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 409.\n',
)

export type Error409NGPIISSchema = typeof Error409NGPIISSchema.infer

export const MessageCode409PISSchema = type("'STATUS_INVALID'").describe(
  'Message codes defined for PIS for HTTP Error code 409 (CONFLICT).',
)

export type MessageCode409PISSchema = typeof MessageCode409PISSchema.infer

export const TppMessage409PISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode409PISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage409PISSchema = typeof TppMessage409PISSchema.infer

export const Error409NGPISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage409PISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 409.\n',
)

export type Error409NGPISSchema = typeof Error409NGPISSchema.infer

export const MessageCode409SBSSchema = type(
  "'REFERENCE_STATUS_INVALID' | 'STATUS_INVALID'",
).describe('Message codes defined for signing baskets for HTTP Error code 409 (CONFLICT).')

export type MessageCode409SBSSchema = typeof MessageCode409SBSSchema.infer

export const TppMessage409SBSSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode409SBSSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage409SBSSchema = typeof TppMessage409SBSSchema.infer

export const Error409NGSBSSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage409SBSSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 409.\n',
)

export type Error409NGSBSSchema = typeof Error409NGSBSSchema.infer

export const Error409PIISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode409PIISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode409PIISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 409 for PIIS.\n',
)

export type Error409PIISSchema = typeof Error409PIISSchema.infer

export const Error409PISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode409PISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode409PISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 409 for PIS.\n',
)

export type Error409PISSchema = typeof Error409PISSchema.infer

export const Error409SBSSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode409SBSSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode409SBSSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 409 for signing baskets.\n',
)

export type Error409SBSSchema = typeof Error409SBSSchema.infer

export const MessageCode429AISSchema = type("'ACCESS_EXCEEDED'").describe(
  'Message codes for HTTP Error code 429 (TOO MANY REQUESTS).',
)

export type MessageCode429AISSchema = typeof MessageCode429AISSchema.infer

export const Error429AISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode429AISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807]\nin case of a HTTP error code 429 for.\n',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode429AISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 429 for AIS.\n',
)

export type Error429AISSchema = typeof Error429AISSchema.infer

export const TppMessage429AISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode429AISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage429AISSchema = typeof TppMessage429AISSchema.infer

export const Error429NGAISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage429AISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 429.\n',
)

export type Error429NGAISSchema = typeof Error429NGAISSchema.infer

export const MessageCode2XXSchema = type("'WARNING'").describe(
  'Message codes for HTTP Error codes 2XX.',
)

export type MessageCode2XXSchema = typeof MessageCode2XXSchema.infer

export const LinksAccountDetailsSchema = type({
  'balances?': HrefTypeSchema,
  'transactions?': HrefTypeSchema,
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) => ['balances', 'transactions'].includes(key) || HrefTypeSchema.allows(value),
    ),
  )
  .describe(
    'Links to the account, which can be directly used for retrieving account information from this dedicated account.\n\nLinks to "balances" and/or "transactions"\n\nThese links are only supported, when the corresponding consent has been already granted.\n',
  )

export type LinksAccountDetailsSchema = typeof LinksAccountDetailsSchema.infer

export const LinksAccountReportSchema = type({
  account: HrefTypeSchema,
  'first?': HrefTypeSchema,
  'last?': HrefTypeSchema,
  'next?': HrefTypeSchema,
  'previous?': HrefTypeSchema,
}).narrow((data) =>
  Object.entries(data).every(
    ([key, value]) =>
      ['account', 'first', 'last', 'next', 'previous'].includes(key) ||
      HrefTypeSchema.allows(value),
  ),
)

export type LinksAccountReportSchema = typeof LinksAccountReportSchema.infer

export const LinksAuthorisationConfirmationSchema = type({ 'scaStatus?': HrefTypeSchema })
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) => ['scaStatus'].includes(key) || HrefTypeSchema.allows(value),
    ),
  )
  .describe(
    "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in the response depend on the dynamical decisions of the ASPSP when processing the request.\n\n**Remark:** All links can be relative or full links, to be decided by the ASPSP.\n\nType of links admitted in this response, (further links might be added for ASPSP \ndefined extensions):\n\n- 'scaStatus': The link to retrieve the status of the corresponding transaction resource.\n",
  )

export type LinksAuthorisationConfirmationSchema = typeof LinksAuthorisationConfirmationSchema.infer

export const LinksCardAccountReportSchema = type({
  'card?': HrefTypeSchema,
  'cardAccount?': HrefTypeSchema,
  'first?': HrefTypeSchema,
  'last?': HrefTypeSchema,
  'next?': HrefTypeSchema,
  'previous?': HrefTypeSchema,
}).narrow((data) =>
  Object.entries(data).every(
    ([key, value]) =>
      ['card', 'cardAccount', 'first', 'last', 'next', 'previous'].includes(key) ||
      HrefTypeSchema.allows(value),
  ),
)

export type LinksCardAccountReportSchema = typeof LinksCardAccountReportSchema.infer

export const LinksConsentsSchema = type({
  'confirmation?': HrefTypeSchema,
  'scaOAuth?': HrefTypeSchema,
  'scaRedirect?': HrefTypeSchema,
  'scaStatus?': HrefTypeSchema,
  'self?': HrefTypeSchema,
  'startAuthorisation?': HrefTypeSchema,
  'startAuthorisationWithAuthenticationMethodSelection?': HrefTypeSchema,
  'startAuthorisationWithEncryptedPsuAuthentication?': HrefTypeSchema,
  'startAuthorisationWithPsuAuthentication?': HrefTypeSchema,
  'startAuthorisationWithPsuIdentification?': HrefTypeSchema,
  'startAuthorisationWithTransactionAuthorisation?': HrefTypeSchema,
  'status?': HrefTypeSchema,
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        [
          'confirmation',
          'scaOAuth',
          'scaRedirect',
          'scaStatus',
          'self',
          'startAuthorisation',
          'startAuthorisationWithAuthenticationMethodSelection',
          'startAuthorisationWithEncryptedPsuAuthentication',
          'startAuthorisationWithPsuAuthentication',
          'startAuthorisationWithPsuIdentification',
          'startAuthorisationWithTransactionAuthorisation',
          'status',
        ].includes(key) || HrefTypeSchema.allows(value),
    ),
  )
  .describe(
    "A list of hyperlinks to be recognised by the TPP.\n\nType of links admitted in this response (which might be extended by single ASPSPs as indicated in its XS2A\ndocumentation):\n  * 'scaRedirect': \n    In case of an SCA Redirect Approach, the ASPSP is transmitting the link to which to redirect the \n    PSU browser.\n  * 'scaOAuth': \n    In case of an OAuth2 based Redirect Approach, the ASPSP is transmitting the link where the configuration \n    of the OAuth2 Server is defined. \n    The configuration follows the OAuth 2.0 Authorisation Server Metadata specification. \n* 'confirmation': \n  Might be added by the ASPSP if either the \"scaRedirect\" or \"scaOAuth\" hyperlink is returned \n  in the same response message. \n  This hyperlink defines the URL to the resource which needs to be updated with \n    * a confirmation code as retrieved after the plain redirect authentication process with the ASPSP authentication server or\n    * an access token as retrieved by submitting an authorization code after the integrated OAuth based authentication process with the ASPSP authentication server.\n  * 'startAuthorisation': \n    In case, where an explicit start of the transaction authorisation is needed, \n    but no more data needs to be updated (no authentication method to be selected, \n    no PSU identification nor PSU authentication data to be uploaded).\n  * 'startAuthorisationWithPsuIdentification': \n    The link to the authorisation end-point, where the authorisation sub-resource has to be generated \n    while uploading the PSU identification data.\n  * 'startAuthorisationWithPsuAuthentication':\n    The link to the authorisation end-point, where the authorisation sub-resource has to be generated \n    while uploading the PSU authentication data.\n  * 'startAuthorisationWithEncryptedPsuAuthentication':\n    Same as startAuthorisactionWithPsuAuthentication where the authentication data need to be encrypted on\n    application layer in uploading.\n  * 'startAuthorisationWithAuthenticationMethodSelection':\n    The link to the authorisation end-point, where the authorisation sub-resource has to be generated \n    while selecting the authentication method. This link is contained under exactly the same conditions \n    as the data element 'scaMethods' \n  * 'startAuthorisationWithTransactionAuthorisation':\n    The link to the authorisation end-point, where the authorisation sub-resource has to be generated \n    while authorising the transaction e.g. by uploading an OTP received by SMS.\n  * 'self': \n    The link to the Establish Account Information Consent resource created by this request. \n    This link can be used to retrieve the resource data. \n  * 'status': \n    The link to retrieve the status of the account information consent.\n  * 'scaStatus': The link to retrieve the scaStatus of the corresponding authorisation sub-resource. \n    This link is only contained, if an authorisation sub-resource has been already created.\n",
  )

export type LinksConsentsSchema = typeof LinksConsentsSchema.infer

export const LinksDownloadSchema = type({ download: HrefTypeSchema })
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) => ['download'].includes(key) || HrefTypeSchema.allows(value),
    ),
  )
  .describe(
    'A list of hyperlinks to be recognised by the TPP.\n\nType of links admitted in this response:\n  - "download": a link to a resource, where the transaction report might be downloaded from in\n  case where transaction reports have a huge size.\n\nRemark: This feature shall only be used where camt-data is requested which has a huge size.\n',
  )

export type LinksDownloadSchema = typeof LinksDownloadSchema.infer

export const LinksGetConsentSchema = type({
  'account?': HrefTypeSchema,
  'card-account?': HrefTypeSchema,
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) => ['account', 'card-account'].includes(key) || HrefTypeSchema.allows(value),
    ),
  )
  .describe(
    'A list of hyperlinks to be recognised by the TPP.\n\nLinks of type "account" and/or "cardAccount", depending on the nature of the consent.\n',
  )

export type LinksGetConsentSchema = typeof LinksGetConsentSchema.infer

export const LinksPaymentInitiationSchema = type({
  'confirmation?': HrefTypeSchema,
  'scaOAuth?': HrefTypeSchema,
  'scaRedirect?': HrefTypeSchema,
  'scaStatus?': HrefTypeSchema,
  'self?': HrefTypeSchema,
  'startAuthorisation?': HrefTypeSchema,
  'startAuthorisationWithAuthenticationMethodSelection?': HrefTypeSchema,
  'startAuthorisationWithEncryptedPsuAuthentication?': HrefTypeSchema,
  'startAuthorisationWithPsuAuthentication?': HrefTypeSchema,
  'startAuthorisationWithPsuIdentification?': HrefTypeSchema,
  'startAuthorisationWithTransactionAuthorisation?': HrefTypeSchema,
  'status?': HrefTypeSchema,
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        [
          'confirmation',
          'scaOAuth',
          'scaRedirect',
          'scaStatus',
          'self',
          'startAuthorisation',
          'startAuthorisationWithAuthenticationMethodSelection',
          'startAuthorisationWithEncryptedPsuAuthentication',
          'startAuthorisationWithPsuAuthentication',
          'startAuthorisationWithPsuIdentification',
          'startAuthorisationWithTransactionAuthorisation',
          'status',
        ].includes(key) || HrefTypeSchema.allows(value),
    ),
  )
  .describe(
    "A list of hyperlinks to be recognised by the TPP.\nThe actual hyperlinks used in the response depend on the dynamical decisions of the ASPSP when\nprocessing the request.\n\n**Remark:** All links can be relative or full links, to be decided by the ASPSP.\n\nType of links admitted in this response, (further links might be added for ASPSP defined extensions):\n\n* 'scaRedirect':\n  In case of an SCA Redirect Approach, the ASPSP is transmitting the link to which to redirect the PSU browser.\n* 'scaOAuth':\n  In case of a SCA OAuth2 Approach, the ASPSP is transmitting the URI where the configuration of the Authorisation\n  Server can be retrieved. The configuration follows the OAuth 2.0 Authorisation Server Metadata specification.\n* 'confirmation': \n  Might be added by the ASPSP if either the \"scaRedirect\" or \"scaOAuth\" hyperlink is returned \n  in the same response message. \n  This hyperlink defines the URL to the resource which needs to be updated with \n    * a confirmation code as retrieved after the plain redirect authentication process with the ASPSP authentication server or\n    * an access token as retrieved by submitting an authorization code after the integrated OAuth based authentication process with the ASPSP authentication server. \n* 'startAuthorisation': \n  In case, where an explicit start of the transaction authorisation is needed, but no more data needs to be updated \n  (no authentication method to be selected, no PSU identification nor PSU authentication data to be uploaded).\n* 'startAuthorisationWithPsuIdentification':\n  The link to the authorisation end-point, where the authorisation sub-resource has to be generated while\n  uploading the PSU identification data.\n* 'startAuthorisationWithPsuAuthentication':\n  The link to the authorisation end-point, where the authorisation sub-resource has to be generated while\n  uploading the PSU authentication data.\n  * 'startAuthorisationWithEncryptedPsuAuthentication':\n    Same as startAuthorisactionWithPsuAuthentication where the authentication data need to be encrypted on\n    application layer in uploading.\n* 'startAuthorisationWithAuthenticationMethodSelection':\n  The link to the authorisation end-point, where the authorisation sub-resource has to be generated while\n  selecting the authentication method.\n  This link is contained under exactly the same conditions as the data element \"scaMethods\"\n* 'startAuthorisationWithTransactionAuthorisation':\n  The link to the authorisation end-point, where the authorisation sub-resource has to be generated while\n  authorising the transaction e.g. by uploading an OTP received by SMS.\n* 'self':\n  The link to the payment initiation resource created by this request.\n  This link can be used to retrieve the resource data.\n* 'status':\n  The link to retrieve the transaction status of the payment initiation.\n* 'scaStatus':\n  The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n  This link is only contained, if an authorisation sub-resource has been already created.\n",
  )

export type LinksPaymentInitiationSchema = typeof LinksPaymentInitiationSchema.infer

export const LinksPaymentInitiationCancelSchema = type({
  'startAuthorisation?': HrefTypeSchema,
  'startAuthorisationWithAuthenticationMethodSelection?': HrefTypeSchema,
  'startAuthorisationWithEncryptedPsuAuthentication?': HrefTypeSchema,
  'startAuthorisationWithPsuAuthentication?': HrefTypeSchema,
  'startAuthorisationWithPsuIdentification?': HrefTypeSchema,
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        [
          'startAuthorisation',
          'startAuthorisationWithAuthenticationMethodSelection',
          'startAuthorisationWithEncryptedPsuAuthentication',
          'startAuthorisationWithPsuAuthentication',
          'startAuthorisationWithPsuIdentification',
        ].includes(key) || HrefTypeSchema.allows(value),
    ),
  )
  .describe(
    "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in the response depend on the\ndynamical decisions of the ASPSP when processing the request.\n\nRemark: All links can be relative or full links, to be decided by the ASPSP.\n\nType of links admitted in this response, (further links might be added for ASPSP defined extensions):\n\n  * 'startAuthorisation':\n    In case, where just the authorisation process of the cancellation needs to be started,\n    but no additional data needs to be updated for time being (no authentication method to be selected,\n    no PSU identification nor PSU authentication data to be uploaded).\n  * 'startAuthorisationWithPsuIdentification': \n    In case where a PSU identification needs to be updated when starting the cancellation authorisation:\n    The link to the cancellation-authorisations end-point, where the cancellation sub-resource has to be \n    generated while uploading the PSU identification data.\n  * 'startAuthorisationWithPsuAuthentication':\n    In case of a yet to be created authorisation sub-resource: The link to the cancalation authorisation end-point,\n    where the authorisation sub-resource has to be generated while uploading the PSU authentication data.\n  * 'startAuthorisationWithEncryptedPsuAuthentication':\n    Same as startAuthorisactionWithPsuAuthentication where the authentication data need to be encrypted on\n    application layer in uploading.\n  * 'startAuthorisationWithAuthenticationMethodSelection':\n    The link to the authorisation end-point, where the cancellation-authorisation sub-resource has to be\n    generated while selecting the authentication method. This link is contained under exactly the same\n    conditions as the data element 'scaMethods'\n",
  )

export type LinksPaymentInitiationCancelSchema = typeof LinksPaymentInitiationCancelSchema.infer

export const LinksSelectPsuAuthenticationMethodSchema = type({
  'authoriseTransaction?': HrefTypeSchema,
  'confirmation?': HrefTypeSchema,
  'scaOAuth?': HrefTypeSchema,
  'scaRedirect?': HrefTypeSchema,
  'scaStatus?': HrefTypeSchema,
  'updateAdditionalEncryptedPsuAuthentication?': HrefTypeSchema,
  'updateAdditionalPsuAuthentication?': HrefTypeSchema,
  'updatePsuAuthentication?': HrefTypeSchema,
  'updatePsuIdentification?': HrefTypeSchema,
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        [
          'authoriseTransaction',
          'confirmation',
          'scaOAuth',
          'scaRedirect',
          'scaStatus',
          'updateAdditionalEncryptedPsuAuthentication',
          'updateAdditionalPsuAuthentication',
          'updatePsuAuthentication',
          'updatePsuIdentification',
        ].includes(key) || HrefTypeSchema.allows(value),
    ),
  )
  .describe(
    "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in\nthe response depend on the dynamical decisions of the ASPSP when processing the request.\n\n**Remark:** All links can be relative or full links, to be decided by the ASPSP.\n\n**Remark:** This method can be applied before or after PSU identification.\nThis leads to many possible hyperlink responses.\nType of links admitted in this response, (further links might be added for ASPSP defined\nextensions):\n\n- 'scaRedirect':\n  In case of an SCA Redirect Approach, the ASPSP is transmitting the link to which to\n  redirect the PSU browser.\n- 'scaOAuth':\n  In case of a SCA OAuth2 Approach, the ASPSP is transmitting the URI where the\n  configuration of the Authorisation Server can be retrieved.\n  The configuration follows the OAuth 2.0 Authorisation Server Metadata specification.\n* 'confirmation': \n  Might be added by the ASPSP if either the \"scaRedirect\" or \"scaOAuth\" hyperlink is returned \n  in the same response message. \n  This hyperlink defines the URL to the resource which needs to be updated with \n    * a confirmation code as retrieved after the plain redirect authentication process with the ASPSP authentication server or\n    * an access token as retrieved by submitting an authorization code after the integrated OAuth based authentication process with the ASPSP authentication server.\n- 'updatePsuIdentification': \n  The link to the authorisation or cancellation authorisation sub-resource, \n  where PSU identification data needs to be uploaded.\n- 'updatePsuAuthentication':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where PSU authentication data needs to be uploaded.\n  - 'updateEncryptedPsuAuthentication':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where PSU authentication encrypted data needs to be uploaded.\n- 'updateAdditionalPsuAuthentication':\n    The link to the payment initiation or account information resource,\n    which needs to be updated by an additional PSU password.\n- 'updateAdditionalEncryptedPsuAuthentication':\n    The link to the payment initiation or account information resource,\n    which needs to be updated by an additional encrypted PSU password.\n- 'authoriseTransaction':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where the authorisation data has to be uploaded, e.g. the TOP received by SMS.\n- 'scaStatus':\n  The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n",
  )

export type LinksSelectPsuAuthenticationMethodSchema =
  typeof LinksSelectPsuAuthenticationMethodSchema.infer

export const LinksSigningBasketSchema = type({
  'scaOAuth?': HrefTypeSchema,
  'scaRedirect?': HrefTypeSchema,
  'scaStatus?': HrefTypeSchema,
  'self?': HrefTypeSchema,
  'startAuthorisation?': HrefTypeSchema,
  'startAuthorisationWithAuthenticationMethodSelection?': HrefTypeSchema,
  'startAuthorisationWithEncryptedPsuAuthentication?': HrefTypeSchema,
  'startAuthorisationWithPsuAuthentication?': HrefTypeSchema,
  'startAuthorisationWithPsuIdentification?': HrefTypeSchema,
  'startAuthorisationWithTransactionAuthorisation?': HrefTypeSchema,
  'status?': HrefTypeSchema,
}).describe(
  "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in the\nresponse depend on the dynamical decisions of the ASPSP when processing the request.\n\nRemark: All links can be relative or full links, to be decided by the ASPSP.\nType of links admitted in this response, (further links might be added for ASPSP defined\nextensions):\n\n  * 'scaRedirect':\n    In case of an SCA Redirect Approach, the ASPSP is transmitting the link to\n    which to redirect the PSU browser.\n  * 'scaOAuth':\n    In case of a SCA OAuth2 Approach, the ASPSP is transmitting the URI where the configuration of\n    the Authorisation Server can be retrieved. The configuration follows the\n    OAuth 2.0 Authorisation Server Metadata specification.\n  * 'startAuthorisation':\n    In case, where an explicit start of the transaction authorisation is needed,\n    but no more data needs to be updated (no authentication method to be selected,\n    no PSU identification nor PSU authentication data to be uploaded).\n  * 'startAuthorisationWithPsuIdentification':\n    The link to the authorisation end-point, where the authorisation sub-resource\n    has to be generated while uploading the PSU identification data.\n  * 'startAuthorisationWithPsuAuthentication':\n    The link to the authorisation end-point, where the authorisation sub-resource\n    has to be generated while uploading the PSU authentication data.\n  * 'startAuthorisationWithEncryptedPsuAuthentication':\n    The link to the authorisation end-point, where the authorisation sub-resource has\n    to be generated while uploading the encrypted PSU authentication data.\n  * 'startAuthorisationWithAuthenticationMethodSelection':\n    The link to the authorisation end-point, where the authorisation sub-resource\n    has to be generated while selecting the authentication method.\n    This link is contained under exactly the same conditions as the data element 'scaMethods'\n  * 'startAuthorisationWithTransactionAuthorisation':\n    The link to the authorisation end-point, where the authorisation sub-resource\n    has to be generated while authorising the transaction e.g. by uploading an\n    OTP received by SMS.\n  * 'self':\n    The link to the payment initiation resource created by this request.\n    This link can be used to retrieve the resource data.\n  * 'status':\n    The link to retrieve the transaction status of the payment initiation.\n  * 'scaStatus':\n    The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n    This link is only contained, if an authorisation sub-resource has been already created.\n",
)

export type LinksSigningBasketSchema = typeof LinksSigningBasketSchema.infer

export const LinksStartScaProcessSchema = type({
  'authoriseTransaction?': HrefTypeSchema,
  'confirmation?': HrefTypeSchema,
  'scaOAuth?': HrefTypeSchema,
  'scaRedirect?': HrefTypeSchema,
  'scaStatus?': HrefTypeSchema,
  'selectAuthenticationMethod?': HrefTypeSchema,
  'startAuthorisationWithEncryptedPsuAuthentication?': HrefTypeSchema,
  'startAuthorisationWithPsuAuthentication?': HrefTypeSchema,
  'updatePsuIdentification?': HrefTypeSchema,
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        [
          'authoriseTransaction',
          'confirmation',
          'scaOAuth',
          'scaRedirect',
          'scaStatus',
          'selectAuthenticationMethod',
          'startAuthorisationWithEncryptedPsuAuthentication',
          'startAuthorisationWithPsuAuthentication',
          'updatePsuIdentification',
        ].includes(key) || HrefTypeSchema.allows(value),
    ),
  )
  .describe(
    "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in the\nresponse depend on the dynamical decisions of the ASPSP when processing the request.\n\n**Remark:** All links can be relative or full links, to be decided by the ASPSP.\n\nType of links admitted in this response, (further links might be added for ASPSP defined\nextensions):\n\n- 'scaRedirect':\n  In case of an SCA Redirect Approach, the ASPSP is transmitting the link to which to\n  redirect the PSU browser.\n- 'scaOAuth':\n  In case of a SCA OAuth2 Approach, the ASPSP is transmitting the URI where the configuration of the Authorisation Server can be retrieved. The configuration follows the OAuth 2.0 Authorisation Server Metadata specification.\n* 'confirmation': \n  Might be added by the ASPSP if either the \"scaRedirect\" or \"scaOAuth\" hyperlink is returned \n  in the same response message. \n  This hyperlink defines the URL to the resource which needs to be updated with \n    * a confirmation code as retrieved after the plain redirect authentication process with the ASPSP authentication server or\n    * an access token as retrieved by submitting an authorization code after the integrated OAuth based authentication process with the ASPSP authentication server.\n- 'updatePsuIdentification': \n  The link to the authorisation or cancellation authorisation sub-resource, \n  where PSU identification data needs to be uploaded.\n- 'startAuthorisationWithPsuAuthentication':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where PSU authentication data needs to be uploaded.\n- 'startAuthorisationWithEncryptedPsuAuthentication':\n    Same as startAuthorisactionWithPsuAuthentication where the authentication data need to be encrypted on\n    application layer in uploading.\n- 'selectAuthenticationMethod':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where the selected authentication method needs to be uploaded.\n  This link is contained under exactly the same conditions as the data element 'scaMethods'.\n- 'authoriseTransaction':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where the authorisation data has to be uploaded, e.g. the TOP received by SMS.\n- 'scaStatus':\n  The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n",
  )

export type LinksStartScaProcessSchema = typeof LinksStartScaProcessSchema.infer

export const LinksTransactionDetailsSchema = type({ transactionDetails: HrefTypeSchema }).narrow(
  (data) =>
    Object.entries(data).every(
      ([key, value]) => ['transactionDetails'].includes(key) || HrefTypeSchema.allows(value),
    ),
)

export type LinksTransactionDetailsSchema = typeof LinksTransactionDetailsSchema.infer

export const LinksUpdatePsuAuthenticationSchema = type({
  'authoriseTransaction?': HrefTypeSchema,
  'scaStatus?': HrefTypeSchema,
  'selectAuthenticationMethod?': HrefTypeSchema,
  'updateAdditionalEncryptedPsuAuthentication?': HrefTypeSchema,
  'updateAdditionalPsuAuthentication?': HrefTypeSchema,
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        [
          'authoriseTransaction',
          'scaStatus',
          'selectAuthenticationMethod',
          'updateAdditionalEncryptedPsuAuthentication',
          'updateAdditionalPsuAuthentication',
        ].includes(key) || HrefTypeSchema.allows(value),
    ),
  )
  .describe(
    "A list of hyperlinks to be recognised by the TPP. Might be contained, if several authentication methods\nare available for the PSU.\nType of links admitted in this response:\n  * 'updateAdditionalPsuAuthentication':\n    The link to the payment initiation or account information resource,\n    which needs to be updated by an additional PSU password.\n    This link is only contained in rare cases,\n    where such additional passwords are needed for PSU authentications.\n  * 'updateAdditionalEncryptedPsuAuthentication':\n    The link to the payment initiation or account information resource,\n    which needs to be updated by an additional encrypted PSU password.\n    This link is only contained in rare cases, where such additional passwords are needed for PSU authentications.\n  * 'selectAuthenticationMethod':\n    This is a link to a resource, where the TPP can select the applicable second factor authentication\n    methods for the PSU, if there were several available authentication methods.\n    This link is only contained, if the PSU is already identified or authenticated with the first relevant\n    factor or alternatively an access token, if SCA is required and if the PSU has a choice between different\n    authentication methods.\n    If this link is contained, then there is also the data element 'scaMethods' contained in the response body.\n  * 'authoriseTransaction': \n    The link to the resource, where the \"Transaction authorisation request\" is sent to. \n    This is the link to the resource which will authorise the transaction by checking the SCA authentication \n    data within the Embedded SCA approach.\n  * 'scaStatus':\n    The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n",
  )

export type LinksUpdatePsuAuthenticationSchema = typeof LinksUpdatePsuAuthenticationSchema.infer

export const LinksUpdatePsuIdentificationSchema = type({
  'scaStatus?': HrefTypeSchema,
  'selectAuthenticationMethod?': HrefTypeSchema,
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        ['scaStatus', 'selectAuthenticationMethod'].includes(key) || HrefTypeSchema.allows(value),
    ),
  )
  .describe(
    "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in the response depend on the dynamical decisions of the ASPSP when processing the request.\n\n**Remark:** All links can be relative or full links, to be decided by the ASPSP.\n\nType of links admitted in this response, (further links might be added for ASPSP\ndefined extensions):\n\n- 'scaStatus': The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n- 'selectAuthenticationMethod': This is a link to a resource, where the TPP can select the applicable second factor authentication methods for the PSU, if there are several available authentication methods and if the PSU is already sufficiently authenticated.. If this link is contained, then there is also the data element \"scaMethods\" contained in the response body.\n",
  )

export type LinksUpdatePsuIdentificationSchema = typeof LinksUpdatePsuIdentificationSchema.infer

export const AdditionalInformationAccessSchema = type({
  'ownerName?': type(AccountReference16CHSchema)
    .array()
    .describe(
      'Is asking for account owner name of the accounts referenced within. \nIf the array is empty in the request, the TPP is asking for the account \nowner name of all accessible accounts. \nThis may be restricted in a PSU/ASPSP authorization dialogue. \nIf the array is empty, also the arrays for accounts, balances or transactions shall be empty, if used.\nThe ASPSP will indicate in the consent resource after a successful authorisation, \nwhether the ownerName consent can be accepted by providing the accounts on which the ownerName will \nbe delivered. \nThis array can be empty.\n',
    ),
  'trustedBeneficiaries?': type(AccountReference16CHSchema)
    .array()
    .describe(
      'Optional if supported by API provider.\nIs asking for the trusted beneficiaries related to the accounts referenced within and related to the PSU.\nIf the array is empty in the request, the TPP is asking for the lists of trusted beneficiaries of all accessible accounts. \nThis may be restricted in a PSU/ASPSP authorization dialogue by the PSU if also the account lists addressed \nby the tags “accounts”, “balances” or “transactions” are empty.\nThe ASPSP will indicate in the consent resource after a successful authorisation, \nwhether the trustedBeneficiaries consent can be accepted by providing the accounts on which the list of trusted beneficiaries will be delivered. \nThis array can be empty.\n',
    ),
}).describe(
  'Optional if supported by API provider.\n\nIs asking for additional information as added within this structured object.\nThe usage of this data element requires at least one of the entries "accounts", \n"transactions" or "balances" also to be contained in the object. \nIf detailed accounts are referenced, it is required in addition that any account addressed within \nthe additionalInformation attribute is also addressed by at least one of the attributes "accounts", \n"transactions" or "balances".\n',
)

export type AdditionalInformationAccessSchema = typeof AdditionalInformationAccessSchema.infer

export const AccountAccessSchema = type({
  'accounts?': type(AccountReference16CHSchema)
    .array()
    .describe(
      'Is asking for detailed account information. \n\nIf the array is empty in a request, the TPP is asking for an accessible account list. \nThis may be restricted in a PSU/ASPSP authorization dialogue. \nIf the array is empty, also the arrays for balances, additionalInformation sub attributes or transactions shall be empty, if used.\n',
    ),
  'additionalInformation?': AdditionalInformationAccessSchema,
  'allPsd2?': type("'allAccounts' | 'allAccountsWithOwnerName'").describe(
    'Optional if supported by API provider.\n\nThe values "allAccounts" and "allAccountsWithOwnerName" are admitted. \nThe support of the "allAccountsWithOwnerName" value by the ASPSP is optional.\n',
  ),
  'availableAccounts?': type("'allAccounts' | 'allAccountsWithOwnerName'").describe(
    'Optional if supported by API provider.\n\nThe values "allAccounts" and "allAccountsWithOwnerName" are admitted. \nThe support of the "allAccountsWithOwnerName" value by the ASPSP is optional.\n',
  ),
  'availableAccountsWithBalance?': type("'allAccounts' | 'allAccountsWithOwnerName'").describe(
    'Optional if supported by API provider.\n\nThe values "allAccounts" and "allAccountsWithOwnerName" are admitted. \nThe support of the "allAccountsWithOwnerName" value by the ASPSP is optional.\n',
  ),
  'balances?': type(AccountReference16CHSchema)
    .array()
    .describe(
      'Is asking for balances of the addressed accounts.\n\nIf the array is empty in the request, the TPP is asking for the balances of all accessible account lists. \nThis may be restricted in a PSU/ASPSP authorization dialogue. \nIf the array is empty, also the arrays for accounts, additionalInformation sub attributes or transactions shall be empty, if used.\n',
    ),
  'restrictedTo?': type(CashAccountTypeSchema)
    .array()
    .describe(
      'If the TPP requests access to accounts via availableAccounts (List of available accounts), global \nor bank driven consents, the TPP may include this element to restrict access to the referred \naccount types. Absence of the element is interpreted as "no restriction" (therefore access to \naccounts of all types is requested). The element may only occur, if each of the elements \n  - accounts \n  - balances \n  - transactions \nis either not present or contains an empty array. \n',
    ),
  'transactions?': type(AccountReference16CHSchema)
    .array()
    .describe(
      'Is asking for transactions of the addressed accounts. \n\nIf the array is empty in the request, the TPP is asking for the transactions of all accessible account lists. \nThis may be restricted in a PSU/ASPSP authorization dialogue. \nIf the array is empty, also the arrays for accounts, additionalInformation sub attributes or balances shall be empty, if used.\n',
    ),
}).describe('Requested access services for a consent.\n')

export type AccountAccessSchema = typeof AccountAccessSchema.infer

export const BalanceTypeSchema = type(
  "'closingBooked' | 'expected' | 'openingBooked' | 'interimAvailable' | 'interimBooked' | 'forwardAvailable' | 'nonInvoiced'",
).describe(
  'The following balance types are defined:\n  - "closingBooked":\n    Balance of the account at the end of the pre-agreed account reporting period.\n    It is the sum of the opening booked balance at the beginning of the period and all entries booked\n    to the account during the pre-agreed account reporting period.\n\n    For card-accounts, this is composed of\n\n      - invoiced, but not yet paid entries\n\n  - "expected":\n    Balance composed of booked entries and pending items known at the time of calculation,\n    which projects the end of day balance if everything is booked on the account and no other entry is posted.\n    \n    For card accounts, this is composed of:\n      - invoiced, but not yet paid entries\n      - not yet invoiced but already booked entries and\n      - pending items (not yet booked)\n    \n    For card-accounts:\n\n    "money to spend with the value of a pre-approved credit limit on the card account"\n\n  - "openingBooked":\n    Book balance of the account at the beginning of the account reporting period.\n    It always equals the closing book balance from the previous report.\n  - "interimAvailable":\n    Available balance calculated in the course of the account ?servicer?s business day,\n    at the time specified, and subject to further changes during the business day.\n    The interim balance is calculated on the basis of booked credit and debit items during the calculation\n    time/period specified.\n    \n    For card-accounts, this is composed of:\n      - invoiced, but not yet paid entries\n      - not yet invoiced but already booked entries\n  - "interimBooked":\n    Balance calculated in the course of the account servicer\'s business day, at the time specified,\n    and subject to further changes during the business day.\n    The interim balance is calculated on the basis of booked credit and debit items during the calculation time/period\n    specified.\n  - "forwardAvailable":\n    Forward available balance of money that is at the disposal of the account owner on the date specified.\n  - "nonInvoiced":\n    Only for card accounts, to be checked yet.\n',
)

export type BalanceTypeSchema = typeof BalanceTypeSchema.infer

export const BalanceSchema = type({
  balanceAmount: AmountSchema,
  balanceType: BalanceTypeSchema,
  'creditLimitIncluded?': type('boolean').describe(
    'A flag indicating if the credit limit of the corresponding account\nis included in the calculation of the balance, where applicable.\n',
  ),
  'lastChangeDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'This data element might be used to indicate e.g. with the expected or booked balance that no action is known\non the account, which is not yet booked.\n',
  ),
  'lastCommittedTransaction?': type('string')
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe(
      '"entryReference" of the last commited transaction to support the TPP in identifying whether all\nPSU transactions are already known.\n',
    ),
  'referenceDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Indicates the date of the balance.'),
}).describe('A single balance element.\n')

export type BalanceSchema = typeof BalanceSchema.infer

export const BalanceListSchema = type(BalanceSchema)
  .array()
  .describe(
    'A list of balances regarding this account, e.g. the current balance, the last booked balance.\nThe list might be restricted to the current balance.\n',
  )

export type BalanceListSchema = typeof BalanceListSchema.infer

export const BbanSchema = type('string')
  .and(/[a-zA-Z0-9]{1,30}/)
  .describe(
    'Basic Bank Account Number (BBAN) Identifier.\n\nThis data element can be used in the body of the consent request.\n  Message for retrieving account access consent from this account. This\n  data elements is used for payment accounts which have no IBAN.\n  ISO20022: Basic Bank Account Number (BBAN). \n  \n  Identifier used nationally by financial institutions, i.e., in individual countries, \n  generally as part of a National Account Numbering Scheme(s), \n  which uniquely identifies the account of a customer.\n',
  )

export type BbanSchema = typeof BbanSchema.infer

export const DisplayNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
  .describe('Name of the account as defined by the PSU within online channels.\n')

export type DisplayNameSchema = typeof DisplayNameSchema.infer

export const MsisdnSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe('Mobile phone number.')

export type MsisdnSchema = typeof MsisdnSchema.infer

export const OwnerNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
  .describe(
    'Name of the legal account owner. \nIf there is more than one owner, then e.g. two names might be noted here.\n\nFor a corporate account, the corporate name is used for this attribute.\nEven if supported by the ASPSP, the provision of this field might depend on the fact whether an explicit consent to this specific additional account information has been given by the PSU.\n',
  )

export type OwnerNameSchema = typeof OwnerNameSchema.infer

export const AccountStatusSchema = type("'enabled' | 'deleted' | 'blocked'").describe(
  'Account status. The value is one of the following:\n  - "enabled": account is available\n  - "deleted": account is terminated\n  - "blocked": account is blocked e.g. for legal reasons\nIf this field is not used, than the account is available in the sense of this specification.\n',
)

export type AccountStatusSchema = typeof AccountStatusSchema.infer

export const AccountDetailsSchema = type({
  '_links?': LinksAccountDetailsSchema,
  'balances?': BalanceListSchema,
  'bban?': BbanSchema,
  'bic?': BicfiSchema,
  'cashAccountType?': CashAccountTypeSchema,
  currency: CurrencyCodeSchema,
  'details?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Specifications that might be provided by the ASPSP:\n  - characteristics of the account\n  - characteristics of the relevant card\n',
    ),
  'displayName?': DisplayNameSchema,
  'iban?': IbanSchema,
  'linkedAccounts?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Case of a set of pending card transactions, the APSP will provide the relevant cash account the card is set up on.',
    ),
  'msisdn?': MsisdnSchema,
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Name of the account, as assigned by the ASPSP, in agreement with the account owner in order to provide an additional means of identification of the account.',
    ),
  'ownerName?': OwnerNameSchema,
  'product?': type('string')
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Product name of the bank for this account, proprietary definition.'),
  'resourceId?': type('string').describe(
    'This shall be filled, if addressable resource are created by the ASPSP on the /accounts or /card-accounts endpoint.',
  ),
  'status?': AccountStatusSchema,
  'usage?': type("'PRIV' | 'ORGA'").describe(
    'Specifies the usage of the account:\n  * PRIV: private personal account\n  * ORGA: professional account\n',
  ),
}).describe(
  'The ASPSP shall give at least one of the account reference identifiers:\n  - iban\n  - bban\n  - pan\n  - maskedPan\n  - msisdn\nIf the account is a multicurrency account currency code in "currency" is set to "XXX".\n',
)

export type AccountDetailsSchema = typeof AccountDetailsSchema.infer

export const AccountIdSchema = type('string').describe(
  'This identification is denoting the addressed account, where the transaction has been performed.',
)

export type AccountIdSchema = typeof AccountIdSchema.infer

export const AccountListSchema = type({ accounts: type(AccountDetailsSchema).array() }).describe(
  'List of accounts with details.\n',
)

export type AccountListSchema = typeof AccountListSchema.infer

export const AdditionalInformationSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .describe(
    'Might be used by the ASPSP to transport additional transaction related information to the PSU\n',
  )

export type AdditionalInformationSchema = typeof AdditionalInformationSchema.infer

export const DayOfExecutionSchema = type
  .enumerated(
    '1',
    '2',
    '3',
    '4',
    '5',
    '6',
    '7',
    '8',
    '9',
    '10',
    '11',
    '12',
    '13',
    '14',
    '15',
    '16',
    '17',
    '18',
    '19',
    '20',
    '21',
    '22',
    '23',
    '24',
    '25',
    '26',
    '27',
    '28',
    '29',
    '30',
    '31',
  )
  .describe(
    'Day of execution as string.\n\nThis string consists of up two characters.\nLeading zeroes are not allowed.\n\n31 is ultimo of the month.\n',
  )

export type DayOfExecutionSchema = typeof DayOfExecutionSchema.infer

export const EndDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe(
  'The last applicable day of execution.\nIf not given, it is an infinite standing order.\n',
)

export type EndDateSchema = typeof EndDateSchema.infer

export const ExecutionRuleSchema = type("'following' | 'preceding'").describe(
  '"following" or "preceding" supported as values.\nThis data attribute defines the behaviour when recurring payment dates falls on a weekend or bank holiday.\nThe payment is then executed either the "preceding" or "following" working day.\nASPSP might reject the request due to the communicated value, if rules in Online-Banking are not supporting\nthis execution rule.\n',
)

export type ExecutionRuleSchema = typeof ExecutionRuleSchema.infer

export const FrequencyCodeSchema = type(
  "'Daily' | 'Weekly' | 'EveryTwoWeeks' | 'Monthly' | 'EveryTwoMonths' | 'Quarterly' | 'SemiAnnual' | 'Annual' | 'MonthlyVariable'",
).describe(
  'The following codes from the "EventFrequency7Code" of ISO 20022 are supported:\n- "Daily"\n- "Weekly"\n- "EveryTwoWeeks"\n- "Monthly"\n- "EveryTwoMonths"\n- "Quarterly"\n- "SemiAnnual"\n- "Annual"\n- "MonthlyVariable"\n',
)

export type FrequencyCodeSchema = typeof FrequencyCodeSchema.infer

export const MonthsOfExecutionSchema = type(
  "'1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | '11' | '12'",
)
  .array()
  .describe(
    'The format is following the regular expression \\d{1,2}. \nThe array is restricted to 11 entries. \nThe values contained in the array entries shall all be different and the maximum value of one entry is 12.\nThis attribute is contained if and only if the frequency equals "MonthlyVariable".\nExample: An execution on January, April and October each year is addressed by ["1", "4", "10"].\n',
  )

export type MonthsOfExecutionSchema = typeof MonthsOfExecutionSchema.infer

export const StartDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe('The first applicable day of execution starting from this date is the first payment.\n')

export type StartDateSchema = typeof StartDateSchema.infer

export const StandingOrderDetailsSchema = type({
  'dayOfExecution?': DayOfExecutionSchema,
  'endDate?': EndDateSchema,
  'executionRule?': ExecutionRuleSchema,
  frequency: FrequencyCodeSchema,
  'limitAmount?': AmountSchema,
  'monthsOfExecution?': MonthsOfExecutionSchema,
  'multiplicator?': type('number.integer').describe(
    'This is multiplying the given frequency resulting the exact frequency,\ne.g. Frequency=weekly and multiplicator=3 means every 3 weeks.\nRemark: This attribute is rarely supported in the market.\n',
  ),
  startDate: StartDateSchema,
  'withinAMonthFlag?': type('boolean').describe(
    'This element is only used in case of frequency equals "Monthly".\n\nIf this element equals false it has no effect.\nIf this element equals true, then the execution rule is overruled if the day of execution would fall into a different month using the execution rule.\n\nExample: executionRule equals "preceding", dayOfExecution equals "02" and the second of a month is a Sunday. \nIn this case, the transaction date would be on the last day of the month before.\n This would be overruled if withinAMonthFlag equals true and the payment is processed on Monday the third of the Month.\nRemark: This attribute is rarely supported in the market.\n',
  ),
}).describe('Details of underlying standing orders.\n')

export type StandingOrderDetailsSchema = typeof StandingOrderDetailsSchema.infer

export const AdditionalInformationStructuredSchema = type({
  standingOrderDetails: StandingOrderDetailsSchema,
}).describe(
  'Is used if and only if the bookingStatus entry equals "information". \nEvery active standing order related to the dedicated payment account result into one entry.\n',
)

export type AdditionalInformationStructuredSchema =
  typeof AdditionalInformationStructuredSchema.infer

export const BankTransactionCodeSchema = type('string').describe(
  "Bank transaction code as used by the ASPSP and using the sub elements of this structured code defined by ISO 20022.\n\nThis code type is concatenating the three ISO20022 Codes\n  * Domain Code,\n  * Family Code, and\n  * SubFamiliy Code\nby hyphens, resulting in 'DomainCode'-'FamilyCode'-'SubFamilyCode'.\n",
)

export type BankTransactionCodeSchema = typeof BankTransactionCodeSchema.infer

export const BookingDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe('The date when an entry is posted to an account on the ASPSPs books.\n')

export type BookingDateSchema = typeof BookingDateSchema.infer

export const EntryDetailsSchema = type(EntryDetailsElementSchema)
  .array()
  .describe('Might be used by the ASPSP to transport details about transactions within a batch.\n')

export type EntryDetailsSchema = typeof EntryDetailsSchema.infer

export const EntryReferenceSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe(
    'Is the identification of the transaction as used e.g. for reference for deltafunction on application level.\nThe same identification as for example used within camt.05x messages.\n',
  )

export type EntryReferenceSchema = typeof EntryReferenceSchema.infer

export const ProprietaryBankTransactionCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe(
    'Proprietary bank transaction code as used within a community or within an ASPSP e.g.\nfor MT94x based transaction reports.\n',
  )

export type ProprietaryBankTransactionCodeSchema = typeof ProprietaryBankTransactionCodeSchema.infer

export const RemittanceInformationStructuredMax140Schema = type('string')
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
  .describe('Structured remittance information Max\n')

export type RemittanceInformationStructuredMax140Schema =
  typeof RemittanceInformationStructuredMax140Schema.infer

export const TransactionIdSchema = type('string').describe(
  'This identification is given by the attribute transactionId of the corresponding entry of a transaction list.\n',
)

export type TransactionIdSchema = typeof TransactionIdSchema.infer

export const TransactionsSchema = type({
  '_links?': LinksTransactionDetailsSchema,
  'additionalInformation?': AdditionalInformationSchema,
  'additionalInformationStructured?': AdditionalInformationStructuredSchema,
  'balanceAfterTransaction?': BalanceSchema,
  'bankTransactionCode?': BankTransactionCodeSchema,
  'batchIndicator?': type('boolean').describe(
    'If this indicator equals true, then the related entry is a batch entry.\n',
  ),
  'batchNumberOfTransactions?': type('number.integer').describe(
    'Shall be used if and only if the batchIndicator is contained and equals true.\n',
  ),
  'bookingDate?': BookingDateSchema,
  'checkId?': type('string')
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Identification of a Cheque.'),
  'creditorAccount?': AccountReference16CHSchema,
  'creditorAgent?': BicfiSchema,
  'creditorId?': CreditorIdSchema,
  'creditorName?': CreditorNameSchema,
  'currencyExchange?': ReportExchangeRateListSchema,
  'debtorAccount?': AccountReference16CHSchema,
  'debtorAgent?': BicfiSchema,
  'debtorName?': DebtorNameSchema,
  'endToEndId?': type('string')
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Unique end to end identity.'),
  'entryDetails?': EntryDetailsSchema,
  'entryReference?': EntryReferenceSchema,
  'mandateId?': type('string')
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Identification of Mandates, e.g. a SEPA Mandate ID.'),
  'proprietaryBankTransactionCode?': ProprietaryBankTransactionCodeSchema,
  'purposeCode?': PurposeCodeSchema,
  'remittanceInformationStructured?': RemittanceInformationStructuredMax140Schema,
  'remittanceInformationStructuredArray?': RemittanceInformationStructuredArraySchema,
  'remittanceInformationUnstructured?': RemittanceInformationUnstructuredSchema,
  'remittanceInformationUnstructuredArray?': RemittanceInformationUnstructuredArraySchema,
  transactionAmount: AmountSchema,
  'transactionId?': TransactionIdSchema,
  'ultimateCreditor?': UltimateCreditorSchema,
  'ultimateDebtor?': UltimateDebtorSchema,
  'valueDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The Date at which assets become available to the account owner in case of a credit.'),
}).describe('Transaction details.')

export type TransactionsSchema = typeof TransactionsSchema.infer

export const TransactionListSchema = type(TransactionsSchema)
  .array()
  .describe('Array of transaction details.')

export type TransactionListSchema = typeof TransactionListSchema.infer

export const AccountReportSchema = type({
  _links: LinksAccountReportSchema,
  'booked?': TransactionListSchema,
  'information?': TransactionListSchema,
  'pending?': TransactionListSchema,
}).describe(
  'JSON based account report.\nThis account report contains transactions resulting from the query parameters.\n\n\'booked\' shall be contained if bookingStatus parameter is set to "booked" or "both".\n\n\'pending\' is not contained if the bookingStatus parameter is set to "booked" or "information".\n\n\'information\' Only contained if the bookingStatus is set to "information" and if supported by ASPSP.\n',
)

export type AccountReportSchema = typeof AccountReportSchema.infer

export const CountryCodeSchema = type('string')
  .and(/[A-Z]{2}/)
  .describe('ISO 3166 ALPHA2 country code.')

export type CountryCodeSchema = typeof CountryCodeSchema.infer

export const AddressSchema = type({
  'buildingNumber?': 'string',
  country: CountryCodeSchema,
  'postCode?': 'string',
  'streetName?': type('string').narrow(
    (data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
  ),
  'townName?': 'string',
})

export type AddressSchema = typeof AddressSchema.infer

export const AuthenticationMethodIdSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe(
    'An identification provided by the ASPSP for the later identification of the authentication method selection.\n',
  )

export type AuthenticationMethodIdSchema = typeof AuthenticationMethodIdSchema.infer

export const AuthenticationTypeSchema = type(
  "'SMS_OTP' | 'CHIP_OTP' | 'PHOTO_OTP' | 'PUSH_OTP' | 'SMTP_OTP'",
).describe(
  "Type of the authentication method.\n\nMore authentication types might be added during implementation projects and documented in the ASPSP documentation.\n\n  - 'SMS_OTP': An SCA method, where an OTP linked to the transaction to be authorised is sent to the PSU through a SMS channel.\n  - 'CHIP_OTP': An SCA method, where an OTP is generated by a chip card, e.g. a TOP derived from an EMV cryptogram. \n    To contact the card, the PSU normally needs a (handheld) device. \n    With this device, the PSU either reads the challenging data through a visual interface like flickering or \n    the PSU types in the challenge through the device key pad. \n    The device then derives an OTP from the challenge data and displays the OTP to the PSU.\n  - 'PHOTO_OTP': An SCA method, where the challenge is a QR code or similar encoded visual data\n    which can be read in by a consumer device or specific mobile app.\n    The device resp. the specific app than derives an OTP from the visual challenge data and displays\n    the OTP to the PSU.\n  - 'PUSH_OTP': An OTP is pushed to a dedicated authentication APP and displayed to the PSU.\n  - 'SMTP_OTP': An OTP is sent via email to the PSU.\n",
)

export type AuthenticationTypeSchema = typeof AuthenticationTypeSchema.infer

export const AuthenticationObjectSchema = type({
  authenticationMethodId: AuthenticationMethodIdSchema,
  authenticationType: AuthenticationTypeSchema,
  'authenticationVersion?': type('string').describe(
    'Depending on the "authenticationType".\nThis version can be used by differentiating authentication tools used within performing OTP generation in the same authentication type.\nThis version can be referred to in the ASPSP?s documentation.\n',
  ),
  'explanation?': type('string').describe(
    'Detailed information about the SCA method for the PSU.\n',
  ),
  'name?': type('string').describe(
    'This is the name of the authentication method defined by the PSU in the Online Banking frontend of the ASPSP.\nAlternatively this could be a description provided by the ASPSP like "SMS OTP on phone +49160 xxxxx 28".\nThis name shall be used by the TPP when presenting a list of authentication methods to the PSU, if available.\n',
  ),
}).describe('Authentication object.\n')

export type AuthenticationObjectSchema = typeof AuthenticationObjectSchema.infer

export const AuthorisationConfirmationSchema = type({
  confirmationCode: type('string').describe(
    'Confirmation Code as retrieved by the TPP from the redirect based SCA process.',
  ),
}).describe('Content of the body of an authorisation confirmation request\n')

export type AuthorisationConfirmationSchema = typeof AuthorisationConfirmationSchema.infer

export const PsuMessageTextSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .describe('Text to be displayed to the PSU.')

export type PsuMessageTextSchema = typeof PsuMessageTextSchema.infer

export const ScaStatusAuthorisationConfirmationSchema = type("'finalised' | 'failed'").describe(
  "This data element is containing information about the status of the SCA method in an authorisation confirmation response. \n\nThe following codes are defined for this data type.\n\n  * 'finalised': if the transaction authorisation and confirmation was successfule.\n  * 'failed': if the transaction authorisation or confirmation was not successful.\n",
)

export type ScaStatusAuthorisationConfirmationSchema =
  typeof ScaStatusAuthorisationConfirmationSchema.infer

export const AuthorisationConfirmationResponseSchema = type({
  _links: LinksAuthorisationConfirmationSchema,
  'psuMessage?': PsuMessageTextSchema,
  scaStatus: ScaStatusAuthorisationConfirmationSchema,
}).describe('Body of the JSON response for an authorisation confirmation request.')

export type AuthorisationConfirmationResponseSchema =
  typeof AuthorisationConfirmationResponseSchema.infer

export const AuthorisationIdSchema = type('string').describe(
  'Resource identification of the related SCA.',
)

export type AuthorisationIdSchema = typeof AuthorisationIdSchema.infer

export const AuthorisationsListSchema = type(AuthorisationIdSchema)
  .array()
  .describe('An array of all authorisationIds.')

export type AuthorisationsListSchema = typeof AuthorisationsListSchema.infer

export const AuthorisationsSchema = type({ authorisationIds: AuthorisationsListSchema }).describe(
  'An array of all authorisationIds.',
)

export type AuthorisationsSchema = typeof AuthorisationsSchema.infer

export const AuthorizationSchema = type('string').describe(
  'Authorization by OAuth2 based Protocol.\n',
)

export type AuthorizationSchema = typeof AuthorizationSchema.infer

export const BasketIdSchema = type('string').describe(
  'Resource identification of the generated signing basket resource.',
)

export type BasketIdSchema = typeof BasketIdSchema.infer

export const BatchBookingPreferredSchema = type('boolean').describe(
  "If this element equals 'true', the PSU prefers only one booking entry.\nIf this element equals 'false', the PSU prefers individual booking of all contained individual transactions.\n\nThe ASPSP will follow this preference according to contracts agreed on with the PSU.\n",
)

export type BatchBookingPreferredSchema = typeof BatchBookingPreferredSchema.infer

export const ChargeBearerSchema = type("'DEBT' | 'CRED' | 'SHAR' | 'SLEV'").describe(
  'Charge Bearer. ChargeBearerType1Code from ISO20022.',
)

export type ChargeBearerSchema = typeof ChargeBearerSchema.infer

export const PostalAddress6CHSchema = type({
  'addressLine1?': type('string').narrow(
    (data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
  ),
  'addressLine2?': type('string').narrow(
    (data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
  ),
  'buildingNumber?': type('string').narrow(
    (data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
  ),
  'country?': CountryCodeSchema,
  'postCode?': type('string').narrow(
    (data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
  ),
  'streetName?': type('string').narrow(
    (data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
  ),
  'townName?': type('string').narrow(
    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
  ),
}).describe(
  'as in ISO pain.001.001.03.ch.02 PostalAddress6\nIf possible structured. Simultaneous use of the structured elements <StrtNm>/ <BldgNb>/<PstCd>/<TwnNm> and the unstructured element <AdrLine> is not permitted.\nas in ISO pain.001.001.03.ch.02 PostalAddress6-CH\n',
)

export type PostalAddress6CHSchema = typeof PostalAddress6CHSchema.infer

export const InstitutionalIdentification2Schema = type({
  clearingSystemIdCode: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
  clearingSystemMemberId: type('string').narrow(
    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
  ),
}).describe(
  'Institiutional identification of a bank (Clearing System Member ID)\nadapted from ISO pain.001.001.03.ch.02 ClearingSystemMemberIdentification2\n',
)

export type InstitutionalIdentification2Schema = typeof InstitutionalIdentification2Schema.infer

export const CreditorAgent7CHSchema = type({
  'address?': PostalAddress6CHSchema,
  'bic?': BicfiSchema,
  'iid?': InstitutionalIdentification2Schema,
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
  ),
}).describe(
  'Reference to an creditorAgent by either\n  * BIC, of the creditor bank, or\n  * IID, of the creditor bank, or\n  * IID and optional name and address of the creditor bank or\n  * Name and address of the creditor bank\nadapted from ISO pain.001.001.03.ch.02 FinancialInstitutionIdentification7-CH\n',
)

export type CreditorAgent7CHSchema = typeof CreditorAgent7CHSchema.infer

export const CreditorAgentNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe('Creditor agent name.')

export type CreditorAgentNameSchema = typeof CreditorAgentNameSchema.infer

export const CreditorNameAndAddressSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
  .describe('Creditor Name and Address in a free text field.')

export type CreditorNameAndAddressSchema = typeof CreditorNameAndAddressSchema.infer

export const DebtorIdSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe('Debtor Id.')

export type DebtorIdSchema = typeof DebtorIdSchema.infer

export const ExchangeRateInformation1Schema = type({
  'contractIdentification?': type('string').narrow(
    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
  ),
  'exchangeRate?': 'string',
  'rateType?': "'SPOT' | 'SALE' | 'AGRD'",
}).describe('as in ISO pain.001.001.03.ch.02 ExchangeRateInformation1')

export type ExchangeRateInformation1Schema = typeof ExchangeRateInformation1Schema.infer

export const ExternalServiceLevel1CodeSchema = type("'SEPA' | 'PRPT' | 'SDVA' | 'URGP'").describe(
  'Specifies the external service level code in the format of character string with a maximum length of 4 characters.',
)

export type ExternalServiceLevel1CodeSchema = typeof ExternalServiceLevel1CodeSchema.infer

export const PaymentInitiationBulkElementJsonSchema = type({
  'chargeBearer?': ChargeBearerSchema,
  creditorAccount: AccountReference16CHSchema,
  'creditorAddress?': AddressSchema,
  'creditorAgent?': CreditorAgent7CHSchema,
  'creditorAgentName?': CreditorAgentNameSchema,
  'creditorId?': CreditorIdSchema,
  creditorName: CreditorNameSchema,
  'creditorNameAndAddress?': CreditorNameAndAddressSchema,
  'debtorId?': DebtorIdSchema,
  debtorName: DebtorNameSchema,
  endToEndIdentification: type('string').narrow(
    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
  ),
  'equivalentAmount?': AmountSchema,
  'exchangeRateInformation?': ExchangeRateInformation1Schema,
  'instructedAmount?': AmountSchema,
  'intermediaryAgent?': BicfiSchema,
  'purposeCode?': PurposeCodeSchema,
  'remittanceInformationStructured?': RemittanceInformationStructuredSchema,
  'remittanceInformationUnstructured?': RemittanceInformationUnstructuredSchema,
  'serviceLevel?': ExternalServiceLevel1CodeSchema,
  'transactionCurrency?': CurrencyCodeSchema,
  'ultimateCreditor?': UltimateCreditorSchema,
  'ultimateDebtor?': UltimateDebtorSchema,
}).describe(
  'Generic body for a bulk payment initation entry.\n\nThe bulk entry type is a type which follows the JSON formats for the supported products for single payments\nexcluding the data elements (if supported):\n  * debtorAccount\n  * requestedExecutionDate,\n  * requestedExecutionTime.\nThese data elements may not be contained in any bulk entry.\n\nThis data object can be used to represent valid bulk payment initiations entry for the following JSON based payment product,\nwhich where defined in the Implementation Guidelines:\n\n  * domestic-swiss-credit-transfers-isr\n  * domestic-swiss-credit-transfers\n  * domestic-swiss-credit-transfers-qr\n  * domestic-swiss-foreign-credit-transfers\n  * swiss-sepa-credit-transfers\n  * swiss-cross-border-credit-transfers\n\nFor the convenience of the implementer additional which are already predefinded in the Implementation Guidelines\nare included (but commented in source code), such that an ASPSP may add them easily.\n\nTake care: Since the format is intended to fit for all payment products\nthere are additional conditions which are NOT covered by this specification.\nPlease check the SIX Swiss Payment Standards implementation guidelines for details.\n\n\nThe following data element are depending on the actual payment product available (in source code):\n\n<table style="width:100%">\n<tr><td></td><td>Payment Type 1: ISR</td><td>Payment Type 3: IBAN/postal account and IID/BIC</td><td>Payment Type 3: QR-bill</td><td>Payment Type 4: Foreign currency</td><td>Payment Type 5: Foreign SEPA</td><td>Payment Type 6: Foreign</td></tr>\n<tr><td>CH Domestic Data Element</td><td>domestic-swiss-credit-transfers-isr</td><td>domestic-swiss-credit-transfers</td><td>domestic-swiss-credit-transfers-qr</td><td>domestic-swiss-foreign-credit-transfers</td><td>swiss-sepa-credit-transfers</td><td>swiss-cross-border-credit-transfers</td></tr>\n<tr><td>endToEndIdentification</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>instructionIdentification</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>debtorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>debtorId</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td></tr>\n<tr><td>ultimateDebtor</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>instructedAmount (incl. currency)</td><td>mandatory</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>equivalentAmount</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>transactionCurrency</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>exchangeRateInformation</td><td>n.a.</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td></tr>\n<tr><td>creditorAccount</td><td>mandatory</td><td>mandatory</td><td>mandatory 8)</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorAgent</td><td>n.a.</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td></tr>\n<tr><td>creditorAgentName</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>dependent 5)</td><td>n.a.</td><td>dependent 5)</td></tr>\n<tr><td>creditorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorId</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorAddress</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorNameAndAddress</td><td>n.a.</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td></tr>\n<tr><td>ultimateCreditor</td><td>n.a.</td><td>optional</td><td>n.a. (for future use)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>chargeBearer</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>purposeCode</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>serviceLevel</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructured</td><td>n.a.</td><td>optional</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>remittanceInformationStructured</td><td>mandatory</td><td>optional</td><td>mandatory 6)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationStructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>intermediaryAgent</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>optional 2)</td><td>n.a.</td><td>optional 2)</td></tr>\n</table>\n\nFootnotes from the table:\n1) This element may only be used by agreement with the instructed financial institution.\n2) The element may only be used in consultation with the financial institution commissioned.\n3) The element is currently ignored by financial institutions.\n4) Dependence on creditorAccount, see SIX Swiss Payments Standards implementation guidelines.\n5) Type 4(V3), 6(V2, V3): Must be present. Type 4(V2): May be present. Other species: May not be present.\n6) QR-reference, creditor reference or IPI reference\n7) currencyOfTransfer is a subfield of equivalentAmount and may only be used if equivalentAmount is used instead of instructedAmount.\n8) QR-IBAN (CH/LI) must be present.\n\nIMPORTANT: In this API definition the following holds:\n  *  All data elements mentioned above are defined, but some of them are commented,\n    i.e. they are only visible in the source code and can be used by uncommenting them.\n  * Data elements which are mandatory in the table above for all payment products\n    are set to be mandatory in this specification.\n  * Data elements which are indicated in the table above as n.a. for all payment products are commented in the source code.\n  * Data elements which are indicated to be option, conditional or mandatory for at least one payment product\n    in the table above are set to be optional in the s specification except the case where all are definde to be mandatory.\n  * Data element which are inticated to be n.a. can be used by the ASPS if needed.\n    In this case uncomment tthe the relatetd lines in the source code.\n  * If one uses this data types for some payment products he has to ensure that the used data type is\n    valid according to the underlying payment product, e.g. by some appropriate validations.\n',
)

export type PaymentInitiationBulkElementJsonSchema =
  typeof PaymentInitiationBulkElementJsonSchema.infer

export const TransactionStatusSchema = type(
  "'ACCC' | 'ACCP' | 'ACSC' | 'ACSP' | 'ACTC' | 'ACWC' | 'ACWP' | 'RCVD' | 'PDNG' | 'RJCT' | 'CANC' | 'ACFC' | 'PATC' | 'PART'",
).describe(
  "The transaction status is filled with codes of the ISO 20022 data table:\n- 'ACCC': 'AcceptedSettlementCompleted' -\n  Settlement on the creditor's account has been completed.\n- 'ACCP': 'AcceptedCustomerProfile' -\n  Preceding check of technical validation was successful.\n  Customer profile check was also successful.\n- 'ACSC': 'AcceptedSettlementCompleted' -\n  Settlement on the debtoro?=s account has been completed.\n\n  **Usage:** this can be used by the first agent to report to the debtor that the transaction has been completed.\n\n  **Warning:** this status is provided for transaction status reasons, not for financial information.\n  It can only be used after bilateral agreement.\n- 'ACSP': 'AcceptedSettlementInProcess' -\n  All preceding checks such as technical validation and customer profile were successful and therefore the payment initiation has been accepted for execution.\n- 'ACTC': 'AcceptedTechnicalValidation' -\n  Authentication and syntactical and semantical validation are successful.\n- 'ACWC': 'AcceptedWithChange' -\n  Instruction is accepted but a change will be made, such as date or remittance not sent.\n- 'ACWP': 'AcceptedWithoutPosting' -\n  Payment instruction included in the credit transfer is accepted without being posted to the creditor customero?=s account.\n- 'RCVD': 'Received' -\n  Payment initiation has been received by the receiving agent.\n- 'PDNG': 'Pending' -\n  Payment initiation or individual transaction included in the payment initiation is pending.\n  Further checks and status update will be performed.\n- 'RJCT': 'Rejected' -\n  Payment initiation or individual transaction included in the payment initiation has been rejected.\n- 'CANC': 'Cancelled'\n  Payment initiation has been cancelled before execution\n  Remark: This codeis accepted as new code by ISO20022.\n- 'ACFC': 'AcceptedFundsChecked' -\n  Preceding check of technical validation and customer profile was successful and an automatic funds check was positive .\n  Remark: This code is accepted as new code by ISO20022.\n- 'PATC': 'PartiallyAcceptedTechnical'\n  Correct The payment initiation needs multiple authentications, where some but not yet all have been performed. Syntactical and semantical validations are successful.\n  Remark: This code is accepted as new code by ISO20022.\n- 'PART': 'PartiallyAccepted' -\n  A number of transactions have been accepted, whereas another number of transactions have not yet achieved 'accepted' status.\n  Remark: This code may be used only in case of bulk payments. It is only used in a situation where all mandated authorisations have been applied, but some payments have been rejected.\n",
)

export type TransactionStatusSchema = typeof TransactionStatusSchema.infer

export const BulkPaymentInitiationWithStatusResponseSchema = type({
  'acceptorTransactionDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'batchBookingPreferred?': BatchBookingPreferredSchema,
  debtorAccount: AccountReference16CHSchema,
  'paymentInformationId?': type('string').narrow(
    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
  ),
  payments: type(PaymentInitiationBulkElementJsonSchema)
    .array()
    .describe(
      'A list of generic JSON bodies payment initations for bulk payments via JSON.\n\nNote: Some fields from single payments do not occcur in a bulk payment element\n',
    ),
  'requestedExecutionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'transactionStatus?': TransactionStatusSchema,
}).describe(
  'Generic JSON response body consistion of the corresponding bulk payment initation JSON body together with an optional transaction status field.\n',
)

export type BulkPaymentInitiationWithStatusResponseSchema =
  typeof BulkPaymentInitiationWithStatusResponseSchema.infer

export const DebtorAgent7CHSchema = type({
  'bic?': BicfiSchema,
  'iid?': InstitutionalIdentification2Schema,
}).describe(
  'Reference to an debtorAgent by either\n  * BIC, of the debtor bank, or\n  * IID, of the debtor bank\nadapted from ISO pain.001.001.03.ch.02 FinancialInstitutionIdentification7-CH_BicOrClrId\n',
)

export type DebtorAgent7CHSchema = typeof DebtorAgent7CHSchema.infer

export const BulkPaymentInitiationJsonSchema = type({
  'batchBookingPreferred?': BatchBookingPreferredSchema,
  debtorAccount: AccountReference16CHSchema,
  debtorAgent: DebtorAgent7CHSchema,
  payments: type(PaymentInitiationBulkElementJsonSchema)
    .array()
    .describe(
      'A list of generic JSON bodies payment initations for bulk payments via JSON.\n\nNote: Some fields from single payments do not occcur in a bulk payment element\n',
    ),
  'requestedExecutionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'requestedExecutionTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe(
  'Generic Body for a bulk payment initation via JSON.\n\npaymentInformationId is contained in code but commented since it is n.a.\nand not all ASPSP are able to support this field now.\nIn a later version the field will be mandatory.\n',
)

export type BulkPaymentInitiationJsonSchema = typeof BulkPaymentInitiationJsonSchema.infer

export const Camt052Schema = type('string').describe('camt.052 XML message.\n')

export type Camt052Schema = typeof Camt052Schema.infer

export const Camt053Schema = type('string').describe('camt.053 XML message.\n')

export type Camt053Schema = typeof Camt053Schema.infer

export const Camt054Schema = type('string').describe('camt.054 XML message.\n')

export type Camt054Schema = typeof Camt054Schema.infer

export const CardAcceptorPhoneSchema = type('string')
  .and(/\+[0-9]{1,3}\-[0-9()+\-]{1,30}/)
  .describe(
    'Merchant phone number\nIt consists of a "+" followed by the country code (from 1 to 3 characters) then a "-" and finally, any\ncombination of numbers, "(", ")", "+" and "-" (up to 30 characters).\npattern according to ISO20022 \\+[0-9]{1,3}-[0-9()+\\-]{1,30}\n',
  )

export type CardAcceptorPhoneSchema = typeof CardAcceptorPhoneSchema.infer

export const DebitAccountingSchema = type('boolean').describe(
  'If true, the amounts of debits on the reports are quoted positive with the related consequence for balances.\nIf false, the amount of debits on the reports are quoted negative.\n',
)

export type DebitAccountingSchema = typeof DebitAccountingSchema.infer

export const MaskedPanSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe('Masked Primary Account Number.\n')

export type MaskedPanSchema = typeof MaskedPanSchema.infer

export const CardAccountDetailsSchema = type({
  '_links?': LinksAccountDetailsSchema,
  'balances?': BalanceListSchema,
  'creditLimit?': AmountSchema,
  currency: CurrencyCodeSchema,
  'debitAccounting?': DebitAccountingSchema,
  'details?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Specifications that might be provided by the ASPSP:\n  - characteristics of the account\n  - characteristics of the relevant card\n',
    ),
  'displayName?': DisplayNameSchema,
  maskedPan: MaskedPanSchema,
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Name of the account, as assigned by the ASPSP, \nin agreement with the account owner in order to provide an additional means of identification of the account.\n',
    ),
  'ownerName?': OwnerNameSchema,
  'product?': type('string')
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Product Name of the Bank for this account, proprietary definition.\n'),
  'resourceId?': type('string').describe(
    'This is the data element to be used in the path when retrieving data from a dedicated account.\nThis shall be filled, if addressable resource are created by the ASPSP on the /card-accounts endpoint.\n',
  ),
  'status?': AccountStatusSchema,
  'usage?': type("'PRIV' | 'ORGA'").describe(
    'Specifies the usage of the account:\n  * PRIV: private personal account\n  * ORGA: professional account\n',
  ),
}).describe('Card account details.\n')

export type CardAccountDetailsSchema = typeof CardAccountDetailsSchema.infer

export const CardAccountListSchema = type({
  cardAccounts: type(CardAccountDetailsSchema).array(),
}).describe('List of card accounts with details.\n')

export type CardAccountListSchema = typeof CardAccountListSchema.infer

export const CardTransactionIdSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe('Unique end to end identity.')

export type CardTransactionIdSchema = typeof CardTransactionIdSchema.infer

export const MerchantCategoryCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'))
  .describe('Merchant category code.')

export type MerchantCategoryCodeSchema = typeof MerchantCategoryCodeSchema.infer

export const TerminalIdSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe('Identification of the Terminal, where the card has been used.')

export type TerminalIdSchema = typeof TerminalIdSchema.infer

export const TransactionDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe('Date of the actual card transaction.')

export type TransactionDateSchema = typeof TransactionDateSchema.infer

export const CardTransactionSchema = type({
  'acceptorTransactionDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the actual card transaction within the acceptance system'),
  'bookingDate?': BookingDateSchema,
  'cardAcceptorAddress?': AddressSchema,
  'cardAcceptorId?': type('string').narrow(
    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
  ),
  'cardAcceptorPhone?': CardAcceptorPhoneSchema,
  'cardTransactionId?': CardTransactionIdSchema,
  'currencyExchange?': ReportExchangeRateListSchema,
  'invoiced?': 'boolean',
  'markupFee?': AmountSchema,
  'markupFeePercentage?': 'string',
  'maskedPAN?': MaskedPanSchema,
  'merchantCategoryCode?': MerchantCategoryCodeSchema,
  'originalAmount?': AmountSchema,
  'proprietaryBankTransactionCode?': ProprietaryBankTransactionCodeSchema,
  'terminalId?': TerminalIdSchema,
  transactionAmount: AmountSchema,
  'transactionDate?': TransactionDateSchema,
  'transactionDetails?': type('string').narrow(
    (data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'),
  ),
}).describe('Card transaction information.')

export type CardTransactionSchema = typeof CardTransactionSchema.infer

export const CardTransactionListSchema = type(CardTransactionSchema)
  .array()
  .describe('Array of transaction details.')

export type CardTransactionListSchema = typeof CardTransactionListSchema.infer

export const CardAccountReportSchema = type({
  _links: LinksCardAccountReportSchema,
  booked: CardTransactionListSchema,
  'pending?': CardTransactionListSchema,
}).describe(
  'JSON based card account report.\n\nThis card account report contains transactions resulting from the query parameters.\n',
)

export type CardAccountReportSchema = typeof CardAccountReportSchema.infer

export const CardAccountsTransactionsResponse200Schema = type({
  '_links?': LinksDownloadSchema,
  'balances?': BalanceListSchema,
  'cardAccount?': AccountReference16CHSchema,
  'cardTransactions?': CardAccountReportSchema,
  'debitAccounting?': DebitAccountingSchema,
}).describe(
  'Body of the JSON response for a successful read card account transaction list request.\nThis card account report contains transactions resulting from the query parameters.\n',
)

export type CardAccountsTransactionsResponse200Schema =
  typeof CardAccountsTransactionsResponse200Schema.infer

export const ChallengeDataSchema = type({
  'additionalInformation?': type('string').describe(
    'Additional explanation for the PSU to explain\ne.g. fallback mechanism for the chosen SCA method.\nThe TPP is obliged to show this to the PSU.\n',
  ),
  'data?': type('string[]').describe('A collection of strings as challenge data.'),
  'image?': type('string').describe(
    'PNG data (max. 512 kilobyte) to be displayed to the PSU,\nBase64 encoding, cp. [RFC4648].\nThis attribute is used only, when PHOTO_OTP or CHIP_OTP\nis the selected SCA method.\n',
  ),
  'imageLink?': type('string').describe(
    'A link where the ASPSP will provides the challenge image for the TPP.',
  ),
  'otpFormat?': type("'characters' | 'integer'").describe(
    'The format type of the OTP to be typed in. The admitted values are "characters" or "integer".',
  ),
  'otpMaxLength?': type('number.integer').describe(
    'The maximal length for the OTP to be typed in by the PSU.',
  ),
}).describe(
  "It is contained in addition to the data element 'chosenScaMethod' if challenge data is needed for SCA.\nIn rare cases this attribute is also used in the context of the 'startAuthorisationWithPsuAuthentication' link.\n",
)

export type ChallengeDataSchema = typeof ChallengeDataSchema.infer

export const ChosenScaMethodSchema = AuthenticationObjectSchema

export type ChosenScaMethodSchema = typeof ChosenScaMethodSchema.infer

export const CombinedServiceIndicatorSchema = type('boolean').describe(
  'If "true" indicates that a payment initiation service will be addressed in the same "session".\n',
)

export type CombinedServiceIndicatorSchema = typeof CombinedServiceIndicatorSchema.infer

export const ConfirmationOfFundsSchema = type({
  account: AccountReference16CHSchema,
  'cardNumber?': type('string')
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Card Number of the card issued by the PIISP.\nShould be delivered if available.\n'),
  instructedAmount: AmountSchema,
  'payee?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe('Name payee.'),
}).describe(
  'JSON Request body for the "Confirmation of funds service".\n\n<table> \n<tr> \n  <td>cardNumber</td> \n  <td>String </td>\n  <td>Optional</td>\n  <td>Card Number of the card issued by the PIISP. Should be delivered if available.</td>\n</tr>\n<tr>\n  <td>account</td>\n  <td> Account Reference</td>\n  <td>Mandatory</td>\n  <td>PSU\'s account number.</td>\n</tr>\n<tr>\n  <td>payee</td>\n  <td>Max70Text</td>\n  <td>Optional</td>\n  <td>The merchant where the card is accepted as an information to the PSU.</td>\n</tr>\n<tr>\n  <td>instructedAmount</td>\n  <td>Amount</td>\n  <td>Mandatory</td>\n  <td>Transaction amount to be checked within the funds check mechanism.</td>\n</tr>\n</table>\n',
)

export type ConfirmationOfFundsSchema = typeof ConfirmationOfFundsSchema.infer

export const ConsentIdSchema = type('string').describe(
  'ID of the corresponding consent object as returned by an account information consent request.\n',
)

export type ConsentIdSchema = typeof ConsentIdSchema.infer

export const ConsentIdListSchema = type(type(ConsentIdSchema).array())
  .and(type('unknown[] >= 1'))
  .describe('A list of consentIds.')

export type ConsentIdListSchema = typeof ConsentIdListSchema.infer

export const ConsentStatusSchema = type(
  "'received' | 'rejected' | 'valid' | 'revokedByPsu' | 'expired' | 'terminatedByTpp' | 'partiallyAuthorised'",
).describe(
  "This is the overall lifecycle status of the consent.\n\nValid values are:\n  - 'received': The consent data have been received and are technically correct.\n    The data is not authorised yet.\n  - 'rejected': The consent data have been rejected e.g. since no successful authorisation has taken place.\n  - 'valid': The consent is accepted and valid for GET account data calls and others as specified in the consent object.\n  - 'revokedByPsu': The consent has been revoked by the PSU towards the ASPSP.\n  - 'expired': The consent expired.\n  - 'terminatedByTpp': The corresponding TPP has terminated the consent by applying the DELETE method to the consent resource.\n  - 'partiallyAuthorised': The consent is due to a multi-level authorisation, some but not all mandated authorisations have been performed yet.\n\nThe ASPSP might add further codes. These codes then shall be contained in the ASPSP's documentation of the XS2A interface \nand has to be added to this API definition as well.\n",
)

export type ConsentStatusSchema = typeof ConsentStatusSchema.infer

export const FrequencyPerDaySchema = type('number.integer >= 1').describe(
  'This field indicates the requested maximum frequency for an access without PSU involvement per day.\nFor a one-off access, this attribute is set to "1".\n\nThe frequency needs to be greater equal to one.\n\nIf not otherwise agreed bilaterally between TPP and ASPSP, the frequency is less equal to 4.\n',
)

export type FrequencyPerDaySchema = typeof FrequencyPerDaySchema.infer

export const LastActionDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe(
  'This date is containing the date of the last action on the consent object either through\nthe XS2A interface or the PSU/ASPSP interface having an impact on the status.\n',
)

export type LastActionDateSchema = typeof LastActionDateSchema.infer

export const RecurringIndicatorSchema = type('boolean').describe(
  '"true", if the consent is for recurring access to the account data.\n\n"false", if the consent is for one access to the account data.\n',
)

export type RecurringIndicatorSchema = typeof RecurringIndicatorSchema.infer

export const ValidUntilSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe(
  'This parameter is defining a valid until date (including the mentioned date) for the requested consent. \nThe content is the local ASPSP date in ISO-Date format, e.g. 2017-10-30.\n\nFuture dates might get adjusted by ASPSP. \n\nIf a maximal available date is requested, a date in far future is to be used: "9999-12-31". \n\nIn both cases the consent object to be retrieved by the get consent request will contain the adjusted date.\n',
)

export type ValidUntilSchema = typeof ValidUntilSchema.infer

export const ConsentInformationResponse200JsonSchema = type({
  '_links?': LinksGetConsentSchema,
  access: AccountAccessSchema,
  consentStatus: ConsentStatusSchema,
  frequencyPerDay: FrequencyPerDaySchema,
  lastActionDate: LastActionDateSchema,
  recurringIndicator: RecurringIndicatorSchema,
  validUntil: ValidUntilSchema,
}).describe('Body of the JSON response for a successfull get consent request.')

export type ConsentInformationResponse200JsonSchema =
  typeof ConsentInformationResponse200JsonSchema.infer

export const ConsentStatusResponse200Schema = type({
  consentStatus: ConsentStatusSchema,
  'psuMessage?': PsuMessageTextSchema,
}).describe('Body of the JSON response for a successful get status request for a consent.')

export type ConsentStatusResponse200Schema = typeof ConsentStatusResponse200Schema.infer

export const ConsentsSchema = type({
  access: AccountAccessSchema,
  combinedServiceIndicator: type('boolean').describe(
    'If "true" indicates that a payment initiation service will be addressed in the same "session".\n',
  ),
  frequencyPerDay: FrequencyPerDaySchema,
  recurringIndicator: RecurringIndicatorSchema,
  validUntil: ValidUntilSchema,
}).describe('Content of the body of a consent request.\n')

export type ConsentsSchema = typeof ConsentsSchema.infer

export const ScaMethodsSchema = type(AuthenticationObjectSchema)
  .array()
  .describe(
    "This data element might be contained, if SCA is required and if the PSU has a choice between different\nauthentication methods.\n\nDepending on the risk management of the ASPSP this choice might be offered before or after the PSU\nhas been identified with the first relevant factor, or if an access token is transported.\n\nIf this data element is contained, then there is also a hyperlink of type 'startAuthorisationWithAuthenticationMethodSelection'\ncontained in the response body.\n\nThese methods shall be presented towards the PSU for selection by the TPP.\n",
  )

export type ScaMethodsSchema = typeof ScaMethodsSchema.infer

export const ConsentsResponse201Schema = type({
  _links: LinksConsentsSchema,
  'challengeData?': ChallengeDataSchema,
  'chosenScaMethod?': AuthenticationObjectSchema,
  consentId: ConsentIdSchema,
  consentStatus: ConsentStatusSchema,
  'psuMessage?': PsuMessageTextSchema,
  'scaMethods?': ScaMethodsSchema,
}).describe('Body of the JSON response for a successful consent request.')

export type ConsentsResponse201Schema = typeof ConsentsResponse201Schema.infer

export const FundsAvailableSchema = type('boolean').describe(
  'Equals true if sufficient funds are available at the time of the request, false otherwise.\n\nThis datalemenet is allways contained in a confirmation of funds response.\n\nThis data element is contained in a payment status response, \nif supported by the ASPSP, if a funds check has been performed and \nif the transactionStatus is "ACTC", "ACWC" or "ACCP".\n',
)

export type FundsAvailableSchema = typeof FundsAvailableSchema.infer

export const Mt940Schema = type('string').describe('Data MT940 format in a text structure.\n')

export type Mt940Schema = typeof Mt940Schema.infer

export const Mt942Schema = type('string').describe('Data MT942 format in a text structure.\n')

export type Mt942Schema = typeof Mt942Schema.infer

export const PanSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe('Primary Account Number according to ISO/IEC 7812.\n')

export type PanSchema = typeof PanSchema.infer

export const PaymentIdSchema = type('string').describe(
  'Resource identification of the generated payment initiation resource.',
)

export type PaymentIdSchema = typeof PaymentIdSchema.infer

export const PaymentIdListSchema = type(type(PaymentIdSchema).array())
  .and(type('unknown[] >= 1'))
  .describe('A list of paymentIds.')

export type PaymentIdListSchema = typeof PaymentIdListSchema.infer

export const TppMessage2XXSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode2XXSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage2XXSchema = typeof TppMessage2XXSchema.infer

export const TransactionFeeIndicatorSchema = type('boolean').describe(
  "If equals 'true', the transaction will involve specific transaction cost as shown by the ASPSP in\ntheir public price list or as agreed between ASPSP and PSU.\nIf equals 'false', the transaction will not involve additional specific transaction costs to the PSU unless the fee amount is given specifically in the data elements transactionFees and/or currencyConversionFees.\nIf this data element is not used, there is no information about transaction fees unless the fee amount is given explicitly in the data element transactionFees and/or currencyConversionFees.\n",
)

export type TransactionFeeIndicatorSchema = typeof TransactionFeeIndicatorSchema.infer

export const PaymentInitationRequestResponse201Schema = type({
  _links: LinksPaymentInitiationSchema,
  'challengeData?': ChallengeDataSchema,
  'chosenScaMethod?': AuthenticationObjectSchema,
  'currencyConversionFee?': AmountSchema,
  'estimatedInterbankSettlementAmount?': AmountSchema,
  'estimatedTotalAmount?': AmountSchema,
  paymentId: PaymentIdSchema,
  'psuMessage?': PsuMessageTextSchema,
  'scaMethods?': ScaMethodsSchema,
  'tppMessages?': type(TppMessage2XXSchema).array(),
  'transactionFeeIndicator?': TransactionFeeIndicatorSchema,
  'transactionFees?': AmountSchema,
  transactionStatus: TransactionStatusSchema,
}).describe('Body of the response for a successful payment initiation request.')

export type PaymentInitationRequestResponse201Schema =
  typeof PaymentInitationRequestResponse201Schema.infer

export const PaymentInitiationCancelResponse202Schema = type({
  '_links?': LinksPaymentInitiationCancelSchema,
  'challengeData?': ChallengeDataSchema,
  'chosenScaMethod?': AuthenticationObjectSchema,
  'scaMethods?': ScaMethodsSchema,
  transactionStatus: TransactionStatusSchema,
}).describe('Body of the response for a successful cancel payment request.')

export type PaymentInitiationCancelResponse202Schema =
  typeof PaymentInitiationCancelResponse202Schema.infer

export const PaymentInitiationCrossBorderPain001Schema = type('string').describe(
  'A pain.001 structure corresponding to the cross-border schema.\n\nFor cross-border payments only community wide pain.001 schemes do exist.\n',
)

export type PaymentInitiationCrossBorderPain001Schema =
  typeof PaymentInitiationCrossBorderPain001Schema.infer

export const PaymentInitiationSctInstPain001Schema = type('string').describe(
  'A pain.001 structure corresponding to the SCT INST schema.\n',
)

export type PaymentInitiationSctInstPain001Schema =
  typeof PaymentInitiationSctInstPain001Schema.infer

export const PaymentInitiationSctPain001Schema = type('string').describe(
  'A pain.001 structure corresponding to the SCT schema\n\nurn:iso:std:iso:20022:tech:xsd:pain.001.001.03\n',
)

export type PaymentInitiationSctPain001Schema = typeof PaymentInitiationSctPain001Schema.infer

export const PaymentInitiationStatusResponse200JsonSchema = type({
  'fundsAvailable?': FundsAvailableSchema,
  'psuMessage?': PsuMessageTextSchema,
  transactionStatus: TransactionStatusSchema,
}).describe(
  'Body of the response for a successful payment initiation status request in case of an JSON based endpoint.',
)

export type PaymentInitiationStatusResponse200JsonSchema =
  typeof PaymentInitiationStatusResponse200JsonSchema.infer

export const PaymentInitiationStatusResponse200XmlSchema = type('string').describe(
  'Body of the response for a successful payment initiation status request in case of an XML based endpoint.\n\nThe status is returned as a pain.002 structure.\n\nurn:iso:std:iso:20022:tech:xsd:pain.002.001.03\n\nThe chosen XML schema of the status request is following the XML schema definitions of the original pain.001 schema.\n',
)

export type PaymentInitiationStatusResponse200XmlSchema =
  typeof PaymentInitiationStatusResponse200XmlSchema.infer

export const PaymentInitiationSwissSixPain001Schema = type('string').describe(
  'A pain.001 structure corresponding to the swiss schema pain.001.001.03.ch.02.xsd\n',
)

export type PaymentInitiationSwissSixPain001Schema =
  typeof PaymentInitiationSwissSixPain001Schema.infer

export const PaymentInitiationTarget2Pain001Schema = type('string').describe(
  'A pain.001 structure corresponding to the target-2 schema.\n\nFor TARGET-2 payments only community wide pain.001 schemes do exist.\n',
)

export type PaymentInitiationTarget2Pain001Schema =
  typeof PaymentInitiationTarget2Pain001Schema.infer

export const PaymentInitiationWithStatusResponseSchema = type({
  creditorAccount: AccountReference16CHSchema,
  'creditorAddress?': AddressSchema,
  'creditorAgent?': CreditorAgent7CHSchema,
  creditorName: CreditorNameSchema,
  debtorAccount: AccountReference16CHSchema,
  'endToEndIdentification?': type('string').narrow(
    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
  ),
  instructedAmount: AmountSchema,
  'purposeCode?': PurposeCodeSchema,
  'remittanceInformationStructured?': RemittanceInformationStructuredSchema,
  'remittanceInformationUnstructured?': RemittanceInformationUnstructuredSchema,
  'remittanceInformationUnstructuredArray?': RemittanceInformationUnstructuredArraySchema,
  'requestedExecutionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'requestedExecutionTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'transactionStatus?': TransactionStatusSchema,
  'ultimateCreditor?': UltimateCreditorSchema,
  'ultimateDebtor?': UltimateDebtorSchema,
}).describe(
  'Generic JSON response body consistion of the corresponding payment initation JSON body together with an optional transaction status field.\n',
)

export type PaymentInitiationWithStatusResponseSchema =
  typeof PaymentInitiationWithStatusResponseSchema.infer

export const PaymentInitiationJsonSchema = type({
  'chargeBearer?': ChargeBearerSchema,
  creditorAccount: AccountReference16CHSchema,
  'creditorAddress?': AddressSchema,
  'creditorAgent?': CreditorAgent7CHSchema,
  'creditorAgentName?': CreditorAgentNameSchema,
  'creditorId?': CreditorIdSchema,
  creditorName: CreditorNameSchema,
  'creditorNameAndAddress?': CreditorNameAndAddressSchema,
  debtorAccount: AccountReference16CHSchema,
  'debtorAgent?': DebtorAgent7CHSchema,
  'debtorId?': DebtorIdSchema,
  debtorName: DebtorNameSchema,
  endToEndIdentification: type('string').narrow(
    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
  ),
  'equivalentAmount?': AmountSchema,
  'exchangeRateInformation?': ExchangeRateInformation1Schema,
  'instructedAmount?': AmountSchema,
  'intermediaryAgent?': BicfiSchema,
  'purposeCode?': PurposeCodeSchema,
  'remittanceInformationStructured?': RemittanceInformationStructuredSchema,
  'remittanceInformationUnstructured?': RemittanceInformationUnstructuredSchema,
  requestedExecutionDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'serviceLevel?': ExternalServiceLevel1CodeSchema,
  'transactionCurrency?': CurrencyCodeSchema,
  'ultimateCreditor?': UltimateCreditorSchema,
  'ultimateDebtor?': UltimateDebtorSchema,
}).describe(
  'Generic Body for a payment initation via JSON.\n\nThis generic JSON body can be used to represent valid payment initiations for the following JSON based payment product,\nwhich where defined in the Implementation Guidelines:\n\n  * domestic-swiss-credit-transfers-isr\n  * domestic-swiss-credit-transfers\n  * domestic-swiss-credit-transfers-qr\n  * domestic-swiss-foreign-credit-transfers\n  * swiss-sepa-credit-transfers\n  * swiss-cross-border-credit-transfers\n\nFor the convenience of the implementer additional which are already predefinded in the Implementation Guidelines\nare included (but commented in source code), such that an ASPSP may add them easily.\n\nTake care: Since the format is intended to fit for all payment products\nthere are additional conditions which are NOT covered by this specification.\nPlease check the SIX Swiss Payment Standards implementation guidelines for details.\n\n\nThe following data element are depending on the actual payment product available (in source code):\n\n<table style="width:100%">\n<tr><td></td><td>Payment Type 1: ISR</td><td>Payment Type 3: IBAN/postal account and IID/BIC</td><td>Payment Type 3: QR-bill</td><td>Payment Type 4: Foreign currency</td><td>Payment Type 5: Foreign SEPA</td><td>Payment Type 6: Foreign</td></tr>\n<tr><td>CH Domestic Data Element</td><td>domestic-swiss-credit-transfers-isr</td><td>domestic-swiss-credit-transfers</td><td>domestic-swiss-credit-transfers-qr</td><td>domestic-swiss-foreign-credit-transfers</td><td>swiss-sepa-credit-transfers</td><td>swiss-cross-border-credit-transfers</td></tr>\n<tr><td>endToEndIdentification</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>instructionIdentification</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>debtorAccount (incl. type)</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>debtorAgent</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>debtorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>debtorId</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td></tr>\n<tr><td>ultimateDebtor</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>instructedAmount (incl. currency)</td><td>mandatory</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>equivalentAmount</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>transactionCurrency</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>exchangeRateInformation</td><td>n.a.</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td></tr>\n<tr><td>creditorAccount</td><td>mandatory</td><td>mandatory</td><td>mandatory 8)</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorAgent</td><td>n.a.</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td></tr>\n<tr><td>creditorAgentName</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>dependent 5)</td><td>n.a.</td><td>dependent 5)</td></tr>\n<tr><td>creditorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorId</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorAddress</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorNameAndAddress</td><td>n.a.</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td></tr>\n<tr><td>ultimateCreditor</td><td>n.a.</td><td>optional</td><td>n.a. (for future use)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>chargeBearer</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>purposeCode</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>serviceLevel</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructured</td><td>n.a.</td><td>optional</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>remittanceInformationStructured</td><td>mandatory</td><td>optional</td><td>mandatory 6)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationStructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>requestedExecutionDate</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>requestedExecutionTime</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>intermediaryAgent</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>optional 2)</td><td>n.a.</td><td>optional 2)</td></tr>\n</table>\n\nFootnotes from the table:\n1) This element may only be used by agreement with the instructed financial institution.\n2) The element may only be used in consultation with the financial institution commissioned.\n3) The element is currently ignored by financial institutions.\n4) Dependence on creditorAccount, see SIX Swiss Payments Standards implementation guidelines.\n5) Type 4(V3), 6(V2, V3): Must be present. Type 4(V2): May be present. Other species: May not be present.\n6) QR-reference, creditor reference or IPI reference\n7) transactionCurrency is a subfield of equivalentAmount and may only be used if equivalentAmount is used instead of instructedAmount.\n8) QR-IBAN (CH/LI) must be present.\n\nIMPORTANT: In this API definition the following holds:\n  *  All data elements mentioned above are defined, but some of them are commented,\n    i.e. they are only visible in the source code and can be used by uncommenting them.\n  * Data elements which are mandatory in the table above for all payment products\n    are set to be mandatory in this specification.\n  * Data elements which are indicated in the table above as n.a. for all payment products are commented in the source code.\n  * Data elements which are indicated to be option, conditional or mandatory for at least one payment product\n    in the table above are set to be optional in the s specification except the case where all are definde to be mandatory.\n  * Data element which are inticated to be n.a. can be used by the ASPS if needed.\n    In this case uncomment tthe the relatetd lines in the source code.\n  * If one uses this data types for some payment products he has to ensure that the used data type is\n    valid according to the underlying payment product, e.g. by some appropriate validations.\n',
)

export type PaymentInitiationJsonSchema = typeof PaymentInitiationJsonSchema.infer

export const PeriodicPaymentInitiationXmlPart2StandingorderTypeJsonSchema = type({
  'dayOfExecution?': DayOfExecutionSchema,
  'endDate?': EndDateSchema,
  'executionRule?': ExecutionRuleSchema,
  frequency: FrequencyCodeSchema,
  startDate: StartDateSchema,
}).describe(
  'The body part 2 of a periodic payment initation request containes the execution related informations\nof the periodic payment.\n',
)

export type PeriodicPaymentInitiationXmlPart2StandingorderTypeJsonSchema =
  typeof PeriodicPaymentInitiationXmlPart2StandingorderTypeJsonSchema.infer

export const PeriodicPaymentInitiationMultipartBodySchema = type({
  'json_standingorderType?': PeriodicPaymentInitiationXmlPart2StandingorderTypeJsonSchema,
  'xml_sct?': type(
    type(
      type(type(PaymentInitiationSctPain001Schema).or(PaymentInitiationSctInstPain001Schema)).or(
        PaymentInitiationTarget2Pain001Schema,
      ),
    ).or(PaymentInitiationCrossBorderPain001Schema),
  ).or(PaymentInitiationSwissSixPain001Schema),
}).describe(
  'The multipart message definition for the initiation of a periodic payment initiation \nwhere the information of the payment is contained in a pain.001 message (Part 1) and \nthe additional informations related to the periodic payment is an additional JSON message (Part 2).\n',
)

export type PeriodicPaymentInitiationMultipartBodySchema =
  typeof PeriodicPaymentInitiationMultipartBodySchema.infer

export const PeriodicPaymentInitiationWithStatusResponseSchema = type({
  creditorAccount: AccountReference16CHSchema,
  'creditorAddress?': AddressSchema,
  'creditorAgent?': CreditorAgent7CHSchema,
  creditorName: CreditorNameSchema,
  'dayOfExecution?': DayOfExecutionSchema,
  debtorAccount: AccountReference16CHSchema,
  'endDate?': EndDateSchema,
  'endToEndIdentification?': type('string').narrow(
    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
  ),
  'executionRule?': ExecutionRuleSchema,
  frequency: FrequencyCodeSchema,
  instructedAmount: AmountSchema,
  'purposeCode?': PurposeCodeSchema,
  'remittanceInformationStructured?': RemittanceInformationStructuredSchema,
  'remittanceInformationUnstructured?': RemittanceInformationUnstructuredSchema,
  'remittanceInformationUnstructuredArray?': RemittanceInformationUnstructuredArraySchema,
  'requestedExecutionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'requestedExecutionTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  startDate: StartDateSchema,
  'transactionStatus?': TransactionStatusSchema,
  'ultimateCreditor?': UltimateCreditorSchema,
  'ultimateDebtor?': UltimateDebtorSchema,
}).describe(
  'Generic JSON response body consistion of the corresponding periodic payment initation JSON body together with an optional transaction status field.\n',
)

export type PeriodicPaymentInitiationWithStatusResponseSchema =
  typeof PeriodicPaymentInitiationWithStatusResponseSchema.infer

export const PeriodicPaymentInitiationJsonSchema = type({
  'chargeBearer?': ChargeBearerSchema,
  creditorAccount: AccountReference16CHSchema,
  'creditorAddress?': AddressSchema,
  'creditorAgent?': CreditorAgent7CHSchema,
  'creditorAgentName?': CreditorAgentNameSchema,
  'creditorId?': CreditorIdSchema,
  creditorName: CreditorNameSchema,
  'creditorNameAndAddress?': CreditorNameAndAddressSchema,
  'dayOfExecution?': DayOfExecutionSchema,
  debtorAccount: AccountReference16CHSchema,
  'debtorAgent?': DebtorAgent7CHSchema,
  'debtorId?': DebtorIdSchema,
  debtorName: DebtorNameSchema,
  'endDate?': EndDateSchema,
  endToEndIdentification: type('string').narrow(
    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
  ),
  'equivalentAmount?': AmountSchema,
  'exchangeRateInformation?': ExchangeRateInformation1Schema,
  'executionRule?': ExecutionRuleSchema,
  frequency: FrequencyCodeSchema,
  'instructedAmount?': AmountSchema,
  'intermediaryAgent?': BicfiSchema,
  'purposeCode?': PurposeCodeSchema,
  'remittanceInformationStructured?': RemittanceInformationStructuredSchema,
  'remittanceInformationUnstructured?': RemittanceInformationUnstructuredSchema,
  'serviceLevel?': ExternalServiceLevel1CodeSchema,
  startDate: StartDateSchema,
  'transactionCurrency?': CurrencyCodeSchema,
  'ultimateCreditor?': UltimateCreditorSchema,
  'ultimateDebtor?': UltimateDebtorSchema,
}).describe(
  'Generic Body for a periodic payment initation via JSON.\n\nThis generic JSON body can be used to represent valid periodic payment initiations for the following JSON based payment product,\nwhich where defined in the Implementation Guidelines:\n\n  * domestic-swiss-credit-transfers-isr\n  * domestic-swiss-credit-transfers\n  * domestic-swiss-credit-transfers-qr\n  * domestic-swiss-foreign-credit-transfers\n  * swiss-sepa-credit-transfers\n  * swiss-cross-border-credit-transfers\n\nFor the convenience of the implementer additional which are already predefinded in the Implementation Guidelines\nare included (but commented in source code), such that an ASPSP may add them easily.\n\nTake care: Since the format is intended to fit for all payment products\nthere are additional conditions which are NOT covered by this specification.\nPlease check the SIX Swiss Payment Standards implementation guidelines for details.\n\n\nThe following data element are depending on the actual payment product available (in source code):\n\n<table style="width:100%">\n<tr><td></td><td>Payment Type 1: ISR</td><td>Payment Type 3: IBAN/postal account and IID/BIC</td><td>Payment Type 3: QR-bill</td><td>Payment Type 4: Foreign currency</td><td>Payment Type 5: Foreign SEPA</td><td>Payment Type 6: Foreign</td></tr>\n<tr><td>CH Domestic Data Element</td><td>domestic-swiss-credit-transfers-isr</td><td>domestic-swiss-credit-transfers</td><td>domestic-swiss-credit-transfers-qr</td><td>domestic-swiss-foreign-credit-transfers</td><td>swiss-sepa-credit-transfers</td><td>swiss-cross-border-credit-transfers</td></tr>\n<tr><td>endToEndIdentification</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>instructionIdentification</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>debtorAccount (incl. type)</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>debtorAgent</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>debtorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>debtorId</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td></tr>\n<tr><td>ultimateDebtor</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>instructedAmount (incl. currency)</td><td>mandatory</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>equivalentAmount</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>transactionCurrency</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>exchangeRateInformation</td><td>n.a.</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td></tr>\n<tr><td>creditorAccount</td><td>mandatory</td><td>mandatory</td><td>mandatory 8)</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorAgent</td><td>n.a.</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td></tr>\n<tr><td>creditorAgentName</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>dependent 5)</td><td>n.a.</td><td>dependent 5)</td></tr>\n<tr><td>creditorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorId</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorAddress</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorNameAndAddress</td><td>n.a.</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td></tr>\n<tr><td>ultimateCreditor</td><td>n.a.</td><td>optional</td><td>n.a. (for future use)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>chargeBearer</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>purposeCode</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>serviceLevel</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructured</td><td>n.a.</td><td>optional</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>remittanceInformationStructured</td><td>mandatory</td><td>optional</td><td>mandatory 6)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationStructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>requestedExecutionDate</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>requestedExecutionTime</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>intermediaryAgent</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>optional 2)</td><td>n.a.</td><td>optional 2)</td></tr>\n<tr><td>startDate</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>endDate</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>executionRule</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>frequency</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>dayOfExecution</td><td>conditional</td><td>conditional</td><td>conditional</td><td>conditional</td><td>conditional</td><td>conditional</td></tr>\n</table>\n\nFootnotes from the table:\n1) This element may only be used by agreement with the instructed financial institution.\n2) The element may only be used in consultation with the financial institution commissioned.\n3) The element is currently ignored by financial institutions.\n4) Dependence on creditorAccount, see SIX Swiss Payments Standards implementation guidelines.\n5) Type 4(V3), 6(V2, V3): Must be present. Type 4(V2): May be present. Other species: May not be present.\n6) QR-reference, creditor reference or IPI reference\n7) currencyOfTransfer is a subfield of equivalentAmount and may only be used if equivalentAmount is used instead of instructedAmount.\n8) QR-IBAN (CH/LI) must be present.\n\nIMPORTANT: In this API definition the following holds:\n  *  All data elements mentioned above are defined, but some of them are commented,\n    i.e. they are only visible in the source code and can be used by uncommenting them.\n  * Data elements which are mandatory in the table above for all payment products\n    are set to be mandatory in this specification.\n  * Data elements which are indicated in the table above as n.a. for all payment products are commented in the source code.\n  * Data elements which are indicated to be option, conditional or mandatory for at least one payment product\n    in the table above are set to be optional in the s specification except the case where all are definde to be mandatory.\n  * Data element which are inticated to be n.a. can be used by the ASPS if needed.\n    In this case uncomment tthe the relatetd lines in the source code.\n  * If one uses this data types for some payment products he has to ensure that the used data type is\n    valid according to the underlying payment product, e.g. by some appropriate validations.\n',
)

export type PeriodicPaymentInitiationJsonSchema = typeof PeriodicPaymentInitiationJsonSchema.infer

export const PsuDataSchema = type({
  'additionalEncryptedPassword?': type('string').describe('Additional encrypted password.'),
  'additionalPassword?': type('string').describe('Additional password in plaintext.'),
  'encryptedPassword?': type('string').describe('Encrypted password.'),
  'password?': type('string').describe('Password.'),
})
  .narrow((data) => Object.keys(data).length >= 1)
  .describe('PSU Data for Update PSU authentication.')

export type PsuDataSchema = typeof PsuDataSchema.infer

export const ReadAccountBalanceResponse200Schema = type({
  'account?': AccountReference16CHSchema,
  balances: BalanceListSchema,
}).describe('Body of the response for a successful read balance for an account request.')

export type ReadAccountBalanceResponse200Schema = typeof ReadAccountBalanceResponse200Schema.infer

export const ReadCardAccountBalanceResponse200Schema = type({
  balances: BalanceListSchema,
  'cardAccount?': AccountReference16CHSchema,
  'debitAccounting?': DebitAccountingSchema,
}).describe('Body of the response for a successful read balance for a card account request.')

export type ReadCardAccountBalanceResponse200Schema =
  typeof ReadCardAccountBalanceResponse200Schema.infer

export const ScaAuthenticationDataSchema = type('string').describe(
  'SCA authentication data, depending on the chosen authentication method.\nIf the data is binary, then it is base64 encoded.\n',
)

export type ScaAuthenticationDataSchema = typeof ScaAuthenticationDataSchema.infer

export const ScaStatusSchema = type(
  "'received' | 'psuIdentified' | 'psuAuthenticated' | 'scaMethodSelected' | 'started' | 'unconfirmed' | 'finalised' | 'failed' | 'exempted'",
).describe(
  "This data element is containing information about the status of the SCA method applied.\n\nThe following codes are defined for this data type.\n\n  * 'received':\n    An authorisation or cancellation-authorisation resource has been created successfully.\n  * 'psuIdentified':\n    The PSU related to the authorisation or cancellation-authorisation resource has been identified.\n  * 'psuAuthenticated':\n    The PSU related to the authorisation or cancellation-authorisation resource has been identified and authenticated e.g. by a password or by an access token.\n  * 'scaMethodSelected':\n    The PSU/TPP has selected the related SCA routine.\n    If the SCA method is chosen implicitly since only one SCA method is available,\n    then this is the first status to be reported instead of 'received'.\n  * 'unconfirmed':\n    SCA is technically successfully finalised by the PSU, but the authorisation resource needs a confirmation command by the TPP yet. \n  * 'started':\n    The addressed SCA routine has been started.\n  * 'finalised':\n    The SCA routine has been finalised successfully (including a potential confirmation command). \n    This is a final status of the authorisation resource.\n  * 'failed':\n    The SCA routine failed.\n    This is a final status of the authorisation resource.\n  * 'exempted':\n    SCA was exempted for the related transaction, the related authorisation is successful.\n    This is a final status of the authorisation resource.\n",
)

export type ScaStatusSchema = typeof ScaStatusSchema.infer

export const TrustedBeneficiaryFlagSchema = type('boolean').describe(
  'Additional Service: Trusted Benificiaries\nWithin this data element, the ASPSP might optionally communicate towards the TPP whether the creditor was part of the related trusted beneficiary list. \nThis attribute is only contained in case of a final scaStatus.\n',
)

export type TrustedBeneficiaryFlagSchema = typeof TrustedBeneficiaryFlagSchema.infer

export const ScaStatusResponseSchema = type({
  'psuMessage?': PsuMessageTextSchema,
  scaStatus: ScaStatusSchema,
  'trustedBeneficiaryFlag?': TrustedBeneficiaryFlagSchema,
}).describe('Body of the JSON response with SCA Status.')

export type ScaStatusResponseSchema = typeof ScaStatusResponseSchema.infer

export const SelectPsuAuthenticationMethodSchema = type({
  authenticationMethodId: AuthenticationMethodIdSchema,
}).describe('Content of the body of a Select PSU authentication method request\n')

export type SelectPsuAuthenticationMethodSchema = typeof SelectPsuAuthenticationMethodSchema.infer

export const SelectPsuAuthenticationMethodResponseSchema = type({
  '_links?': LinksSelectPsuAuthenticationMethodSchema,
  'challengeData?': ChallengeDataSchema,
  'chosenScaMethod?': AuthenticationObjectSchema,
  'currencyConversionFees?': AmountSchema,
  'estimatedInterbankSettlementAmount?': AmountSchema,
  'estimatedTotalAmount?': AmountSchema,
  'psuMessage?': PsuMessageTextSchema,
  scaStatus: ScaStatusSchema,
  'transactionFees?': AmountSchema,
}).describe('Body of the JSON response for a successful select PSU authentication method request.')

export type SelectPsuAuthenticationMethodResponseSchema =
  typeof SelectPsuAuthenticationMethodResponseSchema.infer

export const SigningBasketSchema = type({
  'consentIds?': ConsentIdListSchema,
  'paymentIds?': PaymentIdListSchema,
}).describe(
  'JSON Body of a establish signing basket request.\nThe body shall contain at least one entry.\n',
)

export type SigningBasketSchema = typeof SigningBasketSchema.infer

export const TransactionStatusSBSSchema = type(
  "'ACSC' | 'ACTC' | 'PATC' | 'RCVD' | 'RJCT' | 'CANC'",
).describe(
  "The transaction status is filled with codes of the ISO 20022 data table.\nOnly the codes RCVD, PATC, ACTC, ACWC and RJCT are used:\n- 'ACSP': 'AcceptedSettlementInProcess' -\n  All preceding checks such as technical validation and customer profile were successful and therefore the payment initiation has been accepted for execution.\n- 'ACTC': 'AcceptedTechnicalValidation' -\n  Authentication and syntactical and semantical validation are successful.\n- 'ACWC': 'AcceptedWithChange' -\n  Instruction is accepted but a change will be made, such as date or remittance not sent.\n- 'RCVD': 'Received' -\n  Payment initiation has been received by the receiving agent.\n- 'RJCT': 'Rejected' -\n  Payment initiation or individual transaction included in the payment initiation has been rejected.\n",
)

export type TransactionStatusSBSSchema = typeof TransactionStatusSBSSchema.infer

export const SigningBasketResponse200Schema = type({
  '_links?': LinksSigningBasketSchema,
  'consents?': ConsentIdListSchema,
  'payments?': PaymentIdListSchema,
  transactionStatus: TransactionStatusSBSSchema,
}).describe(
  "Body of the JSON response for a successful get signing basket request.\n\n  * 'payments': payment initiations which shall be authorised through this signing basket.\n  * 'consents': consent objects which shall be authorised through this signing basket.\n  * 'transactionStatus': Only the codes RCVD, ACTC, RJCT are used.\n  * '_links': The ASPSP might integrate hyperlinks to indicate next (authorisation) steps to be taken.\n",
)

export type SigningBasketResponse200Schema = typeof SigningBasketResponse200Schema.infer

export const SigningBasketResponse201Schema = type({
  _links: LinksSigningBasketSchema,
  basketId: BasketIdSchema,
  'challengeData?': ChallengeDataSchema,
  'chosenScaMethod?': AuthenticationObjectSchema,
  'psuMessage?': PsuMessageTextSchema,
  'scaMethods?': ScaMethodsSchema,
  'tppMessages?': type(TppMessage2XXSchema).array(),
  transactionStatus: TransactionStatusSBSSchema,
}).describe('Body of the JSON response for a successful create signing basket request.')

export type SigningBasketResponse201Schema = typeof SigningBasketResponse201Schema.infer

export const SigningBasketStatusResponse200Schema = type({
  transactionStatus: TransactionStatusSBSSchema,
})

export type SigningBasketStatusResponse200Schema = typeof SigningBasketStatusResponse200Schema.infer

export const StartScaprocessResponseSchema = type({
  _links: LinksStartScaProcessSchema,
  authorisationId: AuthorisationIdSchema,
  'challengeData?': ChallengeDataSchema,
  'chosenScaMethod?': AuthenticationObjectSchema,
  'psuMessage?': PsuMessageTextSchema,
  'scaMethods?': ScaMethodsSchema,
  scaStatus: ScaStatusSchema,
}).describe('Body of the JSON response for a Start SCA authorisation request.')

export type StartScaprocessResponseSchema = typeof StartScaprocessResponseSchema.infer

export const TransactionAuthorisationSchema = type({
  scaAuthenticationData: ScaAuthenticationDataSchema,
}).describe('Content of the body of a transaction authorisation request\n')

export type TransactionAuthorisationSchema = typeof TransactionAuthorisationSchema.infer

export const TransactionDetailsBodySchema = type({
  transactionDetails: TransactionsSchema,
}).describe('Transaction details.')

export type TransactionDetailsBodySchema = typeof TransactionDetailsBodySchema.infer

export const TransactionsResponse200JsonSchema = type({
  '_links?': LinksDownloadSchema,
  'account?': AccountReference16CHSchema,
  'balances?': BalanceListSchema,
  'transactions?': AccountReportSchema,
}).describe(
  'Body of the JSON response for a successful read transaction list request.\nThis account report contains transactions resulting from the query parameters.\n',
)

export type TransactionsResponse200JsonSchema = typeof TransactionsResponse200JsonSchema.infer

export const UpdatePsuAuthenticationSchema = type({ psuData: PsuDataSchema }).describe(
  'Content of the body of a Update PSU authentication request\n\nPassword subfield is used.\n',
)

export type UpdatePsuAuthenticationSchema = typeof UpdatePsuAuthenticationSchema.infer

export const UpdatePsuAuthenticationResponseSchema = type({
  '_links?': LinksUpdatePsuAuthenticationSchema,
  'authorisationId?': AuthorisationIdSchema,
  'challengeData?': ChallengeDataSchema,
  'chosenScaMethod?': AuthenticationObjectSchema,
  'currencyConversionFees?': AmountSchema,
  'estimatedInterbankSettlementAmount?': AmountSchema,
  'estimatedTotalAmount?': AmountSchema,
  'psuMessage?': PsuMessageTextSchema,
  'scaMethods?': ScaMethodsSchema,
  scaStatus: ScaStatusSchema,
  'transactionFees?': AmountSchema,
}).describe('Body of the JSON response for a successful update PSU authentication request.')

export type UpdatePsuAuthenticationResponseSchema =
  typeof UpdatePsuAuthenticationResponseSchema.infer

export const UpdatePsuIdenticationResponseSchema = type({
  _links: LinksUpdatePsuIdentificationSchema,
  'currencyConversionFees?': AmountSchema,
  'estimatedInterbankSettlementAmount?': AmountSchema,
  'estimatedTotalAmount?': AmountSchema,
  'psuMessage?': PsuMessageTextSchema,
  'scaMethods?': ScaMethodsSchema,
  scaStatus: ScaStatusSchema,
  'transactionFees?': AmountSchema,
}).describe('Body of the JSON response for a successful update PSU identification request.')

export type UpdatePsuIdenticationResponseSchema = typeof UpdatePsuIdenticationResponseSchema.infer
